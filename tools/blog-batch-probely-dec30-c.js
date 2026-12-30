// 30.12.2026, партия 55, часть C: приложение для интернет-магазина, программа лояльности, CLM.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development', toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'prilozhenie-dlya-internet-magazina-cena-razrabotki-2027', heroIcon: 'ph-fill ph-device-mobile',
    readingMinutes: 8,
    title: 'Разработка приложения для интернет-магазина: цена и состав работ',
    metaTitle: 'Разработка приложения для интернет-магазина: цена и состав',
    metaDescription: 'Разработка приложения для интернет-магазина: PWA, мини-приложение или iOS и Android, состав работ, магазины приложений и чеки. Цена от 150 000 ₽.',
    excerpt: 'Смета по блокам, четыре варианта приложения, что дают конструкторы, правила RuStore, App Store и Google Play, оплата и чеки.',
    tags: ['разработка приложения для интернет магазина', 'приложение для интернет магазина', 'pwa', 'rustore', 'цена приложения'],
    ctaInternal: { url: `${S}/services/mobile-apps/`, label: 'Разработка мобильных приложений' },
    servicesOffer: { title: 'Что я делаю для интернет-магазинов', services: [
      { icon: 'ph-fill ph-device-mobile', label: 'PWA или приложение для iOS и Android' },
      { icon: 'ph-fill ph-arrows-clockwise', label: 'Обмен товарами, остатками и заказами с сайтом и 1С' },
      { icon: 'ph-fill ph-credit-card', label: 'Оплата по СБП или картой с чеками' },
      { icon: 'ph-fill ph-upload-simple', label: 'Подготовка к публикации в магазинах приложений' },
    ]},
    relatedSlugs: ['prilozhenie-dlya-internet-magazina-kogda-ono-nuzhno-2027', 'kak-vylozhit-prilozhenie-v-rustore-2026', 'mini-app-magazin-telegram-max-2026', 'skolko-stoit-internet-magazin-2026'] }),

  E({ slug: 'programma-loyalnosti-na-zakaz-stoimost-2027', heroIcon: 'ph-fill ph-gift',
    category: 'marketing',
    title: 'Внедрение программы лояльности: стоимость, касса, 1С и согласия',
    metaTitle: 'Внедрение программы лояльности: стоимость, касса и 1С',
    metaDescription: 'Внедрение программы лояльности: что уже есть в кассе и 1С, когда нужна своя разработка, какие согласия брать и из чего складывается цена.',
    excerpt: 'Три пути внедрения, бонусы в 1С и МоемСкладе, баллы в чеке, согласия на рассылки и цены своей разработки.',
    tags: ['внедрение программы лояльности', 'стоимость системы лояльности', 'бонусы 1с', 'карта лояльности', 'согласие на рассылку'],
    ctaInternal: P('programma-loyalnosti', 'Программа лояльности и карта гостя'),
    servicesOffer: { title: 'Что я делаю для программы лояльности', services: [
      { icon: 'ph-fill ph-qr-code', label: 'Карта клиента в телефоне с QR' },
      { icon: 'ph-fill ph-arrows-clockwise', label: 'Связь бонусного счета с кассой и 1С' },
      { icon: 'ph-fill ph-check-square', label: 'Согласия, журнал и отписка' },
      { icon: 'ph-fill ph-chart-bar', label: 'Отчеты по повторным покупкам и баллам' },
    ]},
    relatedSlugs: ['karta-loyalnosti-v-telefone-bez-prilozheniya-2026', 'sistemy-loyalnosti-2027', 'programma-loyalnosti-bez-skidok-2027', 'evotor-i-sayt-ostatki-cheki-korrekcii-karta-loyalnosti-2026'] }),

  E({ slug: 'sistema-soglasovaniya-i-ucheta-dogovorov-clm-2027', heroIcon: 'ph-fill ph-file-text',
    title: 'CLM-система согласования и учета договоров: от заявки до продления',
    metaTitle: 'CLM-система: согласование и учет договоров, цена',
    metaDescription: 'CLM-система простыми словами: путь договора от заявки до продления, 1С, ELMA365, Saby, Битрикс24 и своя разработка. Маршрут и реестр от 60 000 ₽.',
    excerpt: 'Восемь шагов договора, чем CLM отличается от СЭД и реестра, готовые системы, первая версия своей и цены.',
    tags: ['clm система', 'программное обеспечение clm', 'согласование договоров', 'учет договоров', 'сэд'],
    ctaInternal: P('upravlenie-dogovorami-clm', 'Управление договорами CLM'),
    servicesOffer: { title: 'Что я делаю для договоров', services: [
      { icon: 'ph-fill ph-git-branch', label: 'Маршрут согласования с версиями и заместителями' },
      { icon: 'ph-fill ph-bell', label: 'Напоминания о продлении и платежах' },
      { icon: 'ph-fill ph-arrows-clockwise', label: 'Обмен контрагентами и оплатами с 1С' },
      { icon: 'ph-fill ph-signature', label: 'Подписание с телефона или через ЭДО' },
    ]},
    relatedSlugs: ['uchet-dogovorov-sroki-prodleniya-2026', 'programma-dlya-ucheta-dogovorov-sroki-oplaty-prodleniya-2027', 'programma-dlya-soglasovaniya-dokumentov-2027', 'programma-dlya-sostavleniya-dogovorov-2027'] }),
];
