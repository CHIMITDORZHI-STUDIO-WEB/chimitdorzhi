// Статья про агрегаторы ИИ-моделей (единый API к нескольким нейросетям), партия 11.12.2026.
// Бюджет складывается из позиций tools/prices-data.js, токены и сервер оплачиваются поставщику отдельно.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-11';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-robot', label: 'ИИ-агенты и боты для заявок и рутины' },
  { icon: 'ph-fill ph-arrows-split', label: 'Слой провайдеров: смена модели без переписывания бота' },
  { icon: 'ph-fill ph-graphics-card', label: 'Своя модель на сервере компании' },
  { icon: 'ph-fill ph-shield-check', label: 'Защита данных и 152-ФЗ' },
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

  E({ slug: 'agregatory-ii-modeley-edinyy-api-riski-152-fz-2026', heroIcon: 'ph-fill ph-arrows-split', category: 'expert', readingMinutes: 10,
    ctaInternal: P('ii-agent-dlya-biznesa-kabinet', 'ИИ-агент для бизнеса: разбор задачи и смета'),
    title: 'Агрегаторы нейросетей с одним API: дешевле ли, риски, 152-ФЗ',
    metaTitle: 'Агрегатор нейросетей для бизнеса: цена, риски, 152-ФЗ',
    metaDescription: 'Агрегатор нейросетей с одним ключом к десяткам моделей: откуда скидка, кто видит данные, блокировки, акты, 152-ФЗ и статья 12, когда нужна своя модель.',
    excerpt: 'Один ключ к десяткам моделей удобен для тестов и маршрутизации, но через агрегатор все тексты проходят ещё через одну компанию. Разбираю, откуда скидка, какие риски с данными, документами и блокировкой, что требует статья 12 закона 152-ФЗ и когда лучше российская платформа или своя модель.',
    tags: ['агрегатор нейросетей', 'OpenRouter', 'API', 'ИИ-агенты', '152-ФЗ', 'трансграничная передача'],
    relatedSlugs: ['api-chatgpt-v-rossii-dlya-biznesa-riski-posrednikov-2026', 'kak-udeshevit-ii-agenta-marshrutizaciya-modeley-2026', 'kitayskie-ii-modeli-v-rossiyskoy-kompanii-qwen-deepseek-2026', 'skolko-stoyat-tokeny-ii-agenta-2026'] }),

];
