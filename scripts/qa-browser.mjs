import assert from 'node:assert/strict';
import { fork } from 'node:child_process';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import { mkdir, readFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';

const viewports = {
  desktop: { viewport: { width: 1440, height: 1000 } },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
};
const screenshotDir = new URL('../qa/screenshots/', import.meta.url);
const timeout = 10_000;
const firstCycle = '2026-12-20';
const secondCycle = '2027-03-01';
const draft = 'Книжная обложка — черновик.mp4';
const caption = 'КАК СДЕЛАТЬ ОБЛОЖКУ ЧИТАЕМОЙ\n\nВыбери крупный шрифт и проверь контраст.\n\nПодписывайся на @kadr_qa.';
const pairs = [
  { topic: 'Размер шрифта', hook: 'Как выбрать размер?', file: 'шрифт.mp4', segment: '00:01–00:07' },
  { topic: 'Контраст обложки', hook: 'Почему заголовок сливается с фоном?', file: 'контраст.mp4', segment: '00:03–00:09' },
  { topic: 'Цвет бумаги', hook: 'Как меняется цвет?', file: 'бумага.mp4', segment: '00:05–00:11' },
];
const editedHook = 'Как проверить контраст обложки с телефона?';
const experiment = {
  experimentHypothesis: 'Вопрос повысит долю сохранений.',
  experimentChange: 'В трёх роликах меняю только хук.',
  experimentMetric: 'Сохранения на тысячу охваченных.',
  experimentTiming: 'Замер через 72 часа.',
  experimentDecision: 'Повторю серию, если медиана вырастет.',
};
const answers = {
  7: 'Темы для поиска: книги, шрифты и обложки.',
  8: 'https://www.instagram.com/reel/KadrQA01/',
  9: 'Конкурент делает читаемые книжные обложки.',
  12: 'Сравни размер и контраст заголовков.',
  22: 'Снимаю крупный план обложки в мягком свете.',
  23: 'Выбираю отрезок 00:03–00:09.',
  25: 'Импортировал исходник и вырезал отрезок 00:03–00:09.',
  27: 'Проверил громкость голоса и музыки в тестовом экспорте.',
  30: 'Если текст обрезался, сверю последнюю строку с оригиналом.',
  31: 'Для старта выбираю обычный и пробный режимы.',
  32: 'В первые три дня готовлю по одному ролику.',
  33: 'На съёмке готовлю три коротких исходника.',
  34: 'Сравниваю результаты через 72 часа.',
  36: 'Зафиксировал объём и заметки первого дня.',
  38: 'Для серии выберу тему подбора размера шрифта.',
  39: 'Проверю читаемость заголовка на нескольких экранах.',
  41: 'Снимаю три ролика с разными темами обложек.',
  42: 'Собрал видеобанк и запланировал следующую серию.',
};

function watchPage(page) {
  const issues = { console: new Set(), page: new Set(), media: new Set() };
  const isMedia = request => ['image', 'media'].includes(request.resourceType());
  page.on('console', message => {
    if (message.type() === 'error') {
      issues.console.add(`${message.text()} (${message.location().url || page.url()})`);
    }
  });
  page.on('pageerror', error => issues.page.add(error.stack || error.message));
  page.on('response', response => {
    if (isMedia(response.request()) && response.status() >= 400) {
      issues.media.add(`HTTP ${response.status()} ${response.url()}`);
    }
  });
  page.on('requestfailed', request => {
    const reason = request.failure()?.errorText ?? '';
    // Движок отменяет загрузку при смене экрана и при переключении диапазона видео.
    if (isMedia(request) && !/abort|cancel/i.test(reason)) {
      issues.media.add(`${reason} ${request.url()}`);
    }
  });
  return issues;
}

async function supportsMp4(browser, baseURL) {
  const page = await browser.newPage();
  try {
    const src = new URL('qa/h264-probe.mp4', baseURL).href;
    const response = await page.request.get(src, { timeout });
    assert.equal(response.status(), 200, 'Контрольный MP4 недоступен');
    await page.goto(baseURL, { timeout });
    const probe = await page.evaluateHandle(url => {
      const video = document.createElement('video');
      video.preload = 'auto';
      video.src = url;
      return video;
    }, src);
    await page.waitForFunction(el => el.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA || el.error, probe, { timeout });
    const errorCode = await probe.evaluate(el => el.error?.code ?? 0);
    assert.ok(errorCode === 0 || errorCode === 4, `Ошибка контрольного MP4, код ${errorCode}`);
    return errorCode === 0;
  } finally {
    await page.close();
  }
}

async function checkMedia(page, issues, decodeMp4) {
  const failures = await page.evaluate(async ({ maxWait, decodeMp4 }) => {
    const images = [...document.images].filter(img => img.src || img.srcset);
    for (const img of images) img.loading = 'eager';
    const media = [...document.querySelectorAll('video, audio')];
    const mediaSource = el => el.currentSrc || el.src || el.querySelector('source')?.src;
    async function checkStream(el) {
      const src = mediaSource(el);
      // Chromium декодирует видео в обоих профилях. При отсутствии декодера
      // WebKit всё равно проверяет доставку файла и возможность чтения диапазона.
      if (!decodeMp4 && src && new URL(src).pathname.endsWith('.mp4')) {
        const response = await fetch(src, { headers: { Range: 'bytes=0-31' } });
        const bytes = new Uint8Array(await response.arrayBuffer());
        if (response.status !== 206 || response.headers.get('content-type') !== 'video/mp4' ||
            bytes.length !== 32 || new TextDecoder().decode(bytes.slice(4, 8)) !== 'ftyp') {
          throw new Error(`ответ HTTP ${response.status} не содержит заголовок MP4`);
        }
        return;
      }
      if (el.error) throw el.error;
      if (el.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) return;
      await new Promise((resolve, reject) => {
        el.addEventListener('loadeddata', resolve, { once: true });
        el.addEventListener('error', () => reject(el.error), { once: true });
        el.preload = 'auto';
        el.load();
      });
    }
    const checks = [
      ...images.map(img => [() => img.currentSrc || img.src || img.srcset, img.decode()]),
      ...media.map(el => [() => mediaSource(el), checkStream(el)]),
      ...media.filter(el => el.poster).map(el => {
        const poster = new Image();
        poster.src = el.poster;
        return [() => poster.src, poster.decode()];
      }),
    ];
    return (await Promise.all(checks.map(async ([url, ready]) => {
      let timer;
      try {
        await Promise.race([ready, new Promise((_, reject) => {
          timer = setTimeout(() => reject(new Error('истекло время загрузки')), maxWait);
        })]);
      } catch (error) {
        return `${url() || '(без источника)'} — ${error?.message || error?.code || 'ошибка загрузки'}`;
      } finally {
        clearTimeout(timer);
      }
    }))).filter(Boolean);
  }, { maxWait: timeout, decodeMp4 });
  for (const failure of failures) issues.media.add(failure);
}

async function walkCourse(page, baseURL, runName, issues, decodeMp4) {
  const app = page.locator('#app');
  const reward = page.locator('#reward[open]');
  const field = key => app.locator(`[data-field="${key}"]`);
  const fill = (key, value) => field(key).fill(value);
  const select = (key, label) => field(key).selectOption({ label });
  const check = key => field(key).check();
  const complete = () => app.locator('#complete').click();
  const text = (locator, value) => locator.getByText(value, { exact: typeof value === 'string' }).waitFor();
  const xp = total => text(page.locator('#xpStat'), `${total} XP`);
  const route = hash => page.waitForURL(url => url.hash === hash);
  const media = () => checkMedia(page, issues, decodeMp4);
  const screenshots = [];

  async function capture(name, anchor) {
    if (anchor) await anchor.evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
    const file = `${runName}-${name}.png`;
    await page.screenshot({
      path: fileURLToPath(new URL(file, screenshotDir)),
      animations: 'disabled',
      style: '#toast { visibility: hidden; }',
    });
    screenshots.push(file);
  }

  async function blocked(key, message) {
    await complete();
    await text(page.locator('#toast'), message);
    assert.equal(await field(key).and(app.locator('[aria-invalid="true"]')).count(), 1, String(message));
    assert.equal(await reward.count(), 0, message);
  }

  async function openMission(number) {
    await route(`#mission/${number}`);
    const chapter = Math.ceil(number / 6);
    const step = (number - 1) % 6 + 1;
    await text(app.locator('.lesson-heading'), new RegExp(`Глава ${chapter} из 7.*Миссия ${step} из 6`));
    assert.equal(await app.locator('.step-strip [aria-current="step"]').getAttribute('data-lesson'), String(number - 1));
  }

  async function createCycle(start) {
    await app.locator('#newCycle').click();
    await reward.locator('#cycleStart').fill(start);
    await reward.locator('#cycleMode').selectOption('both');
    await reward.locator('#createCycle').click();
    const cycle = app.locator('.cycle-tabs').getByRole('button', { name: new RegExp(start) });
    await cycle.waitFor();
    assert.equal(await cycle.getAttribute('aria-pressed'), 'true');
    assert.equal(await app.locator('[data-day]').count(), 60);
    return cycle;
  }

  async function markDay() {
    await app.getByLabel('Опубликовано обычных').fill('0');
    await app.getByLabel('Опубликовано пробных').fill('0');
    await app.getByLabel('Заметка дня').fill('Собираю материалы для следующей серии.');
    await app.locator('#markDay').click();
    await app.locator('#unmarkDay').waitFor();
  }

  async function checkCalendarCycle() {
    const open = () => app.locator('[data-open-calendar-day-one]').click();
    const returnToMission = () => app.locator('.calendar-actions [data-lesson="34"]').click();
    await open();
    await route('#calendar');
    const previous = await createCycle(firstCycle);
    await markDay();
    const active = await createCycle(secondCycle);
    await app.locator('[data-day="6"]').click();
    await returnToMission();
    await blocked('check_34', /первый день выбранного цикла/);
    await open();
    assert.equal(await active.getAttribute('aria-pressed'), 'true');
    assert.equal(await previous.getAttribute('aria-pressed'), 'false');
    const dayOne = app.locator('[data-day="1"]');
    assert.equal(await dayOne.getAttribute('aria-pressed'), 'true');
    assert.equal(await dayOne.getAttribute('aria-label'), `День 1, ${secondCycle}`);
    await markDay();
    assert.match(await dayOne.getAttribute('aria-label'), /отмечен/);
    await media();
    await capture('calendar', app.locator('.calendar-board'));
    await returnToMission();
    await text(app, new RegExp(secondCycle));
  }

  await page.goto(baseURL, { waitUntil: 'load' });
  await xp(0);
  await media();
  await capture('home');
  const startChapter = () => app.locator('.mission-ticket .studio-primary').click();
  await startChapter();

  for (let number = 1; number <= 42; number++) {
    try {
      await openMission(number);
      await media();
      if (answers[number]) await fill(`answer_${number - 1}`, answers[number]);
      switch (number) {
        case 1:
          await blocked('handle', /Укажи ник/);
          await fill('handle', '@kadr_qa');
          await select('accountKind', 'Личный аккаунт');
          await check('access');
          break;
        case 2:
          await select('status', 'Ограничений не обнаружено');
          break;
        case 3:
          assert.equal(await app.locator('.settings-step').count(), 7);
          for (const step of await app.locator('.settings-step').all()) {
            const key = await step.getAttribute('data-step-field');
            await field(key).selectOption({ index: 1 });
          }
          await text(app, 'Все 7 групп проверены');
          break;
        case 4:
          await select('archive', 'Оставляю как есть');
          break;
        case 5:
          await fill('name', 'Книжная студия');
          await select('format', 'С лицом');
          await fill('topics', 'Книги и обложки');
          await fill('bio', 'Показываю, как оформлять книжные обложки.');
          await check('avatar');
          await check('profileUpdated');
          break;
        case 6:
          await fill('startDate', firstCycle);
          await fill('followers', '0');
          await select('trial', 'Есть');
          await check('finalCheck');
          break;
        case 12:
          for (const key of ['m2_hook', 'm2_video', 'm2_caption']) await check(key);
          break;
        case 14:
          await fill('m3Hook', 'Как оформить книжную обложку?');
          break;
        case 16:
          await fill('m3Caption', caption);
          break;
        case 19:
          for (let n = 1; n <= 3; n++) await fill('bankShot' + n, `Обложка ${n} на столе, галерея`);
          await capture('chapter-4-mission-19', app.locator('#lesson-practice'));
          break;
        case 20: {
          assert.equal(await app.locator('.shot-card').count(), 3);
          assert.equal(await app.locator('.shot-card video[controls]').count(), 0);
          await app.locator('.shot-expand').last().click();
          const lightbox = page.locator('.shot-lb');
          await lightbox.waitFor();
          assert.equal(await lightbox.locator('video').evaluate(video => video.muted && !video.controls), true);
          await page.keyboard.press('Escape');
          await lightbox.waitFor({ state: 'detached' });
          for (let n = 1; n <= 3; n++) await fill('takeShot' + n, `Листаю книгу ${n} у окна, 12 сек`);
          await capture('chapter-4-mission-20', app.locator('#lesson-practice'));
          break;
        }
        case 21: {
          const card = app.locator('.shot-card').first();
          const video = card.locator('video');
          const playing = target => target.evaluate(el => !el.paused);
          assert.equal(await app.locator('video[data-audio]').count(), 3);
          assert.equal(await video.evaluate(el => el.muted), false);
          await card.locator('.shot-toggle').click();
          await page.waitForFunction(() => !document.querySelector('.shot-card video').paused);
          await card.locator('.shot-mute').click();
          assert.equal(await video.evaluate(el => el.muted), true);
          await card.getByRole('button', { name: 'Включить звук' }).click();
          assert.equal(await video.evaluate(el => el.muted), false);
          await card.locator('.shot-expand').click();
          const lightbox = page.locator('.shot-lb');
          await lightbox.waitFor();
          assert.equal(await playing(video), false);
          assert.equal(await lightbox.locator('video').evaluate(el => !el.muted && !el.controls), true);
          await lightbox.locator('.shot-mute').click();
          assert.equal(await lightbox.locator('video').evaluate(el => el.muted), true);
          await page.keyboard.press('Escape');
          await lightbox.waitFor({ state: 'detached' });
          assert.equal(await video.evaluate(el => el.muted), true);
          const image = page.locator('.m3-lb:not(.shot-lb)');
          const zooms = app.locator('[data-m3-zoom]');
          assert.equal(await zooms.count(), 4);
          for (let n = 0; n < 4; n++) {
            const src = await zooms.nth(n).getAttribute('data-m3-zoom');
            await zooms.nth(n).click();
            await image.waitFor();
            assert.equal(await image.locator('img').getAttribute('src'), src);
            await image.locator('img').evaluate(el => el.decode());
            if (n === 0) await image.locator('.m3-lb-close').click();
            else if (n === 1) await page.mouse.click(4, 300);
            else await page.keyboard.press('Escape');
            await image.waitFor({ state: 'hidden' });
          }
          await fill('facelessStyle', 'Стоки, чёрно-белый фильтр');
          for (let n = 1; n <= 3; n++) await fill('facelessShot' + n, `Книга ${n} у моря — спокойная история`);
          await capture('chapter-4-mission-21', app.locator('#lesson-practice'));
          break;
        }
        case 24:
          await text(app, /Идеи без лица[\s\S]*Формат и стиль: Стоки, чёрно-белый фильтр[\s\S]*Видео 3: Книга 3 у моря/);
          for (const [index, pair] of pairs.entries()) {
            for (const [key, value] of Object.entries(pair)) await fill(`pair_${index + 1}_${key}`, value);
          }
          await blocked('montagePair', /Выбери одну пару/);
          await field('montagePair').and(app.locator('[value="2"]')).check();
          break;
        case 25:
          for (const value of Object.values(pairs[1])) {
            assert.ok((await app.locator('.work-result').innerText()).includes(value), value);
          }
          await capture('chapter-5-mission-25', app.locator('.work-result'));
          break;
        case 26:
          await text(app.locator('#positionHook'), pairs[1].hook);
          await fill('pair_2_montageHook', editedHook);
          await text(app.locator('#positionHook'), editedHook);
          break;
        case 28:
          for (let n = 0; n < 5; n++) await check('exportCheck' + n);
          break;
        case 29:
          await field('releaseRoute').selectOption('draft');
          assert.equal(await app.locator('#releasePublished').isVisible(), false);
          await blocked('draftLocation', /где найти файл или черновик/);
          await fill('draftLocation', draft);
          await blocked('draftVerified', /отметь, что проверил/);
          await check('draftVerified');
          await app.locator('[data-open-preflight]').click();
          await route('#preflight');
          assert.equal(await field('flightHook').inputValue(), editedHook);
          assert.equal(await field('flightCaption').inputValue(), caption);
          for (let n = 0; n < 7; n++) await check('flightCheck_' + n);
          await text(app.locator('#flightStatus'), /7 \/ 7\. Проверка завершена/);
          await media();
          await capture('checklist', app.locator('.flight-checklist'));
          await page.goBack();
          await openMission(number);
          assert.equal(await field('draftLocation').inputValue(), draft);
          assert.equal(await field('draftVerified').isChecked(), true);
          break;
        case 30:
          await text(app.locator('.work-carried'), 'Проверено: ' + draft);
          break;
        case 31:
          await select('rhythmMode', 'Обычные и пробные');
          await capture('chapter-6-mission-31');
          break;
        case 35:
          await checkCalendarCycle();
          break;
        case 37:
          await fill('insight_1_topic', 'Свой замер для проверки');
          await fill('insight_1_link', 'https://www.instagram.com/reel/KadrQA01/');
          await fill('insight_2_link', 'https://m.instagram.com/p/KadrQA01?igsh=qa');
          await text(app.locator('#metricInputStatus'), /В строках 1 и 2 один и тот же ролик/);
          await blocked('insight_2_link', /один и тот же ролик/);
          await fill('insight_2_link', 'https://www.instagram.com/reel/KadrQA02/');
          await fill('insight_1_hours', '72');
          await fill('insight_2_hours', '24');
          await select('insight_1_mode', 'Обычный');
          await select('insight_2_mode', 'Обычный');
          await text(app.locator('#metricInputStatus'), /Возраст или режим различаются/);
          await field('insightRoute').selectOption('sample');
          await select('insightSampleConditions', 'У них одинаковый охват');
          await text(app.locator('#insightSampleConditionsFeedback'), /режим и часы/);
          await blocked('insightSampleConditions', /режим и часы/);
          for (const [key, label] of [
            ['insightSampleConditions', 'Совпадают возраст при замере и режим показа'],
            ['insightSampleViews', 'Один акцент на обложке'],
            ['insightSampleSaves', 'Как подобрать размер шрифта'],
          ]) {
            await select(key, label);
            await text(app.locator(`#${key}Feedback`), 'Верно.');
          }
          await field('insightRoute').selectOption('own');
          assert.equal(await field('insight_1_topic').inputValue(), 'Свой замер для проверки');
          await field('insightRoute').selectOption('sample');
          await capture('chapter-7-mission-37', app.locator('#lesson-practice'));
          break;
        case 40:
          for (const [key, answer] of Object.entries(experiment)) {
            await blocked(key, /Запиши|Укажи/);
            await fill(key, answer);
          }
          break;
        case 41:
          assert.ok((await app.locator('.work-carried').innerText()).includes(experiment.experimentDecision));
          break;
      }
      if (number === 11) for (let n = 1; n <= 4; n++) await check('m10_step_' + n);
      else if (number >= 7) await check(`check_${number - 1}`);
      await complete();
      assert.equal(await app.locator('#fieldError').count(), 0, await page.locator('#toast').innerText());
      await text(reward, 'Миссия пройдена');
      await xp(number * 50);
      if (number % 6 === 0) await text(reward, 'Глава собрана!');
      await media();
      if (number < 42) {
        await reward.locator('[data-reward-go].primary').click();
        if (number % 6 === 0) {
          await route(`#chapter/${number / 6 + 1}`);
          await media();
          await startChapter();
        }
      }
    } catch (error) {
      throw new Error(`Миссия ${number} из 42: ${error.message}`, { cause: error });
    }
  }

  await page.reload({ waitUntil: 'load' });
  await openMission(42);
  await xp(2100);
  assert.equal(await field('answer_41').inputValue(), answers[42]);
  assert.equal(await field('check_41').isChecked(), true);
  await complete();
  await text(reward, 'Ответы сохранены');
  await xp(2100);
  await reward.locator('[data-reward-go="achievements"]').click();
  await text(app.locator('.album-count'), '7 из 7 значков');
  await media();
  // Оба размера экрана возвращаются к последней миссии через историю браузера.
  await page.goBack();
  await openMission(42);
  const downloading = page.waitForEvent('download');
  await app.locator('#download').click();
  const download = await downloading;
  assert.equal(download.suggestedFilename(), 'my-account.txt');
  const exported = await readFile(await download.path(), 'utf8');
  for (const value of [draft, 'Миссий пройдено: 42/42', firstCycle, secondCycle, ...Object.values(experiment)]) {
    assert.ok(exported.includes(value), `В выгрузке отсутствует «${value}»`);
  }
  return screenshots.length;
}

async function runProfile(browser, baseURL, runName, options, decodeMp4) {
  const context = await browser.newContext({ ...options, reducedMotion: 'reduce' });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(timeout);
    page.setDefaultNavigationTimeout(timeout);
    const issues = watchPage(page);
    const screenshots = await walkCourse(page, baseURL, runName, issues, decodeMp4).finally(() => {
      const labels = { console: 'Ошибки консоли', page: 'Необработанные ошибки', media: 'Битые медиа' };
      for (const [type, failures] of Object.entries(issues)) {
        if (failures.size) console.error(`[${runName}] ${labels[type]}:\n${[...failures].join('\n')}`);
      }
    });
    assert.ok(Object.values(issues).every(failures => failures.size === 0), 'Обнаружены ошибки браузера');
    const videoCheck = decodeMp4 ? 'декодирование MP4' : 'доставка MP4 по HTTP';
    console.log(`[${runName}] 7 глав, 42 миссии, 2100 XP после перезагрузки. Ошибки консоли: 0, необработанные: 0, сбои медиа: 0 (${videoCheck}). Скриншоты: ${screenshots}.`);
  } finally {
    await context.close();
  }
}

