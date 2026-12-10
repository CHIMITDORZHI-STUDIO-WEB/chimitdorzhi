// Статьи для русскоязычных предпринимателей в ОАЭ (декабрь 2026): автоматизация малого бизнеса и персональные данные PDPL.
// Цены услуг из tools/prices-data.js, лицензии и сообщения третьих сторон отдельной строкой с датой проверки.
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

  E({ slug: 'avtomatizaciya-malogo-biznesa-v-dubae-whatsapp-crm-ii-agent-2026', heroIcon: 'ph-fill ph-chats-circle', readingMinutes: 10,
    ctaInternal: SV('it-audit', 'Заказать технический аудит'),
    title: 'Автоматизация малого бизнеса в Дубае: WhatsApp (Ватсап), CRM, ИИ',
    metaTitle: 'Автоматизация бизнеса в Дубае: WhatsApp (Ватсап), CRM, ИИ',
    metaDescription: 'С чего начать автоматизацию малого бизнеса в Дубае: бот в WhatsApp и Telegram, CRM, учёт, ИИ-агент. Бюджет по позициям прайса, этапы и что нужно от вас.',
    excerpt: 'Клиенты пишут в WhatsApp и Telegram, а заказы собираются в Excel. Разбираю порядок внедрения для бизнеса в Дубае: заявки, CRM, учёт, ИИ-агент, три варианта бюджета по позициям моего прайса и проверенные условия WhatsApp Business.',
    tags: ['Дубай', 'ОАЭ', 'WhatsApp', 'CRM', 'ИИ-агент', 'автоматизация'],
    relatedSlugs: ['crm-dlya-malogo-biznesa-2026', 'ai-agenty-vs-chatboty-2027', 'uchet-dlya-buhfirmy-v-dubae-bot-pwa-keys-2026', 'sayt-dlya-biznesa-v-oae-yazyki-oplata-domen-zakon-2026'] }),

  E({ slug: 'pdpl-oae-perepiska-s-klientami-bot-crm-personalnye-dannye-2026', heroIcon: 'ph-fill ph-shield-check', category: 'expert', readingMinutes: 10,
    ctaInternal: SV('it-audit', 'Проверить, какие данные собирают бот и CRM'),
    title: 'Персональные данные в ОАЭ (PDPL): переписка с клиентами, бот и CRM',
    metaTitle: 'PDPL в ОАЭ: переписка с клиентами, бот и CRM',
    metaDescription: 'Что известно о законе ОАЭ о персональных данных (PDPL, 45/2021) для бота и CRM: что подтверждено, что нет, согласие, доступы, ИИ-модель и чек-лист на 2 недели.',
    excerpt: 'Бот в WhatsApp и CRM собирают имена, телефоны и переписку. Разбираю по первоисточникам и обзорам юристов, что про PDPL подтверждено, чего проверить не удалось, и какие настройки нужны боту, CRM и ИИ-агенту.',
    tags: ['ОАЭ', 'PDPL', 'персональные данные', 'WhatsApp', 'CRM', 'ИИ-агент'],
    relatedSlugs: ['sayt-dlya-biznesa-v-oae-yazyki-oplata-domen-zakon-2026', '152-fz-dlya-chat-botov-i-messendzherov-2026', 'bezopasnyy-dostup-ii-agenta-k-baze-2026', 'zayavki-iz-whatsapp-i-lichnyh-soobshcheniy-v-sistemu-2026'] }),

];
