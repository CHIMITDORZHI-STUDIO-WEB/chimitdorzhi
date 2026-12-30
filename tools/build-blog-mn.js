// Сборка монгольского блога /mn/blog/ из tools/blog-mn-data.js.
// Своя карта сайта sitemap-mn.xml, чтобы сборщики русского блога и услуг её не стирали.
// Запуск: node tools/build-blog-mn.js
const fs = require('fs');
const path = require('path');
const MORE = require('./blog-mn-more.js');
const ARTICLES = [...require('./blog-mn-data.js'), ...require('./blog-mn-data2.js'), ...require('./blog-mn-data3.js'), ...require('./blog-mn-data4.js')].map((a) => {
  // дополнительные разделы встают перед «Хэзээ хэрэггүй»
  const i = a.sections.findIndex(([id]) => id === 'heregguui');
  return { ...a, sections: [...a.sections.slice(0, i), ...(MORE[a.slug] || []), ...a.sections.slice(i)] };
});

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://chimitdorzhi.tech';
const DATE = '2026-12-30';
const WA = '79316053007';
const WA_TEXT = '+7 931 605-30-07';
const LEAD_URL = 'https://lead.chimitdorzhi.tech/api/site-lead';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) => esc(s).replace(/\[([^\]]+)\]\((\/[^)]+)\)/g, '<a href="$2">$1</a>');
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const wa = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

// Счётчик тот же, что на всём сайте: включается только после согласия.
const METRIKA = `<script>
(function(m,e,t,r,i){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();
var go=function(){for(var j=0;j<e.scripts.length;j++){if(e.scripts[j].src===r)return}var k=e.createElement(t);k.async=1;k.src=r;e.head.appendChild(k)};
var run=function(){var c=null;try{c=JSON.parse(localStorage.getItem('cookieConsent'))}catch(_){}if(c&&c.analytics){go()}else{m.addEventListener('cookieConsent',function(ev){if(ev.detail&&ev.detail.analytics)go()})}};
(e.readyState==='complete')?run():m.addEventListener('load',run)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=109281884','ym');
ym(109281884,'init',{ssr:true,clickmap:true,accurateTrackBounce:true,trackLinks:true});
</script>`;

function head({ title, description, url, extra }) {
  return `<!DOCTYPE html>
<html lang="mn">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="mn" href="${url}">
<meta property="og:type" content="article">
<meta property="og:locale" content="mn_MN">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-image.png">
<link rel="icon" href="/favicon.svg?v=6" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/manrope-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/phosphor/regular.css">
<link rel="stylesheet" href="/assets/phosphor/fill.css">
<link rel="stylesheet" href="/style.css?v=79">
<link rel="stylesheet" href="/assets/lead-form.css?v=2">
${extra || ''}
${METRIKA}
</head>
<body class="wx-read">`;
}

function navbar() {
  const links = `<li><a href="/mn/">Нүүр</a></li>
<li><a href="/mn/blog/">Блог</a></li>
<li><a href="#zayavka">Холбоо барих</a></li>`;
  return `<nav class="navbar" id="navbar">
<div class="container nav-inner">
<a href="/mn/" class="logo">CHIMITDORZHI<span class="logo-dot">.</span></a>
<ul class="nav-links" id="navLinks">${links}</ul>
<div class="nav-controls">
<a href="${wa('Сайн байна уу. Танай сайтаас бичиж байна.')}" target="_blank" rel="noopener" class="btn btn-accent nav-cta">WhatsApp</a>
</div>
<button class="burger" id="burger" aria-label="Цэс" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span><span></span></button>
</div>
</nav>
<div class="mobile-menu" id="mobileMenu"><ul>${links}</ul></div>`;
}