await mkdir(screenshotDir, { recursive: true });
const preview = fork(fileURLToPath(new URL('./preview.mjs', import.meta.url)), ['--ephemeral'], { stdio: ['ignore', 'inherit', 'inherit', 'ipc'] });
const stopped = once(preview, 'exit');
try {
  const [{ port }] = await Promise.race([
    once(preview, 'message', { signal: AbortSignal.timeout(timeout) }),
    stopped.then(([code]) => { throw new Error(`Сервер завершился при запуске (код ${code}).`); }),
  ]);
  const baseURL = `http://127.0.0.1:${port}/`;
  const engines = [chromium];
  if (existsSync(webkit.executablePath())) engines.push(webkit);
  else console.log('WebKit не установлен. Для запуска добавьте его командой npx playwright install webkit.');

  let failed = false;
  for (const engine of engines) {
    for (const [size, options] of Object.entries(viewports)) {
      const runName = `${engine.name()}-${size}`;
      let browser;
      try {
        browser = await engine.launch({ headless: true });
        const decodeMp4 = engine !== webkit || await supportsMp4(browser, baseURL);
        if (!decodeMp4) console.log(`[${runName}] Системный декодер WebKit отклонил контрольный H.264. Проверяем доставку MP4, постеры и остальные медиа.`);
        await runProfile(browser, baseURL, runName, options, decodeMp4);
      } catch (error) {
        failed = true;
        console.error(`[${runName}] ${error.message}`);
      } finally {
        await browser?.close();
      }
    }
  }
  if (failed) process.exitCode = 1;
} finally {
  if (preview.connected) preview.disconnect();
  await Promise.race([stopped, delay(3000, undefined, { ref: false }).then(() => preview.kill())]);
  await stopped;
}
