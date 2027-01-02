// 02.01.2027: статьи по Иркутску, Калининграду, Амурской области, Сахалину, Камчатке, Магадану и Туве.
const C = (s) => require('./blog-content-' + s + '.js');
const S = 'https://chimitdorzhi.tech';
const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => ({ id: m[1], text: m[2] }));
const SERVICES = {"title": "Что еще сделаю удаленно", "services": [{"icon": "ph-fill ph-gear", "label": "Настройка и доработка 1С"}, {"icon": "ph-fill ph-robot", "label": "Боты в Telegram и MAX"}, {"icon": "ph-fill ph-plugs-connected", "label": "Обмен с сайтом и банком"}, {"icon": "ph-fill ph-chart-bar", "label": "Отчеты и программы учета"}]};
const E = (o) => {
  const html = C(o.slug);
  return Object.assign({ published: true, datePublished: '2027-01-02', dateModified: '2027-01-02', readingMinutes: 7, category: 'development',
    ctaInternal: { url: S + o.offer, label: 'Обсудить задачу' }, servicesOffer: SERVICES, toc: tocFrom(html) }, o, { contentHtml: html });
};
module.exports = [
  {
    "slug": "nastroyka-egais-v-irkutske-2027",
    "heroIcon": "ph-fill ph-wine",
    "title": "Настройка ЕГАИС в Иркутске и области: магазины, кафе и разлив",
    "metaTitle": "Настройка ЕГАИС в Иркутске удаленно",
    "metaDescription": "Настройка ЕГАИС в Иркутске и области: ключ, транспортный модуль, накладные, остатки и пиво на разлив. Удаленно, от 15 000 ₽.",
    "excerpt": "Порядок подключения, ежедневная работа с накладными и порядок в остатках для точек в городе и области.",
    "tags": [
      "ЕГАИС",
      "Иркутск",
      "алкоголь",
      "пиво",
      "транспортный модуль"
    ],
    "relatedSlugs": [
      "programma-ucheta-tovara-v-irkutske-2027",
      "nastroyka-onlayn-kassy-v-irkutske-2027",
      "podklyuchenie-edo-v-irkutske-2027",
      "nastroyka-1s-v-irkutske-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "programma-ucheta-tovara-v-irkutske-2027",
    "heroIcon": "ph-fill ph-package",
    "title": "Программа учета товара в Иркутске: выбрать, настроить, не бросить",
    "metaTitle": "Программа учета товара в Иркутске",
    "metaDescription": "Программа учета товара в Иркутске для магазина, склада и опта: что выбрать, как перенести остатки и запустить. Удаленно, от 20 000 ₽.",
    "excerpt": "Облачный сервис, 1С или своя программа: как выбрать под оптовый склад и розницу в Приангарье.",
    "tags": [
      "учет товара",
      "Иркутск",
      "склад",
      "опт",
      "1С"
    ],
    "relatedSlugs": [
      "nastroyka-egais-v-irkutske-2027",
      "nastroyka-onlayn-kassy-v-irkutske-2027",
      "elektronnye-transportnye-nakladnye-v-irkutske-2027",
      "nastroyka-1s-v-irkutske-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "nastroyka-iiko-v-irkutske-2027",
    "heroIcon": "ph-fill ph-fork-knife",
    "title": "Настройка iiko в Иркутске: меню, склад и отчеты владельца",
    "metaTitle": "Настройка iiko в Иркутске удаленно",
    "metaDescription": "Настройка iiko для кафе и ресторанов Иркутска: техкарты, склад, права, отчеты и обмен с 1С. Удаленно, от 3 000 ₽ за час.",
    "excerpt": "Что настроить в iiko, чтобы склад сходился, а владелец видел маржу, а не только выручку.",
    "tags": [
      "iiko",
      "Иркутск",
      "кафе",
      "ресторан",
      "техкарты"
    ],
    "relatedSlugs": [
      "nastroyka-iiko-dlya-kafe-i-restorana-2027",
      "nastroyka-egais-v-irkutske-2027",
      "iiko-r-keeper-otchety-vladelcu-2026",
      "integraciya-iiko-s-1s-vyruchka-i-spisaniya-bez-dvojnogo-vvoda-2026"
    ],
    "offer": "/predlozheniya/obshchepit/"
  },
  {
    "slug": "elektronnye-transportnye-nakladnye-v-irkutske-2027",
    "heroIcon": "ph-fill ph-truck",
    "title": "Электронные транспортные накладные в Иркутске: переход без простоев",
    "metaTitle": "Электронные накладные (ЭТрН) в Иркутске",
    "metaDescription": "Электронные транспортные накладные для перевозчиков и грузоотправителей Иркутска: подписи, оператор, 1С и водители. Удаленно.",
    "excerpt": "Кто что подписывает, что подготовить водителям и как связать накладные с 1С.",
    "tags": [
      "ЭТрН",
      "Иркутск",
      "перевозки",
      "ЭДО",
      "1С"
    ],
    "relatedSlugs": [
      "etrn-v-1s-kak-nastroit-i-podpisat-2027",
      "epd-i-mchd-kto-chto-podpisyvaet-etrn-zavis-2026",
      "podklyuchenie-edo-v-irkutske-2027",
      "programma-ucheta-tovara-v-irkutske-2027"
    ],
    "offer": "/predlozheniya/integraciya-sistem/"
  },
  {
    "slug": "yandex-direkt-irkutsk-2027",
    "heroIcon": "ph-fill ph-megaphone",
    "title": "Настройка Яндекс Директа в Иркутске: заявки, а не клики",
    "metaTitle": "Настройка Яндекс Директа в Иркутске",
    "metaDescription": "Настройка Яндекс Директа для бизнеса Иркутска: цели, фразы, объявления, бюджет и учет заявок и звонков. Удаленно, от 3 000 ₽ за час.",
    "excerpt": "Что подготовить до запуска, как не слить бюджет и как понять, какие объявления приносят клиентов.",
    "tags": [
      "Яндекс Директ",
      "Иркутск",
      "реклама",
      "заявки",
      "аналитика"
    ],
    "relatedSlugs": [
      "yandex-direkt-s-nulya-2026",
      "yandex-direkt-ulan-ude-2026",
      "sozdanie-saytov-v-irkutske-2027",
      "zakazat-lending-irkutsk-2026"
    ],
    "offer": "/predlozheniya/skvoznaya-analitika-koltreking/"
  },
  {
    "slug": "nastroyka-onlayn-kassy-v-irkutske-2027",
    "heroIcon": "ph-fill ph-cash-register",
    "title": "Настройка онлайн-кассы в Иркутске и области удаленно",
    "metaTitle": "Настройка онлайн-кассы в Иркутске удаленно",
    "metaDescription": "Настройка онлайн-кассы в Иркутске: регистрация, ОФД, товары, эквайринг, несколько точек. Удаленно, от 3 000 ₽ за час.",
    "excerpt": "Что делать при открытии точки, смене накопителя и переезде, чтобы касса не остановила торговлю.",
    "tags": [
      "онлайн-касса",
      "Иркутск",
      "54-ФЗ",
      "ОФД",
      "накопитель"
    ],
    "relatedSlugs": [
      "programma-ucheta-tovara-v-irkutske-2027",
      "podklyuchenie-edo-v-irkutske-2027",
      "nastroyka-egais-v-irkutske-2027",
      "kassa-ne-pechataet-cheki-prichiny-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "podklyuchenie-edo-v-irkutske-2027",
    "heroIcon": "ph-fill ph-file-text",
    "title": "Подключение ЭДО в Иркутске: подпись, оператор и роуминг",
    "metaTitle": "Подключение ЭДО в Иркутске удаленно",
    "metaDescription": "Подключение электронного документооборота в Иркутске: подпись, оператор, приглашения, роуминг и связка с 1С. Удаленно, от 10 000 ₽.",
    "excerpt": "Как выбрать оператора под своих поставщиков и перестать перепечатывать накладные.",
    "tags": [
      "ЭДО",
      "Иркутск",
      "СБИС",
      "Диадок",
      "1С"
    ],
    "relatedSlugs": [
      "nastroyka-onlayn-kassy-v-irkutske-2027",
      "elektronnye-transportnye-nakladnye-v-irkutske-2027",
      "programma-ucheta-tovara-v-irkutske-2027",
      "nastroyka-1s-v-irkutske-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "uchet-drevesiny-fgis-lk-v-irkutske-2027",
    "heroIcon": "ph-fill ph-tree",
    "title": "Учет древесины в Иркутской области: ФГИС ЛК и свой склад",
    "metaTitle": "Учет древесины и ФГИС ЛК в Иркутске",
    "metaDescription": "Учет древесины для лесозаготовителей и пилорам Приангарья: сделки, электронный сопроводительный документ, остатки и 1С.",
    "excerpt": "Как связать сделки, перевозки и распиловку со своим складом, чтобы цифры не расходились.",
    "tags": [
      "ФГИС ЛК",
      "ЛесЕГАИС",
      "древесина",
      "Иркутск",
      "пилорама"
    ],
    "relatedSlugs": [
      "programma-ucheta-tovara-v-irkutske-2027",
      "elektronnye-transportnye-nakladnye-v-irkutske-2027",
      "nastroyka-1s-v-irkutske-2027",
      "podklyuchenie-edo-v-irkutske-2027"
    ],
    "offer": "/predlozheniya/integraciya-sistem/"
  },
  {
    "slug": "nastroyka-egais-v-kaliningrade-2027",
    "heroIcon": "ph-fill ph-wine",
    "title": "Настройка ЕГАИС в Калининграде: поставки морем и сезон на побережье",
    "metaTitle": "Настройка ЕГАИС в Калининграде удаленно",
    "metaDescription": "Настройка ЕГАИС в Калининграде: модуль, накладные, остатки, сезонные точки в Светлогорске и Зеленоградске. Удаленно, от 15 000 ₽.",
    "excerpt": "Как подготовить магазин или бар к приему поставок и не остаться без связи в разгар сезона.",
    "tags": [
      "ЕГАИС",
      "Калининград",
      "бар",
      "магазин",
      "сезон"
    ],
    "relatedSlugs": [
      "programma-ucheta-tovara-v-kaliningrade-2027",
      "nastroyka-iiko-v-kaliningrade-2027",
      "nastroyka-onlayn-kassy-v-kaliningrade-2027",
      "nastroyka-1s-v-kaliningrade-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "programma-ucheta-tovara-v-kaliningrade-2027",
    "heroIcon": "ph-fill ph-package",
    "title": "Программа учета товара в Калининграде: склад, партии и товар в пути",
    "metaTitle": "Программа учета товара в Калининграде",
    "metaDescription": "Программа учета товара в Калининграде: партии из основной России и из-за границы, себестоимость с доставкой, склад и розница. От 20 000 ₽.",
    "excerpt": "Как видеть товар на пароме и на складе и считать себестоимость вместе с доставкой.",
    "tags": [
      "учет товара",
      "Калининград",
      "склад",
      "партии",
      "себестоимость"
    ],
    "relatedSlugs": [
      "nastroyka-egais-v-kaliningrade-2027",
      "elektronnye-transportnye-nakladnye-v-kaliningrade-2027",
      "1s-dlya-rezidentov-oez-v-kaliningrade-2027",
      "nastroyka-1s-v-kaliningrade-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "nastroyka-iiko-v-kaliningrade-2027",
    "heroIcon": "ph-fill ph-fork-knife",
    "title": "Настройка iiko в Калининграде: кафе, гостиницы и сезон у моря",
    "metaTitle": "Настройка iiko в Калининграде удаленно",
    "metaDescription": "Настройка iiko для кафе и ресторанов Калининграда и побережья: меню, техкарты, сезонный персонал, отчеты. Удаленно, от 3 000 ₽ за час.",
    "excerpt": "Как подготовить программу к туристическому сезону и не потерять на отменах и списаниях.",
    "tags": [
      "iiko",
      "Калининград",
      "кафе",
      "туризм",
      "сезон"
    ],
    "relatedSlugs": [
      "nastroyka-iiko-dlya-kafe-i-restorana-2027",
      "nastroyka-egais-v-kaliningrade-2027",
      "sayt-dlya-gostinicy-v-kaliningradskoy-oblasti-2027",
      "iiko-ili-r-keeper-chto-vybrat-2026"
    ],
    "offer": "/predlozheniya/obshchepit/"
  },
  {
    "slug": "fgis-zerno-v-kaliningrade-2027",
    "heroIcon": "ph-fill ph-grains",
    "title": "ФГИС «Зерно» в Калининградской области: СДИЗ из своего учета",
    "metaTitle": "ФГИС «Зерно» в Калининграде: настройка",
    "metaDescription": "ФГИС «Зерно» для хозяйств и перевалки Калининградской области: партии, СДИЗ, рапс и зерно, обмен с 1С и весовой. Удаленно.",
    "excerpt": "Как не набивать сопроводительные документы вручную и держать партии в порядке к изменениям 2027 года.",
    "tags": [
      "ФГИС Зерно",
      "Калининград",
      "СДИЗ",
      "рапс",
      "порт"
    ],
    "relatedSlugs": [
      "fgis-zerno-i-sdiz-iz-uchetnoy-programmy-2027",
      "programma-dlya-elevatora-uchet-zerna-2027",
      "nastroyka-1s-v-kaliningrade-2027",
      "programma-ucheta-tovara-v-kaliningrade-2027"
    ],
    "offer": "/predlozheniya/integraciya-sistem/"
  },
  {
    "slug": "yandex-direkt-kaliningrad-2027",
    "heroIcon": "ph-fill ph-megaphone",
    "title": "Настройка Яндекс Директа в Калининграде: местные и туристы отдельно",
    "metaTitle": "Настройка Яндекс Директа в Калининграде",
    "metaDescription": "Настройка Яндекс Директа для бизнеса Калининграда: отдельные кампании для жителей, туристов и переезжающих, цели и учет заявок. Удаленно.",
    "excerpt": "Как разделить аудитории, подготовиться к сезону и считать заявки, а не переходы.",
    "tags": [
      "Яндекс Директ",
      "Калининград",
      "реклама",
      "туризм",
      "заявки"
    ],
    "relatedSlugs": [
      "yandex-direkt-s-nulya-2026",
      "sozdanie-saytov-v-kaliningrade-2027",
      "crm-v-kaliningrade-2027",
      "sayt-dlya-gostinicy-v-kaliningradskoy-oblasti-2027"
    ],
    "offer": "/predlozheniya/skvoznaya-analitika-koltreking/"
  },
  {
    "slug": "elektronnye-transportnye-nakladnye-v-kaliningrade-2027",
    "heroIcon": "ph-fill ph-truck",
    "title": "Электронные транспортные накладные в Калининграде: порт, паром, склад",
    "metaTitle": "Электронные накладные в Калининграде",
    "metaDescription": "Электронные транспортные накладные для перевозчиков и складов Калининграда: участники, подписи, мультимодальные перевозки, 1С. Удаленно.",
    "excerpt": "Как подготовить подписи и документы, когда груз идет через порт, паром и склад.",
    "tags": [
      "ЭТрН",
      "Калининград",
      "порт",
      "перевозки",
      "ЭДО"
    ],
    "relatedSlugs": [
      "etrn-v-1s-kak-nastroit-i-podpisat-2027",
      "epd-i-mchd-kto-chto-podpisyvaet-etrn-zavis-2026",
      "programma-ucheta-tovara-v-kaliningrade-2027",
      "nastroyka-1s-v-kaliningrade-2027"
    ],
    "offer": "/predlozheniya/integraciya-sistem/"
  },
  {
    "slug": "nastroyka-onlayn-kassy-v-kaliningrade-2027",
    "heroIcon": "ph-fill ph-cash-register",
    "title": "Настройка онлайн-кассы в Калининграде: точки у моря и в городе",
    "metaTitle": "Настройка онлайн-кассы в Калининграде",
    "metaDescription": "Настройка онлайн-кассы в Калининграде: регистрация, ОФД, товары, эквайринг, мобильная и сезонная торговля. Удаленно, от 3 000 ₽ за час.",
    "excerpt": "Что проверить перед открытием сезонной точки и как не остаться без чеков в выходные.",
    "tags": [
      "онлайн-касса",
      "Калининград",
      "сезон",
      "эквайринг",
      "ОФД"
    ],
    "relatedSlugs": [
      "programma-ucheta-tovara-v-kaliningrade-2027",
      "nastroyka-egais-v-kaliningrade-2027",
      "nastroyka-iiko-v-kaliningrade-2027",
      "kassa-ne-pechataet-cheki-prichiny-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "fgis-zerno-v-blagoveshchenske-2027",
    "heroIcon": "ph-fill ph-grains",
    "title": "ФГИС «Зерно» в Амурской области: соя, зерно и СДИЗ из своего учета",
    "metaTitle": "ФГИС «Зерно» в Благовещенске: соя и СДИЗ",
    "metaDescription": "ФГИС «Зерно» для хозяйств и переработчиков сои в Амурской области: партии, весовая, СДИЗ, экспорт и обмен с 1С. Удаленно, от 20 000 ₽.",
    "excerpt": "Как вести партии сои и зерна от комбайна до отгрузки без двойного набора документов.",
    "tags": [
      "ФГИС Зерно",
      "соя",
      "Амурская область",
      "СДИЗ",
      "Благовещенск"
    ],
    "relatedSlugs": [
      "fgis-zerno-i-sdiz-iz-uchetnoy-programmy-2027",
      "programma-dlya-elevatora-uchet-zerna-2027",
      "programma-ucheta-tovara-v-blagoveshchenske-2027",
      "nastroyka-1s-v-blagoveshchenske-2027"
    ],
    "offer": "/predlozheniya/integraciya-sistem/"
  },
  {
    "slug": "nastroyka-egais-v-blagoveshchenske-2027",
    "heroIcon": "ph-fill ph-wine",
    "title": "Настройка ЕГАИС в Благовещенске и Амурской области",
    "metaTitle": "Настройка ЕГАИС в Благовещенске удаленно",
    "metaDescription": "Настройка ЕГАИС в Благовещенске, Белогорске, Свободном и поселках: модуль, накладные, остатки, касса. Удаленно, от 15 000 ₽.",
    "excerpt": "Подключение и порядок в накладных для магазинов и кафе, включая точки в отдаленных поселках.",
    "tags": [
      "ЕГАИС",
      "Благовещенск",
      "Свободный",
      "алкоголь",
      "магазин"
    ],
    "relatedSlugs": [
      "programma-ucheta-tovara-v-blagoveshchenske-2027",
      "fgis-zerno-v-blagoveshchenske-2027",
      "nastroyka-1s-v-blagoveshchenske-2027",
      "sozdanie-saytov-v-blagoveschenske-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "programma-ucheta-tovara-v-blagoveshchenske-2027",
    "heroIcon": "ph-fill ph-package",
    "title": "Программа учета товара в Благовещенске: склад, поставки из Китая, опт",
    "metaTitle": "Программа учета товара в Благовещенске",
    "metaDescription": "Программа учета товара в Благовещенске: поставки из Китая и Центра, себестоимость с доставкой, склад и розница. Удаленно, от 20 000 ₽.",
    "excerpt": "Как учитывать валютные закупки, дорогу и таможню, чтобы знать настоящую себестоимость.",
    "tags": [
      "учет товара",
      "Благовещенск",
      "склад",
      "Китай",
      "себестоимость"
    ],
    "relatedSlugs": [
      "nastroyka-egais-v-blagoveshchenske-2027",
      "fgis-zerno-v-blagoveshchenske-2027",
      "nastroyka-1s-v-blagoveshchenske-2027",
      "avtomatizaciya-biznesa-blagoveshchensk-habarovsk-udalenno-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "nastroyka-egais-na-sahaline-2027",
    "heroIcon": "ph-fill ph-wine",
    "title": "Настройка ЕГАИС на Сахалине: удаленно, с учетом островной логистики",
    "metaTitle": "Настройка ЕГАИС на Сахалине удаленно",
    "metaDescription": "Настройка ЕГАИС в Южно-Сахалинске, Корсакове, Холмске и поселках: модуль, накладные, морские поставки, остатки. От 15 000 ₽.",
    "excerpt": "Как принимать крупные морские поставки и не остаться без связи с системой.",
    "tags": [
      "ЕГАИС",
      "Сахалин",
      "Южно-Сахалинск",
      "поставки",
      "магазин"
    ],
    "relatedSlugs": [
      "programma-ucheta-tovara-na-sahaline-2027",
      "nastroyka-1s-na-sahaline-2027",
      "sozdanie-saytov-v-yuzhno-sahalinske-2027",
      "bitrix24-v-yakutske-blagoveshchenske-yuzhno-sahalinske-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "programma-ucheta-tovara-na-sahaline-2027",
    "heroIcon": "ph-fill ph-package",
    "title": "Программа учета товара на Сахалине: запас с учетом моря и погоды",
    "metaTitle": "Программа учета товара на Сахалине",
    "metaDescription": "Программа учета товара в Южно-Сахалинске и по острову: запас на срок доставки, товар в пути, себестоимость с фрахтом. От 20 000 ₽.",
    "excerpt": "Как не остаться без товара из-за задержки парома и не заморозить деньги в лишнем запасе.",
    "tags": [
      "учет товара",
      "Сахалин",
      "Южно-Сахалинск",
      "запас",
      "склад"
    ],
    "relatedSlugs": [
      "nastroyka-egais-na-sahaline-2027",
      "nastroyka-1s-na-sahaline-2027",
      "sozdanie-saytov-v-yuzhno-sahalinske-2027",
      "bitrix24-v-yakutske-blagoveshchenske-yuzhno-sahalinske-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "nastroyka-egais-na-kamchatke-2027",
    "heroIcon": "ph-fill ph-wine",
    "title": "Настройка ЕГАИС на Камчатке: Петропавловск, Елизово и поселки",
    "metaTitle": "Настройка ЕГАИС на Камчатке удаленно",
    "metaDescription": "Настройка ЕГАИС в Петропавловске-Камчатском, Елизове и поселках: модуль, накладные, морские партии, копии. Удаленно, от 15 000 ₽.",
    "excerpt": "Подключение и восстановление ЕГАИС для точек, куда товар приходит морем или самолетом.",
    "tags": [
      "ЕГАИС",
      "Камчатка",
      "Петропавловск-Камчатский",
      "Елизово",
      "алкоголь"
    ],
    "relatedSlugs": [
      "programma-ucheta-tovara-na-kamchatke-2027",
      "nastroyka-onlayn-kassy-na-kamchatke-2027",
      "nastroyka-1s-v-petropavlovske-kamchatskom-2027",
      "sozdanie-saytov-v-petropavlovske-kamchatskom-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "programma-ucheta-tovara-na-kamchatke-2027",
    "heroIcon": "ph-fill ph-package",
    "title": "Программа учета товара на Камчатке: запас на месяцы вперед",
    "metaTitle": "Программа учета товара на Камчатке",
    "metaDescription": "Программа учета товара в Петропавловске-Камчатском: долгий завоз, сроки годности, товар в контейнерах и себестоимость. От 20 000 ₽.",
    "excerpt": "Как планировать завоз морем, следить за сроками годности и знать настоящую цену партии.",
    "tags": [
      "учет товара",
      "Камчатка",
      "завоз",
      "сроки годности",
      "склад"
    ],
    "relatedSlugs": [
      "nastroyka-egais-na-kamchatke-2027",
      "nastroyka-onlayn-kassy-na-kamchatke-2027",
      "nastroyka-1s-v-petropavlovske-kamchatskom-2027",
      "sozdanie-saytov-v-petropavlovske-kamchatskom-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "nastroyka-onlayn-kassy-na-kamchatke-2027",
    "heroIcon": "ph-fill ph-cash-register",
    "title": "Настройка онлайн-кассы на Камчатке: магазины, туры и сезонные точки",
    "metaTitle": "Настройка онлайн-кассы на Камчатке",
    "metaDescription": "Настройка онлайн-кассы в Петропавловске-Камчатском, Елизове и поселках: регистрация, ОФД, туры, прокат, копии. От 3 000 ₽ за час.",
    "excerpt": "Что подготовить для магазина и туристической точки, если мастер и запчасти далеко.",
    "tags": [
      "онлайн-касса",
      "Камчатка",
      "туризм",
      "ОФД",
      "Елизово"
    ],
    "relatedSlugs": [
      "programma-ucheta-tovara-na-kamchatke-2027",
      "nastroyka-egais-na-kamchatke-2027",
      "nastroyka-1s-v-petropavlovske-kamchatskom-2027",
      "kassa-ne-pechataet-cheki-prichiny-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "nastroyka-egais-v-magadane-2027",
    "heroIcon": "ph-fill ph-wine",
    "title": "Настройка ЕГАИС в Магадане и поселках области",
    "metaTitle": "Настройка ЕГАИС в Магадане удаленно",
    "metaDescription": "Настройка ЕГАИС в Магадане и поселках на трассе: модуль, накладные, завоз, остатки, восстановление после сбоя. От 15 000 ₽.",
    "excerpt": "Как держать ЕГАИС в рабочем состоянии там, где мастер и новая техника далеко.",
    "tags": [
      "ЕГАИС",
      "Магадан",
      "Колыма",
      "алкоголь",
      "поселки"
    ],
    "relatedSlugs": [
      "programma-ucheta-tovara-v-magadane-2027",
      "nastroyka-onlayn-kassy-v-magadane-2027",
      "nastroyka-1s-v-magadane-2027",
      "nastroyka-egais-na-kamchatke-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "programma-ucheta-tovara-v-magadane-2027",
    "heroIcon": "ph-fill ph-package",
    "title": "Программа учета товара в Магадане: завоз, склад и точки на трассе",
    "metaTitle": "Программа учета товара в Магадане",
    "metaDescription": "Программа учета товара в Магадане: морской завоз, склад в городе и точки в поселках, себестоимость с доставкой. Удаленно, от 20 000 ₽.",
    "excerpt": "Как видеть остатки в городе и поселках одновременно и планировать завоз.",
    "tags": [
      "учет товара",
      "Магадан",
      "завоз",
      "склад",
      "поселки"
    ],
    "relatedSlugs": [
      "nastroyka-egais-v-magadane-2027",
      "nastroyka-onlayn-kassy-v-magadane-2027",
      "nastroyka-1s-v-magadane-2027",
      "programma-ucheta-tovara-na-kamchatke-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "nastroyka-onlayn-kassy-v-magadane-2027",
    "heroIcon": "ph-fill ph-cash-register",
    "title": "Настройка онлайн-кассы в Магадане и на Колыме",
    "metaTitle": "Настройка онлайн-кассы в Магадане",
    "metaDescription": "Настройка онлайн-кассы в Магадане и поселках: регистрация, замена накопителя, работа без связи, обмен с учетом. От 3 000 ₽ за час.",
    "excerpt": "Порядок для открытия, замены накопителя и торговли там, где связь пропадает.",
    "tags": [
      "онлайн-касса",
      "Магадан",
      "накопитель",
      "ОФД",
      "поселки"
    ],
    "relatedSlugs": [
      "programma-ucheta-tovara-v-magadane-2027",
      "nastroyka-egais-v-magadane-2027",
      "nastroyka-1s-v-magadane-2027",
      "kassa-ne-pechataet-cheki-prichiny-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "nastroyka-egais-v-kyzyle-2027",
    "heroIcon": "ph-fill ph-wine",
    "title": "Настройка ЕГАИС в Кызыле и районах Тувы",
    "metaTitle": "Настройка ЕГАИС в Кызыле удаленно",
    "metaDescription": "Настройка ЕГАИС в Кызыле, Ак-Довураке, Шагонаре и селах Тувы: модуль, накладные, остатки и порядок для продавцов. От 15 000 ₽.",
    "excerpt": "Подключение и порядок в накладных для точек с алкоголем в городе и селах республики.",
    "tags": [
      "ЕГАИС",
      "Кызыл",
      "Тува",
      "алкоголь",
      "магазин"
    ],
    "relatedSlugs": [
      "programma-ucheta-tovara-v-kyzyle-2027",
      "nastroyka-onlayn-kassy-v-kyzyle-2027",
      "nastroyka-1s-v-kyzyle-2027",
      "sozdanie-saytov-v-kyzyle-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "programma-ucheta-tovara-v-kyzyle-2027",
    "heroIcon": "ph-fill ph-package",
    "title": "Программа учета товара в Кызыле: магазин, склад и товар под запись",
    "metaTitle": "Программа учета товара в Кызыле",
    "metaDescription": "Программа учета товара в Кызыле и районах Тувы: остатки, долги покупателей, поставки из Абакана и Красноярска. Удаленно, от 20 000 ₽.",
    "excerpt": "Как заменить тетрадь с долгами и остатками на простую программу, понятную продавцу.",
    "tags": [
      "учет товара",
      "Кызыл",
      "Тува",
      "магазин",
      "долги"
    ],
    "relatedSlugs": [
      "nastroyka-egais-v-kyzyle-2027",
      "nastroyka-onlayn-kassy-v-kyzyle-2027",
      "nastroyka-1s-v-kyzyle-2027",
      "sozdanie-saytov-v-kyzyle-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "nastroyka-onlayn-kassy-v-kyzyle-2027",
    "heroIcon": "ph-fill ph-cash-register",
    "title": "Настройка онлайн-кассы в Кызыле и селах Тувы",
    "metaTitle": "Настройка онлайн-кассы в Кызыле",
    "metaDescription": "Настройка онлайн-кассы в Кызыле и районах Тувы: регистрация, ОФД, товары, маркировка, торговля без связи. Удаленно, от 3 000 ₽ за час.",
    "excerpt": "Что нужно для первого чека и как не остановиться из-за накопителя или связи.",
    "tags": [
      "онлайн-касса",
      "Кызыл",
      "Тува",
      "ОФД",
      "54-ФЗ"
    ],
    "relatedSlugs": [
      "programma-ucheta-tovara-v-kyzyle-2027",
      "nastroyka-egais-v-kyzyle-2027",
      "nastroyka-1s-v-kyzyle-2027",
      "kassa-ne-pechataet-cheki-prichiny-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  }
].map(E);
