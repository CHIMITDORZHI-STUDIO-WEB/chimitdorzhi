// Партия b: разработка приложений (iOS, ИИ, чат, API, сервер), 28.12.2026.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-28';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const SV = (slug, label) => ({ url: `${S}/services/${slug}/`, label });

const SVC = { title: 'Что я делаю для приложений', services: [
  { icon: 'ph-fill ph-device-mobile', label: 'Приложения и PWA под задачу' },
  { icon: 'ph-fill ph-plugs-connected', label: 'API и связка с 1С, CRM и сайтом' },
  { icon: 'ph-fill ph-robot', label: 'ИИ-функции по вашим материалам' },
  { icon: 'ph-fill ph-hard-drives', label: 'Сервер, копии и доступы на вашей стороне' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));
const E = (o) => { const html = C(o.slug); return Object.assign(
  { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Программа учёта под ваш процесс'), servicesOffer: SVC, toc: tocFrom(html) },
  o, { contentHtml: html }); };

module.exports = [
  E({
    slug: 'prilozhenie-dlya-iphone-v-rossii-2027',
    heroIcon: 'ph-fill ph-device-mobile',
    title: 'Разработка приложения для iOS: что выбрать российскому бизнесу',
    metaTitle: 'Разработка приложения для iOS в России в 2027 году',
    metaDescription: 'Разработка приложения для iOS в России: App Store и аккаунт разработчика, оплата внутри приложения, веб-приложение на экране «Домой» и цены от 150 000 ₽.',
    excerpt: 'Что сейчас с App Store для российского бизнеса: аккаунт разработчика, оплата, удаления приложений и когда хватает веб-приложения на экране «Домой».',
    tags: ['приложение для iPhone', 'iOS', 'App Store', 'PWA', 'разработка приложений'],
    ctaInternal: P('mobilnoe-prilozhenie-pwa', 'Приложение или PWA под нишу'),
    relatedSlugs: ['razrabotka-mobilnogo-prilozheniya-etapy-i-chto-podgotovit-2027', 'push-uvedomleniya-sayta-kak-rabotayut-ogranicheniya-2026', 'bot-vmesto-mobilnogo-prilozheniya-2026', 'kak-vylozhit-prilozhenie-v-rustore-2026'],
  }),
  E({
    slug: 'razrabotka-prilozheniya-s-ii-2027',
    heroIcon: 'ph-fill ph-robot',
    title: 'Разработка приложений с ИИ: что реально сделать и из чего цена',
    metaTitle: 'Разработка приложений с ИИ: возможности и цена',
    metaDescription: 'Разработка приложений с ИИ: ответы по вашим документам, распознавание фото, расход на запросы, российские и зарубежные модели, 152-ФЗ и цены от 50 000 ₽.',
    excerpt: 'Что умеет приложение с ИИ, откуда берётся плата за запросы к модели, какие модели доступны и что проверить по персональным данным.',
    tags: ['приложение с ИИ', 'нейросеть', 'RAG', '152-ФЗ', 'разработка приложений'],
    ctaInternal: P('ai-konsultant', 'ИИ-консультант для сайта и мессенджеров'),
    relatedSlugs: ['chat-v-prilozhenii-2027', 'kakuyu-model-ii-vybrat-dlya-bota-ne-pereplachivat-2026', 'obezlichivanie-dannyh-pered-otpravkoy-v-neyroset-2026', 'rag-prostymi-slovami-2027'],
  }),
  E({
    slug: 'chat-v-prilozhenii-2027',
    heroIcon: 'ph-fill ph-chats-circle',
    title: 'Разработка приложения чата: переписка клиентов и сотрудников',
    metaTitle: 'Разработка приложения чата для бизнеса и сайта',
    metaDescription: 'Разработка приложения чата: переписка по заказу, уведомления, модерация, хранение и закон 149-ФЗ, готовые решения или свой чат. Цены от 50 000 ₽.',
    excerpt: 'Что нужно чату внутри своего приложения или сайта: роли, уведомления, жалобы, хранение переписки, закон и выбор между готовым и своим.',
    tags: ['чат в приложении', 'разработка чата', 'уведомления', '149-ФЗ', 'чат на сайт'],
    ctaInternal: P('omnikanalnyy-chat-centr', 'Единый чат-центр для бизнеса'),
    relatedSlugs: ['onlayn-chat-na-sayt-jivo-ili-svoy-vidzhet-otvety-v-messendzher-2026', 'white-label-korporativnyy-messendzher-2026', 'svoy-vidzhet-onlayn-chata-2027', 'push-uvedomleniya-sayta-kak-rabotayut-ogranicheniya-2026'],
  }),
  E({
    slug: 'server-dlya-prilozheniya-2027',
    heroIcon: 'ph-fill ph-hard-drives',
    title: 'Разработка сервера приложения: что получает заказчик',
    metaTitle: 'Разработка сервера приложений: что входит',
    metaDescription: 'Разработка сервера приложений для заказчика: где хранить данные, на чьём аккаунте сервер, резервные копии, рост и уход разработчика. От 40 000 ₽.',
    excerpt: 'Что входит в серверную часть приложения, где хранить данные россиян, на кого оформить сервер и как не зависеть от одного разработчика.',
    tags: ['сервер для приложения', 'бэкенд', 'хостинг', 'резервные копии', '152-ФЗ'],
    ctaInternal: SV('it-infrastructure', 'Сервер, копии и доступы'),
    relatedSlugs: ['razrabotka-api-dlya-svoey-sistemy-chto-vhodit-2027', 'supabase-backend-dlya-prilozheniy-2026', 'proverka-vosstanovleniya-iz-kopii-2026', 'lokalizaciya-baz-dannyh-rf-152-fz-2026'],
  }),
];
