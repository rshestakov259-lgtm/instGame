/* Practical work for missions 19–42. Indices and answer_<id> are shared with the original workbook. */
const workshop = [
  {
    steps:['Открой в галерее раздел «Видео» (не общую ленту фото) и выключи звук — подложка должна работать глазами.', 'Пролистай последние 2–3 месяца и отложи в «Избранное» 5–10 кандидатов.', 'Прогони каждый ролик через **5 правил отбора**: **вертикаль 9:16**, **длительность 6–12 секунд**, **спокойное движение без тряски и склеек**, **свободная зона под текст хука**, **без чужого текста и водяных знаков**.']
  },
  {
    steps:['**База камеры и света:** протри линзу, включи **вертикаль 9:16** (1080p или 4K, 30–60 fps), встань **лицом или вполоборота к свету** (к окну или улице), а не спиной к нему.', '**Сними 3 дубля за один подход:** в одной локации сделай **3 разных действия или ракурса по 10–15 секунд** (с запасом, чтобы потом спокойно выбрать чистые 6–12 сек). Не переживай, если в начале ещё заходишь в кадр или стоишь крупно — **на монтаже видео легко подрезать и кадрировать** под текст.', '**Проверь дубль сразу на месте:** открой видео **без звука** — проверь резкость, свет и отсутствие тряски. Если картинка мыльная или тёмная — пересними сразу, пока не ушёл с локации.']
  },
  {
    steps:['Подбираю три действия, которые понятны по рукам, предмету или экрану без портрета.', 'Для чужого исходника открываю страницу конкретного клипа и условия использования. Записываю автора, ссылку и выбранный фрагмент.', 'Если источник проверить нельзя, снимаю свой дубль. В учебной анимации ниже можно потренироваться прямо сейчас.'],
    example:'Для книжного блога подойдут три разных действия: развернуть обложку, приклеить закладку, поставить книгу на полку. Каждое можно снять руками за один дубль.',
    label:'Три сюжета без лица и источник кадров', hint:'1. Закладка крупным планом — сниму сам. 2. …'
  },
  {
    steps:['В галерее создаю три альбома для исходников, выбранных фрагментов и публикаций.', 'Имя строю из темы, действия и номера дубля. Оригинал оставляю там, где его легко найти.', 'Для использованного кадра записываю отрезок и дату выхода. Проверяю, что нужный исходник находится по этой записи.'],
    example:'В альбоме «Исходники» лежит «обложка_штамп_02». В заметке к публикации указано «03–09 с, ролик про читаемость». Через неделю легко взять другой момент.',
    label:'Мои альбомы и названия первых пяти файлов', hint:'Исходники / Фрагменты / Опубликовано. Имена: …'
  },
  {
    steps:['Просматриваю один исходник и нахожу три разных момента: начало действия, его развитие и результат.', 'Выбираю точку входа. Проверяю первый и последний кадр выбранного отрезка.', 'Для каждого варианта записываю, какую мысль он иллюстрирует. В учебном клипе можно передвинуть начало на шкале.'],
    example:'На 0–6 с лист превращается в обложку со штампом. На 3–9 с видны оттиск и движение валика. На 6–12 с лучше читается готовый рисунок. Для хука про один акцент я выбираю середину.',
    label:'Три отрезка одного файла и тема каждого', hint:'00:00–00:06 — …\n00:03–00:09 — …\n00:06–00:12 — …'
  },
  {
    steps:['Беру три идеи и нахожу для каждой конкретный видеофайл.', 'Записываю хук и границы фрагмента. Читаю хук вслух и смотрю выбранные секунды.', 'Отмечаю одну пару для первого монтажа. Она появится в следующей миссии, а две другие останутся в видеобанке.'],
    example:'Тема — читаемость обложки. Хук — «Почему обложку трудно прочитать с телефона?» Файл — обложка_штамп.mp4. Отрезок — 00:03–00:09. В эти шесть секунд видны оттиск и движение валика.'
  },
  {
    steps:['Сверяюсь с парой из видеобанка, создаю проект в Edits и добавляю выбранный файл.', 'На временной шкале оставляю 5–6 секунд одного законченного действия. Смотрю, как начинается и чем заканчивается движение.', 'Сохраняю название проекта и длительность клипа. Если при монтаже выбрал другой отрезок, записываю новые границы.'],
    example:'В проекте «Книга_01» беру из 12-секундной анимации участок 00:03–00:09. Штамп и валик остаются в кадре, перед началом движения нет лишней паузы.',
    label:'Мой проект и длительность клипа', hint:'Книга_01, 6 секунд. Если изменил отрезок, запиши новые границы.'
  },
  {
    steps:['Беру хук из выбранной пары или из третьей главы. Если нужно, уточняю формулировку и разбиваю длинную фразу по смыслу.', 'В Edits растягиваю слой текста от первого до последнего кадра. Проверяю контраст над самым светлым и самым тёмным местом.', 'Открываю предпросмотр на телефоне. Читаю фразу, не приближая экран, и сверяю края с кнопками и подписью.'],
    example:'В учебном монтаже вопрос занимает две-три короткие строки на свободном участке листа. Штамп и рисунок остаются видны. Сравни исходник и готовый экспорт.',
    label:'Хук, который появится в моём ролике', hint:'Почему обложку трудно прочитать с телефона?'
  },
  {
    steps:['Решаю, что должно быть слышно: собственный голос, шум действия или музыка.', 'Выбираю разрешённый источник. Если беру трек из библиотеки приложения, проверяю доступность для этой публикации и аккаунта.', 'Прослушиваю начало и конец в наушниках и через динамик. Сохраняю название звука и его источник.'],
    example:'Могу отдельно записать звук штампа на своём столе и совместить его с касанием листа. Учебные MP4 идут без аудио, поэтому на них удобно проверить свою звуковую дорожку.',
    label:'Какой звук я использую и откуда он', hint:'Запись собственного штампа | записал сам | касание на второй секунде.'
  },
  {
    steps:['Экспортирую ролик и открываю сохранённый файл в обычной галерее.', 'Один раз смотрю ролик целиком со звуком. Второй раз ставлю на паузу в начале и конце и проверяю хук.', 'Если нашёл дефект, исправляю исходный проект, экспортирую снова и отмечаю результат по новой версии.'],
    example:'Текст виден в начале, но исчезает перед последним движением. Возвращаюсь на шкалу, продлеваю текстовый слой и заново открываю экспорт.',
    label:'Проверка файла после экспорта', hint:'Что исправил и какую версию проверил.'
  },
  {
    steps:['Открываю создание Reel, выбираю проверенный экспорт и вставляю полное описание.', 'Выбираю обложку и доступный режим показа. Ещё раз сверяю вид текста и звук.', 'Если ролик вышел, проверяю описание до последней строки и сохраняю ссылку. Если пока не публикую, сверяю файл или черновик и записываю, где его найду.'],
    example:'После публикации записываю ссылку и «пятница, 18:30, обычный». Если оставил ролик на потом, пишу «Книга_01, черновик в Instagram» и проверяю, что он открывается.',
    label:'Мой опубликованный ролик или проверенный черновик', hint:'Ссылка на Reel или название файла либо черновика.'
  },
  {
    steps:['При сбое фиксирую, на каком этапе он появился: в проекте, в экспорте или уже в Instagram.', 'Сначала проверяю опубликованную версию в профиле. Это помогает случайно не выпустить дубликат.', 'Выбираю подходящий сценарий ниже и записываю, что проверю после исправления.'],
    example:'Если исчез конец описания, сверяю его с сохранённым текстом и проверяю последнюю строку после редактирования. Если пропал звук, сначала слушаю локальный экспорт.',
    label:'Как я поступлю при сбое', hint:'Симптом → первое действие → как проверю результат.'
  },
  {
    steps:['Открываю экран публикации и смотрю, какие режимы предлагает мой аккаунт.', 'Выбираю обычные Reels, пробные или оба варианта. Учитываю, сколько самостоятельных роликов успею подготовить.', 'Запоминаю режим в практикуме. Он подставится в план и в новый календарь.'],
    example:'Если у меня готов один ролик и доступен только обычный показ, я начинаю с него. День можно отметить даже при меньшем объёме, чем в авторском плане.',
    label:'Мой режим и почему он подходит', hint:'Обычный: есть время собрать одну качественную публикацию после работы.'
  },
  {
    steps:['Сверяю авторский ориентир на первые три дня с запасом готовых файлов.', 'Отдельно записываю свой посильный план. Если смешанный режим недоступен, считаю только обычные публикации.', 'Вечером отмечаю фактический выпуск. План и факт храню отдельно, чтобы видеть реальную нагрузку.'],
    example:'Авторский ориентир обычного режима начинается с 3, 4 и 5 роликов. При двух готовых исходниках мой рабочий план может быть 1, 1 и 2. В календарь по факту попадёт только вышедшее.',
    label:'Мой план на первые три дня', hint:'День 1 — … обычных / … пробных. День 2 — … День 3 — …'
  },
  {
    steps:['Отмечаю в расписании отдельное время на поиск темы, подготовку и монтаж.', 'Выбираю окна, когда могу проверить публикацию после выхода.', 'Оставляю короткое вечернее окно для записи факта в календарь и подготовки следующего файла.'],
    example:'08:30 — поиск и текст. 13:00 — монтаж первого ролика. 18:30 — публикация, проверка ссылки и запись факта. На следующий день могу поменять окна под работу.',
    label:'Окна работы и публикаций', hint:'Утро — … День — … Вечер — … Запас готовлю в …'
  },
  {
    steps:['При наличии пробного режима записываю время первого показа и время следующей проверки.', 'Смотрю доступные показатели и сравниваю две отметки одного ролика. Сохраняю значения с их возрастом.', 'Принимаю одно решение: оставить пробным, показать всем или вернуться позже. Если режима нет, разбираю учебный случай.'],
    example:[
      'Ролик ещё растёт. Через 24 часа было 1 400 просмотров, через 48 — 2 100. За сутки прибавилось 700. Оставляю ролик пробным и проверю снова через 72 часа.',
      'Рост почти остановился. Через 24 часа было 104 000 просмотров, через 48 — 104 200. За сутки прибавилось всего 200, а тема подходит моим подписчикам. Показываю ролик всем. В календарь как новый ролик его не записываю.'
    ],
    label:'Моё решение по пробному ролику или учебному случаю', hint:'Результат в 24 и 48 часов | решение | следующее время проверки.'
  },
  {
    steps:['Открываю календарь, выбираю дату старта и сверяю режим.', 'Выбираю день 1 и ввожу фактические количества. Если публикаций пока не было, указываю 0.', 'Нажимаю «Отметить день», возвращаюсь в миссию и проверяю, что отметка появилась.'],
    example:'Планировал три обычных публикации, вышли две. Записываю 2 обычных и 0 пробных. В заметке сохраняю, что для третьего ролика предстоит проверить звук.',
    label:'Мой первый день в календаре', hint:'Дата старта, фактический выпуск и запас на завтра.'
  },
  {
    steps:['После паузы смотрю последнюю фактическую отметку и доступные материалы.', 'Для первого дня выбираю ближайший готовый ролик. На второй и третий дни распределяю оставшиеся задачи.', 'Продолжаю свой календарь или начинаю отдельный цикл. Предыдущие отметки остаются доступны в списке циклов.'],
    example:'Понедельник — один готовый ролик и поиск двух тем. Вторник — снять два кадра и выпустить один. Среда — проверить первые цифры и решить, готов ли я увеличить темп.',
    label:'Три дня после перерыва', hint:'День 1 | День 2 | День 3. Что подготовлю заранее?'
  },
  {
    steps:['Выбираю три ролика одного режима и один возраст для замера, например через 72 часа после публикации. Если своих роликов пока мало, беру учебные данные.', 'Для своих роликов записываю тему, ссылку, режим, возраст и просмотры. Добавляю охват и сохранения, если они видны.', 'Оставляю неизвестные показатели пустыми. На учебных данных сверяю условия замера, затем сравниваю просмотры и долю сохранений.'],
    example:'В учебном примере один ролик получил 6 000 просмотров и 48 сохранений при охвате 4 000 аккаунтов. Доля сохранений от охвата равна 48 ÷ 4 000 × 100 = 1,20%.',
    label:'Три замера статистики', hint:'Три ролика в одном возрасте и режиме показа.'
  },
  {
    steps:['Сначала проверяю, что у роликов совпадают возраст и режим. Затем выбираю один показатель для сравнения.', 'Смотрю и абсолютное число просмотров, и долю сохранений от охвата, если доступны оба числа.', 'Записываю сильную тему и три новых угла. Для каждого указываю, на какой вопрос зрителя отвечает ролик.'],
    example:'Обложка с большим охватом дала 0,50% сохранений, а ролик про размер шрифта — 1,20%. Для серии про шрифт проверю три вопроса: какой размер читается, где теряется контраст, сколько строк оставлять.',
    label:'Тема, наблюдение и три новых угла', hint:'Тема: … Подтверждение: … Следующие три вопроса: …'
  },
  {
    steps:['Проверяю статус аккаунта, доступность публикации и возраст замера.', 'Смотрю первый кадр с выключенным звуком. Прошу себя сформулировать обещание хука одним предложением.', 'Выбираю один следующий шаг. Остальные условия сохраняю похожими и записываю дату повторной проверки.'],
    example:'У нескольких роликов мало просмотров. Я вижу, что первые слова закрыты интерфейсом, и в следующей серии меняю положение хука. Отдельно фиксирую метрику и возраст замера.',
    label:'Одно наблюдение и ближайшая проверка', hint:'Что вижу | что проверил | одно изменение | когда сверю.'
  },
  {
    steps:['Записываю, какого изменения в цифрах жду.', 'Готовлю три самостоятельных ролика по близкой теме. Для серии меняю один элемент и записываю, что оставлю прежним.', 'До выхода выбираю метрику и срок замера. Записываю, при каком результате продолжу эксперимент, а после замеров уточняю решение.'],
    example:[
      'Гипотеза. Если начать ролик с конкретного вопроса про обложку, зрители будут чаще его сохранять.',
      'Одно изменение. В трёх новых разборах обложек заменю общее вступление вопросом вроде «Почему заголовок теряется на маленьком экране?». Сохраню обычный режим показа и формат: шесть секунд видео, одна правка в описании.',
      'Метрика. Для каждого ролика делю сохранения на охват и умножаю на 1 000. Сравниваю медианы двух серий. Для каждой серии это число посередине, если расположить три результата по порядку.',
      'Срок. Смотрю статистику каждого ролика через 72 часа после выхода. Сравниваю серии после третьего замера.',
      'Решение в учебном примере. Было 7 сохранений на тысячу охваченных аккаунтов, стало 12. Оставлю хук-вопрос ещё на одну серию и посмотрю, повторится ли результат.'
    ]
  },
  {
    steps:['Открываю выводы о темах и предстоящий эксперимент.', 'Распределяю на неделю проверенные темы, новые идеи и свои специальные публикации. На каждый день назначаю посильный объём.', 'Назначаю дату разбора. Когда нужен следующий цикл, открываю календарь и выбираю повторение второго месяца.'],
    example:'Пн — размер шрифта, ср — контраст, пт — новый разбор обложки подписчика с разрешения. В воскресенье сравню сохранения в одном возрасте и выберу тему продолжения.',
    label:'План следующей недели и дата разбора', hint:'День | тема | формат | сколько роликов. Итоги посмотрю …'
  },
  {
    steps:['Сверяю четыре результата ниже: видеобанк, опубликованный ролик, ритм и эксперимент.', 'Записываю себе короткую инструкцию на следующую неделю с местом хранения исходников и временем разбора.', 'Скачиваю ответы или открываю рюкзак. В профиле проверяю, включено ли облачное сохранение для следующего устройства.'],
    example:'В воскресенье снимаю исходники. Накануне публикации выбираю тему и хук. После выхода сохраняю ссылку, через 72 часа записываю цифры. В пятницу выбираю одно изменение для следующей серии.',
    label:'Моя рабочая памятка на неделю', hint:'Где исходники | когда готовлю | как публикую | что измеряю | когда принимаю решение.'
  }
];

