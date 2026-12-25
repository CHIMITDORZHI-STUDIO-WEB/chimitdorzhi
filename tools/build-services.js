// Generates landing pages for every service, the catalog page,
// the homepage services-grid snippet, and the sitemap.
//
// Usage: node tools/build-services.js
//
// Re-run any time tools/services-data.js changes.

const fs = require('fs');
const { clampTitle, clampDesc } = require("./meta-clamp.js");
const path = require('path');
const { categories, services } = require('./services-data');
const { i18nServices, i18nUi } = require('./services-i18n-source');
const OFFERS = require('./offers-data.js');
const { METRIKA, GOALS, maxBtn } = require('./metrika-snippet.js');
const { casesSection } = require('./related-cases-html.js');
const { unique, uniqueSection } = require('./services-unique-load.js');
// Маркировка запрещённых/заблокированных в РФ площадок: метки «*»/«**» в видимом тексте <main> и сноска внизу
const RP = require('./restricted-platforms.js');
// Разделы «Как проходит работа», «Что входит в цену», «Сроки» (данные: services-extra.js)
let EXTRA = {};
try { EXTRA = require('./services-extra.js'); } catch (e) { EXTRA = {}; }
const PRICE_IDS = new Set(require('./prices-data.js').map((p) => p.id));

// Карта: услуга (slug) → готовое предложение (slug). Связывает каталог услуг с предложениями.
const SERVICE_OFFER = {
  'telegram-bots': 'bot-dlya-biznesa',
  'ai-agents': 'ai-konsultant',
  'rag-systems': 'baza-znaniy-ai',
  'business-automation': 'cifrovizaciya-pod-klyuch',
  'web-development': 'bystryy-start-sayt',
  'cybersecurity': '152-fz-pod-klyuch',
  'rkn-audit': '152-fz-pod-klyuch',
  'digital-marketing': 'programma-loyalnosti',
  'clinics-digitalization': 'it-stomatologiya',
  'cto-as-a-service': 'cto-as-a-service',
  'russian-stack-migration': 'importozameshchenie-infrastruktura',
  'it-infrastructure': 'importozameshchenie-infrastruktura',
  'hr-team-management': 'hr-bot-podbor',
  'voice-ai': 'golosovoy-ai-bot',
  'business-analytics-unit-economics': 'dashboard-rukovoditelya',
  'china-it': 'marketplace-pod-nishu',
  'mobile-apps': 'bystryy-start-sayt',
};

function serviceOfferBlock(svc) {
  const offerSlug = SERVICE_OFFER[svc.s];
  if (!offerSlug) return '';
  const o = OFFERS.find((x) => x.slug === offerSlug && x.published !== false);
  if (!o) return '';
  return `
        <section class="section section-tight">
            <div class="container">
                <a class="blog-offer-cta" href="/predlozheniya/${o.slug}/">
                    <span class="blog-offer-cta-body">
                        <span class="blog-offer-cta-eyebrow">Готовое решение под ключ</span>
                        <span class="blog-offer-cta-title">${esc(o.title)}</span>
                        <span class="blog-offer-cta-price">${esc(o.priceFrom)} · перейти к предложению</span>
                    </span>
                    <span class="btn btn-accent"><i class="ph ph-arrow-right"></i> Смотреть решение</span>
                </a>
            </div>
        </section>`;
}

const SITE = 'https://chimitdorzhi.tech';
const ROOT = path.resolve(__dirname, '..');
const OUT_SERVICES = path.join(ROOT, 'services');
const OUT_SITEMAP = path.join(ROOT, 'sitemap.xml');
const OUT_SNIPPET = path.join(ROOT, 'tools', 'services-snippet.html');
const OUT_I18N = path.join(ROOT, 'services-i18n.js');

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const jsonEsc = (s) => String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"');

const byCategory = (cat) => services.filter((x) => x.c === cat);
const findBySlug = (slug) => services.find((x) => x.s === slug);

// ---------- shared head/nav/footer for sub-pages ----------

