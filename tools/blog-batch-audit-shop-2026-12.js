// Две статьи: технический ИТ-аудит для малого бизнеса и единая схема «магазин + 1С + маркетплейсы + склад» (08.12.2026).
// Каждая заканчивается разделом «как я работаю и что нужно от заказчика» и ссылками на существующие материалы.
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

  E({ slug: 'tehnicheskiy-it-audit-malogo-biznesa-chto-proveryaem-skolko-stoit-2027', heroIcon: 'ph-fill ph-magnifying-glass', category: 'expert', readingMinutes: 9,
    ctaInternal: SV('it-audit', 'Заказать технический аудит'),
    title: 'Технический ИТ-аудит для малого бизнеса: что проверяют и сколько стоит',
    metaTitle: 'Технический ИТ-аудит малого бизнеса: что входит и цена',
    metaDescription: 'Что входит в технический ИТ-аудит малого бизнеса: доступы, копии, 1С, CRM, сайт, безопасность. Что получите на выходе, сроки и цена от 50 000 ₽.',
    excerpt: 'Аудит вынимает картину ИТ из головы одного человека и кладёт на бумагу. Рассказываю, какие восемь областей проверяю, что получаете на выходе (отчёт, приоритеты, смета), сколько это стоит и что подготовить.',
    tags: ['технический аудит', 'ИТ-аудит', 'малый бизнес', 'резервные копии', 'доступы', '1С'],
    relatedSlugs: ['it-podryadchik-kak-vrach-diagnostika-2026', 'kto-vladeet-saytom-dannymi-akkauntami-2026', 'kak-ne-stat-zalozhnikom-podryadchika-dostupy-repozitoriy-dokumentaciya-2026', 'rezervnoe-kopirovanie-1c-2026'] }),

  E({ slug: 'edinaya-shema-magazin-1s-marketpleysy-sklad-byudzhet-2027', heroIcon: 'ph-fill ph-flow-arrow', category: 'sales', readingMinutes: 9,
    ctaInternal: P('integraciya-sistem', 'Связать магазин, 1С и маркетплейсы'),
    title: 'Магазин, 1С, маркетплейсы и склад: единая схема и бюджет',
    metaTitle: 'Магазин, 1С, маркетплейсы и склад: схема и бюджет',
    metaDescription: 'Как связать сайт, 1С, маркетплейсы и склад в одну схему остатков и заказов: где ломается, этапы, бюджет суммой позиций от 65 000 ₽ и что платится отдельно.',
    excerpt: 'Магазин торгует через сайт, маркетплейсы и склад, а остатки сверяют в Excel. Показываю схему, где у каждого вида данных один хозяин, пять мест, где она рвётся, этапы запуска и бюджет суммой позиций прайса.',
    tags: ['интеграция 1С', 'маркетплейсы', 'остатки', 'склад', 'интернет-магазин', 'бюджет'],
    relatedSlugs: ['ostatki-na-wb-ozon-ym-iz-odnoy-1c-2026', 'zakazy-s-marketpleysov-v-uchet-2026', 'gotovyy-modul-1c-dlya-marketpleysov-ili-svoya-integraciya-2026', 'sklad-i-tsd-dlya-magazina-na-wildberries-i-ozon-2027'] }),

];
