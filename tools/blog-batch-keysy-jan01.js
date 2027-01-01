// 14 кейсов 01.01.2027.
const C = (s) => require('./blog-content-' + s + '.js');
const M = (s) => require('./_case-' + s + '.js').meta;
const D = '2027-01-01';
const S = 'https://chimitdorzhi.tech';
const SVC_BIZ = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-robot', label: 'Боты в Telegram, MAX, VK' },
  { icon: 'ph-fill ph-gear', label: 'Автоматизация процессов и CRM' },
  { icon: 'ph-fill ph-chart-bar', label: 'Аналитика и дашборды' },
  { icon: 'ph-fill ph-globe', label: 'Сайты и лендинги под ключ' },
]};
const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => ({ id: m[1], text: m[2] }));
const E = (slug) => {
  const html = C(slug);
  const { cta, ...m } = M(slug);
  return Object.assign({ published: true, datePublished: D, dateModified: D, readingMinutes: 5, category: 'cases', servicesOffer: SVC_BIZ }, m,
    { slug, ctaInternal: { url: S + cta.path, label: cta.label }, contentHtml: html, toc: tocFrom(html) });
};
module.exports = [
  "kinly-45-rolikov-o-produkte-i-24-uroka-keys-2027",
  "kinly-poezdka-ya-na-meste-pomoshch-s-delom-keys-2027",
  "kinly-roli-v-seme-kto-chto-vidit-keys-2027",
  "kinly-proverka-bezopasnosti-10-punktov-keys-2027",
  "kinly-lending-po-bolyam-40-situaciy-keys-2027",
  "svoya-onlayn-zapis-sayt-bot-panel-keys-2027",
  "raspoznavanie-golosovyh-na-svoem-servere-zamer-keys-2027",
  "blog-na-mongolskom-37-statey-keys-2027",
  "mongolskaya-imperiya-na-karte-keys-2027",
  "sayt-kak-prilozhenie-ikonka-i-uvedomleniya-keys-2027",
  "sayt-pri-plohoy-svyazi-keys-2027",
  "dve-stranicy-vizitki-na-svoih-domenah-keys-2027",
  "prezentacii-dlya-peregovorov-na-dvuh-yazykah-keys-2027",
  "demo-igry-dlya-zanyatiy-kitayskim-keys-2027"
].map(E);
