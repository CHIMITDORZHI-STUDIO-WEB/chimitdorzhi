module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-address-book',
    title: 'Клуб деловых контактов в Telegram (Телеграм): прототип',
    metaTitle: 'Кейс: клуб деловых контактов в Telegram, прототип',
    metaDescription: 'Прототип клуба деловых контактов в Telegram: заявки с модерацией, карточки из голоса, поиск по смыслу и знакомства по согласию. Что пока не сделано.',
    excerpt: 'Бот и мини-приложение для закрытого клуба: заявка с проверкой, карточка контакта из голосового, поиск по смыслу и знакомство по согласию. Это прототип: без живой аудитории, автоперевода и монетизации.',
    tags: ['кейс', 'Telegram', 'мини-приложение', 'деловое сообщество', 'прототип'],
    cta: { path: '/predlozheniya/ai-networking-uchastnikov/', label: 'Обсудить клуб для своего сообщества' },
    relatedSlugs: ['ai-networking-na-konferencii-2026', 'zakrytyy-klub-po-podpiske-2026', 'konsierzh-svoi-lyudi-po-miru-telegram-mini-app-keys-2026', 'telegram-mini-app-chto-eto-2026'],
  },
  flagship: {
    name: 'Клуб деловых контактов в Telegram',
    slug: 'klub-delovyh-kontaktov-bot-mini-app-keys-2026',
    type: 'bot', done: false, delivered: false,
    task: 'Для клуба деловых контактов нужен был формат внутри мессенджера: вступление по заявке, общая база знакомств участников и поиск нужного человека без длинных анкет и стены кнопок.',
    solution: 'Собрал прототип: бот и мини-приложение в Telegram. Заявки с модерацией, карточки контактов из голосового рассказа с разбором через ИИ, подтверждение карточки самим человеком, поиск по смыслу и знакомство только с согласия обеих сторон.',
    result: 'Это прототип: служба работает и мини-приложение открывается, живых участников пока нет. Автоперевод переписки и монетизация не сделаны, перед запуском нужно решить вопрос с персональными данными.',
    stack: ['Python', 'Telegram Mini App', 'SQLite', 'Whisper', 'Claude'],
    en: {
      task: 'A business contacts club needed a format inside a messenger: joining by application, a shared base of the members\' connections and a way to find the right person without long forms or a wall of buttons.',
      solution: 'I built a prototype: a bot and a mini app in Telegram. Applications with moderation, contact cards made from a voice story and parsed by AI, confirmation of a card by the person, search by meaning and introductions only with the consent of both sides.',
      result: 'This is a prototype: the service runs and the mini app opens, there are no real members yet. Automatic translation of messages and monetisation are not built, and the personal data question has to be solved before a launch.',
    },
    es: {
      task: 'Un club de contactos de negocios necesitaba un formato dentro de un mensajero: ingreso por solicitud, una base común de conocidos de los miembros y la forma de encontrar a la persona adecuada sin formularios largos ni un muro de botones.',
      solution: 'Hice un prototipo: un bot y una mini aplicación en Telegram. Solicitudes con moderación, fichas de contacto a partir de un relato de voz analizado con IA, confirmación de la ficha por la propia persona, búsqueda por significado y presentaciones solo con el consentimiento de ambas partes.',
      result: 'Es un prototipo: el servicio funciona y la mini aplicación se abre, todavía no hay miembros reales. La traducción automática de mensajes y la monetización no están hechas, y antes del lanzamiento hay que resolver la cuestión de los datos personales.',
    },
  },
};
