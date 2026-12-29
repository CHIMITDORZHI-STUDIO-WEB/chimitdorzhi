// Статьи про 1С по отраслям: TMS Логистика, Медицина, Общепит, Отель (партия 29.12.2026, часть c).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-29';
const S = 'https://chimitdorzhi.tech';
const P = (path, label) => ({ url: `${S}${path}`, label });

const SVC = { title: 'Что я делаю с 1С', services: [
  { icon: 'ph-fill ph-gear', label: 'Настройка и доработка 1С по часам' },
  { icon: 'ph-fill ph-code', label: 'Отчеты, печатные формы, обработки и расширения' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Обмен 1С с сайтом, CRM и ботами' },
  { icon: 'ph-fill ph-lifebuoy', label: 'Сопровождение базы' },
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

  E({ slug: '1s-tms-logistika-2027', heroIcon: 'ph-fill ph-truck',
    title: '1С TMS Логистика: настройка заявок, рейсов и тарифов перевозок',
    metaTitle: '1С TMS логистика: настройка перевозок, от 2 700 ₽ за час',
    metaDescription: '1С TMS логистика: что делает программа, как настроить рейсы, тарифы, контроль и ЭТрН, где нужна доработка. Настройка 1С от 2 700 ₽ за час.',
    excerpt: 'Путь груза по документам TMS, настройки до первого рейса, тарифные сетки, автопланирование, контроль точек и электронная накладная.',
    tags: ['1С TMS', 'TMS логистика', 'управление перевозками', 'рейсы', 'ЭТрН'],
    ctaInternal: P('/predlozheniya/tms-marshrutizaciya/', 'TMS и маршрутизация перевозок'),
    relatedSlugs: ['programma-dlya-gruzoperevozok-zayavki-reysy-voditeli-2027', 'etrn-v-1s-kak-nastroit-i-podpisat-2027', 'epd-i-mchd-kto-chto-podpisyvaet-etrn-zavis-2026', 'gps-server-vmesto-abonplaty-putevye-listy-keys-2026'] }),

  E({ slug: 'nastroyka-1s-medicina-2027', heroIcon: 'ph-fill ph-first-aid-kit',
    title: 'Настройка 1С:Медицина: поликлиника, больница и больничная аптека',
    metaTitle: 'Настройка 1С медицина: клиника и аптека, от 2 700 ₽ за час',
    metaDescription: 'Настройка 1С медицина по участкам: услуги и графики поликлиники, посты больницы, серии в аптеке, ЕГИСЗ и доступы. От 2 700 ₽ за час.',
    excerpt: 'Какая конфигурация за что отвечает, порядок настройки поликлиники, стационара и аптеки, обмены и права на медицинские данные.',
    tags: ['1С:Медицина', 'настройка 1С медицина', 'поликлиника', 'больничная аптека', 'ЕГИСЗ'],
    ctaInternal: P('/services/clinics-digitalization/', 'Цифровизация медицинских клиник'),
    relatedSlugs: ['avtomatizaciya-kliniki-medcentra-2026', 'sayt-medicinskoy-kliniki-trebovaniya-zakona-2026', 'odno-okno-kliniki-ii-protokol-predlozhenie-keys-2026', 'prava-dostupa-v-1c-utechka-bazy-2026'] }),

  E({ slug: 'nastroyka-1s-obshchepit-2027', heroIcon: 'ph-fill ph-cooking-pot',
    title: 'Настройка 1С:Общепит: рецептуры, чеки из кассы и остатки кухни',
    metaTitle: 'Настройка 1С общепит: рецептуры и касса, от 2 700 ₽ за час',
    metaDescription: 'Настройка 1С общепит по шагам: склады, рецептуры, обмен с кассой, чеки общепита, ЕГАИС и Меркурий, регламент. Цена от 2 700 ₽ за час.',
    excerpt: 'Какая версия у вас стоит, как заполнять рецептуры, что дает обмен с разными кассами и какую схему отражения чеков выбрать.',
    tags: ['1С:Общепит', 'настройка 1С общепит', 'рецептуры', 'калькуляция', 'ЕГАИС'],
    ctaInternal: P('/predlozheniya/integraciya-sistem/', 'Связка кассы, 1С, сайта и CRM'),
    relatedSlugs: ['integraciya-iiko-s-1s-vyruchka-i-spisaniya-bez-dvojnogo-vvoda-2026', 'yandeks-eda-iiko-1c-zakazy-bez-ruchnogo-vvoda-2026', 'egais-magazin-kafe-alkogol-chto-nuzhno-2026', 'tandoor-menyu-tehkarty-kafe-2026'] }),

  E({ slug: 'nastroyka-1s-otel-2027', heroIcon: 'ph-fill ph-bed',
    title: 'Настройка 1С:Отель: номера, тарифы, брони и туристический налог 2027',
    metaTitle: 'Настройка 1С отель: брони и турналог, от 2 700 ₽ за час',
    metaDescription: 'Настройка 1С отель: номерной фонд, тарифы, каналы продаж, заселение, обмен с бухгалтерией и туристический налог с 2027 года. От 2 700 ₽/час.',
    excerpt: 'Что проверить в налоге перед 2027 годом, порядок настройки фонда и тарифов, каналы продаж, заселение, горничные и бухгалтерия.',
    tags: ['1С:Отель', 'настройка 1С отель', 'туристический налог', 'бронирование', 'менеджер каналов'],
    ctaInternal: P('/predlozheniya/bronirovanie-otel-glamping/', 'Онлайн-бронирование для отеля'),
    relatedSlugs: ['programma-dlya-gostinicy-i-mini-otelya-kak-vybrat-2027', 'beskontaktnoe-zaselenie-mini-otel-apartamenty-2026', 'sayt-gostinicy-obyazatelnaya-informaciya-reestr-2026', 'banny-kompleks-edinoe-okno-bronirovanie-predlozhenie-keys-2026'] }),

];
