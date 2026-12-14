// Статьи 08.12.2026: склад маркетплейсов, причины расхождений в актах сверки, Telegram-бот и МойСклад, реклама для мастера.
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

  E({ slug: 'sklad-i-tsd-dlya-magazina-na-wildberries-i-ozon-2027', heroIcon: 'ph-fill ph-qr-code', category: 'industries', readingMinutes: 8,
    ctaInternal: P('avtomatizaciya-sellera-wb-ozon', 'Связать склад с кабинетами WB и Ozon'),
    title: 'Склад и ТСД для магазина на Wildberries (Вайлдберриз) и Ozon (Озон)',
    metaTitle: 'Склад и ТСД для Wildberries (Вайлдберриз) и Ozon (Озон)',
    metaDescription: 'Что считать и чем сканировать продавцу на Wildberries и Ozon: FBS и FBO, штрихкоды и стикеры, сборка заказов со сканером, синхронизация остатков.',
    excerpt: 'Продавцу маркетплейсов нужно сканировать четыре вида кодов, а остатки делить на четыре части. Разбираю схемы FBS и FBO, этикетки, порядок сканов при сборке и выгрузку остатков.',
    tags: ['Wildberries', 'Ozon', 'ТСД', 'склад', 'штрихкоды'],
    relatedSlugs: ['tsd-dlya-malenkogo-sklada-skolko-stoit-2027', 'ostatki-na-wb-ozon-ym-iz-odnoy-1c-2026', 'sborka-zakazov-s-tsd-bez-peresorta-2026', 'zakazy-s-marketpleysov-v-uchet-2026'] }),

  E({ slug: 'prichiny-rashozhdeniy-akt-sverki-1s-ii-2026', heroIcon: 'ph-fill ph-scales', readingMinutes: 8,
    ctaInternal: SV('accounting-automation', 'Обсудить автоматическую сверку актов'),
    title: 'Акт сверки в 1С: причины расхождений и где ИИ помогает и ошибается',
    metaTitle: 'Акт сверки в 1С: причины расхождений и роль ИИ',
    metaDescription: 'Девять типовых причин расхождений в акте сверки с контрагентом: периоды, НДС, авансы, договоры, валюта. Где автосверка и ИИ помогают, а где ошибаются.',
    excerpt: 'Итог акта сверки не сходится, а причина спрятана в периоде, НДС, авансе или зачёте. Разбираю девять причин расхождений и показываю, что в них находит автосверка, а что остаётся бухгалтеру.',
    tags: ['акт сверки', '1С', 'ИИ', 'бухгалтерия', 'расхождения'],
    relatedSlugs: ['akt-sverki-avtomaticheski-2026', 'ii-sverka-aktov-v-1s-chasy-ekonomii-i-podvoh-2026', 'ii-buhgalter-akty-sverki-iz-1s-keys-2026', 'sverka-dvuh-tablic-skriptom-2026'] }),

  E({ slug: 'telegram-bot-zakazy-v-moysklad-poshagovo-2027', heroIcon: 'ph-fill ph-robot', readingMinutes: 9,
    ctaInternal: P('bot-magazin-zakazy', 'Принимать заказы из Telegram в учёт'),
    title: 'Telegram (Телеграм) бот для заказов в МойСклад (MoySklad) по шагам',
    metaTitle: 'Telegram (Телеграм) бот и МойСклад (MoySklad): заказы',
    metaDescription: 'Как собрать Telegram-бот, который принимает заказы в МойСклад: каталог, корзина, контрагент, заказ покупателя, статусы, оплата, лимиты API и типичные ошибки.',
    excerpt: 'Пошаговая сборка бота в Телеграме с записью заказов в МойСклад: каталог и остатки, корзина, контрагент, заказ покупателя, статусы обратно клиенту, оплата, лимиты API и ошибки.',
    tags: ['Telegram', 'МойСклад', 'бот-витрина', 'интеграция', 'API'],
    relatedSlugs: ['zakazy-iz-bota-max-v-moysklad-2027', 'integraciya-molcha-teryaet-zakazy-moysklad-503-429-2026', 'bot-est-li-v-nalichii-ostatki-po-tochkam-2026', 'magazin-v-telegram-mini-app-2026'] }),

  E({ slug: 'reklama-v-yandekse-dlya-mastera-bez-agentstva-2027', heroIcon: 'ph-fill ph-megaphone', category: 'marketing', readingMinutes: 8,
    ctaInternal: SV('digital-marketing', 'Обсудить запуск рекламы'),
    title: 'Реклама в Яндексе для мастера без агентства: бюджет и ошибки',
    metaTitle: 'Реклама в Яндексе для мастера без агентства',
    metaDescription: 'Как мастеру самому запустить Яндекс Директ: Мастер кампаний или ЕПК, бюджет и минимум в справке, регион, цели Метрики, минус-слова и типичные ошибки.',
    excerpt: 'Мастеру и малому бизнесу услуг без агентства: чем отличаются простой старт, Мастер кампаний и ЕПК, как считать бюджет, настроить цели в Метрике, регион и минус-слова, и где обычно сливают деньги.',
    tags: ['Яндекс Директ', 'реклама для мастера', 'Мастер кампаний', 'бюджет', 'Метрика'],
    relatedSlugs: ['reklama-v-yandekse-dlya-mastera-birzha-uslug-keys-2026', 'yandex-direkt-s-nulya-2026', 'okupaemost-reklamy-metrika-celi-2026', 'pochemu-reklama-ne-rabotaet-2026'] }),

];
