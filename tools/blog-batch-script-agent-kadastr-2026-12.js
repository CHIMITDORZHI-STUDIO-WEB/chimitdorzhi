// Статьи про вертикальное монгольское письмо, личного ИИ-агента и кадастр с геодезией (серия «10.12», 10.12.2026).
// Каждая заканчивается разделом «как я работаю и что нужно от вас» и ссылками на существующие материалы.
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

  E({ slug: 'vertikalnoe-mongolskoe-pismo-na-sayte-shrifty-centrovka-2027', heroIcon: 'ph-fill ph-translate', category: 'development', readingMinutes: 9,
    ctaInternal: SV('it-audit', 'Заказать проверку вёрстки'),
    title: 'Вертикальное монгольское письмо на сайте: шрифты, центровка, пиксели',
    metaTitle: 'Монгольское письмо на сайте: шрифты и центровка',
    metaDescription: 'Как вывести вертикальное монгольское письмо (Юникод U+1800-18AF) на сайте: writing-mode, шрифты, перенос, ошибки браузеров и проверка центровки по пикселям.',
    excerpt: 'Вертикальное монгольское письмо выводится обычным текстом, но шрифт, пробелы, формы и центровка букв дают сбои. Разбираю по W3C и MDN, где ломается, и показываю свою проверку по пикселям.',
    tags: ['монгольское письмо', 'вертикальный текст', 'writing-mode', 'Юникод', 'шрифты'],
    relatedSlugs: ['raspoznavanie-staromongolskogo-teksta-keys-2026', 'sayt-i-bot-na-buryatskom-i-russkom-2027', 'torgovlya-s-mongoliey-sayt-bot-na-mongolskom-2027', 'karta-buryatskih-rodoslovnyh-istoricheskie-sloi-keys-2026'] }),

  E({ slug: 'lichnyy-ii-agent-predprinimatelya-chto-delegirovat-2027', heroIcon: 'ph-fill ph-robot', category: 'expert', readingMinutes: 9,
    ctaInternal: SV('it-audit', 'Заказать технический аудит'),
    title: 'Личный ИИ-агент предпринимателя: что делегировать, а что нет',
    metaTitle: 'Личный ИИ-агент предпринимателя: что отдать, что нет',
    metaDescription: 'Что отдать личному ИИ-агенту: почта, календарь, напоминания, ответы клиентам, сводки. Границы, доступы, защита от атак через письма и подтверждение человеком.',
    excerpt: 'Личный агент читает вашу почту и пишет от вашего имени. Делю задачи на три группы: отдать сразу, отдать с подтверждением, не отдавать. Опираюсь на свой агент, документы OWASP и права Gmail API.',
    tags: ['ИИ-агент', 'личный помощник', 'делегирование', 'безопасность', 'почта и календарь'],
    relatedSlugs: ['ai-agenty-vs-chatboty-2027', 'granica-avtonomnosti-ii-agenta-2026', 'ai-assistent-telegram-business-2027', 'bezopasnost-ii-agentov-ataki-cherez-pismo-i-poisk-kiberimmunitet-2026'] }),

  E({ slug: 'kadastr-i-geodeziya-zayavki-vyezdy-uchet-rabot-2027', heroIcon: 'ph-fill ph-map-trifold', category: 'industries', readingMinutes: 9,
    ctaInternal: SV('it-audit', 'Заказать технический аудит'),
    title: 'Кадастр и геодезия: заявки, выезды и учёт работ в CRM и боте',
    metaTitle: 'Кадастр и геодезия: заявки, выезды, учёт работ',
    metaDescription: 'CRM и бот для кадастрового инженера и геодезиста: заявка, договор со сметой, выезд, объём работ, документы, оплата. Нормы закона для учёта и бюджет по прайсу.',
    excerpt: 'Заявка, смета, выезд, объём работ, подача и оплата живут в пяти местах. Показываю карточку заказа для кадастрового инженера и геодезиста, нормы закона, которые влияют на поля, и честно: проекта по кадастру в портфолио нет.',
    tags: ['кадастровый инженер', 'геодезия', 'CRM', 'выездные работы', 'учёт работ'],
    relatedSlugs: ['geodezisty-vyezdy-chertezhi-akty-2026', 'notarius-kadastr-ochered-dokumenty-2026', 'raspisanie-vyezdnyh-masterov-2026', 'smeta-protiv-fakta-gde-podryadchik-teryaet-marzhu-2026'] }),

];