const exportChecks = ['Файл длится 5–6 секунд', 'Хук виден с первого до последнего кадра', 'Телефон показывает текст целиком',
  'Звук прослушан или тишина выбрана осознанно', 'В начале и конце только нужные кадры'];
const montagePairNumbers = [1,2,3];
const montagePairFields = [
  ['topic','Тема','Читаемость обложки','укажи тему.'],
  ['hook','Хук','Почему обложку трудно прочитать с телефона?','запиши хук.'],
  ['file','Файл','обложка_штамп.mp4','укажи имя исходного файла.'],
  ['segment','Отрезок','00:03–00:09','укажи начало и конец отрезка.']
];
const experimentFields = [
  ['experimentHypothesis','Гипотеза','Чего ждёшь и почему?','Запиши гипотезу, которую сможешь проверить по цифрам.'],
  ['experimentChange','Одно изменение','Что изменишь в трёх роликах и что оставишь прежним?','Запиши, что именно изменишь в серии.'],
  ['experimentMetric','Метрика','Например, сохранения на 1 000 охваченных аккаунтов','Укажи, какой показатель будешь сравнивать.'],
  ['experimentTiming','Срок','Например, через 72 часа после выхода каждого ролика','Укажи, когда снимешь показатели и сравнишь результаты.'],
  ['experimentDecision','Решение','Если замеров ещё нет, запиши, при каком результате продолжишь.','Запиши своё решение или условие, по которому примешь его после замеров.']
];
const montagePairKey = (n,key) => 'pair_'+n+'_'+key;
const rhythmModes = {main:'Только обычные',trial:'Только пробные',both:'Обычные и пробные'};
const metricFields = {topic:'Тема',link:'Ссылка на Reel',mode:'Режим',hours:'Возраст при замере, ч',views:'Просмотры',reach:'Охваченные аккаунты',saves:'Сохранения'};
const sampleStats = [
  {topic:'Один акцент на обложке',mode:'Обычный',hours:72,views:12000,reach:9000,saves:45},
  {topic:'Как подобрать размер шрифта',mode:'Обычный',hours:72,views:6000,reach:4000,saves:48},
  {topic:'Что меняет цвет бумаги',mode:'Обычный',hours:72,views:9000,reach:6000,saves:18}
];
const sampleQuestions = [
  {key:'insightSampleConditions',label:'Почему эти замеры можно сравнить?',
    options:['У них одинаковый охват','Совпадают возраст при замере и режим показа'],correct:1,
    hint:'Посмотри на режим и часы замера в каждой строке.'},
  {key:'insightSampleViews',label:'Какой ролик набрал больше всего просмотров?',
    options:sampleStats.map(row=>row.topic),correct:0,
    hint:'Сравни три значения в столбце «Просмотры».'},
  {key:'insightSampleSaves',label:'Какую тему взять для серии, если цель — больше сохранений на тот же охват?',
    options:sampleStats.map(row=>row.topic),correct:1,
    hint:'Сравни доли. У второго ролика 48 ÷ 4 000 × 100 = 1,20%.'}
];
const metricKey = (n, key) => 'insight_' + n + '_' + key;
const metricRows = f => [1,2,3].map(n => Object.fromEntries(Object.keys(metricFields).map(k => [k,f[metricKey(n,k)] ?? ''])));
const hasValue = v => v !== undefined && v !== null && String(v).trim() !== '';
const isCount = v => hasValue(v) && Number.isSafeInteger(Number(v)) && Number(v) >= 0;
const percent = (saves, reach) => isCount(saves) && isCount(reach) && Number(reach) > 0
  ? (Number(saves) / Number(reach) * 100).toLocaleString('ru',{minimumFractionDigits:2,maximumFractionDigits:2}) + '%' : '—';

