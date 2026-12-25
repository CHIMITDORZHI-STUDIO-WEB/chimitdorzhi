// Статьи под запросы: настройка 1С ЗУП, УТ, Розница, программа кадрового учета, CRM для магазина (партия 25.12.2026, пакет B).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-25';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-gear', label: 'Настройка и доработка 1С под ваш процесс' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Обмен 1С с кассой, сайтом, CRM и ботом' },
  { icon: 'ph-fill ph-database', label: 'Программы учёта и надстройки под задачу' },
  { icon: 'ph-fill ph-robot', label: 'Боты для заявок, отметок и напоминаний' },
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

  E({ slug: 'nastroyka-1s-zup-pered-pervym-raschetom-zarplaty-2027', heroIcon: 'ph-fill ph-calculator',
    ctaInternal: P('tabel-grafiki-smen', 'Разобрать настройку ЗУП и табель'),
    title: 'Настройка 1С ЗУП перед первым расчётом зарплаты',
    metaTitle: 'Настройка 1С ЗУП перед первым расчётом зарплаты',
    metaDescription: 'Настройка 1С ЗУП перед первым расчётом: организация, начисления, начальные данные, МРОТ и взносы 2027, пробный расчёт и цены на работу.',
    excerpt: 'Чек-лист запуска 1С:ЗУП: какие документы собрать, порядок настройки, начальные данные по сотрудникам, пробный расчёт и ориентиры по цене.',
    tags: ['настройка 1С ЗУП', 'расчёт зарплаты', 'начальные остатки', 'МРОТ 2027', 'кадровый учёт'],
    relatedSlugs: ['1s-zup-bolnichnye-otpuska-oshibki-rascheta-udalenno-2026', 'programma-dlya-kadrovogo-ucheta-chto-vybrat-2027', 'uslugi-po-nastroyke-1s-udalenno-chto-vhodit-i-skolko-stoit-2027', 'uslugi-programmista-1s-chto-zakazat-razovo-2027'] }),

  E({ slug: 'programma-dlya-kadrovogo-ucheta-chto-vybrat-2027', heroIcon: 'ph-fill ph-users-three',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Разобрать кадровый учёт'),
    title: 'Программа для учёта кадров: что выбрать в 2027 году',
    metaTitle: 'Программа для кадрового учёта: что выбрать',
    metaDescription: 'Программа для учета кадров: что она должна делать, 1С:ЗУП, Бухгалтерия, Saby и открытые системы, сроки ЕФС-1, своя надстройка и цены.',
    excerpt: 'Что проверить в программе для кадрового учёта, какие готовые варианты есть, сроки отчётности, когда нужна своя надстройка и сколько это стоит.',
    tags: ['кадровый учёт', 'программа для учёта кадров', '1С:ЗУП', 'ЕФС-1', 'КЭДО'],
    relatedSlugs: ['nastroyka-1s-zup-pered-pervym-raschetom-zarplaty-2027', 'kedo-kadrovyy-edo-perehod-2026', 'programma-dlya-ucheta-rabochego-vremeni-i-tabel-2027', 'uslugi-programmista-1s-chto-zakazat-razovo-2027'] }),

  E({ slug: 'nastroyka-1s-upravlenie-torgovley-pod-sklad-i-prodazhi-2027', heroIcon: 'ph-fill ph-warehouse',
    ctaInternal: { url: 'https://chimitdorzhi.tech/ceny/', label: 'Разобрать настройку УТ' },
    title: 'Настройка 1С УТ под склад и продажи: порядок до старта',
    metaTitle: 'Настройка 1С УТ под склад и продажи',
    metaDescription: 'Настройка 1С УТ под склад и продажи: ордерная схема и ячейки, цены и соглашения, права, начальные остатки, проверка перед стартом и цены.',
    excerpt: 'Что решить до настройки «Управления торговлей», как выбрать схему склада, настроить продажи и проверить всё на одной сделке перед запуском.',
    tags: ['настройка 1С УТ', 'Управление торговлей', 'ордерный склад', 'адресное хранение', 'продажи'],
    relatedSlugs: ['perehod-s-ut-10-3-na-ut-11-2026', 'nastroyka-1s-roznica-dlya-magazina-2027', 'uslugi-po-nastroyke-1s-udalenno-chto-vhodit-i-skolko-stoit-2027', 'otchety-v-1s-na-zakaz-nastroyka-otchetov-2027'] }),

  E({ slug: 'nastroyka-1s-roznica-dlya-magazina-2027', heroIcon: 'ph-fill ph-cash-register', category: 'industries',
    ctaInternal: P('chestnyy-znak-markirovka', 'Разобрать кассу и маркировку'),
    title: 'Настройка 1С Розница для магазина: касса, маркировка, обмен',
    metaTitle: 'Настройка 1С Розница для магазина: касса и обмен',
    metaDescription: 'Настройка 1С Розница для магазина: товары и цены, касса и эквайринг, маркировка через ТС ПИоТ, бонусы, обмен с бухгалтерией и цены.',
    excerpt: 'Порядок настройки магазина в 1С:Рознице 3.0: оборудование на кассе, маркировка и ЕГАИС, скидки, обмен и пробный день перед запуском.',
    tags: ['настройка 1С Розница', 'касса', 'ТС ПИоТ', 'маркировка', 'магазин'],
    relatedSlugs: ['tc-piot-kassa-ne-probivaet-markirovannyy-tovar-2026', 'podklyuchit-kassu-k-1s-cheki-i-obmen-bez-ruchnogo-vvoda-2026', 'nastroyka-1s-upravlenie-torgovley-pod-sklad-i-prodazhi-2027', 'uslugi-po-nastroyke-1s-udalenno-chto-vhodit-i-skolko-stoit-2027'] }),

  E({ slug: 'crm-dlya-magazina-chto-dolzhna-umet-2027', heroIcon: 'ph-fill ph-storefront', category: 'sales',
    ctaInternal: P('programma-loyalnosti', 'Разобрать работу с покупателями'),
    title: 'CRM для магазина: что должна уметь и что выбрать',
    metaTitle: 'CRM для магазина: что должна уметь и как выбрать',
    metaDescription: 'CRM для магазина: что должна уметь на кассе, готовые МойСклад, 1С:Розница, RetailCRM, Битрикс24, согласия покупателей и цены.',
    excerpt: 'Чем CRM для розницы отличается от обычной, какие функции проверить, что есть из готового, когда нужна своя и что требует закон.',
    tags: ['CRM для магазина', 'программа лояльности', 'бонусы', 'розница', '152-ФЗ'],
    relatedSlugs: ['nastroyka-1s-roznica-dlya-magazina-2027', 'karta-loyalnosti-v-telefone-bez-prilozheniya-2026', 'programma-dlya-magazina-bez-1c-uchet-ostatki-kassa-2027', 'uslugi-po-nastroyke-bitriks24-chto-vhodit-2027'] }),

];
