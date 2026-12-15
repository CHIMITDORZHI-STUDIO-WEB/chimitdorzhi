module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-map-trifold',
    title: 'Атлас упал из-за одной точки: откат и проверка данных перед выкладкой',
    metaTitle: 'Кейс: проверка данных карты перед выкладкой на сайт',
    metaDescription: 'Интерактивный атлас перестал открываться из-за точки без координат. Как я вернул данные из копий и добавил проверку, которую запускаю перед выкладкой.',
    excerpt: 'Одна точка без координат в линии переселения уронила всю страницу атласа. Я откатил данные и написал проверку, которая перед выкладкой находит такие записи. Запускаю её пока вручную.',
    tags: ['кейс', 'интерактивная карта', 'проверка данных', 'откат', 'надёжность'],
    cta: { path: '/predlozheniya/audit-i-uskorenie-sayta/', label: 'Обсудить проверку сайта' },
    relatedSlugs: ['leaflet-interaktivnye-karty-2026', 'migraciya-dannyh-slozhnee-chem-kazhetsya-2026', 'karta-klientov-i-tochek-iz-tablicy-2026', 'kak-obnovlyat-rabotayushchiy-bot-i-ne-lomat-ego-klientam-stend-kopiya-otkat-2026'],
  },
  flagship: {
    name: 'Проверка данных атласа перед выкладкой',
    slug: 'proverka-dannyh-karty-pered-vykladkoy-keys-2026',
    type: 'site', done: true, delivered: true,
    task: 'Интерактивный атлас в справочном проекте о родословных перестал открываться после выкладки новых данных: у одной промежуточной точки переселения не было координат. Нужно было вернуть страницу и не допустить повтора.',
    solution: 'Вернул прежние данные из копий на сервере. Написал скрипт, который перед выкладкой проверяет координаты точек переселений, маршрутов и слоёв мест и останавливается со списком проблемных записей. После выкладки смотрю консоль браузера.',
    result: 'Атлас работает, файлы на сайте проходят проверку, на копии с пустой точкой она срабатывает. Запускается вручную, в выкладку не встроена и покрывает не все файлы.',
    stack: ['React', 'MapLibre GL', 'Node.js', 'JSON'],
    en: {
      task: 'An interactive atlas in a genealogy reference project stopped opening after new data was published: one intermediate point of a migration line had no coordinates. The page had to be restored and a repeat prevented.',
      solution: 'I restored the previous data from copies on the server. I wrote a script that checks the coordinates of migration points, routes and place layers before publishing and stops with a list of broken records. After publishing I look at the browser console.',
      result: 'The atlas works, the files on the site pass the check, and on a copy with an empty point the check fires. It is run by hand, is not built into the publishing step and does not cover every file.',
    },
    es: {
      task: 'Un atlas interactivo de un proyecto de consulta sobre genealogías dejó de abrirse tras publicar datos nuevos: un punto intermedio de una ruta de migración no tenía coordenadas. Había que recuperar la página y evitar que se repitiera.',
      solution: 'Recuperé los datos anteriores desde las copias del servidor. Escribí un script que antes de publicar revisa las coordenadas de los puntos de migraciones, rutas y capas de lugares y se detiene con la lista de registros defectuosos. Después de publicar reviso la consola del navegador.',
      result: 'El atlas funciona, los archivos del sitio pasan la revisión y en una copia con un punto vacío la revisión salta. Se ejecuta a mano, no está integrada en la publicación y no cubre todos los archivos.',
    },
  },
};
