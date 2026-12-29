// Партия 53, часть c: ниши под заказ (охрана, турникеты, электронные табло, лифты).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development',
      toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [
  E({ slug: 'programma-dlya-ohrannogo-predpriyatiya-posty-smeny-obhody-2027', heroIcon: 'ph-fill ph-shield-check',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Программа учета под ваш процесс'),
    servicesOffer: { title: 'Что я делаю для охранного предприятия', services: [
      { icon: 'ph-fill ph-calendar-check', label: 'Посты, графики смен и замены' },
      { icon: 'ph-fill ph-qr-code', label: 'Отметки обхода по QR и NFC' },
      { icon: 'ph-fill ph-camera', label: 'Происшествия с фото' },
      { icon: 'ph-fill ph-chart-bar', label: 'Табель и отчет заказчику' },
    ]},
    title: 'Программа для охранного предприятия 2027: посты, смены, обходы и отчет заказчику',
    metaTitle: 'Программа для охранных предприятий: посты, смены, обходы',
    metaDescription: 'Что должна вести программа для охранных предприятий: посты, графики, обходы по QR и NFC, происшествия, табель, отчет заказчику. Сроки по 427-ФЗ и цена от.',
    excerpt: 'Посты, графики смен, обходы по меткам, происшествия с фото и отчет заказчику. Что изменил закон 427-ФЗ, где хватит готовой системы и когда писать свою.',
    tags: ['программа для охранных предприятий', 'программа для службы охраны', 'контроль обходов', 'графики смен охраны'],
    relatedSlugs: ['programma-dlya-turniketov-prohody-tabel-1s-2027', 'tabel-smen-qr-geolokaciya-2026', 'peredacha-smeny-zhurnal-v-bote-2026', 'sayt-chastnoy-ohrannoy-organizacii-licenziya-2026'] }),

  E({ slug: 'programma-dlya-turniketov-prohody-tabel-1s-2027', heroIcon: 'ph-fill ph-identification-badge',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Программа учета под ваш процесс'),
    servicesOffer: { title: 'Что я делаю вокруг турникетов', services: [
      { icon: 'ph-fill ph-arrows-left-right', label: 'Обмен СКУД с 1С и сайтом' },
      { icon: 'ph-fill ph-clock', label: 'Правила табеля и расхождения' },
      { icon: 'ph-fill ph-identification-card', label: 'Заявки на гостей и подрядчиков' },
      { icon: 'ph-fill ph-chart-bar', label: 'Отчеты по нескольким объектам' },
    ]},
    title: 'Программа для турникетов 2027: проходы, гости, подрядчики и табель в 1С:ЗУП',
    metaTitle: 'Программа для турникетов: проходы, гости и табель в 1С',
    metaDescription: 'Программа для турникетов: что дает ПО производителя, когда нужна своя, табель по проходам в 1С:ЗУП, ночные смены, гости, подрядчики, биометрия и цена от.',
    excerpt: 'Что уже умеет программа производителя и где кончаются ее возможности: несколько объектов, свои правила дня, гости, подрядчики и передача часов в 1С.',
    tags: ['программа для турникетов', 'СКУД и 1С', 'табель по проходам', 'гостевые пропуска'],
    relatedSlugs: ['nastroyka-skud-propuska-dveri-i-uchet-vremeni-2027', 'programma-dlya-ucheta-rabochego-vremeni-i-tabel-2027', 'propuska-i-gosti-v-ofise-2026', 'programma-dlya-ohrannogo-predpriyatiya-posty-smeny-obhody-2027'] }),

  E({ slug: 'programma-dlya-elektronnogo-tablo-upravlenie-ekranami-2027', heroIcon: 'ph-fill ph-monitor-play',
    ctaInternal: P('open-source-pod-klyuch', 'Open-source решения на ваш сервер'),
    servicesOffer: { title: 'Что я делаю для табло и экранов', services: [
      { icon: 'ph-fill ph-hard-drives', label: 'Установка системы на ваш сервер' },
      { icon: 'ph-fill ph-arrows-left-right', label: 'Цены и расписание из ваших систем' },
      { icon: 'ph-fill ph-calendar-check', label: 'Расписание и группы экранов' },
      { icon: 'ph-fill ph-chart-bar', label: 'Отчеты о показах' },
    ]},
    title: 'Программы для электронного табло 2027: расписание, группы экранов и данные из своих систем',
    metaTitle: 'Программы для электронного табло и рекламных экранов',
    metaDescription: 'Программы для электронного табло: расписание показа, группы экранов, цены и очередь из своих систем, работа без интернета, отчет о показах. Xibo, Anthias.',
    excerpt: 'Как выбрать управление экранами: флешка, программа производителя, Anthias, Xibo или своя доработка. Живые данные, обрыв связи, отчет о показах и требования закона.',
    tags: ['программы для электронного табло', 'программа для рекламного экрана', 'цифровые вывески', 'управление экранами'],
    relatedSlugs: ['xibo-cifrovye-vyveski-2026', 'elektronnaya-ochered-i-talony-2026', 'elektronnye-cenniki-dlya-magazina-2027', 'raspberry-pi-dlya-biznesa-2026'] }),

  E({ slug: 'programma-obsluzhivaniya-liftov-zayavki-osmotry-akty-2027', heroIcon: 'ph-fill ph-elevator',
    ctaInternal: P('field-service-brigady', 'Управление выездными бригадами'),
    servicesOffer: { title: 'Что я делаю для лифтовой службы', services: [
      { icon: 'ph-fill ph-calendar-check', label: 'График осмотров и ТО' },
      { icon: 'ph-fill ph-siren', label: 'Аварийные заявки с таймером' },
      { icon: 'ph-fill ph-device-mobile', label: 'Отметки механика на месте' },
      { icon: 'ph-fill ph-file-text', label: 'Акты и отчет для УК' },
    ]},
    title: 'Программа обслуживания лифтов 2027: заявки, осмотры, акты и отчет управляющей компании',
    metaTitle: 'Программа обслуживания лифтов: заявки, ТО, акты',
    metaDescription: 'Программа обслуживания лифтов: объекты, график осмотров и ТО, застревания, отметка механика, журналы, акты и отчет УК. Сроки по правилам и цена от.',
    excerpt: 'Что вести по каждому лифту, какие сроки из правил должна считать программа, как быть с электронным журналом и что изменится с 1 сентября 2027 года.',
    tags: ['программа обслуживания лифтов', 'техническое обслуживание лифтов', 'аварийные заявки', 'лифтовая организация'],
    relatedSlugs: ['programma-toir-remont-i-obsluzhivanie-oborudovaniya-2027', 'zayavka-na-servis-po-qr-na-oborudovanii-2026', 'programma-dlya-upravlyayushchey-kompanii-zayavki-zhiltsov-2027', 'proverka-dlya-dispetchera-voditeli-i-reysy-keys-2026'] }),
];
