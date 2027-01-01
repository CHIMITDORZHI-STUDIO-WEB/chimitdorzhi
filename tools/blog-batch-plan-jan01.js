// 01.01.2027: вторая десятка по Вордстату (отказы, нормы, планирование, кадры, НМЦК, бюджет).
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
    "slug": "programma-dlya-analiza-otkazov-klientov-v-crm-2027",
    "heroIcon": "ph-fill ph-funnel",
    "title": "CRM для анализа отказов клиентов: как узнать, где теряются заявки",
    "metaTitle": "CRM для анализа отказов клиентов и причин потерь",
    "metaDescription": "CRM для анализа отказов клиентов: причины, этапы воронки, проигранные сделки, возврат клиента. Настройка вашей CRM или своя программа от 300 000 ₽.",
    "excerpt": "Почему графа «дорого» ничего не объясняет, какие причины записывать и как вернуть часть отказавшихся.",
    "tags": [
      "CRM",
      "отказы клиентов",
      "воронка продаж",
      "причины отказа",
      "отдел продаж"
    ],
    "relatedSlugs": [
      "voronka-prodazh-b2b-2026",
      "programma-dlya-ucheta-zayavok-excel-oblako-ili-svoya-2027",
      "programma-dlya-ucheta-raschetov-s-kontragentami-2027",
      "programma-dlya-sostavleniya-otchetov-2027"
    ]
  },
  {
    "slug": "programma-dlya-rascheta-norm-vremeni-2027",
    "heroIcon": "ph-fill ph-timer",
    "title": "Программа для расчета норм времени: замеры, нормы и сравнение с фактом",
    "metaTitle": "Программа для расчета норм времени на операции",
    "metaDescription": "Программа для расчета норм времени: замеры операций, состав нормы, пересмотр и сравнение с фактом. Таблица, готовое решение или своя от 300 000 ₽.",
    "excerpt": "Из чего складывается норма, как собирать замеры без секундомера за спиной и когда норму пора пересматривать.",
    "tags": [
      "нормы времени",
      "нормирование труда",
      "хронометраж",
      "производство",
      "сдельная оплата"
    ],
    "relatedSlugs": [
      "programma-dlya-planirovaniya-proizvodstva-2027",
      "programma-dlya-ucheta-proizvodstva-2027",
      "programma-dlya-ucheta-rabochego-vremeni-i-tabel-2027",
      "programma-dlya-rascheta-premiy-2027"
    ]
  },
  {
    "slug": "programma-dlya-planirovaniya-proizvodstva-2027",
    "heroIcon": "ph-fill ph-factory",
    "title": "Программа для планирования производства: очередь заказов, загрузка и сроки",
    "metaTitle": "Программа для планирования производства в цехе",
    "metaDescription": "Программа для планирования производства: очередь заказов, загрузка участков, материалы и сроки. Таблица, 1С или своя программа от 300 000 ₽.",
    "excerpt": "Чем план отличается от учета, какие данные нужны для реального срока и что делать, когда план ломается.",
    "tags": [
      "планирование производства",
      "загрузка цеха",
      "сроки заказов",
      "малое производство",
      "1С"
    ],
    "relatedSlugs": [
      "programma-dlya-ucheta-proizvodstva-2027",
      "programma-dlya-rascheta-norm-vremeni-2027",
      "programma-dlya-planirovaniya-zakupok-2027",
      "nastroyka-proizvodstva-v-1s-s-chego-nachat-2027"
    ]
  },
  {
    "slug": "programma-dlya-planirovaniya-zakupok-2027",
    "heroIcon": "ph-fill ph-shopping-cart",
    "title": "Программа для планирования закупок: что, когда и сколько заказывать",
    "metaTitle": "Программа для планирования закупок на предприятии",
    "metaDescription": "Программа для планирования закупок: расход, остаток, срок поставки, заявки и согласование. Что дает 1С и когда нужна своя программа от 300 000 ₽.",
    "excerpt": "Как посчитать точку заказа, собрать заявки отделов в один план и не покупать дважды.",
    "tags": [
      "планирование закупок",
      "снабжение",
      "точка заказа",
      "заявки на закупку",
      "запасы"
    ],
    "relatedSlugs": [
      "programma-dlya-ucheta-zakupok-2027",
      "programma-dlya-ucheta-zapasov-2027",
      "programma-dlya-planirovaniya-proizvodstva-2027",
      "programma-dlya-rascheta-nmck-2027"
    ]
  },
  {
    "slug": "programma-dlya-kalendarnogo-planirovaniya-2027",
    "heroIcon": "ph-fill ph-calendar",
    "title": "Программа для календарного планирования: этапы, зависимости и сроки проекта",
    "metaTitle": "Программа для календарного планирования проектов",
    "metaDescription": "Программа для календарного планирования: этапы, зависимости, диаграмма Ганта, факт и сдвиги. Готовые варианты и своя программа от 300 000 ₽.",
    "excerpt": "Как составить календарный план, который не устаревает через неделю, и что должна показывать программа.",
    "tags": [
      "календарное планирование",
      "диаграмма Ганта",
      "сроки проекта",
      "этапы работ",
      "подряд"
    ],
    "relatedSlugs": [
      "diagramma-ganta-planirovanie-proekta-2026",
      "programma-stroitelnogo-kontrolya-zamechaniya-2027",
      "programma-dlya-planirovaniya-proizvodstva-2027",
      "programma-dlya-sostavleniya-otchetov-2027"
    ]
  },
  {
    "slug": "programma-dlya-vedeniya-voinskogo-ucheta-2027",
    "heroIcon": "ph-fill ph-identification-card",
    "title": "Программа для ведения воинского учета в организации: карточки, сроки и сверки",
    "metaTitle": "Программа для ведения воинского учета в фирме",
    "metaDescription": "Программа для ведения воинского учета: карточки, пятидневные сроки, сверки, напоминания кадровику. 1С или своя программа от 300 000 ₽.",
    "excerpt": "Какие события нельзя пропустить, что хранить по сотруднику и где проходят границы автоматизации.",
    "tags": [
      "воинский учет",
      "кадры",
      "сроки",
      "1С",
      "персональные данные"
    ],
    "relatedSlugs": [
      "voinskiy-uchet-v-kompanii-2026",
      "programma-ucheta-prikazov-2027",
      "programma-dlya-sostavleniya-shtatnogo-raspisaniya-2027",
      "programma-dlya-ucheta-otpuskov-2027"
    ]
  },
  {
    "slug": "programma-dlya-rascheta-sverhurochnyh-2027",
    "heroIcon": "ph-fill ph-clock-countdown",
    "title": "Программа для расчета сверхурочных: часы, ставки и контроль годового предела",
    "metaTitle": "Программа для расчета сверхурочных часов",
    "metaDescription": "Программа для расчета сверхурочных: учет часов, повышенная оплата, согласие, годовой предел. Настройка 1С или своя программа от 300 000 ₽.",
    "excerpt": "Откуда брать часы, как считается доплата по общему правилу и что предупредить до того, как лимит превышен.",
    "tags": [
      "сверхурочные",
      "табель",
      "оплата труда",
      "суммированный учет",
      "1С:ЗУП"
    ],
    "relatedSlugs": [
      "programma-dlya-ucheta-rabochego-vremeni-i-tabel-2027",
      "programma-dlya-sostavleniya-grafika-raboty-2027",
      "programma-dlya-rascheta-premiy-2027",
      "programma-dlya-turniketov-prohody-tabel-1s-2027"
    ]
  },
  {
    "slug": "programma-dlya-rascheta-nmck-2027",
    "heroIcon": "ph-fill ph-calculator",
    "title": "Программа для расчета НМЦК: источники цен, вариация и обоснование",
    "metaTitle": "Программа для расчета НМЦК и обоснования цены",
    "metaDescription": "Программа для расчета НМЦК: запросы цен, коэффициент вариации, обоснование и история. Готовые сервисы и своя программа от 300 000 ₽.",
    "excerpt": "Что считает программа, откуда брать ценовую информацию и почему цифра без источника не защищает на проверке.",
    "tags": [
      "НМЦК",
      "44-ФЗ",
      "обоснование цены",
      "госзакупки",
      "коэффициент вариации"
    ],
    "relatedSlugs": [
      "goszakupki-44-fz-223-fz-kak-nachat-2026",
      "programma-dlya-planirovaniya-zakupok-2027",
      "programma-dlya-sostavleniya-byudzheta-2027",
      "programma-dlya-sostavleniya-dogovorov-2027"
    ]
  },
  {
    "slug": "programma-dlya-sostavleniya-byudzheta-2027",
    "heroIcon": "ph-fill ph-wallet",
    "title": "Программа для составления бюджета компании: статьи, план и факт",
    "metaTitle": "Программа для составления бюджета компании",
    "metaDescription": "Программа для составления бюджета: статьи, план по месяцам, лимиты, сравнение с фактом. Таблица, 1С или своя программа от 300 000 ₽.",
    "excerpt": "Как составить бюджет, которым пользуются весь год, а не один раз на совещании в декабре.",
    "tags": [
      "бюджет компании",
      "план-факт",
      "бюджетирование",
      "лимиты расходов",
      "малый бизнес"
    ],
    "relatedSlugs": [
      "programma-dlya-ucheta-dohodov-i-rashodov-2027",
      "programma-dlya-planirovaniya-zakupok-2027",
      "programma-dlya-sostavleniya-otchetov-2027",
      "programma-dlya-sostavleniya-shtatnogo-raspisaniya-2027"
    ]
  },
  {
    "slug": "programma-dlya-sostavleniya-shtatnogo-raspisaniya-2027",
    "heroIcon": "ph-fill ph-users",
    "title": "Программа для составления штатного расписания: должности, ставки и вакансии",
    "metaTitle": "Программа для составления штатного расписания",
    "metaDescription": "Программа для составления штатного расписания: подразделения, ставки, оклады, вакансии, история изменений. 1С или своя программа от 300 000 ₽.",
    "excerpt": "Что должно быть в расписании, как вести изменения приказами и как видеть занятые и свободные ставки.",
    "tags": [
      "штатное расписание",
      "кадры",
      "ставки",
      "вакансии",
      "1С:ЗУП"
    ],
    "relatedSlugs": [
      "programma-ucheta-prikazov-2027",
      "programma-dlya-sostavleniya-grafika-raboty-2027",
      "programma-dlya-vedeniya-voinskogo-ucheta-2027",
      "programma-dlya-sostavleniya-byudzheta-2027"
    ]
  }
].map(E);
