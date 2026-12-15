# Course audit: «Кадр», практикум по Reels

Read-only audit of the working copy on branch `rewrite-v2`, 15.12.2026, including uncommitted changes in `dist/course.js`, `dist/index.html` and `dist/module-three.css`.

**Where content lives**

| File | Content |
|---|---|
| `dist/app.js` | Chapter 1 lessons, bio prompt, profile |
| `dist/visual-guide.js` | Chapter 1 screenshots, settings accordion, security guide |
| `dist/course.js` | Chapter list, texts for missions 7–42, Chapter 2–3 tools, backpack, awards, calendar |
| `dist/workshop.js` | Practice, examples and tools for missions 19–42 |
| `dist/help.js` | «Центр помощи», «Проверка ролика» |
| `dist/prompts.js` | Two prompts for Chapter 3 Mission 1 |
| `dist/references.html` | The 188 Reels collection |

## Main findings (fix these first)

1. **Old GPT still in the help center.** The card «GPT для триггеров не открывается» says «Войди в ChatGPT и открой ссылку из шага 1 ещё раз». That link no longer exists; step 1 now gives a prompt for a normal chat. No mission mentions «GPT для триггеров» any more, and no Custom GPT URLs remain in `dist/`.
2. **Two competing description prompts.** Chapter 3 Mission 1 gives `COURSE_PROMPTS.description`, which asks setup questions itself. Mission 3 then asks the user to set up the same chat again with a different prompt, `editorPrompt`, with bracketed fields. See the table below.
3. **The backpack only has the old prompt.** «Промпт редактора» and the «Скачать ответы» file both use `editorPrompt`. Neither prompt from `prompts.js` is there.
4. **Three unrelated running examples.** Cat story (Ch. 3 M1–M2), «7 фраз для ребёнка» (Ch. 3 M3–M6), book cover (Ch. 4–7). The user never sees one reel go from start to finish.
5. **The model example breaks the new rules.** The Ch. 3 M5 hook has far more than 1–3 words in caps. Its description has no `♾️` dividers and no «Вот где правда:».
6. **The Ch. 3 M3 demo contradicts its own label.** It says «поля заполнены», but the visible text still shows «Тема: [тема или «широкий охватный контент»]».
7. **One test fails** (66 of 67 pass): `tests/regression.cjs:105` expects 5 hook variants, the Ch. 3 M2 demo now has 3. The test looks outdated, not the course.
8. **Support placeholder is visible to users:** «Адрес поддержки Кадра будет добавлен перед запуском продаж».

**The two description prompts compared**

