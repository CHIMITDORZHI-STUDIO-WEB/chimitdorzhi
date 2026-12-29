// 30.12.2026, партия 53, часть A: аналоги YCLIENTS, GetCourse и iiko под заказ.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'industries', toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'analog-yclients-svoya-onlayn-zapis-2027', heroIcon: 'ph-fill ph-calendar-check',
    title: 'Аналог YCLIENTS: когда своя онлайн-запись оправдана и как переехать',
    metaTitle: 'Аналог YCLIENTS: своя онлайн-запись вместо подписки',
    metaDescription: 'Аналог YCLIENTS: когда своя онлайн-запись оправдана, что вы теряете и как перенести клиентов и будущие записи. Своя запись от 150 000 ₽, бот от 30 000 ₽.',
    excerpt: 'Что придется заменить, когда лучше остаться на сервисе, как выгрузить клиентов и записи и сколько стоит своя онлайн-запись.',
    tags: ['аналог yclients', 'онлайн-запись', 'салоны', 'перенос базы', '152-ФЗ'],
    ctaInternal: P('zapis-salon-krasoty', 'Онлайн-запись без подписки'),
    servicesOffer: { title: 'Что я делаю для записи клиентов', services: [
      { icon: 'ph-fill ph-calendar-check', label: 'Своя запись: сайт, бот в Telegram и панель администратора' },
      { icon: 'ph-fill ph-chat-circle', label: 'Боты с напоминаниями в MAX и Telegram' },
      { icon: 'ph-fill ph-arrows-left-right', label: 'Перенос клиентов и будущих записей' },
      { icon: 'ph-fill ph-credit-card', label: 'Предоплата, касса и связка с 1С' },
    ]},
    relatedSlugs: ['onlayn-zapis-na-sayte-vidzhet-yclients-ili-svoya-forma-2026', 'yclients-dikidi-ili-svoy-bot-2026', 'yclients-bot-max-napominaniya-2026', 'prostaya-onlayn-zapis-spa-vrach-stolik-keys-2026'] }),

  E({ slug: 'analog-getcourse-na-svoem-servere-2027', heroIcon: 'ph-fill ph-graduation-cap',
    title: 'Аналог GetCourse на своем сервере: что заменить и как перенести учеников',
    metaTitle: 'Аналог геткурс на своем сервере: замена и перенос',
    metaDescription: 'Аналог геткурс на своем сервере: уроки, доступ по оплате, домашние задания, вебинары и перенос учеников. Открытая система от 80 000 ₽, своя от 200 000 ₽.',
    excerpt: 'Чем заменить функции GetCourse, что дает Moodle и чего в нем нет, как выгрузить учеников и заказы и сколько стоит переезд.',
    tags: ['аналог геткурс', 'GetCourse', 'Moodle', 'онлайн-школа', 'перенос учеников'],
    ctaInternal: P('obrazovatelnaya-platforma-lms', 'Образовательная платформа'),
    servicesOffer: { title: 'Что я делаю для онлайн-школ', services: [
      { icon: 'ph-fill ph-graduation-cap', label: 'Кабинет обучения на открытой платформе или свой' },
      { icon: 'ph-fill ph-credit-card', label: 'Доступ по оплате, чеки и возвраты' },
      { icon: 'ph-fill ph-arrows-left-right', label: 'Перенос учеников и заказов' },
      { icon: 'ph-fill ph-chat-circle', label: 'Уведомления и напоминания в Telegram и MAX' },
    ]},
    relatedSlugs: ['svoya-platforma-obucheniya-vmesto-getcourse-kogda-nuzhna-2026', 'moodle-onlayn-obuchenie-2026', 'platforma-onlayn-shkoly-2026', 'peertube-svoya-videoplatforma-2026'] }),

  E({ slug: 'analog-iiko-kogda-nuzhna-svoya-sistema-dlya-kafe-2027', heroIcon: 'ph-fill ph-fork-knife',
    title: 'Аналог iiko: когда кафе нужна своя система и что оставить готовым',
    metaTitle: 'Аналог iiko для кафе: когда нужна своя система',
    metaDescription: 'Аналог iiko: что своя программа для кафе делает сама (заказы, кухня, склад, отчеты), а кассу, ЕГАИС и маркировку берут готовыми. Участок от 60 000 ₽.',
    excerpt: 'Какие участки кафе можно переписать под себя, что лучше не трогать, что внести в первую версию и сколько это стоит.',
    tags: ['аналог iiko', 'программа для кафе', 'общепит', 'кухонный экран', 'склад кафе'],
    ctaInternal: P('programma-ucheta-na-zakaz', 'Программа учета на заказ'),
    servicesOffer: { title: 'Что я делаю для кафе', services: [
      { icon: 'ph-fill ph-fork-knife', label: 'Заказы, кухонный экран и заявки в цех' },
      { icon: 'ph-fill ph-package', label: 'Заготовки, списания и остатки' },
      { icon: 'ph-fill ph-arrows-left-right', label: 'Связка с кассовой системой и 1С' },
      { icon: 'ph-fill ph-chart-bar', label: 'Сводка для владельца' },
    ]},
    relatedSlugs: ['nastroyka-iiko-dlya-kafe-i-restorana-2027', 'iiko-ili-r-keeper-chto-vybrat-2026', 'iiko-r-keeper-otchety-vladelcu-2026', 'programma-dlya-kafe-malenkoy-tochki-2027'] }),

];
