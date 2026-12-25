// Страницы /regiony/ и /regiony/<регион>/, плюс записи в sitemap.xml.
// Запуск: node tools/build-regions.js

const fs = require('fs');
const path = require('path');
const { SITE } = require('./development-data');
const { head, faqJsonLd, breadcrumbJsonLd } = require('./build-development.js');
const { METRIKA, maxBtn } = require('./metrika-snippet.js');
const RP = require('./restricted-platforms.js');
const PRICES = require('./prices-data.js');
const { regions, allServices } = require('./regions-data.js');

const ROOT = path.resolve(__dirname, '..');
const TODAY = new Date().toISOString().slice(0, 10);
const TG = 'https://t.me/chimitdorzhi';

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function price(id) {
  const p = PRICES.find((x) => x.id === id);
  if (!p || p.price.kind !== 'price') throw new Error('нет цены «от» для ' + id);
  const sum = String(p.price.value).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  const unit = p.price.unit === 'month' ? '/мес' : p.price.unit === 'hour' ? '/час' : '';
  return `от ${sum}\u00a0₽${unit}`;
}

const ld = (o) => `    <script type="application/ld+json">\n${typeof o === 'string' ? o : JSON.stringify(o, null, 2)}\n    </script>\n`;

const crumbs = (items) => `<nav class="rg-crumbs" aria-label="Хлебные крошки">
                    ${items.map((it, i) => (i === items.length - 1
    ? `<span aria-current="page">${esc(it.name)}</span>`
    : `<a href="${it.url.replace(SITE, '')}">${esc(it.name)}</a> <span aria-hidden="true">›</span>`)).join('\n                    ')}
                </nav>`;

// Шапка, боковое меню и подвал берутся прямо из главной, чтобы вид совпадал и не расходился
const HOME = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
function cut(from, to, include) {
  const a = HOME.indexOf(from);
  const b = HOME.indexOf(to, a + from.length);
  if (a < 0 || b < 0) throw new Error('на главной не найден блок ' + from);
  return HOME.slice(a, include ? b + to.length : b);
}
const rooted = (html) => html
  .replace(/href="#(?!")([^"]*)"/g, 'href="/#$1"')
  .replace(/(href|src)="(?!\/|#|https?:|mailto:|tel:)([^"]+)"/g, '$1="/$2"');
const HEADER = rooted(cut('<aside class="wx-rail"', '<main'))
  // переключатели языка и темы на этих страницах ничего не переключают
  .replace(/<div class="lang-switcher"[\s\S]*?<\/div>/g, '')
  .replace(/<button class="theme-toggle"[\s\S]*?<\/button>/g, '')
  .replace(' class="wx-nav on" aria-current="page"', ' class="wx-nav"');
const FOOTER = rooted(cut('<footer id="contact"', '</footer>', true));

const buttons = `<a href="${TG}" target="_blank" rel="noopener" class="nx-btn nx-btn-main"><i class="ph ph-telegram-logo" aria-hidden="true"></i>&nbsp;Написать в Telegram</a>
                        ${maxBtn('nx-btn nx-glass nx-pill')}`;

const shell = (headHtml, main) => `${headHtml.replace('content="#f4f1ea"', 'content="#070a1a"')}    <link rel="stylesheet" href="/assets/regions.css?v=1">
${METRIKA}</head>
<body class="home regions">
    <a href="#main" class="skip-link">Перейти к содержимому</a>

    ${HEADER}<main id="main">
        <section class="hero nx-hero">
            <div class="container">
                <div class="nx-stage">
${main}
                </div>
            </div>
        </section>
    </main>

    ${FOOTER}
<script src="/script.js?v=41" defer></script>
</body>
</html>`;

const tile = (href, tag, title, text, more) => `<a href="${href}" class="nx-glass nx-case">
                            ${tag ? `<span class="nx-tag">${esc(tag)}</span>` : ''}
                            <h3>${title}</h3>
                            <p>${esc(text)}</p>
                            <span class="nx-res">${more} <i class="ph ph-arrow-right" aria-hidden="true"></i></span>
                        </a>`;

const head2 = (title, link) => `<div class="nx-sec-h"><h2>${esc(title)}</h2>${link || ''}</div>`;

