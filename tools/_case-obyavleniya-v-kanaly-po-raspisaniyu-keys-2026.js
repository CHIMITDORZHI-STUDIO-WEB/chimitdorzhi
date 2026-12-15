module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-megaphone',
    title: 'Объявления из приложения сами выходят в каналы MAX (МАХ) и Telegram по расписанию',
    metaTitle: 'Кейс: объявления в каналы по расписанию',
    metaDescription: 'Объявления из приложения сами уходят в каналы MAX и Telegram: дневное окно, не чаще раза в час на раздел, барахолка пачками по три. Что проверено.',
    excerpt: 'После проверки владельцем объявление само встаёт в очередь и выходит в канал по расписанию. Барахолка собирается по три в пост, остальные разделы идут по одному раз в час.',
    tags: ['кейс', 'автопостинг', 'доска объявлений', 'MAX', 'Telegram'],
    cta: { path: '/predlozheniya/avto-posting-kontent-plan/', label: 'Автопостинг в каналы по расписанию' },
    relatedSlugs: ['posty-v-kanal-max-po-raspisaniyu-avtomaticheski-2026', 'avtoposting-v-telegram-max-vk-2026', 'xx-market-obyavleniya-keys-2026', 'svoya-doska-obyavleniy-dlya-nishi-ili-goroda-cena-2026'],
  },
  flagship: {
    name: 'Объявления из приложения в каналы по расписанию',
    slug: 'obyavleniya-v-kanaly-po-raspisaniyu-keys-2026',
    type: 'platform', done: true, delivered: true,
    task: 'Объявления из приложения городского клуба уходили в канал сразу после одобрения, и за один день набиралось 14 одиночных постов в одном разделе. Нужно, чтобы посты выходили сами и не заваливали ленту.',
    solution: 'Одобренное объявление встаёт в очередь своей группы: город, раздел, канал. С 8 до 20 по московскому времени сервер отправляет не больше одного поста группы в час. Барахолка выходит пачками по три, остальные разделы по одному объявлению. Отметка об отправке хранится в базе.',
    result: 'Работает с 14 декабря. С 14 до 20 часов того дня в MAX и Telegram вышло 15 постов, ни один канал не получил больше одного за час. Наблюдение пока меньше суток. Если несколько разделов идут в один канал, за час там может быть несколько постов.',
    stack: ['Node.js', 'SQLite', 'MAX Bot API', 'Telegram Bot API'],
    en: {
      task: 'Ads from a city club app went to the channel right after approval, and one section once collected 14 single posts in a day. Posts had to go out on their own without flooding the feed.',
      solution: 'An approved ad joins the queue of its group: city, section, channel. From 8 to 20 Moscow time the server sends at most one post per group per hour. The flea market section goes out in packs of three, other sections one ad per post. The sent mark is stored in the database.',
      result: 'Running since 14 December. From 14:00 to 20:00 that day 15 posts went to MAX and Telegram, and no channel received more than one per hour. The observation is under a day so far. If several sections share one channel, it can get several posts within an hour.',
    },
    es: {
      task: 'Los anuncios de la aplicación de un club de ciudad salían al canal justo tras aprobarse, y en un día una sección llegó a juntar 14 publicaciones sueltas. Debían publicarse solos sin saturar el canal.',
      solution: 'El anuncio aprobado entra en la cola de su grupo: ciudad, sección y canal. De 8 a 20, hora de Moscú, el servidor envía como mucho una publicación por grupo cada hora. El mercadillo sale en tandas de tres y las demás secciones, un anuncio por publicación. La marca de envío se guarda en la base de datos.',
      result: 'Funciona desde el 14 de diciembre. Ese día, de 14 a 20 horas, salieron 15 publicaciones en MAX y Telegram, y ningún canal recibió más de una por hora. La observación todavía es de menos de un día. Si varias secciones comparten canal, en una hora puede haber varias publicaciones.',
    },
  },
};
