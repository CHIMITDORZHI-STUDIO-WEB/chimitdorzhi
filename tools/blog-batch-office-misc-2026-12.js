// Статьи про офис и территорию: въезд по номерам для склада, автосервиса и бизнес-центра; учёт техники, лицензий и подписок офиса (декабрь 2026).
// Бюджеты складываются из позиций tools/prices-data.js, оборудование, лицензии и подписки третьих сторон считаются отдельно.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-11';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-camera', label: 'Распознавание номеров и видеоаналитика на своём сервере' },
  { icon: 'ph-fill ph-robot', label: 'Боты в Telegram и MAX: пропуска, напоминания, заявки' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка с CRM и 1С' },
  { icon: 'ph-fill ph-shield-check', label: 'Мониторинг серверов, доменов и сертификатов' },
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

  E({ slug: 'raspoznavanie-nomerov-na-vezde-sklad-avtoservis-biznes-centr-2026', heroIcon: 'ph-fill ph-car-profile', category: 'industries', readingMinutes: 10,
    ctaInternal: P('kompyuternoe-zrenie', 'Оставить заявку на въезд по номерам'),
    title: 'Распознавание номеров на въезде: склад, автосервис, бизнес-центр',
    metaTitle: 'Распознавание номеров на въезде: склад, СТО, бизнес-центр',
    metaDescription: 'Въезд по номерам для склада, автосервиса и бизнес-центра: камера или сервер, белый список, гостевой пропуск по ссылке, журнал, связь с CRM, 152-ФЗ и бюджет.',
    excerpt: 'Шлагбаум по списку номеров для бизнеса: где распознавать номер, кто ведёт списки на складе, в автосервисе и в бизнес-центре, как пускать гостей по ссылке, что хранить в журнале и как с этим быть по 152-ФЗ. С бюджетом по позициям.',
    tags: ['распознавание номеров', 'шлагбаум', 'пропускной режим', 'автосервис', '152-ФЗ'],
    relatedSlugs: ['alpr-raspoznavanie-avtonomerov-2026', 'elektronnyy-propusk-gostyu-2026', 'propuska-i-gosti-v-ofise-2026', 'poselok-svoy-vezd-vmesto-oblachnogo-shlagbauma-predlozhenie-keys-2026'] }),

  E({ slug: 'uchet-kompyuterov-licenziy-i-podpisok-ofisa-prodlenie-2026', heroIcon: 'ph-fill ph-clock-countdown', category: 'development', readingMinutes: 10,
    ctaInternal: P('programma-ucheta-na-zakaz', 'Оставить заявку на реестр и напоминания'),
    title: 'Учёт компьютеров, лицензий и подписок офиса: что продлить и кто платит',
    metaTitle: 'Учёт техники, лицензий и подписок офиса: сроки продления',
    metaDescription: 'Реестр техники, лицензий 1С и антивируса, подписок, доменов и SSL: что кончается по сроку, кто отвечает и платит, напоминания о продлении и внешняя проверка.',
    excerpt: 'Домены, SSL, 1С:ИТС, антивирус, облачные сервисы и хостинг кончаются в разные дни, а платят за них разные люди. Разбираю, какой реестр вести, на кого всё оформлять, как настроить напоминания и проверку снаружи, и два случая из своей практики.',
    tags: ['учёт оргтехники', 'лицензии', 'подписки', 'домены', 'SSL'],
    relatedSlugs: ['snipe-it-uchet-orgtehniki-2026', 'reestr-ecp-mchd-i-srokov-dlya-buhfirmy-bot-napominalka-2026', 'srok-zhizni-ssl-sertifikatov-sokrashchaetsya-200-dney-avtoprodlenie-2026', 'sayt-upal-monitoring-sayta-i-domena-2026'] }),

];
