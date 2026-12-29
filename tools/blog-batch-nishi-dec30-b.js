// Статьи под заказ в узких нишах (партия 30.12.2026, пакет B): котельная, оплата парковки, зарядные станции.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 8, category: 'industries', toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'dispetcherizaciya-kotelnoy-udalennyy-kontrol-2027', heroIcon: 'ph-fill ph-fire',
    title: 'Диспетчеризация котельной: что выводить на экран, аварии, журнал и нормы',
    metaTitle: 'Диспетчеризация котельной: удаленный контроль и аварии',
    metaDescription: 'Диспетчеризация котельной: параметры на экране, данные с контроллера, тревоги и журнал, нормы для работы без постоянного персонала. От 30 000 ₽.',
    excerpt: 'Что видит диспетчер, откуда берутся данные, как не утонуть в тревогах, что проверить по нормам и когда хватит облака производителя.',
    tags: ['диспетчеризация котельной', 'котельная без персонала', 'удаленный контроль', 'Modbus', 'аварии'],
    relatedSlugs: ['thingsboard-iot-platforma-2026', 'iot-na-otkrytom-zheleze-dlya-biznesa-2026', 'programma-dlya-tszh-uchet-i-raschety-2027', 'dispetcherskaya-zhkh-24-7-2026'],
    ctaInternal: P('programma-ucheta-na-zakaz', 'Своя программа под процесс'),
    servicesOffer: { title: 'Что я делаю для котельных', services: [
      { icon: 'ph-fill ph-gauge', label: 'Сбор данных с контроллеров и экран диспетчера' },
      { icon: 'ph-fill ph-bell-ringing', label: 'Аварии в MAX и Telegram с подтверждением' },
      { icon: 'ph-fill ph-list-checks', label: 'Журнал событий и выездов' },
      { icon: 'ph-fill ph-chart-line', label: 'Графики и отчеты по объектам' },
    ]} }),

  E({ slug: 'sistema-oplaty-parkovki-svoya-programma-2027', heroIcon: 'ph-fill ph-car',
    title: 'Системы оплаты парковок: въезд, тарифы, QR, касса и своя программа',
    metaTitle: 'Системы оплаты парковок: программа, QR, касса и шлагбаум',
    metaDescription: 'Системы оплаты парковок: талон или номер, тарифы, оплата по QR, касса по 54-ФЗ, шлагбаум и камеры, правила 2025 года и когда нужна своя программа.',
    excerpt: 'Что происходит от въезда до выезда, где спорят о тарифах, какие правила задевают платную парковку и когда готовой системы мало.',
    tags: ['системы оплаты парковок', 'программа для парковки', 'оплата парковки по QR', '54-ФЗ', 'шлагбаум'],
    relatedSlugs: ['parkovki-abonementy-arenda-mest-oplata-2026', 'raspoznavanie-nomerov-na-vezde-sklad-avtoservis-biznes-centr-2026', 'alpr-raspoznavanie-avtonomerov-2026', 'poselok-svoy-vezd-vmesto-oblachnogo-shlagbauma-predlozhenie-keys-2026'],
    ctaInternal: P('programma-ucheta-na-zakaz', 'Своя программа под процесс'),
    servicesOffer: { title: 'Что я делаю для платных парковок', services: [
      { icon: 'ph-fill ph-qr-code', label: 'Оплата по QR и СБП с онлайн-кассой' },
      { icon: 'ph-fill ph-car', label: 'Въезд по номерам и журнал проездов' },
      { icon: 'ph-fill ph-users', label: 'Абонементы, арендаторы и гости' },
      { icon: 'ph-fill ph-chart-bar', label: 'Выручка, ручные открытия и сверка с банком' },
    ]} }),

  E({ slug: 'svoy-servis-zaryadnyh-stanciy-dlya-elektromobiley-2027', heroIcon: 'ph-fill ph-charging-station',
    title: 'Зарядная станция для электромобилей в бизнесе: приложение, OCPP и оплата',
    metaTitle: 'Зарядная станция для электромобилей бизнесу: свой сервис',
    metaDescription: 'Зарядная станция для электромобилей в бизнесе: протокол OCPP, приложение водителя, тарифы, оплата и чеки, готовые платформы и свой сервис.',
    excerpt: 'Из чего состоит сервис зарядки, что спросить у продавца станции, какие платформы есть и когда имеет смысл свое приложение или сервер.',
    tags: ['зарядная станция для электромобилей', 'OCPP', 'ЭЗС', 'приложение водителя', 'бизнес'],
    relatedSlugs: ['sistema-oplaty-parkovki-svoya-programma-2027', 'programma-dlya-azs-2027', 'priem-oplaty-sbp-na-sayte-2026', 'onlayn-kassa-54-fz-2026'],
    ctaInternal: P('mobilnoe-prilozhenie-pwa', 'Приложение или PWA под нишу'),
    servicesOffer: { title: 'Что я делаю для владельцев зарядных станций', services: [
      { icon: 'ph-fill ph-device-mobile', label: 'Бот или PWA водителя под вашим брендом' },
      { icon: 'ph-fill ph-plugs-connected', label: 'Подключение станций по OCPP или API платформы' },
      { icon: 'ph-fill ph-credit-card', label: 'Оплата с чеком и возвратом остатка' },
      { icon: 'ph-fill ph-chart-bar', label: 'Кабинет владельца: тарифы, сессии, выручка' },
    ]} }),

];
