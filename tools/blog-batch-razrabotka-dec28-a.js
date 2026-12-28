// Статьи о разработке приложений и сервисов: Android, приложение для бизнеса, дизайн, программа для ПК, сопровождение (партия 4, 28.12.2026, пакет A).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-28';
const S = 'https://chimitdorzhi.tech';
const P = (path, label) => ({ url: `${S}${path}`, label });

const SVC = { title: 'Что я делаю для приложений и программ', services: [
  { icon: 'ph-fill ph-device-mobile', label: 'Мобильные приложения и PWA' },
  { icon: 'ph-fill ph-app-window', label: 'Веб-программы и программы для ПК' },
  { icon: 'ph-fill ph-chat-circle', label: 'Боты и мини-приложения в MAX и Telegram' },
  { icon: 'ph-fill ph-wrench', label: 'Поддержка и доработка после запуска' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development',
      ctaInternal: P('/services/mobile-apps/', 'Разработка мобильных приложений'),
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'razrabotka-prilozheniya-na-android-2027', heroIcon: 'ph-fill ph-android-logo',
    title: 'Разработка приложения на Android на заказ: что входит, RuStore, APK и цена',
    metaTitle: 'Разработка приложения на Android на заказ: цена и состав',
    metaDescription: 'Разработка приложения на Android на заказ: что войдет в первую версию, RuStore или файл APK, когда хватит PWA. Приложение от 300 000 ₽, PWA от 150 000 ₽.',
    excerpt: 'Что получает заказчик, чем отличаются RuStore и установка файлом, что меняет проверка разработчиков Google и как принять работу.',
    tags: ['приложение на Android', 'разработка приложений', 'RuStore', 'APK', 'PWA'],
    relatedSlugs: ['kak-vylozhit-prilozhenie-v-rustore-2026', 'web-to-app-upakovka-saytov-i-pwa-v-android-apk-na-telefone-webview-twa-rustore-2026', 'mobilnoe-prilozhenie-dlya-1s-chto-mozhno-i-skolko-stoit-2027', 'soprovozhdenie-prilozheniya-2027'] }),

  E({ slug: 'razrabotka-prilozheniya-dlya-biznesa-2027', heroIcon: 'ph-fill ph-briefcase',
    title: 'Разработка приложения для бизнеса: какие задачи оно решает и когда хватит бота',
    metaTitle: 'Разработка приложения для бизнеса: задачи, выбор и цена',
    metaDescription: 'Разработка приложения для бизнеса: какие задачи оно решает, когда хватит бота или сайта и что войдет в первую версию. Бот от 30 000 ₽, приложение от 300 000 ₽.',
    excerpt: 'Задачи, под которые нужно приложение, случаи, когда оно лишнее, первая версия, роли, законы и цены по прайсу.',
    tags: ['приложение для бизнеса', 'разработка приложений', 'бот для бизнеса', 'PWA', 'автоматизация'],
    ctaInternal: P('/predlozheniya/programma-ucheta-na-zakaz/', 'Программа учета под ваш процесс'),
    relatedSlugs: ['bot-vmesto-mobilnogo-prilozheniya-2026', 'bot-sayt-ili-prilozhenie-chto-vybrat-2026', 'razrabotka-mobilnogo-prilozheniya-etapy-i-chto-podgotovit-2027', 'razrabotka-dizayna-prilozheniya-2027'] }),

  E({ slug: 'razrabotka-dizayna-prilozheniya-2027', heroIcon: 'ph-fill ph-paint-brush',
    title: 'Разработка дизайна приложения: что получает заказчик и как принять макеты',
    metaTitle: 'Разработка дизайна приложения: что входит и сколько стоит',
    metaDescription: 'Разработка дизайна приложения: путь пользователя, экраны, кликабельный прототип и макеты. Что подготовить и как принять работу. Дизайн от 50 000 ₽.',
    excerpt: 'Что должно быть на руках после дизайна, сколько экранов рисовать, как проверить макеты на телефоне и сколько это стоит.',
    tags: ['дизайн приложения', 'прототип приложения', 'UX', 'макеты', 'UI'],
    ctaInternal: P('/services/design-branding/', 'Дизайн интерфейсов'),
    relatedSlugs: ['prilozhenie-delovogo-soobshchestva-makety-predlozhenie-keys-2026', 'intervyu-s-klientami-do-razrabotki-10-voprosov-2026', 'kto-prinimaet-resheniya-so-storony-zakazchika-roli-pravki-2026', 'razrabotka-prilozheniya-dlya-biznesa-2027'] }),

  E({ slug: 'soprovozhdenie-prilozheniya-2027', heroIcon: 'ph-fill ph-wrench',
    title: 'Разработка и поддержка приложений: что входит в сопровождение по месяцам',
    metaTitle: 'Разработка и поддержка приложений: что входит и как считать',
    metaDescription: 'Разработка и поддержка приложений по месяцам: новые версии Android и iOS, ошибки, сервер, копии и доступы. Поддержка от 20 000 ₽ в месяц, часы от 3 000 ₽.',
    excerpt: 'Что делается каждый месяц и раз в год, какие требования магазинов заставляют обновляться, как считать расходы и как передать приложение.',
    tags: ['поддержка приложения', 'сопровождение', 'обновление приложения', 'RuStore', 'Google Play'],
    relatedSlugs: ['dorabotka-prilozheniya-esli-razrabotchik-propal-2027', 'skolko-stoit-soderzhat-sayt-i-bota-2026', 'rezervnye-kopii-vazhnee-chem-kazhetsya-2026', 'razrabotka-prilozheniya-na-android-2027'] }),

];
