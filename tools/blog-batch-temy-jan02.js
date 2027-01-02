// 02.01.2027: статьи по новым темам из Вордстата.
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
    "slug": "ii-agent-v-1c-chto-poruchit-2027",
    "heroIcon": "ph-fill ph-robot",
    "title": "ИИ-агент в 1С: что ему поручить и сколько стоит",
    "metaTitle": "ИИ-агент в 1С: что поручить и сколько стоит",
    "metaDescription": "Какие задачи отдать ИИ-агенту в 1С, где нужна кнопка человека, как ограничить права и с чего начать. Цена: ИИ-агент от 150 000 ₽, срок от 3 дней.",
    "excerpt": "Агент готовит заказы, напоминания и сверки в 1С, а человек проверяет и подтверждает. Разбираю задачи, права и цену.",
    "tags": [
      "ИИ-агент в 1С",
      "1С",
      "ИИ-агенты",
      "автоматизация",
      "права доступа"
    ],
    "relatedSlugs": [
      "kak-podklyuchit-ii-k-1c-sposoby-2027",
      "ii-v-1s-chto-mozhno-sdelat-i-s-chego-nachat-2027",
      "ii-assistent-po-dannym-1c-2026",
      "granica-avtonomnosti-ii-agenta-2026"
    ],
    "offer": "/predlozheniya/ii-agent-dlya-biznesa-kabinet/"
  },
  {
    "slug": "kak-podklyuchit-ii-k-1c-sposoby-2027",
    "heroIcon": "ph-fill ph-plugs-connected",
    "title": "Как подключить ИИ к 1С: способы и цена",
    "metaTitle": "Интеграция ИИ в 1С: как подключить и цена",
    "metaDescription": "Интеграция ИИ в 1С: штатные сервисы, запрос из 1С к модели, HTTP-сервис, OData, MCP и файлы. Что выбрать под задачу и сколько стоит, цены от.",
    "excerpt": "Шесть способов соединить 1С и нейросеть: чем отличаются, где нужен программист и какие риски у каждого.",
    "tags": [
      "интеграция ИИ в 1С",
      "внедрение ИИ в 1С",
      "OData",
      "HTTP-сервис",
      "MCP"
    ],
    "relatedSlugs": [
      "ii-agent-v-1c-chto-poruchit-2027",
      "odata-1s-podklyuchit-prilozhenie-bez-rasshireniya-2026",
      "mcp-dlya-1s-podklyuchit-ii-k-baze-i-sprashivat-slovami-2026",
      "nastroyka-mcp-servera-na-zakaz-2027"
    ],
    "offer": "/predlozheniya/integraciya-sistem/"
  },
  {
    "slug": "rechevaya-analitika-dlya-otdela-prodazh-2027",
    "heroIcon": "ph-fill ph-phone-call",
    "title": "Речевая аналитика для отдела продаж: внедрение и цена",
    "metaTitle": "Речевая аналитика для отдела продаж: цена",
    "metaDescription": "Речевая аналитика звонков: что выбрать, как проверить качество на своих записях, как принять работу и что входит в цену. От 60 000 ₽, от 3 дней.",
    "excerpt": "Что проверить до покупки речевой аналитики, как составить чек-лист для разговоров и принять результат.",
    "tags": [
      "речевая аналитика",
      "анализ звонков",
      "отдел продаж",
      "контроль качества",
      "152-ФЗ"
    ],
    "relatedSlugs": [
      "analiz-zvonkov-menedzherov-neyrosetyu-2026",
      "ii-slushaet-zvonki-prodazh-2026",
      "menedzhery-ne-perezvanivayut-2026",
      "nastrojka-ip-telefonii-v-ofise-nomera-zapis-i-svyaz-s-crm-2026"
    ],
    "offer": "/predlozheniya/ai-analiz-zvonkov-prodazh/"
  },
  {
    "slug": "ii-dlya-otdela-zakupok-sravnenie-predlozheniy-2027",
    "heroIcon": "ph-fill ph-scales",
    "title": "ИИ для отдела закупок: сравнить предложения поставщиков",
    "metaTitle": "ИИ для закупок: сравнить КП поставщиков",
    "metaDescription": "ИИ для закупок собирает КП из PDF, Excel и писем в одну таблицу, считает итог с доставкой и показывает расхождения. Решает человек. От 100 000 ₽.",
    "excerpt": "Как свести коммерческие предложения в разном виде к одной таблице и не ошибиться с единицами, НДС и доставкой.",
    "tags": [
      "ИИ для закупок",
      "ИИ-агент для закупок",
      "снабжение",
      "коммерческие предложения",
      "поставщики"
    ],
    "relatedSlugs": [
      "programma-dlya-ucheta-zakupok-2027",
      "ii-zanosit-praysy-nakladnye-2026",
      "zagruzka-prays-lista-postavshchika-v-1c-2026",
      "ii-agent-v-1c-chto-poruchit-2027"
    ],
    "offer": "/predlozheniya/ai-zapolnenie-dokumentov/"
  },
  {
    "slug": "nastroyka-mcp-servera-na-zakaz-2027",
    "heroIcon": "ph-fill ph-plugs",
    "title": "Настройка MCP-сервера на заказ: что получает ИИ и как закрыть доступ",
    "metaTitle": "Услуги по настройке MCP-сервера на заказ",
    "metaDescription": "Услуги по настройке MCP-сервера простыми словами: что это, какие данные получает ИИ, как ограничить доступ и что входит в работу. От 3 000 ₽ за час.",
    "excerpt": "Объясняю владельцу бизнеса, что такое MCP-сервер, что через него видит нейросеть и какие ограничения поставить.",
    "tags": [
      "MCP-сервер",
      "настройка MCP",
      "интеграции",
      "ИИ-агенты",
      "безопасность данных"
    ],
    "relatedSlugs": [
      "mcp-dlya-1s-podklyuchit-ii-k-baze-i-sprashivat-slovami-2026",
      "bezopasnyy-dostup-ii-agenta-k-baze-2026",
      "kak-podklyuchit-ii-k-1c-sposoby-2027",
      "svoi-mcp-servery-socseti-iz-dialoga-keys-2026"
    ],
    "offer": "/predlozheniya/integraciya-sistem/"
  },
  {
    "slug": "rukopisnye-ankety-i-akty-v-programmu-2027",
    "heroIcon": "ph-fill ph-note-pencil",
    "title": "Рукописные анкеты и акты: как перенести в программу и не набирать заново",
    "metaTitle": "Распознавание рукописного текста для бизнеса",
    "metaDescription": "Распознавание рукописного текста из анкет и актов: где ошибается, как проверять и как передать в 1С или CRM. Распознавание от 100 000 ₽.",
    "excerpt": "Что сделать с бланком, чтобы он читался лучше, какие поля проверять человеку и как не потерять оригинал.",
    "tags": [
      "рукописный текст",
      "распознавание документов",
      "анкеты",
      "акты",
      "ввод данных"
    ],
    "relatedSlugs": [
      "ocifrovka-bumazhnyh-anket-i-blankov-2026",
      "ocifrovka-bumazhnyh-form-2026",
      "novye-ocr-modeli-2026-dokumenty-bez-oblaka",
      "kak-podklyuchit-ii-k-1c-sposoby-2027"
    ],
    "offer": "/predlozheniya/ai-ocr-dokumentov/"
  },
  {
    "slug": "svoya-sistema-testirovaniya-sotrudnikov-2027",
    "heroIcon": "ph-fill ph-exam",
    "title": "Своя система тестирования сотрудников: с чего начать и когда она нужна",
    "metaTitle": "Система тестирования сотрудников под вашу работу",
    "metaDescription": "Система тестирования сотрудников: бот с вопросами как первый шаг, банк вопросов, разбор ошибок и роли. Бот от 30 000 ₽, платформа от 200 000 ₽.",
    "excerpt": "Как составить вопросы, которые проверяют работу, а не память, и почему начинать лучше с бота.",
    "tags": [
      "тестирование сотрудников",
      "проверка знаний",
      "бот для обучения",
      "новички",
      "обучение персонала"
    ],
    "relatedSlugs": [
      "programma-ucheta-obucheniya-i-attestacij-sotrudnikov-sroki-i-protokoly-2026",
      "svoya-platforma-obucheniya-vmesto-getcourse-kogda-nuzhna-2026",
      "chek-listy-dlya-sotrudnikov-v-bote-2026",
      "bot-s-bazoy-znaniy-rag-2026"
    ],
    "offer": "/predlozheniya/obrazovatelnaya-platforma-lms/"
  },
  {
    "slug": "ii-dlya-zhkh-razbor-zayavok-zhiltsov-2027",
    "heroIcon": "ph-fill ph-buildings",
    "title": "ИИ для ЖКХ: разбор заявок жильцов без потери срочных обращений",
    "metaTitle": "ИИ для ЖКХ: разбор заявок жильцов",
    "metaDescription": "ИИ для ЖКХ разбирает заявки жильцов: адрес, категория, срочность и повторы. Сроки аварийной службы по правилам № 416. Бот от 80 000 ₽.",
    "excerpt": "Что поручить модели в диспетчерской, где решение остается за человеком и как проверить это на своих обращениях.",
    "tags": [
      "ИИ для ЖКХ",
      "заявки жильцов",
      "управляющая компания",
      "диспетчерская",
      "ТСЖ"
    ],
    "relatedSlugs": [
      "programma-dlya-upravlyayushchey-kompanii-zayavki-zhiltsov-2027",
      "zayavki-zhiltsov-dlya-upravlyayushchey-kompanii-2026",
      "ii-razbor-i-marshrutizaciya-zayavok-2026",
      "vygruzka-iz-1c-v-gis-zhkh-bez-ruchnogo-vvoda-2026"
    ],
    "offer": "/predlozheniya/zhkh-uk/"
  },
  {
    "slug": "markirovka-lekarstv-i-1c-dlya-aptek-i-klinik-2027",
    "heroIcon": "ph-fill ph-pill",
    "title": "Маркировка лекарств и 1С для аптек и клиник: как настроить обмен с МДЛП",
    "metaTitle": "1С интеграция с МДЛП для аптек и клиник",
    "metaDescription": "1С интеграция с МДЛП: приемка, касса, регистратор выбытия, сроки и разбор ошибок для аптек и клиник. Настройка обмена от 20 000 ₽.",
    "excerpt": "Какие операции идут через кассу, какие через регистратор выбытия и где между 1С и МДЛП теряются упаковки.",
    "tags": [
      "МДЛП",
      "1С",
      "маркировка лекарств",
      "аптека",
      "клиника"
    ],
    "relatedSlugs": [
      "programma-dlya-apteki-uchet-markirovka-2027",
      "programma-dlya-ucheta-lekarstv-2027",
      "nastroyka-edo-dlya-markirovki-chestnyy-znak-2027",
      "it-dlya-apteki-2026"
    ],
    "offer": "/predlozheniya/chestnyy-znak-markirovka/"
  }
].map(E);
