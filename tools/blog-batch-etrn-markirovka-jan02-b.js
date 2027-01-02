// 02.01.2027: накладные (ЭТрН) и маркировка по Вордстату, часть b.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2027-01-02';
const S = 'https://chimitdorzhi.tech';

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 5, category: 'development', toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({
  "slug": "markirovka-tovarov-dlya-doma-v-1s-2027",
  "heroIcon": "ph-fill ph-house",
  "title": "Маркировка товаров для дома: что сделать в 1С, на складе и кассе",
  "metaTitle": "Маркировка товаров для дома в 1С: с 2027 года",
  "metaDescription": "Маркировка товаров для дома с 2027 года: даты по постановлению № 1374, карточки в 1С, приемка по УПД, остатки и касса. Настройка от 15 000 ₽.",
  "excerpt": "Что настроить в учетной программе до появления товара с кодами: карточки, приемка, остатки и касса.",
  "tags": [
    "маркировка товаров для дома",
    "Честный знак",
    "1С",
    "товары для дома"
  ],
  "ctaInternal": {
    "url": "https://chimitdorzhi.tech/predlozheniya/chestnyy-znak-markirovka/",
    "label": "Проверить карточки"
  },
  "servicesOffer": {
    "title": "Что я делаю",
    "services": [
      {
        "icon": "ph-fill ph-check-square",
        "label": "Порядок в карточках и коды ТН ВЭД"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Прием кодов по УПД"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Учет остатков без кода"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Сканер и касса"
      }
    ]
  },
  "relatedSlugs": [
    "markirovka-posudy-i-tovarov-dlya-uborki-s-2027-chto-sdelat-magazinu-i-proizvoditelyu-2026",
    "nastrojka-chestnogo-znaka-v-1s-i-na-kasse-skaner-i-lokalnyj-modul-2026",
    "chestnyy-znak-podklyuchenie-poshagovo-2026",
    "markirovka-2027-kalendar-grupp-i-dat"
  ]
}),

  E({
  "slug": "markirovka-kabelya-v-1s-2027",
  "heroIcon": "ph-fill ph-plug",
  "title": "Маркировка кабеля: что попадает, сроки и продажа отрезами",
  "metaTitle": "Маркировка кабеля 2027: сроки и отрезы в 1С",
  "metaDescription": "Маркировка кабельной продукции: коды из постановления № 1633, сроки с 2027 года, продажа на отрез и учет бухт в 1С.",
  "excerpt": "Какой кабель попадает под маркировку, когда начинаются коды и как учитывать бухты и отрезы.",
  "tags": [
    "маркировка кабельной продукции",
    "кабель",
    "Честный знак",
    "1С"
  ],
  "ctaInternal": {
    "url": "https://chimitdorzhi.tech/predlozheniya/chestnyy-znak-markirovka/",
    "label": "Обсудить учет"
  },
  "servicesOffer": {
    "title": "Что я делаю",
    "services": [
      {
        "icon": "ph-fill ph-check-square",
        "label": "Коды и карточки"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Учет по бухтам"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Прием кодов из УПД"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Напоминания о выводе"
      }
    ]
  },
  "relatedSlugs": [
    "moysklad-chestnyy-znak-tovar-na-metry-upakovka-2026",
    "chestnyy-znak-podklyuchenie-poshagovo-2026",
    "nastrojka-chestnogo-znaka-v-1s-i-na-kasse-skaner-i-lokalnyj-modul-2026",
    "markirovka-2027-kalendar-grupp-i-dat"
  ]
}),

  E({
  "slug": "razreshitelnyy-rezhim-v-1s-2027",
  "heroIcon": "ph-fill ph-shield-check",
  "title": "Разрешительный режим в 1С: настройка и разбор отказов на кассе",
  "metaTitle": "Разрешительный режим в 1С: настройка и ошибки",
  "metaDescription": "Разрешительный режим в 1С: как идет проверка кода, локальный модуль, ТС ПИоТ, частые отказы на кассе и порядок включения. Настройка от 15 000 ₽.",
  "excerpt": "Почему касса не пробивает товар, что должно быть настроено и как включать проверку без остановки торговли.",
  "tags": [
    "разрешительный режим в 1с",
    "Честный знак",
    "касса",
    "локальный модуль"
  ],
  "ctaInternal": {
    "url": "https://chimitdorzhi.tech/predlozheniya/chestnyy-znak-markirovka/",
    "label": "Обсудить кассу"
  },
  "servicesOffer": {
    "title": "Что я делаю",
    "services": [
      {
        "icon": "ph-fill ph-check-square",
        "label": "Проверка релиза 1С"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Локальный модуль и ТС ПИоТ"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Тестовые продажи"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Памятка кассиру"
      }
    ]
  },
  "relatedSlugs": [
    "nastrojka-chestnogo-znaka-v-1s-i-na-kasse-skaner-i-lokalnyj-modul-2026",
    "tc-piot-kassa-ne-probivaet-markirovannyy-tovar-2026",
    "chestnyy-znak-podklyuchenie-poshagovo-2026",
    "markirovka-2027-kalendar-grupp-i-dat"
  ]
}),

  E({
  "slug": "markirovka-2027-kalendar-grupp-i-dat",
  "heroIcon": "ph-fill ph-calendar",
  "title": "Маркировка 2027: календарь новых групп и дат",
  "metaTitle": "Маркировка 2027: какие товары и с какого числа",
  "metaDescription": "Маркировка 2027 по постановлениям: товары для дома, кабель, отопительные приборы, трубы и другие. Даты регистрации, кодов и кассы.",
  "excerpt": "Таблица дат по новым группам и как понять, касается ли это вашего товара.",
  "tags": [
    "маркировка 2027",
    "Честный знак",
    "календарь маркировки",
    "новые группы"
  ],
  "ctaInternal": {
    "url": "https://chimitdorzhi.tech/predlozheniya/chestnyy-znak-markirovka/",
    "label": "Проверить мой товар"
  },
  "servicesOffer": {
    "title": "Что я делаю",
    "services": [
      {
        "icon": "ph-fill ph-check-square",
        "label": "Сверка кодов с перечнями"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Список дат по вашей роли"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Настройка 1С и кассы"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Прием кодов и остатки"
      }
    ]
  },
  "relatedSlugs": [
    "markirovka-tovarov-dlya-doma-v-1s-2027",
    "markirovka-kabelya-v-1s-2027",
    "razreshitelnyy-rezhim-v-1s-2027",
    "chestnyy-znak-podklyuchenie-poshagovo-2026"
  ]
}),

];
