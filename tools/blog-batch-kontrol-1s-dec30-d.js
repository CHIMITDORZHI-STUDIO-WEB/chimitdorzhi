// Партия 30.12.2026: переходы и переносы в 1С, объединение баз, УНФ и сайт.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (path, label) => ({ url: `${S}${path}`, label });
const SVC = { title: 'Что я делаю с 1С', services: [
  { icon: 'ph-fill ph-code', label: 'Отчеты, печатные формы, обработки и расширения' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Обмен 1С с сервисами, сайтом, CRM и ботами' },
  { icon: 'ph-fill ph-arrows-clockwise', label: 'Проверка доработок после обновлений' },
  { icon: 'ph-fill ph-gear', label: 'Сопровождение базы' },
]};
const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));
const E = (o) => { const html = C(o.slug); return Object.assign(
  { published: true, datePublished: D, dateModified: D, readingMinutes: 8, category: 'development', servicesOffer: SVC, toc: tocFrom(html) },
  o, { contentHtml: html }); };

module.exports = [
  E({
    slug: 'perehod-s-1s-upp-na-erp-2027',
    heroIcon: 'ph-fill ph-factory',
    title: 'Переход с 1С УПП на ERP: сроки поддержки, перенос данных и сверка',
    metaTitle: 'Переход с 1С УПП на ERP: что переносится в 2027 году',
    metaDescription: 'Поддержка УПП до конца 2026 года и сервисный пакет на 2027. Что переносит помощник 1С:ERP, что проектируют заново, как сверить результат. Помощь от 2 700 ₽/час.',
    excerpt: 'Что фирма 1С обещает по УПП на 2027 год, что переносит штатный помощник в ERP, где начинается проектная работа и как проверить цифры.',
    tags: ['переход с 1С УПП на ERP', 'перенос данных из УПП', '1С ERP', 'поддержка УПП', 'миграция 1С'],
    ctaInternal: P('/services/business-automation/', 'Автоматизация бизнес-процессов'),
    relatedSlugs: ['nastroyka-1s-erp-s-chego-nachat-i-smeta-2027', 'staraya-1s-77-upp-i-markirovka-most-ili-pereezd-2026', 'dorabotka-1s-erp-2027', 'perehod-na-1s-kompleksnuyu-avtomatizaciyu-2027'],
  }),
  E({
    slug: 'perenos-buhgalterii-1s-iz-bazy-v-bazu-2027',
    heroIcon: 'ph-fill ph-swap',
    title: 'Перенос данных из бухгалтерии в бухгалтерию 1С: из базы в базу',
    metaTitle: 'Перенос данных из бухгалтерии в бухгалтерию 1С: способы',
    metaDescription: 'Как выделить организацию из общей базы 1С или переехать в новую: копия, обмен с отбором, XML, остатки, сверка по ОСВ. Помощь с переносом от 2 700 ₽/час.',
    excerpt: 'Отдельная организация из общей базы, новая база с остатками или с историей: штатные способы, их границы и сверка по оборотно-сальдовой ведомости.',
    tags: ['перенос данных из бухгалтерии в бухгалтерию', '1С Бухгалтерия', 'выделить организацию', 'перенос базы 1С', 'оборотно-сальдовая ведомость'],
    ctaInternal: P('/services/accounting-automation/', 'Автоматизация бухгалтерии'),
    relatedSlugs: ['perenos-dannyh-v-1s-iz-drugoy-bazy-ili-programmy-2027', 'perenos-1s-s-pk-buhgaltera-na-server-2026', 'svertka-bazy-1s-kogda-nuzhna-i-chem-riskuete-2027', 'obedinit-dve-bazy-1s-v-odnu-2027'],
  }),
  E({
    slug: 'perehod-na-1s-kompleksnuyu-avtomatizaciyu-2027',
    heroIcon: 'ph-fill ph-stack',
    title: 'Переход на 1С Комплексную автоматизацию из УТ, Бухгалтерии, КА и УНФ',
    metaTitle: 'Переход на 1С Комплексную автоматизацию: из УТ, БП и УНФ',
    metaDescription: 'Что переносится при переходе на 1С:КА из УТ, Бухгалтерии, КА 1.1 и УНФ, что настраивают заново и когда КА не нужна. Помощь с переходом от 2 700 ₽/час.',
    excerpt: 'Из УТ база обновляется, из Бухгалтерии переносят остатки, для УНФ готового помощника в таблице 1С нет. Разбираю каждый путь и случаи, когда КА лишняя.',
    tags: ['переход на 1С комплексную автоматизацию', 'перенос данных из КА', '1С КА', 'переход с УТ на КА', 'переход с Бухгалтерии на КА'],
    ctaInternal: P('/services/business-automation/', 'Автоматизация бизнес-процессов'),
    relatedSlugs: ['nastroyka-1s-kompleksnaya-avtomatizaciya-2027', 'perehod-s-ut-10-3-na-ut-11-2026', 'nastroit-sinhronizaciyu-baz-1s-torgovlya-i-buhgalteriya-2026', 'perehod-s-1s-upp-na-erp-2027'],
  }),
  E({
    slug: '1s-unf-i-sayt-integraciya-2027',
    heroIcon: 'ph-fill ph-globe',
    title: 'УНФ и интеграция с сайтом: штатный обмен 1С и где его мало',
    metaTitle: 'УНФ: интеграция с сайтом, заказы, цены и остатки',
    metaDescription: 'Интеграция сайта с 1С УНФ: что есть штатно, что ходит в обе стороны, Битрикс, Тильда, самописный сайт и частые поломки. Своя связка от 40 000 ₽.',
    excerpt: 'Что уже умеет обмен УНФ с сайтом по CommerceML, как он ведет себя с оплатой и отгрузкой, и когда нужна своя связка.',
    tags: ['УНФ интеграция с сайтом', 'интеграция сайта с 1С УНФ', 'обмен УНФ с интернет-магазином', 'CommerceML', '1С Битрикс'],
    ctaInternal: P('/predlozheniya/integraciya-sistem/', 'Связка сайта, CRM и 1С'),
    relatedSlugs: ['sayt-i-1s-obmen-zakazami-i-ostatkami-tri-sposoba-2026', 'integraciya-tildy-s-1s-2027', 'obmen-1c-s-saytom-perestal-rabotat-2026', 'dorabotka-1s-unf-2027'],
  }),
];
