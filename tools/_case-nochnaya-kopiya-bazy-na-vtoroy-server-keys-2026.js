module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-shield-check',
    title: 'Ночная копия базы на второй сервер и порядок восстановления',
    metaTitle: 'Кейс: ночная копия базы на второй сервер',
    metaDescription: 'Ночная копия базы и файлов на второй сервер: проверка целостности, хранение 14 дней, сообщение о сбое и порядок восстановления. Что ещё не проверено.',
    excerpt: 'Каждую ночь база и загруженные файлы справочного проекта о родословных уезжают на второй сервер. Копии свежие и открываются, порядок восстановления записан. Полного пробного восстановления ещё не было.',
    tags: ['кейс', 'резервные копии', 'восстановление', 'база данных', 'надёжность'],
    cta: { path: '/predlozheniya/zashchita-ot-shifrovalshchikov/', label: 'Обсудить резервные копии' },
    relatedSlugs: ['gobackup-rezervnye-kopii-baz-dannyh-po-raspisaniyu-2026', 'otkazoustoychivost-monitoring-bekapy-2026', 'duplicati-rezervnoe-kopirovanie-2026', 'hosting-poteryal-server-kak-biznesu-ne-ostatsya-bez-sajta-i-bota-2026'],
  },
  flagship: {
    name: 'Ночная копия базы на второй сервер',
    slug: 'nochnaya-kopiya-bazy-na-vtoroy-server-keys-2026',
    type: 'platform', done: true, delivered: true,
    task: 'Копии базы справочного проекта о родословных лежали на том же сервере, что и сам сайт. Нужно было каждую ночь увозить базу и файлы на другую машину в России и узнавать о сбое.',
    solution: 'Настроил ночной скрипт: копия базы без остановки сайта, проверка целостности, отправка на второй сервер, зеркало загруженных файлов, хранение 14 дней, сообщение в мессенджер при ошибке. Записал порядок восстановления.',
    result: 'Копии делаются каждую ночь и открываются. Полное пробное восстановление с запуском сайта не проводилось, большой архив медиафайлов в копию пока не входит.',
    stack: ['SQLite', 'bash', 'cron', 'rsync'],
    en: {
      task: 'Database copies of a genealogy reference project were kept on the same server as the site itself. The database and files had to be taken to another machine in Russia every night, with a notice on failure.',
      solution: 'I set up a nightly script: a database copy without stopping the site, an integrity check, sending to the second server, a mirror of uploaded files, 14 days of retention and a messenger notice on error. The restore procedure is written down.',
      result: 'Copies are made every night and open correctly. A full trial restore with the site started from a copy has not been done, and the large media archive is not included yet.',
    },
    es: {
      task: 'Las copias de la base de un proyecto de consulta sobre genealogías se guardaban en el mismo servidor que el sitio. Había que llevar cada noche la base y los archivos a otra máquina en Rusia y enterarse de los fallos.',
      solution: 'Preparé un script nocturno: copia de la base sin parar el sitio, comprobación de integridad, envío al segundo servidor, espejo de los archivos subidos, 14 días de conservación y aviso al mensajero si hay error. El orden de recuperación está escrito.',
      result: 'Las copias se hacen cada noche y se abren. No se ha hecho una recuperación de prueba completa con el sitio arrancado desde la copia, y el gran archivo multimedia todavía no entra en la copia.',
    },
  },
};
