// Программы под нишу: стоматология, аптека, грузоперевозки, маленькое кафе, автошкола (партия 23.12.2026, пакет B).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-23';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-database', label: 'Программы учёта под ваш процесс' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка программы с 1С, сайтом и мессенджерами' },
  { icon: 'ph-fill ph-robot', label: 'Боты для записи, заказов и заявок' },
  { icon: 'ph-fill ph-shield-check', label: 'Защита данных и доступов' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 8, category: 'industries',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'programma-dlya-stomatologii-gotovaya-ili-svoya-2027', heroIcon: 'ph-fill ph-first-aid-kit',
    ctaInternal: P('it-stomatologiya', 'IT для стоматологии и медцентра'),
    title: 'Программа для стоматологии: готовая IDENT (Айдент) или своя',
    metaTitle: 'Программа для стоматологии: IDENT (Айдент) или своя',
    metaDescription: 'Программа для стоматологии: что должна уметь, требования ЕГИСЗ, готовые IDENT (Айдент), StomX и DentalPRO с ценами, когда нужна своя и как перенести базу.',
    excerpt: 'Что проверить в программе для стоматологии: расписание, зубная формула, ЕГИСЗ и медданные, готовые системы с ценами на декабрь 2026 и расчёт своей разработки на три года.',
    tags: ['стоматология', 'МИС', 'ЕГИСЗ', 'IDENT', 'Айдент'],
    relatedSlugs: ['it-dlya-stomatologiy-medcentrov-2026', 'elektronnaya-medkarta-mis-2026', 'stomatologiya-sistema-pomesyachno-egisz-predlozhenie-keys-2026', 'skolko-zarabatyvaet-stomatologiya-2026'] }),

  E({ slug: 'programma-dlya-apteki-uchet-markirovka-2027', heroIcon: 'ph-fill ph-first-aid',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Обсудить программу под вашу аптеку'),
    title: 'Программа для аптеки: учёт, маркировка и когда нужна своя',
    metaTitle: 'Программа для аптеки: учёт, маркировка, своя или готовая',
    metaDescription: 'Программа для аптеки: учёт серий и сроков, маркировка МДЛП и проверка на кассе, готовые решения с ценами на декабрь 2026, когда нужна своя разработка.',
    excerpt: 'Как выбрать программу для аптеки: что проверить на демо, маркировка и разрешительный режим, готовые аптечные системы и что заказывать вокруг них.',
    tags: ['аптека', 'программа для аптеки', 'маркировка', 'МДЛП', 'учёт'],
    relatedSlugs: ['it-dlya-apteki-2026', 'sayt-apteki-distancionnaya-prodazha-lekarstv-2026', 'chestnyy-znak-podklyuchenie-poshagovo-2026', 'minimalnyy-ostatok-uvedomlenie-zakupshchiku-2026'] }),

  E({ slug: 'programma-dlya-gruzoperevozok-zayavki-reysy-voditeli-2027', heroIcon: 'ph-fill ph-truck',
    ctaInternal: P('crm-dlya-transportnoy-kompanii', 'CRM для транспортной компании'),
    title: 'Программа для грузоперевозок: заявки, рейсы, водители',
    metaTitle: 'Программа для грузоперевозок: заявки, рейсы, водители',
    metaDescription: 'Программа для грузоперевозок: заявки, рейсы и водители, электронные накладные с 1 сентября 2026, путевые листы, готовые системы и цена своей разработки.',
    excerpt: 'Что должна делать программа перевозчика, как она работает с электронными накладными и путевыми листами, какие готовые системы взять и когда считать свою.',
    tags: ['грузоперевозки', 'рейсы', 'водители', 'ЭТрН', 'путевые листы'],
    relatedSlugs: ['gruzoperevozki-gazel-zayavki-voditeli-2026', 'elektronnaya-transportnaya-nakladnaya-etrn-2026', 'transportnaya-kompaniya-status-gruza-2026', 'crm-logistiki-istochniki-zayavok-keys-2026'] }),

  E({ slug: 'programma-dlya-kafe-malenkoy-tochki-2027', heroIcon: 'ph-fill ph-coffee',
    ctaInternal: P('obshchepit', 'IT-решение для кафе и общепита'),
    title: 'Программа для кафе: что нужно маленькой точке',
    metaTitle: 'Программа для кафе: что нужно маленькой точке',
    metaDescription: 'Программа для кафе: минимум для маленькой точки, касса, техкарты и маркировка, МойСклад, Quick Resto и iiko с ценами на декабрь 2026, что заказать отдельно.',
    excerpt: 'Минимальный набор для маленького кафе: касса, меню, техкарты, склад и отчёт о смене. Готовые программы с ценами и то, что стоит добавить для гостей.',
    tags: ['кафе', 'общепит', 'касса', 'техкарты', 'учёт'],
    relatedSlugs: ['iiko-ili-r-keeper-chto-vybrat-2026', 'it-dlya-kofeyni-obshchepita-2026', 'elektronnoe-qr-menyu-dlya-kafe-2026', 'uchetnaya-sistema-dlya-kafe-predlozhenie-2026'] }),

  E({ slug: 'programma-dlya-avtoshkoly-ucheniki-grafik-vozhdeniya-2027', heroIcon: 'ph-fill ph-steering-wheel',
    ctaInternal: P('it-dlya-avtoshkoly', 'IT для автошколы'),
    title: 'Программа для автошколы: ученики, график вождения, оплаты',
    metaTitle: 'Программа для автошколы: ученики, вождение, оплаты',
    metaDescription: 'Программа для автошколы: учёт учеников, график вождения и часы, оплаты, ФИС ФРДО, готовые решения с ценами на декабрь 2026 и когда заказывать свою.',
    excerpt: 'Что должно быть в программе автошколы: ученики, график вождения с подтверждением часов, оплаты и документы. Готовые решения с ценами и расчёт своей.',
    tags: ['автошкола', 'график вождения', 'ученики', 'оплаты', 'ФИС ФРДО'],
    relatedSlugs: ['cifrovizaciya-avtoshkol-2026', 'avtoshkola-pwa-uchet-vozhdeniya-predlozhenie-keys-2026', 'sayt-avtoshkoly-svedeniya-ob-obrazovatelnoy-organizacii-2026', 'skolko-zarabatyvaet-avtoshkola-2026'] }),

];
