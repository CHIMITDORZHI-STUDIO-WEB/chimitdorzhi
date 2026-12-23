module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-robot',
    title: 'Платный бот для семейной темы: вопрос в чате, оплата через Tribute',
    metaTitle: 'Кейс: платный бот для пар с оплатой через Tribute',
    metaDescription: 'Бот и мини-приложение для пар: вопрос приходит в чат, после оплаты через Tribute первый открывается сразу. 45 тестов, живой платёж ещё не проверяли.',
    excerpt: 'Бот и мини-приложение по семейной методике автора: вопрос приходит в чат, ответ второго скрыт до ответа обоих, доступ открывает оплата через Tribute. Технически готов и работает, настоящего платежа ещё не было, вопросы ждут утверждения автора.',
    tags: ['кейс', 'Telegram', 'ИИ-бот', 'оплата в боте', 'Tribute', 'мини-приложение'],
    cta: { path: '/predlozheniya/bot-zapis-oplata-praktik/', label: 'Обсудить бота с оплатой доступа' },
    relatedSlugs: ['kinly-semeynyy-assistent-telegram-max-keys-2026', 'oplata-v-bote-telegram-i-max-avtomaticheskiy-dostup-v-kanal-2026', 'priem-oplaty-dlya-praktika-2026', 'bot-s-bazoy-znaniy-rag-2026'],
  },
  flagship: {
    name: 'Платный бот для семейной темы с оплатой через Tribute',
    slug: 'platnyy-bot-dlya-semeynoy-temy-oplata-tribute-keys-2026',
    type: 'bot', done: false, delivered: false,
    task: 'Автору семейной методики нужен бот, который превращает книгу в ежедневный шаг для пары: вопрос приходит в чат, ответ второго скрыт до ответа обоих, доступ открывается после оплаты.',
    solution: 'Бот в Telegram и мини-приложение: бесплатный тест из пяти вопросов, 86 вопросов в 36 шагах, ответы текстом и голосом, помощник по книге с поиском на нашем сервере. Оплата через Tribute: ссылки берутся из кабинета по ключу API, кнопка скрыта, пока не пришло подписанное уведомление, повтор не открывает доступ дважды, возврат его закрывает. После оплаты первый вопрос открывается сразу.',
    result: 'Работает на сервере, 45 автотестов прошли в прогоне от 23.12.2026. Кнопки оплаты открыты с 21.12, тестовое уведомление дошло с верной подписью, но настоящего платежа не было, оплату вживую не проверяли. Формулировки вопросов черновые и ждут автора, MAX отложен.',
    stack: ['Python', 'aiogram', 'FastAPI', 'SQLite', 'Tribute API', 'JS мини-приложение'],
    en: {
      task: 'The author of a family method needed a bot that turns a book into a daily step for a couple: a question arrives in the chat, the second answer stays hidden until both have replied, and access opens after payment.',
      solution: 'A Telegram bot and a mini app: a free five-question test, 86 questions in 36 steps, answers by text and voice, and a book assistant whose search runs on our server. Payment goes through Tribute: links are read from the dashboard with an API key, the pay button stays hidden until a signed notification arrives, a repeat does not open access twice and a refund closes it. After payment the first question opens at once.',
      result: 'It runs on the server and 45 automated tests passed in the run of 23 December 2026. Pay buttons have been open since 21 December and a test notification arrived with a valid signature, but there has been no real payment, so payment was not checked live. The question wording is a draft awaiting the author, and MAX is postponed.',
    },
    es: {
      task: 'El autor de un método familiar necesitaba un bot que convierta un libro en un paso diario para una pareja: la pregunta llega al chat, la respuesta del segundo queda oculta hasta que responden los dos y el acceso se abre tras el pago.',
      solution: 'Un bot de Telegram y una mini-app: un test gratuito de cinco preguntas, 86 preguntas en 36 pasos, respuestas por texto y voz, y un asistente del libro cuya búsqueda se ejecuta en nuestro servidor. El pago va por Tribute: los enlaces se leen del panel con una clave API, el botón de pago queda oculto hasta que llega una notificación firmada, una repetición no abre el acceso dos veces y un reembolso lo cierra. Tras el pago se abre al instante la primera pregunta.',
      result: 'Funciona en el servidor y 45 pruebas automáticas pasaron en la ejecución del 23 de diciembre de 2026. Los botones de pago están abiertos desde el 21 de diciembre y una notificación de prueba llegó con firma válida, pero no ha habido un pago real, así que el pago no se comprobó en vivo. La redacción de las preguntas es un borrador pendiente del autor y MAX queda aplazado.',
    },
  },
};
