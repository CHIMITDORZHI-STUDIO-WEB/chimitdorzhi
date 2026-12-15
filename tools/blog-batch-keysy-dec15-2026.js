// Кейсы 15.12.2026.
// Без имён клиентов, доменов и сумм; статус честный (в проде / рабочее демо / сдано).
const C = (s) => require('./blog-content-' + s + '.js');
const M = (s) => require('./_case-' + s + '.js').meta;
const D = '2026-12-15';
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
  'ii-agent-pamyat-lyudey-kartochki-stil-keys-2026',
  'podderzhka-rodoslovnogo-proekta-pyat-mest-keys-2026',
  'otdelnyy-bot-dlya-zayavok-s-sayta-keys-2026',
  'proverka-dannyh-karty-pered-vykladkoy-keys-2026',
  'audit-serverov-vhod-tolko-po-klyuchu-keys-2026',
  'nochnaya-kopiya-bazy-na-vtoroy-server-keys-2026',
  'uchebnik-pisma-zamechaniya-v-avtoproverki-keys-2026',
  'vertikalnoe-pismo-proverka-centrovki-po-pikselyam-keys-2026',
  'taksi-pravki-rayonov-po-zakazam-keys-2026',
  'kassa-v-telefone-kassira-pekarnya-peru-keys-2026',
  'obyavleniya-v-kanaly-po-raspisaniyu-keys-2026',
  'sborshchik-kompaniy-iz-kart-panel-keys-2026',
  'klub-delovyh-kontaktov-bot-mini-app-keys-2026',
  'vitrina-tokena-s-vykupom-devnet-demo-keys-2026',
].map(E);
