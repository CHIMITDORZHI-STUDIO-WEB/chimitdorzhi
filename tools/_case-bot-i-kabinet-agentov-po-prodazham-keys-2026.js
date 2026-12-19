module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-users-three',
    title: 'Бот и кабинет для агентов по продажам с CRM',
    metaTitle: 'Кейс: бот и кабинет агентов по продажам с CRM',
    metaDescription: 'Свой бот с кабинетом для агентов студии: подбор решения, клиенты с этапами, деньги и ИИ-опрос клиента. Telegram и MAX. Запущен, сделок пока нет.',
    excerpt: 'Я сделал для своей студии кабинет агента: что предложить знакомому, клиент с этапами, календарь, деньги и личная ссылка. Работает в Telegram и MAX. Запущен 18 декабря, сделок в нём пока нет.',
    tags: ['кейс', 'CRM', 'агенты по продажам', 'партнёрская программа', 'Telegram и MAX'],
    cta: { path: '/predlozheniya/partnerskiy-treking-prodazh/', label: 'Учёт продаж через партнёров и агентов' },
    relatedSlugs: ['vitrina-resheniy-48-kartochek-gruppa-keys-2026', 'zarabotok-v-prilozhenii-partnerskaya-vkladka-uchet-keys-2026', 'sborshchik-kompaniy-iz-kart-panel-keys-2026', 'vyplaty-partneram-i-referalam-uchet-sroki-nalogi-2026'],
  },
  flagship: {
    name: 'Бот и кабинет для агентов по продажам',
    slug: 'bot-i-kabinet-agentov-po-prodazham-keys-2026',
    type: 'crm', done: true, delivered: false,
    task: 'Люди хотели продавать разработки студии, но не знали, что и кому предлагать, а учитывать клиентов и выплаты по переписке было невозможно. Нужен был один путь от подбора решения до денег.',
    solution: 'Сделал бот с мини-приложением: каталог решений от боли клиента, клиенты с этапами и проверкой повторов, календарь, деньги, личная ссылка агента, первичный опрос клиента через Claude. Telegram и MAX на одной базе, у студии своя сторона с одобрением и выплатами.',
    result: 'Запущено 18 декабря 2026 года, 56 тестов из 56 проходят, первые агенты приняты. Клиентов и оплат в кабинете пока нет, расшифровка настоящего голосового и заход по реферальной ссылке вживую не проверены.',
    stack: ['Python', 'FastAPI', 'SQLite', 'Telegram Mini App', 'MAX', 'Claude API'],
    en: {
      task: 'People wanted to resell the studio developments but did not know what to offer and to whom, and tracking clients and payouts through chats was impossible. One path was needed from choosing a solution to money.',
      solution: 'I built a bot with a mini app: a catalogue organised by client pain, clients with stages and duplicate checks, a calendar, money, a personal agent link and an initial client interview through Claude. Telegram and MAX share one database, and the studio has its own side for approvals and payouts.',
      result: 'Launched on 18 December 2026, 56 of 56 tests pass and the first agents are approved. There are no clients or payments in the cabinet yet, and transcription of a real voice message and a visit through a referral link are not verified live.',
    },
    es: {
      task: 'Había personas que querían revender los desarrollos del estudio, pero no sabían qué ofrecer ni a quién, y llevar clientes y pagos por chat era imposible. Hacía falta un solo camino desde la elección de la solución hasta el dinero.',
      solution: 'Hice un bot con mini aplicación: catálogo según el problema del cliente, clientes con etapas y control de duplicados, calendario, dinero, enlace personal del agente y primera entrevista al cliente con Claude. Telegram y MAX comparten una base, y el estudio tiene su parte con aprobaciones y pagos.',
      result: 'Lanzado el 18 de diciembre de 2026, 56 de 56 pruebas pasan y los primeros agentes están aprobados. Todavía no hay clientes ni pagos en el gabinete, y la transcripción de un audio real y la llegada por enlace de referido no se han probado en vivo.',
    },
  },
};
