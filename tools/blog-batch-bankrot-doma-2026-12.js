// Статьи под заказчиков: юрфирма по банкротству физлиц и строительство домов под ключ (декабрь 2026).
// Бюджеты складываются из позиций tools/prices-data.js, лицензии и платежи третьим сторонам считаются отдельно.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-10';
const S = 'https://chimitdorzhi.tech';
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

  E({ slug: 'sayt-i-crm-dlya-yurfirmy-po-bankrotstvu-fizlic-2026', heroIcon: 'ph-fill ph-scales', category: 'industries', readingMinutes: 10,
    ctaInternal: SV('it-audit', 'Заказать технический аудит'),
    title: 'Сайт и CRM для юрфирмы по банкротству физлиц: заявки и этапы',
    metaTitle: 'Сайт и CRM для юрфирмы по банкротству физлиц: бюджет',
    metaDescription: 'Сайт и CRM для фирмы по банкротству граждан: заявки с рекламы, этапы дела, документы, напоминания о платежах и заседаниях, правила рекламы с 2026 года, бюджет.',
    excerpt: 'Как собрать сайт, CRM и кабинет клиента для юридической фирмы по банкротству граждан: заявки с источником, этапы дела, документы, напоминания, требования к рекламе с 1 января 2026 и 152-ФЗ, бюджет по прайсу. Без юридических выводов.',
    tags: ['банкротство физлиц', 'CRM для юристов', 'сайт юридической фирмы', 'реклама юридических услуг', '152-ФЗ'],
    relatedSlugs: ['sayt-dlya-yurista-2026', 'it-dlya-yuridicheskoy-firmy-2026', 'kabinet-klienta-buhgalterskoy-i-yuridicheskoy-firmy-2026', 'vitrina-max-yurfirma-bankrotstvo-predlozhenie-keys-2026'] }),

  E({ slug: 'karkasnye-doma-pod-klyuch-sayt-kalkulyator-crm-po-etapam-2026', heroIcon: 'ph-fill ph-house-line', category: 'industries', readingMinutes: 10,
    ctaInternal: SV('it-audit', 'Заказать технический аудит'),
    title: 'Каркасные дома под ключ: сайт, калькулятор и CRM по этапам стройки',
    metaTitle: 'Каркасные дома под ключ: сайт, калькулятор, CRM',
    metaDescription: 'Сайт, калькулятор и CRM для строительства каркасных и жилых домов под ключ: комплектации, этапы и оплата, эскроу, фотоотчёты, смета, бюджет по прайсу.',
    excerpt: 'Что нужно строителю домов под ключ: каталог проектов с комплектациями, калькулятор с честным диапазоном цены, CRM по этапам стройки, фотоотчёты клиенту, смета версиями и два режима расчётов, включая эскроу. Бюджет по моему прайсу.',
    tags: ['каркасные дома', 'калькулятор стоимости дома', 'CRM для строительной компании', 'оплата по этапам', 'эскроу ИЖС'],
    relatedSlugs: ['crm-dlya-stroitelnoy-kompanii-chto-vnutri-i-cena-2026', 'konfigurator-bani-doma-brusa-2026', 'kalkulyator-krovli-2026', 'oplata-etapami-chestnee-predoplaty-2026'] }),

];
