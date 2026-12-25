// Статьи под нишевые запросы «программа для ...» (партия 26.12.2026, пакет B).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-26';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-desktop', label: 'Небольшие программы учёта под ваш процесс' },
  { icon: 'ph-fill ph-robot', label: 'Боты в мессенджерах для сотрудников и клиентов' },
  { icon: 'ph-fill ph-chart-bar', label: 'Отчёты и надстройки к готовым системам' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Обмен с 1С и другими программами' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 6, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'programma-dlya-kompyuternogo-kluba-dorabotki-i-otchety-2027', heroIcon: 'ph-fill ph-desktop', category: 'esports',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Описать задачу для клуба'),
    title: 'Программа для компьютерного клуба: что взять готовым, а что дописать',
    metaTitle: 'Программа для компьютерного клуба: отчёты и боты',
    metaDescription: 'Программа для компьютерного клуба: что учитывать, когда хватает Gizmo и других готовых систем, какие отчёты, боты и обмен с 1С дописывают.',
    excerpt: 'Что учитывает клуб, где берут готовую систему и что имеет смысл дописать: отчёты владельцу, бот для гостей, журнал поломок, обмен с 1С.',
    tags: ['компьютерный клуб', 'Gizmo', 'бот для клуба', 'отчёты', 'учёт смен'],
    relatedSlugs: ['peredacha-smeny-zhurnal-v-bote-2026', 'programma-ucheta-vydachi-klyuchey-2027', 'podklyuchit-staruyu-programmu-bez-api-pyat-sposobov-2026'] }),

  E({ slug: 'programma-dlya-shveynogo-proizvodstva-uchet-2027', heroIcon: 'ph-fill ph-scissors', category: 'industries',
    ctaInternal: P('cifrovizaciya-proizvodstva', 'Учёт для швейного цеха: заявка'),
    title: 'Программа для швейного производства: пачки кроя, операции и зарплата',
    metaTitle: 'Программа для швейного производства: учёт цеха',
    metaDescription: 'Программа для швейного производства: заказы по размерам, пачки кроя, операции, брак и сдельная зарплата. Готовые решения, своя разработка и цены.',
    excerpt: 'Что учитывать в швейном цехе, где ломается таблица, что проверить в готовой системе и что дописать под свой маршрут.',
    tags: ['швейное производство', 'учёт кроя', 'сдельная зарплата', 'производство', 'программа учёта'],
    relatedSlugs: ['programma-dlya-ceha-naryady-sdelnaya-2026', 'proizvodstvo-v-moysklad-brak-postavka-chto-dokupit-2026', 'it-dlya-atelie-himchistki-2026'] }),

  E({ slug: 'programma-dlya-zubotehnicheskoy-laboratorii-naryady-i-sroki-2027', heroIcon: 'ph-fill ph-tooth', category: 'industries',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Учёт нарядов лаборатории: заявка'),
    title: 'Программа для зуботехнической лаборатории: наряды, этапы и сроки',
    metaTitle: 'Программа для зуботехнической лаборатории: наряды',
    metaDescription: 'Программа для зуботехнической лаборатории: наряды, примерки, сроки, техники и расчёты с клиниками. Что проверить в готовой и когда делать свою.',
    excerpt: 'Что записывать в наряде, как следить за сроками с примерками, что проверить в готовой программе и что дописать под лабораторию.',
    tags: ['зуботехническая лаборатория', 'наряды', 'учёт заказов', 'стоматология', 'сроки'],
    relatedSlugs: ['programma-dlya-stomatologii-gotovaya-ili-svoya-2027', 'programma-dlya-ucheta-zakazov-kak-vybrat-2027', 'it-dlya-stomatologiy-medcentrov-2026'] }),

  E({ slug: 'programma-ucheta-kartridzhey-i-zapravok-2027', heroIcon: 'ph-fill ph-printer',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Учёт картриджей на заказ'),
    title: 'Программа учета картриджей и заправок: что записывать и что выбрать',
    metaTitle: 'Программа учета картриджей и заправок',
    metaDescription: 'Программа учета картриджей: номера, места, заправки, ремонты и сверка с подрядчиком. Готовые решения на 1С, бот по наклейкам и цены.',
    excerpt: 'Как вести каждый картридж по номеру, когда хватает таблицы, какие есть готовые решения и как устроить учёт по наклейкам с телефона.',
    tags: ['учет картриджей', 'заправка картриджей', 'QR-код', 'учёт техники', '1С'],
    relatedSlugs: ['programma-dlya-servisnogo-centra-po-remontu-tehniki-2027', 'programma-dlya-ucheta-zayavok-excel-oblako-ili-svoya-2027', 'programma-ucheta-ognetushiteley-sroki-proverki-2027'] }),

  E({ slug: 'programma-dlya-ispytatelnoy-laboratorii-2027', heroIcon: 'ph-fill ph-flask', category: 'industries',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Учёт для лаборатории: заявка'),
    title: 'Программа для испытательной лаборатории: образцы, приборы, протоколы',
    metaTitle: 'Программа для испытательной лаборатории и ЛИМС',
    metaDescription: 'Программа для испытательной лаборатории: образцы, оборудование, протоколы, требования ГОСТ ISO/IEC 17025 к системе. ЛИМС или своя разработка.',
    excerpt: 'Что учитывать в лаборатории, чего требует ГОСТ ISO/IEC 17025-2019 от самой программы, когда брать ЛИМС и что можно дописать.',
    tags: ['испытательная лаборатория', 'ЛИМС', 'ГОСТ 17025', 'протоколы испытаний', 'поверка'],
    relatedSlugs: ['napominanie-o-srokah-poverki-godnosti-2026', 'programma-ucheta-instruktazhey-po-ohrane-truda-2027', 'perenos-dannyh-iz-staroy-programmy-2026'] }),

];
