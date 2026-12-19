module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-calendar-star',
    title: 'Запись артистов на открытый микрофон: демо-образец',
    metaTitle: 'Кейс: запись артистов на открытый микрофон, демо',
    metaDescription: 'Демо-образец записи на открытый микрофон: артист видит цену, организатор получает программу с временем выхода. Оплата и бот в образце не подключены.',
    excerpt: 'Я сделал демо-образец: артист выбирает номера и услуги и сразу видит сумму, организатор получает программу вечера, лист ожидания и лист для звукорежиссёра. Данные вымышлены, оплата и бот не подключены.',
    tags: ['кейс', 'открытый микрофон', 'онлайн-запись', 'мероприятия', 'демо'],
    cta: { path: '/predlozheniya/sayt-afisha-iventa/', label: 'Запись и афиша для ваших вечеров' },
    relatedSlugs: ['sayt-afisha-meropriyatiya-2026', 'bot-registracii-na-meropriyatie-2026', 'prostaya-onlayn-zapis-spa-vrach-stolik-keys-2026', 'priem-oplaty-za-bilety-2026'],
  },
  flagship: {
    name: 'Запись на открытый микрофон: демо',
    slug: 'zapis-artistov-na-otkrytyy-mikrofon-demo-keys-2026',
    type: 'site', done: true, delivered: false,
    task: 'Организатору открытого микрофона приходится вручную собирать заявки, считать взносы и укладывать номера в отведённое на вечер время. Нужно было показать на живом примере, как это складывается само.',
    solution: 'Собрал демо-образец с двумя ролями. Артист выбирает номера, услуги и то, что нужно на сцене, и видит сумму по строкам. Организатор получает программу с временем выхода, лист ожидания, отметки об оплате, напоминание, лист звукорежиссёру и выгрузку в файл.',
    result: 'Образец опубликован, автоматическая проверка опубликованной версии прошла 222 пункта из 222. Названия, даты, цены и артисты вымышлены, оплата, сервер и бот не подключены, на настоящих вечерах образец не работает.',
    stack: ['JavaScript', 'веб-страница под телефон', 'Playwright'],
    en: {
      task: 'An open mic organiser collects requests by hand, counts fees and fits acts into the time booked for the evening. The goal was to show on a live example how this can assemble itself.',
      solution: 'I built a demo sample with two roles. The performer picks songs, extras and stage needs and sees the total line by line. The organiser gets a running order with stage times, a waiting list, payment marks, a reminder text, a sheet for the sound engineer and a file export.',
      result: 'The sample is published, and an automated check of the published version passed 222 of 222 points. Names, dates, prices and performers are made up, payment, server and bot are not connected, and it does not run at real events.',
    },
    es: {
      task: 'El organizador de un micrófono abierto reúne a mano las solicitudes, calcula las cuotas y encaja las actuaciones en el tiempo de la noche. Había que mostrar con un ejemplo vivo cómo puede armarse solo.',
      solution: 'Hice una muestra de demostración con dos roles. El artista elige canciones, extras y lo que necesita en escena y ve el total por líneas. El organizador recibe el orden de salida con horarios, lista de espera, marcas de pago, texto de recordatorio, hoja para el técnico de sonido y exportación a archivo.',
      result: 'La muestra está publicada y una comprobación automática de la versión publicada pasó 222 de 222 puntos. Nombres, fechas, precios y artistas son inventados, el pago, el servidor y el bot no están conectados y no funciona en eventos reales.',
    },
  },
};
