// 02.01.2027: статьи по запросам из Вебмастера.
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
    "slug": "chto-vhodit-vo-vnedrenie-ii-pod-klyuch-2027",
    "heroIcon": "ph-fill ph-package",
    "title": "Внедрение ИИ под ключ: что входит в работу и что вы получаете на руки",
    "metaTitle": "Внедрение ИИ в бизнес под ключ: что входит",
    "metaDescription": "Внедрение ИИ в бизнес под ключ: какие работы входят, какие файлы и доступы остаются у вас, как принимать результат. Аудит и план от 50 000 ₽.",
    "excerpt": "Список работ и список того, что должно остаться у вас после сдачи: доступы, инструкции, тестовые вопросы и порядок на случай сбоя.",
    "tags": [
      "внедрение ИИ",
      "ИИ в бизнесе",
      "приемка работ",
      "под ключ"
    ],
    "relatedSlugs": [
      "tz-na-razrabotku-ii-agenta-2027",
      "baza-otvetov-dlya-ii-konsultanta-2027",
      "skolko-stoit-vnedrit-ii-2026",
      "vnedrenie-ii-v-biznes-etapy-sroki-stoimost-2027"
    ],
    "offer": "/predlozheniya/ai-vnedrenie-90-dney/"
  },
  {
    "slug": "avtomatizaciya-onlayn-shkoly-s-chego-nachat-2027",
    "heroIcon": "ph-fill ph-graduation-cap",
    "title": "Автоматизация онлайн-школы: что автоматизировать в первую очередь",
    "metaTitle": "Автоматизация онлайн-школ: с чего начать",
    "metaDescription": "Автоматизация онлайн-школ по шагам: оплата и доступ, напоминания, домашние задания, вопросы учеников. Как выбрать первую задачу. От 3 000 ₽ за час.",
    "excerpt": "Простой способ расставить очередь: считать ручные действия и смотреть, где ошибка стоит ученика или денег.",
    "tags": [
      "онлайн-школа",
      "автоматизация",
      "доступ к курсу",
      "бот для учеников"
    ],
    "relatedSlugs": [
      "avtomatizaciya-onlayn-shkoly-2026",
      "platforma-onlayn-shkoly-2026",
      "crm-dlya-onlayn-shkoly-kak-vybrat-sistemu-2027",
      "baza-otvetov-dlya-ii-konsultanta-2027"
    ],
    "offer": "/predlozheniya/onlayn-shkola-platforma/"
  },
  {
    "slug": "tz-na-razrabotku-ii-agenta-2027",
    "heroIcon": "ph-fill ph-clipboard-text",
    "title": "Разработка ИИ-агента: что описать в задании, чтобы смета была честной",
    "metaTitle": "Разработка ИИ-агентов: задание для сметы",
    "metaDescription": "Разработка ИИ-агентов: что написать в задании до сметы. Действия агента, доступы, исключения, границы и приемка. ИИ-агент от 150 000 ₽.",
    "excerpt": "Восемь вещей, без которых оценка агента превращается в гадание, и пример короткого задания на одну страницу.",
    "tags": [
      "ИИ-агент",
      "техническое задание",
      "смета",
      "разработка"
    ],
    "relatedSlugs": [
      "chto-vhodit-vo-vnedrenie-ii-pod-klyuch-2027",
      "smeta-na-razrabotku-programmy-po-chastyam-2027",
      "razrabotka-ai-agentov-pod-klyuch-2027",
      "kak-sozdat-ai-agenta-2026"
    ],
    "offer": "/predlozheniya/ii-agent-dlya-biznesa-kabinet/"
  },
  {
    "slug": "baza-otvetov-dlya-ii-konsultanta-2027",
    "heroIcon": "ph-fill ph-books",
    "title": "ИИ-консультант для бизнеса: как подготовить базу ответов и проверить его до запуска",
    "metaTitle": "ИИ-консультант для бизнеса: база ответов",
    "metaDescription": "ИИ-консультант для бизнеса: где взять вопросы, как писать ответы, что ему запретить и как проверить до запуска на клиентах. От 50 000 ₽.",
    "excerpt": "Как собрать вопросы из настоящей переписки, переписать прайс и правила понятными кусками и проверить консультанта на трудных случаях.",
    "tags": [
      "ИИ-консультант",
      "база знаний",
      "поддержка клиентов",
      "проверка бота"
    ],
    "relatedSlugs": [
      "ai-konsultant-dlya-biznesa-2026",
      "klienty-pishut-nochyu-ii-konsultant-2026",
      "tz-na-razrabotku-ii-agenta-2027",
      "voprosy-bota-dlya-priema-zayavok-2027"
    ],
    "offer": "/predlozheniya/ai-konsultant/"
  },
  {
    "slug": "podgotovka-1c-k-integracii-s-saytom-2027",
    "heroIcon": "ph-fill ph-arrows-left-right",
    "title": "Интеграция 1С с сайтом: как подготовить номенклатуру, цены и остатки",
    "metaTitle": "Интеграция 1С с сайтом: подготовка данных",
    "metaDescription": "Интеграция 1С с сайтом без дублей: порядок в номенклатуре, типы цен, остатки по складам, характеристики и пробный обмен. От 40 000 ₽.",
    "excerpt": "Что вычистить в базе 1С до обмена, чтобы на сайте не появились двойники, нулевые цены и товары, которых давно нет.",
    "tags": [
      "1С",
      "интеграция с сайтом",
      "номенклатура",
      "остатки",
      "интернет-магазин"
    ],
    "relatedSlugs": [
      "integraciya-sayta-s-1c-2026",
      "sayt-i-1s-obmen-zakazami-i-ostatkami-tri-sposoba-2026",
      "obmen-1c-s-saytom-perestal-rabotat-2026",
      "smeta-na-razrabotku-programmy-po-chastyam-2027"
    ],
    "offer": "/predlozheniya/integraciya-sistem/"
  },
  {
    "slug": "smeta-na-razrabotku-programmy-po-chastyam-2027",
    "heroIcon": "ph-fill ph-calculator",
    "title": "Сколько стоит разработка программы: из чего складывается смета, разбор на примере",
    "metaTitle": "Сколько стоит разработка программы: смета",
    "metaDescription": "Сколько стоит разработка программного обеспечения: условная смета программы учета по частям и часам, что удешевить и что не вырезать. От 3 000 ₽/час.",
    "excerpt": "Одна условная программа для мастерской, разложенная на строки с часами: видно, откуда берется сумма и чем ее управлять.",
    "tags": [
      "смета на разработку",
      "стоимость программы",
      "разработка ПО",
      "учет"
    ],
    "relatedSlugs": [
      "skolko-stoit-po-na-zakaz-2026",
      "skolko-stoit-razrabotka-po-na-zakaz-2026",
      "tz-na-razrabotku-ii-agenta-2027",
      "podgotovka-1c-k-integracii-s-saytom-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "skrytye-rashody-na-vnedrenie-crm-2027",
    "heroIcon": "ph-fill ph-receipt",
    "title": "Внедрение CRM: расходы, которых нет в первой смете",
    "metaTitle": "Внедрение CRM: стоимость сверх первой сметы",
    "metaDescription": "Внедрение CRM и стоимость, о которой молчит первая смета: подписки, телефония, чистка базы, время команды, доработки. Работы от 50 000 ₽.",
    "excerpt": "Что всплывает после согласования сметы на CRM и какие вопросы задать исполнителю заранее.",
    "tags": [
      "внедрение CRM",
      "стоимость CRM",
      "смета",
      "Битрикс24",
      "amoCRM"
    ],
    "relatedSlugs": [
      "smeta-na-razrabotku-programmy-po-chastyam-2027",
      "skolko-stoit-crm-vnedrenie-2026",
      "perenos-klientskoy-bazy-iz-excel-v-crm-bez-dublirovaniya-2026",
      "crm-nuzhna-li-vam-2026"
    ],
    "offer": "/predlozheniya/vnedrenie-crm-1s-sklad-dlya-kompanii/"
  },
  {
    "slug": "devops-razovo-ili-soprovozhdenie-2027",
    "heroIcon": "ph-fill ph-git-branch",
    "title": "Услуги DevOps: разовая задача или сопровождение для небольшой компании",
    "metaTitle": "Услуги DevOps: цена разовой работы и ведения",
    "metaDescription": "Услуги DevOps и цена: когда хватит разовой задачи, а когда нужно сопровождение. Часы от 3 000 ₽, сопровождение от 30 000 ₽ в месяц.",
    "excerpt": "Как понять, что заказывать для своего сайта, бота или программы: одну работу с результатом или присмотр каждый месяц.",
    "tags": [
      "услуги DevOps",
      "DevOps цена",
      "сопровождение сервера",
      "выкладка",
      "мониторинг"
    ],
    "relatedSlugs": [
      "skrytye-rashody-na-vnedrenie-crm-2027",
      "uslugi-devops-stoimost-2026",
      "uslugi-sistemnogo-administratora-razovo-ili-po-dogovoru-2027",
      "ci-cd-dlya-nebolshoj-komandy-vykladka-odnoj-knopkoj-2027"
    ],
    "offer": "/services/devops/"
  },
  {
    "slug": "raspoznavanie-pasportov-i-152-fz-2027",
    "heroIcon": "ph-fill ph-identification-card",
    "title": "Распознавание паспортов и 152-ФЗ: где хранить сканы и что согласовать с клиентом",
    "metaTitle": "Услуги распознавания паспорта и 152-ФЗ",
    "metaDescription": "Услуги распознавания паспорта по правилам 152-ФЗ: нужен ли скан, основание обработки, согласие, хранение в России и сроки. От 100 000 ₽.",
    "excerpt": "Что решить до того, как программа начнет читать паспорта: основание, место хранения, срок и порядок удаления.",
    "tags": [
      "распознавание паспорта",
      "152-ФЗ",
      "персональные данные",
      "хранение сканов",
      "OCR"
    ],
    "relatedSlugs": [
      "devops-razovo-ili-soprovozhdenie-2027",
      "raspoznavanie-pasporta-ocr-2027",
      "lokalizaciya-baz-dannyh-rf-152-fz-2026",
      "soglasie-na-obrabotku-pd-2026"
    ],
    "offer": "/predlozheniya/kyc-raspoznavanie-dokumentov/"
  },
  {
    "slug": "turisticheskiy-portal-regiona-razdely-i-napolnenie-2027",
    "heroIcon": "ph-fill ph-map-trifold",
    "title": "Туристический портал региона: какие разделы нужны и кто будет их наполнять",
    "metaTitle": "Разработка туристического портала региона",
    "metaDescription": "Разработка туристического портала региона: разделы, карточки мест, кто наполняет и проверяет, как не дать сведениям устареть. Сайт от 100 000 ₽.",
    "excerpt": "Список разделов с ответственными за каждый и правила, по которым портал не превращается в архив прошлогодних сведений.",
    "tags": [
      "туристический портал",
      "разработка портала",
      "туризм",
      "наполнение сайта",
      "карта маршрутов"
    ],
    "relatedSlugs": [
      "raspoznavanie-pasportov-i-152-fz-2027",
      "turportal-regiona-bez-konstruktorov-2027",
      "granty-na-vnutrenniy-turizm-rgo-2026",
      "agregator-ekskursiy-ot-turoperatorov-2027"
    ],
    "offer": "/development/sites/"
  },
  {
    "slug": "voprosy-bota-dlya-priema-zayavok-2027",
    "heroIcon": "ph-fill ph-chat-dots",
    "title": "Бот для приема заявок: какие вопросы задавать, чтобы клиент не бросил на середине",
    "metaTitle": "Бот для приема заявок: какие вопросы задавать",
    "metaDescription": "Бот для приема заявок и телеграм бот на заказ: какие вопросы задавать, в каком порядке, где кнопки и как вернуть бросившего. От 30 000 ₽.",
    "excerpt": "Как составить короткий сценарий заявки: что спросить, что оставить менеджеру и как не потерять человека на полпути.",
    "tags": [
      "бот для приема заявок",
      "телеграм бот на заказ",
      "сценарий бота",
      "вопросы клиенту",
      "квиз"
    ],
    "relatedSlugs": [
      "turisticheskiy-portal-regiona-razdely-i-napolnenie-2027",
      "telegram-bot-priema-zayavok-i-oplat-2026",
      "kvalifikaciya-lidov-botom-2026",
      "skolko-stoit-chat-bot-2026"
    ],
    "offer": "/predlozheniya/kviz-bot-podbor-zayavki/"
  }
].map(E);
