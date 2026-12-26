// Статьи под узкие запросы по 1С: свертка, загрузка из Excel, Альфа-Авто, сервер 1С, сканер (партия 26.12.2026, пакет B).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-26';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const CENA = (anchor, label) => ({ url: `${S}/ceny/#${anchor}`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-gear', label: 'Настройка и доработка 1С по часам' },
  { icon: 'ph-fill ph-file-xls', label: 'Загрузка и перенос данных в 1С' },
  { icon: 'ph-fill ph-barcode', label: 'Сканеры и маркировка Честный знак' },
  { icon: 'ph-fill ph-desktop', label: 'Приходящий администратор' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 6, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'svertka-bazy-1s-kogda-nuzhna-i-chem-riskuete-2027', heroIcon: 'ph-fill ph-archive',
    ctaInternal: CENA('dorabotka-1s', 'Свертка базы 1С: цены и заявка'),
    title: 'Свертка базы 1С: когда она нужна и чем вы рискуете',
    metaTitle: 'Свертка базы 1С: когда нужна и чем рискуете',
    metaDescription: 'Свертка базы 1С: когда она оправданна, что можно потерять, как сделать копию и пробный прогон, что проверить после и сколько стоит помощь.',
    excerpt: 'Когда сворачивать базу 1С, что уходит из рабочей базы, какие проверки сделать на копии и когда лучше позвать специалиста.',
    tags: ['свертка базы 1С', '1С:Бухгалтерия', 'резервная копия', 'архив базы', '1С'],
    relatedSlugs: ['rezervnoe-kopirovanie-1c-2026', '1s-tormozit-chto-uskorit-udalenno-poryadok-i-cena-2026', 'kak-vosstanovit-bazu-1s-povrezhdena-ili-udalena-2026', 'obnovlenie-1s-na-zakaz-platforma-konfiguraciya-i-dorabotannaya-baza-2026'] }),

  E({ slug: 'zagruzka-iz-excel-v-1s-nomenklatura-ceny-dokumenty-2027', heroIcon: 'ph-fill ph-file-xls',
    ctaInternal: CENA('dorabotka-1s', 'Настроить загрузку из Excel'),
    title: 'Загрузка в 1С из Excel: номенклатура, цены и документы',
    metaTitle: 'Загрузка в 1С из Excel: товары, цены, документы',
    metaDescription: 'Загрузка в 1С из Excel: как подготовить файл, загрузить номенклатуру и цены в Бухгалтерии, избежать дублей и когда нужна своя обработка.',
    excerpt: 'Подготовка таблицы, штатная загрузка номенклатуры и цен, частые ошибки и случаи, когда нужна отдельная обработка.',
    tags: ['загрузка из Excel', '1С', 'номенклатура', 'цены в 1С', 'обработка 1С'],
    relatedSlugs: ['perenos-dannyh-iz-staroy-programmy-2026', 'nastroyka-1s-upravlenie-torgovley-pod-sklad-i-prodazhi-2027', 'uslugi-programmista-1s-chto-zakazat-razovo-2027', 'rezervnoe-kopirovanie-1c-2026'] }),

  E({ slug: 'nastroyka-alfa-avto-dlya-avtoservisa-2027', heroIcon: 'ph-fill ph-car',
    ctaInternal: CENA('dorabotka-1s', 'Настроить Альфа-Авто: заявка'),
    title: 'Настройка Альфа-Авто для автосервиса: порядок по шагам',
    metaTitle: 'Настройка Альфа-Авто для автосервиса по шагам',
    metaDescription: 'Настройка Альфа-Авто для автосервиса: параметры учета, склады и цеха, автоработы и нормочасы, заказ-наряд, права, частые затыки и цена.',
    excerpt: 'Что настроить в Альфа-Авто до первого заказ-наряда, где чаще всего возникают затыки и что прислать для оценки.',
    tags: ['Альфа-Авто', 'настройка Альфа-Авто', 'автосервис', 'заказ-наряд', '1С-Рарус'],
    relatedSlugs: ['programma-dlya-avtoservisa-2026', 'avtoservis-i-shinomontazh-s-nulya-zakaz-naryad-garantiya-otkhody-2026', 'napominaniya-to-avtoservis-2026', 'it-dlya-avtoservisa-2026'] }),

  E({ slug: 'oshibka-soedineniya-s-serverom-1s-chto-proverit-2027', heroIcon: 'ph-fill ph-plugs',
    ctaInternal: CENA('dorabotka-1s', 'Починить соединение с сервером 1С'),
    title: 'Ошибка соединения с сервером 1С: что проверить по порядку',
    metaTitle: 'Ошибка соединения с сервером 1С: что проверить',
    metaDescription: 'Ошибка соединения с сервером 1С: безопасные шаги, служба и процессы, порты 1540, 1541 и 1560-1591, имя сервера, версии и когда звать мастера.',
    excerpt: 'Как по порядку найти причину: служба, порты, имя сервера, версия платформы и сервер баз данных. Без опасных действий.',
    tags: ['сервер 1С', 'ошибка соединения', 'порты 1С', 'кластер серверов', '1С'],
    relatedSlugs: ['1s-ne-zapuskaetsya-chto-proverit-i-kogda-zvat-specialista-2026', 'perenesti-1s-na-drugoj-kompyuter-bazy-i-licenzii-bez-poter-2026', 'kakoj-server-nuzhen-dlya-1s-kak-vybrat-i-nastroit-2026', '1s-na-linux-i-astra-linux-ustanovka-servera-i-perenos-bazy-2026'] }),

  E({ slug: 'nastroyka-skanera-shtrihkodov-1s-i-chestnyy-znak-2027', heroIcon: 'ph-fill ph-barcode',
    ctaInternal: CENA('markirovka-chestnyy-znak', 'Настроить сканер и маркировку'),
    title: 'Настройка сканера штрих кода для 1С и Честного знака',
    metaTitle: 'Настройка сканера штрих кода: 1С и Честный знак',
    metaDescription: 'Настройка сканера штрих кода для 1С и маркировки: 2D-модель, клавиатурный и COM-режим, разделитель GS, тест в 1С, таблица неисправностей.',
    excerpt: 'Почему сканер читает, а 1С не принимает код маркировки: режим подключения, разделитель GS, тест и пробная продажа.',
    tags: ['сканер штрихкодов', 'настройка сканера штрих кода', 'Честный знак', 'Data Matrix', '1С'],
    relatedSlugs: ['nastrojka-chestnogo-znaka-v-1s-i-na-kasse-skaner-i-lokalnyj-modul-2026', 'chestnyy-znak-podklyuchenie-poshagovo-2026', 'nastrojka-tsd-na-sklade-podklyuchenie-k-1s-priemka-i-inventarizaciya-2026', 'nastroyka-printera-etiketok-shablony-i-pechat-iz-ucheta-2027'] }),

];
