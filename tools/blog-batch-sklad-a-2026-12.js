// Статьи про МойСклад, Битрикс24, склад и ТСД (серия «склад А», декабрь 2026).
// Каждая заканчивается разделом «как это делаю я» и ссылками на существующие материалы.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-07';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const SV = (slug, label) => ({ url: `${S}/services/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка учёта, CRM, сайта и мессенджеров' },
  { icon: 'ph-fill ph-robot', label: 'Боты и ИИ-помощники для рутины' },
  { icon: 'ph-fill ph-code', label: 'Сайты, боты и системы под задачу' },
  { icon: 'ph-fill ph-shield-check', label: 'Защита данных и доступов' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 5, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'moysklad-bitrix24-sdelki-ostatki-otgruzki-2026', heroIcon: 'ph-fill ph-plugs-connected', readingMinutes: 8,
    ctaInternal: P('integraciya-sistem', 'Связать МойСклад с Битрикс24'),
    title: 'МойСклад (MoySklad) и Битрикс24: сделки, остатки и отгрузки вместе',
    metaTitle: 'МойСклад (MoySklad) и Битрикс24: обмен сделок и остатков',
    metaDescription: 'Менеджер в Битрикс24 не видит остатков, кладовщик не видит сделку. Что синхронизировать, готовое приложение или своя интеграция и где ломается обмен.',
    excerpt: 'Менеджер ведёт сделку в Битрикс24, а склад живёт в МойСклад. Разбираю, кто главный по каким данным, что передавать, когда хватит готового коннектора и какие подводные камни ждут при запуске.',
    tags: ['МойСклад', 'Битрикс24', 'интеграция', 'склад'],
    relatedSlugs: ['moysklad-vmesto-1c-integraciya-2026', 'svyazat-1c-i-bitrix24-2026', 'integraciya-molcha-teryaet-zakazy-moysklad-503-429-2026', '1c-ili-bitrix24-2026'] }),

  E({ slug: 'zakazy-iz-bota-max-v-moysklad-2027', heroIcon: 'ph-fill ph-robot', readingMinutes: 8,
    ctaInternal: P('bot-magazin-zakazy', 'Принимать заказы из MAX в учёт'),
    title: 'Заказы из бота в MAX сразу в МойСклад (MoySklad): корзина и статусы',
    metaTitle: 'Заказы из бота в MAX в МойСклад (MoySklad): схема и ошибки',
    metaDescription: 'Бот-витрина в MAX показывает остатки, собирает корзину и создаёт заказ в МойСклад через API. Как избежать дублей и возвращать клиенту статус заказа.',
    excerpt: 'Клиент пишет в мессенджер, менеджер переносит заказ в учёт руками. Показываю, как бот в MAX сам собирает корзину, создаёт заказ покупателя в МойСклад и сообщает клиенту статус.',
    tags: ['МойСклад', 'MAX', 'бот-витрина', 'интеграция'],
    relatedSlugs: ['bot-dlya-optovyh-zakazov-iz-1c-2026', 'bot-est-li-v-nalichii-ostatki-po-tochkam-2026', 'integraciya-molcha-teryaet-zakazy-moysklad-503-429-2026', 'zakazy-iz-tilda-i-wordpress-v-moysklad-trek-statusy-2026'] }),

  E({ slug: 'moysklad-ili-1s-unf-dlya-magazina-2027', heroIcon: 'ph-fill ph-scales', category: 'industries', readingMinutes: 8,
    ctaInternal: P('integraciya-sistem', 'Подобрать учёт под магазин'),
    title: 'МойСклад (MoySklad) или 1С:УНФ для магазина в 2027: что выбрать',
    metaTitle: 'МойСклад (MoySklad) или 1С:УНФ для магазина: сравнение',
    metaDescription: 'Сравнение МойСклад и 1С:УНФ для магазина: цены на конец 2026 года, касса, маркировка, интеграции с сайтом и маркетплейсами, доработка и сопровождение.',
    excerpt: 'Магазин вырос из таблицы и выбирает между облачным МойСклад и 1С:УНФ. Сравниваю расходы, кассу, маркировку, интеграции и сопровождение и называю, кому какая система подходит.',
    tags: ['МойСклад', '1С:УНФ', 'ритейл', 'выбор учётной системы'],
    relatedSlugs: ['moysklad-vmesto-1c-integraciya-2026', '1c-ili-bitrix24-2026', 'evotor-atol-ili-oblachnaya-kassa-2026', 'perenos-bp-v-unf-ut-10-3-v-roznicu-chto-perenositsya-2026'] }),

  E({ slug: 's-excel-na-moysklad-za-nedelyu-2027', heroIcon: 'ph-fill ph-table', readingMinutes: 8,
    ctaInternal: P('integraciya-sistem', 'Перейти с Excel на МойСклад'),
    title: 'С Excel на МойСклад (MoySklad) за неделю: что перенести, что выбросить',
    metaTitle: 'С Excel на МойСклад (MoySklad): план переноса за неделю',
    metaDescription: 'Как перейти со склада в Excel на МойСклад: номенклатура, контрагенты, цены, остатки на дату, чего не переносить и какие ошибки портят старт.',
    excerpt: 'Склад в таблице пора переносить в систему. Показываю план на неделю: что чистить, что переносить, как ввести остатки на дату и какие ошибки в файлах портят запуск.',
    tags: ['МойСклад', 'Excel', 'перенос данных', 'склад'],
    relatedSlugs: ['skladskoy-uchet-v-tablice-poka-rano-dlya-1s-kogda-perehodit-2026', 'excel-spasenie-i-tupik-2026', 'zakaz-postavshchiku-iz-excel-i-foto-nakladnoy-v-moysklad-2026', 'moysklad-vmesto-1c-integraciya-2026'] }),

  E({ slug: 'tsd-dlya-malenkogo-sklada-skolko-stoit-2027', heroIcon: 'ph-fill ph-qr-code', category: 'industries', readingMinutes: 8,
    ctaInternal: SV('logistics-automation', 'Обсудить ТСД и учёт для склада'),
    title: 'ТСД для маленького склада: телефон, сканер или терминал, смета',
    metaTitle: 'ТСД для маленького склада: цены и три варианта оснащения',
    metaDescription: 'Сколько стоит ТСД для малого склада: телефон, Bluetooth-сканер или терминал, цены на железо, этикетки и принтер, программа и смета по трём вариантам.',
    excerpt: 'Для малого склада не всегда нужен дорогой ТСД. Сравниваю телефон, Bluetooth-сканер и терминал на Android, даю ориентиры цен на железо, этикетки и программу и считаю итоговую смету.',
    tags: ['ТСД', 'склад', 'бюджет', 'штрихкоды'],
    relatedSlugs: ['sklad-bez-1c-uchet-na-telefone-2026', 'sklad-v-1c-i-tsd-bez-dorogoy-dorabotki-2026', 'svoe-prilozhenie-tsd-ili-gotovoe-reshenie-2026', 'pechat-etiketok-iz-1c-i-s-tsd-2026'] }),

];
