// Кейсы 19.12.2026.
// Без имён клиентов, доменов и сумм; статус честный (в проде / рабочее демо / сдано).
const C = (s) => require('./blog-content-' + s + '.js');
const M = (s) => require('./_case-' + s + '.js').meta;
const D = '2026-12-19';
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
  'crm-turfirmy-ofisy-roli-sroki-keys-2026',
  'lichnaya-pochta-v-telegram-s-knopkami-keys-2026',
  'proverka-dlya-dispetchera-voditeli-i-reysy-keys-2026',
  'kafe-s-gostinicey-na-trasse-zakaz-s-dorogi-demo-keys-2026',
  'setevye-prodazhi-zayavka-iz-zakazov-povtor-demo-keys-2026',
  'gostevoy-dom-u-baykala-kalendar-zayavki-demo-keys-2026',
  'mebel-na-zakaz-3d-konstruktor-raskroy-demo-keys-2026',
  'kabinet-seti-partnerov-registraciya-za-granicey-demo-keys-2026',
  'demo-magazin-untov-ostatki-dostavka-keys-2026',
  'demo-arenda-kvartir-posutochno-i-na-mesyac-keys-2026',
  'demo-besplatnyy-rozygrysh-dlya-soobshchestva-keys-2026',
  'demo-masterskaya-ukrasheniy-otkrytka-v-korobku-keys-2026',
  'demo-bayer-iz-kitaya-zakup-do-minimuma-keys-2026',
  'zapis-artistov-na-otkrytyy-mikrofon-demo-keys-2026',
  'zapis-na-vyezdy-turkluba-demo-keys-2026',
  'platforma-vstrech-pri-restorane-bot-mini-app-keys-2026',
  'konkurs-priglasheniy-v-kanale-max-bot-keys-2026',
  'bot-i-kabinet-agentov-po-prodazham-keys-2026',
].map(E);
