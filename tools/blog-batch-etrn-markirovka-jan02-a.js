// 02.01.2027: накладные (ЭТрН) и маркировка по Вордстату, часть a.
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
  "slug": "integraciya-etrn-s-1s-2027",
  "heroIcon": "ph-fill ph-plugs-connected",
  "title": "Интеграция ЭТрН с 1С: варианты, доработка и проверка",
  "metaTitle": "Интеграция ЭТрН с 1С в 2027 году: варианты",
  "metaDescription": "Интеграция ЭТрН с 1С: три способа подключения, какие данные нужны в базе, что дорабатывают и как проверить. Настройка ЭДО от 10 000 ₽.",
  "excerpt": "Как связать 1С с электронными накладными, чтобы не перепечатывать адреса, вес и номера машин в кабинете оператора.",
  "tags": [
    "этрн интеграция с 1с",
    "ЭТрН",
    "1С",
    "электронные накладные"
  ],
  "ctaInternal": {
    "url": "https://chimitdorzhi.tech/predlozheniya/integraciya-sistem/",
    "label": "Обсудить интеграцию"
  },
  "servicesOffer": {
    "title": "Что я делаю",
    "services": [
      {
        "icon": "ph-fill ph-check-square",
        "label": "Настройка обмена с оператором"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Заполнение накладной из отгрузки"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Проверки перед отправкой"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Список накладных со статусами"
      }
    ]
  },
  "relatedSlugs": [
    "etrn-v-1s-kak-nastroit-i-podpisat-2027",
    "elektronnaya-transportnaya-nakladnaya-etrn-2026",
    "epd-i-mchd-kto-chto-podpisyvaet-etrn-zavis-2026",
    "oshibka-v-etrn-kak-ispravit-2027"
  ]
}),

  E({
  "slug": "etrn-pri-samovyvoze-2027",
  "heroIcon": "ph-fill ph-package",
  "title": "ЭТрН при самовывозе: нужна ли и кто оформляет",
  "metaTitle": "ЭТрН при самовывозе: нужна ли и кто оформляет",
  "metaDescription": "ЭТрН при самовывозе в 2027 году: когда не нужна, кто грузоотправитель при транспорте покупателя, спорный случай и что настроить на складе.",
  "excerpt": "Четыре ситуации самовывоза: кому нужна электронная накладная, кто ее составляет и где ответ пока спорный.",
  "tags": [
    "этрн при самовывозе",
    "самовывоз",
    "ЭТрН",
    "склад"
  ],
  "ctaInternal": {
    "url": "https://chimitdorzhi.tech/predlozheniya/integraciya-sistem/",
    "label": "Обсудить склад"
  },
  "servicesOffer": {
    "title": "Что я делаю",
    "services": [
      {
        "icon": "ph-fill ph-check-square",
        "label": "Признак способа доставки"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Подсказка кладовщику"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Обмен с оператором"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Проверка подписантов"
      }
    ]
  },
  "relatedSlugs": [
    "integraciya-etrn-s-1s-2027",
    "shtrafy-za-etrn-2027",
    "elektronnaya-transportnaya-nakladnaya-etrn-2026",
    "epd-i-mchd-kto-chto-podpisyvaet-etrn-zavis-2026"
  ]
}),

  E({
  "slug": "oshibka-v-etrn-kak-ispravit-2027",
  "heroIcon": "ph-fill ph-pencil-simple",
  "title": "Ошибка в ЭТрН: как исправить, в том числе подписанную",
  "metaTitle": "Как исправить ошибку в ЭТрН, в том числе подписанную",
  "metaDescription": "Ошибка в ЭТрН: что делать с черновиком и подписанной накладной, срок 5 дней после расхождений, замена водителя и проверки в 1С.",
  "excerpt": "Порядок исправления накладной на разных шагах и проверки, которые ловят ошибки до отправки.",
  "tags": [
    "ошибка в этрн",
    "как исправить этрн",
    "ЭТрН",
    "1С"
  ],
  "ctaInternal": {
    "url": "https://chimitdorzhi.tech/predlozheniya/integraciya-sistem/",
    "label": "Разобрать ошибки"
  },
  "servicesOffer": {
    "title": "Что я делаю",
    "services": [
      {
        "icon": "ph-fill ph-check-square",
        "label": "Обязательные поля перед отправкой"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Проверка контрагентов и машин"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Напоминания о доверенностях"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Список накладных с ошибками"
      }
    ]
  },
  "relatedSlugs": [
    "integraciya-etrn-s-1s-2027",
    "gruzopoluchatel-ne-podpisyvaet-etrn-2027",
    "etrn-v-1s-kak-nastroit-i-podpisat-2027",
    "epd-i-mchd-kto-chto-podpisyvaet-etrn-zavis-2026"
  ]
}),

  E({
  "slug": "gruzopoluchatel-ne-podpisyvaet-etrn-2027",
  "heroIcon": "ph-fill ph-signature",
  "title": "Грузополучатель не подписывает ЭТрН: что делать",
  "metaTitle": "Грузополучатель не подписывает ЭТрН: что делать",
  "metaDescription": "Грузополучатель не подписывает ЭТрН или отказался от груза: порядок действий, срок 16 часов, акт и что прописать в договоре заранее.",
  "excerpt": "Отказ принять груз и принятый груз без подписи это разные случаи. Что делать в каждом.",
  "tags": [
    "грузополучатель не подписывает этрн",
    "ЭТрН",
    "отказ от груза",
    "перевозка"
  ],
  "ctaInternal": {
    "url": "https://chimitdorzhi.tech/predlozheniya/integraciya-sistem/",
    "label": "Обсудить контроль"
  },
  "servicesOffer": {
    "title": "Что я делаю",
    "services": [
      {
        "icon": "ph-fill ph-check-square",
        "label": "Список зависших накладных"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Напоминания ответственным"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Проверка подключения получателя"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Инструкция для склада"
      }
    ]
  },
  "relatedSlugs": [
    "epd-i-mchd-kto-chto-podpisyvaet-etrn-zavis-2026",
    "oshibka-v-etrn-kak-ispravit-2027",
    "integraciya-etrn-s-1s-2027",
    "elektronnaya-transportnaya-nakladnaya-etrn-2026"
  ]
}),

  E({
  "slug": "voditel-i-etrn-podpis-2027",
  "heroIcon": "ph-fill ph-steering-wheel",
  "title": "Водитель и ЭТрН: подпись, замена водителя и памятка",
  "metaTitle": "Водитель и ЭТрН: какая подпись и что делать",
  "metaDescription": "ЭТрН для водителя: какой подписью подписывать, нужна ли квалифицированная, замена водителя и машины, нет интернета и памятка на рейс.",
  "excerpt": "Чем водитель подписывает накладную, как меняют водителя или машину и что положить в памятку.",
  "tags": [
    "этрн для водителей",
    "подпись этрн водителем",
    "ЭТрН",
    "перевозчик"
  ],
  "ctaInternal": {
    "url": "https://chimitdorzhi.tech/predlozheniya/integraciya-sistem/",
    "label": "Обсудить подписи"
  },
  "servicesOffer": {
    "title": "Что я делаю",
    "services": [
      {
        "icon": "ph-fill ph-check-square",
        "label": "Подключение оператора"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Памятка водителю"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Контроль зависших подписей"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Приложение для рейсов, если нужно"
      }
    ]
  },
  "relatedSlugs": [
    "epd-i-mchd-kto-chto-podpisyvaet-etrn-zavis-2026",
    "prilozhenie-voditelya-dlya-transportnoy-kompanii-smena-chekpointy-foto-ttn-oflayn-2026",
    "integraciya-etrn-s-1s-2027",
    "elektronnaya-transportnaya-nakladnaya-etrn-2026"
  ]
}),

  E({
  "slug": "shtrafy-za-etrn-2027",
  "heroIcon": "ph-fill ph-scales",
  "title": "Штрафы за ЭТрН: что действует до 1 марта 2027 года",
  "metaTitle": "Штрафы за ЭТрН: что до 1 марта 2027",
  "metaDescription": "Штрафы за ЭТрН в 2027 году: устное замечание до 1 марта, что есть в КоАП для водителя, когда бумажная накладная законна и что успеть.",
  "excerpt": "Что сказано официально о замечании до 1 марта, какие статьи КоАП есть и как подготовиться.",
  "tags": [
    "штрафы за этрн",
    "ЭТрН",
    "КоАП",
    "перевозка"
  ],
  "ctaInternal": {
    "url": "https://chimitdorzhi.tech/predlozheniya/integraciya-sistem/",
    "label": "Обсудить подключение"
  },
  "servicesOffer": {
    "title": "Что я делаю",
    "services": [
      {
        "icon": "ph-fill ph-check-square",
        "label": "Разбор видов перевозок"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Подключение оператора"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Пробный рейс"
      },
      {
        "icon": "ph-fill ph-check-square",
        "label": "Инструкция водителям и складу"
      }
    ]
  },
  "relatedSlugs": [
    "etrn-pri-samovyvoze-2027",
    "voditel-i-etrn-podpis-2027",
    "elektronnaya-transportnaya-nakladnaya-etrn-2026",
    "etrn-v-1s-kak-nastroit-i-podpisat-2027"
  ]
}),

];
