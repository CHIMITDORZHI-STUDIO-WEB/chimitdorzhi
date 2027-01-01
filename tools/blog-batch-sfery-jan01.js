// 01.01.2027: третья пачка по Вордстату (анализ, сметы, персонал, риски, тендеры).
const C = (s) => require('./blog-content-' + s + '.js');
const S = 'https://chimitdorzhi.tech';
const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => ({ id: m[1], text: m[2] }));
const SERVICES = {"title": "Что еще сделаю по учету", "services": [{"icon": "ph-fill ph-gear", "label": "Программы учета под процесс"}, {"icon": "ph-fill ph-robot", "label": "Боты в Telegram и MAX"}, {"icon": "ph-fill ph-plugs-connected", "label": "Обмен с 1С и банком"}, {"icon": "ph-fill ph-chart-bar", "label": "Отчеты и дашборды"}]};
const E = (o) => {
  const html = C(o.slug);
  return Object.assign({ published: true, datePublished: '2027-01-01', dateModified: '2027-01-01', readingMinutes: 7, category: 'development',
    ctaInternal: { url: S + '/predlozheniya/programma-ucheta-na-zakaz/', label: 'Обсудить программу учета' }, servicesOffer: SERVICES, toc: tocFrom(html) }, o, { contentHtml: html });
};
module.exports = [
  {
    "slug": "programma-dlya-finansovogo-analiza-2027",
    "heroIcon": "ph-fill ph-chart-line-up",
    "title": "Программа для финансового анализа: коэффициенты, динамика и выводы",
    "metaTitle": "Программа для финансового анализа предприятия",
    "metaDescription": "Программа для финансового анализа: ликвидность, рентабельность, оборачиваемость, долги. Таблица, 1С, готовый сервис или своя от 300 000 ₽.",
    "excerpt": "Какие показатели смотреть, откуда брать данные и почему красивый коэффициент без пояснения ничего не решает.",
    "tags": [
      "финансовый анализ",
      "коэффициенты",
      "ликвидность",
      "рентабельность",
      "отчетность"
    ],
    "relatedSlugs": [
      "programma-dlya-ucheta-dohodov-i-rashodov-2027",
      "programma-dlya-sostavleniya-byudzheta-2027",
      "rentabelnost-ros-roa-roe-2026",
      "programma-dlya-sostavleniya-otchetov-2027"
    ]
  },
  {
    "slug": "programma-dlya-zapolneniya-ks-2-i-ks-3-2027",
    "heroIcon": "ph-fill ph-clipboard-text",
    "title": "Программа для заполнения КС-2 и КС-3: акты из сметы и факта",
    "metaTitle": "Программа для заполнения КС-2 и КС-3",
    "metaDescription": "Программа для заполнения КС-2 и КС-3: объемы из сметы, накопительный итог, проверки перед подписанием. Готовые программы или своя от 300 000 ₽.",
    "excerpt": "Как получать акт и справку из сметы и фактических объемов, не переписывая позиции и не превышая остаток.",
    "tags": [
      "КС-2",
      "КС-3",
      "акт выполненных работ",
      "смета",
      "подрядчик"
    ],
    "relatedSlugs": [
      "programma-dlya-sostavleniya-smet-2027",
      "programma-dlya-proverki-smet-2027",
      "programma-dlya-rascheta-materialov-2027",
      "programma-stroitelnogo-kontrolya-zamechaniya-2027"
    ]
  },
  {
    "slug": "programma-dlya-vedeniya-nomenklatury-del-2027",
    "heroIcon": "ph-fill ph-folder",
    "title": "Программа для ведения номенклатуры дел: индексы, сроки и передача в архив",
    "metaTitle": "Программа для ведения номенклатуры дел",
    "metaDescription": "Программа для ведения номенклатуры дел: индексы, сроки хранения, ответственные, описи и уничтожение. Готовая СЭД или своя от 300 000 ₽.",
    "excerpt": "Из чего состоит номенклатура, как не переделывать ее заново каждый декабрь и что автоматизировать в архиве.",
    "tags": [
      "номенклатура дел",
      "делопроизводство",
      "сроки хранения",
      "архив",
      "документы"
    ],
    "relatedSlugs": [
      "programma-ucheta-prikazov-2027",
      "programma-dlya-sostavleniya-dogovorov-2027",
      "programma-dlya-ucheta-dogovorov-sroki-oplaty-prodleniya-2027",
      "programma-ucheta-sudebnyh-del-zasedaniya-sroki-i-dokumenty-2026"
    ]
  },
  {
    "slug": "programma-dlya-rascheta-zatrat-2027",
    "heroIcon": "ph-fill ph-receipt",
    "title": "Программа для расчета затрат: прямые, постоянные и распределение по заказам",
    "metaTitle": "Программа для расчета затрат предприятия",
    "metaDescription": "Программа для расчета затрат: статьи, прямые и постоянные расходы, распределение по заказам и участкам. Таблица, 1С или своя от 300 000 ₽.",
    "excerpt": "Как понять, во что обходится заказ или участок, и не запутаться в распределении общих расходов.",
    "tags": [
      "расчет затрат",
      "себестоимость",
      "постоянные расходы",
      "маржинальность",
      "производство"
    ],
    "relatedSlugs": [
      "programma-dlya-rascheta-sebestoimosti-2027",
      "programma-dlya-finansovogo-analiza-2027",
      "programma-dlya-sostavleniya-byudzheta-2027",
      "programma-dlya-ucheta-dohodov-i-rashodov-2027"
    ]
  },
  {
    "slug": "programma-dlya-rascheta-materialov-2027",
    "heroIcon": "ph-fill ph-ruler",
    "title": "Программа для расчета материалов: нормы расхода, запас и список на закупку",
    "metaTitle": "Программа для расчета материалов по заказу",
    "metaDescription": "Программа для расчета материалов: нормы расхода, отходы, кратность упаковки, список на закупку. Калькуляторы или своя программа от 300 000 ₽.",
    "excerpt": "Как из размеров заказа получить список материалов, который не придется пересчитывать на складе.",
    "tags": [
      "расчет материалов",
      "нормы расхода",
      "смета",
      "раскрой",
      "закупки"
    ],
    "relatedSlugs": [
      "programma-dlya-sostavleniya-smet-2027",
      "programma-dlya-raskroya-2027",
      "programma-dlya-planirovaniya-zakupok-2027",
      "programma-dlya-zapolneniya-ks-2-i-ks-3-2027"
    ]
  },
  {
    "slug": "programma-dlya-rascheta-chislennosti-personala-2027",
    "heroIcon": "ph-fill ph-users",
    "title": "Программа для расчета численности персонала: нагрузка, смены и подмены",
    "metaTitle": "Программа для расчета численности персонала",
    "metaDescription": "Программа для расчета численности персонала: объем работы, нормы, график, отпуска и подмены. Таблица или своя программа от 300 000 ₽.",
    "excerpt": "Сколько людей нужно на самом деле: считаем от объема работы, а не от того, сколько было в прошлом году.",
    "tags": [
      "численность персонала",
      "нормирование",
      "смены",
      "штат",
      "производство"
    ],
    "relatedSlugs": [
      "programma-dlya-rascheta-norm-vremeni-2027",
      "programma-dlya-sostavleniya-shtatnogo-raspisaniya-2027",
      "programma-dlya-sostavleniya-grafika-raboty-2027",
      "programma-dlya-rascheta-sverhurochnyh-2027"
    ]
  },
  {
    "slug": "programma-dlya-ocenki-personala-2027",
    "heroIcon": "ph-fill ph-clipboard-text",
    "title": "Программа для оценки персонала: критерии, анкеты и история развития",
    "metaTitle": "Программа для оценки персонала и сотрудников",
    "metaDescription": "Программа для оценки персонала: критерии по должностям, анкеты, оценка 180 и 360, план развития. Сервисы или своя программа от 300 000 ₽.",
    "excerpt": "Как оценивать по понятным признакам, а не по настроению, и что делать с результатом после анкеты.",
    "tags": [
      "оценка персонала",
      "оценка 360",
      "компетенции",
      "аттестация",
      "HR"
    ],
    "relatedSlugs": [
      "kpi-chto-eto-kak-stavit-2026",
      "programma-dlya-rascheta-premiy-2027",
      "programma-ucheta-obucheniya-i-attestacij-sotrudnikov-sroki-i-protokoly-2026",
      "programma-dlya-rascheta-chislennosti-personala-2027"
    ]
  },
  {
    "slug": "programma-dlya-organizacii-meropriyatiy-2027",
    "heroIcon": "ph-fill ph-calendar-check",
    "title": "Программа для организации мероприятий: задачи, подрядчики, участники и смета",
    "metaTitle": "Программа для организации мероприятий",
    "metaDescription": "Программа для организации мероприятий: регистрация, тайминг, подрядчики, смета и задачи команды. Готовые сервисы или своя программа от 300 000 ₽.",
    "excerpt": "Как держать участников, подрядчиков и деньги в одном месте, а не в пяти таблицах и трех чатах.",
    "tags": [
      "мероприятия",
      "event",
      "тайминг",
      "регистрация участников",
      "смета"
    ],
    "relatedSlugs": [
      "prilozhenie-dlya-meropriyatiya-programma-bilety-uvedomleniya-2027",
      "programma-dlya-kalendarnogo-planirovaniya-2027",
      "programma-dlya-sostavleniya-byudzheta-2027",
      "programma-dlya-ucheta-zayavok-excel-oblako-ili-svoya-2027"
    ]
  },
  {
    "slug": "programma-dlya-proverki-smet-2027",
    "heroIcon": "ph-fill ph-magnifying-glass",
    "title": "Программа для проверки смет: объемы, расценки и частые ошибки",
    "metaTitle": "Программа для проверки смет подрядчика",
    "metaDescription": "Программа для проверки смет: арифметика, дубли, объемы, расценки и сравнение редакций. Сметные комплексы или своя программа от 300 000 ₽.",
    "excerpt": "Что проверяется автоматически, где нужен сметчик и как не пропустить задвоенную работу в двухсот строках.",
    "tags": [
      "проверка смет",
      "смета",
      "подрядчик",
      "заказчик",
      "стройка"
    ],
    "relatedSlugs": [
      "programma-dlya-sostavleniya-smet-2027",
      "grand-smeta-i-1c-smeta-v-uchet-2026",
      "programma-dlya-zapolneniya-ks-2-i-ks-3-2027",
      "programma-dlya-rascheta-materialov-2027"
    ]
  },
  {
    "slug": "programma-dlya-analiza-prodazh-2027",
    "heroIcon": "ph-fill ph-chart-bar",
    "title": "Программа для анализа продаж: товары, клиенты, менеджеры и сезон",
    "metaTitle": "Программа для анализа продаж компании",
    "metaDescription": "Программа для анализа продаж: выручка и маржа по товарам, клиентам, менеджерам, сезонность и отклонения. BI или своя программа от 300 000 ₽.",
    "excerpt": "Какие разрезы отвечают на рабочие вопросы и почему отчет по выручке без маржи вводит в заблуждение.",
    "tags": [
      "анализ продаж",
      "выручка",
      "маржа",
      "ABC-анализ",
      "дашборд"
    ],
    "relatedSlugs": [
      "abc-analiz-2026",
      "programma-dlya-analiza-otkazov-klientov-v-crm-2027",
      "razrabotka-dashborda-chto-zakazyvat-i-skolko-stoit-2027",
      "programma-dlya-finansovogo-analiza-2027"
    ]
  },
  {
    "slug": "programma-dlya-ocenki-professionalnyh-riskov-2027",
    "heroIcon": "ph-fill ph-shield-check",
    "title": "Программа для оценки профессиональных рисков: опасности, карты и меры",
    "metaTitle": "Программа для оценки профессиональных рисков",
    "metaDescription": "Программа для оценки профессиональных рисков: опасности по рабочим местам, уровни, меры и сроки. Сервисы или своя программа от 300 000 ₽.",
    "excerpt": "Как вести реестр опасностей и карты рисков, чтобы меры выполнялись, а не лежали в папке до проверки.",
    "tags": [
      "профессиональные риски",
      "охрана труда",
      "СУОТ",
      "карты рисков",
      "меры защиты"
    ],
    "relatedSlugs": [
      "programma-ucheta-instruktazhey-po-ohrane-truda-2027",
      "programma-ucheta-naryadov-dopuskov-zhurnal-sroki-i-otvetstvennye-2026",
      "programma-ucheta-obucheniya-i-attestacij-sotrudnikov-sroki-i-protokoly-2026",
      "programma-dlya-upravleniya-riskami-2027"
    ]
  },
  {
    "slug": "programma-dlya-upravleniya-riskami-2027",
    "heroIcon": "ph-fill ph-warning",
    "title": "Программа для управления рисками: реестр, владельцы и план действий",
    "metaTitle": "Программа для управления рисками в компании",
    "metaDescription": "Программа для управления рисками: реестр, оценка, владельцы, меры и ранние сигналы. Таблица, готовая система или своя программа от 300 000 ₽.",
    "excerpt": "Как вести реестр рисков, который читают, и превратить список страхов в список действий.",
    "tags": [
      "управление рисками",
      "реестр рисков",
      "меры",
      "проекты",
      "контроль"
    ],
    "relatedSlugs": [
      "programma-dlya-ocenki-professionalnyh-riskov-2027",
      "programma-dlya-kalendarnogo-planirovaniya-2027",
      "programma-dlya-sostavleniya-byudzheta-2027",
      "programma-ucheta-pretenzij-sroki-otvetov-i-otvetstvennye-2026"
    ]
  },
  {
    "slug": "programma-dlya-rascheta-ventilyacii-2027",
    "heroIcon": "ph-fill ph-wind",
    "title": "Программа для расчета вентиляции: воздухообмен, воздуховоды и предложение клиенту",
    "metaTitle": "Программа для расчета вентиляции помещений",
    "metaDescription": "Программа для расчета вентиляции: расход воздуха, сечения воздуховодов, оборудование и смета. Калькуляторы, проектные программы или своя от 300 000 ₽.",
    "excerpt": "Чем проектный расчет отличается от предварительного и что автоматизировать монтажной компании.",
    "tags": [
      "расчет вентиляции",
      "воздухообмен",
      "воздуховоды",
      "монтаж",
      "коммерческое предложение"
    ],
    "relatedSlugs": [
      "programma-dlya-rascheta-materialov-2027",
      "programma-dlya-sostavleniya-smet-2027",
      "crm-dlya-kondicionernogo-biznesa-zayavki-brigady-garantiya-sezon-2026",
      "programma-dlya-kalendarnogo-planirovaniya-2027"
    ]
  },
  {
    "slug": "programma-dlya-ucheta-tenderov-2027",
    "heroIcon": "ph-fill ph-gavel",
    "title": "Программа для учета тендеров: сроки подачи, документы, обеспечение и результат",
    "metaTitle": "Программа для учета тендеров поставщика",
    "metaDescription": "Программа для учета тендеров: отбор, сроки, документы, обеспечение, контракты и анализ побед. Таблица, CRM или своя программа от 300 000 ₽.",
    "excerpt": "Как не пропустить срок подачи и понимать, в каких закупках участие окупается.",
    "tags": [
      "тендеры",
      "госзакупки",
      "44-ФЗ",
      "223-ФЗ",
      "поставщик"
    ],
    "relatedSlugs": [
      "monitoring-goszakupok-44fz-2026",
      "goszakupki-44-fz-223-fz-kak-nachat-2026",
      "programma-dlya-rascheta-nmck-2027",
      "ii-pomoshchnik-goszakupki-2026"
    ]
  }
].map(E);
