// Статьи под запросы «настройка ...»: 1С:ERP, iiko, Комплексная автоматизация, Тильда, РЕД ОС (партия 26.12.2026, пакет B).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-26';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const CENA = (anchor, label) => ({ url: `${S}/ceny/#${anchor}`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-gear', label: 'Настройка и доработка 1С по часам' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Обмен учётной системы с сайтом, CRM и ботом' },
  { icon: 'ph-fill ph-globe', label: 'Настройка и доработка сайтов' },
  { icon: 'ph-fill ph-desktop', label: 'Рабочие места и переход на российское ПО' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'nastroyka-1s-erp-s-chego-nachat-i-smeta-2027', heroIcon: 'ph-fill ph-factory',
    ctaInternal: CENA('dorabotka-1s', 'Цены на работы по 1С и заявка'),
    title: 'Настройка 1С ERP: с чего начать и из чего складывается смета',
    metaTitle: 'Настройка 1С ERP: порядок работ и смета',
    metaDescription: 'Настройка 1С ERP по шагам: что решить до начала, какие участки включать первыми, как перенести остатки, принять этап и из чего складывается смета.',
    excerpt: 'Что включать в 1С:ERP первым, в каком порядке настраивать, как переносить данные, из каких строк состоит смета и как принять этап.',
    tags: ['1С:ERP', 'настройка 1С ERP', 'внедрение 1С', 'смета', 'начальные остатки'],
    relatedSlugs: ['nastroyka-1s-kompleksnaya-avtomatizaciya-2027', 'uslugi-po-nastroyke-1s-udalenno-chto-vhodit-i-skolko-stoit-2027', 'uslugi-programmista-1s-chto-zakazat-razovo-2027', 'staraya-1s-77-upp-i-markirovka-most-ili-pereezd-2026'] }),

  E({ slug: 'nastroyka-iiko-dlya-kafe-i-restorana-2027', heroIcon: 'ph-fill ph-fork-knife', category: 'industries',
    ctaInternal: P('obshchepit', 'Решения для кафе и ресторанов'),
    title: 'Настройка iiko для кафе и ресторана: склад, техкарты, касса',
    metaTitle: 'Настройка iiko для кафе и ресторана: порядок и цена',
    metaDescription: 'Настройка iiko по шагам: склады, номенклатура, технологические карты, касса и права. Что подготовить, где расходится склад и сколько стоит помощь.',
    excerpt: 'Порядок настройки iiko от складов и техкарт до кассы и отчётов, что подготовить заранее, почему не сходятся остатки и ориентиры по цене.',
    tags: ['iiko', 'настройка iiko', 'технологические карты', 'общепит', 'складской учёт'],
    relatedSlugs: ['dostavka-edy-iiko-sibir-2027', 'integraciya-iiko-s-1s-vyruchka-i-spisaniya-bez-dvojnogo-vvoda-2026', 'iiko-r-keeper-otchety-vladelcu-2026', 'iiko-ili-r-keeper-chto-vybrat-2026'] }),

  E({ slug: 'nastroyka-1s-kompleksnaya-avtomatizaciya-2027', heroIcon: 'ph-fill ph-stack',
    ctaInternal: CENA('dorabotka-1s', 'Оценить настройку 1С'),
    title: 'Настройка 1С Комплексная автоматизация: порядок и что решить до старта',
    metaTitle: 'Настройка 1С Комплексная автоматизация: шаги и цена',
    metaDescription: 'Настройка 1С Комплексная автоматизация: кому подходит, какие решения принять заранее, порядок настройки и переноса данных, проверка этапа и цены.',
    excerpt: 'Кому подходит Комплексная автоматизация, что решить до настройки, порядок работ, перенос данных, обмены и ориентиры по цене.',
    tags: ['1С:Комплексная автоматизация', 'настройка 1С', '1С КА', 'перенос данных', 'учёт на производстве'],
    relatedSlugs: ['nastroyka-1s-erp-s-chego-nachat-i-smeta-2027', 'nastroyka-1s-upravlenie-torgovley-pod-sklad-i-prodazhi-2027', 'uslugi-po-nastroyke-1s-udalenno-chto-vhodit-i-skolko-stoit-2027', 'nastroyka-1s-otchetnosti-sdacha-otchetov-iz-programmy-2027'] }),

  E({ slug: 'nastroyka-sayta-na-tilde-chto-vhodit-i-skolko-stoit-2027', heroIcon: 'ph-fill ph-globe',
    ctaInternal: CENA('razrabotka-po-chasam', 'Разовые работы по сайту: цены и заявка'),
    title: 'Услуги по настройке Тильды: что входит и сколько стоит',
    metaTitle: 'Услуги по настройке Тильды: домен, формы, цена',
    metaDescription: 'Услуги по настройке Тильды: домен и HTTPS, формы и заявки, аналитика, SEO, оплата и мобильная версия. Что сделать самому и сколько стоит.',
    excerpt: 'Что входит в настройку сайта на Тильде, как проверить домен и доставку заявок, что владелец может сделать сам и ориентиры по цене.',
    tags: ['Тильда', 'настройка Тильды', 'домен', 'формы заявок', 'лендинг'],
    relatedSlugs: ['uyti-s-tildy-wix-na-svoy-sayt-2027', 'tilda-ili-wordpress-2026', 'zayavki-s-sayta-v-telegram-i-celi-metriki-2026', 'priem-oplaty-na-sayt-yukassa-2026'] }),

  E({ slug: 'nastroyka-red-os-na-rabochih-mestah-2027', heroIcon: 'ph-fill ph-desktop',
    ctaInternal: P('importozameshchenie-ofisa', 'Импортозамещение офиса: заявка'),
    title: 'Настройка РЕД ОС на рабочих местах: порядок перехода',
    metaTitle: 'Настройка РЕД ОС: принтеры, 1С, электронная подпись',
    metaDescription: 'Настройка РЕД ОС на рабочих местах: инвентаризация, установка, принтеры, 1С, электронная подпись, программы для Windows, пилотное место и цены.',
    excerpt: 'Что проверить до перехода на РЕД ОС, порядок настройки рабочего места, 1С и электронная подпись, программы для Windows и пилот.',
    tags: ['РЕД ОС', 'настройка РЕД ОС', 'импортозамещение', 'Linux в офисе', '1С на Linux'],
    relatedSlugs: ['nastroyka-kriptopro-i-elektronnoy-podpisi-na-rabochem-meste-2027', '1s-na-linux-i-astra-linux-ustanovka-servera-i-perenos-bazy-2026', 'migraciya-na-astra-linux-2026', 'winboat-windows-programmy-v-linux-kogda-ofis-uhodit-s-windows-2026'] }),

];
