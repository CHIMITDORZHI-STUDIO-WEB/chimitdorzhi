module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-magnifying-glass',
    title: 'Поиск людей по газетному архиву за 90 лет: фамилии из семейного древа',
    metaTitle: 'Кейс: поиск родственников в архиве газеты за 90 лет',
    metaDescription: 'Тексты 19 871 номера газеты за 1923 до 2014 год на моём сервере и поиск по фамилиям из древа. Поиска на сайте нет, права на тексты закреплены устно.',
    excerpt: 'Для проекта о родословных я собрал на сервере тексты республиканской газеты за 1923 до 2014 год: 19 871 номер, 93 545 полос. По фамилиям из семейного древа ищу упоминания родственников и отвечаю номером, полосой и ссылкой на PDF. Поиска для посетителей пока нет.',
    tags: ['кейс', 'архив', 'поиск', 'распознавание', 'родословная'],
    cta: { path: '/predlozheniya/ai-ocr-dokumentov/', label: 'Обсудить оцифровку и поиск по архиву' },
    relatedSlugs: ['ocifrovka-arhiva-gazety-raspoznavanie-poisk-po-godam-publikaciya-2026', 'raspoznavanie-staromongolskogo-teksta-keys-2026', 'dataset-buryatskogo-yazyka-predlozhenie-keys-2026', 'meilisearch-poisk-dlya-sayta-2026'],
  },
  flagship: {
    name: 'Поиск людей по газетному архиву за 90 лет',
    slug: 'poisk-lyudey-po-gazetnomu-arhivu-fio-iz-dreva-keys-2026',
    type: 'ai', done: true, delivered: false,
    task: 'Тем, кто ищет предков, газета часто остаётся единственным письменным следом, но её архив лежит на сайте редакции набором PDF по номерам. Нужно было собрать тексты в одном месте и находить в них родственников из семейного древа.',
    solution: 'Все номера скачаны на мой сервер и разложены по годам, один номер одним файлом со ссылкой на страницу и PDF. Текст взят из PDF редакции или получен распознаванием. По списку фамилий и имён из древа скрипт находит номер, полосу и выдержку.',
    result: 'В хранилище 19 871 номер за 88 лет и 93 545 полос, у 98 из ста полос текст есть. Поиск выполняю я по запросам, для посетителей сайта его нет. Права на тексты закреплены устной договорённостью, письма нет, поэтому тексты целиком не публикуются.',
    stack: ['Python', 'Markdown', 'распознавание текста', 'облачные видеокарты'],
    en: {
      task: 'For people tracing their ancestors a newspaper is often the only written trace, but its archive sits on the publisher site as a set of PDFs by issue. The texts had to be collected in one place so that relatives from a family tree could be found in them.',
      solution: 'All issues are downloaded to my server and sorted by year, one issue per file with a link to its page and PDF. The text comes from the publisher PDF or from recognition. A script takes a list of surnames and names from the tree and returns the issue, the page and an excerpt.',
      result: 'The store holds 19,871 issues over 88 years and 93,545 pages, and 98 pages in a hundred have text. I run the search on request, there is no search for site visitors. Rights to the texts rest on a verbal agreement with no letter yet, so the full texts are not published.',
    },
    es: {
      task: 'Para quien busca a sus antepasados un periódico suele ser la única huella escrita, pero su archivo está en el sitio de la redacción como un conjunto de PDF por número. Había que reunir los textos en un solo lugar para encontrar en ellos a parientes del árbol genealógico.',
      solution: 'Todos los números están descargados en mi servidor y ordenados por año, un número por archivo con enlace a su página y al PDF. El texto sale del PDF de la redacción o del reconocimiento. Un script toma una lista de apellidos y nombres del árbol y devuelve el número, la página y un extracto.',
      result: 'El almacén contiene 19 871 números de 88 años y 93 545 páginas, y 98 de cada cien páginas tienen texto. Hago la búsqueda por encargo, para los visitantes del sitio no existe. Los derechos sobre los textos se apoyan en un acuerdo verbal sin carta, por eso los textos completos no se publican.',
    },
  },
};
