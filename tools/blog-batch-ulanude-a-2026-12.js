// Статьи под Улан-Удэ и Бурятию (пакет A, декабрь 2026).
// Цены услуг из tools/prices-data.js, лицензии и оборудование третьих сторон считаются отдельно.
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

  E({ slug: '1c-v-ulan-ude-integraciya-s-saytom-marketpleysami-bitriks24-2027', heroIcon: 'ph-fill ph-plugs-connected', readingMinutes: 9,
    ctaInternal: SV('accounting-automation', 'Обсудить связку 1С с сайтом и маркетплейсами'),
    title: '1С в Улан-Удэ: что автоматизировать, как связать и сколько стоит',
    metaTitle: '1С в Улан-Удэ: интеграции, автоматизация, цена',
    metaDescription: 'Что автоматизировать в 1С в Улан-Удэ: связка с сайтом, маркетплейсами и Битрикс24, цены по позициям, удалённая работа, сроки, три набора с арифметикой.',
    excerpt: 'Разбираю, какие стыки 1С стоит автоматизировать первыми: сайт, маркетплейсы, Битрикс24 и госсистемы. Цены по моему прайсу, три набора с арифметикой, лицензии отдельной строкой и как работаем удалённо.',
    tags: ['1С', 'Улан-Удэ', 'интеграция 1С', 'маркетплейсы', 'Битрикс24'],
    relatedSlugs: ['svyazat-1c-i-bitrix24-2026', 'integraciya-sayta-s-1c-2026', 'gotovyy-modul-1c-dlya-marketpleysov-ili-svoya-integraciya-2026', 'skolko-stoit-1s-its-licenzii-chto-obyazatelno-2026'] }),

  E({ slug: 'tehnicheskiy-audit-it-ulan-ude-udalenno-2027', heroIcon: 'ph-fill ph-magnifying-glass', readingMinutes: 9,
    ctaInternal: SV('it-audit', 'Заказать технический аудит'),
    title: 'Технический аудит ИТ в Улан-Удэ: удалённо, цена, что получите',
    metaTitle: 'Технический аудит ИТ в Улан-Удэ: цена и результат',
    metaDescription: 'Технический аудит ИТ для бизнеса в Улан-Удэ: как проходит удалённо, что проверяю, акценты по связи и питанию, цена от 50 000 ₽ и что получите на выходе.',
    excerpt: 'Как проходит технический аудит ИТ для компании в Улан-Удэ без выезда: что проверяю, что учитываю по городу (связь, питание, часовой пояс), цена от 50 000 ₽, сроки и состав отчёта.',
    tags: ['технический аудит', 'ИТ-аудит', 'Улан-Удэ', 'удалённый аудит', 'резервные копии'],
    relatedSlugs: ['kak-vybrat-it-podryadchika-2027', 'otkazoustoychivost-monitoring-bekapy-2026', 'vnedrenie-bitrix24-ulan-ude-krasnoyarsk-kaliningrad-2026', 'audit-152-fz-2026'] }),

  E({ slug: 'proizvoditeli-buryatii-na-wildberries-i-ozon-uchet-markirovka-2027', heroIcon: 'ph-fill ph-storefront', category: 'industries', readingMinutes: 10,
    ctaInternal: P('avtomatizaciya-sellera-wb-ozon', 'Автоматизация продавца на Wildberries и Ozon'),
    title: 'Производители Бурятии на Wildberries (Вайлдберриз) и Ozon (Озон)',
    metaTitle: 'Бурятия на Wildberries (Вайлдберриз) и Ozon (Озон)',
    metaDescription: 'Как производителю из Бурятии продавать мясо, молоко и байкальские товары на Wildberries и Ozon: маркировка и «Меркурий» с датами, склад, учёт, бюджет.',
    excerpt: 'Мясо, молоко, рыба, вода и байкальские товары на площадках: какие нужны ветдокументы и коды маркировки, схемы FBO и FBS, склад и учёт, бюджет по моему прайсу и список того, что я не смог подтвердить.',
    tags: ['Бурятия', 'Wildberries', 'Ozon', 'маркировка', 'Меркурий'],
    relatedSlugs: ['it-dlya-fermerov-zabaykalya-buryatii-2026', 'ostatki-na-wb-ozon-ym-iz-odnoy-1c-2026', 'chestnyy-znak-podklyuchenie-poshagovo-2026', 'internet-magazin-ulan-ude-ili-marketpleys-2026'] }),

];
