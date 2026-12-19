module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-paper-plane-tilt',
    title: 'Личная почта в Telegram (Телеграм) с кнопками',
    metaTitle: 'Кейс: почта Mail.ru и Gmail в Telegram с кнопками',
    metaDescription: 'Бот в Telegram (Телеграм) присылает письма из Mail.ru и Gmail целиком, с вложениями. Кнопки: прочитано, в спам, удалить и вернуть. Работает на сервере.',
    excerpt: 'Сделал себе бота, который присылает письма из двух ящиков в Telegram с вложениями и кнопками под каждым: прочитано, в спам, в корзину и вернуть. Служба на своём сервере, ответа на письма из бота пока нет.',
    tags: ['кейс', 'Telegram', 'почта', 'бот', 'Python'],
    cta: { path: '/predlozheniya/bot-dlya-biznesa/', label: 'Обсудить бота для бизнеса' },
    relatedSlugs: ['kak-rabotaet-elektronnaya-pochta-2027', 'otdelnyy-bot-dlya-zayavok-s-sayta-keys-2026', 'vneshniy-storozh-serverov-opovesheniya-v-telegram-keys-2026', 'apprise-uvedomleniya-iz-lyuboy-sistemy-v-telegram-i-drugie-kanaly-2026'],
  },
  flagship: {
    name: 'Личная почта в Telegram с кнопками',
    slug: 'lichnaya-pochta-v-telegram-s-knopkami-keys-2026',
    type: 'bot', done: true, delivered: true,
    task: 'Два личных почтовых ящика проверялись реже мессенджера, и важные письма лежали среди рассылок. Нужно было читать почту в чате и убирать лишнее одной кнопкой прямо в самом ящике.',
    solution: 'Написал на стандартной библиотеке Python службу для своего сервера: раз в минуту она проверяет Mail.ru и Gmail, не помечая письма прочитанными, и присылает их в Telegram с вложениями и ссылками. Кнопки под письмом отмечают прочитанным, переносят в спам или корзину и возвращают обратно.',
    result: 'Бот работает с 17 декабря 2026, кнопки проверены на тестовом письме в обоих ящиках, восемнадцать автотестов проходят. Я пользуюсь им сам. Отвечать на письма из бота пока нельзя.',
    stack: ['Python', 'IMAP', 'Telegram Bot API', 'systemd'],
    en: {
      task: 'I checked my two personal mailboxes less often than my messenger, and important letters were buried among newsletters. I needed to read mail in a chat and clear the noise with one button, right in the mailbox itself.',
      solution: 'I wrote a service for my own server using only the Python standard library: once a minute it checks Mail.ru and Gmail without marking letters as read and sends them to Telegram with attachments and links. Buttons under each letter mark it read, move it to spam or trash, and bring it back.',
      result: 'The bot has been running since 17 December 2026, the buttons were checked on a test letter in both mailboxes, and eighteen automated tests pass. I use it myself. Replying to letters from the bot is not possible yet.',
    },
    es: {
      task: 'Revisaba mis dos buzones personales con menos frecuencia que el mensajero, y las cartas importantes quedaban entre los boletines. Necesitaba leer el correo en un chat y quitar lo sobrante con un botón, en el propio buzón.',
      solution: 'Escribí un servicio para mi servidor usando solo la biblioteca estándar de Python: cada minuto revisa Mail.ru y Gmail sin marcar las cartas como leídas y las envía a Telegram con adjuntos y enlaces. Los botones bajo cada carta la marcan como leída, la mueven a spam o a la papelera y la devuelven.',
      result: 'El bot funciona desde el 17 de diciembre de 2026, los botones se comprobaron con una carta de prueba en ambos buzones y pasan dieciocho pruebas automáticas. Lo uso yo mismo. Todavía no se puede responder a las cartas desde el bot.',
    },
  },
};
