// 30.12.2026, партия 54, часть B: путевой лист трактора, учетный лист тракториста, сайт фермерского хозяйства.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'industries', toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'putevoy-list-traktora-v-programme-2027', heroIcon: 'ph-fill ph-tractor',
    title: 'Путевой лист трактора в программе: когда нужен и что заполняется само',
    metaTitle: 'Путевой лист трактора: когда нужен и как вести в программе',
    metaDescription: 'Путевой лист трактора: когда нужен, что с формой 412-АПК, какие поля вести и что взять из GPS. Лист из данных трекера от 60 000 ₽, а когда хватит 1С.',
    excerpt: 'Поле и дорога оформляются по-разному. Статус формы 412-АПК, поля своего бланка, данные из трекера, подписи и варианты: бланк, 1С или программа.',
    tags: ['путевой лист трактора', '412-АПК', 'сельское хозяйство', 'GPS', '1С'],
    ctaInternal: P('putevye-listy-iz-trekera', 'Путевые листы из трекера'),
    servicesOffer: { title: 'Что я делаю для учета техники', services: [
      { icon: 'ph-fill ph-map-pin', label: 'Черновик путевого листа из данных трекера' },
      { icon: 'ph-fill ph-clipboard-text', label: 'Задания на смену и отметки с телефона' },
      { icon: 'ph-fill ph-arrows-left-right', label: 'Передача закрытых листов в 1С' },
      { icon: 'ph-fill ph-gas-pump', label: 'Сверка топлива с заправками' },
    ]},
    relatedSlugs: ['uchetnyy-list-traktorista-i-sdelnaya-zarplata-2027', 'uchet-topliva-i-gsm-po-mashinam-2026', 'sistema-kontrolya-topliva-datchiki-slivy-i-otchet-2027', 'programma-dlya-ucheta-spectehniki-2027'] }),

  E({ slug: 'uchetnyy-list-traktorista-i-sdelnaya-zarplata-2027', heroIcon: 'ph-fill ph-clipboard-text', readingMinutes: 8,
    title: 'Учетный лист тракториста и сдельная зарплата: нормы, расценки и перенос в 1С',
    metaTitle: 'Учетный лист тракториста: сдельная зарплата и 1С',
    metaDescription: 'Учетный лист тракториста-машиниста: статус формы 411-АПК, нормы и расценки, гектары и смены, простои и брак по ТК, передача в 1С. Ввод от 60 000 ₽.',
    excerpt: 'Что записывать в строке, как хранить нормы и расценки, как оплачивать брак и простои по ТК и как передать принятую выработку в расчет зарплаты.',
    tags: ['учетный лист тракториста', '411-АПК', 'сдельная зарплата', 'нормы выработки', '1С'],
    ctaInternal: P('programma-ucheta-na-zakaz', 'Программа учета на заказ'),
    servicesOffer: { title: 'Что я делаю для учета выработки', services: [
      { icon: 'ph-fill ph-clipboard-text', label: 'Задания и отметки трактористов с телефона' },
      { icon: 'ph-fill ph-calculator', label: 'Нормы и расценки с датами действия' },
      { icon: 'ph-fill ph-arrows-left-right', label: 'Передача принятой выработки в 1С' },
      { icon: 'ph-fill ph-chart-bar', label: 'Отчеты по полям, бригадам и топливу' },
    ]},
    relatedSlugs: ['putevoy-list-traktora-v-programme-2027', 'programma-dlya-ceha-naryady-sdelnaya-2026', 'uchet-topliva-i-gsm-po-mashinam-2026', 'programma-dlya-ucheta-spectehniki-2027'] }),

  E({ slug: 'sayt-fermerskogo-hozyaystva-s-zakazami-2027', heroIcon: 'ph-fill ph-storefront',
    title: 'Сайт фермерского хозяйства с заказами: сезон, весовой товар и доставка',
    metaTitle: 'Сайт фермерского хозяйства с заказами и доставкой по дням',
    metaDescription: 'Сайт фермерского хозяйства: каталог по сезону, весовой товар, предзаказ, доставка по дням, касса и документы. Лендинг от 40 000 ₽, магазин от 200 000 ₽.',
    excerpt: 'Что должен уметь сайт хозяйства с заказами, какие правила продажи действуют, что проверить по кассе и ветдокументам и когда хватит чата и таблицы.',
    tags: ['сайт фермерского хозяйства', 'КФХ', 'доставка продуктов', 'предзаказ', '54-ФЗ'],
    ctaInternal: P('myasnaya-lavka-fermerskie', 'Заказы фермерских продуктов'),
    servicesOffer: { title: 'Что я делаю для хозяйств', services: [
      { icon: 'ph-fill ph-storefront', label: 'Сайт с каталогом, сезоном и предзаказом' },
      { icon: 'ph-fill ph-scales', label: 'Заказы на весовой товар и лимиты партий' },
      { icon: 'ph-fill ph-truck', label: 'Дни и районы доставки, листы сборки' },
      { icon: 'ph-fill ph-credit-card', label: 'Оплата, чеки и связка с 1С' },
    ]},
    relatedSlugs: ['predzakaz-s-predoplatoy-2026', 'podpiska-na-produkty-ot-fermerov-2027', 'kraftovaya-ferma-s-dostavkoy-po-podpiske-s-nulya-veterinarnye-dokumenty-merkuriy-2026', 'novye-pravila-prodazhi-tovarov-2026-internet-magazin'] }),

];
