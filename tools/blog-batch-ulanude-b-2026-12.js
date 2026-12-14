// Статьи под Улан-Удэ (серия «Улан-Удэ Б», 08.12.2026): бурятский язык на сайте и в боте, торговля с Монголией.
// Бюджеты складываются из позиций tools/prices-data.js, переводчики, платёжные сервисы и таможня считаются отдельно.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-08';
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

  E({ slug: 'sayt-i-bot-na-buryatskom-i-russkom-2027', heroIcon: 'ph-fill ph-translate', category: 'development', readingMinutes: 9,
    ctaInternal: SV('it-audit', 'Заказать технический аудит'),
    title: 'Сайт и бот на бурятском и русском языках: цена и проверка перевода',
    metaTitle: 'Сайт и бот на бурятском и русском: цена и проверка',
    metaDescription: 'Сайт и бот на бурятском и русском: зачем нужны, сколько стоят, как проверить перевод, буквы ү, ө, һ, шрифты, поиск и честно о машинном переводе.',
    excerpt: 'Нужен ли сайту второй язык и можно ли перевести тексты на бурятский машиной. Разбираю буквы ү, ө, һ, кодировки, шрифты, поиск, что умеют Яндекс и Google, чек-лист проверки и бюджет по моему прайсу.',
    tags: ['бурятский язык', 'многоязычный сайт', 'бот', 'перевод', 'Улан-Удэ'],
    relatedSlugs: ['ii-dlya-sohraneniya-buryatskogo-yazyka-2027', 'sayt-i-prilozhenie-na-neskolkih-yazykah-chto-perevodit-seo-2026', 'dataset-buryatskogo-yazyka-predlozhenie-keys-2026', 'zakazat-sayt-ulan-ude-2026'] }),

  E({ slug: 'torgovlya-s-mongoliey-sayt-bot-na-mongolskom-2027', heroIcon: 'ph-fill ph-handshake', category: 'industries', readingMinutes: 10,
    ctaInternal: SV('it-audit', 'Заказать технический аудит'),
    title: 'Торговля с Монголией из Улан-Удэ и Кяхты: сайт и бот на монгольском',
    metaTitle: 'Торговля с Монголией: сайт и бот на монгольском, учёт',
    metaDescription: 'Сайт и бот на монгольском для торговли из Улан-Удэ и Кяхты: кириллица Ө и Ү, мессенджеры Монголии, расчёты, документы, перевод, учёт заказов и бюджет.',
    excerpt: 'Что нужно для торговли с Монголией: сайт на монгольском с буквами Ө и Ү, каналы связи, расчёты и документы после соглашения ЕАЭС, перевод и учёт заказов. Только проверенные данные и бюджет по моему прайсу.',
    tags: ['Монголия', 'монгольский язык', 'Кяхта', 'сайт и бот', 'торговля'],
    relatedSlugs: ['it-torgovlya-s-kitaem-zabaykalsk-2026', 'sayt-i-prilozhenie-na-neskolkih-yazykah-chto-perevodit-seo-2026', 'moysklad-vmesto-1c-integraciya-2026', 'raspoznavanie-staromongolskogo-teksta-keys-2026'] }),

];
