// Статьи «программа для …»: раскрой, опросы, согласование документов, прайс-листы, ценники (партия 28.12.2026, пакет B).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-28';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для учёта и документов', services: [
  { icon: 'ph-fill ph-app-window', label: 'Веб-программы под ваш процесс' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Связка с 1С и учётными системами' },
  { icon: 'ph-fill ph-chat-circle', label: 'Боты в MAX и Telegram для отметок и напоминаний' },
  { icon: 'ph-fill ph-chart-bar', label: 'Отчёты и уведомления руководителю' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development',
      ctaInternal: P('programma-ucheta-na-zakaz', 'Программа учёта под ваш процесс'),
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'programma-dlya-raskroya-2027', heroIcon: 'ph-fill ph-scissors',
    title: 'Программа для раскроя: ЛДСП и металл, учет обрезков и связка с заказами',
    metaTitle: 'Программа для раскроя ЛДСП и металла: остатки и заказы',
    metaDescription: 'Программа для раскроя листа и хлыста: какие готовые есть, как связать с заказами и обрезками и когда нужна своя. Разработка связки от 60 000 ₽.',
    excerpt: 'Какие задачи раскроя решают готовые программы, что остается за их пределами и когда стоит заказать связку с заказами и остатками.',
    tags: ['раскрой', 'ЛДСП', 'металл', 'учет остатков', 'производство'],
    relatedSlugs: ['programma-dlya-mebelnogo-proizvodstva-zakazy-zamery-ceh-2027', 'mebel-na-zakaz-3d-konstruktor-raskroy-demo-keys-2026', 'metalloizdeliya-svarka-raschet-zakaza-2026', 'programma-dlya-rascheta-sebestoimosti-2027'] }),

  E({ slug: 'programma-dlya-oprosa-2027', heroIcon: 'ph-fill ph-chart-bar',
    title: 'Программа для опроса клиентов и сотрудников: форма, бот или своя система',
    metaTitle: 'Программа для опроса клиентов и сотрудников: что выбрать',
    metaDescription: 'Программа для опроса клиентов и сотрудников: форма, бот или своя система, 152-ФЗ, ответы сразу в таблице. Бот-опрос по моему прайсу от 30 000 ₽.',
    excerpt: 'Когда хватит готовой формы, когда нужен бот с запуском по событию и что проверить по 152-ФЗ до первого вопроса.',
    tags: ['опрос клиентов', 'опрос сотрудников', 'бот для опроса', 'анкета', '152-ФЗ'],
    relatedSlugs: ['opros-sotrudnikov-enps-cherez-bota-anonimnost-2026', 'opros-v-kanale-max-odnoy-knopkoy-vstroennyy-ili-bot-2027', 'ocenka-posle-uslugi-csat-reyting-masterov-i-filialov-2026', 'nps-indeks-loyalnosti-2026'] }),

  E({ slug: 'programma-dlya-soglasovaniya-dokumentov-2027', heroIcon: 'ph-fill ph-check-circle',
    title: 'Программа для согласования документов: маршрут, сроки, замечания и кто задерживает',
    metaTitle: 'Программа для согласования документов: маршрут и сроки',
    metaDescription: 'Программа для согласования документов: маршруты, сроки, версии и замечания, 1С, Битрикс24 или своя. Разработка под ваш процесс от 60 000 ₽.',
    excerpt: 'Что должна уметь программа согласования, чем отметка «согласовано» отличается от подписи и когда хватит готовой системы.',
    tags: ['согласование документов', 'маршрут согласования', 'документооборот', 'электронная подпись', '1С'],
    relatedSlugs: ['soglasovanie-schetov-na-oplatu-2026', 'zayavki-na-zakupku-s-soglasovaniem-2026', 'nastrojka-1s-dokumentooborota-marshruty-soglasovaniya-na-zakaz-2026', 'kontrol-materialov-1c-rasshirenie-keys-2026'] }),

  E({ slug: 'programma-dlya-prays-listov-2027', heroIcon: 'ph-fill ph-list-bullets',
    title: 'Программа для прайс-листов: цены из учета, свои для каждого клиента, PDF и ссылка',
    metaTitle: 'Программа для прайс-листов из учета с ценами под клиента',
    metaDescription: 'Программа для прайс-листов: из учета в PDF, Excel и по ссылке, разные цены клиентам, оговорки по ГК. Своя программа по прайсу от 30 000 ₽.',
    excerpt: 'Как собирать розничный, оптовый и личные прайсы из одной базы, что говорит ГК об оферте и когда хватит МойСклад или 1С.',
    tags: ['прайс-лист', 'ценообразование', 'опт', 'публичная оферта', '1С'],
    relatedSlugs: ['onlayn-prays-list-2026', 'b2b-katalog-cena-pod-klienta-2026', 'personalnye-ceny-postoyannym-klientam-2026', 'programma-dlya-optovoy-torgovli-praysy-dilery-dolgi-2027'] }),

  E({ slug: 'programma-dlya-cennikov-2027', heroIcon: 'ph-fill ph-tag',
    title: 'Программа для ценников: печать пачкой из своей базы, переоценка и штрихкод',
    metaTitle: 'Программа для ценников: печать пачкой и переоценка',
    metaDescription: 'Программа для ценников: печать пачкой из базы, переоценка, штрихкод и что указать по правилам 2026 года. Своя программа от 30 000 ₽.',
    excerpt: 'Что должно быть на ценнике по постановлению № 657, как печатать только изменившиеся цены и когда хватит готового редактора.',
    tags: ['ценники', 'печать ценников', 'переоценка', 'штрихкод', 'розница'],
    relatedSlugs: ['nastroyka-printera-etiketok-shablony-i-pechat-iz-ucheta-2027', 'programma-dlya-magazina-bez-1c-uchet-ostatki-kassa-2027', 'zakon-o-russkom-yazyke-menyu-prays-kartochki-tovarov-vyveska-2026', 'programma-dlya-prays-listov-2027'] }),

];
