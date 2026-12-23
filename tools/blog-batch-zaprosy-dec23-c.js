// Статьи под реальные поисковые запросы: калькуляторы сметы и переезда, парсеры, мониторинг сайтов (партия 23.12.2026, группа C).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-23';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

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

  E({ slug: 'kalkulyator-smety-plitochnyh-rabot-i-teplyj-pol-onlayn-2027', heroIcon: 'ph-fill ph-calculator', category: 'industries', readingMinutes: 9,
    ctaInternal: P('konfigurator-produkcii', 'Заказать калькулятор на сайт'),
    title: 'Смета плиточных работ онлайн: калькулятор на сайт и тёплый пол',
    metaTitle: 'Смета плиточных работ онлайн и расчёт тёплого пола',
    metaDescription: 'Смета плиточных работ онлайн: из чего состоит расчёт, калькулятор на сайт бригады, что считает проектирование тёплого пола онлайн, сколько это стоит.',
    excerpt: 'Клиент хочет цену до звонка, а мастер считает каждую ванную по телефону. Разбираю позиции сметы на плитку, пример расчёта, раскладку тёплого пола онлайн и бюджет калькулятора по моему прайсу.',
    tags: ['смета плиточных работ', 'калькулятор на сайт', 'тёплый пол', 'проектирование онлайн', 'ремонтная бригада'],
    relatedSlugs: ['kalkulyator-teplogo-pola-otopleniya-2026', 'kalkulyator-remonta-kvartiry-2026', 'remontnye-brigady-smeta-etapy-oplata-2026', 'kalkulyator-stoimosti-na-sayt-2026'] }),

  E({ slug: 'kalkulyator-pereezda-dlya-sayta-perevozchika-formula-i-nastroyka-2027', heroIcon: 'ph-fill ph-truck', category: 'industries', readingMinutes: 8,
    ctaInternal: P('gruzoperevozki-pereezdy', 'Автоматизировать перевозки и переезды'),
    title: 'Калькулятор переезда для сайта перевозчика: формула и бюджет',
    metaTitle: 'Калькулятор переезда на сайт перевозчика: формула',
    metaDescription: 'Калькулятор переезда для сайта перевозчика: формула цены, оценка времени, доплаты за этаж и упаковку, сложные случаи для диспетчера и бюджет по моему прайсу.',
    excerpt: 'Цена переезда держится на формуле и честной оценке времени. Показываю структуру расчёта с примером, ошибки, которые съедают маржу перевозчика, случаи для диспетчера и бюджет калькулятора.',
    tags: ['калькулятор переезда', 'грузоперевозки', 'сайт перевозчика', 'расчёт стоимости', 'заявки'],
    relatedSlugs: ['kalkulyator-pereezda-gruzoperevozok-2026', 'gruzchiki-pereezd-smeta-brigada-akt-2026', 'gruzoperevozki-i-pereezdy-na-gazeli-s-nulya-zayavki-strahovanie-2026', 'avtomatizaciya-pereezda-smena-adresa-2027'] }),

  E({ slug: 'parser-na-zakaz-zakonnost-po-pervoistochnikam-i-cena-csv-2027', heroIcon: 'ph-fill ph-database', readingMinutes: 9,
    ctaInternal: P('razovye-zadachi-skripty-parsery', 'Заказать парсер или выгрузку'),
    title: 'Парсер на заказ: что законно, сколько стоит, выгрузка в CSV',
    metaTitle: 'Парсер на заказ: законность, цена, выгрузка в CSV',
    metaDescription: 'Парсер для сбора данных на заказ: что говорят ГК, 152-ФЗ и условия площадок, как выглядит CSV с ценами, сколько стоит простой и регулярный парсер по часам.',
    excerpt: 'Проверяю по текстам норм и обзорам, где проходит граница законного парсинга: право на базу данных, персональные данные, условия площадок. Показываю формат CSV и считаю цену парсера часами.',
    tags: ['парсер на заказ', 'сбор данных', 'парсинг законность', 'CSV', '152-ФЗ'],
    relatedSlugs: ['parser-dannyh-na-zakaz-2026', 'parser-cen-wb-ozon-v-tablicu-2026', 'konkurentnaya-razvedka-legalno-2026', 'parser-perestal-rabotat-prichiny-i-podderzhka-2026'] }),

  E({ slug: 'parser-google-play-na-zakaz-otzyvy-konkurenty-chto-razresheno-2027', heroIcon: 'ph-fill ph-magnifying-glass', readingMinutes: 8,
    ctaInternal: P('razovye-zadachi-skripty-parsery', 'Заказать парсер отзывов'),
    title: 'Парсер Google Play (Гугл Плей) на заказ: отзывы и конкуренты',
    metaTitle: 'Парсер Google Play (Гугл Плей) на заказ: отзывы',
    metaDescription: 'Парсер Google Play (Гугл Плей) на заказ: что собирают, официальный API для своего приложения, правила площадки для чужих, отчёт по отзывам и бюджет по часам.',
    excerpt: 'Для своего приложения у Google Play есть официальный API, для конкурентов остаются публичные страницы. Разбираю, что можно собрать, что говорят правила площадки и сколько стоит отчёт по отзывам.',
    tags: ['парсер Google Play', 'парсер гугл плей', 'отзывы приложений', 'мониторинг конкурентов', 'парсинг на заказ'],
    relatedSlugs: ['google-play-scraper-otzyvy-i-konkurenty-v-store-2026', 'ii-otvety-na-otzyvy-2026', 'monitoring-cen-konkurentov-2026', 'parser-dannyh-na-zakaz-2026'] }),

  E({ slug: 'svoy-parser-cen-i-nalichiya-vmesto-servisov-skolko-stoit-2027', heroIcon: 'ph-fill ph-chart-line-up', category: 'sales', readingMinutes: 9,
    ctaInternal: P('razovye-zadachi-skripty-parsery', 'Посчитать свой парсер цен'),
    title: 'Парсер цен и наличия конкурентов: свой вместо сервиса, цена',
    metaTitle: 'Парсер цен и наличия конкурентов: свой или сервис',
    metaDescription: 'Парсер наличия и мониторинг цен конкурентов: тарифы сервисов на декабрь 2026, арифметика на три года, когда выгоднее свой парсер и что он видит по наличию.',
    excerpt: 'Подписка на сервис или собственный сбор цен. Сравниваю по проверенным тарифам MarketParser и Priceva, считаю три года и называю условия, при которых свой парсер окупается, а при которых лучше взять сервис.',
    tags: ['парсер наличия', 'мониторинг цен конкурентов', 'свой парсер', 'MarketParser', 'Priceva'],
    relatedSlugs: ['monitoring-cen-konkurentov-2026', 'monitoring-assortimenta-konkurentov-2026', 'parser-cen-wb-ozon-v-tablicu-2026', 'priceghost-monitoring-cen-2026'] }),

  E({ slug: 'monitoring-izmeneniy-na-sayte-konkurenta-kak-nastroit-2027', heroIcon: 'ph-fill ph-bell-ringing', category: 'sales', readingMinutes: 9,
    ctaInternal: P('razovye-zadachi-skripty-parsery', 'Настроить слежение за конкурентами'),
    title: 'Мониторинг изменений на сайте конкурента: как настроить',
    metaTitle: 'Мониторинг изменений на сайте: как настроить за вечер',
    metaDescription: 'Мониторинг изменений на сайте конкурента: что отслеживать, 4 способа, настройка changedetection.io (чендждетекшн), фильтры шума, sitemap, бюджет.',
    excerpt: 'Цены, наличие, новые страницы и тексты конкурента без ежедневных заходов. Пошагово: выбор страниц, установка инструмента, фильтры от шума, уведомления в Telegram, слежение за sitemap и правила реакции.',
    tags: ['мониторинг изменений на сайте', 'слежение за конкурентами', 'changedetection.io', 'уведомления Telegram', 'sitemap'],
    relatedSlugs: ['changedetection-monitoring-saytov-2026', 'priceghost-monitoring-cen-2026', 'monitoring-cen-konkurentov-2026', 'apprise-uvedomleniya-iz-lyuboy-sistemy-v-telegram-i-drugie-kanaly-2026'] }),
];
