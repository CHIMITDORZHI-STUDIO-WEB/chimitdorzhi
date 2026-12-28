// Статьи про доработку конфигураций 1С: ЗУП, Бухгалтерия, УТ, УНФ (партия 29.12.2026, часть b).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-29';
const S = 'https://chimitdorzhi.tech';
const P = (path, label) => ({ url: `${S}${path}`, label });

const SVC = { title: 'Что я делаю с 1С', services: [
  { icon: 'ph-fill ph-code', label: 'Отчеты, печатные формы, обработки и расширения' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Обмен 1С с сайтом, CRM и ботами' },
  { icon: 'ph-fill ph-arrows-clockwise', label: 'Проверка доработок после обновлений' },
  { icon: 'ph-fill ph-gear', label: 'Сопровождение базы' },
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

  E({ slug: 'dorabotka-1s-zup-2027', heroIcon: 'ph-fill ph-users-three',
    title: 'Доработка 1С ЗУП: выработка, расчетные листки и отчеты под ваши правила',
    metaTitle: 'Доработка 1С ЗУП: расчеты и отчеты, от 2 700 ₽ за час',
    metaDescription: 'Доработка 1С ЗУП: загрузка выработки, расчетный листок, отчеты и проверки перед выплатой. Что уже есть в программе и цена от 2 700 ₽ за час.',
    excerpt: 'Что в ЗУП дописывать не надо, что дописывают чаще всего, почему расчетные процедуры лучше не перехватывать и как проверить после обновления.',
    tags: ['доработка 1С ЗУП', '1С ЗУП', 'расчетный листок', 'сдельная оплата', 'расширения 1С'],
    ctaInternal: P('/predlozheniya/tabel-grafiki-smen/', 'Электронный табель и графики смен'),
    relatedSlugs: ['nastroyka-1s-zup-pered-pervym-raschetom-zarplaty-2027', 'obmen-zup-i-buhgalteriya-posle-obnovleniya-kd2-rib-2026', '1s-zup-bolnichnye-otpuska-oshibki-rascheta-udalenno-2026', 'dorabotka-1s-buhgalterii-2027'] }),

  E({ slug: 'dorabotka-1s-buhgalterii-2027', heroIcon: 'ph-fill ph-calculator',
    title: 'Доработка 1С Бухгалтерии: контроль расхода, сверки и отчеты поверх типового учета',
    metaTitle: 'Доработка 1С Бухгалтерия: что менять, от 2 700 ₽ за час',
    metaDescription: 'Доработка 1С Бухгалтерия: контроль расхода, сверки, загрузки и отчеты директору. Что не трогать, что ломается после обновлений, от 2 700 ₽/час.',
    excerpt: 'Три зоны риска, что уже есть в программе, что дописывают на самом деле и почему своя копия УПД устаревает.',
    tags: ['доработка 1С Бухгалтерия', '1С Бухгалтерия', 'расширения 1С', 'акт сверки', 'отчеты 1С'],
    ctaInternal: P('/services/accounting-automation/', 'Автоматизация бухгалтерии'),
    relatedSlugs: ['nastrojka-1s-buhgalterii-na-zakaz-uchet-prava-obmeny-2026', 'kontrol-materialov-1c-rasshirenie-keys-2026', 'ii-buhgalter-akty-sverki-iz-1s-keys-2026', 'dorabotka-1s-zup-2027'] }),

  E({ slug: 'dorabotka-1s-ut-2027', heroIcon: 'ph-fill ph-package',
    title: 'Доработка 1С УТ: продажи, закупки, склад и обмены по участкам',
    metaTitle: 'Доработка 1С УТ: склад и продажи, от 2 700 ₽ за час',
    metaDescription: 'Доработка 1С УТ 11 по участкам: что уже есть в скидках, долгах и складе, что дописывают, что ломается после релизов. Цена от 2 700 ₽ за час.',
    excerpt: 'Путь заказа по участкам: что в УТ есть штатно, что дописывают, паллеты и терминалы, маркетплейсы и проверка после обновлений.',
    tags: ['доработка 1С УТ', 'Управление торговлей', 'склад 1С', 'ТСД', 'расширения 1С'],
    ctaInternal: P('/predlozheniya/vnedrenie-crm-1s-sklad-dlya-kompanii/', 'CRM, 1С и склад для компании'),
    relatedSlugs: ['nastroyka-1s-upravlenie-torgovley-pod-sklad-i-prodazhi-2027', 'palletnyy-uchet-1c-ut-11-5-2026', 'perehod-s-ut-10-3-na-ut-11-2026', 'dorabotka-1s-unf-2027'] }),

  E({ slug: 'dorabotka-1s-unf-2027', heroIcon: 'ph-fill ph-storefront',
    title: 'Доработка 1С УНФ: заказ-наряд, зарплата мастеров и калькуляция для малой фирмы',
    metaTitle: 'Доработка 1С УНФ: расчеты и заказы, от 2 700 ₽ за час',
    metaDescription: 'Доработка 1С УНФ для услуг, производства и торговли: что включается без программиста, что дописывают и что ломается. Цена от 2 700 ₽ за час.',
    excerpt: 'Что в УНФ включается галочкой, какие доработки нужны услугам, производству под заказ и торговле и что проверять после релизов.',
    tags: ['доработка 1С УНФ', '1С УНФ', 'заказ-наряд', 'зарплата мастеров', 'расширения 1С'],
    ctaInternal: P('/services/business-automation/', 'Автоматизация бизнес-процессов'),
    relatedSlugs: ['nastrojka-1s-unf-dlya-maloj-firmy-sklad-prodazhi-kassa-2026', 'perenos-bp-v-unf-ut-10-3-v-roznicu-chto-perenositsya-2026', 'moysklad-ili-1s-unf-dlya-magazina-2027', 'dorabotka-1s-ut-2027'] }),

];
