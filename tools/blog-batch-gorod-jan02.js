// 02.01.2027: касса, ЭДО, ЕГАИС и учет товара для Улан-Удэ и Читы.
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
    "slug": "nastroyka-onlayn-kassy-v-ulan-ude-2027",
    "heroIcon": "ph-fill ph-cash-register",
    "title": "Настройка онлайн-кассы в Улан-Удэ: от покупки до первого чека",
    "metaTitle": "Настройка онлайн-кассы в Улан-Удэ удаленно",
    "metaDescription": "Настройка онлайн-кассы в Улан-Удэ: регистрация в налоговой, ОФД, товары, маркировка и первый чек. Удаленно, от 3 000 ₽ за час, под ключ от 20 000 ₽.",
    "excerpt": "Что купить, в каком порядке подключать и что проверить на первом чеке, чтобы не переделывать.",
    "tags": [
      "онлайн-касса",
      "Улан-Удэ",
      "54-ФЗ",
      "ОФД",
      "настройка кассы"
    ],
    "relatedSlugs": [
      "podklyuchenie-edo-v-ulan-ude-2027",
      "programma-ucheta-tovara-v-ulan-ude-2027",
      "nastroyka-1s-v-ulan-ude-2027",
      "kassa-ne-pechataet-cheki-prichiny-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "podklyuchenie-edo-v-ulan-ude-2027",
    "heroIcon": "ph-fill ph-file-arrow-up",
    "title": "Подключение ЭДО в Улан-Удэ: оператор, подпись и обмен с поставщиками",
    "metaTitle": "Подключение ЭДО в Улан-Удэ и настройка в 1С",
    "metaDescription": "Подключение ЭДО в Улан-Удэ: выбор оператора, электронная подпись, МЧД, роуминг, настройка в 1С. Удаленно, от 10 000 ₽, срок от 3 дней.",
    "excerpt": "Как перестать возить накладные на подпись: что подготовить, как связаться с поставщиками и не потерять документы.",
    "tags": [
      "ЭДО",
      "Улан-Удэ",
      "электронная подпись",
      "УПД",
      "1С"
    ],
    "relatedSlugs": [
      "nastroyka-onlayn-kassy-v-ulan-ude-2027",
      "nastroyka-egais-v-ulan-ude-2027",
      "nastroyka-diadoka-podklyuchenie-rouming-i-1s-2027",
      "elektronnye-nakladnye-upd-edo-2026"
    ],
    "offer": "/predlozheniya/edo-elektronnaya-podpis/"
  },
  {
    "slug": "nastroyka-egais-v-ulan-ude-2027",
    "heroIcon": "ph-fill ph-beer-stein",
    "title": "Настройка ЕГАИС в Улан-Удэ: подключение магазина и кафе по шагам",
    "metaTitle": "Настройка ЕГАИС в Улан-Удэ для магазина и кафе",
    "metaDescription": "Настройка ЕГАИС в Улан-Удэ: ключ, УТМ, прием накладных, связь с кассой и 1С. Для магазинов и кафе с пивом, удаленно, от 15 000 ₽.",
    "excerpt": "Что подготовить перед продажей пива, как принять первую накладную и что проверять каждый день.",
    "tags": [
      "ЕГАИС",
      "Улан-Удэ",
      "УТМ",
      "пиво",
      "розница"
    ],
    "relatedSlugs": [
      "nastroyka-onlayn-kassy-v-ulan-ude-2027",
      "podklyuchenie-edo-v-ulan-ude-2027",
      "egais-magazin-kafe-alkogol-chto-nuzhno-2026",
      "egais-magazin-piva-i-sigaret-roznitsa-utm-oshibki-2026"
    ],
    "offer": "/predlozheniya/chestnyy-znak-markirovka/"
  },
  {
    "slug": "programma-ucheta-tovara-v-ulan-ude-2027",
    "heroIcon": "ph-fill ph-package",
    "title": "Программа учета товара в Улан-Удэ: магазин, склад и сайт с одними остатками",
    "metaTitle": "Программа учета товара в Улан-Удэ для магазина",
    "metaDescription": "Программа учета товара в Улан-Удэ: приемка, остатки, продажи, инвентаризация, связь с сайтом. Готовые сервисы, 1С или своя программа от 300 000 ₽.",
    "excerpt": "Почему остатки не сходятся, что выбрать небольшому магазину и как перейти с тетради без остановки торговли.",
    "tags": [
      "учет товара",
      "Улан-Удэ",
      "склад",
      "инвентаризация",
      "розница"
    ],
    "relatedSlugs": [
      "nastroyka-onlayn-kassy-v-ulan-ude-2027",
      "programma-dlya-ucheta-tovarov-i-materialov-tmc-2027",
      "programma-dlya-sklada-malogo-biznesa-kak-vybrat-2027",
      "nastroyka-1s-v-ulan-ude-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "nastroyka-onlayn-kassy-v-chite-2027",
    "heroIcon": "ph-fill ph-wrench",
    "title": "Настройка онлайн-кассы в Чите: разбор поломок, ошибок ОФД и замены накопителя",
    "metaTitle": "Настройка и ремонт программы онлайн-кассы в Чите",
    "metaDescription": "Настройка онлайн-кассы в Чите: касса не печатает, чеки не уходят в ОФД, замена накопителя, связь с 1С. Удаленная помощь от 3 000 ₽ за час.",
    "excerpt": "Что проверить самому, когда касса встала, и когда нужен настройщик, а когда сервисный центр.",
    "tags": [
      "онлайн-касса",
      "Чита",
      "ОФД",
      "фискальный накопитель",
      "1С"
    ],
    "relatedSlugs": [
      "podklyuchenie-edo-v-chite-2027",
      "programma-ucheta-tovara-v-chite-2027",
      "nastroyka-1s-v-chite-2027",
      "nastrojka-kassy-atol-na-zakaz-drajver-1s-i-markirovka-2026"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  },
  {
    "slug": "podklyuchenie-edo-v-chite-2027",
    "heroIcon": "ph-fill ph-truck",
    "title": "Подключение ЭДО в Чите для перевозок и поставок: накладные, подписи, водители",
    "metaTitle": "Подключение ЭДО в Чите: электронные накладные",
    "metaDescription": "Подключение ЭДО в Чите для перевозчиков и складов: электронная транспортная накладная, подписи водителей, приемка. Настройка от 10 000 ₽.",
    "excerpt": "Что меняется для тех, кто возит и принимает грузы, и как не остановить машину из-за подписи.",
    "tags": [
      "ЭДО",
      "Чита",
      "ЭТрН",
      "перевозки",
      "склад"
    ],
    "relatedSlugs": [
      "nastroyka-onlayn-kassy-v-chite-2027",
      "programma-ucheta-tovara-v-chite-2027",
      "elektronnye-nakladnye-upd-edo-2026",
      "nastroyka-sbis-saby-rabochee-mesto-i-obmen-s-1s-2027"
    ],
    "offer": "/predlozheniya/edo-elektronnaya-podpis/"
  },
  {
    "slug": "nastroyka-egais-v-chite-2027",
    "heroIcon": "ph-fill ph-warning",
    "title": "ЕГАИС в Чите не работает: накладные не приходят, УТМ и ключ",
    "metaTitle": "Настройка ЕГАИС в Чите: УТМ и ошибки накладных",
    "metaDescription": "ЕГАИС в Чите: УТМ не запускается, ключ не виден, накладные не приходят, остатки не сходятся. Удаленная настройка от 15 000 ₽, разбор от 3 000 ₽.",
    "excerpt": "Порядок поиска причины, когда поставка у двери, а накладной в программе нет.",
    "tags": [
      "ЕГАИС",
      "Чита",
      "УТМ",
      "накладные",
      "остатки"
    ],
    "relatedSlugs": [
      "nastroyka-onlayn-kassy-v-chite-2027",
      "podklyuchenie-edo-v-chite-2027",
      "egais-magazin-piva-i-sigaret-roznitsa-utm-oshibki-2026",
      "programma-ucheta-tovara-v-chite-2027"
    ],
    "offer": "/predlozheniya/chestnyy-znak-markirovka/"
  },
  {
    "slug": "programma-ucheta-tovara-v-chite-2027",
    "heroIcon": "ph-fill ph-truck",
    "title": "Программа учета товара в Чите: товар в пути, партии и настоящая себестоимость",
    "metaTitle": "Программа учета товара в Чите: партии и товар в пути",
    "metaDescription": "Программа учета товара в Чите: заказы поставщикам, товар в пути из Китая и с запада, себестоимость с доставкой. Настройка от 20 000 ₽.",
    "excerpt": "Как видеть, сколько денег едет в дороге, сколько стоит партия с доставкой и когда заказывать следующую.",
    "tags": [
      "учет товара",
      "Чита",
      "себестоимость",
      "товар в пути",
      "оптовая торговля"
    ],
    "relatedSlugs": [
      "podklyuchenie-edo-v-chite-2027",
      "nastroyka-onlayn-kassy-v-chite-2027",
      "programma-dlya-planirovaniya-zakupok-2027",
      "programma-dlya-rascheta-sebestoimosti-2027"
    ],
    "offer": "/predlozheniya/programma-ucheta-na-zakaz/"
  }
].map(E);
