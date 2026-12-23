// Статьи по реальным запросам (партия 23.12.2026, пакет B): CRM для кондиционеров, склад клининга, программа для СТО, запись пациентов, расчёт процентов, открытие ветклиники.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-23';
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
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'crm-dlya-kondicionernogo-biznesa-zayavki-brigady-garantiya-sezon-2026', heroIcon: 'ph-fill ph-kanban', category: 'industries', readingMinutes: 8,
    ctaInternal: P('crm-stroitelnaya-kompaniya', 'Оставить заявку на CRM под бригады и объекты'),
    title: 'CRM для кондиционерного бизнеса: заявки, бригады, гарантия, сезон',
    metaTitle: 'CRM для кондиционерного бизнеса: что выбрать и цена',
    metaDescription: 'CRM для кондиционерного бизнеса: карточка оборудования с двумя гарантиями, график бригад, сезонные напоминания. Три пути и бюджет по позициям прайса.',
    excerpt: 'Монтаж и сервис кондиционеров живут по сезону, а сделка после оплаты только начинается. Разбираю, какие сущности нужны в CRM, три пути (портал, своя система, таблица) и бюджет на компанию из восьми человек.',
    tags: ['CRM', 'кондиционеры', 'бригады', 'гарантия', 'сезонный бизнес'],
    relatedSlugs: ['kondicionery-montazh-sezonnoe-obsluzhivanie-2026', 'klimat-biznes-konditsionery-2026', 'montazh-kondicionerov-s-nulya-dopuski-garantiya-zayavki-2026', 'crm-stroitelnoy-kompanii-almaznaya-rezka-keys-2026'] }),

  E({ slug: 'zayavki-so-sklada-na-obekty-klining-himiya-inventar-programma-2026', heroIcon: 'ph-fill ph-package', category: 'industries', readingMinutes: 7,
    ctaInternal: P('zayavki-klining-uslugi', 'Оставить заявку: заявки и склад для клининга'),
    title: 'Клининг: заявки со склада на объекты, в какой программе вести',
    metaTitle: 'Заявки со склада на объекты для клининга: программа',
    metaDescription: 'Клининговая компания отгружает химию и инвентарь на объекты со склада: в какой программе делать заявки. Схема, МойСклад, 1С, своя система и бюджет.',
    excerpt: 'Бригадир просит химию в чате, склад отгружает, а остаток на объекте никто не видит. Показываю схему заявки до списания, сравниваю таблицу, МойСклад, 1С и свою систему и считаю бюджет на 12 объектов.',
    tags: ['клининг', 'склад', 'заявки', 'МойСклад', 'учёт расходников'],
    relatedSlugs: ['it-dlya-kliningovoy-kompanii-2026', 'klining-s-nulya-brigady-zakazy-akty-2026', 'sklad-bez-1c-uchet-na-telefone-2026', 's-excel-na-moysklad-za-nedelyu-2027'] }),

  E({ slug: 'programma-dlya-sto-gotovaya-ili-svoya-skolko-stoit-2026', heroIcon: 'ph-fill ph-wrench', category: 'industries', readingMinutes: 8,
    ctaInternal: P('avtoservis', 'Оставить заявку: цифровизация автосервиса'),
    title: 'Программа для СТО и автосервиса: готовая или своя, сколько стоит',
    metaTitle: 'Программа для СТО и автосервиса: готовая или своя',
    metaDescription: 'Программа для СТО и учёта ремонта автомобилей: заказ-наряд, склад, запись. Готовая или своя, расчёт на три года с цифрами и тест перед покупкой.',
    excerpt: 'Считаю программу для автосервиса на три года: готовая подписка против своей системы. Что входит в учёт ремонта, когда готовая тесна, как проверить программу на пяти ваших заказ-нарядах до покупки.',
    tags: ['автосервис', 'СТО', 'заказ-наряд', 'программа для СТО', 'стоимость'],
    relatedSlugs: ['programma-dlya-avtoservisa-2026', 'crm-bot-dlya-avtoservisa-2026', 'avtoservis-i-shinomontazh-s-nulya-zakaz-naryad-garantiya-otkhody-2026', 'napominaniya-to-avtoservis-2026'] }),

  E({ slug: 'prilozhenie-dlya-vracha-zapis-pacientov-chastnaya-klinika-2026', heroIcon: 'ph-fill ph-calendar-check', category: 'industries', readingMinutes: 8,
    ctaInternal: P('zapis-chastnaya-praktika', 'Оставить заявку: запись для частной практики'),
    title: 'Приложение для врачей для записи пациентов: что выбрать клинике',
    metaTitle: 'Приложение для записи пациентов к врачу: что выбрать',
    metaDescription: 'Приложение для врачей для записи пациентов: бот, онлайн-запись, PWA или приложение. Что хранить в записи, 152-ФЗ и врачебная тайна, бюджет по прайсу.',
    excerpt: 'Частному врачу и небольшой клинике редко нужно приложение из магазина. Сравниваю четыре формата записи, объясняю, какие данные хранить в записи, где граница с МИС, и считаю бюджет для врача и клиники на пятерых.',
    tags: ['запись пациентов', 'клиника', 'приложение для врача', '152-ФЗ', 'онлайн-запись'],
    relatedSlugs: ['avtomatizaciya-kliniki-medcentra-2026', 'podtverzhdenie-vizita-klinika-2026', 'elektronnaya-medkarta-mis-2026', 'odno-okno-kliniki-ii-protokol-predlozhenie-keys-2026'] }),

  E({ slug: 'programma-rascheta-procentov-i-sborki-zakaza-po-shablonam-kak-razrabotat-2026', heroIcon: 'ph-fill ph-calculator', category: 'development', readingMinutes: 8,
    ctaInternal: P('konfigurator-produkcii', 'Оставить заявку на программу расчёта заказа'),
    title: 'Как разработать программу: расчёт процентов и заказ по шаблонам',
    metaTitle: 'Программа для расчёта процентов и шаблонов заказа',
    metaDescription: 'Как разработать программу для расчёта процентов и сборки шаблонов заказа: правила наценки, скидок и комиссии, шаблоны, тесты, форматы и бюджет.',
    excerpt: 'Менеджеры собирают заказы из шаблонов и считают проценты в Excel. Разбираю пять шагов разработки, ловушку наценки и маржи на цифрах, хранение правил с датой и форматы с ценой от 20 000 ₽.',
    tags: ['расчёт процентов', 'шаблоны заказа', 'калькулятор', 'разработка', 'менеджеры'],
    relatedSlugs: ['programma-rascheta-zakaza-i-kp-2026', 'bot-kviz-raschet-smety-2027', 'konfigurator-korpusnoy-mebeli-b2b-2026', 'metalloizdeliya-svarka-raschet-zakaza-2026'] }),

  E({ slug: 'skolko-stoit-otkryt-veterinarnuyu-kliniku-oborudovanie-licenziya-programma-2026', heroIcon: 'ph-fill ph-clipboard-text', category: 'industries', readingMinutes: 9,
    ctaInternal: P('it-vetklinika', 'Оставить заявку: IT для ветеринарной клиники'),
    title: 'Сколько стоит открыть ветеринарную клинику: оборудование, программа',
    metaTitle: 'Сколько стоит открыть ветеринарную клинику в 2026',
    metaDescription: 'Сколько стоит открыть ветеринарную клинику: оборудование с диапазонами, лицензии и разрешения, программа и сайт по прайсу, три сценария и окупаемость.',
    excerpt: 'Раскладываю бюджет ветеринарной клиники на статьи: оборудование, разрешения, программа и сайт, маркетинг, оборотка. Диапазоны из открытого обзора на 23.12.2026, моя программная часть по прайсу, что не подтвердил.',
    tags: ['ветклиника', 'открыть клинику', 'оборудование', 'лицензия', 'бюджет'],
    relatedSlugs: ['skolko-zarabatyvaet-vetklinika-2026', 'cifrovizaciya-vetklinik-2026', 'vet-klinika-kartochka-pitomca-2026', 'sayt-vetkliniki-obyazatelnaya-informaciya-2026'] }),

];
