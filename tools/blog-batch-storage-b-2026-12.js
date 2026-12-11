// Статьи под заказчиков: контейнерная площадка для хранения и приём вещей на хранение с описью и фото (11.12.2026).
// Бюджеты складываются из позиций tools/prices-data.js, эквайринг, SMS и оборудование считаются отдельно.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-11';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC_KONT = {
  title: 'Учёт контейнерной площадки',
  services: [
    { icon: 'ph-fill ph-map-trifold', label: 'Карта площадки с занятыми и свободными местами' },
    { icon: 'ph-fill ph-arrows-clockwise', label: 'Бронь, договор и автосписание аренды' },
    { icon: 'ph-fill ph-key', label: 'Пропуск на въезд и журнал доступа' },
    { icon: 'ph-fill ph-camera', label: 'Фото и состояние контейнера при въезде и выезде' },
  ],
};

const SVC_OPIS = {
  title: 'Приём вещей на хранение',
  services: [
    { icon: 'ph-fill ph-camera', label: 'Опись с фото в боте или приложении приёмщика' },
    { icon: 'ph-fill ph-qr-code', label: 'Ярлыки с QR и выдача по сканированию' },
    { icon: 'ph-fill ph-shield-check', label: 'Подпись описи и акта выдачи кодом из SMS' },
    { icon: 'ph-fill ph-package', label: 'Сезонное хранение и хранение при переезде' },
  ],
};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 9, category: 'industries',
      toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'konteynernaya-ploshchadka-arenda-konteynerov-dlya-hraneniya-karta-uchet-oplata-2026',
    heroIcon: 'ph-fill ph-map-trifold', readingMinutes: 10, servicesOffer: SVC_KONT,
    ctaInternal: P('bronirovanie-boksov-sklada-hraneniya', 'Разобрать мою площадку и получить смету'),
    title: 'Контейнерная площадка для хранения: карта мест, учёт и оплата',
    metaTitle: 'Аренда контейнеров для хранения: карта, учёт, оплата',
    metaDescription: 'Как автоматизировать контейнерную площадку: карта свободных мест, бронь и договор онлайн, автосписание, доступ на территорию, учёт состояния и бюджет.',
    metaKeywords: 'аренда контейнеров для хранения, контейнерная площадка хранение, программа для контейнерного склада, бронирование контейнеров онлайн, автосписание аренды',
    excerpt: 'Площадке с контейнерами для хранения нужны карта мест, бронь с договором онлайн, автосписание и журнал доступа и состояния контейнеров. Разбираю, как это собрать, на чём основан мой опыт и сколько стоит по моему прайсу.',
    tags: ['контейнеры', 'хранение', 'self-storage', 'бронирование', 'автоплатёж'],
    relatedSlugs: ['self-storage-bronirovanie-boksov-keys-2026', 'self-storage-bron-boksa-i-oplata-2026', 'mini-sklad-hraneniya-s-nulya-boksy-dogovor-ohrana-2026', 'skolko-zarabatyvaet-self-storage-2026'] }),

  E({ slug: 'priem-veshchey-na-hranenie-s-opisyu-i-foto-sezonnye-veshchi-pereezd-2026',
    heroIcon: 'ph-fill ph-camera', readingMinutes: 10, servicesOffer: SVC_OPIS,
    ctaInternal: P('self-storage-hranenie', 'Разобрать мой приём вещей и получить смету'),
    title: 'Приём вещей на хранение с описью и фото: сезонное и при переезде',
    metaTitle: 'Приём вещей на хранение с описью и фото',
    metaDescription: 'Как принимать вещи на хранение с описью и фото: съёмка в боте, подпись клиента кодом, ярлыки с QR, выдача по описи, споры о повреждениях и бюджет.',
    metaKeywords: 'приём вещей на хранение с описью, опись вещей при хранении, хранение вещей при переезде, сезонное хранение вещей, хранение с фотофиксацией',
    excerpt: 'Когда склад сам принимает вещи клиента, он отвечает за их состояние. Показываю, как собрать опись с фото в боте, подпись клиента, ярлыки с QR и выдачу по описи, что говорит Гражданский кодекс и сколько это стоит.',
    tags: ['хранение вещей', 'опись', 'переезд', 'сезонное хранение', 'QR-код'],
    relatedSlugs: ['self-storage-bron-boksa-i-oplata-2026', 'mini-sklad-hraneniya-s-nulya-boksy-dogovor-ohrana-2026', 'gruzchiki-pereezd-smeta-brigada-akt-2026', 'it-dlya-shinomontazha-hraneniya-shin-2026'] }),
];