function head({ title, description, keywords, canonical, ogImage = `${SITE}/hero-photo.webp` }) {
  title = clampTitle(title); description = clampDesc(description);
  return `<!DOCTYPE html>
<html lang="ru" data-theme="dark" data-lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}">
    <meta name="keywords" content="${esc(keywords)}">
    <meta name="author" content="Дарижапов Чимитдоржи">
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
    <meta name="theme-color" content="#f4f1ea">
    <link rel="canonical" href="${canonical}">
    <link rel="alternate" hreflang="ru" href="${canonical}">
    <link rel="alternate" hreflang="x-default" href="${canonical}">

    <meta property="og:type" content="website">
    <meta property="og:url" content="${canonical}">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:image" content="${ogImage}">
    <meta property="og:locale" content="ru_RU">
    <meta property="og:site_name" content="CHIMITDORZHI.TECH">

    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(title)}">
    <meta name="twitter:description" content="${esc(description)}">
    <meta name="twitter:image" content="${ogImage}">

    <link rel="icon" href="/favicon.svg?v=6" type="image/svg+xml">
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png?v=6">
    <link rel="icon" type="image/png" sizes="120x120" href="/favicon-120.png?v=6">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=6">
    <link rel="preload" href="/assets/fonts/manrope-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="/assets/phosphor/regular.css" media="print" onload="this.media='all'">
    <link rel="stylesheet" href="/assets/phosphor/fill.css" media="print" onload="this.media='all'">
    <noscript>
        <link rel="stylesheet" href="/assets/phosphor/regular.css">
        <link rel="stylesheet" href="/assets/phosphor/fill.css">
    </noscript>
    <link rel="stylesheet" href="/style.css?v=79">
`;
}

const navbar = require('./navbar.js');

function footer() {
  return `<footer id="contact" class="footer">
    <div class="container footer-inner">
        <div class="footer-cta">
            <span class="section-label" data-i18n="footer.label">КОНТАКТ</span>
            <h2 data-i18n="footer.h1">ЕСТЬ ЗАДАЧА?</h2>
            <h2 class="text-gradient" data-i18n="footer.h2">ДАВАЙТЕ РЕШИМ.</h2>
            <div class="footer-actions">
                <a href="https://t.me/chimitdorzhi" target="_blank" class="btn btn-accent"><i class="ph ph-telegram-logo"></i> Telegram</a>
                ${maxBtn()}
                <a href="mailto:chimitdorzhi26@gmail.com" class="btn btn-ghost">chimitdorzhi26@gmail.com</a>
                <a href="tel:+971563369591" class="btn btn-ghost"><i class="ph ph-phone"></i> +971 56 336 9591</a>
            </div>
        </div>
        <div class="footer-bottom">
            <p class="footer-copy">&copy; 2026 <span data-i18n="footer.copy">Дарижапов Чимитдоржи. Все права защищены.</span></p>
            <div class="footer-legal">
                <p class="footer-legal-name" data-i18n="footer.legal_name">RA Standard - F.Z.E</p>
                <p class="footer-legal-details">
                    <span data-i18n="footer.legal_licence">Лицензия 57033</span><span> · </span><span data-i18n="footer.legal_authority">Free Zones Authority of Ajman</span>
                </p>
                <p class="footer-legal-details" data-i18n="footer.legal_address">Эмират Аджман, ОАЭ</p>
            </div>
            <div class="footer-links">
                <a href="/cases/" class="footer-policy-link">Кейсы</a>
                <span class="footer-legal-sep"> · </span>
                <a href="/blog/" class="footer-policy-link">Блог</a>
                <span class="footer-legal-sep"> · </span>
                <a href="/privacy_policy.html" class="footer-policy-link" data-i18n="footer.privacy">Политика конфиденциальности</a>
                <span class="footer-legal-sep"> · </span>
                <a href="/oferta.html" class="footer-policy-link" data-i18n="footer.oferta">Публичная оферта</a>
                <span class="footer-legal-sep"> · </span>
                <a href="/terms.html" class="footer-policy-link" data-i18n="footer.terms">Пользовательское соглашение</a>
            </div>
        </div>
    </div>
</footer>
<script src="/i18n.js?v=44" defer></script>
<script src="/services-i18n.js?v=44" defer></script>
<script src="/script.js?v=41" defer></script>
<script src="/search-widget.js?v=1" defer></script>`;
}

// ---------- service card (used in homepage grid + catalog + related) ----------

function tagsHtml(tags) {
  return `<div class="svc-tags">${tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>`;
}

