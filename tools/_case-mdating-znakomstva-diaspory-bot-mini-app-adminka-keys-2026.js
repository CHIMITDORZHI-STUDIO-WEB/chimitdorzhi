module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-users-three',
    title: 'MDating: знакомства для диаспоры, бот и мини-приложение с админкой',
    metaTitle: 'Кейс: MDating, знакомства для диаспоры в Telegram и MAX',
    metaDescription: 'Свой продукт: знакомства для бурят, монголов и калмыков. Бот, мини-приложение на 4 языках, жалобы, симпатии, админка и включённые 23.12 напоминания.',
    excerpt: 'Мой собственный продукт для диаспоры: вход через Telegram и MAX, анкеты с родом и малой родиной, симпатии, жалобы и блокировки в каждой анкете, админка для модератора. 23.12.2026 исправил статистику симпатий и включил напоминания бота.',
    tags: ['кейс', 'Telegram', 'MAX', 'мини-приложение', 'модерация', 'админка'],
    cta: { path: '/predlozheniya/zemlyachestvo-znakomstva/', label: 'Обсудить платформу землячества и знакомств' },
    relatedSlugs: ['kinly-semeynyy-assistent-telegram-max-keys-2026', 'klub-delovyh-kontaktov-bot-mini-app-keys-2026', 'interfeys-v-chate-vmesto-mini-app-keys-2026', 'napominaniya-chasovye-poyasa-i-tihie-chasy-2026'],
  },
  flagship: {
    name: 'MDating: знакомства для диаспоры в Telegram и MAX',
    slug: 'mdating-znakomstva-diaspory-bot-mini-app-adminka-keys-2026',
    type: 'platform', metric: true, done: true,
    task: 'Собственный продукт: знакомства для бурят, монголов и калмыков, где в анкете видны род, малая родина, язык и знак года. Вход без паролей через привычный мессенджер, безопасность как у любых знакомств и админка, которой можно управлять с телефона.',
    solution: 'Бот и мини-приложение на четырёх языках, вход по коду из четырёх цифр через Telegram или MAX. Симпатии с первыми фразами, жалобы и блокировки в каждой анкете и в переписке, админка внутри приложения с модерацией, рассылками и сканером неполадок. 23.12.2026 исправил подсчёт симпатий в админке и включил напоминания бота: каждое один раз, только в дневное время человека.',
    result: 'Работает: на 23.12.2026 на сервере 2 642 аккаунта, 1 429 анкет и 1 385 пар, 4 набора автотестов из 20 прогнал заново, все прошли. Эффект напоминаний не измерен, прошли часы. Монгольский и китайский переводы носитель не вычитывал.',
    stack: ['Python', 'FastAPI', 'aiogram', 'SQLite', 'React', 'TypeScript'],
    en: {
      task: 'My own product: dating for Buryat, Mongol and Kalmyk people, where a profile shows clan, home region, language and zodiac year. Passwordless sign-in through a messenger people already use, the safety of any dating service, and an admin panel that works from a phone.',
      solution: 'A bot and a mini app in four languages, signed into with a four-digit code through Telegram or MAX. Likes with first-message phrases, reports and blocks on every profile and in chats, an in-app admin panel with moderation, broadcasts and a fault scanner. On 23 December 2026 I fixed the like count in the admin panel and switched on the bot reminders: each sent once, only in the person’s daytime.',
      result: 'It is live: on 23 December 2026 the server holds 2,642 accounts, 1,429 profiles and 1,385 matches, and I re-ran 4 of 20 test suites, all passing. The effect of the reminders is not measured, only hours have passed. A native speaker has not proofread the Mongolian and Chinese translations.',
    },
    es: {
      task: 'Un producto propio: citas para buriatos, mongoles y calmucos, donde el perfil muestra clan, región de origen, idioma y año zodiacal. Acceso sin contraseñas desde un mensajero habitual, la seguridad de cualquier servicio de citas y un panel de administración que funciona desde el móvil.',
      solution: 'Un bot y una mini-app en cuatro idiomas, con acceso mediante un código de cuatro cifras por Telegram o MAX. Me gusta con frases para empezar, denuncias y bloqueos en cada perfil y en los chats, un panel de administración dentro de la app con moderación, envíos y un detector de fallos. El 23 de diciembre de 2026 corregí el recuento de me gusta del panel y activé los recordatorios del bot: cada uno se envía una vez y solo de día en la hora de la persona.',
      result: 'Funciona: el 23 de diciembre de 2026 el servidor tiene 2.642 cuentas, 1.429 perfiles y 1.385 parejas, y volví a ejecutar 4 de 20 conjuntos de pruebas, todos correctos. El efecto de los recordatorios no está medido, solo han pasado horas. Un hablante nativo no ha revisado las traducciones al mongol y al chino.',
    },
  },
};
