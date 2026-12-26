// Статьи под запросы по 1С: память, производство, эквайринг, лицензия, закрытие месяца (партия 26.12.2026, пакет C).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-26';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const CENA = (anchor, label) => ({ url: `${S}/ceny/#${anchor}`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-wrench', label: 'Разбор ошибок 1С по часам' },
  { icon: 'ph-fill ph-gear', label: 'Настройка и доработка 1С' },
  { icon: 'ph-fill ph-calendar-check', label: 'Сопровождение 1С помесячно' },
  { icon: 'ph-fill ph-hard-drives', label: 'Серверы и резервные копии' },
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

  E({ slug: 'nedostatochno-pamyati-v-1s-chto-delat-2027', heroIcon: 'ph-fill ph-memory',
    ctaInternal: CENA('dorabotka-1s', 'Разобрать ошибку 1С: цены'),
    title: '1С: недостаточно памяти. Причины и что делать по порядку',
    metaTitle: '1С: недостаточно памяти, что делать',
    metaDescription: '1С пишет «недостаточно памяти»: как понять, кому не хватило, когда поможет 64-разрядный клиент, что проверить на сервере и что не трогать.',
    excerpt: 'Как отличить нехватку памяти клиента, конфигуратора и сервера, что сделать сначала и когда новые планки памяти не помогут.',
    tags: ['1С', 'недостаточно памяти', 'сервер 1С', '64-разрядный клиент', 'ошибка 1С'],
    relatedSlugs: ['1s-tormozit-chto-uskorit-udalenno-poryadok-i-cena-2026', 'kakoj-server-nuzhen-dlya-1s-kak-vybrat-i-nastroit-2026', '1s-ne-zapuskaetsya-chto-proverit-i-kogda-zvat-specialista-2026', 'kak-vosstanovit-bazu-1s-povrezhdena-ili-udalena-2026'] }),

  E({ slug: 'nastroyka-proizvodstva-v-1s-s-chego-nachat-2027', heroIcon: 'ph-fill ph-factory',
    ctaInternal: CENA('dorabotka-1s', 'Настроить производство в 1С'),
    title: 'Настройка производства в 1С: с чего начать в УНФ, КА и ERP',
    metaTitle: 'Настройка производства в 1С: с чего начать',
    metaDescription: 'Настройка производства в 1С: выбор между УНФ, КА и ERP, спецификации, порядок шагов, пробный месяц, частые сбои учёта и цена работ по часам.',
    excerpt: 'Что собрать до настройки, чем отличается производство в УНФ, КА и ERP и в каком порядке запускать учёт цеха.',
    tags: ['1С', 'настройка производства', 'УНФ', '1С:ERP', 'себестоимость'],
    relatedSlugs: ['proizvodstvo-na-malom-predpriyatii-v-1c-2026', 'nastroyka-1s-erp-s-chego-nachat-i-smeta-2027', 'nastroyka-1s-kompleksnaya-avtomatizaciya-2027', 'nastrojka-1s-unf-dlya-maloj-firmy-sklad-prodazhi-kassa-2026'] }),

  E({ slug: 'nastroyka-ekvayringa-v-1s-2027', heroIcon: 'ph-fill ph-credit-card',
    ctaInternal: CENA('dorabotka-1s', 'Настроить эквайринг в 1С'),
    title: 'Эквайринг в 1С: настройка оплаты картой и терминала',
    metaTitle: 'Эквайринг в 1С: настройка учета и терминала',
    metaDescription: 'Настройка эквайринга в 1С: вид оплаты и счет 57.03, комиссия банка, подключение терминала, СБП, таблица сбоев и проверка перед первой сменой.',
    excerpt: 'Как настроить учёт оплат картой, подключить терминал, что делать с зависшей оплатой и как проверить всё перед сменой.',
    tags: ['эквайринг', '1С', 'эквайринг в 1С', 'платежный терминал', 'СБП'],
    relatedSlugs: ['sverka-reestrov-ekvayringa-sberbank-alfa-v-1s-bp-2026', 'ekvayring-ili-sbp-2026', 'podklyuchit-kassu-k-1s-cheki-i-obmen-bez-ruchnogo-vvoda-2026', 'nastroyka-1s-roznica-dlya-magazina-2027'] }),

  E({ slug: '1s-ne-nahodit-licenziyu-chto-proverit-2027', heroIcon: 'ph-fill ph-key',
    ctaInternal: CENA('dorabotka-1s', 'Разобраться с лицензией 1С'),
    title: 'Не найдена лицензия 1С: что проверить по порядку',
    metaTitle: 'Не найдена лицензия 1С: что проверить',
    metaDescription: 'Не найдена лицензия 1С: причины после замены железа или Windows, сетевой ключ, восстановление по резервному пинкоду и чего нельзя делать.',
    excerpt: 'Что прочитать в сообщении, как отличить программную лицензию от ключа и как законно получить лицензию заново.',
    tags: ['1С', 'лицензия 1С', 'не найдена лицензия', 'пинкод', 'ключ защиты'],
    relatedSlugs: ['perenesti-1s-na-drugoj-kompyuter-bazy-i-licenzii-bez-poter-2026', '1s-ne-zapuskaetsya-chto-proverit-i-kogda-zvat-specialista-2026', 'skolko-stoit-1s-its-licenzii-chto-obyazatelno-2026', 'perenos-1s-s-pk-buhgaltera-na-server-2026'] }),

  E({ slug: 'ne-zakryvaetsya-mesyac-v-1s-chto-proverit-2027', heroIcon: 'ph-fill ph-calendar-x',
    ctaInternal: CENA('dorabotka-1s', 'Разобрать закрытие месяца в 1С'),
    title: 'Ошибка закрытия месяца в 1С: что проверить по порядку',
    metaTitle: 'Ошибка закрытия месяца в 1С: что проверить',
    metaDescription: 'Ошибка закрытия месяца в 1С: копия базы, порядок документов, отрицательные остатки, счета 20 и 26, чего не делать и что прислать для разбора.',
    excerpt: 'Как найти первую операцию с ошибкой, какие причины встречаются чаще и какие быстрые исправления потом обходятся дорого.',
    tags: ['1С', 'закрытие месяца', 'ошибка закрытия месяца', 'себестоимость', 'бухучет'],
    relatedSlugs: ['rezervnoe-kopirovanie-1c-2026', 'uchet-sebestoimosti-i-marzhi-2026', 'sebestoimost-importa-v-1c-dostavka-poshliny-2026', 'uslugi-po-nastroyke-1s-udalenno-chto-vhodit-i-skolko-stoit-2027'] }),

];
