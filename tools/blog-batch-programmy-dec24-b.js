// Программы под нишу: управляющая компания, типография, оптовая торговля, учёт денег, цветочный магазин (партия 24.12.2026, пакет B).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-24';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-database', label: 'Программы учёта под ваш процесс' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка программы с 1С, сайтом и мессенджерами' },
  { icon: 'ph-fill ph-robot', label: 'Боты для записи, заказов и заявок' },
  { icon: 'ph-fill ph-shield-check', label: 'Защита данных и доступов' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 8, category: 'industries',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'programma-dlya-upravlyayushchey-kompanii-zayavki-zhiltsov-2027', heroIcon: 'ph-fill ph-buildings',
    ctaInternal: P('zhkh-uk', 'Автоматизация ЖКХ и управляющей компании'),
    title: 'Программа для управляющей компании: заявки жильцов и мастера',
    metaTitle: 'Программа для управляющей компании: заявки и мастера',
    metaDescription: 'Программа для управляющей компании: заявки жильцов и мастера, сроки аварийной службы по правилам № 416, MAX и ГИС ЖКХ, готовые системы и цена своей.',
    excerpt: 'Что должна делать программа УК с заявками и мастерами, какие сроки считать по состоянию на декабрь 2026, где идут официальные обращения и когда писать своё.',
    tags: ['управляющая компания', 'заявки жильцов', 'аварийная служба', 'ГИС ЖКХ', 'ТСЖ'],
    relatedSlugs: ['zayavki-zhiltsov-dlya-upravlyayushchey-kompanii-2026', 'dispetcherskaya-zhkh-24-7-2026', 'kabinet-zhilca-dlya-uk-2026', 'raskrytie-informacii-upravlyayushchey-kompaniey-gis-zhkh-2026'] }),

  E({ slug: 'programma-dlya-tipografii-raschet-tirazha-zakazy-2027', heroIcon: 'ph-fill ph-printer',
    ctaInternal: P('zakazy-tipografiya', 'Приём заказов для типографии'),
    title: 'Программа для типографии: расчёт тиража и заказы в работе',
    metaTitle: 'Программа для типографии: расчёт тиража и заказы',
    metaDescription: 'Программа для типографии: расчёт тиража и бумаги, заказы в работе по участкам, готовые PrintEffect и 1С:Полиграфия, проверка на демо и цена своей.',
    excerpt: 'Что должна считать программа типографии, как вести заказ от макета до выдачи, какие готовые решения есть с ценами вендора и когда заказывать своё.',
    tags: ['типография', 'расчёт тиража', 'полиграфия', 'заказы', 'производство'],
    relatedSlugs: ['kalkulyator-pechati-poligrafii-2026', 'tipografiya-zakazy-maketov-status-2026', 'programma-rascheta-zakaza-i-kp-2026', 'skolko-zarabatyvaet-tipografiya-2026'] }),

  E({ slug: 'programma-dlya-optovoy-torgovli-praysy-dilery-dolgi-2027', heroIcon: 'ph-fill ph-package',
    ctaInternal: P('b2b-portal-opt', 'B2B-портал заказов для опта'),
    title: 'Программа для оптовой торговли: прайсы, дилеры, долги',
    metaTitle: 'Программа для оптовой торговли: прайсы и долги',
    metaDescription: 'Программа для оптовой торговли: цены по дилерам, долги и отсрочка, остатки и заказы, МойСклад и 1С:Управление торговлей, когда нужен кабинет дилера.',
    excerpt: 'Что программа оптовика должна считать сама, как вести прайсы и лимиты долга, чем отличаются МойСклад и 1С и как переехать без путаницы в сальдо.',
    tags: ['оптовая торговля', 'дилеры', 'прайс-лист', 'дебиторка', '1С'],
    relatedSlugs: ['crm-dlya-optovyh-prodazh-2026', 'b2b-kabinet-zakazov-opt-1c-2026', 'bot-dlya-optovyh-zakazov-iz-1c-2026', 'b2b-katalog-cena-pod-klienta-2026'] }),

  E({ slug: 'programma-dlya-ucheta-denezhnyh-sredstv-2027', heroIcon: 'ph-fill ph-wallet', category: 'development',
    ctaInternal: P('upravlencheskiy-uchet', 'Управленческий учёт для собственника'),
    title: 'Программа для учёта денежных средств: приход, расход, остаток',
    metaTitle: 'Программа для учёта денежных средств: что выбрать',
    metaDescription: 'Программа для учёта денежных средств: что пришло, что ушло и что осталось. Таблица, ПланФакт, Adesk, ФинТабло с ценами и когда нужна своя.',
    excerpt: 'Что должна показывать программа учёта денег, откуда берёт операции, сколько стоят готовые сервисы на декабрь 2026 и по каким правилам разносить платежи.',
    tags: ['учёт денег', 'движение денежных средств', 'касса', 'управленческий учёт', 'банк'],
    relatedSlugs: ['upravlencheskiy-uchet-malyy-biznes-2026', 'platezhnyy-kalendar-malyy-biznes-2026', 'kassovyy-razryv-prognoz-deneg-90-dney-2026', 'bankovskaya-vypiska-v-tablicu-po-statyam-2026'] }),

  E({ slug: 'programma-dlya-cvetochnogo-magazina-ostatki-spisaniya-dostavka-2027', heroIcon: 'ph-fill ph-flower-lotus',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Обсудить программу для цветочного магазина'),
    title: 'Программа для цветочного магазина: остатки, списания, доставка',
    metaTitle: 'Программа для цветочного магазина: учёт и доставка',
    metaDescription: 'Программа для цветочного магазина: остатки по стеблям, списания, сборка букетов и доставка, «Посифлора» и МойСклад, касса и когда нужна своя.',
    excerpt: 'Как вести стебли и букеты, считать списания, не терять заказы на доставку, что есть из готовых программ и когда заказывать своё поверх учёта.',
    tags: ['цветочный магазин', 'списания', 'доставка букетов', 'учёт', 'флористика'],
    relatedSlugs: ['cvetochnyy-butik-i-dostavka-buketov-s-nulya-zakupka-spisaniya-predzakaz-2026', 'cifrovizaciya-cvetochnogo-magazina-2026', 'skolko-zarabatyvaet-cvetochnyy-magazin-2026', 'bot-loyalnosti-cvetochnyy-max-2027'] }),

];
