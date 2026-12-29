// СНТ и ТСЖ: бухгалтерия ТСЖ, программа для ТСЖ, реестр собственников помещений (партия 30.12.2026, пакет B).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для ТСЖ и СНТ', services: [
  { icon: 'ph-fill ph-robot', label: 'Боты для показаний, напоминаний и заявок' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка кабинета и бота с 1С' },
  { icon: 'ph-fill ph-database', label: 'Программы учета под ваш порядок' },
  { icon: 'ph-fill ph-shield-check', label: 'Защита данных и доступов' },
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
  E({ slug: 'buhgalteriya-tszh-programma-2027', heroIcon: 'ph-fill ph-calculator', readingMinutes: 9,
    title: 'Бухгалтерия ТСЖ: программа, 1С и учет по помещениям',
    metaTitle: 'Бухгалтерия ТСЖ: программа, 1С и учет по помещениям',
    metaDescription: 'Бухгалтерия ТСЖ: что ведет бухгалтер, целевые средства, спецсчет капремонта, отчетность в 2027 году и где нужна 1С. Связка 1С с ботом от 40 000 ₽.',
    excerpt: 'Что ведет бухгалтер ТСЖ, как не смешать целевые деньги и фонд капремонта, что сдать за 2026 год, где нужна 1С с расчетом по помещениям и когда проще аутсорсинг.',
    tags: ['бухгалтерия ТСЖ', '1С ЖКХ', 'целевые средства', 'капремонт'],
    relatedSlugs: ['programma-dlya-tszh-uchet-i-raschety-2027', 'reestr-sobstvennikov-pomeshcheniy-2027', 'vygruzka-iz-1c-v-gis-zhkh-bez-ruchnogo-vvoda-2026'] }),
  E({ slug: 'programma-dlya-tszh-uchet-i-raschety-2027', heroIcon: 'ph-fill ph-buildings',
    title: 'Программа для ТСЖ: лицевые счета, расчет платы и квитанции',
    metaTitle: 'Программа для ТСЖ: учет, расчеты и квитанции',
    metaDescription: 'Программа для ТСЖ: лицевые счета, расчет платы, квитанции до 5 числа, заявки, смета и ГИС ЖКХ. Что взять готовым и когда добавить бота от 30 000 ₽.',
    excerpt: 'Что программа для ТСЖ считает каждый месяц, какие поля держать в лицевом счете, как быть с пени и квитанциями в 2027 году и чем отличаются готовые решения от своей разработки.',
    tags: ['программа для ТСЖ', 'лицевые счета', 'квитанции', 'ГИС ЖКХ'],
    relatedSlugs: ['buhgalteriya-tszh-programma-2027', 'reestr-sobstvennikov-pomeshcheniy-2027', 'programma-dlya-upravlyayushchey-kompanii-zayavki-zhiltsov-2027'] }),
  E({ slug: 'reestr-sobstvennikov-pomeshcheniy-2027', heroIcon: 'ph-fill ph-list-checks',
    title: 'Реестр собственников помещений в многоквартирном доме: кто ведет и образец таблицы',
    metaTitle: 'Реестр собственников помещений: кто ведет и образец',
    metaDescription: 'Реестр собственников помещений в многоквартирном доме: кто ведет по ЖК РФ, что включать, образец таблицы, сведения из ЕГРН и выдача для собрания.',
    excerpt: 'Кто ведет реестр собственников помещений, что в нем писать, как получить его для общего собрания, что не отдаст ЕГРН и как поддерживать таблицу без ошибок в голосах.',
    tags: ['реестр собственников', 'общее собрание', 'ЖК РФ', 'персональные данные'],
    relatedSlugs: ['programma-dlya-tszh-uchet-i-raschety-2027', 'buhgalteriya-tszh-programma-2027', 'kabinet-zhilca-dlya-uk-2026'] }),
];
