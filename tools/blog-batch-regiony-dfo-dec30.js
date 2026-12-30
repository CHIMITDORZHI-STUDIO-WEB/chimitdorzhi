// 30.12.2026: вторая партия статей под регионы ДФО (настройка 1С и сайты).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));
const E = (o) => {
  const html = C(o.slug);
  return Object.assign({ published: true, datePublished: D, dateModified: D, readingMinutes: 4, category: 'development', toc: tocFrom(html) }, o, { contentHtml: html });
};
const ONE_C = (slug, city, rest) => E(Object.assign({
  slug, heroIcon: 'ph-fill ph-gear',
  ctaInternal: P('integraciya-sistem', 'Интеграция 1С и других систем'),
  servicesOffer: { title: 'Что я делаю для 1С ' + city, services: [
    { icon: 'ph-fill ph-gear', label: 'Настройка учёта, прав и обменов' },
    { icon: 'ph-fill ph-file-text', label: 'Отчёты и печатные формы' },
    { icon: 'ph-fill ph-arrows-clockwise', label: 'Связь с сайтом, CRM и ботами' },
    { icon: 'ph-fill ph-wrench', label: 'Доработка без лишних изменений типовой базы' },
  ] },
}, rest));
const SITE = (slug, region, label, rest) => E(Object.assign({
  slug, heroIcon: 'ph-fill ph-globe',
  ctaInternal: { url: `${S}/regiony/${region}/`, label },
  servicesOffer: { title: 'Что я делаю для сайта', services: [
    { icon: 'ph-fill ph-browser', label: 'Лендинг и корпоративный сайт' },
    { icon: 'ph-fill ph-calculator', label: 'Калькуляторы и каталоги' },
    { icon: 'ph-fill ph-arrows-clockwise', label: 'Перенос с конструктора' },
    { icon: 'ph-fill ph-bell', label: 'Заявки в мессенджер и CRM' },
  ] },
}, rest));