function homeCard(svc) {
  const k = `svc.${svc.s}`;
  return `<a href="${svc.moved || `/services/${svc.s}/`}" class="svc-card svc-card-link" data-category="${svc.c}">
    <div class="svc-icon ${svc.ic}"><i class="ph ph-${svc.pi}"></i></div>
    <h3 data-i18n="${k}.n">${esc(svc.n)}</h3>
    <p data-i18n="${k}.d">${esc(svc.d)}</p>
    <div class="svc-price" data-i18n="${k}.pt">${esc(svc.pt)}</div>
    ${tagsHtml(svc.tg)}
    <span class="svc-link"><span data-i18n="svc.link">Подробнее</span> <i class="ph ph-arrow-right"></i></span>
</a>`;
}

// ---------- per-service landing page ----------

function serviceJsonLd(svc, url) {
  const today = new Date().toISOString().slice(0, 10);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: svc.n,
    description: svc.d,
    provider: {
      '@type': 'Person',
      name: 'Чимитдоржи Дарижапов',
      url: SITE,
      telephone: '+971 56 336 9591',
      email: 'chimitdorzhi26@gmail.com',
    },
    areaServed: ['Россия', 'Чита', 'Москва'],
    offers: {
      '@type': 'Offer',
      price: String(svc.p),
      priceCurrency: 'RUB',
    },
    url,
    datePublished: '2026-04-15',
    dateModified: today,
  };
  return JSON.stringify(ld, null, 2);
}

function breadcrumbJsonLd(svc, url) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Главная', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Услуги', item: `${SITE}/services/` },
      { '@type': 'ListItem', position: 3, name: svc.n, item: url },
    ],
  };
  return JSON.stringify(ld, null, 2);
}

function relatedSection(svc) {
  const related = (svc.r || []).map(findBySlug).filter(Boolean);
  if (!related.length) return '';
  return `<section class="section">
    <div class="container">
        <div class="section-header"><span class="section-label" data-i18n="svc.related.label">СВЯЗАННЫЕ УСЛУГИ</span></div>
        <div class="services-grid">${related.map(homeCard).join('\n')}</div>
    </div>
</section>`;
}

const TIMELINE = {
  development:    'обычно от 1 до 6 недель в зависимости от объёма',
  ai:            'обычно 2–6 недель в зависимости от сложности',
  business:      'от нескольких дней до месяца',
  security:      'аудит — 1–2 недели, внедрение — по объёму',
  infrastructure:'от нескольких дней до 2–3 недель',
  industry:      'от 2 до 8 недель в зависимости от масштаба',
  education:     'обычно 2–4 недели',
  media:         'обычно 1–3 недели',
  innovation:    'обсуждается индивидуально под задачу',
};

function faqForService(svc) {
  const nameLower = /^[A-ZА-ЯЁ]{2}|^[A-Z]/.test(svc.n) ? svc.n : svc.n.charAt(0).toLowerCase() + svc.n.slice(1);
  const time = TIMELINE[svc.c] || 'обсуждается индивидуально под задачу';
  const priceA = (svc.pf && svc.pf.length)
    ? `Стоимость: ${svc.pt}. Финальная цена зависит от: ${svc.pf.join(', ')}. Точную смету дам после короткого разговора о задаче.`
    : `Стоимость: ${svc.pt}. Точную смету дам после короткого разговора о задаче.`;
  const u = unique(svc.s);
  if (u && (u.faq || []).length) return [{ q: `Сколько стоит ${nameLower}?`, a: priceA }, ...u.faq];
  return [
    { q: `Сколько стоит ${nameLower}?`, a: priceA },
    { q: `Сколько времени занимает работа?`, a: `Сроки — ${time}. После обсуждения задачи я называю конкретные сроки и фиксирую их в договоре.` },
    { q: `Вы работаете удалённо? В каком городе?`, a: `Да, работаю удалённо по всему миру. Компания зарегистрирована в ОАЭ, личные встречи — по договорённости, всё остальное онлайн.` },
    { q: `Как заказать и с чего начать?`, a: `Напишите в Telegram или позвоните. Обсудим задачу, я задам уточняющие вопросы и пришлю смету и сроки. Работаю по договору.` },
    { q: `Всё ли будет по закону (152-ФЗ)?`, a: `Да. Решения проектирую с учётом 152-ФЗ: данные хранятся в РФ, есть согласия и политика обработки. При необходимости проведу отдельный аудит.` },
  ];
}

