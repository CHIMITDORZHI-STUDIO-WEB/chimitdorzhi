// Страницы /regiony/ и /regiony/<регион>/, плюс записи в sitemap.xml.
// Запуск: node tools/build-regions.js

const fs = require('fs');
const path = require('path');
const { SITE } = require('./development-data');
const { head, footer, faqHtml, faqJsonLd, breadcrumbJsonLd, navbar } = require('./build-development.js');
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

const crumbs = (items) => `<nav class="breadcrumbs" aria-label="Хлебные крошки">
                    ${items.map((it, i) => (i === items.length - 1
    ? `<span aria-current="page">${esc(it.name)}</span>`
    : `<a href="${it.url.replace(SITE, '')}">${esc(it.name)}</a>\n                    <span class="breadcrumbs-sep">›</span>`)).join('\n                    ')}
                </nav>`;

const buttons = `<a href="${TG}" target="_blank" rel="noopener" class="btn btn-accent btn-big"><i class="ph ph-telegram-logo"></i> Написать в Telegram</a>
                    ${maxBtn('btn btn-ghost btn-big')}`;

const shell = (headHtml, main) => `${headHtml}${METRIKA}</head>
<body>
    <div class="noise-overlay"></div>
    <div class="gradient-blob blob-1"></div>
    <div class="gradient-blob blob-2"></div>

    ${navbar()}

    <main>
${main}
    </main>

    ${footer()}
</body>
</html>`;

const regionLink = (r) => `<a href="/regiony/${r.slug}/" class="dev-card">
    <div class="dev-card-icon"><i class="ph ph-map-pin"></i></div>
    <h3>${esc(r.name)}</h3>
    <p>${esc(r.sub)}</p>
    <span class="dev-card-link">Открыть <i class="ph ph-arrow-right"></i></span>
</a>`;

const cta = (title, text) => `        <section class="section">
            <div class="container">
                <div class="dev-cta-block">
                    <h2>${esc(title)}</h2>
                    <p>${esc(text)}</p>
                    ${buttons}
                    <p class="dev-cta-note">Все цены указаны «от» и не являются публичной офертой. Итоговая стоимость зависит от объёма задачи.</p>
                </div>
            </div>
        </section>`;

function regionPage(r) {
  const url = `${SITE}/regiony/${r.slug}/`;
  const bc = [
    { name: 'Главная', url: `${SITE}/` },
    { name: 'Регионы', url: `${SITE}/regiony/` },
    { name: r.name, url },
  ];
  const cards = r.cards.map(([icon, title, text, priceId, link]) => `<a href="${link}" class="dev-card">
    <div class="dev-card-icon"><i class="ph ${icon}"></i></div>
    <h3>${esc(title)}</h3>
    <p>${esc(text)}</p>
    <div class="dev-card-price">${price(priceId)}</div>
    <span class="dev-card-link">Подробнее <i class="ph ph-arrow-right"></i></span>
</a>`).join('\n');
  const others = regions.filter((x) => x.slug !== r.slug)
    .map((x) => `<a href="/regiony/${x.slug}/">${esc(x.name)}</a>`).join(', ');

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

  return shell(headHtml, `        <section class="section dev-hero">
            <div class="container">
              <div class="dev-hero-main">
                ${crumbs(bc)}
                <h1 class="dev-hero-h1">${esc(r.h1)}</h1>
                <p class="dev-hero-sub">${esc(r.sub)}</p>
                <div class="dev-simple">${esc(r.intro)}</div>
                <div class="dev-hero-actions">
                    ${buttons}
                    <a href="#tasks" class="btn btn-ghost btn-big">Что делаю</a>
                </div>
              </div>
            </div>
        </section>

        <section id="tasks" class="section section-tight">
            <div class="container">
                <span class="section-label">ЗАДАЧИ</span>
                <h2 class="section-heading">Что делаю ${esc(r.where)}</h2>
                <div class="dev-grid">${cards}</div>
                <p class="section-sub" style="margin-top:24px;">Это самые частые задачи. <a href="/regiony/#vse-uslugi">Весь список того, что я делаю</a>, и <a href="/ceny/">цены на каждую услугу</a>.</p>
            </div>
        </section>

        <section class="section section-tight">
            <div class="container">
                <span class="section-label">ВОПРОСЫ</span>
                <h2 class="section-heading">Частые вопросы</h2>
                <div class="dev-faqs">
${faqHtml(r.faq)}
                </div>
                <p class="section-sub" style="margin-top:24px;">Другие регионы: ${others}.</p>
            </div>
        </section>

${cta('Напишите, что нужно сделать', 'Опишите задачу своими словами. Отвечу, что предлагаю, сколько это стоит и в какой срок.')}`);
}

function hubPage() {
  const url = `${SITE}/regiony/`;
  const bc = [{ name: 'Главная', url: `${SITE}/` }, { name: 'Регионы', url }];
  const lists = allServices.map(([icon, title, items]) => `<h2 class="section-heading"><i class="ph ${icon}" aria-hidden="true"></i> ${esc(title)}</h2>
                <ul class="dev-checklist">
${items.map((t) => `<li class="dev-check-item"><i class="ph-fill ph-check-circle dev-check-icon" aria-hidden="true"></i><span>${esc(t)}</span></li>`).join('\n')}
                </ul>`).join('\n                ');

  const headHtml = head({
    title: 'Разработка для регионов России: сайты, боты, учёт',
    description: 'Сайты, приложения, боты, ИИ и учёт для бизнеса Забайкалья, Бурятии, Приангарья, Дальнего Востока и Калининграда. Работаю удалённо.',
    keywords: 'разработка сайтов удалённо, разработка ботов для регионов, сайты дальний восток, программы для бизнеса сибирь',
    canonical: url,
  }) + ld(breadcrumbJsonLd(bc));

  return shell(headHtml, `        <section class="section dev-hero">
            <div class="container">
              <div class="dev-hero-main">
                ${crumbs(bc)}
                <h1 class="dev-hero-h1">Разработка для бизнеса в регионах</h1>
                <p class="dev-hero-sub">Сибирь, Дальний Восток и Калининград. Работаю удалённо: задачу обсуждаем перепиской, результат показываю по ссылке.</p>
                <div class="dev-hero-actions">
                    ${buttons}
                    <a href="#vse-uslugi" class="btn btn-ghost btn-big">Все услуги</a>
                </div>
              </div>
            </div>
        </section>

        <section class="section section-tight">
            <div class="container">
                <span class="section-label">РЕГИОНЫ</span>
                <h2 class="section-heading">Выберите свой регион</h2>
                <div class="dev-grid">${regions.map(regionLink).join('\n')}</div>
            </div>
        </section>

        <section id="vse-uslugi" class="section section-tight">
            <div class="container">
                <span class="section-label">ЧЕМ ЗАНИМАЮСЬ</span>
                ${lists}
            </div>
        </section>

${cta('Не нашли свой регион?', 'Работаю с любым городом: напишите, откуда вы и что нужно.')}`);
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