| | `COURSE_PROMPTS.description` (Ch. 3 M1) | `editorPrompt` (Ch. 3 M3, Рюкзак) |
|---|---|---|
| Setup | Chat asks about funnel, nick, topic | User fills 5 bracketed settings |
| Limit | 1 900 characters | 1 920 characters (same as the app's checks) |
| Structure | `♾️` dividers, «Вот где правда:» | `1️⃣ 2️⃣` numbering, closing line in caps |
| Ending | CTA, then nick on its own last line | «Подписывайся на [мой ник] - здесь…» |
| Funnel | First question it asks | Subscription by default |

---

## 1. COURSE OVERVIEW

**7 chapters, 42 missions** (6 per chapter). Each mission gives 50 XP; each finished chapter gives a badge.

The goal below is the chapter description, shown as «Цель главы» in missions 7–42. Chapter 1 missions show «Результат миссии» in that place instead.

| # | Chapter | Goal | Missions | IDs | Badge |
|---|---|---|---|---|---|
| 1 | «Точка старта» | Подготовь аккаунт и сохрани свою точку старта. | 6 | 1–6 | Камера |
| 2 | «Лаборатория идей» | Найди один сильный Reel и подготовь скриншот хука, видео и описание. | 6 | 7–12 | Искра |
| 3 | «Тексты с ИИ» | Преврати найденную тему в свой хук и описание. | 6 | 13–18 | Перо редактора |
| 4 | «Видеобанк» | Сними запас подложек и научись работать без лица. | 6 | 19–24 | Катушка |
| 5 | «Монтаж и публикация» | Подложка, хук, звук, описание - в один ролик. | 6 | 25–30 | Хлопушка |
| 6 | «Ритм публикаций» | Выбери режим работы и запусти календарь практики. | 6 | 31–36 | Календарь |
| 7 | «Анализ результатов» | Разбирай результаты и выбирай следующий эксперимент. | 6 | 37–42 | Звезда роста |

---

## 2. FULL COURSE MAP

**On every mission page:** header with mission number, strip of 6 missions, buttons «К практике», «Повторить позже», «Помощь по главе», then «Завершить шаг» and «Предыдущий шаг». These are not repeated below.

**Replay button «Показать ещё раз»** exists only in Ch. 3 M3, M4 and M6.

### Chapter 1. «Точка старта»

Blocks are mission-specific, with several expandable questions at the end of each page.

#### `#mission/1` · Ch. 1 M1 · «Выбери свой аккаунт»
*Найди точку, с которой начнёшь.*

- **Blocks:** «Выбери рабочую точку старта» (3 cards); screenshot «Начинаю со своего профиля»; «Твоя задача» (nick, account type, access checkbox); «Защищаю доступ» (4 screenshots, 4 optional checkboxes); 4 expandable questions.
- **Teaches and asks:**
  - Start from an existing account if there is one.
  - Check contacts, two-factor login, backup codes and password.
  - Required: nick, account type, confirmed access.
- **Examples and links:** romanpopular profile; Instagram help on two-factor login.
- **Flags:** none.

#### `#mission/2` · Ch. 1 M2 · «Проверь его состояние»
*Узнай исходные условия.*

- **Blocks:** screenshot «Нахожу статус аккаунта»; «Проверь статус» (3 steps, screen breakdown, status select, note); 3 expandable questions.
- **Teaches and asks:**
  - Find «Статус аккаунта» and read every section.
  - Record the status and any warnings.
- **Examples and links:** romanpopular status screen.
- **Flags:** none.

#### `#mission/3` · Ch. 1 M3 · «Собери настройки»
*Пройди экраны по образцу.*

- **Blocks:** progress bar «Смотри. Сравнивай. Проверяй.»; accordion of 7 groups that open one after another: Центр аккаунтов, Тип аккаунта, Метки и упоминания, Репосты и использование, Подписки и приглашения, Разрешения телефона, Качество медиа; 4 expandable questions.
- **Teaches and asks:**
  - Keep one Instagram account per Центр аккаунтов.
  - Use a professional, open account.
  - Compare each group with Roman's screens and record the result.
- **Examples and links:** romanpopular settings screenshots; Instagram help on professional accounts and statistics.
- **Flags:** by far the longest mission in the course. Interface screenshots age quickly.

#### `#mission/4` · Ch. 1 M4 · «Реши, что оставить»
*Разберись со старыми публикациями.*

- **Blocks:** «Что делать со старой лентой» (2 options); screenshot «Выбираю архивирование»; «Выбери свой вариант» (select, note); 2 expandable questions.
- **Teaches and asks:**
  - Archive 1–2 posts a day instead of deleting.
  - Publish new content in parallel.
- **Flags:** none.

#### `#mission/5` · Ch. 1 M5 · «Дай причину остаться»
*Собери имя и описание блога.*

- **Blocks:** 2 profile screenshots; before/after example; «Собери основу» (name, avatar, 5 prompt inputs); «Напиши описание» (textarea, 150-character counter, «Скопировать промпт», «Скопировать описание», checkbox); 3 expandable questions.
- **Teaches and asks:**
  - Formula: тема → особенность подачи → приглашение остаться.
  - Fill in the facts, copy the generated prompt, choose a bio.
  - Move name, avatar and bio to the real profile.
- **Prompt:** bio prompt built from the user's answers, 3 variants, up to 150 characters. No brackets to fill.
- **Examples:** «Анна · истории о семье»; «Об отношениях, семье и непростых решениях…».
- **Flags:** «Кто ты / твои факты» is needed to copy the prompt but not to finish the mission.

#### `#mission/6` · Ch. 1 M6 · «Сохрани точку старта»
*Зафиксируй данные для сравнения.*

- **Blocks:** «Сохрани то, с чем будешь сравнивать» (3 cards); «Точка отсчёта» (date, followers, average views, reach, trial mode, note); 2 expandable questions; «Финальная сверка»; «Сверяю первый модуль» (unfinished items with links).
- **Teaches and asks:**
  - Record starting numbers for comparison in Chapter 7.
  - Required: date, followers, trial mode, final checkbox.
- **Flags:** none of the later missions displays these starting numbers again, although the text promises the comparison in Chapter 7.

### Chapter 2. «Лаборатория идей»

Common blocks: «Короткий маршрут», «Хочу разобраться глубже», mission tools, «Твоя практика».

#### `#mission/7` · Ch. 2 M1 · «Настрой рабочую ленту под формат»
*Подборка учит ленту показывать нужный формат роликов.*

- **Extra blocks:** «От подборки к своей ленте» (3 cards, button «Открыть 188 Reels»); expandable feed reset guide (3 screenshots); «Как взаимодействия меняют рекомендации»; answer field and checkbox.
- **Teaches and asks:**
  - Train the feed on a format, not a niche.
  - Watch and like 10–15 reels, note 1–2 observations.
- **Links:** `references.html?from=7`; Meta on recommendation reset.
- **Flags:** none.

#### `#mission/8` · Ch. 2 M2 · «Отбери сильный референс»
*Сначала возраст ролика, потом лайки или репосты.*

- **Extra blocks:** «Где искать референс» (button to the collection); «Мой фильтр отбора» (thresholds, 3 cases, expandable views calculator); answer field and checkbox.
- **Teaches and asks:**
  - Under 10 days: 100 likes or 10 reposts.
  - Over half a year: 5 000 likes or 1 000 reposts.
  - Skip anything in between. Save one link with age and metric.
- **Links:** `references.html?from=8`; «Выбрать референсом» fills the answer automatically.
- **Flags:** none. Help center uses the same thresholds.

#### `#mission/9` · Ch. 2 M3 · «Найди конкурентов по нише»
*Аккаунты твоей ниши - второй источник референсов.*

- **Extra blocks:** search diagram «От запроса к конкуренту»; «Промпт для ключевых слов»; answer field and checkbox.
- **Teaches and asks:**
  - Search by niche, service or profession, plus city for local business.
  - Apply the same filter; record query, nick and reel.
- **Prompt:** «Помоги подобрать поисковые запросы для поиска конкурентов…», with 6 bracketed fields.
- **Example:** «торты Москва», кондитер.
- **Flags:** «Заполни скобки и отправь в ChatGPT»: manual brackets, unlike the form in Ch. 1 M5.

#### `#mission/10` · Ch. 2 M4 · «Сохрани скриншот хука»
*Первый материал - цепляющая фраза на экране ролика.*

- **Extra blocks:** «Сохраняю именно хук» (annotated screenshot); optional note and checkbox.
- **Teaches and asks:** take a screenshot where the whole hook is readable and check it in the gallery.
- **Example:** hook «У бедных - одинаковые идеи типа «открою кофейню»…».
- **Flags:** «Промт для чата хуков дам в третьем модуле»: the course mixes «модуль» with «глава» and «промт» with «промпт».

#### `#mission/11` · Ch. 2 M5 · «Скачай видео через бота»
*Видеофайл нужен, чтобы позже извлечь звук в Edits.*

- **Extra blocks:** «Отправляю ссылку в @SaveAsBot» (screenshot, bot button); 2 expandable problems; 4-step checklist.
- **Teaches and asks:**
  - Send the link to the bot, get the post text and the video.
  - Save the video and check that it opens.
- **Link:** `https://t.me/SaveAsBot`.
- **Flags:** assumes audio will be taken from someone else's reel. Ch. 5 M3 allows that only with permission.

#### `#mission/12` · Ch. 2 M6 · «Собери комплект на сегодня»
*Один референс, три материала - можно переходить к текстам.*

- **Extra blocks:** «Всё готово к переработке» (3 cards, 3 checkboxes); «Итог главы: мой комплект»; field «Исходное описание» and checkbox.
- **Teaches and asks:** confirm screenshot, video and description; paste the source description.
- **Flags:** repeats M4 and M5. «Я копирую описание выбранного ролика» ignores that the bot already sent the text in M5.

### Chapter 3. «Тексты с ИИ»

Same common blocks as Chapter 2. Missions finish with a checkbox; texts are kept in the user's Telegram.

#### `#mission/13` · Ch. 3 M1 · «Подготовь два отдельных чата»
*У каждого материала свой маршрут.*

- **Extra blocks:** «От референса к своему тексту.» with two cards, «01 / ХУК» and «02 / ОПИСАНИЕ», each with «Скопировать промт и открыть ChatGPT» and «Скопировать промт»; «Как начать»; gallery of 5 real ChatGPT screenshots.
- **Teaches and asks:**
  - Create one chat for hooks and one for descriptions.
  - Run the first test reference.
- **Prompts:** `hooks` and `description` from `prompts.js`.
- **Examples and links:** cat story, nick `test_akk`; `https://chatgpt.com/`.
- **Replay:** no, static gallery.
- **Flags:**
  - Already sets up both chats and shows a finished description, so M3 repeats it.
  - «Вставить его в ChatGPT (Ctrl+V)» does not fit phone users.

#### `#mission/14` · Ch. 3 M2 · «Выбери один хук»
*Отправь скриншот и сравни варианты.*

- **Extra blocks:** chat demo (screenshot and 3 variants); «Как выбрать лучший за 10 секунд» (3 cards); prompt «Если нужно докрутить стиль»; field «Мой выбранный хук».
- **Teaches and asks:**
  - Compare 3 variants by Цепкость, Объём, Чистота.
  - Adjust by command or by hand, then save one hook.
- **Prompt:** «Скорректируй стиль дальнейших заголовков…», 4 bracketed choices.
- **Example:** cat story, 3 hook variants, first one marked.
- **Replay:** no.
- **Flags:**
  - «Удали лишнее в квадратных скобках…»: manual brackets again.
  - «Хочу разобраться глубже» still uses the old example: «Если обещаны семь ответов…».
  - The demo image is not committed to git (see section 4).

#### `#mission/15` · Ch. 3 M3 · «Настрой чат для описаний»
*Один раз задай правила, затем присылай только описание.*

- **Extra blocks:** «Промпт для отдельного чата описаний»; chat demo; «После настройки».
- **Teaches and asks:**
  - Fill in topic, audience, voice, nick and next step.
  - Send the prompt once, then only source descriptions.
- **Prompt:** `editorPrompt` (3 492 characters).
- **Example:** «7 фраз для ребёнка», nick `@moy_blog`.
- **Replay:** yes.
- **Flags:**
  - **Main conflict of the course:** repeats M1 with a different prompt.
  - «Замени поля в квадратных скобках перед отправкой.»
  - Demo is labelled «поля заполнены» but shows unfilled brackets.
  - «Подробную работу с воронками продаж разберём в отдельном платном модуле», while the M1 prompt asks about the funnel first.

#### `#mission/16` · Ch. 3 M4 · «Доведи описание до готовности»
*Проверь смысл, длину, оформление и свой ник.*

- **Extra blocks:** «Проверка описания» (textarea with live checks: 1 920 limit, dashes, Markdown, nick template, nick in last paragraph, number of points); «Одна проблема - одна правка» (5 fix prompts); chat demo.
- **Teaches and asks:** paste the description, see what fails, send one targeted fix to the same chat.
- **Prompts:** «Слишком сложно», «Слишком длинно», «Придуманы факты», «Хук не совпал с текстом» (`[вставь хук]`), «Чужой ник и оформление» (`[@мой_ник]`).
- **Example:** «7 фраз для ребёнка».
- **Replay:** yes.
- **Flags:**
  - Two fix prompts have brackets even though the hook is already saved in M2.
  - The limit is 1 920 here and 1 900 in the M1 prompt.
  - The check rejects «–», while M2 and the hooks prompt call «–» the correct short dash.

#### `#mission/17` · Ch. 3 M5 · «Посмотри готовый пример»
*Исходный ролик, новый хук и описание.*

- **Extra blocks:** «Одна тема. Готовый комплект.»: source link, new hook, finished description, copy buttons, nick warning.
- **Teaches and asks:** compare your own set with the example; check that the hook's promise is kept.
- **Example:** «Когда другие дети пытаются УНИЗИТЬ ТВОЕГО РЕБЁНКА…» and «7 ФРАЗ, КОТОРЫЕ ПОМОГУТ РЕБЁНКУ…» (1 599 characters).
- **Link:** `https://www.instagram.com/reel/DfDX083soE4/`.
- **Replay:** no.
- **Flags:** the example does not follow the M1 prompts; repeats what the M3–M4 demos already show; second mention of «отдельный платный модуль».

#### `#mission/18` · Ch. 3 M6 · «Сохрани комплект в Telegram»
*Один ролик - один комплект на сегодня.*

- **Extra blocks:** Telegram channel demo; «Проверка комплекта» (5 points).
- **Teaches and asks:** create a private channel and save video, hook and description together.
- **Example:** «Ролик 01 / Семь ответов».
- **Replay:** yes.
- **Flags:** «Дублировать тексты в приложении не нужно», but M2 and M4 offer fields for exactly that, and later missions read them.

### Chapter 4. «Видеобанк»

Common blocks in Chapters 4–7: «Как я это делаю» (3 steps), «Метод Романа и нюансы», «Разобрать на примере», mission tools, «Твоя практика» with a checkbox. Chapters 4–5 mostly use a training animation with a book cover.

#### `#mission/19` · Ch. 4 M1 · «Найди кадры в телефоне»
*Начни с того, что уже снято.*

- **Extra blocks:** «Материал для тренировки» (video); form for 5 source files and topics.
- **Teaches and asks:** find 5 everyday vertical videos with movement and room for text; match each to a topic.
- **Example:** stamp on a book cover, «обложка_штамп_01».
- **Flags:** none.

#### `#mission/20` · Ch. 4 M2 · «Сними запас подложек»
*Одна съёмка - материал для нескольких дней.*

- **Extra blocks:** answer field.
- **Teaches and asks:** shoot 12–15 seconds vertically, 4K at 30 fps; plan 3 places, 3 actions and a time.
- **Example:** book by the window, stamp on the desk, book on a shelf.
- **Flags:** no sample video of a real backdrop.

#### `#mission/21` · Ch. 4 M3 · «Сделай блог без лица»
*Кадр может рассказывать историю без портрета.*

- **Extra blocks:** training video; «Если берёшь кадр со стока»; answer field.
- **Teaches and asks:** pick 3 scenes with hands or objects; check the licence for stock clips.
- **Links:** Pexels and Pixabay licences.
- **Flags:** none.

#### `#mission/22` · Ch. 4 M4 · «Организуй видеобанк»
*Организуй кадры так, чтобы быстро находить нужный.*

- **Extra blocks:** answer field.
- **Teaches and asks:** make 3 albums, name files by topic and action, note where each clip was used.
- **Example:** «дом_кофе_01», «обложка_штамп_02».
- **Flags:** asks for file names already entered in M1.

#### `#mission/23` · Ch. 4 M5 · «Подготовь разные фрагменты»
*Используй отснятый материал осмысленно.*

- **Extra blocks:** «Выбери шесть секунд» (interactive trim slider); answer field.
- **Teaches and asks:** find 3 different moments in one clip and a topic for each.
- **Flags:** none.

#### `#mission/24` · Ch. 4 M6 · «Собери первую подборку»
*Подготовь материал до начала ежедневного ритма.*

- **Extra blocks:** «Что уже готово»; form for 3 pairs (topic, hook, file, segment), one chosen for editing.
- **Teaches and asks:** build 3 «текст + кадр» pairs and pick one for Chapter 5.
- **Example:** «Почему обложку трудно прочитать с телефона?», 00:03–00:09.
- **Flags:** the saved Ch. 3 hook is not filled in; the user types it again. Three hooks are needed, but Chapters 2–3 produce one.

### Chapter 5. «Монтаж и публикация»

#### `#mission/25` · Ch. 5 M1 · «Собери черновик в Edits»
*Соедини подготовленные элементы.*

- **Extra blocks:** «Моя пара для монтажа»; «Один исходник до и после монтажа» (2 videos); answer field.
- **Teaches and asks:** create a project, add the clip, trim to 5–6 seconds; record project name and length.
- **Link:** Meta page about Edits.
- **Flags:** no screenshots of the Edits interface in this chapter.

#### `#mission/26` · Ch. 5 M2 · «Размести хук на весь ролик»
*Чтение должно быть удобным на телефоне.*

- **Extra blocks:** «Проверь свой хук в кадре» (live preview); «Взять мой хук из главы 3» if no pair is chosen; hook field.
- **Teaches and asks:** keep the text layer for the whole clip; check contrast and margins.
- **Flags:** none.

#### `#mission/27` · Ch. 5 M3 · «Добавь подходящий звук»
*Музыка поддерживает настроение кадра.*

- **Extra blocks:** «Что сделать в Edits» (3 steps); answer field.
- **Teaches and asks:** choose a permitted sound, align it with the movement, record its source.
- **Flags:** conflicts with Ch. 2 M5–M6 and Ch. 3 M6, where extracting the reference audio is the standard path. The training videos have no audio.

#### `#mission/28` · Ch. 5 M4 · «Проверь экспорт»
*Публикуй готовый файл, который сам посмотрел.*

- **Extra blocks:** «Текст и проверка перед выходом» (button to «Проверка ролика»); 5-point checklist.
- **Teaches and asks:** watch the exported file and check length, hook, text, sound and edges.
- **Flags:** task says «Запиши результат проверки файла», but there is only a checklist, no text field. Overlaps with «Проверка ролика».

#### `#mission/29` · Ch. 5 M5 · «Опубликуй и проверь результат»
*Последняя проверка - уже в профиле.*

- **Extra blocks:** same check button; form for a published reel (link, date, time, mode, place) or a draft.
- **Teaches and asks:** publish or prepare a draft; record where it is and check the full caption.
- **Flags:** same check offered twice in a row.

#### `#mission/30` · Ch. 5 M6 · «Устрани ошибки публикации»
*Подготовься к типовым сбоям.*

- **Extra blocks:** «Что уже готово»; «Найди свой случай» (3 problems); answer field.
- **Teaches and asks:** find where the failure happened; write a short backup plan.
- **Flags:** largely repeats help center cards for Chapter 5.

### Chapter 6. «Ритм публикаций»

#### `#mission/31` · Ch. 6 M1 · «Выбери режим работы»
*План должен соответствовать доступным функциям.*

- **Extra blocks:** «Режим для моего календаря» (select and first 3 days); «Как работает пробный показ»; answer field.
- **Teaches and asks:** choose regular, trial or both; explain why.
- **Link:** Meta on Trial Reels.
- **Flags:** trial mode availability is asked again after Ch. 1 M6 and is not carried over.

#### `#mission/32` · Ch. 6 M2 · «Наращивай объём постепенно»
*Создай повторяемую последовательность.*

- **Extra blocks:** same mode block; answer field.
- **Teaches and asks:** start from 3 reels a day and grow to 10, or 9 + 9 in mixed mode; plan 3 days.
- **Flags:** big jump from one finished set to 3 reels on day one. The example softens it with «1, 1 и 2».

#### `#mission/33` · Ch. 6 M3 · «Распредели работу на день»
*Подготовка партиями облегчает регулярность.*

- **Extra blocks:** «Мой план объёма»; answer field.
- **Teaches and asks:** choose 3 publishing windows and time for preparation.
- **Flags:** batch work here and «день в день» in Chapters 2–3 are two different working models.

#### `#mission/34` · Ch. 6 M4 · «Работай с пробными роликами»
*Принимай решение по динамике.*

- **Extra blocks:** «Как работает пробный показ»; answer field.
- **Teaches and asks:** watch a trial reel for about 3 days and write a decision rule. Roman's guide is 100 000 views.
- **Example:** 1 400 → 2 100 views; 104 000 → 104 200 views.
- **Flags:** the Meta block repeats M1.

#### `#mission/35` · Ch. 6 M5 · «Запусти календарь на 60 дней»
*Переведи знания в ежедневную практику.*

- **Extra blocks:** «Мой календарь»; button «Заполнить первый день в календаре».
- **Teaches and asks:** create a cycle and mark day 1; 0 publications is allowed.
- **Flags:** task asks for a start date and a content plan, but the mission has no field for the plan.

#### `#mission/36` · Ch. 6 M6 · «Вернись после перерыва»
*Продолжи работу без лишних догадок.*

- **Extra blocks:** «Что уже готово»; «История практики»; answer field.
- **Teaches and asks:** check status, restart small, plan 3 days. Upper limit is 14 regular reels a day.
- **Flags:** 14 a day exceeds the usual maximum of 10 in M2.

### Chapter 7. «Анализ результатов»

#### `#mission/37` · Ch. 7 M1 · «Собери данные»
*Смотри на публикации в одинаковом возрасте.*

- **Extra blocks:** «Моя работа из главы 5»; choice of «Свои ролики» (3 metric forms) or «Учебные примеры» (table and 3 questions).
- **Teaches and asks:** compare 3 reels of the same age and mode, usually at 72 hours.
- **Example:** 3 reels about book covers; 48 ÷ 4 000 × 100 = 1,20%.
- **Flags:** «Точка старта» numbers are not shown.

#### `#mission/38` · Ch. 7 M2 · «Найди работающие темы»
*Ищи повторяющийся сигнал.*

- **Extra blocks:** «Разбор учебных чисел»; «Мои замеры»; answer field.
- **Teaches and asks:** find a strong topic and 3 new angles. Roman's guide is 10 000 views.
- **Flags:** none.

#### `#mission/39` · Ch. 7 M3 · «Разбери низкие просмотры»
*Проверь причины по очереди.*

- **Extra blocks:** «Как выбрать первую проверку» (3 cases); answer field.
- **Teaches and asks:** check status, then hook, description and topic; change one thing at a time.
- **Flags:** «сверяй работу с промптами» does not say which of the two description prompts.

#### `#mission/40` · Ch. 7 M4 · «Проведи эксперимент»
*Сделай улучшение проверяемым.*

- **Extra blocks:** «Основа следующей серии»; 5 fields: Гипотеза, Одно изменение, Метрика, Срок, Решение.
- **Teaches and asks:** plan 3 reels with one change and one metric.
- **Flags:** the metric here is saves per 1 000 reached accounts; M1–M2 use percent.

#### `#mission/41` · Ch. 7 M5 · «Собери следующий месяц»
*Укрепляй то, что начинает работать.*

- **Extra blocks:** «Основа следующей серии»; «История практики»; answer field.
- **Teaches and asks:** plan next week with proven topics, new ideas and own special posts.
- **Flags:** «Воронки можно подключать позже отдельным модулем» conflicts with the first question of the Ch. 3 M1 prompt.

#### `#mission/42` · Ch. 7 M6 · «Зафиксируй свою систему»
*Теперь у тебя есть процесс, к которому можно вернуться.*

- **Extra blocks:** «Мои результаты за курс»; «Забрать материалы» (download, backpack); answer field.
- **Teaches and asks:** write a weekly routine and download the answers.
- **Flags:** the downloaded file contains the old `editorPrompt`.

### Steps repeated across missions

| Step | Where |
|---|---|
| Setting up the description chat | Ch. 3 M1, M3 |
| Getting the source description | Ch. 2 M5, M6 |
| Confirming the same set of materials | Ch. 2 M5, M6; Ch. 3 M6 |
| Writing or pasting the hook | Ch. 3 M2; Ch. 4 M6; Ch. 5 M2 |
| Final reel check | Ch. 5 M4, M5; «Проверка ролика» |
| Trial mode availability | Ch. 1 M6; Ch. 6 M1 |

---

## 3. SIDEBAR TOOLS & EXTRAS

### «Проверка ролика»
- Fields «Хук на видео» and «Описание ролика», filled from Chapters 3–5 once opened from Ch. 5 M4 or M5.
- Vertical preview, character counter (1 920), «Скопировать комплект».
- 7 checks:
  1. Хук понятен и виден от начала до конца
  2. Описание выполняет обещание хука; факты проверены
  3. Кадр и звук можно использовать
  4. Текст не перекрыт интерфейсом в предпросмотре
  5. Готовый файл просмотрен со звуком
  6. Выбран нужный аккаунт и режим публикации
  7. Исходник и описание сохранены отдельно
- **Update:** limit differs from the 1 900 in the new prompt; nick and dash checks from Ch. 3 M4 are missing here.

### «Рюкзак»
- «Мои ответы» by chapter, with download as TXT.
- «На повторении»: missions saved with «Повторить позже».
- «Инструменты»: links to the check, calendar and help center.
- «Промпт редактора», «Стикеры Кадра» (zip and `stickers.html`), «Резервная копия прогресса» (JSON).
- **Update:** «Промпт редактора» is the old `editorPrompt`. There is no hooks prompt and no new description prompt.

### «Календарь»
- 60-day cycles, or 30-day repeats, in regular, trial or mixed mode.
- Plan per day: from 3 up to 10, or up to 9 + 9 in mixed mode. Fields for actual posts, own trial plan and a note.
- Several cycles are kept side by side.
- **Update:** no prompts or GPT references. Nothing outdated found.

### «Награды»
- 7 badges, one per finished chapter. An earned badge can be set as the profile picture.
- **Update:** nothing. No prompts or links.

### «Центр помощи»
- **43 cards:** Ch. 1 – 7, Ch. 2 – 8, Ch. 3 – 7, Ch. 4 – 4, Ch. 5 – 7, Ch. 6 – 4, Ch. 7 – 3, «Приложение Кадр» – 3.
- Search, chapter filter, bookmarks, error report template.
- External links: Meta, Instagram, Apple and Pexels help pages.

| Card or text | What to update |
|---|---|
| «GPT для триггеров не открывается» | Rewrite for a normal chat. It refers to a link in step 1 and «промпт для хуков из шага 2». The main hooks prompt is now in step 1 |
| «Хук на скриншоте закрыт или обрезан» | «GPT не должен додумывать слова» → «чат» |
| «Чат присылает разбор и варианты…» | «настройка из шага 3»: depends on which prompt stays |
| «В новом чате пропали мои настройки» | «Отправь промпт из шага 3», «заменил все поля в квадратных скобках» |
| «Описание не помещается в 1 920 символов» | Align the limit with the prompt |
| Error report | Support address placeholder |

Renaming «GPT для триггеров не открывается» changes its bookmark ID, so users who saved it lose that bookmark.

### Other
- **«Профиль»:** name, daily goal, 7-day activity, sound, cloud saving through «Войти через ChatGPT», text export.
- **`references.html`:** 188 unique Reels links, with «watched» marks and jump to a number.

---

## 4. ASSETS & PROMPTS INVENTORY

### `dist/assets/`

| Folder or group | Files | Used in |
|---|---|---|
| `ch3-m1/` | `1.jpg`–`5.jpg` | Ch. 3 M1 gallery |
| `ch3-m2/` | `ref-cat.jpg` | Ch. 3 M2 demo |
| `fonts/` | Unbounded cyrillic and latin `.woff2`, licence | Whole app |
| `pins/` | `camera`, `idea`, `editor`, `film`, `clapper`, `calendar`, `growth` (`.webp`) | Badges |
| `practice/` | `book-cover-source.mp4`, `book-cover-edit.mp4`, 2 posters | Ch. 4–5 |
| `stickers/` | 8 `.svg` (7 badges and `award`), `README.txt` | Рюкзак |
| `worlds/` | `stage-2` to `stage-7`, each `-wide` and `-mobile` (`.webp`) | Chapter maps |
| `stage-wide.webp`, `stage-portrait.webp` | 2 | Chapter 1 map |
| `security-1…4` (`.jpg`) | 4 | Ch. 1 M1 |
| `roman-*` | 22 `.jpg`, 1 `.png` | Ch. 1 M1–M5 |
| `followers.jpg` | 1 | Ch. 1 M3 |
| `reset-menu`, `reset-content`, `reset-explanation` (`.png`) | 3 | Ch. 2 M1 |
| `hook-trigger.jpg` | 1 | Ch. 2 M4 |
| `telegram-ad-blurred.jpg` | 1 | Ch. 2 M5 |
| `click.svg` | 1 | Mascot Клик |
| `route-control.js` | 1 | Map/list switch (script, not an image) |

**Notes**
- **Not in git yet:** `ch3-m2/ref-cat.jpg`. If only the code is committed, the Ch. 3 M2 demo image will be missing.
- **Apparently unused:** `permissions.jpg`, `quality.jpg`, `reuse.jpg`, `status.jpg`, `tags.jpg`, `type.jpg` (replaced by `roman-*` versions), `studio.svg`, `studio-camcorder.webp`. Check before deleting.
- **Heaviest image:** `roman-account-management-private.png`, 1.3 MB. The phone number in it is hidden.

### Keys in `dist/prompts.js` (`window.COURSE_PROMPTS`)

| Key | Content | Length | Used in |
|---|---|---|---|
| `hooks` | 3 hook variants close to the reference; matches `hookpromt.txt` | 4 108 characters | Ch. 3 M1, «01 / ХУК» |
| `description` | «Reels Writer — редактор описаний для Instagram Reels»; matches `textpromt.txt` | 4 400 characters | Ch. 3 M1, «02 / ОПИСАНИЕ» |

### Prompts stored elsewhere

| Name | File | Used in |
|---|---|---|
| `prompt()` | `app.js` | Ch. 1 M5, bio |
| `nichePrompt()` | `course.js` | Ch. 2 M3, keywords |
| `m3HookPrompt` | `course.js` | Ch. 3 M2, hook style |
| `editorPrompt` | `course.js` | Ch. 3 M3, Рюкзак, TXT export |
| `m3Corrections` (5) | `course.js` | Ch. 3 M4, fixes |