function faqSection(svc) {
  const pairs = faqForService(svc);
  return `<section class="section section-tight">
    <div class="container">
        <h2 class="service-h2">Частые вопросы</h2>
        <div class="service-faq">
            ${pairs.map(p => `<details class="service-faq-item">
                <summary>${esc(p.q)}</summary>
                <p>${esc(p.a)}</p>
            </details>`).join('\n            ')}
        </div>
    </div>
</section>`;
}

function faqJsonLd(svc) {
  const pairs = faqForService(svc);
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pairs.map(p => ({
      '@type': 'Question',
      name: p.q,
      acceptedAnswer: { '@type': 'Answer', text: p.a },
    })),
  }, null, 2);
}

function commercialTitle(svc) {
  // Коммерческий title: «<услуга> — цена <pt>, заказать | автор»
  // ct задаёт свой title под запрос из Вебмастера
  if (svc.ct) return svc.ct;
  return `${svc.n} — цена ${svc.pt}, заказать | Чимитдоржи Дарижапов`;
}

function serviceExtraSection(svc) {
  const x = EXTRA[svc.s];
  if (!x) return '';
  const steps = (x.steps || []).map((t, i) => `<li><strong>${i + 1}.</strong> ${esc(t)}</li>`).join('\n            ');
  const inc = (x.included || []).map((t) => `<li>${esc(t)}</li>`).join('\n            ');
  const notInc = (x.notIncluded || []).length
    ? `<p style="margin-top:16px;color:var(--text-secondary);">Оплачивается отдельно: ${(x.notIncluded || []).map((t) => esc(/^[А-ЯЁA-Z][а-яёa-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t)).join('; ')}.</p>` : '';
  const smeta = x.smeta && PRICE_IDS.has(x.smeta)
    ? ` <a href="/ceny/#p-${esc(x.smeta)}">Посчитать в смете</a>.` : '';
  return `${steps ? `<section class="section section-tight">
    <div class="container">
        <h2 class="service-h2">Как проходит работа</h2>
        <ol class="service-factors">
            ${steps}
        </ol>
    </div>
</section>` : ''}
${inc ? `<section class="section section-tight">
    <div class="container">
        <h2 class="service-h2">Что входит в цену ${esc(svc.pt)}</h2>
        <ul class="service-factors">
            ${inc}
        </ul>
        ${notInc}
    </div>
</section>` : ''}
${x.timeline ? `<section class="section section-tight">
    <div class="container">
        <h2 class="service-h2">Сроки</h2>
        <p style="max-width:820px;line-height:1.6;">${esc(x.timeline)}${smeta}</p>
    </div>
</section>` : ''}`;
}

function pricingFactorsSection(svc) {
  if (!svc.pf || !svc.pf.length) return '';
  return `<section class="section section-tight">
    <div class="container">
        <h2 class="service-h2" data-i18n="svc.factors.h2">От чего зависит стоимость</h2>
        <ul class="service-factors">
            ${svc.pf.map((f) => `<li>${esc(f)}</li>`).join('\n            ')}
        </ul>
    </div>
</section>`;
}

