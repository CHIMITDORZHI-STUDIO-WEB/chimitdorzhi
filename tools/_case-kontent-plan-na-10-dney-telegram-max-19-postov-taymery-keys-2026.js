module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-calendar-check',
    title: 'Контент-план на 10 дней в Telegram и MAX: 19 постов по таймерам на сервере',
    metaTitle: 'Кейс: контент-план на 10 дней в Telegram и MAX',
    metaDescription: '19 постов на 10 дней в каналы Telegram и MAX по таймерам на сервере: правила выбора тем, ссылки, два поста в день. Три вышли, один сорвался, 15 ждут.',
    excerpt: 'Для проекта о родословных я поставил на сервере 19 таймеров: два поста в день в Telegram и MAX с 22 по 31 декабря. На вечер 23 декабря три поста вышли, один не вышел из-за сбоя соединения, пятнадцать ждут. Повтора при ошибке пока нет.',
    tags: ['кейс', 'контент-план', 'автопостинг', 'Telegram', 'MAX'],
    cta: { path: '/predlozheniya/avto-posting-kontent-plan/', label: 'Обсудить автопостинг по расписанию' },
    relatedSlugs: ['avtoposting-v-telegram-max-vk-2026', 'posty-v-kanal-max-po-raspisaniyu-avtomaticheski-2026', 'kontent-plan-max-kanala-2027', 'reperposing-kontenta-1-v-10-2026'],
  },
  flagship: {
    name: 'Контент-план на 10 дней в Telegram и MAX по таймерам',
    slug: 'kontent-plan-na-10-dney-telegram-max-19-postov-taymery-keys-2026',
    type: 'bot', done: true, delivered: true,
    task: 'Каналу о родословных нужен ровный ритм до конца года: два поста в день в Telegram и MAX, поздравление 31 декабря. Руками посты выходят пачками, а ссылки и темы легко ошибочно поставить.',
    solution: 'Девятнадцать постов с 22 по 31 декабря: у каждого файл с текстом и картинкой и свой таймер на сервере, общий скрипт публикует сначала в Telegram, потом в MAX. Тему беру только после проверки слоя на живом сайте и сверки с вышедшими постами.',
    result: 'На вечер 23 декабря вышли три поста, пятнадцать таймеров ждут, один утренний пост не вышел из-за обрыва соединения, повтора пока нет. Итоги года на 30 декабря ещё не собраны. Реакцию читателей и рост подписчиков я не измерял.',
    stack: ['systemd', 'Bash', 'Python', 'Telegram Bot API', 'MAX Bot API'],
    en: {
      task: 'A channel about family history needed a steady rhythm to the end of the year: two posts a day in Telegram and MAX and a greeting on 31 December. Posted by hand the posts come in bursts, and links and topics are easy to get wrong.',
      solution: 'Nineteen posts from 22 to 31 December: each has a text file, an image file and its own timer on the server, and a shared script publishes to Telegram first and then to MAX. I take a topic only after checking the layer on the live site and comparing with posts already out.',
      result: 'By the evening of 23 December three posts were out and fifteen timers were waiting, one morning post failed because of a dropped connection and there is no retry yet. The year-end summary for 30 December is not assembled. I have not measured reader response or subscriber growth.',
    },
    es: {
      task: 'Un canal sobre historia familiar necesitaba un ritmo estable hasta fin de año: dos publicaciones al día en Telegram y MAX y una felicitación el 31 de diciembre. A mano las publicaciones salen en tandas y es fácil equivocarse con enlaces y temas.',
      solution: 'Diecinueve publicaciones del 22 al 31 de diciembre: cada una tiene un archivo de texto, otro de imagen y su propio temporizador en el servidor, y un script común publica primero en Telegram y luego en MAX. Elijo el tema solo tras revisar la capa en el sitio real y compararla con lo ya publicado.',
      result: 'En la tarde del 23 de diciembre habían salido tres publicaciones y quince temporizadores esperaban, una publicación de la mañana falló por una conexión cortada y aún no hay reintento. El resumen del año para el 30 de diciembre no está preparado. No he medido la respuesta de los lectores ni el crecimiento de suscriptores.',
    },
  },
};
