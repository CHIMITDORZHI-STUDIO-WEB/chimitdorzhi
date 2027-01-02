// 02.01.2027: статьи про ИИ для бизнеса по регионам.
const C = (s) => require('./blog-content-' + s + '.js');
const S = 'https://chimitdorzhi.tech';
const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => ({ id: m[1], text: m[2] }));
const SERVICES = {"title": "Что еще сделаю удаленно", "services": [{"icon": "ph-fill ph-gear", "label": "Настройка и доработка 1С"}, {"icon": "ph-fill ph-robot", "label": "Боты в Telegram и MAX"}, {"icon": "ph-fill ph-plugs-connected", "label": "Обмен с сайтом и банком"}, {"icon": "ph-fill ph-chart-bar", "label": "Отчеты и программы учета"}]};
const E = (o) => {
  const html = C(o.slug);
  return Object.assign({ published: true, datePublished: '2027-01-02', dateModified: '2027-01-02', readingMinutes: 7, category: 'development',
    ctaInternal: { url: S + o.offer, label: 'Обсудить задачу' }, servicesOffer: SERVICES, toc: tocFrom(html) }, o, { contentHtml: html });
};
module.exports = [
  {
    "slug": "vnedrenie-ii-v-irkutske-2027",
    "heroIcon": "ph-fill ph-list-checks",
    "title": "Внедрение ИИ в бизнес в Иркутске: с какой задачи начать",
    "metaTitle": "Внедрение ИИ в бизнес в Иркутске: с чего начать",
    "metaDescription": "Как выбрать первую задачу для ИИ компании из Иркутска, Ангарска или Братска: отбор по частоте, цене ошибки и данным. Аудит и план от 50 000 ₽.",
    "excerpt": "Способ отобрать одну первую задачу вместо списка из двадцати идей и проверить ее до больших расходов.",
    "tags": [
      "внедрение ИИ",
      "Иркутск",
      "аудит процессов",
      "первый пилот"
    ],
    "relatedSlugs": [
      "obuchenie-neyrosetyam-v-irkutske-2027",
      "rasshifrovka-zvonkov-v-irkutske-2027",
      "programma-ucheta-tovara-v-irkutske-2027",
      "s-chego-nachat-vnedrenie-ii-2026"
    ],
    "offer": "/predlozheniya/ai-vnedrenie-90-dney/"
  },
  {
    "slug": "ii-dlya-biznesa-v-kaliningrade-2027",
    "heroIcon": "ph-fill ph-anchor",
    "title": "ИИ для бизнеса в Калининграде: гости, поставки и документы без лишней переписки",
    "metaTitle": "ИИ для бизнеса в Калининграде: где помогает",
    "metaDescription": "ИИ для бизнеса в Калининграде и области: ответы гостям, статусы поставок с большой земли и разбор документов. Внедрение с аудитом от 50 000 ₽.",
    "excerpt": "Три потока переписки, которые съедают день: гости, перевозчики и бумаги. Что в каждом можно отдать программе.",
    "tags": [
      "ИИ для бизнеса",
      "Калининград",
      "гостиницы",
      "поставки",
      "документы"
    ],
    "relatedSlugs": [
      "obuchenie-neyrosetyam-v-kaliningrade-2027",
      "ii-pomoshchnik-sotrudnikov-v-kaliningrade-2027",
      "rasshifrovka-zvonkov-v-kaliningrade-2027",
      "sayt-dlya-gostinicy-v-kaliningradskoy-oblasti-2027"
    ],
    "offer": "/predlozheniya/ai-vnedrenie-90-dney/"
  },
  {
    "slug": "ii-dlya-biznesa-v-blagoveshchenske-2027",
    "heroIcon": "ph-fill ph-package",
    "title": "ИИ для бизнеса в Благовещенске: поставщики из Китая, документы и склад",
    "metaTitle": "ИИ для бизнеса в Благовещенске: закупки и склад",
    "metaDescription": "ИИ для компаний Благовещенска, которые возят товар из Китая: перевод с проверкой, инвойсы, сопоставление артикулов и приемка. Аудит от 50 000 ₽.",
    "excerpt": "Путь одной партии от сообщения поставщику до полки на складе: где помогает ИИ и где без человека нельзя.",
    "tags": [
      "ИИ для бизнеса",
      "Благовещенск",
      "поставки из Китая",
      "склад",
      "инвойсы"
    ],
    "relatedSlugs": [
      "chat-bot-s-ii-v-blagoveshchenske-2027",
      "obuchenie-neyrosetyam-v-blagoveshchenske-2027",
      "ii-perevodchik-postavshchik-kitay-2026",
      "programma-ucheta-tovara-v-blagoveshchenske-2027"
    ],
    "offer": "/predlozheniya/ai-vnedrenie-90-dney/"
  },
  {
    "slug": "ii-dlya-biznesa-v-yuzhno-sahalinske-2027",
    "heroIcon": "ph-fill ph-clock-countdown",
    "title": "ИИ для бизнеса в Южно-Сахалинске: когда команда маленькая, а задач много",
    "metaTitle": "ИИ для бизнеса в Южно-Сахалинске для команд",
    "metaDescription": "ИИ для небольших компаний Южно-Сахалинска: разбор ночной почты, черновики документов, инструкции и подмена сотрудника. Аудит и план от 50 000 ₽.",
    "excerpt": "Как небольшой команде разгрузить людей, которые совмещают три должности и живут в другом часовом поясе от партнеров.",
    "tags": [
      "ИИ для бизнеса",
      "Южно-Сахалинск",
      "малая команда",
      "почта",
      "инструкции"
    ],
    "relatedSlugs": [
      "nastroyka-1s-na-sahaline-2027",
      "programma-ucheta-tovara-na-sahaline-2027",
      "sozdanie-saytov-v-yuzhno-sahalinske-2027",
      "ii-dlya-biznesa-na-kamchatke-2027"
    ],
    "offer": "/predlozheniya/ai-vnedrenie-90-dney/"
  },
  {
    "slug": "ii-dlya-biznesa-na-kamchatke-2027",
    "heroIcon": "ph-fill ph-mountains",
    "title": "ИИ для бизнеса на Камчатке: что подготовить до начала сезона",
    "metaTitle": "ИИ для бизнеса на Камчатке: готовимся к сезону",
    "metaDescription": "ИИ для туризма, рыбопереработки и торговли Камчатки: что собрать и настроить до сезона, чтобы летом не переделывать. Аудит и план от 50 000 ₽.",
    "excerpt": "Подготовительные работы для компаний, у которых большая часть года решается за несколько горячих месяцев.",
    "tags": [
      "ИИ для бизнеса",
      "Камчатка",
      "Петропавловск-Камчатский",
      "сезон",
      "туризм"
    ],
    "relatedSlugs": [
      "ii-dlya-biznesa-v-yuzhno-sahalinske-2027",
      "ii-dlya-biznesa-v-magadane-2027",
      "programma-ucheta-tovara-na-kamchatke-2027",
      "nastroyka-1s-v-petropavlovske-kamchatskom-2027"
    ],
    "offer": "/predlozheniya/ai-vnedrenie-90-dney/"
  },
  {
    "slug": "ii-dlya-biznesa-v-kyzyle-2027",
    "heroIcon": "ph-fill ph-footprints",
    "title": "ИИ для бизнеса в Кызыле: простые задачи для первого шага",
    "metaTitle": "ИИ для бизнеса в Кызыле: с чего начать",
    "metaDescription": "ИИ для магазинов, кафе, мастерских и гостевых домов Кызыла: простые задачи, которые можно попробовать самим, и когда звать разработчика.",
    "excerpt": "Несколько дел, с которыми нейросеть помогает уже сегодня, без проекта и больших вложений.",
    "tags": [
      "ИИ для бизнеса",
      "Кызыл",
      "Тува",
      "малый бизнес",
      "первый шаг"
    ],
    "relatedSlugs": [
      "nastroyka-1s-v-kyzyle-2027",
      "sozdanie-saytov-v-kyzyle-2027",
      "programma-ucheta-tovara-v-kyzyle-2027",
      "obuchit-sotrudnikov-rabotat-s-ii-2026"
    ],
    "offer": "/predlozheniya/ai-vnedrenie-90-dney/"
  },
  {
    "slug": "ii-dlya-biznesa-v-magadane-2027",
    "heroIcon": "ph-fill ph-users-three",
    "title": "ИИ для бизнеса в Магадане: когда на рутину не хватает людей",
    "metaTitle": "ИИ для бизнеса в Магадане: если не хватает рук",
    "metaDescription": "ИИ и автоматизация для компаний Магадана с незакрытыми вакансиями: какую офисную рутину убрать, сократить или поручить программе. От 50 000 ₽.",
    "excerpt": "Если объявление о вакансии висит давно, начните с разбора самой работы: часть ее можно не делать вовсе.",
    "tags": [
      "ИИ для бизнеса",
      "Магадан",
      "нехватка сотрудников",
      "рутина",
      "автоматизация"
    ],
    "relatedSlugs": [
      "nastroyka-1s-v-magadane-2027",
      "programma-ucheta-tovara-v-magadane-2027",
      "ii-dlya-biznesa-na-kamchatke-2027",
      "ii-audit-processov-tri-dorogie-rutiny-2026"
    ],
    "offer": "/predlozheniya/ai-vnedrenie-90-dney/"
  },
  {
    "slug": "ii-dlya-biznesa-v-chite-2027",
    "heroIcon": "ph-fill ph-scales",
    "title": "ИИ для бизнеса в Чите: что отдать программе, а что оставить людям",
    "metaTitle": "ИИ для бизнеса в Чите: что отдать программе",
    "metaDescription": "ИИ для бизнеса в Чите: как разделить работу между программой и сотрудниками, правила передачи человеку и признаки ошибки. Аудит от 50 000 ₽.",
    "excerpt": "Разделение обязанностей до внедрения: что программа делает сама, что готовит на проверку и что не трогает.",
    "tags": [
      "ИИ для бизнеса",
      "Чита",
      "Забайкалье",
      "распределение задач",
      "контроль"
    ],
    "relatedSlugs": [
      "ii-agent-dlya-zapisi-v-chite-2027",
      "obuchenie-neyrosetyam-v-chite-2027",
      "ii-pomoshchnik-po-dokumentam-v-chite-2027",
      "ii-dlya-biznesa-chita-ulan-ude-2026"
    ],
    "offer": "/predlozheniya/ai-vnedrenie-90-dney/"
  },
  {
    "slug": "ii-dlya-biznesa-v-ulan-ude-2027",
    "heroIcon": "ph-fill ph-calendar-check",
    "title": "ИИ для бизнеса в Улан-Удэ: три задачи на первый месяц",
    "metaTitle": "ИИ для бизнеса в Улан-Удэ: план на месяц",
    "metaDescription": "ИИ для бизнеса в Улан-Удэ по неделям: черновики ответов, разбор прайсов поставщиков и вечерняя сводка руководителю. Старт от 3 000 ₽ за час.",
    "excerpt": "Понедельный план из трех небольших задач: переписка, прайсы поставщиков и вечерняя сводка.",
    "tags": [
      "ИИ для бизнеса",
      "Улан-Удэ",
      "план на месяц",
      "прайсы",
      "сводка"
    ],
    "relatedSlugs": [
      "chat-bot-s-ii-v-ulan-ude-2027",
      "raspoznavanie-nakladnyh-v-ulan-ude-2027",
      "obuchenie-neyrosetyam-v-ulan-ude-2027",
      "vnedrenie-ii-buryatiya-2026"
    ],
    "offer": "/predlozheniya/ai-vnedrenie-90-dney/"
  },
  {
    "slug": "obuchenie-neyrosetyam-v-irkutske-2027",
    "heroIcon": "ph-fill ph-graduation-cap",
    "title": "Обучение сотрудников нейросетям в Иркутске на ваших рабочих задачах",
    "metaTitle": "Обучение нейросетям в Иркутске на ваших задачах",
    "metaDescription": "Обучение сотрудников нейросетям в Иркутске: собираем ваши задачи, разбираем на живых документах, оставляем готовые запросы. Удаленно.",
    "excerpt": "Как собрать из обычной рабочей недели список задач, на которых команда действительно научится пользоваться нейросетью.",
    "tags": [
      "обучение нейросетям",
      "Иркутск",
      "сотрудники",
      "рабочие задачи",
      "корпоративное обучение"
    ],
    "relatedSlugs": [
      "vnedrenie-ii-v-irkutske-2027",
      "rasshifrovka-zvonkov-v-irkutske-2027",
      "obuchit-sotrudnikov-rabotat-s-ii-2026",
      "obuchenie-neyrosetyam-v-chite-2027"
    ],
    "offer": "/predlozheniya/korporativnoe-obuchenie-ai/"
  },
  {
    "slug": "obuchenie-neyrosetyam-v-kaliningrade-2027",
    "heroIcon": "ph-fill ph-shield-check",
    "title": "Нейросети для команды в Калининграде: что можно и чего нельзя в них загружать",
    "metaTitle": "Обучение нейросетям в Калининграде: правила",
    "metaDescription": "Обучение команды нейросетям в Калининграде: какие данные можно отдавать ИИ, какие нельзя, как обезличить документ и написать памятку.",
    "excerpt": "Три корзины для рабочих файлов, пример обезличивания и памятка на одну страницу, после которой сотрудники не гадают.",
    "tags": [
      "нейросети",
      "Калининград",
      "персональные данные",
      "152-ФЗ",
      "обучение команды"
    ],
    "relatedSlugs": [
      "ii-dlya-biznesa-v-kaliningrade-2027",
      "obezlichivanie-dannyh-pered-otpravkoy-v-neyroset-2026",
      "rasshifrovka-zvonkov-v-kaliningrade-2027",
      "ii-pomoshchnik-sotrudnikov-v-kaliningrade-2027"
    ],
    "offer": "/predlozheniya/korporativnoe-obuchenie-ai/"
  },
  {
    "slug": "obuchenie-neyrosetyam-v-blagoveshchenske-2027",
    "heroIcon": "ph-fill ph-translate",
    "title": "Обучение нейросетям в Благовещенске: переписка, переводы и таблицы",
    "metaTitle": "Обучение нейросетям в Благовещенске",
    "metaDescription": "Обучение нейросетям в Благовещенске: письма поставщикам из Китая, проверка перевода, разбор таблиц и прайсов на ваших файлах. Удаленно.",
    "excerpt": "Три умения для офиса у границы: написать поставщику, проверить перевод и привести чужой прайс в порядок.",
    "tags": [
      "нейросети",
      "Благовещенск",
      "перевод",
      "китайские поставщики",
      "Excel",
      "обучение"
    ],
    "relatedSlugs": [
      "ii-dlya-biznesa-v-blagoveshchenske-2027",
      "chat-bot-s-ii-v-blagoveshchenske-2027",
      "neyroset-dlya-perevoda-2026",
      "obuchenie-neyrosetyam-v-ulan-ude-2027"
    ],
    "offer": "/predlozheniya/korporativnoe-obuchenie-ai/"
  },
  {
    "slug": "obuchenie-neyrosetyam-v-ulan-ude-2027",
    "heroIcon": "ph-fill ph-pencil-line",
    "title": "Обучение нейросетям в Улан-Удэ: письма, отчеты и объявления",
    "metaTitle": "Обучение нейросетям в Улан-Удэ: письма, отчеты",
    "metaDescription": "Обучение нейросетям в Улан-Удэ для тех, кто пишет по работе: деловые письма, отчеты за неделю, объявления о товаре и вакансиях.",
    "excerpt": "Слабый запрос и сильный запрос на одних и тех же задачах: письмо арендодателю, отчет с объекта, объявление в районный чат.",
    "tags": [
      "нейросети",
      "Улан-Удэ",
      "деловые письма",
      "объявления",
      "отчеты",
      "обучение"
    ],
    "relatedSlugs": [
      "ii-dlya-biznesa-v-ulan-ude-2027",
      "chat-bot-s-ii-v-ulan-ude-2027",
      "neyroset-dlya-teksta-2026",
      "obuchenie-neyrosetyam-v-blagoveshchenske-2027"
    ],
    "offer": "/predlozheniya/korporativnoe-obuchenie-ai/"
  },
  {
    "slug": "obuchenie-neyrosetyam-v-chite-2027",
    "heroIcon": "ph-fill ph-calendar-check",
    "title": "Обучение сотрудников нейросетям в Чите: план на первые две недели",
    "metaTitle": "Обучение нейросетям в Чите: план на две недели",
    "metaDescription": "План обучения сотрудников нейросетям в Чите на две недели: что делать по дням, кого назначить, как понять, что навык закрепился.",
    "excerpt": "Десять рабочих дней по шагам: от выбора двух задач до разбора ошибок и решения, что делать дальше.",
    "tags": [
      "обучение нейросетям",
      "Чита",
      "план внедрения",
      "Забайкалье",
      "сотрудники"
    ],
    "relatedSlugs": [
      "ii-dlya-biznesa-v-chite-2027",
      "protokol-planerki-v-chite-2027",
      "vnedrenie-ii-v-komande-bez-sabotazha-obuchenie-na-odin-den-2027",
      "obuchenie-neyrosetyam-v-irkutske-2027"
    ],
    "offer": "/predlozheniya/korporativnoe-obuchenie-ai/"
  },
  {
    "slug": "rasshifrovka-zvonkov-v-irkutske-2027",
    "heroIcon": "ph-fill ph-waveform",
    "title": "Расшифровка звонков и планерок в Иркутске: итоги, задачи и сроки",
    "metaTitle": "Расшифровка звонков и планерок в Иркутске",
    "metaDescription": "Расшифровка звонков и планерок в Иркутске: запись превращается в краткий итог, задачи с ответственными и сроками. Настраиваю удаленно.",
    "excerpt": "Как устроен путь от записи до карточки задачи: откуда берется звук, что вынимает модель и что проверяет человек.",
    "tags": [
      "расшифровка звонков",
      "Иркутск",
      "планерки",
      "задачи",
      "распознавание речи"
    ],
    "relatedSlugs": [
      "vnedrenie-ii-v-irkutske-2027",
      "obuchenie-neyrosetyam-v-irkutske-2027",
      "rasshifrovka-zvonkov-i-soveshchaniy-pachkoy-2026",
      "rasshifrovka-zvonkov-v-ulan-ude-2027"
    ],
    "offer": "/predlozheniya/ai-analiz-zvonkov-prodazh/"
  },
  {
    "slug": "rasshifrovka-zvonkov-v-kaliningrade-2027",
    "heroIcon": "ph-fill ph-handshake",
    "title": "Расшифровка звонков в Калининграде: что обещали клиенту и кто это делает",
    "metaTitle": "Расшифровка звонков в Калининграде: обещания",
    "metaDescription": "Расшифровка звонков в Калининграде: вынимаю из разговоров обещания клиенту, назначаю ответственного и напоминаю до срока. Удаленно.",
    "excerpt": "Реестр обещаний из телефонных разговоров: какие поля в нем нужны и что происходит, когда срок подходит.",
    "tags": [
      "расшифровка звонков",
      "Калининград",
      "обещания клиентам",
      "контроль сроков",
      "сервис"
    ],
    "relatedSlugs": [
      "ii-dlya-biznesa-v-kaliningrade-2027",
      "obuchenie-neyrosetyam-v-kaliningrade-2027",
      "ii-pomoshchnik-sotrudnikov-v-kaliningrade-2027",
      "rasshifrovka-zvonkov-v-irkutske-2027"
    ],
    "offer": "/predlozheniya/ai-analiz-zvonkov-prodazh/"
  },
  {
    "slug": "rasshifrovka-zvonkov-v-ulan-ude-2027",
    "heroIcon": "ph-fill ph-phone-x",
    "title": "Расшифровка звонков в Улан-Удэ: где менеджер теряет клиента",
    "metaTitle": "Расшифровка звонков в Улан-Удэ: потери",
    "metaDescription": "Расшифровка звонков в Улан-Удэ: вижу, на каком месте разговора клиент уходит, и помогаю поправить скрипт и порядок перезвона. Удаленно.",
    "excerpt": "Шесть мест в телефонном разговоре, где срывается заказ, и как проверить каждое на своих записях без крика на сотрудников.",
    "tags": [
      "расшифровка звонков",
      "Улан-Удэ",
      "отдел продаж",
      "менеджер",
      "потерянные заявки"
    ],
    "relatedSlugs": [
      "ii-dlya-biznesa-v-ulan-ude-2027",
      "ii-agent-v-ulan-ude-2027",
      "ii-slushaet-zvonki-prodazh-2026",
      "rasshifrovka-zvonkov-v-kaliningrade-2027"
    ],
    "offer": "/predlozheniya/ai-analiz-zvonkov-prodazh/"
  },
  {
    "slug": "protokol-planerki-v-chite-2027",
    "heroIcon": "ph-fill ph-note-pencil",
    "title": "Протокол планерки без секретаря: расшифровка совещаний в Чите",
    "metaTitle": "Протокол планерки без секретаря в Чите",
    "metaDescription": "Протокол планерки без секретаря в Чите: как вести совещание, чтобы запись превратилась в решения и поручения. Настройка удаленно.",
    "excerpt": "Что изменить в самой планерке, чтобы запись с телефона давала протокол, которым пользуются на следующей неделе.",
    "tags": [
      "протокол совещания",
      "Чита",
      "планерка",
      "поручения",
      "расшифровка совещаний"
    ],
    "relatedSlugs": [
      "ii-dlya-biznesa-v-chite-2027",
      "obuchenie-neyrosetyam-v-chite-2027",
      "protokol-soveshchaniya-ii-2026",
      "meetily-protokolist-soveshchaniy-na-vashem-kompyutere-2026"
    ],
    "offer": "/predlozheniya/ai-protokoly-soveschaniy/"
  },
  {
    "slug": "ii-pomoshchnik-sotrudnikov-v-kaliningrade-2027",
    "heroIcon": "ph-fill ph-books",
    "title": "ИИ-помощник для сотрудников в Калининграде: ответы по вашим регламентам и прайсам",
    "metaTitle": "ИИ-помощник для сотрудников в Калининграде",
    "metaDescription": "ИИ-помощник в Калининграде отвечает сотрудникам по вашим прайсам и регламентам: с датой документа и ссылкой на источник. От 150 000 ₽.",
    "excerpt": "Как сделать, чтобы продавец и менеджер брали цену и срок из действующего документа, а не из старого файла в чате.",
    "tags": [
      "ИИ-помощник",
      "Калининград",
      "прайс-лист",
      "регламенты",
      "поиск по документам"
    ],
    "relatedSlugs": [
      "ii-pomoshchnik-po-dokumentam-v-chite-2027",
      "obuchenie-neyrosetyam-v-kaliningrade-2027",
      "vnutrenniy-ii-pomoshchnik-dlya-sotrudnikov-reglamenty-1s-crm-2027",
      "rag-prostymi-slovami-2027"
    ],
    "offer": "/predlozheniya/baza-znaniy-ai/"
  },
  {
    "slug": "ii-pomoshchnik-po-dokumentam-v-chite-2027",
    "heroIcon": "ph-fill ph-graduation-cap",
    "title": "ИИ-помощник по документам компании в Чите: новичок спрашивает бота, а не директора",
    "metaTitle": "ИИ-помощник по документам компании в Чите",
    "metaDescription": "ИИ-помощник для новичков в Чите: отвечает по инструкциям компании, а чего не знает, передает человеку. Поиск по документам от 150 000 ₽.",
    "excerpt": "Как вытащить правила из головы директора и старших и отдать их новому сотруднику в виде помощника, которого можно спрашивать весь день.",
    "tags": [
      "ИИ-помощник",
      "Чита",
      "обучение новичков",
      "база знаний",
      "Забайкальский край"
    ],
    "relatedSlugs": [
      "ii-pomoshchnik-sotrudnikov-v-kaliningrade-2027",
      "obuchenie-neyrosetyam-v-chite-2027",
      "reglament-v-vide-bota-pomoshchnika-2026",
      "protokol-planerki-v-chite-2027"
    ],
    "offer": "/predlozheniya/baza-znaniy-ai/"
  },
  {
    "slug": "chat-bot-s-ii-v-blagoveshchenske-2027",
    "heroIcon": "ph-fill ph-package",
    "title": "Чат-бот с ИИ в Благовещенске: ответы о наличии, ценах и сроках поставки",
    "metaTitle": "Чат-бот с ИИ в Благовещенске: наличие и сроки",
    "metaDescription": "Чат-бот с ИИ в Благовещенске отвечает покупателям, есть ли товар, сколько стоит и когда привезут, по данным вашего учета. От 50 000 ₽.",
    "excerpt": "Как научить бота различать «лежит на складе», «едет» и «под заказ» и не обещать срок, которого никто не подтверждал.",
    "tags": [
      "чат-бот",
      "Благовещенск",
      "наличие товара",
      "сроки поставки",
      "1С"
    ],
    "relatedSlugs": [
      "chat-bot-s-ii-v-ulan-ude-2027",
      "programma-ucheta-tovara-v-blagoveshchenske-2027",
      "nastroyka-1s-v-blagoveshchenske-2027",
      "ii-dlya-biznesa-v-blagoveshchenske-2027"
    ],
    "offer": "/predlozheniya/ai-konsultant/"
  },
  {
    "slug": "chat-bot-s-ii-v-ulan-ude-2027",
    "heroIcon": "ph-fill ph-chat-circle-text",
    "title": "Чат-бот с ИИ в Улан-Удэ: отвечает на вопросы своими словами, а не кнопками",
    "metaTitle": "Чат-бот с ИИ в Улан-Удэ без дерева кнопок",
    "metaDescription": "Чат-бот с ИИ в Улан-Удэ понимает вопрос, написанный своими словами, и отвечает по вашим сведениям. Где лучше кнопки. От 50 000 ₽.",
    "excerpt": "Чем бот с языковой моделью отличается от меню с кнопками, где каждый из них лучше и как не дать ИИ болтать лишнее.",
    "tags": [
      "чат-бот",
      "Улан-Удэ",
      "искусственный интеллект",
      "кнопочный бот",
      "MAX"
    ],
    "relatedSlugs": [
      "chat-bot-s-ii-v-blagoveshchenske-2027",
      "ii-agent-v-ulan-ude-2027",
      "chat-bot-eto-ne-ii-likbez-2026",
      "ii-dlya-biznesa-v-ulan-ude-2027"
    ],
    "offer": "/predlozheniya/ai-konsultant/"
  },
  {
    "slug": "ii-agent-v-ulan-ude-2027",
    "heroIcon": "ph-fill ph-moon-stars",
    "title": "ИИ-агент в Улан-Удэ: обращения ночью и в воскресенье",
    "metaTitle": "ИИ-агент в Улан-Удэ: заявки ночью и в выходной",
    "metaDescription": "ИИ-агент в Улан-Удэ принимает обращения ночью и в воскресенье: заводит заявку, отличает срочное и готовит сводку к утру. От 150 000 ₽.",
    "excerpt": "Что агент может сделать сам, пока офис закрыт, что обязан оставить человеку и как выглядит утро понедельника после этого.",
    "tags": [
      "ИИ-агент",
      "Улан-Удэ",
      "заявки",
      "ночные обращения",
      "автоматизация"
    ],
    "relatedSlugs": [
      "chat-bot-s-ii-v-ulan-ude-2027",
      "ii-agent-dlya-zapisi-v-chite-2027",
      "ii-agent-zayavki-s-sayta-crm-2027",
      "rasshifrovka-zvonkov-v-ulan-ude-2027"
    ],
    "offer": "/predlozheniya/ii-agent-dlya-biznesa-kabinet/"
  },
  {
    "slug": "ii-agent-dlya-zapisi-v-chite-2027",
    "heroIcon": "ph-fill ph-calendar-check",
    "title": "ИИ-агент для записи и бронирования в Чите",
    "metaTitle": "ИИ-агент для записи и бронирования в Чите",
    "metaDescription": "ИИ-агент для записи в Чите: шиномонтаж, салон, баня, база отдыха. Учитывает посты, мастеров и правила отмены. От 150 000 ₽.",
    "excerpt": "Какие правила записи администратор держит в голове, как передать их агенту и когда хватит готового сервиса онлайн-записи.",
    "tags": [
      "ИИ-агент",
      "Чита",
      "онлайн-запись",
      "бронирование",
      "автосервис"
    ],
    "relatedSlugs": [
      "ii-agent-v-ulan-ude-2027",
      "ai-agent-onlayn-zapis-na-uslugi-2026",
      "neyavki-na-zapis-predoplata-napominaniya-2026",
      "ii-dlya-biznesa-v-chite-2027"
    ],
    "offer": "/predlozheniya/ii-agent-dlya-biznesa-kabinet/"
  },
  {
    "slug": "raspoznavanie-nakladnyh-v-ulan-ude-2027",
    "heroIcon": "ph-fill ph-camera",
    "title": "Накладные из фото на телефоне в 1С: распознавание в Улан-Удэ",
    "metaTitle": "Накладные из фото в 1С: Улан-Удэ",
    "metaDescription": "Распознавание накладных в Улан-Удэ: сотрудник снимает лист телефоном, в 1С появляется черновик поступления на проверку. От 100 000 ₽.",
    "excerpt": "Как снимать накладную в дверях склада, что программа проверит сама и что кладовщику все равно придется посчитать руками.",
    "tags": [
      "накладные",
      "Улан-Удэ",
      "1С",
      "распознавание по фото",
      "приемка товара"
    ],
    "relatedSlugs": [
      "raspoznavanie-dokumentov-v-chite-2027",
      "nakladnye-postavshchikov-v-1c-raspoznavanie-2026",
      "nastroyka-1s-v-ulan-ude-2027",
      "programma-ucheta-tovara-v-ulan-ude-2027"
    ],
    "offer": "/predlozheniya/ai-ocr-dokumentov/"
  },
  {
    "slug": "raspoznavanie-dokumentov-v-chite-2027",
    "heroIcon": "ph-fill ph-files",
    "title": "Распознавание документов поставщиков в Чите: меньше перепечатывания",
    "metaTitle": "Распознавание документов поставщиков в Чите",
    "metaDescription": "Распознавание документов поставщиков в Чите: счета, УПД, акты и сертификаты из почты, мессенджера и бумаги в один реестр. От 100 000 ₽.",
    "excerpt": "Как разобрать поток счетов, накладных и сертификатов: определить тип, привязать к заказу, свериться и не набирать одно и то же трижды.",
    "tags": [
      "распознавание документов",
      "Чита",
      "поставщики",
      "счета и УПД",
      "бухгалтерия"
    ],
    "relatedSlugs": [
      "raspoznavanie-nakladnyh-v-ulan-ude-2027",
      "ii-razbor-vhodyashchey-pochty-dokumentov-2027",
      "ii-dlya-biznesa-v-chite-2027",
      "avtomatizaciya-biznesa-chita-zabaykalye-2026"
    ],
    "offer": "/predlozheniya/ai-ocr-dokumentov/"
  }
].map(E);
