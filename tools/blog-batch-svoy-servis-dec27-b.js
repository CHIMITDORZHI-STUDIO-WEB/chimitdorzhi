// Статьи «свой сервис»: такси, агрегатор услуг, доставка (партия 27.12.2026, пакет B).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-27';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для своего сервиса', services: [
  { icon: 'ph-fill ph-chat-circle', label: 'Боты и мини-приложения' },
  { icon: 'ph-fill ph-device-mobile', label: 'PWA и мобильные приложения' },
  { icon: 'ph-fill ph-map-pin', label: 'Заказы, диспетчерская, курьеры и водители' },
  { icon: 'ph-fill ph-credit-card', label: 'Приём платежей и чеки' },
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

  E({ slug: 'kak-otkryt-svoe-taksi-park-ili-svoya-sluzhba-zakaza-2027', heroIcon: 'ph-fill ph-taxi',
    ctaInternal: P('sistema-dlya-taksi-rayona', 'Своя система такси для таксопарка'),
    title: 'Как открыть своё такси: парк при агрегаторе или своя служба заказа',
    metaTitle: 'Как открыть своё такси: парк или своя служба заказа',
    metaDescription: 'Как открыть своё такси: два пути, разрешение и реестры по 580-ФЗ, какие программы нужны и своя система заказа от 80 000 ₽.',
    excerpt: 'Парк при крупном агрегаторе или своя служба заказа: что требует закон, какие нужны программы и где взять первых пассажиров.',
    tags: ['своё такси', 'таксопарк', 'служба заказа такси', '580-ФЗ', 'диспетчерская'],
    relatedSlugs: ['svoe-taksi-bez-agregatora-max-2026', 'sayt-taksoparka-sluzhba-zakaza-taksi-580-fz-2026', 'it-dlya-taksoparka-2026', 'razrabotka-prilozheniya-dlya-taksi-passazhir-voditel-dispetcher-2027'] }),

  E({ slug: 'razrabotka-prilozheniya-dlya-taksi-passazhir-voditel-dispetcher-2027', heroIcon: 'ph-fill ph-car',
    ctaInternal: P('sistema-dlya-taksi-rayona', 'Обсудить приложение для такси'),
    title: 'Разработка приложения для такси: пассажир, водитель, диспетчер',
    metaTitle: 'Разработка приложения для такси: этапы и цена',
    metaDescription: 'Разработка приложения для такси: что нужно пассажиру, водителю и диспетчеру, этапы, цена от 80 000 ₽, расходы после запуска и требования 580-ФЗ.',
    excerpt: 'Три рабочих места и сервер, этапы разработки, пакеты с ценами и то, что закон требует заложить в программу.',
    tags: ['приложение для такси', 'разработка приложения такси', 'приложение водителя', 'диспетчерская такси', '580-ФЗ'],
    relatedSlugs: ['taksi-rayona-bot-pwa-predlozhenie-keys-2026', 'raspredelenie-zakazov-taksi-ochered-stoyanok-2026', 'taksi-pravki-rayonov-po-zakazam-keys-2026', 'kak-otkryt-svoe-taksi-park-ili-svoya-sluzhba-zakaza-2027'] }),

  E({ slug: 'kak-sozdat-agregator-uslug-2027', heroIcon: 'ph-fill ph-handshake',
    ctaInternal: P('marketplace-uslug-ondemand', 'Маркетплейс услуг под вашу нишу'),
    title: 'Как создать агрегатор услуг: роли, комиссия и первые исполнители',
    metaTitle: 'Как создать агрегатор услуг: комиссия и исполнители',
    metaDescription: 'Как создать агрегатор услуг: роли заказчика и исполнителя, модели комиссии, где взять первых людей, этапы, цена от 80 000 ₽ и что требует закон.',
    excerpt: 'Как свести заказчиков и исполнителей: что входит в первую версию, на чём зарабатывать, кого набирать первыми и когда хватит бота.',
    tags: ['агрегатор услуг', 'маркетплейс услуг', 'комиссия агрегатора', 'первые исполнители', 'свой сервис'],
    relatedSlugs: ['uber-dlya-x-lokalnye-servisy-2026', 'svoe-prilozhenie-agregator-operator-platformy-289-fz-reestr-pcp-2026', 'razrabotka-marketpleysa-pod-klyuch-2026', 'birzha-srochnyh-masterov-bot-mini-app-keys-2026'] }),

  E({ slug: 'razrabotka-prilozheniya-dlya-dostavki-2027', heroIcon: 'ph-fill ph-moped',
    ctaInternal: P('dostavka-dlya-seti', 'Своя доставка без агрегаторов'),
    title: 'Разработка приложения для доставки: что входит и сколько стоит',
    metaTitle: 'Разработка приложения для доставки: что входит и цена',
    metaDescription: 'Разработка приложения для доставки: экраны клиента, кухни и курьера, бот, PWA или приложение, этапы, цены от 80 000 ₽ и требования закона.',
    excerpt: 'Что нужно клиенту, кухне, курьеру и менеджеру, какой формат выбрать, сколько это стоит и когда своё приложение лишнее.',
    tags: ['приложение для доставки', 'разработка приложения доставки', 'доставка еды', 'приложение курьера', 'PWA'],
    relatedSlugs: ['bot-dlya-dostavki-edy-2026', 'skolko-stoit-mobilnoe-prilozhenie-2026', 'avtomaticheskaya-peredacha-zakazov-v-dostavku-2026', 'kak-otkryt-dostavku-edy-svoy-servis-dlya-kafe-2027'] }),

  E({ slug: 'kak-otkryt-dostavku-edy-svoy-servis-dlya-kafe-2027', heroIcon: 'ph-fill ph-fork-knife',
    ctaInternal: P('marketplace-pod-nishu', 'Агрегатор под ваш город'),
    title: 'Как открыть доставку еды: свой сервис заказа для кафе города',
    metaTitle: 'Как открыть доставку еды: свой сервис для кафе города',
    metaDescription: 'Как открыть доставку еды без своей кухни: сервис заказа на несколько кафе, роли, курьеры, цена программы от 80 000 ₽ и что требует закон.',
    excerpt: 'Свой сервис заказа еды на несколько кафе одного города: договорённости, первая версия, курьеры, расходы и частые ошибки.',
    tags: ['доставка еды', 'как открыть доставку еды', 'агрегатор доставки еды', 'сервис заказа еды', 'курьеры'],
    relatedSlugs: ['dostavka-edy-chita-2026', 'sinhronizaciya-menyu-agregatorov-2026', 'svoya-kurerskaya-sluzhba-restorana-2027', 'razrabotka-prilozheniya-dlya-dostavki-2027'] }),

];
