module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-truck',
    title: 'Страница «Проверка» для диспетчера: ошибки в водителях и рейсах',
    metaTitle: 'Кейс: проверка карточек водителей и рейсов для логистики',
    metaDescription: 'Страница в портале сверяет карточки водителей, машины и рейсы, показывает ошибки с кнопкой исправления и раз в десять минут предупреждает о срочных.',
    excerpt: 'Диспетчеру перевозок сделал в портале страницу «Проверка»: рейс на отключённой карточке, двойники водителей, разные машины, незаполненные отметки. Исправляет человек по кнопке, о новой срочной ошибке портал пишет сам.',
    tags: ['кейс', 'логистика', 'Битрикс24', 'проверка данных', 'диспетчер'],
    cta: { path: '/predlozheniya/crm-dlya-transportnoy-kompanii/', label: 'Обсудить CRM для транспортной компании' },
    relatedSlugs: ['logistika-svoya-sistema-vmesto-bitrix24-predlozhenie-keys-2026', 'gruzoperevozki-gazel-zayavki-voditeli-2026', 'skaner-oshibok-dlya-portala-bitriks24-storozh-telegram-keys-2026', 'chistka-bazy-klientov-dubli-telefony-2026'],
  },
  flagship: {
    name: 'Проверка карточек водителей и рейсов для диспетчера',
    slug: 'proverka-dlya-dispetchera-voditeli-i-reysy-keys-2026',
    type: 'crm', done: true, delivered: true,
    task: 'Водители отмечают рейсы с телефона, и ошибка в справочнике сразу бьёт по ним: рейс не виден, войти нельзя, в отчёте пустые поля. Диспетчеру нужно было узнавать об этом раньше звонка и исправлять без разработчика.',
    solution: 'Сделал в портале на Битрикс24 страницу, которая сверяет карточки водителей, машины и рейсы, делит замечания на срочные, спорные и незаполненные и предлагает действие с подтверждением. Расписание на сервере раз в десять минут проверяет данные и уведомляет о новой срочной ошибке. Там же формы: водитель пересел, новый водитель, новая машина.',
    result: 'Страница и расписание выложены на рабочий портал 19 декабря 2026. Карточки и рейсы меняются только по кнопке человека, значения «было и стало» остаются в истории. Статистики по пойманным ошибкам ещё нет.',
    stack: ['Битрикс24', 'PHP', 'MySQL', 'cron'],
    en: {
      task: 'Drivers mark their trips from a phone, and a mistake in the directory hits them at once: the trip is not visible, they cannot sign in, the report has empty fields. The dispatcher needed to learn about it before the phone call and fix it without a developer.',
      solution: 'I built a page inside the Bitrix24 portal that cross-checks driver cards, vehicles and trips, splits findings into urgent, questionable and missing data, and offers an action with confirmation. A server schedule checks the data every ten minutes and sends a notification about a new urgent error. The same page has forms for a driver changing vehicle, a new driver and a new vehicle.',
      result: 'The page and the schedule were published to the live portal on 19 December 2026. Cards and trips change only when a person presses a button, and the old and new values stay in the history. There are no statistics on caught errors yet.',
    },
    es: {
      task: 'Los conductores marcan sus viajes desde el teléfono, y un error en el directorio les afecta enseguida: no ven el viaje, no pueden entrar y el informe queda con campos vacíos. El despachador necesitaba enterarse antes de la llamada y corregirlo sin programador.',
      solution: 'Creé dentro del portal Bitrix24 una página que contrasta las fichas de conductores, los vehículos y los viajes, separa los avisos en urgentes, dudosos y sin rellenar y propone una acción con confirmación. Una tarea programada en el servidor revisa los datos cada diez minutos y avisa de un error urgente nuevo. Allí mismo hay formularios de cambio de vehículo, conductor nuevo y vehículo nuevo.',
      result: 'La página y la tarea programada se publicaron en el portal en uso el 19 de diciembre de 2026. Las fichas y los viajes cambian solo cuando una persona pulsa un botón, y los valores anterior y nuevo quedan en el historial. Todavía no hay estadísticas de errores detectados.',
    },
  },
};
