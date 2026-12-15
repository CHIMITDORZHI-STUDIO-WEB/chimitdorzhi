module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-paper-plane-tilt',
    title: 'Заявки с сайта в отдельном боте Telegram (Телеграм): журнал и очередь',
    metaTitle: 'Кейс: отдельный бот для заявок с сайта и очередь',
    metaDescription: 'Как я отделил заявки с сайта от прочих уведомлений: отдельный бот в Telegram (Телеграм), журнал на своём сервере и очередь на случай сбоя мессенджера.',
    excerpt: 'Заявки с моего сайта приходили вперемешку с сообщениями рабочего агента. Я вынес их в отдельного бота. Каждая заявка сначала пишется в журнал на сервере, а при сбое мессенджера ждёт в очереди и досылается сама.',
    tags: ['кейс', 'заявки с сайта', 'Telegram-бот', 'очередь уведомлений', 'надёжность'],
    cta: { path: '/predlozheniya/bot-dlya-biznesa/', label: 'Обсудить приём заявок' },
    relatedSlugs: ['ne-prihodyat-zayavki-s-sayta-2026', 'kuda-utekayut-zayavki-7-mest-2026', 'avtootvet-vne-rabochego-vremeni-zayavki-nochyu-2026', 'zapasnoy-kanal-svyazi-s-klientami-blokirovka-2026'],
  },
  flagship: {
    name: 'Отдельный бот для заявок с сайта',
    slug: 'otdelnyy-bot-dlya-zayavok-s-sayta-keys-2026',
    type: 'bot', done: true, delivered: true,
    task: 'Заявки с моего сайта приходили в личные сообщения от того же бота, что и уведомления рабочего агента. Я в них путался, и человек с заявкой рисковал остаться без быстрого ответа.',
    solution: 'Вынес заявки в отдельного бота. Приёмник на своём сервере сначала пишет каждую заявку в журнал, потом отправляет в мессенджер. Если тот недоступен, заявка ждёт в очереди на диске и досылается каждые пять минут. Прежние настройки сохранил для отката.',
    result: 'Работает на живом сайте: сообщение от этого бота всегда означает заявку. Очередь проверена на копии приёмника с поддельным мессенджером: заявка сохранилась и ушла после восстановления связи. Почта как запасной канал не настроена.',
    stack: ['Python', 'Telegram Bot API', 'systemd', 'Caddy'],
    en: {
      task: 'Leads from my website arrived in my direct messages from the same bot as the notifications of my working agent. I kept mixing them up, and a person who had left a request risked waiting for an answer.',
      solution: 'I moved leads into a separate bot. The receiver on my own server first writes each lead to a journal and then sends it to the messenger. If the messenger is unavailable, the lead waits in a queue on disk and is resent every five minutes. The previous settings are kept for rollback.',
      result: 'It runs on the live site: a message from this bot always means a lead. The queue was tested on a copy of the receiver with a fake messenger: the lead was kept and delivered after the connection came back. Email as a backup channel is not set up.',
    },
    es: {
      task: 'Las solicitudes de mi sitio llegaban a mis mensajes directos desde el mismo bot que las notificaciones de mi agente de trabajo. Me confundía entre ellas, y la persona que había escrito corría el riesgo de esperar la respuesta.',
      solution: 'Pasé las solicitudes a un bot aparte. El receptor en mi propio servidor primero anota cada solicitud en un registro y después la envía al mensajero. Si el mensajero no responde, la solicitud espera en una cola en disco y se reenvía cada cinco minutos. Guardé la configuración anterior para volver atrás.',
      result: 'Funciona en el sitio real: un mensaje de ese bot siempre significa una solicitud. La cola se probó en una copia del receptor con un mensajero simulado: la solicitud se conservó y llegó al recuperarse la conexión. El correo como canal de reserva no está configurado.',
    },
  },
};
