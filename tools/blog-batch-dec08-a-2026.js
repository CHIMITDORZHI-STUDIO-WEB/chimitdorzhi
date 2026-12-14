// Статьи про Битрикс24, перенос данных и путевые листы (серия «декабрь А», 08.12.2026).
// Каждая заканчивается разделом «как делаю я и что нужно от заказчика» и ссылками на существующие материалы.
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

  E({ slug: 'bitrix24-novosibirsk-omsk-s-chego-nachat-2027', heroIcon: 'ph-fill ph-map-pin', category: 'sales', readingMinutes: 7,
    ctaInternal: SV('business-automation', 'Обсудить внедрение Битрикс24'),
    title: 'Битрикс24 в Новосибирске и Омске: с чего начать, как выбрать исполнителя',
    metaTitle: 'Битрикс24 в Новосибирске и Омске: как выбрать исполнителя',
    metaDescription: 'Внедрение Битрикс24 в Новосибирске и Омске: с чего начать, местный или удалённый исполнитель, часовые пояса, чеклист проверки подрядчика и что нужно от вас.',
    excerpt: 'Компании из Новосибирска и Омска выбирают между местным и удалённым исполнителем. Разбираю, с чего начать внедрение Битрикс24, как считать окно связи с разницей в 4 и 3 часа и что проверить до договора.',
    tags: ['Битрикс24', 'внедрение', 'Новосибирск', 'Омск', 'исполнитель'],
    relatedSlugs: ['vnedrenie-bitrix24-ulan-ude-krasnoyarsk-kaliningrad-2026', 'crm-bitrix24-chita-2026', 'crm-bitrix24-irkutsk-2026', 'skolko-stoit-vnedrenie-bitrix24-2027'] }),

  E({ slug: 'perenos-iz-amocrm-i-excel-v-bitrix24-bez-poter-2027', heroIcon: 'ph-fill ph-arrows-left-right', readingMinutes: 8,
    ctaInternal: P('integraciya-sistem', 'Перенести данные в Битрикс24'),
    title: 'Из amoCRM (амоЦРМ) или Excel (Эксель) в Битрикс24: перенос без потерь',
    metaTitle: 'Перенос из amoCRM (амоЦРМ) и Excel (Эксель) в Битрикс24',
    metaDescription: 'Как перенести контакты, компании и сделки из amoCRM или Excel в Битрикс24: порядок импорта CSV, дубли, ограничения, приложения Маркета и проверка.',
    excerpt: 'Переезд в Битрикс24 пугает потерей базы. Показываю порядок импорта из CSV по справке Битрикс24, что умеют приложения для переноса из amoCRM, какие ограничения известны заранее и как проверить результат.',
    tags: ['Битрикс24', 'amoCRM', 'Excel', 'перенос данных', 'импорт CSV'],
    relatedSlugs: ['perehod-s-crm-na-crm-perenos-dannyh-2026', 'perenos-klientskoy-bazy-iz-excel-v-crm-bez-dublirovaniya-2026', 'bitrix24-vs-amocrm-2026', 'migraciya-dannyh-slozhnee-chem-kazhetsya-2026'] }),

  E({ slug: 'zarplata-voditelyam-v-bitrix24-stavki-reysy-putevye-listy-2027', heroIcon: 'ph-fill ph-calculator', category: 'industries', readingMinutes: 8,
    ctaInternal: P('crm-dlya-transportnoy-kompanii', 'Битрикс24 для транспортной компании'),
    title: 'Зарплата водителям в Битрикс24: ставки, рейсы и путевые листы',
    metaTitle: 'Зарплата водителям в Битрикс24: ставки, рейсы, листы',
    metaDescription: 'Как считать оплату водителям в Битрикс24: схемы за рейс, километр, тонну и простой, справочник ставок, смарт-процессы, удержания и сверка с путевым листом.',
    excerpt: 'Конец месяца у перевозчика: рейсы в одном месте, путевые листы в другом, водитель спорит о сумме. Описываю подход к расчёту оплаты водителей в Битрикс24 и перечень того, что согласовать до разработки.',
    tags: ['Битрикс24', 'зарплата водителей', 'рейсы', 'путевые листы', 'транспортная компания'],
    relatedSlugs: ['bitrix24-dlya-transportnoy-kompanii-reysy-plan-fakt-otchety-2027', 'statusy-reysa-s-telefona-voditelya-v-bitrix24-2026', 'prilozhenie-voditelya-dlya-transportnoy-kompanii-smena-chekpointy-foto-ttn-oflayn-2026', 'raschet-zarplaty-masterov-po-uslugam-2026'] }),

  E({ slug: 'putevye-listy-4-s-4-p-proverki-pered-pechatyu-iz-trekera-2027', heroIcon: 'ph-fill ph-file-text', category: 'industries', readingMinutes: 8,
    ctaInternal: P('putevye-listy-iz-trekera', 'Путевые листы из данных трекера'),
    title: 'Путевые листы 4-С и 4-П из трекера: проверки перед печатью',
    metaTitle: 'Путевые листы 4-С и 4-П из трекера: проверки до печати',
    metaDescription: 'Как формировать путевые листы 4-С и 4-П из данных GPS-трекера: проверка одометра и пробега, пересечения листов, нумерация, журнал правок и хранение.',
    excerpt: 'Лист из трекера собирается за четыре шага, и на каждом нужна проверка. Разбираю, что сверить до печати: одометр и GPS, пересечения по машине и водителю, форму, нумерацию и журнал правок.',
    tags: ['путевые листы', '4-С', '4-П', 'GPS-трекер', 'Traccar'],
    relatedSlugs: ['putevoy-list-formy-4-s-4-p-3-kakaya-nuzhna-vashemu-parku-2026', 'avtozapolnenie-putevyh-listov-iz-trekera-chto-avtomatizirovat-2026', 'gps-server-vmesto-abonplaty-putevye-listy-keys-2026', 'putevye-listy-elektronno-2026'] }),

];
