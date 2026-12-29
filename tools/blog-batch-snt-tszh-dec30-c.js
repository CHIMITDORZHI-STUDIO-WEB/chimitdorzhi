// Партия 30.12.2026: СНТ, ТСЖ, столовая (часть c).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для товариществ и столовых', services: [
  { icon: 'ph-fill ph-app-window', label: 'Веб-программы учета под ваш процесс' },
  { icon: 'ph-fill ph-chat-circle', label: 'Боты в MAX и Telegram: показания, заявки, напоминания' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Связка с 1С и выгрузка из Excel' },
  { icon: 'ph-fill ph-chart-bar', label: 'Отчеты и напоминания о сроках' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 8, category: 'industries',
      ctaInternal: P('snt-tszh', 'Автоматизация СНТ и ТСЖ'),
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [
  E({ slug: 'programma-dlya-stolovoy-2027', heroIcon: 'ph-fill ph-cooking-pot',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Программа учета под вашу столовую'),
    title: 'Программа для столовой: меню и техкарты, склад, питание по спискам и санитарные журналы',
    metaTitle: 'Программа для столовой: меню, склад, питание и журналы',
    metaDescription: 'Программа для столовой и школьной столовой: меню и техкарты, склад, касса или списки, бракеражные и температурные журналы, производственный контроль, цены.',
    excerpt: 'Что должна уметь программа для столовой, что требует СанПиН от журналов, где хватит готового на 1С и когда нужна своя доработка.',
    tags: ['столовая', 'школьная столовая', 'меню и техкарты', 'бракеражный журнал', 'ХАССП'],
    relatedSlugs: ['programma-ucheta-pitaniya-sotrudnikov-2027', 'elektronnyy-zhurnal-temperatur-chek-listy-2026', 'programma-proizvodstvennogo-kontrolya-dlya-kofeyni-i-pekarni-2027', 'nastroyka-iiko-dlya-kafe-i-restorana-2027'] }),

  E({ slug: 'kvitancii-snt-2027', heroIcon: 'ph-fill ph-receipt',
    title: 'Квитанции СНТ: что писать по взносам и электроэнергии, QR-код, рассылка и учет оплат',
    metaTitle: 'Квитанции СНТ: взносы, электроэнергия и QR-код на оплату',
    metaDescription: 'Квитанции СНТ по взносам и за электроэнергию: состав полей, назначение платежа, QR по ГОСТ Р 56042, рассылка садоводам и сверка с выпиской банка.',
    excerpt: 'Рабочий состав квитанции садоводу, поля QR-кода, назначение платежа, способы рассылки и порядок сверки оплат.',
    tags: ['СНТ', 'квитанции', 'взносы', 'электроэнергия', 'QR-код'],
    relatedSlugs: ['programma-dlya-snt-vznosy-uchastki-dolzhniki-2027', 'dolgi-po-vznosam-v-snt-2027', 'pokazaniya-schetchikov-v-snt-2027', 'cifrovizaciya-snt-tszh-vznosy-2026'] }),

  E({ slug: 'pokazaniya-schetchikov-v-snt-2027', heroIcon: 'ph-fill ph-gauge',
    title: 'Показания счетчика в СНТ: как передать, проверить и посчитать по участкам с потерями',
    metaTitle: 'Показания счетчика СНТ: как передать и посчитать потери',
    metaDescription: 'Показания счетчика электроэнергии в СНТ: кому передать, как собирать и проверять фото, расчет по участкам, тарифы, потери в сетях и прямые договоры.',
    excerpt: 'Кому передавать показания, какие проверки нужны до начисления, как разложить расход по участкам и что говорят нормы о потерях.',
    tags: ['СНТ', 'показания счетчиков', 'электроэнергия', 'потери', 'прямые договоры'],
    relatedSlugs: ['bot-priema-pokazaniy-schetchikov-2026', 'kvitancii-snt-2027', 'programma-dlya-snt-vznosy-uchastki-dolzhniki-2027', 'programma-ucheta-elektroenergii-po-arendatoram-2027'] }),

  E({ slug: 'elektronnoe-sobranie-sobstvennikov-i-golosovanie-snt-2027', heroIcon: 'ph-fill ph-check-square',
    title: 'Электронное собрание собственников и электронное голосование в СНТ: два разных порядка',
    metaTitle: 'Электронное собрание собственников и голосование в СНТ 2027',
    metaDescription: 'Электронное собрание собственников через ГИС ЖКХ и голосование в СНТ по 217-ФЗ: различия, сроки, Госуслуги и что можно делать своим сайтом или ботом.',
    excerpt: 'Что разрешает закон дому и садоводческому товариществу, какие вопросы нельзя решать заочно и где свой инструмент только помогает.',
    tags: ['собрание собственников', 'голосование в СНТ', 'ГИС ЖКХ', '217-ФЗ', 'ТСЖ'],
    relatedSlugs: ['cifrovizaciya-snt-tszh-2026', 'cifrovizaciya-snt-tszh-vznosy-2026', 'reestr-sobstvennikov-pomeshcheniy-2027', 'reestr-chlenov-snt-2027'] }),
];