module.exports = [
  ONE_C('nastroyka-1s-vo-vladivostoke-2027', 'во Владивостоке', {
    title: 'Настройка 1С во Владивостоке, Уссурийске и Находке',
    metaTitle: 'Настройка 1С во Владивостоке: услуги и цены',
    metaDescription: 'Настройка 1С во Владивостоке, Уссурийске и Находке удалённо: импорт и себестоимость, этапы поставки, склад, ЗУП. От 2 700 ₽ за час.',
    excerpt: 'Как видеть в 1С полную цену партии из-за границы, этапы доставки и долг клиента.',
    tags: ['настройка 1с владивосток', 'программист 1с владивосток', '1с уссурийск', '1с находка', 'услуги по настройке 1с'],
    relatedSlugs: ['nastroyka-1s-upravlenie-torgovley-pod-sklad-i-prodazhi-2027', 'sozdanie-saytov-vo-vladivostoke-2027', 'nastroyka-1s-v-habarovske-2027', 'nastroyka-1s-v-blagoveshchenske-2027'] }),
  ONE_C('nastroyka-1s-v-yakutske-2027', 'в Якутске', {
    title: 'Настройка 1С в Якутске и Нерюнгри: транспорт, завоз, зарплата',
    metaTitle: 'Настройка 1С в Якутске: услуги и цены',
    metaDescription: 'Настройка 1С в Якутске и Нерюнгри: автотранспорт и топливо, сезонный завоз, ЗУП с северными выплатами. Удалённо, от 2 700 ₽ за час.',
    excerpt: 'Путевые листы и топливо, заявка на завоз, северные выплаты и обмен при слабой связи.',
    tags: ['настройка 1с якутск', 'программист 1с якутск', '1с нерюнгри', '1с автотранспорт', 'настройка 1с зуп'],
    relatedSlugs: ['nastroyka-1s-v-magadane-2027', 'sozdanie-saytov-v-yakutske-2027', 'nastroyka-1s-zup-pered-pervym-raschetom-zarplaty-2027', 'nastroyka-1s-v-chite-2027'] }),
  ONE_C('nastroyka-1s-v-chite-2027', 'в Чите', {
    title: 'Настройка 1С в Чите: бухгалтерия, торговля и зарплата',
    metaTitle: 'Настройка 1С в Чите: услуги и цены',
    metaDescription: 'Настройка 1С в Чите: счета учёта, остатки в торговле, поставки через Забайкальск, ЗУП. От 2 700 ₽ за час, сопровождение от 15 000 ₽ в месяц.',
    excerpt: 'Что проверить, если проводки не на тех счетах, остаток не сходится или зарплату досчитывают вручную.',
    tags: ['настройка 1с чита', 'программист 1с чита', 'услуги по настройке 1с', '1с бухгалтерия чита', '1с забайкалье'],
    relatedSlugs: ['set-magazinov-zhenskoy-odezhdy-chita-max-1c-keys-2026', 'nastroyka-1s-v-ulan-ude-2027', 'nastroyka-1s-v-irkutske-2027', 'nastroyka-1s-v-yakutske-2027'] }),
  ONE_C('nastroyka-1s-v-birobidzhane-2027', 'в Биробиджане', {
    title: 'Настройка 1С в Биробиджане: учреждения, БГУ и зарплата',
    metaTitle: 'Настройка 1С в Биробиджане: БГУ и ЗУП',
    metaDescription: 'Настройка 1С в Биробиджане и ЕАО: БГУ для учреждений, зарплата по источникам, касса и остатки для небольших компаний. Удалённо, от 2 700 ₽ за час.',
    excerpt: 'Что решить до настройки БГУ и зарплаты и как идёт удалённая работа.',
    tags: ['настройка 1с биробиджан', '1с бгу еао', 'программист 1с биробиджан', 'настройка 1с зуп', 'услуги по настройке 1с'],
    relatedSlugs: ['nastroyka-1s-bgu-dlya-byudzhetnyh-uchrezhdeniy-2027', 'nastroyka-1s-v-habarovske-2027', 'nastroyka-1s-v-blagoveshchenske-2027', 'nastroyka-1s-v-chite-2027'] }),
  SITE('sozdanie-saytov-vo-vladivostoke-2027', 'primorskiy-kray', 'Разработка в Приморском крае', {
    title: 'Создание сайтов во Владивостоке: что заказать поставщику',
    metaTitle: 'Создание сайтов во Владивостоке: цены',
    metaDescription: 'Создание сайта во Владивостоке удалённо: лендинг от 40 000 ₽, корпоративный от 100 000 ₽, расчёт цены и статусы поставки, сайт на китайском.',
    excerpt: 'Как сделать сайт для покупателя из другого региона: цена, сроки, статусы и доверие.',
    tags: ['создание сайтов владивосток', 'разработка сайтов владивосток', 'сайт авто из японии', 'сайт на китайском'],
    relatedSlugs: ['nastroyka-1s-vo-vladivostoke-2027', 'sozdanie-saytov-v-habarovske-2027', 'sozdanie-saytov-v-yakutske-2027', 'nastroyka-1s-v-blagoveshchenske-2027'] }),
  SITE('sozdanie-saytov-v-yakutske-2027', 'yakutiya', 'Разработка в Якутии', {
    title: 'Создание сайтов в Якутске: слабая связь, доставка, два языка',
    metaTitle: 'Создание сайтов в Якутске: цены',
    metaDescription: 'Создание сайта в Якутске удалённо: лёгкие страницы для слабой связи, доставка по улусам, версия на якутском. Лендинг от 40 000 ₽.',
    excerpt: 'Что учесть в сайте для Якутии: скорость при слабой связи, сезонную доставку и второй язык.',
    tags: ['создание сайтов якутск', 'разработка сайтов якутия', 'интернет-магазин якутск', 'сайт на якутском'],
    relatedSlugs: ['nastroyka-1s-v-yakutske-2027', 'sozdanie-saytov-v-habarovske-2027', 'sozdanie-saytov-vo-vladivostoke-2027', 'nastroyka-1s-v-magadane-2027'] }),
];
