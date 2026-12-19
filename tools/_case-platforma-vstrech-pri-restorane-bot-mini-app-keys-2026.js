module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-ticket',
    title: 'Платформа встреч при ресторане: бот и мини-приложение',
    metaTitle: 'Кейс: платформа встреч при ресторане в Telegram',
    metaDescription: 'Бот и мини-приложение для встреч сообщества при ресторане: роли, партнёрские ссылки, билеты с QR, баллы и расчёт долей. Сейчас тестовый режим.',
    excerpt: 'Я сделал бот и мини-приложение: организатор собирает встречу, администратор подтверждает дату, гости получают билет с QR, партнёры зовут по своим ссылкам. Работает в тестовом режиме.',
    tags: ['кейс', 'мероприятия', 'Telegram Mini App', 'партнёрские ссылки', 'ресторан'],
    cta: { path: '/predlozheniya/bot-registracii-biletov/', label: 'Бот регистрации и билетов' },
    relatedSlugs: ['platforma-meropriyatiy-bilety-qr-usdt-keys-2026', 'bot-registracii-na-meropriyatie-2026', 'bally-vmesto-skidok-2026', 'platforma-vstrech-svoy-kod-afisha-mesta-keys-2026'],
  },
  flagship: {
    name: 'Платформа встреч при ресторане',
    slug: 'platforma-vstrech-pri-restorane-bot-mini-app-keys-2026',
    type: 'platform', done: true, delivered: false,
    task: 'Встречи сообщества на площадке ресторана собирались бы перепиской: дата, зал, набор блюд, гости и те, кто их привёл. Нужно было свести это в один бот с понятными правилами и расчётом долей.',
    solution: 'Сделал бот и мини-приложение в Telegram с ролями организатора, партнёра, участника и администратора: создание встречи по шагам, подтверждение даты, афиша, билет с QR, партнёрские ссылки, карта с баллами и расчёт долей.',
    result: 'Выложено на сервер и работает в тестовом режиме, 38 тестов из 38 проходят. Настоящих мероприятий ещё не было, оплата картой и сканер на телефоне не проверены, выплаты администратор переводит вручную.',
    stack: ['Python', 'FastAPI', 'SQLite', 'Telegram Mini App'],
    en: {
      task: 'Community meetups at a restaurant would be arranged by chat: date, hall, set menu, guests and whoever brought them. It had to become one bot with clear rules and share calculation.',
      solution: 'I built a Telegram bot and mini app with organiser, partner, guest and administrator roles: step by step event creation, date approval, poster, QR ticket, partner links, a member card with points and calculation of shares.',
      result: 'It is deployed and runs in test mode, 38 of 38 tests pass. There have been no real events yet, card payment and the phone scanner are not verified, and the administrator sends payouts by hand.',
    },
    es: {
      task: 'Los encuentros de una comunidad en un restaurante se organizarían por chat: fecha, sala, menú, invitados y quién los trajo. Había que reunirlo en un solo bot con reglas claras y cálculo de repartos.',
      solution: 'Hice un bot y una mini aplicación en Telegram con los roles de organizador, socio, participante y administrador: creación del encuentro por pasos, aprobación de la fecha, cartel, entrada con QR, enlaces de socio, tarjeta con puntos y cálculo de repartos.',
      result: 'Está desplegado y funciona en modo de prueba, 38 de 38 pruebas pasan. Todavía no ha habido eventos reales, el pago con tarjeta y el lector en el móvil no están verificados y el administrador paga a mano.',
    },
  },
};
