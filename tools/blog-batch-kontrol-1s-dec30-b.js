// Партия 51, часть b: контроль качества, весовая, питание, вагоны, корреспонденция (30.12.2026).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const SVC = { title: 'Что я делаю для учёта', services: [
  { icon: 'ph-fill ph-app-window', label: 'Веб-программы учёта под ваш процесс' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Связка с 1С и учётными системами' },
  { icon: 'ph-fill ph-chat-circle', label: 'Боты в MAX и Telegram для заявок и отметок' },
  { icon: 'ph-fill ph-chart-bar', label: 'Отчёты и напоминания руководителю' },
]};
const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));
const E = (o) => { const html = C(o.slug); return Object.assign(
  { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Программа учёта под ваш процесс'),
    servicesOffer: SVC, toc: tocFrom(html) }, o, { contentHtml: html }); };

module.exports = [
  E({
    slug: 'programma-dlya-otk-priemka-i-brak-2027',
    heroIcon: 'ph-fill ph-seal-check',
    title: 'Программа для ОТК: операционный и приемочный контроль, брак и паспорт изделия',
    metaTitle: 'Программа для ОТК: контроль продукции, брак и паспорт изделия',
    metaDescription: 'Программа для ОТК: карты контроля, операционная и приемочная проверка, протоколы, брак и доработка, прослеживаемость партии и паспорт. Что взять из 1С.',
    excerpt: 'Как вести контроль своей продукции по операциям и на приемке, чтобы по номеру изделия видеть всю его историю.',
    tags: ['программа для ОТК', 'контроль качества', 'производство', 'брак', 'паспорт изделия'],
    relatedSlugs: ['programma-vhodnogo-kontrolya-materialov-2027', 'uchet-braka-i-reklamaciy-na-proizvodstve-2026', 'programma-dlya-kontrolya-kachestva-2027', 'programma-dlya-ucheta-proizvodstva-2027'],
  }),
  E({
    slug: 'programma-ucheta-pitaniya-sotrudnikov-2027',
    heroIcon: 'ph-fill ph-bowl-food',
    title: 'Программа для учета питания сотрудников: заказы обедов, лимиты и расчеты',
    metaTitle: 'Программа для учета питания сотрудников: обеды, лимиты и QR',
    metaDescription: 'Программа для учета питания сотрудников: заказ обедов, лимиты, отметка по QR или пропуску, удержание или компенсация, отчеты и нормы по налогам.',
    excerpt: 'Заказы, лимиты и отметки выдачи, расчеты с зарплатой и нормы по налогам, проверенные по первоисточникам.',
    tags: ['учет питания сотрудников', 'корпоративное питание', 'столовая', 'QR', 'бухгалтерия'],
    relatedSlugs: ['nastroyka-skud-propuska-dveri-i-uchet-vremeni-2027', 'programma-dlya-ucheta-rabochego-vremeni-i-tabel-2027', 'dostavka-domashnih-obedov-v-ofisy-s-nulya-sanitariya-predzakaz-marshruty-2026', 'nastroyka-1s-zup-pered-pervym-raschetom-zarplaty-2027'],
  }),
  E({
    slug: 'programma-ucheta-vagonov-2027',
    heroIcon: 'ph-fill ph-train',
    title: 'Программа для учета вагонов: подача и уборка, простой и плата за пользование',
    metaTitle: 'Программа для учета вагонов: подача, уборка и простой',
    metaDescription: 'Программа для учета вагонов у грузоотправителя и владельца подъездного пути: подача и уборка, простой, плата за пользование, загрузка и сверка.',
    excerpt: 'Что записывать по каждому вагону, что о плате за пользование говорит устав и как сверить свой расчет с ведомостью.',
    tags: ['учет вагонов', 'подача и уборка', 'простой вагонов', 'подъездные пути', 'логистика'],
    relatedSlugs: ['programma-dlya-vesovoy-2027', 'programma-dlya-nakladnyh-2027', 'programma-dlya-ucheta-dogovorov-sroki-oplaty-prodleniya-2027', 'programma-dlya-gruzoperevozok-zayavki-reysy-voditeli-2027'],
  }),
  E({
    slug: 'programma-ucheta-vhodyashchih-i-ishodyashchih-pisem-2027',
    heroIcon: 'ph-fill ph-envelope-simple',
    title: 'Программа учета корреспонденции: входящие и исходящие письма, номера и сроки',
    metaTitle: 'Программа учета корреспонденции: входящие и исходящие письма',
    metaDescription: 'Программа учета корреспонденции: регистрация входящих и исходящих писем, номера, исполнители, сроки ответа, сканы и поиск. Когда хватит таблицы или 1С.',
    excerpt: 'Карточка письма, нумерация без повторов, сроки ответа по закону и поиск по сканам.',
    tags: ['учет корреспонденции', 'входящие письма', 'исходящие письма', 'документооборот', 'сроки ответа'],
    relatedSlugs: ['programma-dlya-kontrolya-ispolneniya-2027', 'programma-dlya-soglasovaniya-dokumentov-2027', 'programma-ucheta-pretenzij-sroki-otvetov-i-otvetstvennye-2026', 'vnedrenie-elektronnogo-dokumentooborota-s-chego-nachat-2027'],
  }),
];
