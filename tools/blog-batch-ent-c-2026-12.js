// Статья под руководителя компании: мониторинг автопарка 200+ машин на своём сервере (08.12.2026).
// Корпоративный угол: нагрузка, резерв, права по филиалам, 1С, миграция волнами, формула против абонплаты.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-08';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC_GPS_ENT = {
  title: 'Мониторинг автопарка на своём сервере',
  services: [
    { icon: 'ph-fill ph-clipboard-text', label: 'Технический аудит: парк, трекеры, SIM, счета, нагрузка' },
    { icon: 'ph-fill ph-arrows-left-right', label: 'Пилот параллельно со старой системой и миграция волнами' },
    { icon: 'ph-fill ph-plugs-connected', label: 'Права по филиалам, путевые листы и обмен с 1С' },
    { icon: 'ph-fill ph-hard-drives', label: 'Сервер на вашей инфраструктуре, копии и резерв' },
  ],
  ctaLabel: 'Записаться на технический аудит', ctaUrl: 'https://t.me/chimitdorzhi',
};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 10, category: 'industries',
      servicesOffer: SVC_GPS_ENT, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'monitoring-avtoparka-200-mashin-na-svoem-servere-ekonomika-1s-2027', heroIcon: 'ph-fill ph-truck',
    ctaInternal: P('svoy-gps-server-vmesto-abonentki', 'Записаться на технический аудит парка'),
    title: 'Мониторинг автопарка 200+ машин на своём сервере: экономика и 1С',
    metaTitle: 'Мониторинг автопарка 200+ машин: свой сервер или абонплата',
    metaDescription: 'Свой сервер мониторинга для автопарка от 200 машин: нагрузка, резерв, права по филиалам, путевые листы, 1С и ГСМ, миграция волнами и расчёт против абонплаты.',
    metaKeywords: 'мониторинг автопарка 200 машин, свой сервер GPS мониторинг, Traccar для большого парка, уйти от абонплаты за мониторинг, путевые листы интеграция с 1С, миграция GPS мониторинга',
    excerpt: 'Парк от 200 машин, несколько филиалов и 1С: что меняется при переходе на свой сервер мониторинга. Считаю нагрузку, резерв и права по филиалам, показываю обмен с 1С, миграцию по волнам и формулу против абонплаты с условными числами.',
    tags: ['GPS-мониторинг', 'автопарк', 'Traccar', 'путевые листы', '1С', 'свой сервер'],
    relatedSlugs: ['monitoring-transporta-abonplata-ili-svoy-server-traccar-za-3-5-let-2026', 'kak-uyti-ot-platnogo-gps-monitoringa-i-ostavit-svoi-trekery-2026', 'gps-server-vmesto-abonplaty-putevye-listy-keys-2026', 'putevye-listy-4-s-4-p-proverki-pered-pechatyu-iz-trekera-2027'] }),

];