function workshopRoute(i) {
  return block('Как я это делаю','<ol class="work-steps">' + workshop[i-18].steps.map(s => '<li>' + esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>') + '</li>').join('') + '</ol>');
}
function workshopExample(i) {
  if (!workshop[i-18].example) return '';
  const examples=[].concat(workshop[i-18].example);
  return '<details class="work-example"><summary>Разобрать на примере</summary>'+
    examples.map(example=>'<p>'+esc(example)+'</p>').join('')+'</details>';
}
const bankShots = [
  ['bankShot1','Наливаю кофе на кухне, галерея'],
  ['bankShot2','Рыжий кот, Pexels'],
  ['bankShot3','Иду по набережной, снято со спины, галерея']
];
/* До bankShot1–3 миссия 19 хранила пять пар bankFile/bankTopic. Старые записи остаются видимыми и редактируемыми. */
const oldBankRows = [1,2,3,4,5].map(n => ['bankFile'+n,'bankTopic'+n]);
function bankForm() {
  const old=oldBankRows.flatMap(([file,topic],n)=>[[file,'Исходник '+(n+1)+': имя видео'],[topic,'Исходник '+(n+1)+': тема']])
    .filter(([key])=>hasValue(state.fields[key]));
  return bankShots.map(([key,hint],n)=>field(key,'Видео '+(n+1)+': что на видео и откуда',hint)).join('') +
    (old.length?detail('Ранее сохранённый список',old.map(([key,label])=>field(key,label)).join('')):'');
}
const takeShots = [
  ['takeShot1','Сижу с ноутбуком у окна, 12 сек'],
  ['takeShot2','Наливаю кофе на кухне, 14 сек'],
  ['takeShot3','Иду по набережной, 11 сек']
];
function takeForm() {
  return takeShots.map(([key,hint],n)=>field(key,'Видео '+(n+1)+': что снял и где',hint)).join('');
}
const takeExamples = [
  {file:'shoot-1.mp4',good:true,badge:'Годно · Сразу готово',text:'Сижу с ноутбуком за столиком — над головой уже есть свободное место. Такое видео можно брать в работу почти без обрезки и сразу ставить триггер сверху.'},
  {file:'shoot-reframe.mp4',good:true,badge:'Годно · Под обрезку',text:'Видео начинается с пустого кадра, и только потом я подхожу и сажусь за стол. Если нужно сразу быть в кадре с первой секунды, видео не бракуем — просто подрезаем начало до момента, когда я уже сижу.'},
  {file:'shoot-2.mp4',good:true,badge:'Годно · Под укрупнение',text:'Сажусь за стол в чистой локации. Здесь лучше подрезать начало до момента, когда я уже сижу, чуть укрупнить кадр и сдвинуть меня ближе к верхнему краю. Тогда текст отлично ляжет в нижней части видео — на чистом фоне он будет хорошо читаться.'}
];
function takeCallout() {
  return '<div class="work-callout"><strong>Не удаляй дубль раньше времени — на монтаже его легко поправить</strong><ul>'+
    '<li><strong>Подрезать можно с двух концов:</strong> если в начале ты ещё заходишь в кадр или поправляешь камеру, а в конце тянешься нажать «Стоп» — это не брак. На монтаже начало сдвигается вперёд, а конец подтягивается ближе к началу, оставляя чистую середину.</li>'+
    '<li><strong>Кадр можно укрупнить и сдвинуть:</strong> не обязательно, чтобы место под текст выглядело идеально сразу при съёмке. Видео можно приблизить, чуть сместить края, а текст поставить не только над головой, но и в нижней части кадра. Как именно обрезать и форматировать подложку — разберём дальше в главе про монтаж.</li></ul></div>';
}
const shotExamples = [
  {file:'good-face.mp4',good:true,badge:'Годно · С лицом',text:'Базовый удобный кадр для размещения текста. Выражает конкретную эмоцию — отлично подойдёт для рассказа или информативного триггера.'},
  {file:'good-faceless.mp4',good:true,badge:'Годно · Без лица',text:'Съёмка со спины — лицо показывать не нужно, в кадре есть живая динамика и достаточно места для текста.'},
  {file:'good-pexels.mp4',good:true,badge:'Годно · Сток (Pexels)',text:'Тематическое видео с котом, подобранное по ключевым словам под смысл триггера (как для нашей истории про Барона), со свободным пространством под текст.'},
  {file:'bad.mp4',good:false,badge:'Брак · Не берём',text:'Слишком короткое видео — в среднем подложки должны длиться от 6 до 12 секунд, чтобы на них можно было нормально смонтировать ролик.'}
];
const shotIcons='<svg class="shot-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><svg class="shot-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>';
function shotShowcase(folder,examples) {
  return '<div class="shot-grid">'+examples.map(({file,good,badge,text})=>
    '<figure class="shot-card"><div class="shot-player"><video muted playsinline disablepictureinpicture preload="metadata" aria-label="'+badge+'" poster="assets/'+folder+'/'+file.replace('.mp4','.jpg')+'" src="assets/'+folder+'/'+file+'"></video>'+
    '<div class="shot-bar"><button type="button" class="shot-toggle" aria-label="Воспроизвести">'+shotIcons+'</button><span class="shot-progress" aria-hidden="true"><i></i></span>'+
    '<button type="button" class="shot-expand" aria-label="Открыть на весь экран: '+badge+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg></button></div></div>'+
    '<figcaption><strong class="shot-badge '+(good?'is-good':'is-bad')+'">'+badge+'</strong><p>'+text+'</p></figcaption></figure>').join('')+'</div>';
}
function toggleShot(video) {
  if (!video.paused) return video.pause();
  document.querySelectorAll('.shot-player video').forEach(other=>{if(other!==video)other.pause();});
  video.play().catch(error=>{if(error.name!=='AbortError')toast('Не получилось запустить видео. Попробуй ещё раз.');});
}
/* Просмотр видео в том же оформлении, что и лайтбокс скриншотов главы 3 (.m3-lb). */
let shotBox=null;
function openShot(button) {
  closeShot();
  const source=button.closest('.shot-player').querySelector('video'), caption=source.getAttribute('aria-label');
  source.pause();
  const el=document.createElement('div');
  el.className='m3-lb shot-lb';
  el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Видео: '+caption);
  el.innerHTML='<div class="m3-lb-top"><span></span><button type="button" class="m3-lb-close" aria-label="Закрыть">×</button></div>'+
    '<div class="m3-lb-stage"><div class="shot-player"><video muted playsinline loop disablepictureinpicture aria-label="'+esc(caption)+'" poster="'+source.getAttribute('poster')+'" src="'+source.getAttribute('src')+'"></video>'+
    '<button type="button" class="shot-toggle" aria-label="Воспроизвести">'+shotIcons+'</button></div></div><p class="m3-lb-cap">'+esc(caption)+'</p>';
  const video=el.querySelector('video');
  video.addEventListener('loadedmetadata',()=>el.style.setProperty('--shot-ratio',video.videoWidth/video.videoHeight));
  el.addEventListener('click',event=>{
    if(event.target.closest('.m3-lb-close')||!event.target.closest('.shot-player,.m3-lb-cap'))closeShot();
  });
  document.body.appendChild(el);
  document.documentElement.classList.add('m3-lb-lock');
  shotBox={el,button};
  el.querySelector('.m3-lb-close').focus();
  toggleShot(video);
}
function closeShot() {
  if(!shotBox)return;
  const {el,button}=shotBox;
  shotBox=null;
  el.querySelector('video').pause();
  el.remove();
  document.documentElement.classList.remove('m3-lb-lock');
  if(button.isConnected)button.focus({preventScroll:true});
}
function stockGuide() {
  return '<p>Возьми вертикальное видео без авторских ограничений под тему своего хука. Четыре надёжных бесплатных стока:</p><div class="actions">'+
    [['https://www.pexels.com/videos/','Pexels'],['https://pixabay.com/videos/','Pixabay'],['https://mixkit.co/free-stock-video/','Mixkit'],['https://coverr.co/','Coverr']]
      .map(([url,label])=>actionLink(url,label)).join('')+'</div>'+
    '<p><strong>Как искать:</strong> вводи ключевые слова на английском, например <code>cat</code>, <code>coffee pouring</code>, <code>city walk</code>, и включай фильтр Vertical / 9:16.</p>'+
    '<p class="note">Фоном может стать и красивое вертикальное фото, например с Pexels или Pixabay. Как работать с ним в редакторе, разберём в главе про монтаж.</p>'+
    '<p class="work-callout"><strong>Учти:</strong> стоки и кадры без лица — удобный вариант для старта, но без лица сложнее выстроить личный бренд, а доверие аудитории обычно ниже, чем когда зритель видит живого человека.</p>';
}
function montagePairsForm(){
  return '<div class="work-rows">'+montagePairNumbers.map(n=>{
    const [topic,hook,file,segment]=montagePairFields.map(([key,label,hint])=>
      (key==='hook'?area:field)(montagePairKey(n,key),label,hint));
    const checked=Number(state.fields.montagePair)===n?'checked':'';
    return `<fieldset><legend>Пара ${n}</legend>${topic}${hook}<div class="work-grid">${file}${segment}</div>
      <label class="check"><input type="radio" name="montagePair" data-field="montagePair" value="${n}" ${checked}>Возьму эту пару для монтажа</label></fieldset>`;
  }).join('')+'</div>';
}
function selectedMontagePair(f=state.fields){
  const n=Number(f.montagePair);
  return montagePairNumbers.includes(n)&&montagePairFields.every(([key])=>hasValue(f[montagePairKey(n,key)]))?n:null;
}
function montageHook(f=state.fields){
  const n=selectedMontagePair(f);
  if(!n)return f.answer_25;
  const edited=f[montagePairKey(n,'montageHook')];
  return hasValue(edited)?edited:f[montagePairKey(n,'hook')];
}
function montagePairText(n,f=state.fields){
  return montagePairFields.filter(([key])=>hasValue(f[montagePairKey(n,key)]))
    .map(([key,label])=>label+': '+f[montagePairKey(n,key)]).join('\n');
}
function metricsForm() {
  return '<div class="work-rows">' + [1,2,3].map(n => {
    const key = k => metricKey(n,k);
    return '<fieldset><legend>Ролик ' + n + '</legend><div class="work-grid">' + field(key('topic'),metricFields.topic,'Как подобрать размер шрифта') +
      field(key('link'),metricFields.link,'https://www.instagram.com/reel/…','url') + select(key('mode'),metricFields.mode,['Обычный','Пробный']) +
      field(key('hours'),metricFields.hours,'72','number') + field(key('views'),metricFields.views,'0','number') +
      field(key('reach'),metricFields.reach + ' (если видно)','','number') + field(key('saves'),metricFields.saves + ' (если видно)','','number') + '</div></fieldset>';
  }).join('') + '</div>';
}
function practiceRoute(key,label,options){
  return `<label class="field">${label}<select data-field="${key}">${Object.entries(options).map(([value,title])=>
    `<option value="${value}" ${state.fields[key]===value?'selected':''}>${title}</option>`).join('')}</select></label>`;
}
function sampleMetricFeedback(question){
  const answer=state.fields[question.key];
  if(!answer)return '';
  return answer===question.options[question.correct]?'Верно.':question.hint;
}
function sampleMetricsPractice(){
  return '<p class="note">Это учебные числа. Твои замеры сохраняются отдельно.</p>'+statsTable(sampleStats)+sampleQuestions.map(question=>
    select(question.key,question.label,question.options)+
    `<p class="note" id="${question.key}Feedback" role="status">${sampleMetricFeedback(question)}</p>`).join('');
}
function workshopPractice(i) {
  const w = workshop[i-18], legacy = state.fields['answer_'+i];
  const pair=i===25?selectedMontagePair():null;
  let html;
  if (i===18) html=bankForm();
  else if (i===19) html=takeForm();
  else if (i===23) html=montagePairsForm();
  else if (pair) html='<p class="note">В предпросмотре уже есть хук из выбранной пары. Если нужно, уточни его здесь.</p>'+
    area(montagePairKey(pair,'montageHook'),'Моя правка хука (необязательно)','Запиши новый вариант хука.');
  else if (i===27) html=exportChecks.map((s,n)=>check('exportCheck'+n,s)).join('');
  else if (i===28) {
    const draft=state.fields.releaseRoute==='draft';
    html=practiceRoute('releaseRoute','На каком этапе твой ролик?',{published:'Ролик опубликован',draft:'Готов файл или черновик'})+
      `<div id="releasePublished" ${draft?'hidden':''}>`+field('publishedUrl','Ссылка на мой Reel','https://www.instagram.com/reel/…','url')+
      '<div class="work-grid">'+field('publishedDate','Дата публикации','','date')+field('publishedTime','Местное время','','time')+'</div>'+
      select('publishedMode','Как опубликован ролик',['Обычный','Пробный'])+
      area('publishedPlace','Где ролик виден после выхода (необязательно)','Например, в разделе Reels и основной сетке.')+'</div>'+
      `<div id="releaseDraft" ${draft?'':'hidden'}>`+field('draftLocation','Название файла или черновика','Книга_01 — черновик в Instagram')+
      check('draftVerified','Я открыл файл или черновик, проверил хук и звук и сверил полное описание')+'</div>';
  } else if (i===36) {
    const sample=state.fields.insightRoute==='sample';
    html=practiceRoute('insightRoute','Какие ролики разбираешь?',{own:'Свои ролики',sample:'Учебные примеры'})+
      `<div id="insightOwn" ${sample?'hidden':''}>`+
      (isReelUrl(state.fields.publishedUrl)&&state.fields.releaseRoute!=='draft'?'<button class="secondary" data-use-release>Взять ссылку и режим из главы 5</button>':'')+
      '<p id="metricInputStatus" class="note" role="status">'+metricInputMessage()+'</p>'+metricsForm()+
      `</div><div id="insightSample" ${sample?'':'hidden'}>`+sampleMetricsPractice()+'</div>';
  } else if (i===34) html='<button class="secondary" data-open-calendar-day-one>Заполнить первый день в календаре</button>';
  else if (i===39) html=experimentFields.map(([key,label,hint])=>area(key,label,hint)).join('');
  else html=area('answer_'+i,w.label,w.hint);
  if ([18,19,27,28,34,36].includes(i) && hasValue(legacy)) html += area('answer_'+i,'Мой ранее сохранённый результат');
  if ((i===23||i===39||pair)&&hasValue(legacy)){
    html+=detail('Ранее сохранённый ответ',area('answer_'+i,'Мой прежний ответ'));
  }
  return html;
}
function workshopIssue(i) {
  const f=state.fields, old=hasValue(f['answer_'+i]);
  if (old && ![23,34,36,39].includes(i) && !(i===28&&f.releaseRoute)) return null;
  if (i===18) {
    if (!bankShots.some(([key])=>hasValue(f[key])) && oldBankRows.flat().every(key=>hasValue(f[key]))) return null;
    const n=bankShots.findIndex(([key])=>!hasValue(f[key]));
    return n<0 ? null : [bankShots[n][0],'Видео '+(n+1)+': запиши, что на видео и откуда оно.'];
  }
  if (i===19) {
    const n=takeShots.findIndex(([key])=>!hasValue(f[key]));
    return n<0 ? null : [takeShots[n][0],'Видео '+(n+1)+': запиши, что снял и где.'];
  }
  if (i===23){
    if(old&&!hasValue(f.montagePair)&&!montagePairNumbers.some(n=>montagePairText(n,f)))return null;
    for(const n of montagePairNumbers){
      for(const [key,,,message] of montagePairFields){
        const fieldKey=montagePairKey(n,key);
        if(!hasValue(f[fieldKey]))return [fieldKey,`Для пары ${n} ${message}`];
      }
    }
    return selectedMontagePair(f)?null:['montagePair','Выбери одну пару для первого монтажа.'];
  }
  if(i===25&&selectedMontagePair(f))return null;
  if (i===27) {
    const n=exportChecks.findIndex((_,n)=>!f['exportCheck'+n]);
    return n<0 ? null : ['exportCheck'+n,'Проверь файл и отметь этот пункт.'];
  }
  if (i===28) {
    if(f.releaseRoute==='draft'){
      if(!hasValue(f.draftLocation))return ['draftLocation','Запиши, где найти файл или черновик.'];
      return f.draftVerified?null:['draftVerified','Открой файл или черновик и отметь, что проверил его.'];
    }
    if(!isReelUrl(f.publishedUrl))return ['publishedUrl','Вставь ссылку на свою публикацию в Instagram.'];
    if(!KadrState.validDate(f.publishedDate))return ['publishedDate','Укажи дату публикации.'];
    if(!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(f.publishedTime||''))return ['publishedTime','Укажи местное время публикации.'];
    return f.publishedMode?null:['publishedMode','Выбери режим публикации.'];
  }
  if (i===34) {
    const id=selectedCycle();
    return id&&f['cal_'+id+'_d1_done']?null:['check_34','Отметь первый день выбранного цикла. Можно указать 0 публикаций.'];
  }
  if (i===36) {
    if(f.insightRoute==='sample'){
      const question=sampleQuestions.find(q=>f[q.key]!==q.options[q.correct]);
      if(!question)return null;
      return [question.key,hasValue(f[question.key])?question.hint:'Выбери ответ по учебной таблице.'];
    }
    const rows=metricRows(f), duplicate=duplicateMetricLink(rows);
    if(duplicate)return [metricKey(duplicate.row,'link'),duplicate.message];
    if(old&&!f.insightRoute&&!rows.some(row=>Object.values(row).some(hasValue)))return null;
    for (const [idx,row] of rows.entries()) {
      for (const k of ['topic','link','mode','hours','views']) {
        const ok = k==='link' ? isReelUrl(row.link) : k==='hours' ? isCount(row.hours) && +row.hours>0 : k==='views' ? isCount(row.views) : hasValue(row[k]);
        if (!ok) return [metricKey(idx+1,k),'Ролик '+(idx+1)+'. Проверь поле «'+metricFields[k]+'».'];
      }
      for (const k of ['reach','saves']) if (hasValue(row[k]) && !isCount(row[k])) return [metricKey(idx+1,k),'Укажи целое число или оставь поле пустым.'];
    }
    return null;
  }
  if(i===39){
    if(old&&!experimentFields.some(([key])=>hasValue(f[key])))return null;
    const missing=experimentFields.find(([key])=>!hasValue(f[key]));
    return missing?[missing[0],missing[3]]:null;
  }
  return ['answer_'+i,'Запиши результат практики.'];
}
function reelIdentity(value) {
  try {
    const u=new URL(value), path=/^\/(reels?|p|share\/reel)\/([\w-]+)\/?$/.exec(u.pathname);
    return u.protocol==='https:'&&/^(www\.|m\.)?instagram\.com$/.test(u.hostname)&&path
      ? (path[1]==='share/reel'?'share/':'')+path[2] : '';
  } catch { return ''; }
}
function isReelUrl(value) { return Boolean(reelIdentity(value)); }
function duplicateMetricLink(rows){
  const seen=new Map();
  for(const [idx,entry] of rows.entries()){
    const id=reelIdentity(entry.link), row=idx+1;
    if(!id)continue;
    if(seen.has(id))return {row,message:`В строках ${seen.get(id)} и ${row} один и тот же ролик. Вставь ссылку на другой Reel.`};
    seen.set(id,row);
  }
  return null;
}
function metricConditionsWarning(rows){
  const ages=new Set(rows.filter(row=>isCount(row.hours)&&Number(row.hours)>0).map(row=>Number(row.hours)));
  const modes=new Set(rows.map(row=>row.mode).filter(hasValue));
  return ages.size>1||modes.size>1?'Возраст или режим различаются. Для вывода сравни замеры в одинаковых условиях.':'';
}
function metricInputMessage(rows=metricRows(state.fields)){
  return [duplicateMetricLink(rows)?.message,metricConditionsWarning(rows)].filter(Boolean).join(' ');
}
function evidence(i) {
  const f=state.fields, lines=[];
  if (i===18) {
    bankShots.forEach(([key],n)=>{if(hasValue(f[key]))lines.push('Видео '+(n+1)+': '+f[key]);});
    const old=oldBankRows.map(row=>row.map(key=>f[key]).filter(hasValue).join(' — ')).filter(Boolean);
    if(old.length&&lines.length)lines.push('Ранее сохранённый список:');
    lines.push(...old);
  }
  if (i===19) {
    takeShots.forEach(([key],n)=>{if(hasValue(f[key]))lines.push('Видео '+(n+1)+': '+f[key]);});
    if(lines.length&&hasValue(f.answer_19))lines.push('Ранее сохранённый ответ:');
  }
  if(i===23){
    const selected=selectedMontagePair(f);
    for(const n of montagePairNumbers){
      const text=montagePairText(n,f);
      if(text)lines.push('Пара '+n+(n===selected?' (для монтажа)':'')+'\n'+text);
    }
  }
  if(i===25&&selectedMontagePair(f))lines.push('Хук выбранной пары: '+montageHook(f));
  if (i===27) exportChecks.forEach((v,n)=>{if(f['exportCheck'+n])lines.push('✓ '+v);});
  if (i===28) {
    if(f.releaseRoute==='draft'){
      if(hasValue(f.draftLocation))lines.push((f.draftVerified?'Проверено: ':'Файл или черновик: ')+f.draftLocation);
    } else [f.publishedUrl,[f.publishedDate,f.publishedTime,f.publishedMode].filter(Boolean).join(' · '),f.publishedPlace].filter(Boolean).forEach(v=>lines.push(v));
  }
  if (i===30 && f.rhythmMode) lines.push('Режим: '+f.rhythmMode);
  if (i===34) {
    const id=selectedCycle(), key='cal_'+id+'_';
    if(id&&f[key+'d1_done'])lines.push(f[key+'start']+' · обычных '+f[key+'d1_main']+' · пробных '+f[key+'d1_trial']);
  }
  if (i===36) {
    if(f.insightRoute==='sample'){
      lines.push('Учебный разбор статистики');
      sampleQuestions.filter(q=>hasValue(f[q.key])).forEach(q=>lines.push(q.label+' '+f[q.key]));
    }
    metricRows(f).filter(row=>Object.values(row).some(hasValue)).forEach((row,n)=>lines.push('Мой ролик '+(n+1)+'\n'+
      Object.entries(metricFields).filter(([k])=>hasValue(row[k])).map(([k,label])=>label+': '+row[k]).join(' · ')+'\nСохранения от охвата: '+percent(row.saves,row.reach)));
  }
  if(i===39)experimentFields.filter(([key])=>hasValue(f[key])).forEach(([key,label])=>lines.push(label+': '+f[key]));
  if (hasValue(f['answer_'+i])) lines.push(f['answer_'+i]);
  return lines.join('\n');
}
const clipRoot = 'assets/practice/book-cover-';
const exampleHook = 'Почему обложку трудно прочитать с телефона?';
function clipPlayer(edited=false, trim=false) {
  const title = edited ? 'Готовый монтаж' : 'Исходник';
  const file = clipRoot + (edited ? 'edit' : 'source') + '.mp4';
  const caption = edited ? '6 секунд · участок 00:03–00:09 с хуком' : '12 секунд · учебная анимация «Сад после дождя»';
  return '<figure class="work-clip"><video controls playsinline preload="metadata" aria-label="'+title+
    '" '+(trim?'data-trim-video ':'')+'poster="'+clipRoot+(edited?'edit-poster.jpg':'poster.jpg')+'" src="'+file+'"></video><figcaption><strong>'+title+'</strong><span>'+caption+
    '</span><a href="'+file+'" download>Скачать MP4</a></figcaption></figure>';
}
function trimTool() {
  const n = Math.max(0, Math.min(6, Number(state.fields.clipStart) || 0));
  return block('Выбери шесть секунд',clipPlayer(false,true)+'<label class="field">Начало фрагмента, секунды<input type="range" min="0" max="6" step="1" data-field="clipStart" value="'+n+'"></label>'+
    '<div class="actions"><output id="trimOutput">'+n+'–'+(n+6)+' с</output><button class="secondary" data-trim-play>Проиграть отрезок</button></div>');
}
function shotPreview() {
  const text=String(montageHook() || state.fields.m3Hook || exampleHook);
  return '<figure class="work-position"><div class="work-frame"><img src="'+clipRoot+'poster.jpg" alt="Книжная обложка на рабочем столе">'+
    '<span class="work-hook" id="positionHook">'+esc(text)+'</span><i aria-hidden="true"></i></div><figcaption>Учебная схема. Справа и внизу оставлено место для элементов Reel. Проверь свой кадр в предпросмотре Instagram.</figcaption></figure>';
}
function selectedMode() { return Object.keys(rhythmModes).find(k=>rhythmModes[k]===state.fields.rhythmMode) || 'main'; }
function firstDays() {
  const mode=selectedMode();
  return '<p>'+esc(rhythmModes[mode])+' · ориентир автора</p><div class="work-days">'+[1,2,3].map(day=>{
    const plan=calendarPlan(day,mode);
    return '<div><strong>День '+day+'</strong><span>Обычных '+plan.main+'</span><span>Пробных '+plan.trial+'</span></div>';
  }).join('')+'</div>';
}
function statsTable(rows) {
  if (!rows.some(r=>hasValue(r.topic))) return '<p>После заполнения трёх карточек здесь появится сравнение.</p>';
  const filled=rows.filter(r=>hasValue(r.topic));
  const warning=metricConditionsWarning(filled);
  return '<div class="work-table"><table><caption>Сохранения ÷ охваченные аккаунты × 100%</caption><thead><tr>'+
    ['Тема','Показ и возраст','Просмотры','Охват','Сохранения','Доля'].map(s=>'<th scope="col">'+s+'</th>').join('')+'</tr></thead><tbody>'+
    filled.map(r=>'<tr><th scope="row">'+esc(r.topic)+'</th><td>'+esc(r.mode||'—')+' · '+esc(r.hours||'—')+' ч</td>'+
    ['views','reach','saves'].map(k=>'<td>'+(isCount(r[k])?Number(r[k]).toLocaleString('ru'):'—')+'</td>').join('')+
    '<td>'+percent(r.saves,r.reach)+'</td></tr>').join('')+'</tbody></table></div>'+
    (warning?'<p class="note">'+warning+'</p>':'')+
    '<p class="note">Прочерк означает, что данных для расчёта пока нет.</p>';
}
function carried(items) {
  return items.map(([label,i])=>{
    const value=evidence(i);
    return '<div class="work-carried"><strong>'+esc(label)+'</strong>'+(value?'<p>'+esc(value)+'</p>':'<p class="note">Пока не заполнено.</p>')+
      '<button class="quiet" data-lesson="'+i+'">Открыть задание</button></div>';
  }).join('');
}
const outcomeSources = [
  [['Найденные видео',18],['Снятые видео',19],['Фрагменты для монтажа',22]],
  [['Пары для монтажа',23],['Результат проверки экспорта',27],['Мой ролик или черновик',28]],
  [['Выбранный режим',30],['Окна публикаций',32],['Первый день календаря',34]],
  [['Видеобанк',23],['Моя публикация',28],['Ритм работы',32],['Следующий эксперимент',39]]
];
function actionLink(url,label) { return '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>'; }
function workshopTools(i) {
  let body='';
  if (i===18) body+=block('Если в телефоне пусто или блог без лица',stockGuide())+block('Разбор на примерах',shotShowcase('ch4-m1',shotExamples));
  if (i===19) body+=takeCallout()+block('Разбор на примерах',shotShowcase('ch4-m2',takeExamples));
  if (i===20) body+=block('Материал для тренировки',clipPlayer());
  if (i===20) body+=block('Если берёшь кадр со стока','<p>Открой условия площадки и страницу выбранного клипа. Сохрани обе ссылки вместе с именем файла.</p><div class="actions">'+
    actionLink('https://www.pexels.com/license/','Лицензия Pexels')+actionLink('https://pixabay.com/service/license-summary/','Лицензия Pixabay')+'</div>');
  if (i===22) body+=trimTool();
  if (i===23 || i===29 || i===35 || i===41) body+=block(i===41?'Мои результаты за курс':'Что уже готово',carried(outcomeSources[Math.floor(i/6)-3]));
  if (i===24){
    const selected=selectedMontagePair();
    const pair=selected?montagePairText(selected):state.fields.answer_23;
    body+=block('Моя пара для монтажа',
      (hasValue(pair)?'<p class="work-result">'+esc(pair)+'</p>':'<p class="note">Выбери пару в видеобанке. Здесь появятся тема, хук, файл и отрезок.</p>')+
      '<button class="quiet" data-lesson="23">Открыть пары в видеобанке</button>')+
      block('Один исходник до и после монтажа','<div class="work-pair">'+clipPlayer()+clipPlayer(true)+'</div><p>'+actionLink('https://about.fb.com/news/2025/04/introducing-edits-streamlined-video-creation-app/','Edits на сайте Meta')+'</p>');
  }
  if (i===25) body+=block('Проверь свой хук в кадре',shotPreview()+
    (selectedMontagePair()?'':hasValue(state.fields.m3Hook)?'<button class="secondary" data-use-hook>Взять мой хук из главы 3</button>':'<button class="quiet" data-lesson="13">Выбрать свой хук в главе 3</button>'));
  if (i===26) body+=block('Что сделать в Edits','<ol class="work-steps"><li>Добавь свой звук или доступную дорожку. Для разрешённого аудио из видео используй извлечение звука, если оно есть в твоей версии.</li><li>Совмести первый акцент с движением в кадре. Если есть речь, убавь фоновый звук и прослушай слова.</li><li>Экспортируй короткий тест и прослушай файл вне редактора.</li></ol>');
  if (i===27 || i===28) body+=block('Текст и проверка перед выходом','<p>Сюда подставятся хук из монтажа и описание из главы 3. При необходимости поправь их перед публикацией.</p><button class="secondary" data-open-preflight>Открыть проверку с текстами ролика</button>');
  if (i===29) body+=block('Найди свой случай',['Описание обрезалось при публикации','Загрузка зависла','После выхода пропал звук'].map((s,n)=>detail(s,[
    'Сверь последнюю строку с исходным текстом. Отредактируй описание, сохрани и снова открой публикацию.',
    'Открой профиль из другого экрана и проверь наличие ролика. Если его нет, вернись к загрузке и прочитай сообщение приложения.',
    'Прослушай локальный файл. Если звук на месте, посмотри сообщение об аудио в самой публикации и доступные варианты замены.'
  ][n])).join(''));
  if (i===30 || i===31) body+=block('Режим для моего календаря',select('rhythmMode','Доступный режим',Object.values(rhythmModes))+'<div id="firstDays">'+firstDays()+'</div>');
  if (i===30 || i===33) body+=block('Как работает пробный показ','<p>По описанию Meta, первые показатели обычно появляются примерно через 24 часа. Показ всем можно выбрать вручную. Автоматический показ, если он включён, учитывает первые 72 часа.</p><p>'+actionLink('https://about.fb.com/news/2024/12/trial-reels-try-content-non-followers-first-see-what-perfoms-best/','Объяснение Meta')+'</p>');
  if (i===32) body+=block('Мой план объёма',carried([['Первые три дня',31]]));
  if (i===34) body+=block('Мой календарь',evidence(34)?'<p class="work-result">'+esc(evidence(34))+'</p>':'<p>Здесь появится запись после отметки первого дня.</p>');
  if (i===35 || i===40) body+=block('История практики','<p>В календаре доступны все созданные циклы и фактические публикации по дням.</p><button class="secondary" data-view="calendar">Открыть календарь</button>');
  if (i===37) body+=block('Разбор учебных чисел','<details class="work-example"><summary>Три примера в возрасте 72 часов</summary>'+statsTable(sampleStats)+'<p>Больше всего просмотров у первого ролика. У второго выше доля сохранений. Для следующей серии я выбираю показатель под свою цель.</p></details>');
  if (i===36) body+=block('Моя работа из главы 5',carried([['Публикация или проверенный черновик',28]]));
  if (i===37) body+=block('Мои замеры',statsTable(metricRows(state.fields))+'<button class="quiet" data-lesson="36">Редактировать три замера</button>');
  if (i===38) body+=block('Как выбрать первую проверку',detail('Показателей ещё мало','Запиши время замера и проверь те же метрики через выбранное окно. Сравни со своими роликами того же возраста.')+
    detail('Зрители смотрят, но редко сохраняют','Открой описание с телефона. Найди обещанный пример или инструкцию и проверь, легко ли к нему вернуться.')+
    detail('Зрители редко переходят в профиль','Сверь тему ролика с последними публикациями и первым экраном профиля. Запиши одно изменение для проверки.'));
  if (i===39 || i===40) body+=block('Основа следующей серии',carried(i===39?[['Моя сильная тема',37],['Ближайшая проверка',38]]:[['Мой эксперимент',39]]));
  if (i===41) body+=block('Забрать материалы','<p>Текстовый файл включает твои ответы, карточки роликов и календарь.</p><div class="actions"><button class="secondary" id="download">Скачать мои ответы</button><button class="quiet" data-view="materials">Открыть рюкзак</button></div>');
  return body;
}
function putWorkshopField(key, value) {
  const input=document.querySelector('[data-field="'+key+'"]');
  if (!input) return;
  input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}));
}
function syncMontagePreflight(fromMission=false){
  const f=state.fields;
  if(!fromMission&&f.flightSourceHook===undefined)return;
  const hook=String(montageHook(f)||f.m3Hook||''), caption=String(f.m3Caption||'');
  const pullHook=f.flightSourceHook!==hook, pullCaption=f.flightSourceCaption!==caption;
  if(!pullHook&&!pullCaption)return;
  resetChangedPreflight(pullHook?hook:f.flightHook,pullCaption?caption:f.flightCaption);
  if(pullHook)f.flightHook=f.flightSourceHook=hook;
  if(pullCaption)f.flightCaption=f.flightSourceCaption=caption;
  persist();
}
document.addEventListener('input',event=>{
  const key=event.target.dataset?.field;
  if (key==='rhythmMode') { const box=document.querySelector('#firstDays'); if(box)box.innerHTML=firstDays(); }
  if (key==='clipStart') {
    const n=Number(event.target.value),video=document.querySelector('[data-trim-video]');
    document.querySelector('#trimOutput').textContent=n+'–'+(n+6)+' с';
    if(video){video.pause();trimEnd=null;if(video.readyState)video.currentTime=n;}
  }
  if(current===25&&(key==='answer_25'||/^pair_[1-3]_montageHook$/.test(key))){
    document.querySelector('#positionHook').textContent=montageHook()||state.fields.m3Hook||exampleHook;
  }
  if(current===28&&key==='releaseRoute'){
    const draft=state.fields.releaseRoute==='draft';
    document.querySelector('#releasePublished').hidden=draft;
    document.querySelector('#releaseDraft').hidden=!draft;
  }
  if(current===36&&key==='insightRoute'){
    const sample=state.fields.insightRoute==='sample';
    document.querySelector('#insightOwn').hidden=sample;
    document.querySelector('#insightSample').hidden=!sample;
  }
  if(current===36&&/^insight_[1-3]_(?:link|mode|hours)$/.test(key)){
    document.querySelector('#metricInputStatus').textContent=metricInputMessage();
  }
  if(current===36){
    const question=sampleQuestions.find(q=>q.key===key);
    if(question)document.querySelector('#'+key+'Feedback').textContent=sampleMetricFeedback(question);
  }
});
document.addEventListener('click',event=>{
  const player=event.target.closest?.('.shot-player');
  if(!player)return;
  const expand=event.target.closest('.shot-expand');
  if(expand)openShot(expand);
  else if(event.target.closest('video,.shot-toggle'))toggleShot(player.querySelector('video'));
});
document.addEventListener('contextmenu',event=>{if(event.target.closest?.('.shot-player'))event.preventDefault();});
document.addEventListener('keydown',event=>{
  if(!shotBox)return;
  if(event.key==='Escape'){event.preventDefault();closeShot();}
  else if(event.key==='Tab'){
    const buttons=[...shotBox.el.querySelectorAll('button')], at=buttons.indexOf(document.activeElement);
    event.preventDefault();buttons[(at+(event.shiftKey?-1:1)+buttons.length)%buttons.length].focus();
  }
});
window.addEventListener('popstate',closeShot);
for(const type of ['play','pause'])document.addEventListener(type,event=>{
  const player=event.target.closest?.('.shot-player');
  if(!player)return;
  player.classList.toggle('is-playing',type==='play');
  player.querySelector('.shot-toggle').setAttribute('aria-label',type==='play'?'Поставить на паузу':'Воспроизвести');
},true);
document.addEventListener('timeupdate',event=>{
  const video=event.target, bar=video.closest?.('.shot-player')?.querySelector('.shot-progress i');
  if(bar&&video.duration)bar.style.transform='scaleX('+video.currentTime/video.duration+')';
},true);
let trimEnd=null;
document.addEventListener('timeupdate',event=>{
  const video=event.target;
  if(video.hasAttribute?.('data-trim-video') && trimEnd!==null && video.currentTime>=trimEnd) { const end=trimEnd;trimEnd=null;video.pause();video.currentTime=end; }
},true);
document.addEventListener('click',event=>{
  const b=event.target.closest('button');
  if (!b) return;
  if (b.hasAttribute('data-trim-play')) {
    const video=document.querySelector('[data-trim-video]'), n=Number(state.fields.clipStart)||0;
    if(!video)return;
    const play=()=>{video.currentTime=n;trimEnd=n+6;video.play().catch(()=>toast('Открой плеер и нажми воспроизведение.'));};
    if(video.readyState)play();else{video.addEventListener('loadedmetadata',play,{once:true});video.load();}
  }
  if (b.hasAttribute('data-use-hook')) {
    const own=state.fields.answer_25;
    if (own && own!==state.fields.m3Hook) { toast('Поле уже заполнено. Очисти его, чтобы подставить хук из главы 3.');return; }
    putWorkshopField('answer_25',state.fields.m3Hook);
  }
  if (b.hasAttribute('data-use-release')) {
    if (state.fields.insight_1_link && state.fields.insight_1_link!==state.fields.publishedUrl) {toast('У первого ролика уже есть ссылка. Очисти поле, чтобы взять публикацию из главы 5.');return;}
    putWorkshopField('insight_1_link',state.fields.publishedUrl);
    if(!state.fields.insight_1_mode && state.fields.publishedMode)putWorkshopField('insight_1_mode',state.fields.publishedMode);
  }
  if (b.hasAttribute('data-open-preflight')) {
    syncMontagePreflight(true);
    render('preflight');
  }
  if (b.hasAttribute('data-open-calendar-day-one')) {
    const id=selectedCycle();
    if(id){state.fields['cal_'+id+'_day']=1;persist();}
    render('calendar');
  }
});
