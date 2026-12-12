// Статьи: сайт и бот для турагентства по Китаю; партнёрская сеть 50/50 и учёт в CRM (08.12.2026).
// Каждая заканчивается разделом «как я работаю и что нужно от вас» и ссылками на существующие материалы.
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

  E({ slug: 'sayt-i-bot-dlya-turagentstva-tury-v-kitay-2027', heroIcon: 'ph-fill ph-airplane-tilt', category: 'industries', readingMinutes: 9,
    ctaInternal: P('crm-turagentstvo', 'CRM для турагентства'),
    title: 'Сайт и бот для турагентства: туры в Китай, каталог и заявки',
    metaTitle: 'Сайт и бот для турагентства по Китаю: цена и состав',
    metaDescription: 'Сайт и бот для турагентства, которое продаёт Китай: каталог туров, калькулятор, заявки в мессенджере, документы туриста, безвиз с датой проверки, CRM и бюджет.',
    excerpt: 'Что нужно агентству по Китаю: каталог по направлениям, расчёт стоимости, бот, чек-лист документов и CRM. Правила въезда проверены по первоисточникам на 8 декабря 2026, бюджет сложен из прайса.',
    tags: ['турагентство', 'туры в Китай', 'бот в мессенджере', 'CRM', 'сайт турфирмы'],
    relatedSlugs: ['it-dlya-turagentstva-2026', 'bronirovanie-ekskursiy-turov-2026', 'sayt-turagentstva-obyazatelnaya-informaciya-2026', 'vizovyy-bot-telegram-crm-keys-2026'] }),

  E({ slug: 'partnerskaya-set-50-50-kak-delit-dohod-i-vesti-uchet-v-crm-2027', heroIcon: 'ph-fill ph-handshake', category: 'sales', readingMinutes: 9,
    ctaInternal: P('partnerskiy-treking-prodazh', 'Партнёрский трекинг продаж'),
    title: 'Партнёрская сеть 50/50: как делить доход и вести учёт в CRM',
    metaTitle: 'Партнёрская сеть 50/50: деление дохода и учёт в CRM',
    metaDescription: 'Как делить доход в партнёрской сети 50/50: четыре схемы, кто принимает деньги, поля сделки в CRM, кабинет партнёра, сверка и налоги в общих чертах.',
    excerpt: 'Схема 50/50 работает, когда на вопросы «кто привёл», «кто принял деньги» и «от чего считать долю» есть поля в CRM. Разбираю четыре схемы, учёт, сверку и налоги в общих чертах.',
    tags: ['партнёрская сеть', '50/50', 'CRM', 'учёт выплат', 'партнёры'],
    relatedSlugs: ['audit-brenda-partnerskaya-set-keys-2026', 'lichnyy-kabinet-partnera-2026', 'uchet-partnerskih-vyplat-2026', 'vyplaty-partneram-i-referalam-uchet-sroki-nalogi-2026'] }),

];