function servicePage(svc) {
  const url = `${SITE}/services/${svc.s}/`;
  const cat = categories[svc.c];
  const k = `svc.${svc.s}`;
  const own = unique(svc.s) || {};
  return `${head({ title: own.title || commercialTitle(svc), description: own.md || svc.md, keywords: svc.mk, canonical: url })}    <script type="application/ld+json">
${serviceJsonLd(svc, url)}
    </script>
    <script type="application/ld+json">
${breadcrumbJsonLd(svc, url)}
    </script>
    <script type="application/ld+json">
${faqJsonLd(svc)}
    </script>
</head>
<body class="wx-shell">
    <div class="noise-overlay"></div>
    <div class="gradient-blob blob-1"></div>
    <div class="gradient-blob blob-2"></div>

    ${navbar({ langSwitcher: true })}

    <main>
        <section class="section service-hero">
            <div class="container">
                <nav class="breadcrumbs" aria-label="Хлебные крошки">
                    <a href="/" data-i18n="svc.crumbs.home">Главная</a>
                    <span class="breadcrumbs-sep">›</span>
                    <a href="/services/" data-i18n="svc.crumbs.services">Услуги</a>
                    <span class="breadcrumbs-sep">›</span>
                    <span aria-current="page" data-i18n="${k}.n">${esc(svc.n)}</span>
                </nav>
                <div class="service-hero-inner">
                    <span class="section-label" data-i18n="svc.filter.${svc.c}">${esc(cat ? cat.label : 'Услуга')}</span>
                    <h1 class="service-h1" data-i18n="${k}.n">${esc(svc.n)}</h1>
                    <p class="service-lead" data-i18n="${k}.d">${esc(svc.d)}</p>
                    <div class="service-price-tag" data-i18n="${k}.pt">${esc(svc.pt)}</div>
                    ${svc.landing ? `<a href="${esc(svc.landing.url)}" target="_blank" rel="noopener" class="service-landing-cta">
                        <i class="ph ph-arrow-up-right"></i>
                        <span>${esc(svc.landing.label || 'Подробный лендинг')} →</span>
                    </a>` : ''}
                    <div class="service-actions">
                        <a href="https://t.me/chimitdorzhi" target="_blank" class="btn btn-accent"><i class="ph ph-telegram-logo"></i> <span data-i18n="svc.cta.tg">Обсудить в Telegram</span></a>
                        ${maxBtn()}
                        <a href="tel:+971563369591" class="btn btn-ghost"><i class="ph ph-phone"></i> <span data-i18n="svc.cta.call">Позвонить</span></a>
                    </div>
                    ${tagsHtml(svc.tg)}
                </div>
            </div>
        </section>

        ${uniqueSection(svc.s)}

        ${serviceExtraSection(svc)}

        ${pricingFactorsSection(svc)}

        ${casesSection('services/' + svc.s, { gridClass: 'services-grid', cardClass: 'svc-card svc-card-link', iconClass: 'svc-icon svc-icon-blue', headingClass: 'service-h2' })}

        ${faqSection(svc)}

        ${serviceOfferBlock(svc)}

        ${relatedSection(svc)}

        <section class="section section-tight">
            <div class="container">
                <p class="legal-disclaimer">
                    <small data-i18n="svc.disclaimerLong">Информация на странице носит справочный характер и не является публичной офертой. Финальная стоимость определяется индивидуально после согласования технического задания.</small>
                </p>
            </div>
        </section>
    </main>

    ${footer()}
<script type="text/javascript">
        (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        var inject=function(){for (var j = 0; j < e.scripts.length; j++) {if (e.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)};
        var go=function(){('requestIdleCallback' in window)?requestIdleCallback(inject,{timeout:5000}):setTimeout(inject,3000)};var run=function(){var c=null;try{c=JSON.parse(localStorage.getItem('cookieConsent'))}catch(_){}if(c&&c.analytics){go()}else{m.addEventListener('cookieConsent',function(ev){if(ev.detail&&ev.detail.analytics)go()})}};
        (e.readyState==='complete')?run():m.addEventListener('load',run);})
        (window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=109281884', 'ym');

        ym(109281884, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", accurateTrackBounce:true, trackLinks:true});
    </script>
${GOALS}</body>
</html>`;
}

// ---------- catalog page (services/index.html) ----------

// Курированный шорт-лист «с чего начинают» — самые востребованные направления.
const POPULAR = ['web-development', 'telegram-bots', 'ai-agents', 'business-automation', 'rkn-audit', 'digital-marketing'];

function featuredBlock() {
  const items = POPULAR.map(findBySlug).filter(Boolean);
  if (!items.length) return '';
  return `<section class="section section-featured">
    <div class="container">
        <div class="section-header">
            <span class="section-label" data-i18n="svc.popular.label">ПОПУЛЯРНОЕ</span>
            <h2 class="section-heading" data-i18n="svc.popular.h2">С чего обычно начинают</h2>
            <p class="section-sub" data-i18n="svc.popular.sub">Шесть самых частых задач. Не нашли своё — ниже полный каталог по направлениям.</p>
        </div>
        <div class="services-grid">${items.map(homeCard).join('\n')}</div>
        <div class="svc-vs">
            <i class="ph ph-info" aria-hidden="true"></i>
            <span data-i18n="svc.vs">Нужен не отдельный навык, а готовый пакет под задачу — сайт + бот + реклама разом?</span>
            <a href="/predlozheniya/" class="svc-vs-link" data-i18n="svc.vs.link">Смотреть Предложения <i class="ph ph-arrow-right" aria-hidden="true"></i></a>
        </div>
    </div>
</section>`;
}

