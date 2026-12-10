// Статьи под заказчиков: Яндекс Маркет и 1С, регулярные платежи на сайте, учёт для ИП без бухгалтера (10.12.2026).
// Бюджеты складываются из позиций tools/prices-data.js, лицензии, комиссии и касса третьих сторон считаются отдельно.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-10';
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

  E({ slug: 'yandeks-market-podklyuchenie-prodavca-ostatki-iz-1s-2026', heroIcon: 'ph-fill ph-package', readingMinutes: 10,
    ctaInternal: SV('it-audit', 'Заказать технический аудит перед подключением'),
    title: 'Яндекс Маркет: подключение продавца, FBS, FBY, DBS и остатки из 1С',
    metaTitle: 'Яндекс Маркет: подключение продавца и остатки из 1С',
    metaDescription: 'Как подключиться к Яндекс Маркету: модели FBY, FBS, DBS и Экспресс, токен и API, остатки и заказы из 1С, маркировка и бюджет по моему прайсу.',
    excerpt: 'Яндекс Маркет отличается от Wildberries и Ozon моделями, кабинетом и правилами маркировки. Разбираю, что выбрать при подключении, как отдавать остатки и забирать заказы из 1С и сколько это стоит.',
    tags: ['Яндекс Маркет', '1С', 'остатки', 'FBS', 'маркетплейсы'],
    relatedSlugs: ['ostatki-na-wb-ozon-ym-iz-odnoy-1c-2026', 'gotovyy-modul-1c-dlya-marketpleysov-ili-svoya-integraciya-2026', 'zakazy-s-marketpleysov-v-uchet-2026', 'chestnyy-znak-podklyuchenie-poshagovo-2026'] }),

  E({ slug: 'regulyarnye-platezhi-na-sayte-podpiska-abonement-avtoplatezh-2026', heroIcon: 'ph-fill ph-arrows-clockwise', readingMinutes: 10,
    ctaInternal: P('priem-platezhey-sbp', 'Подключить автоплатежи и чеки'),
    title: 'Регулярные платежи на сайте: подписка, абонемент, автоплатёж',
    metaTitle: 'Регулярные платежи на сайте: подписка и автоплатёж',
    metaDescription: 'Как принимать регулярные платежи на сайте: рекуррент у эквайера, подписки СБП, чеки по 54-ФЗ на каждое списание, отмена, отказы карт и учёт в CRM.',
    excerpt: 'Клубам, студиям и школам нужна повторяющаяся выручка. Разбираю три способа списывать регулярно, чеки на каждое списание, отмену и возвраты, сценарий отказа карты и учёт подписчиков в CRM.',
    tags: ['автоплатёж', 'подписка', 'абонемент', 'СБП', '54-ФЗ'],
    relatedSlugs: ['avtospisanie-abonementov-podpiska-2026', 'ekvayring-vs-sbp-platezhnye-ssylki-2026', 'abonementy-i-pakety-uslug-2026', 'podpiska-mrr-arr-2026'] }),

  E({ slug: 'uchet-dlya-ip-bez-buhgaltera-dohody-cheki-nalogi-2027', heroIcon: 'ph-fill ph-calculator', category: 'finance', readingMinutes: 10,
    ctaInternal: SV('accounting-automation', 'Автоматизировать учёт ИП'),
    title: 'Учёт для ИП без бухгалтера: доходы, чеки, налоги',
    metaTitle: 'Учёт для ИП без бухгалтера: доходы, чеки, налоги',
    metaDescription: 'Что ИП на УСН и НПД может автоматизировать без бухгалтера: учёт поступлений, чеки, напоминания, взносы и 1%. Сроки 2026-2027 по ФНС и границы автоматизации.',
    excerpt: 'ИП без сотрудников может вести учёт сам, если автоматизировать поступления, сверку с чеками, напоминания и расчёт взносов. Показываю, что собирать самому, что оставить бухгалтеру и сколько это стоит.',
    tags: ['ИП', 'УСН', 'НПД', 'взносы', 'учёт доходов'],
    relatedSlugs: ['nalogovyy-kalendar-malogo-biznesa-ens-uvedomleniya-sroki-2026', 'onlayn-buhgalteriya-sravnenie-2026', 'avtomatizaciya-dlya-ip-bez-sotrudnikov-2026', '54-fz-dlya-platezhey-samozanyatyy-ip-ooo-2027'] }),

];
