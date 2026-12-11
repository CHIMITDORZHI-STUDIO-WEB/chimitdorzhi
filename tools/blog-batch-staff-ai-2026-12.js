// Статьи про внутреннего ИИ-помощника и внедрение ИИ в команде (серия «ИИ для команды», 10.12.2026).
// Бюджеты складываются из позиций tools/prices-data.js, лицензии и токены третьих сторон считаются отдельно.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-10';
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

  E({ slug: 'vnutrenniy-ii-pomoshchnik-dlya-sotrudnikov-reglamenty-1s-crm-2027', heroIcon: 'ph-fill ph-brain', readingMinutes: 9,
    ctaInternal: SV('it-audit', 'Заказать технический аудит перед внедрением'),
    title: 'Внутренний ИИ-помощник для сотрудников: регламенты, 1С, CRM',
    metaTitle: 'Внутренний ИИ-помощник для сотрудников: 1С, CRM, регламенты',
    metaDescription: 'Как собрать ИИ-помощника для сотрудников по регламентам, 1С и CRM: права по ролям, свой сервер или облако, 152-ФЗ, проверка ответов и бюджет по позициям.',
    excerpt: 'Помощник отвечает новичкам по регламентам, ищет цифры в 1С и карточки в CRM. Разбираю права по ролям, где держать данные, что проверить по 152-ФЗ, как тестировать ответы и сколько это стоит по позициям прайса.',
    tags: ['ИИ-помощник', 'регламенты', '1С', 'CRM', '152-ФЗ', 'база знаний'],
    relatedSlugs: ['reglament-v-vide-bota-pomoshchnika-2026', 'ii-assistent-po-dannym-1c-2026', 'pipeshub-kontekstnyj-sloj-znanij-kompanii-dlya-ii-agentov-s-pravami-dostupa-2026', 'onboarding-novichka-s-nastavnikom-2026'] }),

  E({ slug: 'vnedrenie-ii-v-komande-bez-sabotazha-obuchenie-na-odin-den-2027', heroIcon: 'ph-fill ph-graduation-cap', category: 'expert', readingMinutes: 9,
    ctaInternal: SV('corporate-ai-training', 'Заказать обучение команды работе с ИИ'),
    title: 'Как внедрить ИИ в команде без саботажа: обучение на один день',
    metaTitle: 'Внедрение ИИ в команде без саботажа: обучение за день',
    metaDescription: 'Как внедрить ИИ в команде без сопротивления: правила использования, пилот на одном отделе, метрики и программа однодневного обучения по часам, цена от 80 000 ₽.',
    excerpt: 'Сопротивление сотрудников при внедрении ИИ почти всегда тихое. Показываю причины, правила и запрет на данные, пилот на одном отделе, метрики и программу обучения на один день по часам с ценой по моему прайсу.',
    tags: ['внедрение ИИ', 'обучение сотрудников', 'сопротивление', 'пилот', 'правила использования ИИ'],
    relatedSlugs: ['obuchit-sotrudnikov-rabotat-s-ii-2026', 'pochemu-vnedreniya-ii-provalyivayutsya-2026', 'bezopasnyy-ii-v-kompanii-2026', 's-chego-nachat-vnedrenie-ii-2026'] }),

];
