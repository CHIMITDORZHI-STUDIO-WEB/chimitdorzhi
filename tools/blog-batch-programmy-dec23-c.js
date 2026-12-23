// Статьи под запросы «программа для ...»: прокат, сервисный центр, мебельное производство, шиномонтаж, паб (партия 23.12.2026, группа C).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-23';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка учёта, CRM, сайта и мессенджеров' },
  { icon: 'ph-fill ph-robot', label: 'Боты и ИИ-помощники для рутины' },
  { icon: 'ph-fill ph-code', label: 'Сайты, боты и системы под задачу' },
  { icon: 'ph-fill ph-shield-check', label: 'Защита данных и доступов' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'industries',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'programma-dlya-prokata-i-arendy-oborudovaniya-2027', heroIcon: 'ph-fill ph-key',
    ctaInternal: P('arenda-spectehniki', 'Разобрать учёт проката'),
    title: 'Программа для проката и аренды оборудования: как выбрать',
    metaTitle: 'Программа для проката и аренды оборудования',
    metaDescription: 'Программа для проката и аренды оборудования: залоги, календарь занятости, готовые сервисы с ценами на декабрь 2026, перенос данных и бюджет своей системы.',
    excerpt: 'Двойная бронь и залог в тетради сменщика лечатся учётом по каждой вещи. Разбираю, что проверить до покупки, какие сервисы проката есть, где их не хватает и сколько стоит своя система.',
    tags: ['программа для проката', 'программа для аренды оборудования', 'учёт залогов', 'прокат инструмента', 'бронирование'],
    relatedSlugs: ['prokat-i-arenda-oborudovaniya-s-nulya-zalog-dogovory-uchet-2026', 'biznes-na-arende-i-prokate-2027', 'uchet-vydachi-instrumenta-sotrudnikam-2026', 'self-storage-bronirovanie-boksov-keys-2026'] }),

  E({ slug: 'programma-dlya-servisnogo-centra-po-remontu-tehniki-2027', heroIcon: 'ph-fill ph-wrench', readingMinutes: 8,
    ctaInternal: P('servis-centr-remont', 'Автоматизировать сервис-центр'),
    title: 'Программа для сервисного центра по ремонту техники: выбор',
    metaTitle: 'Программа для сервисного центра по ремонту техники',
    metaDescription: 'Программа для сервисного центра по ремонту техники: приёмка, квитанция, запчасти, гарантия, готовые сервисы с ценами на декабрь 2026 и когда нужна своя.',
    excerpt: 'Квитанции в папке, запчасти в коробках, гарантия по памяти. Путь вещи от приёмки до выдачи, требования к квитанции и забытой технике, проверенные готовые программы и бюджет своей.',
    tags: ['программа для сервисного центра', 'ремонт техники', 'заказ-наряд', 'учёт запчастей', 'квитанция'],
    relatedSlugs: ['it-dlya-servisnogo-centra-2026', 'it-dlya-remonta-telefonov-2026', 'uchet-seriynyh-nomerov-i-garantii-2026', 'masterskaya-remonta-tehniki-odezhdy-obuvi-s-nulya-priem-garantii-2026'] }),

  E({ slug: 'programma-dlya-mebelnogo-proizvodstva-zakazy-zamery-ceh-2027', heroIcon: 'ph-fill ph-armchair', readingMinutes: 8,
    ctaInternal: P('cifrovizaciya-proizvodstva', 'Разобрать учёт заказов и цеха'),
    title: 'Программа для мебельного производства: заказы, замеры, цех',
    metaTitle: 'Программа для мебельного производства: заказы и цех',
    metaDescription: 'Программа для мебельного производства: замеры, сметы, этапы цеха, конструкторские БАЗИС, К3-Мебель и bCAD, что дописывают вокруг них и сколько это стоит.',
    excerpt: 'Замер в телефоне, эскиз в чате, срок в голове директора. Разделяю программы проектирования и учёта заказов, называю проверенные готовые и считаю бюджет доработок по прайсу.',
    tags: ['программа для мебельного производства', 'замеры', 'цех', 'БАЗИС', 'учёт заказов'],
    relatedSlugs: ['cifrovizaciya-mebelnogo-proizvodstva-2026', 'mebel-na-zakaz-3d-konstruktor-raskroy-demo-keys-2026', 'programma-dlya-ceha-naryady-sdelnaya-2026', 'mebel-na-zakaz-zamer-smeta-izgotovlenie-2026'] }),

  E({ slug: 'programma-dlya-shinomontazha-zapis-hranenie-shin-uchet-2027', heroIcon: 'ph-fill ph-car',
    ctaInternal: P('shinomontazh-hranenie', 'Автоматизировать шиномонтаж'),
    title: 'Программа для шиномонтажа: запись, хранение шин, учёт',
    metaTitle: 'Программа для шиномонтажа: запись и хранение шин',
    metaDescription: 'Программа для шиномонтажа и программа учёта: запись на пике, ячейки хранения шин, квитанция, готовые сервисы с ценами на декабрь 2026 и бюджет своей.',
    excerpt: 'В апреле и октябре телефон не умолкает, а комплект клиента никто не находит. Что должно быть в программе, как оформить хранение, что есть из готового и когда нужна своя.',
    tags: ['программа для шиномонтажа', 'программа учета для шиномонтажа', 'хранение шин', 'онлайн-запись', 'сезонное хранение'],
    relatedSlugs: ['it-dlya-shinomontazha-hraneniya-shin-2026', 'skolko-zarabatyvaet-shinomontazh-2026', 'self-storage-bronirovanie-boksov-keys-2026', 'avtoservis-i-shinomontazh-s-nulya-zakaz-naryad-garantiya-otkhody-2026'] }),

  E({ slug: 'programma-dlya-bara-i-paba-razlivnoe-ostatki-smeny-2027', heroIcon: 'ph-fill ph-storefront', readingMinutes: 8,
    ctaInternal: P('bar-pab-pivnaya', 'Автоматизировать бар или паб'),
    title: 'Автоматизация паба и бара: программа для разливного и смен',
    metaTitle: 'Автоматизация паба и бара: программа для разливного',
    metaDescription: 'Автоматизация паба и бара: программа для разливного, остатки по кегам и смены, ЕГАИС и маркировка пива на декабрь 2026, iiko, r_keeper, Quick Resto.',
    excerpt: 'По кассе порядок, а пива в кегах ушло больше, чем продано. Что должна уметь программа для паба, что требуют ЕГАИС и маркировка, сколько стоят готовые и что доделывают вокруг кассы.',
    tags: ['автоматизация паба', 'программа для бара', 'разливное пиво', 'ЕГАИС', 'маркировка пива'],
    relatedSlugs: ['egais-magazin-kafe-alkogol-chto-nuzhno-2026', 'skolko-zarabatyvaet-bar-2026', 'iiko-ili-r-keeper-chto-vybrat-2026', 'uchet-vozvratnoy-tary-kegi-ballony-2026'] }),
];
