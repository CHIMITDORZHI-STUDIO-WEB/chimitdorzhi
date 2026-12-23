// Кейсы 23.12.2026.
// Без имён клиентов, доменов и сумм; статус честный (в проде / рабочее демо / сдано).
const C = (s) => require('./blog-content-' + s + '.js');
const M = (s) => require('./_case-' + s + '.js').meta;
const D = '2026-12-23';
const S = 'https://chimitdorzhi.tech';

const SVC_BIZ = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-robot', label: 'Боты в Telegram, MAX, VK' },
  { icon: 'ph-fill ph-gear', label: 'Автоматизация процессов и CRM' },
  { icon: 'ph-fill ph-chart-bar', label: 'Аналитика и дашборды' },
  { icon: 'ph-fill ph-globe', label: 'Сайты и лендинги под ключ' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));
const E = (slug) => {
  const html = C(slug);
  const { cta, ...m } = M(slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 6, category: 'cases',
      servicesOffer: SVC_BIZ },
    m, { slug, ctaInternal: { url: S + cta.path, label: cta.label }, contentHtml: html, toc: tocFrom(html) });
};

module.exports = [
  'gps-parka-broski-na-hodu-dopolnenie-listov-keys-2026',
  'zakazy-pokupateley-plan-fakt-peremeshcheniya-tsd-keys-2026',
  'server-klienta-lezhal-tri-dnya-kopiya-prodlenie-keys-2026',
  'sayt-dostavka-iiko-bron-kupolov-restorana-predlozhenie-keys-2026',
  'stomatologiya-sistema-pomesyachno-egisz-predlozhenie-keys-2026',
  'ii-razbor-socsetey-i-kp-platforma-turnirov-fidzhital-predlozhenie-keys-2026',
  'kp-turkompanii-dubay-ru-en-v-stile-brendbuka-predlozhenie-keys-2026',
  'mdating-znakomstva-diaspory-bot-mini-app-adminka-keys-2026',
  'platnyy-bot-dlya-semeynoy-temy-oplata-tribute-keys-2026',
  'partnerskaya-posadochnaya-oae-tri-yazyka-oplata-stripe-keys-2026',
  'sloy-vera-i-svyatyni-na-karte-roda-18-tem-keys-2026',
  'poisk-lyudey-po-gazetnomu-arhivu-fio-iz-dreva-keys-2026',
  'kontent-plan-na-10-dney-telegram-max-19-postov-taymery-keys-2026',
].map(E);