function catalogPage() {
  const url = `${SITE}/services/`;
  const catCount = Object.keys(categories).filter(k => byCategory(k).length).length;
  const groups = Object.entries(categories)
    .sort((a, b) => a[1].order - b[1].order)
    .map(([key, meta]) => {
      const items = byCategory(key);
      if (!items.length) return '';
      return `<section class="section section-tight">
    <div class="container">
        <div class="section-header"><span class="section-label" data-i18n="svc.filter.${key}">${esc(meta.label)}</span></div>
        <div class="services-grid">${items.map(homeCard).join('\n')}</div>
    </div>
</section>`;
    }).join('\n');

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Главная', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Услуги', item: url },
    ],
  };

  return `${head({
    title: 'Каталог услуг — IT, AI, кибербезопасность | Чимитдоржи Дарижапов',
    description: '39 услуг: разработка, AI/ML, кибербезопасность, цифровизация, обучение. Чита, Москва, удалённо.',
    keywords: 'каталог услуг IT, AI разработка, кибербезопасность, цифровизация бизнеса, IT консалтинг Чита',
    canonical: url,
  })}    <script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
    </script>
</head>
<body class="wx-shell">
    <div class="noise-overlay"></div>
    <div class="gradient-blob blob-1"></div>
    <div class="gradient-blob blob-2"></div>

    ${navbar({ langSwitcher: true })}

    <main>
        <section class="section">
            <div class="container">
                <nav class="breadcrumbs" aria-label="Хлебные крошки">
                    <a href="/" data-i18n="svc.crumbs.home">Главная</a>
                    <span class="breadcrumbs-sep">›</span>
                    <span aria-current="page" data-i18n="svc.crumbs.services">Услуги</span>
                </nav>
                <div class="svc-hero-grid">
                    <div class="section-header">
                        <span class="section-label" data-i18n="svc.catalog.label">КАТАЛОГ</span>
                        <h1 class="section-heading" data-i18n="svc.catalog.h1">Услуги</h1>
                        <p class="section-sub" data-i18n="svc.catalog.sub">${services.length} услуг по 8 направлениям: разработка, AI, безопасность, инфраструктура, отрасли, образование, медиа, инновации.</p>
                    </div>
                    <aside class="svc-hero-card">
                        <div class="svc-hero-stats">
                            <div><b>${services.length}</b><span data-i18n="svc.hero.l1">услуг</span></div>
                            <div><b>${catCount}</b><span data-i18n="svc.hero.l2">направлений</span></div>
                            <div><b>16+</b><span data-i18n="proof.years">лет в IT</span></div>
                        </div>
                        <p class="svc-hero-note" data-i18n="svc.hero.note">Не знаете, что выбрать? Опишите задачу — подберу решение и назову вилку по цене и срокам.</p>
                        <div class="svc-hero-cta">
                            <a href="https://t.me/chimitdorzhi" target="_blank" rel="noopener" class="btn btn-accent"><i class="ph ph-telegram-logo" aria-hidden="true"></i> <span data-i18n="hero.cta1">Обсудить задачу</span></a>
                            ${maxBtn()}
                            <a href="/cases/" class="btn btn-ghost"><i class="ph ph-briefcase" aria-hidden="true"></i> <span data-i18n="hero.cta2">Смотреть кейсы</span></a>
                        </div>
                    </aside>
                </div>
            </div>
        </section>

        ${featuredBlock()}

        ${groups}

        <section class="section section-tight">
            <div class="container">
                <p class="legal-disclaimer">
                    <small data-i18n="svc.disclaimer">Информация носит справочный характер и не является публичной офертой. Финальная стоимость определяется индивидуально после согласования ТЗ.</small>
                </p>
            </div>
        </section>
    </main>

    ${footer()}
${METRIKA}</body>
</html>`;
}

// ---------- homepage services snippet ----------