function regionPage(r) {
  const url = `${SITE}/regiony/${r.slug}/`;
  const bc = [
    { name: 'Главная', url: `${SITE}/` },
    { name: 'Регионы', url: `${SITE}/regiony/` },
    { name: r.name, url },
  ];
  const cards = r.cards.map(([icon, title, text, priceId, link]) => tile(
    link, price(priceId), `<i class="ph ${icon} rg-ic" aria-hidden="true"></i>${esc(title)}`, text, 'Подробнее',
  )).join('\n                        ');
  const others = regions.filter((x) => x.slug !== r.slug)
    .map((x) => `<a class="nx-glass nx-pill" href="/regiony/${x.slug}/">${esc(x.name)}</a>`).join('\n                        ');

  const headHtml = head({ title: r.title, description: r.description, keywords: r.keywords, canonical: url })
    + ld({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: r.title,
      description: r.description,
      url,
      areaServed: { '@type': 'AdministrativeArea', name: r.name },
      provider: { '@type': 'Person', name: 'Чимитдоржи Дарижапов', url: SITE },
    })
    + ld(faqJsonLd(r.faq))
    + ld(breadcrumbJsonLd(bc));

  return shell(headHtml, `                    ${crumbs(bc)}
                    <div class="rg-head">
                        <div class="nx-glass nx-pill nx-eyebrow">${esc(r.name)} · работаю удалённо</div>
                        <h1 class="nx-title">${esc(r.h1)}</h1>
                        <p class="nx-lead">${esc(r.sub)}</p>
                        <p class="nx-glass rg-intro">${esc(r.intro)}</p>
                        <div class="nx-cta">
                        ${buttons}
                        </div>
                    </div>

                    ${head2('Что делаю ' + r.where, '<a href="/regiony/#vse-uslugi">Весь список услуг</a>')}
                    <div class="rg-grid">
                        ${cards}
                    </div>
                    <p class="rg-note">Цены указаны «от». Полный прайс на странице <a href="/ceny/">цен</a>.</p>

                    ${head2('Частые вопросы')}
                    <div class="rg-faq">
                        ${r.faq.map((q) => `<details class="nx-glass rg-q"><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`).join('\n                        ')}
                    </div>

                    ${head2('Другие регионы')}
                    <div class="rg-pills">
                        ${others}
                    </div>`);
}

function hubPage() {
  const url = `${SITE}/regiony/`;
  const bc = [{ name: 'Главная', url: `${SITE}/` }, { name: 'Регионы', url }];
  const lists = allServices.map(([icon, title, items]) => `<div class="nx-glass rg-list">
                            <h3><i class="ph ${icon} rg-ic" aria-hidden="true"></i>${esc(title)}</h3>
                            <ul>
                                ${items.map((t) => `<li>${esc(t)}</li>`).join('\n                                ')}
                            </ul>
                        </div>`).join('\n                        ');

  const headHtml = head({
    title: 'Разработка для регионов России: сайты, боты, учёт',
    description: 'Сайты, приложения, боты, ИИ и учёт для бизнеса Забайкалья, Бурятии, Приангарья, Дальнего Востока и Калининграда. Работаю удалённо.',
    keywords: 'разработка сайтов удалённо, разработка ботов для регионов, сайты дальний восток, программы для бизнеса сибирь',
    canonical: url,
  }) + ld(breadcrumbJsonLd(bc));

  return shell(headHtml, `                    ${crumbs(bc)}
                    <div class="rg-head">
                        <div class="nx-glass nx-pill nx-eyebrow">Регионы</div>
                        <h1 class="nx-title">Разработка для бизнеса в регионах</h1>
                        <p class="nx-lead">Сибирь, Дальний Восток и Калининград. Работаю удалённо: задачу обсуждаем перепиской, результат показываю по ссылке. С другими городами тоже работаю.</p>
                        <div class="nx-cta">
                        ${buttons}
                        </div>
                    </div>

                    ${head2('Выберите свой регион')}
                    <div class="rg-grid rg-grid-3">
                        ${regions.map((r) => tile(`/regiony/${r.slug}/`, '', `<i class="ph ph-map-pin rg-ic" aria-hidden="true"></i>${esc(r.name)}`, r.sub, 'Открыть')).join('\n                        ')}
                    </div>

                    <div id="vse-uslugi"></div>
                    ${head2('Чем занимаюсь', '<a href="/ceny/">Цены</a>')}
                    <div class="rg-lists">
                        ${lists}
                    </div>`);
}

function patchSitemap() {
  const file = path.join(ROOT, 'sitemap.xml');
  const cleaned = fs.readFileSync(file, 'utf8')
    .replace(/[ \t]*<url>\s*<loc>https:\/\/chimitdorzhi\.tech\/regiony\/[^<]*<\/loc>[\s\S]*?<\/url>\s*/g, '');
  const block = ['', ...regions.map((r) => r.slug + '/')].map((s) => `  <url>
    <loc>${SITE}/regiony/${s}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`).join('\n');
  fs.writeFileSync(file, cleaned.replace(/<\/urlset>\s*$/, `${block}\n</urlset>\n`), 'utf8');
}

function write(dir, html) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), RP.applyToPage(html), 'utf8');
}

write(path.join(ROOT, 'regiony'), hubPage());
for (const r of regions) write(path.join(ROOT, 'regiony', r.slug), regionPage(r));
patchSitemap();
console.log(`Готово: 1 общая страница и ${regions.length} регионов`);
