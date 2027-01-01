// 01.01.2027: «программа для учета …», десять тем по Вордстату, которых на сайте не было.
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
    "slug": "programma-dlya-ucheta-dohodov-i-rashodov-2027",
    "heroIcon": "ph-fill ph-chart-line-up",
    "title": "Программа для учета доходов и расходов: что выбрать малому бизнесу",
    "metaTitle": "Программа для учета доходов и расходов бизнеса",
    "metaDescription": "Программа для учета доходов и расходов: статьи, касса и банк, долги, отчет о прибыли. Таблица, 1С, сервис или своя программа от 300 000 ₽.",
    "excerpt": "Чем учет для налоговой отличается от учета для себя, какие поля нужны в операции и когда таблицы уже мало.",
    "tags": [
      "доходы и расходы",
      "учет денег",
      "малый бизнес",
      "КУДиР",
      "отчет о прибыли"
    ],
    "relatedSlugs": [
      "uchet-dlya-ip-bez-buhgaltera-dohody-cheki-nalogi-2027",
      "programma-dlya-ucheta-denezhnyh-sredstv-2027",
      "programma-dlya-ucheta-platezhey-2027",
      "programma-dlya-ucheta-raschetov-s-kontragentami-2027"
    ]
  },
  {
    "slug": "programma-dlya-ucheta-raschetov-s-kontragentami-2027",
    "heroIcon": "ph-fill ph-handshake",
    "title": "Программа для учета расчетов с контрагентами: долги, сроки и акты сверки",
    "metaTitle": "Программа для учета расчетов с контрагентами",
    "metaDescription": "Программа для учета расчетов с контрагентами: долги по срокам, авансы, напоминания, акты сверки. Что дает 1С и когда нужна своя от 300 000 ₽.",
    "excerpt": "Как видеть, кто и с какой даты должен, чем подтверждается долг и что делать, пока срок давности не истек.",
    "tags": [
      "расчеты с контрагентами",
      "дебиторская задолженность",
      "акт сверки",
      "долги",
      "1С"
    ],
    "relatedSlugs": [
      "programma-dlya-ucheta-dogovorov-sroki-oplaty-prodleniya-2027",
      "programma-dlya-ucheta-platezhey-2027",
      "programma-dlya-ucheta-dohodov-i-rashodov-2027",
      "proverit-dolgi-fssp-kontragenta-2026"
    ]
  },
  {
    "slug": "programma-dlya-ucheta-nds-2027",
    "heroIcon": "ph-fill ph-percent",
    "title": "Программа для учета НДС в 2027 году: что считать и где ошибаются",
    "metaTitle": "Программа для учета НДС в 2027 году",
    "metaDescription": "Программа для учета НДС в 2027: ставки, книги покупок и продаж, входящие счета-фактуры, сверка. Что берет на себя 1С и что дописывают под себя.",
    "excerpt": "Какие операции должна видеть программа, откуда берутся расхождения в декларации и что имеет смысл дописать вокруг готовой бухгалтерии.",
    "tags": [
      "учет НДС",
      "счета-фактуры",
      "книга продаж",
      "УСН",
      "1С"
    ],
    "relatedSlugs": [
      "nds-na-usn-porog-20-mln-marketpleysy-baza-2026",
      "programma-dlya-ucheta-dohodov-i-rashodov-2027",
      "programma-dlya-ucheta-raschetov-s-kontragentami-2027",
      "programma-dlya-ucheta-tovarov-i-materialov-tmc-2027"
    ]
  },
  {
    "slug": "programma-dlya-ucheta-zapasov-2027",
    "heroIcon": "ph-fill ph-stack",
    "title": "Программа для учета запасов: остатки, себестоимость и когда заказывать",
    "metaTitle": "Программа для учета запасов: остатки и заказ",
    "metaDescription": "Программа для учета запасов: остатки по местам, себестоимость по ФСБУ 5/2019, минимальный запас и точка заказа. Своя программа от 300 000 ₽.",
    "excerpt": "Как не замораживать деньги на складе и не оставаться без нужной позиции: какие данные вести и что считать.",
    "tags": [
      "учет запасов",
      "склад",
      "себестоимость",
      "ФСБУ 5",
      "точка заказа"
    ],
    "relatedSlugs": [
      "skladskoy-uchet-wms-tsd",
      "programma-dlya-ucheta-tovarov-i-materialov-tmc-2027",
      "programma-dlya-ucheta-zakupok-2027",
      "programma-dlya-inventarizacii-2027"
    ]
  },
  {
    "slug": "programma-dlya-ucheta-lekarstv-2027",
    "heroIcon": "ph-fill ph-first-aid-kit",
    "title": "Программа для учета лекарств: клиника, пансионат и домашняя аптечка",
    "metaTitle": "Программа для учета лекарств и сроков годности",
    "metaDescription": "Программа для учета лекарств: серии, сроки годности, выдача по назначениям, ПКУ и маркировка. Что брать готовое и что делать под себя.",
    "excerpt": "Чем отличается учет в аптеке, клинике, пансионате и дома, что обязательно по правилам и где помогает своя программа.",
    "tags": [
      "учет лекарств",
      "сроки годности",
      "клиника",
      "пансионат",
      "маркировка"
    ],
    "relatedSlugs": [
      "it-dlya-apteki-2026",
      "avtomatizaciya-kliniki-medcentra-2026",
      "programma-dlya-ucheta-zapasov-2027",
      "programma-dlya-ucheta-materialov-2027"
    ]
  },
  {
    "slug": "programma-dlya-ucheta-chekov-2027",
    "heroIcon": "ph-fill ph-receipt",
    "title": "Программа для учета чеков: расходы сотрудников, семьи и своего бизнеса",
    "metaTitle": "Программа для учета чеков и расходов по QR",
    "metaDescription": "Программа для учета чеков: что читается из QR-кода, как собирать чеки сотрудников на возмещение и личные расходы. Своя программа от 300 000 ₽.",
    "excerpt": "Что на самом деле можно получить из чека автоматически, как не терять термобумагу и как устроить отчет по подотчетным деньгам.",
    "tags": [
      "учет чеков",
      "QR-код чека",
      "авансовый отчет",
      "расходы сотрудников",
      "распознавание"
    ],
    "relatedSlugs": [
      "programma-dlya-ucheta-dohodov-i-rashodov-2027",
      "programma-dlya-ucheta-komandirovok-2027",
      "uchet-dlya-ip-bez-buhgaltera-dohody-cheki-nalogi-2027",
      "programma-dlya-ucheta-denezhnyh-sredstv-2027"
    ]
  },
  {
    "slug": "programma-dlya-ucheta-amortizacii-2027",
    "heroIcon": "ph-fill ph-chart-line-down",
    "title": "Программа для учета амортизации: бухгалтерский и налоговый расчет",
    "metaTitle": "Программа для учета амортизации основных средств",
    "metaDescription": "Программа для учета амортизации: способы по ФСБУ 6/2020, налоговый порог 100 000 ₽, ведомость и карточки объектов. Что дает 1С.",
    "excerpt": "Что должна считать программа, почему бухгалтерская и налоговая суммы различаются и что удобно дописать вокруг учета.",
    "tags": [
      "амортизация",
      "основные средства",
      "ФСБУ 6",
      "налоговый учет",
      "1С"
    ],
    "relatedSlugs": [
      "programma-dlya-ucheta-osnovnyh-sredstv-2027",
      "programma-dlya-ucheta-oborudovaniya-2027",
      "programma-dlya-ucheta-tovarov-i-materialov-tmc-2027",
      "programma-dlya-inventarizacii-2027"
    ]
  },
  {
    "slug": "programma-dlya-ucheta-tovarov-i-materialov-tmc-2027",
    "heroIcon": "ph-fill ph-package",
    "title": "Программа для учета ТМЦ: склад, материально ответственные и списание",
    "metaTitle": "Программа для учета товаров и материалов (ТМЦ)",
    "metaDescription": "Программа для учета ТМЦ: приход, выдача под ответственность, перемещения между объектами, инвентаризация по ФСБУ 28/2023 и списание.",
    "excerpt": "Как видеть, что у кого на руках и на каком объекте, чем подтверждать выдачу и как перестать искать пропавшее по звонкам.",
    "tags": [
      "учет ТМЦ",
      "товары и материалы",
      "материальная ответственность",
      "инвентаризация",
      "QR-коды"
    ],
    "relatedSlugs": [
      "programma-dlya-ucheta-materialov-2027",
      "programma-dlya-ucheta-zapasov-2027",
      "programma-dlya-inventarizacii-2027",
      "skladskoy-uchet-wms-tsd"
    ]
  },
  {
    "slug": "programma-dlya-ucheta-proverok-2027",
    "heroIcon": "ph-fill ph-clipboard-text",
    "title": "Программа для учета проверок: нарушения, сроки и отметки об устранении",
    "metaTitle": "Программа для учета проверок и нарушений",
    "metaDescription": "Программа для учета проверок: чек-листы с телефона, нарушения с фото, ответственные и сроки устранения, предписания надзора. От 60 000 ₽.",
    "excerpt": "Как собрать внутренние обходы и визиты надзора в одном реестре, чтобы замечания не терялись между отделами.",
    "tags": [
      "учет проверок",
      "чек-лист",
      "предписания",
      "внутренний контроль",
      "охрана труда"
    ],
    "relatedSlugs": [
      "programma-toir-remont-i-obsluzhivanie-oborudovaniya-2027",
      "programma-dlya-ucheta-zayavok-excel-oblako-ili-svoya-2027",
      "programma-dlya-ucheta-remontov-2027",
      "programma-dlya-ucheta-dogovorov-sroki-oplaty-prodleniya-2027"
    ]
  },
  {
    "slug": "programma-dlya-ucheta-gotovoy-produkcii-2027",
    "heroIcon": "ph-fill ph-factory",
    "title": "Программа для учета готовой продукции: выпуск, партии и отгрузка",
    "metaTitle": "Программа для учета готовой продукции на складе",
    "metaDescription": "Программа для учета готовой продукции: выпуск по сменам, партии и сроки, остатки, себестоимость по ФСБУ 5/2019 и отгрузка под заказ.",
    "excerpt": "Как связать цех, склад и отдел продаж, чтобы менеджер обещал только то, что есть, а партию можно было отследить до смены.",
    "tags": [
      "готовая продукция",
      "выпуск по сменам",
      "партии",
      "склад",
      "производство"
    ],
    "relatedSlugs": [
      "programma-dlya-ucheta-proizvodstva-2027",
      "programma-dlya-ucheta-zapasov-2027",
      "programma-dlya-ucheta-tovarov-i-materialov-tmc-2027",
      "programma-dlya-ucheta-zakazov-kak-vybrat-2027"
    ]
  }
].map(E);
