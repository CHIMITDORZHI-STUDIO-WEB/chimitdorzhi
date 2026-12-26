// Статьи под запросы «настройка скуд / контроль топлива / удаленное видеонаблюдение / настройка dkim spf / восстановление сайта» (партия 26.12.2026, пакет D).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-26';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const CENA = (anchor, label) => ({ url: `${S}/ceny/#${anchor}`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-door', label: 'СКУД, камеры и доступ: настройка и связь с учётом' },
  { icon: 'ph-fill ph-gas-pump', label: 'GPS-мониторинг и контроль топлива на своём сервере' },
  { icon: 'ph-fill ph-envelope', label: 'Почта домена: SPF, DKIM, DMARC' },
  { icon: 'ph-fill ph-globe', label: 'Восстановление и доработка сайтов' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 6, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'nastroyka-skud-propuska-dveri-i-uchet-vremeni-2027', heroIcon: 'ph-fill ph-door',
    ctaInternal: P('videonablyudenie-skud', 'Настроить СКУД и учёт времени'),
    title: 'Настройка СКУД: двери, пропуска и учет рабочего времени в 1С',
    metaTitle: 'Настройка СКУД: пропуска, двери и табель в 1С',
    metaDescription: 'Настройка СКУД по шагам: группы доступа, расписания, разблокировка дверей при пожаре, выгрузка проходов в 1С, частые неисправности и цена.',
    excerpt: 'Что решить до настройки, как раздать права, проверить двери на случай пожара и связать проходы с табелем в 1С.',
    tags: ['СКУД', 'настройка СКУД', 'учет рабочего времени', 'табель', '1С'],
    relatedSlugs: ['programma-dlya-ucheta-rabochego-vremeni-i-tabel-2027', 'uchet-prihoda-i-uhoda-cherez-bota-2026', 'offboarding-uvolnennogo-sotrudnika-dostupy-2026', 'dostup-v-boks-bez-ohrannika-elektronnye-zamki-pin-kody-zhurnal-2026'] }),

  E({ slug: 'sistema-kontrolya-topliva-datchiki-slivy-i-otchet-2027', heroIcon: 'ph-fill ph-gas-pump', category: 'industries',
    ctaInternal: P('svoy-gps-server-vmesto-abonentki', 'Контроль топлива на своём сервере'),
    title: 'Система контроля топлива: датчики, сливы и отчет на своем сервере',
    metaTitle: 'Система контроля топлива: датчики, сливы, отчет',
    metaDescription: 'Контроль топлива на транспорте: датчик уровня и тарировка, пороги сливов в Traccar, что показывать в отчете, ложные срабатывания и цена.',
    excerpt: 'Как устроен контроль топлива, что требовать от установщика, как разбирать подозрения на слив и что держать на своем сервере.',
    tags: ['контроль топлива', 'система контроля топлива', 'датчик уровня топлива', 'GPS-мониторинг', 'Traccar'],
    relatedSlugs: ['traccar-gps-monitoring-transporta-2026', 'monitoring-transporta-abonplata-ili-svoy-server-traccar-za-3-5-let-2026', 'lozhnye-tochki-gps-probeg-vret-kak-otseyat-musor-2026', 'chto-sprosit-u-provaydera-gps-monitoringa-pered-uhodom-na-svoy-server-2026'] }),

  E({ slug: 'udalennoe-videonablyudenie-dostup-k-kameram-s-telefona-2027', heroIcon: 'ph-fill ph-video-camera', category: 'security',
    ctaInternal: P('videonablyudenie-skud', 'Настроить доступ к камерам'),
    title: 'Настройка удаленного видеонаблюдения: камеры на телефоне',
    metaTitle: 'Настройка удаленного видеонаблюдения с телефона',
    metaDescription: 'Настройка удаленного видеонаблюдения: облако производителя, VPN или проброс порта, пароли и права, почему камеры не открываются с телефона.',
    excerpt: 'Какой способ доступа к камерам выбрать, что сделать с паролями и портами и где искать причину, когда приложение не подключается.',
    tags: ['видеонаблюдение', 'удаленный доступ к камерам', 'настройка камер', 'VPN', 'безопасность'],
    relatedSlugs: ['kamera-otklyuchilas-arhiv-ne-pishetsya-opoveshchenie-v-messendzher-2026', 'oblachnoe-videonablyudenie-ili-registrator-dlya-seti-tochek-2026', 'nps-dostup-k-ustroystvam-ofisa-bez-belogo-ip-riski-i-alternativy-2026', 'mikrotik-v-ofise-udalennaya-nastroyka-rezervnyy-internet-filialy-2027'] }),

  E({ slug: 'nastroyka-spf-dkim-dmarc-chtoby-pisma-ne-shli-v-spam-2027', heroIcon: 'ph-fill ph-envelope',
    ctaInternal: CENA('razrabotka-po-chasam', 'Настроить почту домена'),
    title: 'Настройка DKIM, SPF и DMARC, чтобы письма не шли в спам',
    metaTitle: 'Настройка DKIM, SPF и DMARC для домена',
    metaDescription: 'Настройка DKIM, SPF и DMARC: список отправителей, порядок записей в DNS, разбор заголовков писем, требования Gmail и частые ошибки.',
    excerpt: 'Порядок настройки для домена, с которого пишут почта, сайт и CRM, и таблица ошибок по заголовкам письма.',
    tags: ['SPF', 'DKIM', 'DMARC', 'настройка DKIM SPF', 'почта домена'],
    relatedSlugs: ['pisma-v-spam-spf-dkim-dmarc-2026', 'ne-prihodyat-zayavki-s-sayta-2026', 'pereezd-pochty-na-yandeks-360-s-hostinga-ili-google-bez-poteri-pisem-2027', 'kak-rabotaet-elektronnaya-pochta-2027'] }),

  E({ slug: 'vosstanovlenie-sayta-posle-sboya-vzloma-ili-udaleniya-2027', heroIcon: 'ph-fill ph-clock-counter-clockwise',
    ctaInternal: CENA('razrabotka-po-chasam', 'Восстановить сайт'),
    title: 'Восстановление сайта после сбоя, взлома или удаления',
    metaTitle: 'Восстановление сайта: копии, веб-архив, домен',
    metaDescription: 'Восстановление сайта после сбоя, взлома или удаления: что не нажимать, где взять копии, веб-архив и его пределы, домен и проверка.',
    excerpt: 'Что сделать в первые минуты, откуда взять файлы и базу, как развернуть копию без потери новых заказов и вернуть домен.',
    tags: ['восстановление сайта', 'резервная копия сайта', 'веб-архив', 'взлом сайта', 'домен'],
    relatedSlugs: ['vzlomali-sayt-chto-delat-2026', 'sayt-upal-monitoring-sayta-i-domena-2026', 'proverka-vosstanovleniya-iz-kopii-2026', 'perenesti-sayt-domen-bez-prostoya-2026'] }),

];