function homeSnippet() {
  const filterButtons = [
    `<button class="filter-btn active" data-category="all" data-i18n="svc.filter.all">Все</button>`,
  ].concat(
    Object.entries(categories)
      .sort((a, b) => a[1].order - b[1].order)
      .map(([k, v]) => `<button class="filter-btn" data-category="${k}" data-i18n="svc.filter.${k}">${esc(v.label)}</button>`),
  ).join('\n                    ');

  const cards = services.map(homeCard).join('\n                    ');

  return `        <section id="services" class="section">
            <div class="container">
                <div class="section-header">
                    <span class="section-label" data-i18n="svc.label">03 / Чем могу помочь</span>
                    <h2 class="section-heading" data-i18n="svc.heading">Услуги</h2>
                </div>
                <div class="services-filter">
                    ${filterButtons}
                </div>
                <div class="services-grid" id="servicesGrid">
                    ${cards}
                </div>
                <p class="services-disclaimer">
                    <small data-i18n="svc.disclaimer">Информация носит справочный характер и не является публичной офертой. Финальная стоимость определяется индивидуально после согласования ТЗ.</small>
                </p>
                <div class="services-more">
                    <a href="/services/" class="btn btn-ghost"><span data-i18n="svc.viewAll">Смотреть весь каталог</span> <i class="ph ph-arrow-right"></i></a>
                </div>
            </div>
        </section>
`;
}

// ---------- sitemap ----------

function sitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const entries = [
    { loc: `${SITE}/`,           priority: '1.0', freq: 'weekly', alts: true },
    { loc: `${SITE}/en/`,        priority: '0.9', freq: 'weekly', alts: true },
    { loc: `${SITE}/cn/`,        priority: '0.9', freq: 'weekly', alts: true },
    { loc: `${SITE}/mn/`,        priority: '0.9', freq: 'weekly', alts: true },
    { loc: `${SITE}/checklist-152-fz/`, priority: '0.7', freq: 'monthly' },
    { loc: `${SITE}/services/`,  priority: '0.9', freq: 'weekly' },
    { loc: `${SITE}/regiony/`,   priority: '0.7', freq: 'monthly' },
    ...require('./regions-data.js').regions.map((r) => ({ loc: `${SITE}/regiony/${r.slug}/`, priority: '0.7', freq: 'monthly' })),
  ];
  for (const svc of services) {
    if (svc.moved) continue; // страница склеена с другой, в sitemap только адрес назначения
    entries.push({
      loc: `${SITE}/services/${svc.s}/`,
      priority: svc.priority === 'high' ? '0.9' : '0.8',
      freq: 'weekly',
    });
  }
  entries.push(
    { loc: `${SITE}/ai-economy/`,         priority: '0.8', freq: 'monthly' },
    { loc: `${SITE}/about/`,              priority: '0.8', freq: 'monthly' },
    { loc: `${SITE}/slovar/`,             priority: '0.6', freq: 'monthly' },
    { loc: `${SITE}/universe_buryat/`,    priority: '0.7', freq: 'monthly' },
    { loc: `${SITE}/arey/`,               priority: '0.6', freq: 'monthly' },
    { loc: `${SITE}/game1/`,              priority: '0.6', freq: 'monthly' },
    { loc: `${SITE}/accessibility/`,      priority: '0.4', freq: 'yearly' },
    { loc: `${SITE}/privacy_policy.html`, priority: '0.3', freq: 'yearly' },
    { loc: `${SITE}/oferta.html`,         priority: '0.3', freq: 'yearly' },
    { loc: `${SITE}/terms.html`,          priority: '0.3', freq: 'yearly' },
    { loc: `${SITE}/legal.html`,          priority: '0.3', freq: 'yearly' },
  );

  const ALTS = `\n    <xhtml:link rel="alternate" hreflang="ru" href="${SITE}/"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${SITE}/en/"/>\n    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${SITE}/cn/"/>\n    <xhtml:link rel="alternate" hreflang="zh-CN" href="${SITE}/cn/"/>\n    <xhtml:link rel="alternate" hreflang="mn" href="${SITE}/mn/"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>`;
  const urls = entries.map((e) =>
    `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${e.freq}</changefreq>\n    <priority>${e.priority}</priority>${e.alts ? ALTS : ''}\n  </url>`,
  ).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
}

// ---------- i18n bundle (services-i18n.js) ----------

