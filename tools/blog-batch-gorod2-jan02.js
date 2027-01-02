// 02.01.2027: обновление 1С, перевозки, персональные данные, производство и ТСД для Улан-Удэ и Читы.
const C = (s) => require('./blog-content-' + s + '.js');
const S = 'https://chimitdorzhi.tech';
const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => ({ id: m[1], text: m[2] }));
const SERVICES = { title: 'Что еще сделаю удаленно', services: [{ icon: 'ph-fill ph-gear', label: 'Настройка и доработка 1С' }, { icon: 'ph-fill ph-robot', label: 'Боты в Telegram и MAX' }, { icon: 'ph-fill ph-plugs-connected', label: 'Обмен с сайтом и банком' }, { icon: 'ph-fill ph-chart-bar', label: 'Отчеты и программы учета' }] };
const E = (slug, category, heroIcon, title, metaTitle, metaDescription, excerpt, tags, relatedSlugs, offer) => {
  const html = C(slug);
  return { slug, category, heroIcon: 'ph-fill ' + heroIcon, title, metaTitle, metaDescription, excerpt, tags, relatedSlugs,
    published: true, datePublished: '2027-01-02', dateModified: '2027-01-02', readingMinutes: 5,
    ctaInternal: { url: S + offer, label: 'Обсудить задачу' }, servicesOffer: SERVICES, toc: tocFrom(html), contentHtml: html };
};
const P1C = '/predlozheniya/programma-ucheta-na-zakaz/';
const EDO = '/predlozheniya/edo-elektronnaya-podpis/';
const FZ = '/predlozheniya/152-fz-pod-klyuch/';
module.exports = [
  E('obnovlenie-1s-v-ulan-ude-2027', 'development', 'ph-arrows-clockwise', 'Обновление 1С в Улан-Удэ: доработанная база без сюрпризов', 'Обновление 1С в Улан-Удэ удаленно',
    'Обновление 1С в Улан-Удэ: копия базы, проверка на копии, перенос доработок и план отката. Удаленно, от 2 700 ₽ за час.',
    'Как обновить базу с доработками так, чтобы утром все открылось и печаталось.', ['1С', 'Улан-Удэ', 'обновление 1С', 'доработки', 'резервная копия'],
    ['nastroyka-1s-v-ulan-ude-2027', 'obnovlenie-1s-na-zakaz-platforma-konfiguraciya-i-dorabotannaya-baza-2026', 'programma-ucheta-tovara-v-ulan-ude-2027'], P1C),
  E('obnovlenie-1s-v-chite-2027', 'development', 'ph-clock-counter-clockwise', 'Обновление 1С в Чите: если база отстала на несколько лет', 'Обновление 1С в Чите после долгого перерыва',
    'Обновление 1С в Чите, когда базу давно не трогали: цепочка релизов, доработки, слабый интернет и сверка. Удаленно, от 2 700 ₽ за час.',
    'Как подступиться к базе, которую боятся обновлять, и не потерять данные.', ['1С', 'Чита', 'обновление 1С', 'релизы', 'перенос базы'],
    ['nastroyka-1s-v-chite-2027', 'obnovlenie-1s-na-zakaz-platforma-konfiguraciya-i-dorabotannaya-baza-2026', 'programma-ucheta-tovara-v-chite-2027'], P1C),
  E('elektronnaya-transportnaya-nakladnaya-v-ulan-ude-2027', 'development', 'ph-truck', 'Электронная транспортная накладная в Улан-Удэ: кому нужна и что успеть до марта', 'ЭТрН в Улан-Удэ: кому обязательна',
    'Электронная транспортная накладная в Улан-Удэ: кому обязательна, машины до 3,5 тонн, свой транспорт и связь с 1С. Настройка от 10 000 ₽.',
    'Кому электронная накладная обязательна, а кому нет, и что сделать до 1 марта 2027 года.', ['ЭТрН', 'Улан-Удэ', 'перевозки', 'ЭПД', '1С'],
    ['podklyuchenie-edo-v-ulan-ude-2027', 'elektronnaya-transportnaya-nakladnaya-etrn-2026', 'obnovlenie-1s-v-ulan-ude-2027'], EDO),
  E('elektronnye-putevye-listy-v-chite-2027', 'development', 'ph-steering-wheel', 'Электронные путевые листы в Чите: кому обязательны и как настроить', 'Электронные путевые листы в Чите',
    'Электронные путевые листы в Чите: кому обязательны, из чего состоят, медосмотр, один оператор и связь с 1С. Удаленно, от 2 700 ₽ за час.',
    'Обязанность касается не всех. Разберем, кому лист нужен в электронном виде и когда он выгоден.', ['путевые листы', 'Чита', 'ЭПЛ', 'транспорт', '1С'],
    ['podklyuchenie-edo-v-chite-2027', 'putevye-listy-elektronno-2026', 'obnovlenie-1s-v-chite-2027'], EDO),
  E('uvedomlenie-roskomnadzora-v-ulan-ude-2027', 'legal', 'ph-shield-check', 'Уведомление в Роскомнадзор в Улан-Удэ: кто подает и что указать', 'Уведомление в Роскомнадзор: бизнес Улан-Удэ',
    'Уведомление в Роскомнадзор о персональных данных для бизнеса Улан-Удэ: кто подает, что указать, штрафы и порядок. Проверка от 15 000 ₽.',
    'Что приготовить до подачи, чтобы уведомление совпадало с тем, что происходит на самом деле.', ['персональные данные', 'Улан-Удэ', '152-ФЗ', 'Роскомнадзор', 'штрафы'],
    ['audit-152-fz-2026', 'personalnye-dannye-na-sayte-v-chite-2027', 'nastroyka-1s-v-ulan-ude-2027'], FZ),
  E('personalnye-dannye-na-sayte-v-chite-2027', 'legal', 'ph-lock-key', 'Персональные данные на сайте: проверка для бизнеса Читы', 'Персональные данные на сайте: проверка в Чите',
    'Персональные данные на сайте для бизнеса Читы: формы, отдельное согласие, хранение в России, cookies и уведомление. Проверка от 15 000 ₽.',
    'Как за вечер понять, что не так с формой заявки на вашем сайте.', ['персональные данные', 'Чита', '152-ФЗ', 'сайт', 'согласие'],
    ['audit-152-fz-2026', 'uvedomlenie-roskomnadzora-v-ulan-ude-2027', 'nastroyka-1s-v-chite-2027'], FZ),
  E('programma-dlya-proizvodstva-v-ulan-ude-2027', 'development', 'ph-factory', 'Программа для производства в Улан-Удэ: сырье, нормы и себестоимость', 'Программа для производства в Улан-Удэ',
    'Программа для производства в Улан-Удэ: нормы расхода, остатки сырья, себестоимость и выработка. Готовое, 1С или своя программа.',
    'С чего начать учет в небольшом цехе и когда хватает готового решения.', ['производство', 'Улан-Удэ', 'себестоимость', '1С', 'учет сырья'],
    ['programma-ucheta-tovara-v-ulan-ude-2027', 'nastroyka-1s-v-ulan-ude-2027', 'programma-ucheta-proizvodstva-v-chite-2027'], P1C),
  E('programma-ucheta-proizvodstva-v-chite-2027', 'development', 'ph-wrench', 'Учет производства по заказам в Чите: этапы, наряды и сроки', 'Учет производства по заказам в Чите',
    'Учет производства в Чите для заказной работы: карточка заказа, этапы, наряды, материалы и сроки поставки. Своя программа или 1С.',
    'Как видеть, где застрял заказ, не обходя цех.', ['производство', 'Чита', 'наряды', 'заказы', '1С'],
    ['programma-ucheta-tovara-v-chite-2027', 'nastroyka-1s-v-chite-2027', 'programma-dlya-proizvodstva-v-ulan-ude-2027'], P1C),
  E('nastroyka-tsd-v-ulan-ude-2027', 'development', 'ph-barcode', 'Настройка ТСД в Улан-Удэ: терминал в магазине и на складе', 'Настройка ТСД в Улан-Удэ с 1С',
    'Настройка ТСД в Улан-Удэ: что проверить до покупки, связь с 1С, коды маркировки, приемка и инвентаризация. От 2 700 ₽ за час.',
    'Как сделать, чтобы купленный терминал видел базу и читал нужные коды.', ['ТСД', 'Улан-Удэ', '1С', 'маркировка', 'инвентаризация'],
    ['programma-ucheta-tovara-v-ulan-ude-2027', 'svoe-prilozhenie-tsd-ili-gotovoe-reshenie-2026', 'skladskoy-uchet-wms-tsd'], P1C),
  E('nastroyka-tsd-v-chite-2027', 'development', 'ph-scan', 'Настройка ТСД в Чите: склад, где пропадает связь', 'Настройка ТСД в Чите для склада',
    'Настройка ТСД в Чите: адреса на складе, работа без сети, холод, приемка фуры и отбор. Удаленно, от 2 700 ₽ за час.',
    'Что учесть в ангаре без ровной связи, чтобы терминалом действительно пользовались.', ['ТСД', 'Чита', 'склад', '1С', 'приемка'],
    ['programma-ucheta-tovara-v-chite-2027', 'inventarizaciya-po-palletam-s-tsd-2026', 'skladskoy-uchet-wms-tsd'], P1C),
];
