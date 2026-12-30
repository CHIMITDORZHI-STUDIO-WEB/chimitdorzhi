// 30.12.2026, партия 54, часть C: автоматизация фермы и теплицы, 1С для села, программа для КФХ.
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

  E({ slug: 'avtomatizaciya-fermy-datchiki-i-kontrol-2027', heroIcon: 'ph-fill ph-cow',
    title: 'Автоматизация фермы: датчики, тревоги и контроль с телефона',
    metaTitle: 'Автоматизация фермы: датчики, контроль и тревоги в телефоне',
    metaDescription: 'Автоматизация фермы: кормление, поение, климат, доение и весы, что дает ПО производителя и когда нужна своя программа. Бот с тревогами от 30 000 ₽.',
    excerpt: 'Что контролировать по участкам, какие данные отдает оборудование, когда хватит программы поставщика и сколько стоит своя часть.',
    tags: ['автоматизация фермы', 'датчики на ферме', 'микроклимат', 'доение', 'тревоги'],
    ctaInternal: P('programma-ucheta-na-zakaz', 'Программа под ваш процесс'),
    servicesOffer: { title: 'Что я делаю для фермы', services: [
      { icon: 'ph-fill ph-thermometer', label: 'Сбор данных с приборов и общий экран по корпусам' },
      { icon: 'ph-fill ph-bell', label: 'Тревоги в телефон с подтверждением и вторым адресатом' },
      { icon: 'ph-fill ph-notebook', label: 'Журнал событий и отметки смены' },
      { icon: 'ph-fill ph-chart-bar', label: 'Отчеты по воде, корму и климату' },
    ]},
    relatedSlugs: ['programma-ucheta-skota-i-molochnoy-fermy-2027', 'programma-dlya-pticefabriki-2027', 'iot-na-otkrytom-zheleze-dlya-biznesa-2026', 'thingsboard-iot-platforma-2026'] }),

  E({ slug: 'avtomatizaciya-teplicy-poliv-i-klimat-2027', heroIcon: 'ph-fill ph-plant',
    title: 'Автоматизация теплицы: полив, климат, тревоги и журнал',
    metaTitle: 'Автоматизация теплицы: полив, климат и тревоги в телефоне',
    metaDescription: 'Автоматизация теплицы: датчики, контроллер, режимы полива и климата, тревоги и журнал. Что взять готовым и когда нужна своя часть. Бот от 30 000 ₽.',
    excerpt: 'Из чего состоит система, как задать режимы полива и климата, что купить готовым и сколько стоит программная часть.',
    tags: ['автоматизация теплицы', 'капельный полив', 'микроклимат теплицы', 'контроллер', 'гидропоника'],
    ctaInternal: P('teplicy-gidroponika', 'Умная теплица и гидропоника'),
    servicesOffer: { title: 'Что я делаю для теплиц', services: [
      { icon: 'ph-fill ph-thermometer', label: 'Показания климата и полива на одном экране' },
      { icon: 'ph-fill ph-bell', label: 'Тревоги о жаре, холоде, отказе насоса и связи' },
      { icon: 'ph-fill ph-drop', label: 'Журнал поливов и изменений настроек' },
      { icon: 'ph-fill ph-basket', label: 'Учет урожая по партиям' },
    ]},
    relatedSlugs: ['teplicy-prodazhi-montazh-dopprodazhi-2026', 'esphome-zigbee-datchiki-2026', 'iot-na-otkrytom-zheleze-dlya-biznesa-2026', 'avtomatizaciya-fermy-datchiki-i-kontrol-2027'] }),

  E({ slug: 'dorabotka-1s-dlya-selhozpredpriyatiya-2027', heroIcon: 'ph-fill ph-grains', category: 'development',
    title: '1С для сельского хозяйства: готовые решения и что дорабатывают',
    metaTitle: '1С сельское хозяйство: какую выбрать и что доработать',
    metaDescription: '1С сельское хозяйство: решения для КФХ и агропредприятий, что в них уже есть, что дорабатывают и как сохранить обновления. Доработка от 2 700 ₽/час.',
    excerpt: 'Какие отраслевые решения 1С есть для села, что проверить до заказа, что обычно дописывают и сколько это стоит.',
    tags: ['1с сельское хозяйство', 'доработка 1с', '1с апк', 'расширение 1с', 'учет на селе'],
    ctaInternal: P('integraciya-sistem', 'Интеграция 1С с сайтом и ботом'),
    servicesOffer: { title: 'Что я делаю с 1С в хозяйстве', services: [
      { icon: 'ph-fill ph-puzzle-piece', label: 'Расширения: формы, проверки и отчеты' },
      { icon: 'ph-fill ph-device-mobile', label: 'Ввод операций с поля с телефона' },
      { icon: 'ph-fill ph-arrows-left-right', label: 'Обмен с весами, мониторингом и ботом' },
      { icon: 'ph-fill ph-wrench', label: 'Проверка доработок после обновлений' },
    ]},
    relatedSlugs: ['programma-dlya-kfh-uchet-rashodov-i-urozhaya-2027', 'rasshirenie-1s-na-zakaz-chto-peredat-razrabotchiku-2027', 'programma-dlya-elevatora-uchet-zerna-2027', 'merkuriy-fgis-zerno-eis-iz-1s-oshibki-obmena-2026'] }),

  E({ slug: 'programma-dlya-kfh-uchet-rashodov-i-urozhaya-2027', heroIcon: 'ph-fill ph-notebook',
    title: 'Программа для КФХ: учет расходов, урожая, склада и продаж',
    metaTitle: 'Программа для КФХ: учет расходов, урожая, склада и продаж',
    metaDescription: 'Программа для КФХ: расходы по культурам и животным, урожай, склад, продажи и отчеты по гранту. Что взять готовым и что своим. Учет от 60 000 ₽.',
    excerpt: 'Что вести главе хозяйства, где хватит таблицы или 1С, что проверено по ЕСХН и сколько стоит своя программа учета.',
    tags: ['программа для кфх', 'для учета кфх', 'есхн', 'учет урожая', 'склад хозяйства'],
    ctaInternal: P('programma-ucheta-na-zakaz', 'Программа учета на заказ'),
    servicesOffer: { title: 'Что я делаю для КФХ', services: [
      { icon: 'ph-fill ph-device-mobile', label: 'Записи расходов и урожая с телефона' },
      { icon: 'ph-fill ph-package', label: 'Склад: семена, корма, топливо, запчасти' },
      { icon: 'ph-fill ph-chart-bar', label: 'Отчеты по культурам и группам' },
      { icon: 'ph-fill ph-file-xls', label: 'Перенос из таблиц и выгрузка бухгалтеру' },
    ]},
    relatedSlugs: ['dorabotka-1s-dlya-selhozpredpriyatiya-2027', 'subsidii-fermeram-agrostartap-2026', 'crm-dlya-agrobiznesa-2026', 'programma-ucheta-skota-i-molochnoy-fermy-2027'] }),

];