function buildI18nBundle() {
  // Build per-language dictionaries with svc.<slug>.{n,d,pt} keys
  // and merge i18nUi static keys.
  const langs = ['ru', 'en', 'cn'];
  const out = { ru: {}, en: {}, cn: {} };

  for (const svc of services) {
    out.ru[`svc.${svc.s}.n`]  = svc.n;
    out.ru[`svc.${svc.s}.d`]  = svc.d;
    out.ru[`svc.${svc.s}.pt`] = svc.pt;
    const tr = i18nServices[svc.s];
    if (!tr) {
      console.warn(`! no translations for ${svc.s}`);
      continue;
    }
    for (const lang of ['en', 'cn']) {
      const t = tr[lang];
      if (!t) continue;
      out[lang][`svc.${svc.s}.n`]  = t.n;
      out[lang][`svc.${svc.s}.d`]  = t.d;
      out[lang][`svc.${svc.s}.pt`] = t.pt;
    }
  }

  for (const lang of langs) {
    for (const k of Object.keys(out[lang])) {
      if (typeof out[lang][k] === 'string') out[lang][k] = RP.markHtml(out[lang][k]);
    }
    Object.assign(out[lang], i18nUi[lang] || {});
  }

  return `// Auto-generated by tools/build-services.js — do not edit by hand.
// Extends translations defined in i18n.js with services + filter strings.
(function () {
  if (typeof translations === 'undefined') return;
  var add = ${JSON.stringify(out, null, 2)};
  Object.keys(add).forEach(function (lang) {
    if (!translations[lang]) translations[lang] = {};
    Object.assign(translations[lang], add[lang]);
  });
})();
`;
}

// ---------- склеенная услуга: страница-перенаправление ----------

// Услуга с moved: '/путь/' переехала на другую страницу (два адреса делили один запрос).
// Старый адрес отдаёт noindex, canonical и мгновенный переход на новый.
function movedPage(svc) {
  const to = svc.moved;
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(svc.n)} | chimitdorzhi.tech</title>
<link rel="canonical" href="${SITE}${to}">
<meta name="robots" content="noindex, follow">
<meta http-equiv="refresh" content="0; url=${to}">
<style>
:root{color-scheme:light}
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;
 background:#faf9f7;color:#1a1a1a;font:16px/1.6 Manrope,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;padding:24px}
.box{max-width:520px;text-align:center}
h1{font-size:22px;line-height:1.3;margin:0 0 12px}
p{margin:0 0 20px;color:#4a4a4a}
a.btn{display:inline-block;background:#1E4FD6;color:#fff;text-decoration:none;
 padding:12px 22px;border-radius:10px;font-weight:600}
a.btn:hover{background:#1740b5}
</style>
</head>
<body>
<div class="box">
<h1>Страница переехала</h1>
<p>Всё о разработке ботов теперь на одной странице. Сейчас вы будете перенаправлены автоматически.</p>
<p><a class="btn" href="${to}">${esc(svc.n)}</a></p>
</div>
<script>location.replace('${to}');</script>
</body>
</html>
`;
}

// ---------- write everything ----------

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function main() {
  ensureDir(OUT_SERVICES);

  let pageCount = 0, customCount = 0;
  for (const svc of services) {
    const dir = path.join(OUT_SERVICES, svc.s);
    ensureDir(dir);
    // Услуга с custom:true имеет собственный лендинг, свёрстанный вручную.
    // Генератор её карточку в каталоге и в sitemap оставляет, но страницу не трогает.
    if (svc.custom) { customCount++; continue; }
    if (svc.moved) { fs.writeFileSync(path.join(dir, 'index.html'), movedPage(svc), 'utf8'); continue; }
    fs.writeFileSync(path.join(dir, 'index.html'), RP.applyToPage(servicePage(svc)), 'utf8');
    pageCount++;
  }
  if (customCount) console.log('  пропущено кастомных страниц: ' + customCount);

  fs.writeFileSync(path.join(OUT_SERVICES, 'index.html'), RP.applyToPage(catalogPage()), 'utf8');
  fs.writeFileSync(OUT_SITEMAP, sitemap(), 'utf8');
  fs.writeFileSync(OUT_SNIPPET, homeSnippet(), 'utf8');
  fs.writeFileSync(OUT_I18N, buildI18nBundle(), 'utf8');

  console.log(`✓ Generated ${pageCount} service pages + catalog + sitemap + i18n`);
  console.log(`  ${OUT_SERVICES}/<slug>/index.html`);
  console.log(`  ${OUT_SERVICES}/index.html`);
  console.log(`  ${OUT_SITEMAP}`);
  console.log(`  ${OUT_SNIPPET}  (paste into homepage)`);
  console.log(`  ${OUT_I18N}    (loaded by all pages)`);
}

main();