function leadForm({ heading, text, hint, source, button, waText }) {
  return `<section class="lead lead-art" id="zayavka" aria-labelledby="leadH">
<div class="lead-intro">
<p class="lead-h" id="leadH" role="heading" aria-level="2">${esc(heading)}</p>
<p>${esc(text)}</p>
</div>
<form class="lead-form" action="${LEAD_URL}" method="post" novalidate data-source="${esc(source)}" data-btn="${esc(button)}" data-wa="${esc(wa(waText))}">
<div class="lead-field">
<label class="lead-label" for="leadMsg">Ямар ажил хэрэгтэй вэ</label>
<textarea id="leadMsg" name="message" rows="3" maxlength="2000" placeholder="${esc(hint)}"></textarea>
</div>
<div class="lead-field">
<label class="lead-label" for="leadContact">Утас, WhatsApp эсвэл имэйл</label>
<input id="leadContact" name="contact" type="text" autocomplete="tel" maxlength="160" required aria-describedby="leadContactErr" placeholder="+976 9900 0000">
<span class="lead-err" id="leadContactErr" hidden>Холбоо барих мэдээллээ үлдээнэ үү</span>
</div>
<div class="lead-hp" aria-hidden="true"><input name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true"></div>
<label class="lead-consent">
<input name="consent" type="checkbox" required aria-describedby="leadConsentErr">
<span>Хувийн мэдээллийг <a href="/privacy_policy.html" target="_blank" rel="noopener">нууцлалын бодлогын</a> (орос хэлээр) дагуу боловсруулахыг зөвшөөрч байна</span>
</label>
<span class="lead-err" id="leadConsentErr" hidden>Зөвшөөрөлгүйгээр хүсэлт хүлээн авах боломжгүй</span>
<div class="lead-actions">
<button type="submit" class="btn btn-accent lead-submit"><span>${esc(button)}</span></button>
<a href="${wa(waText)}" target="_blank" rel="noopener" class="btn btn-ghost">WhatsApp-аар бичих</a>
</div>
<div class="lead-status" role="status" aria-live="polite"></div>
</form>
</section>`;
}

const foot = `<footer class="blog-mn-foot" style="padding:28px 0 90px;text-align:center">
<div class="container">
<p>Чимитдоржи Дарижапов. Зайнаас ажилладаг, бичгээр харилцана. WhatsApp: <a href="https://wa.me/${WA}" target="_blank" rel="noopener">${WA_TEXT}</a></p>
<p><a href="/mn/">Нүүр</a> · <a href="/mn/blog/">Блог</a> · <a href="/privacy_policy.html">Нууцлалын бодлого (орос хэлээр)</a></p>
</div>
</footer>
<script>
(function(){var n=document.getElementById('navbar'),b=document.getElementById('burger'),m=document.getElementById('mobileMenu');
addEventListener('scroll',function(){n.classList.toggle('scrolled',scrollY>60)},{passive:true});
function set(o){m.classList.toggle('active',o);b.classList.toggle('active',o);b.setAttribute('aria-expanded',o?'true':'false')}
b.addEventListener('click',function(){set(!m.classList.contains('active'))});
m.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});})();
</script>
<script src="/assets/lead-form-mn.js?v=1" defer></script>
<script src="/assets/cookie-consent.js?v=2" defer></script>
</body>
</html>
`;

function renderLines(lines) {
  const out = [];
  let list = [];
  const flush = () => { if (list.length) { out.push('<ul>' + list.join('') + '</ul>'); list = []; } };
  for (const l of lines) {
    if (l.startsWith('- ')) list.push(`<li>${inline(l.slice(2))}</li>`);
    else { flush(); out.push(`<p>${inline(l)}</p>`); }
  }
  flush();
  return out.join('\n');
}

const card = (a) => `<a class="blog-card" href="/mn/blog/${a.slug}/">
<div class="blog-card-icon"><i class="ph-fill ${a.icon}"></i></div>
<h3>${esc(a.title)}</h3>
<p>${esc(a.description)}</p>
</a>`;

