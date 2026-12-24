// Статьи под запросы «программа для ...»: договоры, клиенты, заказы, КП, детский центр (партия 24.12.2026, пакет A).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-24';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-database', label: 'Программы учёта под ваш процесс' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка учёта с 1С, сайтом и мессенджерами' },
  { icon: 'ph-fill ph-robot', label: 'Боты для заявок, отметок и напоминаний' },
  { icon: 'ph-fill ph-gear', label: 'Настройка готовых учётных систем' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 8, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'programma-dlya-ucheta-dogovorov-sroki-oplaty-prodleniya-2027', heroIcon: 'ph-fill ph-file-text',
    ctaInternal: P('upravlenie-dogovorami-clm', 'Разобрать учёт договоров'),
    title: 'Программа для учёта договоров: сроки, оплаты, продления',
    metaTitle: 'Программа для учёта договоров: сроки и оплаты',
    metaDescription: 'Программа для учета договоров: сроки, оплаты и продления. Что должна уметь, какие готовые есть (1С, Saby, Битрикс24), когда нужна своя и сколько стоит.',
    excerpt: 'Как выбрать программу для учёта договоров: проверка на демо, даты из кодексов, готовые решения, случаи для своей разработки, цены и перенос старых договоров.',
    tags: ['учёт договоров', 'реестр договоров', 'продление договора', '1С:Документооборот', 'напоминания'],
    relatedSlugs: ['uchet-dogovorov-sroki-prodleniya-2026', 'generator-dogovorov-i-kp-2026', 'ii-analiz-dogovorov-schetov-2026', 'sistema-upravleniya-obshchezhitiem-keys-2026'] }),

  E({ slug: 'programma-dlya-ucheta-klientov-tablica-crm-ili-svoya-2027', heroIcon: 'ph-fill ph-address-book', category: 'sales',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Разобрать учёт клиентов'),
    title: 'Программа для учёта клиентов: таблица, CRM или своя',
    metaTitle: 'Программа для учёта клиентов: таблица, CRM, своя',
    metaDescription: 'Программа для учета клиентов: когда хватит таблицы, какие готовые CRM есть, когда нужна своя, что требует 152-ФЗ и сколько стоит перенос базы.',
    excerpt: 'Карточка клиента, сравнение таблицы, готовой CRM и своей программы, требования к персональным данным, ориентиры по цене и порядок переноса базы.',
    tags: ['учёт клиентов', 'клиентская база', 'CRM', 'Битрикс24', '152-ФЗ'],
    relatedSlugs: ['crm-tablica-klientov-iz-excel-2026', 'crm-dlya-malogo-biznesa-2026', 'klientskaya-baza-u-kompanii-2026', 'chistka-bazy-klientov-dubli-telefony-2026'] }),

  E({ slug: 'programma-dlya-ucheta-zakazov-kak-vybrat-2027', heroIcon: 'ph-fill ph-package',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Разобрать учёт заказов'),
    title: 'Программа для учёта заказов: статусы, сроки и деньги',
    metaTitle: 'Программа для учёта заказов: как выбрать',
    metaDescription: 'Программа для учета заказов: статусы и сроки, когда хватит таблицы, что умеют МойСклад, 1С:УНФ, RetailCRM, когда нужна своя и сколько она стоит.',
    excerpt: 'Путь заказа по типам бизнеса, признаки, что таблица не справляется, готовые программы, случаи для своей разработки, цены и перенос открытых заказов.',
    tags: ['учёт заказов', 'статусы заказа', 'МойСклад', '1С:УНФ', 'заказы'],
    relatedSlugs: ['programma-ucheta-na-zakaz-2026', 'sovmestnye-zakupki-pwa-pvz-keys-2026', 'programma-rascheta-zakaza-i-kp-2026', 'zakazy-s-marketpleysov-v-uchet-2026'] }),

  E({ slug: 'programma-dlya-kommercheskih-predlozheniy-kp-za-minuty-2027', heroIcon: 'ph-fill ph-file-pdf', category: 'sales',
    ctaInternal: P('ai-generator-kp', 'Разобрать сборку КП'),
    title: 'Программа для коммерческих предложений: КП за несколько минут',
    metaTitle: 'Программа для коммерческих предложений за минуты',
    metaDescription: 'Программа для коммерческих предложений: что должна подставлять, шаблоны в Битрикс24 и 1С:УНФ, когда нужен свой генератор КП, оферта и цены.',
    excerpt: 'Из чего собирается КП, когда оно становится офертой, какие варианты программ есть, когда делать свой генератор и ориентиры по цене.',
    tags: ['коммерческое предложение', 'генератор КП', 'шаблон КП', 'Битрикс24', '1С:УНФ'],
    relatedSlugs: ['generator-kp-za-5-minut-2026', 'programma-rascheta-zakaza-i-kp-2026', 'generator-dogovorov-i-kp-2026', 'otpravili-kp-klient-propal-2026'] }),

  E({ slug: 'programma-dlya-detskogo-centra-zapis-abonementy-poseshcheniya-2027', heroIcon: 'ph-fill ph-graduation-cap', category: 'industries',
    ctaInternal: P('it-detskiy-centr', 'Обсудить детский центр'),
    title: 'Программа для детского центра: запись, абонементы, посещения',
    metaTitle: 'Программа для детского центра: запись и абонементы',
    metaDescription: 'Программа для детского центра: запись, абонементы и посещения. Сравнение Мой Класс, АльфаCRM, Параплан и 1С, данные детей и цены на свою доработку.',
    excerpt: 'Что проверить в программе для детского центра, какие готовые есть на декабрь 2026, когда нужна своя надстройка, как хранить данные детей и сколько это стоит.',
    tags: ['детский центр', 'абонементы', 'посещаемость', 'онлайн-запись', 'Мой Класс'],
    relatedSlugs: ['it-dlya-detskogo-centra-2026', 'art-studiya-bot-vitrina-rozygrysh-keys-2026', 'abonementy-i-pakety-uslug-2026', 'detskiy-razvivayushchiy-centr-s-nulya-pomeshchenie-zapis-abonementy-2026'] }),

];
