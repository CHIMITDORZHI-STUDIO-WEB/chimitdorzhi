module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-map-trifold',
    title: 'Запись на выезды для клуба походов: демо-образец',
    metaTitle: 'Кейс: запись на выезды для клуба походов, демо',
    metaDescription: 'Демо-образец записи на выезды: прокат по размерам, лист ожидания, оплата и посадка у организатора. Данные вымышлены, приём денег и бот не подключены.',
    excerpt: 'Я сделал демо-образец для клуба походов: участник записывает себя и друзей с прокатом по размерам, организатор видит список, оплату, посадку и готовую заявку в прокат. Приём денег и бот не подключены.',
    tags: ['кейс', 'турклуб', 'запись на выезды', 'прокат снаряжения', 'демо'],
    cta: { path: '/predlozheniya/ekskursii-gidy/', label: 'Запись на ваши выезды и туры' },
    relatedSlugs: ['instrumenty-dlya-partnerov-turkluba-keys-2026', 'bronirovanie-ekskursiy-turov-2026', 'rybalka-ohota-bazy-prokat-snaryazheniya-2026', 'prostaya-onlayn-zapis-spa-vrach-stolik-keys-2026'],
  },
  flagship: {
    name: 'Запись на выезды для клуба походов: демо',
    slug: 'zapis-na-vyezdy-turkluba-demo-keys-2026',
    type: 'site', done: true, delivered: false,
    task: 'Клуб походов и горнолыжных поездок собирает группы в переписке: места, размеры проката и оплата меняются до утра выезда. Нужно было показать, как это держать в одном месте.',
    solution: 'Собрал демо-образец с двумя ролями. Участник выбирает выезд, число людей и прокат с размерами на каждого, видит сумму и получает билет. Организатор отмечает оплату и посадку, открывает новые поездки, получает заявку в прокат, список водителю и выгрузку в файл.',
    result: 'Образец опубликован, автоматическая проверка опубликованной версии прошла 115 пунктов из 115. Маршруты, люди, цены и даты вымышлены, приём оплаты, сервер и бот не подключены, на настоящих выездах образец не используется.',
    stack: ['JavaScript', 'веб-страница под телефон', 'Playwright'],
    en: {
      task: 'A hiking and ski trip club gathers groups in chats: seats, rental sizes and payments change until the morning of departure. The goal was to show how to keep it in one place.',
      solution: 'I built a demo sample with two roles. A member picks a trip, the number of people and rental gear with sizes for each, sees the total and gets a ticket. The organiser marks payment and boarding, opens new trips, and gets a rental order, a driver list and a file export.',
      result: 'The sample is published, and an automated check of the published version passed 115 of 115 points. Routes, people, prices and dates are made up, payment, server and bot are not connected, and it is not used on real trips.',
    },
    es: {
      task: 'Un club de senderismo y viajes de esquí forma los grupos por chat: las plazas, las tallas de alquiler y los pagos cambian hasta la mañana de la salida. Había que mostrar cómo tenerlo todo en un solo lugar.',
      solution: 'Hice una muestra de demostración con dos roles. El participante elige la salida, el número de personas y el alquiler con tallas para cada uno, ve el total y recibe un billete. El organizador marca pagos y embarque, abre salidas nuevas y obtiene el pedido de alquiler, la lista para el conductor y la exportación a archivo.',
      result: 'La muestra está publicada y una comprobación automática de la versión publicada pasó 115 de 115 puntos. Rutas, personas, precios y fechas son inventados, el pago, el servidor y el bot no están conectados y no se usa en salidas reales.',
    },
  },
};
