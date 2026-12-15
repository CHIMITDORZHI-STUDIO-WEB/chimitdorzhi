module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-map-pin-line',
    title: 'Сборщик компаний из карт 2ГИС, Яндекс и Google (Гугл) с панелью',
    metaTitle: 'Кейс: сборщик компаний из 2ГИС, Яндекс и Google Карт',
    metaDescription: 'Свой сборщик компаний из 2ГИС, Яндекс и Google Карт: обход сайтов, склейка дублей, панель с правами. Кампании писем готовятся, писем ещё не было.',
    excerpt: 'Я сделал сборщик компаний из трёх карт с обходом сайтов, склейкой дублей и панелью на сервере. Раздел кампаний писем готов, кампании готовятся, отправка подключается. Отдельно коротко про закон о рекламе.',
    tags: ['кейс', 'сбор базы компаний', '2ГИС', 'Google Карты', 'парсер'],
    cta: { path: '/predlozheniya/razovye-zadachi-skripty-parsery/', label: 'Заказать сбор базы компаний' },
    relatedSlugs: ['sbor-bazy-kompaniy-iz-otkrytyh-istochnikov-2026', 'parser-dannyh-na-zakaz-2026', 'proverka-pochtovoy-bazy-pered-rassylkoy-2026', 'parser-perestal-rabotat-prichiny-i-podderzhka-2026'],
  },
  flagship: {
    name: 'Сборщик компаний из карт с панелью',
    slug: 'sborshchik-kompaniy-iz-kart-panel-keys-2026',
    type: 'platform', done: true, delivered: false,
    task: 'Для поиска заказчиков нужен был список компаний по запросу и городу сразу из нескольких карт, без дублей, с контактами и общей историей, кто кому уже писал.',
    solution: 'Сделал сборщик из 2ГИС, Яндекс Карт и Google Карт с обходом сайтов, проверкой почты без отправки письма, склейкой дублей и выгрузкой в Excel. Панель на сервере: вход по паролю, права сотрудников, фильтры, шаблоны и очередь обращений по кампаниям.',
    result: 'Сбор и панель работают на сервере. Кампании писем готовятся, отправка подключается: на 15 декабря 2026 года ни одного письма система не отправила. Реклама по почте требует согласия получателя по статье 18 закона 38-ФЗ.',
    stack: ['Python', 'Playwright', 'SQLite', '2ГИС', 'Google Карты', 'Яндекс Карты'],
    en: {
      task: 'To find customers I needed a list of companies by query and city from several map services at once, without duplicates, with contacts and a shared history of who had already been written to.',
      solution: 'I built a collector for 2GIS, Yandex Maps and Google Maps that visits company websites, checks email addresses without sending a message, merges duplicates and exports to Excel. A panel on the server has password login, staff permissions, filters, templates and an outreach queue for campaigns.',
      result: 'Collection and the panel work on the server. Email campaigns are being prepared and sending is being connected: as of 15 December 2026 the system has not sent a single email. Under Article 18 of the Russian advertising law, advertising by email requires the consent of the recipient.',
    },
    es: {
      task: 'Para buscar clientes necesitaba una lista de empresas por consulta y ciudad desde varios mapas a la vez, sin duplicados, con contactos y un historial común de a quién ya se había escrito.',
      solution: 'Hice un recolector de 2GIS, Yandex Maps y Google Maps que recorre los sitios web de las empresas, comprueba el correo sin enviar mensajes, une duplicados y exporta a Excel. El panel en el servidor tiene acceso con contraseña, permisos para empleados, filtros, plantillas y una cola de contactos por campañas.',
      result: 'La recolección y el panel funcionan en el servidor. Las campañas de correo se están preparando y el envío se está conectando: a 15 de diciembre de 2026 el sistema no ha enviado ningún correo. Según el artículo 18 de la ley rusa de publicidad, la publicidad por correo exige el consentimiento del destinatario.',
    },
  },
};
