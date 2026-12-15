module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-tree-structure',
    title: 'Поддержка проекта о родословных в пяти местах: бот и человек',
    metaTitle: 'Кейс: поддержка в MAX (МАКС), Telegram и на сайте',
    metaDescription: 'Как отвечаем на вопросы о родословных в поддержке, комментариях MAX и Telegram, ленте и личке сайта: что делает бот, а что я вручную с ИИ-помощником.',
    excerpt: 'Вопросы о родословных приходят в пять мест. Приём обращений и частые ответы делает бот, комментарии, ленту и личку я разбираю с ИИ-помощником. Если ответа нет, вопрос остаётся открытым.',
    tags: ['кейс', 'поддержка', 'Telegram', 'MAX', 'база знаний'],
    cta: { path: '/predlozheniya/omnikanalnyy-chat-centr/', label: 'Обсудить поддержку в одном окне' },
    relatedSlugs: ['ii-bot-podderzhki-bez-vydumok-ne-znayu-vopros-sohranili-i-popolnenie-bazy-2026', 'sluzhba-podderzhki-v-messendzherah-sla-2026', 'ii-pervaya-liniya-podderzhki-2026', 'chat-bot-faq-podderzhka-telegram-max-2026'],
  },
  flagship: {
    name: 'Поддержка проекта о родословных в пяти местах',
    slug: 'podderzhka-rodoslovnogo-proekta-pyat-mest-keys-2026',
    type: 'platform', done: true, delivered: true,
    task: 'Вопросы о родословных приходили в поддержку, в комментарии двух мессенджеров, в ленту и личные сообщения сайта. Проверялась только поддержка, и часть вопросов висела без ответа.',
    solution: 'Боты, почта и форма сайта сведены в один раздел с одной веткой на человека и автоответами на несколько частых вопросов. Комментарии, ленту и личку обхожу вручную с ИИ-помощником, черновики отправляются после согласия. Для неизвестного есть честный ответ без обещаний.',
    result: 'Раздел поддержки и боты работают, с конца ноября накопилось почти двести обращений. Обход остальных мест идёт не по расписанию, поиска по сохранённым вопросам нет, часть обращений на момент проверки ждала ответа.',
    stack: ['Node.js', 'SQLite', 'боты Telegram и MAX', 'Postfix', 'ИИ-помощник для черновиков'],
    en: {
      task: 'Questions about family trees arrived in support, in the comments of two messengers, in the site feed and in site private messages. Only support was being checked, and some questions stayed unanswered.',
      solution: 'Bots, email and the site form feed one section with a single thread per person and automatic replies to a few frequent questions. Comments, the feed and private messages I go through by hand with an AI assistant, and drafts are sent after approval. For unknown things there is an honest answer with no promises.',
      result: 'The support section and the bots work, with almost two hundred requests since late November. The other places are not checked on a schedule, there is no search across saved questions, and some requests were still waiting for a reply at the time of the check.',
    },
    es: {
      task: 'Las preguntas sobre genealogía llegaban al soporte, a los comentarios de dos mensajeros, al muro y a los mensajes privados del sitio. Solo se revisaba el soporte y parte de las preguntas quedaba sin respuesta.',
      solution: 'Los bots, el correo y el formulario del sitio entran en una sola sección con un hilo por persona y respuestas automáticas a algunas preguntas frecuentes. Los comentarios, el muro y los mensajes privados los reviso a mano con un asistente de IA y los borradores se envían tras la aprobación. Para lo desconocido hay una respuesta honesta sin promesas.',
      result: 'La sección de soporte y los bots funcionan, con casi doscientas consultas desde finales de noviembre. Los demás lugares no se revisan con horario, no hay búsqueda en las preguntas guardadas y algunas consultas esperaban respuesta en el momento de la revisión.',
    },
  },
};
