// 30.12.2026: учет и контроль плюс работы по 1С, часть c.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (path, label) => ({ url: `${S}${path}`, label });
const SVC_UCHET = { title: 'Что я делаю для учёта', services: [
  { icon: 'ph-fill ph-app-window', label: 'Веб-программы учёта под ваш процесс' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Связка с 1С и учётными системами' },
  { icon: 'ph-fill ph-chat-circle', label: 'Боты в MAX и Telegram для заявок и отметок' },
  { icon: 'ph-fill ph-chart-bar', label: 'Отчёты и напоминания руководителю' },
]};
const SVC_1C = { title: 'Что я делаю с 1С', services: [
  { icon: 'ph-fill ph-code', label: 'Отчеты, печатные формы, обработки и расширения' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Обмен 1С с сайтом, CRM и ботами' },
  { icon: 'ph-fill ph-arrows-clockwise', label: 'Перенос данных с проверкой на копии базы' },
  { icon: 'ph-fill ph-gear', label: 'Сопровождение базы' },
]};
const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));
const UCHET = P('/predlozheniya/programma-ucheta-na-zakaz/', 'Программа учёта под ваш процесс');
const SKRIPTY = P('/predlozheniya/razovye-zadachi-skripty-parsery/', 'Разовые задачи и выгрузки');
const AVTO = P('/services/business-automation/', 'Автоматизация процессов');
const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development', toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [
  E({
    slug: 'programma-ucheta-doverennostey-2027',
    heroIcon: 'ph-fill ph-certificate',
    title: 'Программа для учета доверенностей: журнал, сроки, отзыв и кто что получил',
    metaTitle: 'Программа для учета доверенностей: сроки и отзыв',
    metaDescription: 'Программа для учета доверенностей: поля журнала, бумажные и машиночитаемые, нормы ГК о сроках и отзыве, таблица, 1С или своя разработка и цены.',
    excerpt: 'Что вести в реестре доверенностей, что заложить из ГК РФ и когда хватит таблицы или 1С.',
    tags: ['доверенности', 'МЧД', 'учет', 'сроки', 'документы'],
    relatedSlugs: ['epd-i-mchd-kto-chto-podpisyvaet-etrn-zavis-2026', 'reestr-ecp-mchd-i-srokov-dlya-buhfirmy-bot-napominalka-2026', 'programma-dlya-ucheta-dogovorov-sroki-oplaty-prodleniya-2027', 'programma-dlya-soglasovaniya-dokumentov-2027'],
    ctaInternal: UCHET, servicesOffer: SVC_UCHET,
  }),
  E({
    slug: 'programma-dlya-elevatora-uchet-zerna-2027',
    heroIcon: 'ph-fill ph-grains',
    title: 'Программа для элеватора: приемка, весовая, лаборатория, силосы и учет зерна',
    metaTitle: 'Программа для элеватора: весовая, силосы, учет зерна',
    metaDescription: 'Программа для элеватора: приемка и весовая, влажность и сорность, силосы, партии поклажедателей, услуги и ФГИС «Зерно». Готовое решение или свое.',
    excerpt: 'Цепочка от машины до силоса, сведения для ФГИС «Зерно» и выбор между отраслевой 1С и своей программой.',
    tags: ['элеватор', 'зерно', 'весовая', 'ФГИС Зерно', 'склад'],
    relatedSlugs: ['merkuriy-fgis-zerno-eis-iz-1s-oshibki-obmena-2026', 'programma-dlya-ispytatelnoy-laboratorii-2027', 'datchiki-temperatury-sklad-2026', 'programma-dlya-ucheta-materialov-2027'],
    ctaInternal: UCHET, servicesOffer: SVC_UCHET,
  }),
  E({
    slug: 'perenos-dannyh-iz-1s-zup-2027',
    heroIcon: 'ph-fill ph-arrows-clockwise',
    title: 'Перенос данных из 1С ЗУП: из 2.5 в 3.1 и между базами без сюрпризов в зарплате',
    metaTitle: 'Перенос данных из 1С ЗУП: в 3.1 и в другую базу',
    metaDescription: 'Перенос данных из 1С ЗУП: что штатный помощник берет из 2.5 и что нет, разделение баз при реорганизации, сверка листков и среднего заработка.',
    excerpt: 'Штатный переход с 2.5, перенос между базами 3.1 и порядок приемки по расчетным листкам.',
    tags: ['1С ЗУП', 'перенос данных', 'зарплата', 'средний заработок', 'кадры'],
    relatedSlugs: ['perenos-dannyh-v-1s-iz-drugoy-bazy-ili-programmy-2027', 'nastroyka-1s-zup-pered-pervym-raschetom-zarplaty-2027', 'dorabotka-1s-zup-2027', 'obmen-zup-i-buhgalteriya-posle-obnovleniya-kd2-rib-2026'],
    ctaInternal: AVTO, servicesOffer: SVC_1C,
  }),
  E({
    slug: 'vygruzka-iz-1s-v-xml-2027',
    heroIcon: 'ph-fill ph-file-code',
    title: 'Выгрузка из 1С в XML: УПД, обмен между базами и своя обработка',
    metaTitle: 'Выгрузка из 1С в XML: УПД, обмен и своя обработка',
    metaDescription: 'Выгрузка из 1С в XML: УПД по формату ФНС, обработка выгрузки и загрузки, EnterpriseData, когда нужна своя обработка и как проверить файл.',
    excerpt: 'Три разных инструмента XML в 1С, их границы и проверка файла перед отдачей получателю.',
    tags: ['1С', 'XML', 'УПД', 'обмен данными', 'EnterpriseData'],
    relatedSlugs: ['elektronnye-nakladnye-upd-edo-2026', 'perenos-dannyh-v-1s-iz-drugoy-bazy-ili-programmy-2027', 'odata-1s-podklyuchit-prilozhenie-bez-rasshireniya-2026', 'vygruzka-iz-1s-v-excel-2027'],
    ctaInternal: SKRIPTY, servicesOffer: SVC_1C,
  }),
  E({
    slug: 'vygruzka-iz-1s-v-excel-2027',
    heroIcon: 'ph-fill ph-microsoft-excel-logo',
    title: 'Выгрузка из 1С в Excel: отчет и список по шагам, поломки и расписание',
    metaTitle: 'Выгрузка из 1С в Excel: отчет, список, расписание',
    metaDescription: 'Выгрузка из 1С в Excel по шагам: отчет и список, числа как текст и пропавшие нули, рассылка отчетов по расписанию и когда нужна своя обработка.',
    excerpt: 'Как сохранить отчет и список из 1С в Excel, что при этом ломается и как настроить регулярную выгрузку.',
    tags: ['1С', 'Excel', 'выгрузка', 'отчеты', 'рассылка отчетов'],
    relatedSlugs: ['otchety-v-1s-na-zakaz-nastroyka-otchetov-2027', 'zagruzka-iz-excel-v-1s-nomenklatura-ceny-dokumenty-2027', 'vygruzka-iz-1s-v-sql-i-bi-konsolidaciya-neskolkih-baz-2026', 'vygruzka-iz-1s-v-xml-2027'],
    ctaInternal: SKRIPTY, servicesOffer: SVC_1C,
  }),
];
