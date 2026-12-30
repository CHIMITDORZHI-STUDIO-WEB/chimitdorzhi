// 30.12.2026: статьи под запросы регионов из Вордстата (настройка 1С по городам, сайты в Хабаровске).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 4, category: 'development', toc: tocFrom(html) },
    o, { contentHtml: html });
};

const ONE_C = (slug, city, rest) => E(Object.assign({
  slug, heroIcon: 'ph-fill ph-gear',
  ctaInternal: P('integraciya-sistem', 'Интеграция 1С и других систем'),
  servicesOffer: { title: 'Что я делаю для 1С ' + city, services: [
    { icon: 'ph-fill ph-gear', label: 'Настройка учёта, прав и обменов' },
    { icon: 'ph-fill ph-file-text', label: 'Отчёты и печатные формы' },
    { icon: 'ph-fill ph-arrows-clockwise', label: 'Связь с сайтом, CRM и госсистемами' },
    { icon: 'ph-fill ph-wrench', label: 'Доработка без лишних изменений типовой базы' },
  ] },
}, rest));

const R = (...s) => s.map((x) => `nastroyka-1s-${x}-2027`);

module.exports = [
  ONE_C('nastroyka-1s-v-irkutske-2027', 'в Иркутске', {
    title: 'Настройка 1С в Иркутске, Ангарске и Братске: услуги удалённо',
    metaTitle: 'Настройка 1С в Иркутске: услуги и цены',
    metaDescription: 'Настройка 1С в Иркутске, Ангарске и Братске удалённо: отчёты, обмены, зарплата, печатные формы. От 2 700 ₽ за час, сопровождение от 15 000 ₽ в месяц.',
    excerpt: 'Что настраивают без выезда, чем отличается почасовая работа от сопровождения и что подготовить до начала.',
    tags: ['настройка 1с иркутск', 'программист 1с иркутск', 'настройка 1с ангарск', '1с братск', 'услуги по настройке 1с'],
    relatedSlugs: ['podderzhka-1s-i-it-irkutsk-udalenno-chto-bez-vyezda-2027', 'uslugi-po-nastroyke-1s-udalenno-chto-vhodit-i-skolko-stoit-2027', ...R('v-habarovske', 'v-ulan-ude')] }),
  ONE_C('nastroyka-1s-v-habarovske-2027', 'в Хабаровске', {
    title: 'Настройка 1С в Хабаровске и Комсомольске: склад, ERP, зарплата',
    metaTitle: 'Настройка 1С в Хабаровске: услуги и цены',
    metaDescription: 'Настройка 1С в Хабаровске и Комсомольске-на-Амуре: УТ и склад, ERP, обмен между базами, ЗУП с коэффициентом. Удалённо, от 2 700 ₽ за час.',
    excerpt: 'Расхождения по складу и филиалам, ERP по частям, зарплата с надбавками: что настраивать и в каком порядке.',
    tags: ['настройка 1с хабаровск', 'программист 1с хабаровск', '1с комсомольск-на-амуре', 'настройка 1с erp', 'склад 1с'],
    relatedSlugs: ['nastroyka-1s-upravlenie-torgovley-pod-sklad-i-prodazhi-2027', 'nastroyka-1s-erp-s-chego-nachat-i-smeta-2027', ...R('v-blagoveshchenske', 'v-irkutske')] }),
  ONE_C('nastroyka-1s-v-blagoveshchenske-2027', 'в Благовещенске', {
    title: 'Настройка 1С в Благовещенске: импорт из Китая, зерно, зарплата',
    metaTitle: 'Настройка 1С в Благовещенске: услуги и цены',
    metaDescription: 'Настройка 1С в Благовещенске и Амурской области: себестоимость импорта, ФГИС «Зерно», ЗУП и розница. Удалённо, от 2 700 ₽ за час.',
    excerpt: 'Что проверить в 1С при поставках из Китая, учёте зерна и сои, расчёте зарплаты и розничной торговле.',
    tags: ['настройка 1с благовещенск', 'программист 1с благовещенск', '1с импорт из китая', 'фгис зерно 1с', 'настройка 1с зуп'],
    relatedSlugs: ['fgis-zerno-i-sdiz-iz-uchetnoy-programmy-2027', 'avtomatizaciya-biznesa-blagoveshchensk-habarovsk-udalenno-2027', ...R('v-habarovske', 'na-sahaline')] }),
  ONE_C('nastroyka-1s-v-ulan-ude-2027', 'в Улан-Удэ', {
    title: 'Настройка 1С в Улан-Удэ: маркировка, розница и зарплата',
    metaTitle: 'Настройка 1С в Улан-Удэ: услуги и цены',
    metaDescription: 'Настройка 1С в Улан-Удэ: касса и маркированный товар, остатки в рознице, ЗУП с коэффициентом. Удалённо, от 2 700 ₽ за час, маркировка от 15 000 ₽.',
    excerpt: 'Порядок проверки, когда не проходит код маркировки, остатки уходят в минус или зарплату пересчитывают в таблице.',
    tags: ['настройка 1с улан-удэ', 'программист 1с улан-удэ', 'маркировка 1с', '1с розница', 'услуги по настройке 1с'],
    relatedSlugs: ['1c-v-ulan-ude-integraciya-s-saytom-marketpleysami-bitriks24-2027', 'nastroyka-1s-roznica-dlya-magazina-2027', ...R('v-irkutske', 'v-magadane')] }),
  ONE_C('nastroyka-1s-na-sahaline-2027', 'на Сахалине', {
    title: 'Настройка 1С на Сахалине: товары в пути, доставка и зарплата',
    metaTitle: 'Настройка 1С в Южно-Сахалинске: услуги',
    metaDescription: 'Настройка 1С в Южно-Сахалинске, Корсакове и Холмске: товары в пути, себестоимость с доставкой морем, ЗУП и вахта. От 2 700 ₽ за час.',
    excerpt: 'Как видеть в 1С, что есть, что едет и что обещано покупателям, и что проверить в островной зарплате.',
    tags: ['настройка 1с южно-сахалинск', 'программист 1с сахалин', 'товары в пути 1с', 'вахта 1с зуп', 'услуги по настройке 1с'],
    relatedSlugs: ['nastroyka-1s-upravlenie-torgovley-pod-sklad-i-prodazhi-2027', ...R('bgu-dlya-byudzhetnyh-uchrezhdeniy', 'v-petropavlovske-kamchatskom', 'v-magadane')] }),
  ONE_C('nastroyka-1s-v-petropavlovske-kamchatskom-2027', 'на Камчатке', {
    title: 'Настройка 1С в Петропавловске-Камчатском: отчёты и выгрузки',
    metaTitle: 'Настройка 1С в Петропавловске-Камчатском',
    metaDescription: 'Настройка 1С на Камчатке: отчёт не выгружается, воинский учёт в ЗУП, учёт рыбной продукции, БГУ. Удалённо, от 2 700 ₽ за час.',
    excerpt: 'Порядок проверки, если файл отчёта не принимают, и что настроить для воинского учёта и рыбных предприятий.',
    tags: ['настройка 1с петропавловск-камчатский', 'программист 1с камчатка', 'воинский учет 1с', 'выгрузка отчетов 1с', '1с бгу'],
    relatedSlugs: ['nastroyka-1s-otchetnosti-sdacha-otchetov-iz-programmy-2027', 'nastroyka-1s-bgu-dlya-byudzhetnyh-uchrezhdeniy-2027', ...R('na-sahaline', 'v-magadane')] }),
  ONE_C('nastroyka-1s-v-magadane-2027', 'в Магадане', {
    title: 'Настройка 1С в Магадане: зарплата с северными выплатами и вахта',
    metaTitle: 'Настройка 1С в Магадане: ЗУП и северные',
    metaDescription: 'Настройка 1С в Магадане: районный коэффициент, северная надбавка, дополнительный отпуск, вахта и снабжение. Удалённо, от 2 700 ₽ за час.',
    excerpt: 'Что проверить в ЗУП для районов Крайнего Севера и как настроить учёт участков и завоза.',
    tags: ['настройка 1с магадан', 'программист 1с магадан', 'северная надбавка 1с', 'районный коэффициент зуп', 'вахта 1с'],
    relatedSlugs: ['nastroyka-1s-zup-pered-pervym-raschetom-zarplaty-2027', ...R('v-petropavlovske-kamchatskom', 'na-sahaline', 'v-irkutske')] }),
  E({ slug: 'sozdanie-saytov-v-habarovske-2027', heroIcon: 'ph-fill ph-globe',
    title: 'Создание сайтов в Хабаровске: что заказать и сколько стоит',
    metaTitle: 'Создание сайтов в Хабаровске: цены',
    metaDescription: 'Создание сайта в Хабаровске и крае удалённо: лендинг от 40 000 ₽, корпоративный сайт от 100 000 ₽, перенос с конструктора от 30 000 ₽.',
    excerpt: 'Какой сайт под какую задачу, что важно для поиска по Хабаровску и что подготовить до начала.',
    tags: ['создание сайтов хабаровск', 'разработка сайтов хабаровск', 'сайт комсомольск-на-амуре', 'лендинг хабаровск'],
    ctaInternal: { url: `${S}/regiony/habarovskiy-kray/`, label: 'Разработка в Хабаровском крае' },
    servicesOffer: { title: 'Что я делаю для сайта', services: [
      { icon: 'ph-fill ph-browser', label: 'Лендинг и корпоративный сайт' },
      { icon: 'ph-fill ph-calculator', label: 'Калькуляторы и каталоги' },
      { icon: 'ph-fill ph-arrows-clockwise', label: 'Перенос с конструктора' },
      { icon: 'ph-fill ph-bell', label: 'Заявки в мессенджер и CRM' },
    ] },
    relatedSlugs: ['avtomatizaciya-biznesa-blagoveshchensk-habarovsk-udalenno-2027', 'nastroyka-1s-v-habarovske-2027', 'nastroyka-1s-v-blagoveshchenske-2027', 'nastroyka-1s-v-irkutske-2027'] }),
];
