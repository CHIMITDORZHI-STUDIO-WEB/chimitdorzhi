// Статьи под запросы «разработка»: мобильное приложение, чат-боты, интернет-магазин, корпоративный сайт, CRM-система (партия 25.12.2026, пакет D).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-25';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const CENA = (anchor, label) => ({ url: `${S}/ceny/#${anchor}`, label });

const SVC = { title: 'Что я разрабатываю для бизнеса', services: [
  { icon: 'ph-fill ph-device-mobile', label: 'Мобильные приложения и PWA' },
  { icon: 'ph-fill ph-chat-circle-dots', label: 'Чат-боты для MAX и Telegram' },
  { icon: 'ph-fill ph-globe', label: 'Корпоративные сайты и интернет-магазины' },
  { icon: 'ph-fill ph-kanban', label: 'CRM под процесс и связка с 1С' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'razrabotka-mobilnogo-prilozheniya-etapy-i-chto-podgotovit-2027', heroIcon: 'ph-fill ph-device-mobile',
    ctaInternal: CENA('mobilnoe-prilozhenie-ios-i-android', 'Мобильное приложение: цены и заявка'),
    title: 'Разработка мобильного приложения: этапы и что подготовить заказчику',
    metaTitle: 'Разработка мобильного приложения: этапы и цена',
    metaDescription: 'Разработка мобильного приложения по этапам: что подготовить заказчику, публикация в RuStore, Google Play и App Store, поддержка и цены.',
    excerpt: 'Нужно ли приложение, какие этапы проходит разработка, что готовит заказчик, как идёт публикация в магазинах и что делать после запуска.',
    tags: ['мобильное приложение', 'разработка приложений', 'RuStore', 'PWA', 'поддержка приложения'],
    relatedSlugs: ['skolko-stoit-mobilnoe-prilozhenie-2026', 'kak-vylozhit-prilozhenie-v-rustore-2026', 'bot-sayt-ili-prilozhenie-chto-vybrat-2026', 'nastrojka-linux-servera-pod-sajt-ili-programmu-na-zakaz-2026'] }),

  E({ slug: 'razrabotka-chat-botov-dlya-biznesa-max-i-telegram-2027', heroIcon: 'ph-fill ph-chat-circle-dots',
    ctaInternal: P('bot-dlya-biznesa', 'Обсудить чат-бота для бизнеса'),
    title: 'Разработка чат-ботов для бизнеса: MAX, Telegram и порядок работы',
    metaTitle: 'Разработка чат-ботов для бизнеса: MAX и Telegram',
    metaDescription: 'Разработка чат-ботов для бизнеса: что делает бот, требования MAX и Telegram, порядок работы, персональные данные и цены от 30 000 ₽.',
    excerpt: 'Что поручить боту, чем отличаются MAX и Telegram, какими шагами идёт разработка, что подготовить и как обращаться с данными клиентов.',
    tags: ['чат-боты', 'разработка ботов', 'бот в MAX', 'Telegram-бот', '152-ФЗ'],
    relatedSlugs: ['kak-sozdat-bota-v-max-poshagovo-2026', 'skolko-stoit-chat-bot-2026', '152-fz-dlya-chat-botov-i-messendzherov-2026', 'nastrojka-amocrm-na-zakaz-voronki-integracii-i-perenos-2026'] }),

  E({ slug: 'razrabotka-internet-magazina-pod-klyuch-poryadok-raboty-2027', heroIcon: 'ph-fill ph-shopping-cart',
    ctaInternal: CENA('internet-magazin', 'Интернет-магазин: цены и заявка'),
    title: 'Разработка интернет-магазина под ключ: порядок работы, оплата и доставка',
    metaTitle: 'Разработка интернет-магазина: порядок и цена',
    metaDescription: 'Разработка интернет-магазина по шагам: что подготовить, оплата и чеки по 54-ФЗ, доставка, правила продажи и цена от 200 000 ₽.',
    excerpt: 'Этапы от ассортимента до запуска, что готовит продавец, как устроить оплату, чеки и доставку, какие документы нужны на сайте.',
    tags: ['интернет-магазин', 'разработка магазина', 'онлайн-оплата', '54-ФЗ', 'доставка'],
    relatedSlugs: ['skolko-stoit-internet-magazin-2026', 'novye-pravila-prodazhi-tovarov-2026-internet-magazin', 'kak-prinimat-oplatu-na-sayte-ekvayring-2026', 'nastrojka-mojsklad-na-zakaz-sklad-kassa-i-marketplejsy-2026'] }),

  E({ slug: 'razrabotka-korporativnogo-sayta-chto-v-nem-dolzhno-byt-2027', heroIcon: 'ph-fill ph-buildings',
    ctaInternal: CENA('korporativnyy-sayt', 'Корпоративный сайт: цены и заявка'),
    title: 'Разработка корпоративного сайта: что в нём должно быть',
    metaTitle: 'Разработка корпоративного сайта: структура и цена',
    metaDescription: 'Разработка корпоративного сайта: структура, обязательные сведения и документы, порядок работы, что подготовить и цена от 100 000 ₽.',
    excerpt: 'Какие разделы нужны сайту компании, что требует закон, в каком порядке его делать и что оформить на себя после сдачи.',
    tags: ['корпоративный сайт', 'разработка сайта', 'структура сайта', 'обязательные страницы', 'сайт компании'],
    relatedSlugs: ['obyazatelnye-stranicy-na-sayte-kompanii-chek-list-2026', 'skolko-stoit-sayt-2026', 'kto-vladeet-saytom-dannymi-akkauntami-2026', 'nastrojka-yandeks-metriki-na-zakaz-celi-zayavki-i-otchety-2026'] }),

  E({ slug: 'razrabotka-crm-sistemy-na-zakaz-kogda-gotovoy-malo-2027', heroIcon: 'ph-fill ph-kanban', category: 'sales',
    ctaInternal: CENA('crm-pod-process', 'CRM под процесс: цены и заявка'),
    title: 'Разработка CRM-системы на заказ: когда готовой уже мало',
    metaTitle: 'Разработка CRM-системы на заказ: этапы и цена',
    metaDescription: 'Разработка CRM-системы на заказ: когда готовой мало, что описать, этапы, права на код и данные и цена CRM под процесс от 300 000 ₽.',
    excerpt: 'Как понять, что настройки готовой CRM уже мало, что описать до старта, какими этапами делать свою и как закрепить за собой код и данные.',
    tags: ['CRM-система', 'разработка CRM', 'CRM на заказ', 'автоматизация', 'права на код'],
    relatedSlugs: ['programma-dlya-ucheta-klientov-tablica-crm-ili-svoya-2027', 'svoya-sistema-vmesto-bitrix24-i-podpisok-raschet-5-let-2027', 'nastrojka-amocrm-na-zakaz-voronki-integracii-i-perenos-2026', 'nastrojka-1s-dokumentooborota-marshruty-soglasovaniya-na-zakaz-2026'] }),

];
