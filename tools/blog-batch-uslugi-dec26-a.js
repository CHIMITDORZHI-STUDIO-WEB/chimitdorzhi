// Статьи под запросы «настройка СБИС / КриптоПро / Диадок / 1С-Отчетности / принтера этикеток» (партия 26.12.2026, пакет A).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-26';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const CENA = (anchor, label) => ({ url: `${S}/ceny/#${anchor}`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-signature', label: 'ЭДО и электронная подпись в 1С' },
  { icon: 'ph-fill ph-gear', label: 'Настройка и доработка 1С по часам' },
  { icon: 'ph-fill ph-printer', label: 'Шаблоны этикеток и печать из учёта' },
  { icon: 'ph-fill ph-desktop', label: 'Приходящий администратор' },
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

  E({ slug: 'nastroyka-sbis-saby-rabochee-mesto-i-obmen-s-1s-2027', heroIcon: 'ph-fill ph-files',
    ctaInternal: P('edo-elektronnaya-podpis', 'Настроить СБИС и подпись'),
    title: 'Настройка СБИС (Saby): рабочее место, подпись и обмен с 1С',
    metaTitle: 'Настройка СБИС: рабочее место и обмен с 1С',
    metaDescription: 'Настройка СБИС по шагам: Saby Plugin, электронная подпись, внешняя обработка для 1С, сопоставление номенклатуры, частые ошибки и цена настройки.',
    excerpt: 'Что входит в настройку СБИС: плагин и подпись на компьютере, обработка для 1С, сопоставление номенклатуры и проверка обмена.',
    tags: ['СБИС', 'Saby', 'настройка СБИС', 'ЭДО', 'обмен с 1С'],
    relatedSlugs: ['edo-v-1s-diadok-sbis-1s-edo-rouming-2026', 'nastroyka-kriptopro-i-elektronnoy-podpisi-na-rabochem-meste-2027', 'nastroyka-diadoka-podklyuchenie-rouming-i-1s-2027', 'elektronnaya-podpis-biznes-2026'] }),

  E({ slug: 'nastroyka-kriptopro-i-elektronnoy-podpisi-na-rabochem-meste-2027', heroIcon: 'ph-fill ph-key',
    ctaInternal: P('edo-elektronnaya-podpis', 'Настроить КриптоПро и подпись'),
    title: 'Настройка КриптоПро и электронной подписи на рабочем месте',
    metaTitle: 'Настройка КриптоПро: подпись на компьютере',
    metaDescription: 'Настройка КриптоПро: CSP и лицензия, токен, сертификат, плагин браузера, проверка подписи и поиск причины, когда сертификат не виден.',
    excerpt: 'Порядок настройки КриптоПро и электронной подписи, таблица частых сбоев и что не стоит передавать подрядчику.',
    tags: ['КриптоПро', 'настройка КриптоПро', 'электронная подпись', 'токен', 'ЭЦП плагин'],
    relatedSlugs: ['rutoken-2-0-i-kriptopro-posle-1-aprelya-proverka-za-5-minut-2026', 'elektronnaya-podpis-biznes-2026', 'nastroyka-1s-otchetnosti-sdacha-otchetov-iz-programmy-2027', 'nastroyka-red-os-na-rabochih-mestah-2027'] }),

  E({ slug: 'nastroyka-diadoka-podklyuchenie-rouming-i-1s-2027', heroIcon: 'ph-fill ph-arrows-left-right',
    ctaInternal: P('edo-elektronnaya-podpis', 'Подключить и настроить Диадок'),
    title: 'Настройка Диадок: подключение, роуминг и обмен с 1С',
    metaTitle: 'Настройка Диадок: роуминг и модуль для 1С',
    metaDescription: 'Настройка Диадок: кабинет и сотрудники, подпись, приглашения, роуминг с другими операторами, модуль для 1С, входящие документы и цена.',
    excerpt: 'Что решить до подключения, как настроить кабинет и роуминг, что проверить в модуле для 1С и при приёме входящих.',
    tags: ['Диадок', 'настройка Диадок', 'роуминг ЭДО', 'ЭДО', '1С'],
    relatedSlugs: ['edo-v-1s-diadok-sbis-1s-edo-rouming-2026', 'nastroyka-sbis-saby-rabochee-mesto-i-obmen-s-1s-2027', 'elektronnye-nakladnye-upd-edo-2026', 'nastroyka-kriptopro-i-elektronnoy-podpisi-na-rabochem-meste-2027'] }),

  E({ slug: 'nastroyka-1s-otchetnosti-sdacha-otchetov-iz-programmy-2027', heroIcon: 'ph-fill ph-paper-plane-tilt',
    ctaInternal: CENA('dorabotka-1s', 'Настройка 1С: цены и заявка'),
    title: 'Настройка 1С-Отчетности: как сдавать отчеты из программы',
    metaTitle: 'Настройка 1С-Отчетности: отчеты из программы',
    metaDescription: 'Настройка 1С-Отчетности по шагам: договор и релиз, заявление из программы, криптопровайдер и сертификат, проверка обмена, ошибки и цена.',
    excerpt: 'Что проверить до подключения 1С-Отчетности, как отправить заявление, настроить подпись и что смотреть, когда отчёт не уходит.',
    tags: ['1С-Отчетность', 'настройка 1С', 'сдача отчетности', 'КриптоПро', '1С:ИТС'],
    relatedSlugs: ['nastroyka-kriptopro-i-elektronnoy-podpisi-na-rabochem-meste-2027', 'rutoken-2-0-i-kriptopro-posle-1-aprelya-proverka-za-5-minut-2026', 'uslugi-po-nastroyke-1s-udalenno-chto-vhodit-i-skolko-stoit-2027', 'perenos-1s-s-pk-buhgaltera-na-server-2026'] }),

  E({ slug: 'nastroyka-printera-etiketok-shablony-i-pechat-iz-ucheta-2027', heroIcon: 'ph-fill ph-printer',
    ctaInternal: CENA('dorabotka-1s', 'Настроить печать этикеток из 1С'),
    title: 'Настройка принтера этикеток: шаблоны и печать из учета',
    metaTitle: 'Настройка принтера этикеток и шаблонов в 1С',
    metaDescription: 'Настройка принтера этикеток: рулон и калибровка датчика, драйвер, шаблон в 1С, штрихкод, таблица неисправностей и проверка перед работой.',
    excerpt: 'Как найти причину смещения и пустых этикеток, настроить драйвер и шаблон и принять печать из учётной программы.',
    tags: ['принтер этикеток', 'настройка принтера этикеток', 'шаблоны этикеток', 'штрихкод', '1С'],
    relatedSlugs: ['pechat-etiketok-iz-1c-i-s-tsd-2026', 'palletnyy-uchet-tsd-1c-keys-2026', 'sklad-v-1c-i-tsd-bez-dorogoy-dorabotki-2026', 'uslugi-programmista-1s-chto-zakazat-razovo-2027'] }),

];
