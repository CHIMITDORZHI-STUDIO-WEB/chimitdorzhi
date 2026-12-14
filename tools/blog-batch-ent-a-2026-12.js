// Статьи под крупные заказы (корпоративный пакет A, декабрь 2026).
// Бюджеты складываются из позиций tools/prices-data.js, лицензии и железо третьих сторон считаются отдельно.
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

  E({ slug: 'vnedrenie-bitrix24-1s-sklad-ot-50-chelovek-etapy-byudzhet-2027', heroIcon: 'ph-fill ph-strategy', readingMinutes: 12,
    ctaInternal: SV('it-audit', 'Заказать технический аудит перед внедрением'),
    title: 'Битрикс24 (Bitrix24) + 1С + склад от 50 человек: этапы, сроки, бюджет',
    metaTitle: 'Битрикс24 (Bitrix24), 1С и склад: внедрение от 50 человек',
    metaDescription: 'Как внедрить Битрикс24, 1С и склад в компании от 50 человек одной программой: этапы, роли, риски, приёмка по сценариям и расчёт бюджета по позициям.',
    excerpt: 'Портал, 1С и склад с терминалами внедряют как одну программу. Показываю дорожную карту по этапам, роли с обеих сторон, риски, приёмку по сквозным сценариям и бюджет суммой позиций с арифметикой.',
    tags: ['Битрикс24', '1С', 'склад', 'внедрение', 'бюджет'],
    relatedSlugs: ['skolko-stoit-vnedrenie-bitrix24-2027', 'svyazat-1c-i-bitrix24-2026', 'bitrix24-korobka-ili-oblako-2027', 'palletnyy-uchet-tsd-1c-keys-2026'] }),

  E({ slug: 'svoya-sistema-vmesto-bitrix24-i-podpisok-raschet-5-let-2027', heroIcon: 'ph-fill ph-scales', category: 'expert', readingMinutes: 12,
    ctaInternal: SV('it-audit', 'Заказать расчёт на ваших числах'),
    title: 'Своя система вместо Битрикс24 (Bitrix24) и 5 подписок: когда дешевле',
    metaTitle: 'Своя система вместо Битрикс24 (Bitrix24): расчёт на 5 лет',
    metaDescription: 'Когда своя система дешевле Битрикс24, расширений 1С и пяти подписок: формула полной стоимости за 3-5 лет, условный расчёт, критерии и переход без остановки.',
    excerpt: 'Считаем полную стоимость подписок и лицензий за 3-5 лет против разработки с поддержкой. Формула, условный пример на пять подписок, три сценария, критерии «да и нет», переход без остановки и вопрос, кто владеет кодом.',
    tags: ['Битрикс24', 'своя система', 'стоимость владения', 'подписки', 'разработка на заказ'],
    relatedSlugs: ['svoya-razrabotka-ili-gotovoe-tco-2026', 'remont-bitriks24-ili-svoya-sistema-chto-vybrat-transportnoy-kompanii-2026', 'uyti-s-bitrix24-na-svoyu-sistemu-bez-ostanovki-2026', 'monitoring-transporta-abonplata-ili-svoy-server-traccar-za-3-5-let-2026'] }),

  E({ slug: 'sklad-wms-tsd-3000-pozicij-gotovaya-ili-svoya-sistema-2027', heroIcon: 'ph-fill ph-warehouse', category: 'industries', readingMinutes: 12,
    ctaInternal: SV('logistics-automation', 'Обсудить склад и терминалы'),
    title: 'Склад с WMS и ТСД на 3000+ позиций: готовая система или своя',
    metaTitle: 'Склад с WMS и ТСД на 3000 позиций: готовая или своя система',
    metaDescription: 'Склад на 3000+ позиций: выбор архитектуры WMS и ТСД, зоны и адресное хранение, инвентаризация при запуске, параллельная работа, откат, сроки и бюджет.',
    excerpt: 'Средний склад на 3000+ позиций выбирает между штатными ячейками 1С, готовым клиентом терминалов, WMS и своим приложением. Разбираю зоны, нагрузку, инвентаризацию при запуске, откат, сроки и бюджет.',
    tags: ['WMS', 'ТСД', 'склад', 'адресное хранение', '1С'],
    relatedSlugs: ['palletnyy-uchet-tsd-1c-keys-2026', 'inventarizaciya-po-palletam-s-tsd-2026', 'svoe-prilozhenie-tsd-ili-gotovoe-reshenie-2026', 'skladskoy-uchet-wms-tsd'] }),

];
