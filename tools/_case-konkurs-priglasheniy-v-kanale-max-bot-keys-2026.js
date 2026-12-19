module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-megaphone',
    title: 'Бот конкурса приглашений для канала магазина в MAX',
    metaTitle: 'Кейс: бот конкурса приглашений для канала в MAX',
    metaDescription: 'Бот в MAX для конкурса приглашений: личные ссылки, проверка подписки, только новые подписчики и админка. Запущен в канале магазина, итоги впереди.',
    excerpt: 'Я написал конкурсный бот в MAX для магазина одежды. Владелец запустил конкурс сам, участники уже пользуются ботом. Итоги впереди.',
    tags: ['кейс', 'MAX', 'конкурс приглашений', 'бот', 'розничный магазин'],
    cta: { path: '/predlozheniya/max-rozygrysh-podpiska/', label: 'Конкурс или розыгрыш в канале MAX' },
    relatedSlugs: ['rozygrysh-v-kanale-max-chestno-i-bez-blokirovki-2026', 'referalnyy-bot-konkurs-priglasheniy-keys-2026', 'kafe-nacionalnoy-kuhni-bot-max-rozygryshi-keys-2026', 'pervaya-1000-podpischikov-max-2027'],
  },
  flagship: {
    name: 'Конкурс приглашений в канале MAX',
    slug: 'konkurs-priglasheniy-v-kanale-max-bot-keys-2026',
    type: 'bot', done: true, delivered: true,
    task: 'Магазину одежды нужно было приводить в канал MAX новых людей через подписчиков: с честным счётом, где старые подписчики не засчитываются, и с управлением, доступным владельцу без программиста.',
    solution: 'Написал бота с личными ссылками, проверкой подписки, таблицей лидеров и тремя видами конкурса. Перед стартом снимается список подписчиков. Сделал веб-админку с входом по одноразовой ссылке, выбором победителей и рассылками.',
    result: 'Владелец запустил конкурс сам, участники пользуются ботом. Конкурс ещё идёт, итогов нет.',
    stack: ['Node.js', 'SQLite', 'MAX Bot API', 'веб-админка'],
    en: {
      task: 'A clothing shop wanted its subscribers to bring new people into its MAX channel, with honest counting that ignores existing subscribers and controls the owner can use without a developer.',
      solution: 'I wrote a bot with personal links, subscription checks, a leaderboard and three contest types. The subscriber list is captured before the start. I added a web admin panel with one time login links, winner selection and mailings.',
      result: 'The owner launched the contest on their own and people are using the bot. It is still running, so there are no results yet.',
    },
    es: {
      task: 'Una tienda de ropa quería que sus suscriptores trajeran gente nueva a su canal de MAX, con un recuento honesto que no cuente a los antiguos y con un control que el dueño pueda usar sin programador.',
      solution: 'Escribí un bot con enlaces personales, comprobación de suscripción, tabla de líderes y tres tipos de concurso. Antes de empezar se guarda la lista de suscriptores. Añadí un panel web con acceso por enlace de un solo uso, elección de ganadores y envíos.',
      result: 'El dueño lanzó el concurso por su cuenta y la gente usa el bot. Sigue en marcha, todavía no hay resultados.',
    },
  },
};