function articlePage(a, i) {
  const url = `${SITE}/mn/blog/${a.slug}/`;
  const ask = `Сайн байна уу. «${a.title}» нийтлэлийг уншаад бичиж байна.`;
  const sections = a.sections.map(([id, h, lines]) => `<h2 id="${id}">${esc(h)}</h2>\n${renderLines(lines)}`);
  const offer = `<aside class="blog-inline-tg blog-lead-offer" style="grid-template-columns:minmax(0,1fr)">
<div class="blog-inline-tg-body">
<p class="blog-inline-tg-title">${esc(a.offer)}</p>
<p>${esc(a.offerText)}</p>
<p class="blog-lead-price">${esc(a.price)}, хугацаа 3 хоногоос</p>
</div>
<div class="blog-inline-tg-actions">
<a href="#zayavka" class="btn btn-accent">Хүсэлт үлдээх</a>
<a href="${wa(ask)}" target="_blank" rel="noopener" class="btn btn-ghost">WhatsApp</a>
</div>
</aside>`;
  sections.splice(2, 0, offer);
  const faq = `<h2 id="faq">Түгээмэл асуулт</h2>\n` + a.faq.map(([q, t]) => `<h3>${esc(q)}</h3>\n<p>${inline(t)}</p>`).join('\n');
  const toc = [...a.sections.map(([id, h]) => [id, h]), ['faq', 'Түгээмэл асуулт']];
  const related = [1, 2, 3].map((k) => ARTICLES[(i + k) % ARTICLES.length]);
  const extra = [
    ld({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: a.title, description: a.description, inLanguage: 'mn', datePublished: DATE, dateModified: DATE, mainEntityOfPage: url, image: `${SITE}/og-image.png`, author: { '@type': 'Person', name: 'Chimitdorzhi Darizhapov', url: `${SITE}/mn/` } }),
    ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: a.faq.map(([q, t]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: t } })) }),
    ld({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Нүүр', `${SITE}/mn/`], ['Блог', `${SITE}/mn/blog/`], [a.title, url]].map(([name, item], n) => ({ '@type': 'ListItem', position: n + 1, name, item })) }),
  ].join('\n');
  return `${head({ title: a.title, description: a.description, url, extra })}
${navbar()}
<main id="main" class="blog-article-wrap">
<div class="container">
<nav class="breadcrumbs" aria-label="Зам"><a href="/mn/">Нүүр</a> <span class="breadcrumbs-sep">›</span> <a href="/mn/blog/">Блог</a> <span class="breadcrumbs-sep">›</span> <span>${esc(a.title)}</span></nav>
<div class="blog-article-layout">
<article class="blog-article">
<h1 class="blog-h1">${esc(a.title)}</h1>
<div class="blog-body">
<div class="blog-tldr"><strong>Товчхондоо.</strong> ${inline(a.tldr)}</div>
${sections.join('\n')}
${faq}
<p><small>Үнэ нь ойролцоо: 2026 оны 12 сарын ханшаар тооцсон. Эцсийн дүн, хугацааг ажлын хэмжээг үзсэний дараа хэлнэ.</small></p>
</div>
</article>
<aside class="blog-toc" aria-label="Агуулга">
<h2><i class="ph ph-list-bullets" aria-hidden="true"></i> Агуулга</h2>
<ol>${toc.map(([id, h], n) => `<li><a href="#${id}"><span class="blog-toc-num">${String(n + 1).padStart(2, '0')}</span> ${esc(h)}</a></li>`).join('')}</ol>
</aside>
</div>
${leadForm({ heading: a.offer, text: `${a.price}. Эхлээд нөхцөлийг тань үзээд үнэ, хугацааг хэлнэ, дараа нь та шийднэ.`, hint: a.hint, source: `MN: ${a.title}`, button: 'Хүсэлт илгээх', waText: ask })}
<section class="blog-related"><h2>Бусад нийтлэл</h2><div class="blog-grid">${related.map(card).join('\n')}</div></section>
</div>
</main>
${foot}`;
}

function indexPage() {
  const url = `${SITE}/mn/blog/`;
  const title = 'Бизнесийн программ, холболт, автоматжуулалтын блог';
  const description = 'ebarimt, QPay, нягтлангийн программ, цаг болон хоол захиалгын систем, монгол бичиг: бизнест хэрэгтэй программ, холболтын тухай энгийн тайлбар.';
  return `${head({ title, description, url })}
${navbar()}
<main id="main" class="blog-article-wrap">
<div class="container">
<nav class="breadcrumbs" aria-label="Зам"><a href="/mn/">Нүүр</a> <span class="breadcrumbs-sep">›</span> <span>Блог</span></nav>
<h1 class="blog-h1">${title}</h1>
<p>Дэлгүүр, үйлчилгээний газар, буудал, байгууллагад: юуг автоматжуулах вэ, юу бэлдэх вэ, хэзээ захиалгаар хийх шаардлагагүй вэ.</p>
<div class="blog-grid">${ARTICLES.map(card).join('\n')}</div>
${leadForm({ heading: 'Ажлаа хэдэн өгүүлбэрээр бичнэ үү', text: 'Юунаас эхлэх, ямар мэдээлэл хэрэгтэйг хариулна. Орос эсвэл монгол хэлээр бичиж болно.', hint: 'Ямар бизнес, юуг гараар хийж байгаа, юуг автоматжуулмаар байна', source: 'MN: блогийн нүүр', button: 'Хүсэлт илгээх', waText: 'Сайн байна уу. Танай блогоос бичиж байна.' })}
</div>
</main>
${foot}`;
}

const write = (p, s) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s, 'utf8'); };
write(path.join(ROOT, 'mn', 'blog', 'index.html'), indexPage());
ARTICLES.forEach((a, i) => write(path.join(ROOT, 'mn', 'blog', a.slug, 'index.html'), articlePage(a, i)));
const urls = [`${SITE}/mn/blog/`, ...ARTICLES.map((a) => `${SITE}/mn/blog/${a.slug}/`)];
write(path.join(ROOT, 'sitemap-mn.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + urls.map((u) => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${DATE}</lastmod>\n  </url>`).join('\n') + '\n</urlset>\n');
console.log(`mn/blog: ${ARTICLES.length} статей и список, sitemap-mn.xml: ${urls.length} адресов`);
