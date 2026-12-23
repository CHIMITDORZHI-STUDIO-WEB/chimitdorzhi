// Статьи про сайт и заявки: онлайн-чат с ответами в мессенджер, редактура текстов под заявки, коллтрекинг (партия 11.12.2026).
// Бюджеты складываются из позиций tools/prices-data.js, тарифы сервисов третьих сторон проверены 11.12.2026 и считаются отдельно.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-11';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-chat-circle-dots', label: 'Чат на сайт и ответы из Telegram и MAX' },
  { icon: 'ph-fill ph-phone-call', label: 'Коллтрекинг и сквозная аналитика' },
  { icon: 'ph-fill ph-code', label: 'Сайты, тексты и формы под заявки' },
  { icon: 'ph-fill ph-shield-check', label: 'Защита данных и 152-ФЗ' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 9, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'onlayn-chat-na-sayt-jivo-ili-svoy-vidzhet-otvety-v-messendzher-2026', heroIcon: 'ph-fill ph-chat-circle-dots', category: 'development', readingMinutes: 9,
    ctaInternal: P('omnikanalnyy-chat-centr', 'Оставить заявку на чат для сайта'),
    title: 'Онлайн-консультант для сайта: Jivo (Живо) или свой виджет, что выбрать',
    metaTitle: 'Онлайн-консультант для сайта: Jivo (Живо) или свой виджет',
    metaDescription: 'Какой онлайн-консультант поставить на сайт: Jivo (Живо), Bitrix24 (Битрикс24) или свой виджет с ответами из Telegram (Телеграм). Кто отвечает ночью, ИИ, цены.',
    excerpt: 'Чат на сайте приносит заявки, только если на него быстро отвечают. Сравниваю готовые сервисы и свой виджет с ответами прямо из Telegram или MAX, разбираю, кто закрывает ночь, где хранить переписку по 152-ФЗ и сколько это стоит.',
    tags: ['онлайн-чат', 'виджет на сайт', 'Jivo', 'Telegram', 'MAX', '152-ФЗ'],
    relatedSlugs: ['svoy-vidzhet-onlayn-chata-2027', 'ii-pervaya-liniya-podderzhki-2026', 'edinoe-okno-zayavok-omnikanalnost-2027', 'avtootvet-vne-rabochego-vremeni-zayavki-nochyu-2026'] }),

  E({ slug: 'redaktura-tekstov-sayta-pod-zayavki-chto-perepisat-2026', heroIcon: 'ph-fill ph-note-pencil', category: 'sales', readingMinutes: 9,
    ctaInternal: P('audit-i-uskorenie-sayta', 'Оставить заявку на разбор сайта'),
    title: 'Редактура текстов сайта под заявки: что переписать в первую очередь',
    metaTitle: 'Редактура текстов сайта под заявки: что переписать',
    metaDescription: 'Что переписать на сайте, чтобы росли заявки: первый экран, услуги и цены «от», кнопки и формы, контакты, отзывы и кейсы. Порядок работ, примеры и бюджет.',
    excerpt: 'Заявок мало, и владелец думает о редизайне, хотя часто дело в тексте. Показываю порядок редактуры от первого экрана до кейсов, примеры правок без канцелярита, проверку по целям Метрики и что редактор делает удалённо.',
    tags: ['тексты для сайта', 'редактура', 'конверсия', 'заявки с сайта', 'Яндекс Метрика'],
    relatedSlugs: ['pochemu-sayt-ne-prinosit-zayavok-audit-2027', 'ne-prihodyat-zayavki-s-sayta-2026', 'neyroset-dlya-teksta-2026', 'kviz-voronka-zayavki-2026'] }),

  E({ slug: 'kolltreking-kakaya-reklama-prinosit-zvonki-2026', heroIcon: 'ph-fill ph-phone-call', category: 'sales', readingMinutes: 9,
    ctaInternal: P('skvoznaya-analitika-koltreking', 'Оставить заявку на коллтрекинг'),
    title: 'Коллтрекинг: какая реклама приносит звонки, а какая тратит бюджет',
    metaTitle: 'Коллтрекинг: какая реклама приносит звонки',
    metaDescription: 'Коллтрекинг для малого бизнеса: статический и динамический, подменные номера, сколько их нужно, бесплатный коллтрекинг в Директе, связь с Метрикой и CRM.',
    excerpt: 'Звонков сотня, а откуда они, никто не знает. Разбираю статический и динамический коллтрекинг, сколько нужно номеров, что умеет бесплатный коллтрекинг в Директе, как связать звонки с Метрикой и CRM и сколько стоят номера у поставщика.',
    tags: ['коллтрекинг', 'подменные номера', 'Яндекс Директ', 'Яндекс Метрика', 'сквозная аналитика'],
    relatedSlugs: ['skvoznaya-analitika-malyy-biznes-2026', 'svodka-po-reklame-dashboard-2026', 'yandex-direkt-s-nulya-2026', 'bitrix24-telefoniya-ii-razbor-zvonkov-kartochka-sdelki-2026'] }),

];
