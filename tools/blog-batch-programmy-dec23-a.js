// Статьи под запросы «программа для ...»: заявки, склад, магазин, рабочее время, гостиница (партия 23.12.2026, пакет A).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-23';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-database', label: 'Программы учёта под ваш процесс' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка учёта с 1С, сайтом и мессенджерами' },
  { icon: 'ph-fill ph-robot', label: 'Боты для заявок, отметок и напоминаний' },
  { icon: 'ph-fill ph-gear', label: 'Настройка готовых учётных систем' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 8, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'programma-dlya-ucheta-zayavok-excel-oblako-ili-svoya-2027', heroIcon: 'ph-fill ph-clipboard-text',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Разобрать учёт заявок'),
    title: 'Программа для учёта заявок: Excel, облако или своя',
    metaTitle: 'Программа для учёта заявок: Excel, облако или своя',
    metaDescription: 'Программа для учета заявок: когда хватит Excel, какие облачные сервисы есть, когда нужна своя и сколько она стоит. Заявки на ремонт, закупку, поставку.',
    excerpt: 'Три варианта учёта заявок: таблица, облачный сервис и своя программа. Какие поля нужны для ремонта, закупки и поставки, что есть из готового и ориентиры по цене.',
    tags: ['учёт заявок', 'программа для заявок', 'Excel', 'Битрикс24', 'Okdesk'],
    relatedSlugs: ['zayavki-remont-servisnyy-centr-2026', 'zayavki-na-zakupku-s-soglasovaniem-2026', 'vnutrennie-zayavki-v-ofise-cherez-bota-2026', 'programma-ucheta-na-zakaz-2026'] }),

  E({ slug: 'programma-dlya-sklada-malogo-biznesa-kak-vybrat-2027', heroIcon: 'ph-fill ph-warehouse', category: 'industries',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Разобрать учёт склада'),
    title: 'Программа для склада малого бизнеса: как выбрать',
    metaTitle: 'Программа для склада малого бизнеса: как выбрать',
    metaDescription: 'Программа для склада и учета склада малого бизнеса: что должна уметь, какие готовые есть, когда нужна своя и сколько стоят настройка и переход.',
    excerpt: 'Как выбрать программу для склада: что проверить в МойСклад, 1С:УНФ, Контур.Маркет, Saby и InvenTree, когда нужна доработка и как перенести остатки.',
    tags: ['склад', 'учёт склада', 'МойСклад', '1С:УНФ', 'ТСД'],
    relatedSlugs: ['skladskoy-uchet-v-tablice-poka-rano-dlya-1s-kogda-perehodit-2026', 'sklad-bez-1c-uchet-na-telefone-2026', 'moysklad-ili-1s-unf-dlya-magazina-2027', 'tsd-dlya-malenkogo-sklada-skolko-stoit-2027'] }),

  E({ slug: 'programma-dlya-magazina-bez-1c-uchet-ostatki-kassa-2027', heroIcon: 'ph-fill ph-storefront', category: 'industries',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Разобрать учёт в магазине'),
    title: 'Программа для магазина без 1С: учёт, остатки и касса',
    metaTitle: 'Программа для магазина без 1С: учёт, остатки, касса',
    metaDescription: 'Программа для магазина без 1С: учёт товаров, остатки и касса по 54-ФЗ, маркировка и ТС ПИоТ, обзор готовых сервисов и ориентиры по цене.',
    excerpt: 'Что должна уметь программа для магазина, что требуют 54-ФЗ и маркировка на декабрь 2026, какие готовые сервисы есть и когда нужна доработка.',
    tags: ['программа для магазина', 'касса', '54-ФЗ', 'ТС ПИоТ', 'МойСклад'],
    relatedSlugs: ['onlayn-kassa-54-fz-2026', 'tc-piot-kassa-ne-probivaet-markirovannyy-tovar-2026', 'evotor-atol-ili-oblachnaya-kassa-2026', 'reviziya-v-magazine-bez-zakrytiya-2026'] }),

  E({ slug: 'programma-dlya-ucheta-rabochego-vremeni-i-tabel-2027', heroIcon: 'ph-fill ph-clock',
    ctaInternal: P('tabel-grafiki-smen', 'Обсудить табель и смены'),
    title: 'Программа для учёта рабочего времени и табель: что выбрать',
    metaTitle: 'Программа для учёта рабочего времени и табель',
    metaDescription: 'Программа для учета рабочего времени: табель по ТК РФ, отметки прихода и ухода, контроль за компьютером, обзор готовых решений и цены на свою.',
    excerpt: 'Три разные задачи под одним названием: табель, приход и уход, контроль за компьютером. Что требует ТК РФ, способы отметок, готовые программы и ориентиры по цене.',
    tags: ['учёт рабочего времени', 'табель', 'смены', 'приход и уход', '1С:ЗУП'],
    relatedSlugs: ['uchet-rabochego-vremeni-tabel-2026', 'uchet-prihoda-i-uhoda-cherez-bota-2026', 'tabel-smen-qr-geolokaciya-2026', 'kimai-uchet-rabochego-vremeni-2026'] }),

  E({ slug: 'programma-dlya-gostinicy-i-mini-otelya-kak-vybrat-2027', heroIcon: 'ph-fill ph-bed', category: 'industries',
    ctaInternal: P('bronirovanie-otel-glamping', 'Бронирование для отеля'),
    title: 'Программа для гостиницы и мини-отеля: что выбрать',
    metaTitle: 'Программа для гостиницы и мини-отеля: что выбрать',
    metaDescription: 'Программа для гостиницы и мини-отеля: шахматка, менеджер каналов и бронирование, правила с марта 2026, обзор PMS и сколько стоит дописать своё.',
    excerpt: 'Что должна уметь программа для гостиницы, что изменилось в правилах с 2026 года, какие системы бывают (TravelLine, Bnovo, RealtyCalendar, QloApps) и что дописывать своё.',
    tags: ['гостиница', 'мини-отель', 'PMS', 'бронирование', 'менеджер каналов'],
    relatedSlugs: ['it-dlya-mini-gostinicy-hostela-2026', 'beskontaktnoe-zaselenie-mini-otel-apartamenty-2026', 'sayt-gostinicy-obyazatelnaya-informaciya-reestr-2026', 'qloapps-bronirovanie-oteley-2026'] }),

];
