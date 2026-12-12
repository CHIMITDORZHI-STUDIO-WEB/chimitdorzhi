// Две статьи под заказчиков (08.12.2026): ИИ-помощник бухгалтера в ОАЭ и ИИ-менеджер салона красоты в мессенджере.
// Бюджеты складываются из позиций tools/prices-data.js, лицензии и ИИ-API третьих сторон считаются отдельно.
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

  E({ slug: 'ii-pomoshchnik-buhgaltera-v-oae-chto-poruchit-2027', heroIcon: 'ph-fill ph-receipt', category: 'expert', readingMinutes: 10,
    ctaInternal: SV('it-audit', 'Заказать технический аудит'),
    title: 'ИИ-помощник бухгалтера в ОАЭ: что можно поручить, а что нет',
    metaTitle: 'ИИ-помощник бухгалтера в ОАЭ: что можно поручить',
    metaDescription: 'Что отдать ИИ в бухгалтерии ОАЭ: чеки, счета, сверка, данные для VAT, переписка на русском и английском. Чего нельзя, где хранить данные, бюджет по прайсу.',
    excerpt: 'Разбор счетов и чеков, сверка с выпиской, данные для VAT и ответы клиентам на двух языках ИИ берёт на себя. Налоговые решения и подачу декларации оставляют человеку. Рассказываю, как это устроено у меня для бухфирмы в Дубае.',
    tags: ['ИИ', 'бухгалтерия', 'ОАЭ', 'VAT', 'учёт'],
    relatedSlugs: ['uchet-dlya-buhfirmy-v-dubae-bot-pwa-keys-2026', 'nds-i-elektronnye-scheta-v-oae-e-invoicing-2026', 'pdpl-oae-perepiska-s-klientami-bot-crm-personalnye-dannye-2026', 'ai-pomoshchnik-buhgaltera-2026'] }),

  E({ slug: 'ii-menedzher-salona-krasoty-v-messendzhere-granicy-2027', heroIcon: 'ph-fill ph-scissors', category: 'industries', readingMinutes: 10,
    ctaInternal: P('zapis-salon-krasoty', 'ИИ-менеджер и запись для салона красоты'),
    title: 'ИИ-менеджер салона красоты в мессенджере: границы и обучение',
    metaTitle: 'ИИ-менеджер салона красоты в мессенджере: как внедрить',
    metaDescription: 'ИИ отвечает как администратор салона: цены, окна, предоплата, перенос. Когда передать человеку, как не дать сказать лишнего, как учить и проверять. Бюджет.',
    excerpt: 'ИИ-менеджер отвечает клиентам салона ночью и днём, записывает и переносит. Показываю, когда он обязан передать диалог человеку, как не дать ему назвать лишнее, чем его кормить и как проверять ответы.',
    tags: ['ИИ-менеджер', 'салон красоты', 'мессенджер', 'запись клиентов', 'Telegram'],
    relatedSlugs: ['kp-ii-administrator-zapis-keys-2026', 'administrator-ili-bot-2026', 'ii-assistent-oshibsya-pri-klientah-pervye-sutki-2026', 'onlayn-zapis-salon-krasoty-keys-2026'] }),

];
