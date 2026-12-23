module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-shield-check',
    title: 'Сервер клиента лежал три дня: вернули, сняли копию, выводы про продление',
    metaTitle: 'Кейс: сервер лежал три дня, копия и продление',
    metaDescription: 'Сервер с сайтом и CRM был недоступен с 19 по 22 декабря. Как узнал о падении, как снял копию и что изменил в продлении аренды и копиях. Что не сделано.',
    dateModified: '2026-12-23',
    excerpt: 'Сервер с сайтом и CRM логистической компании был недоступен около трёх суток. О падении мне сообщил внешний сторож, база оказалась цела, я сразу снял зашифрованную копию. Постоянной копии вне сервера до этого не было, и она всё ещё не включена. В декабре так же были недоступны серверы ещё двух клиентов, причины разные.',
    tags: ['кейс', 'сервер', 'резервные копии', 'мониторинг', 'продление хостинга', 'надёжность'],
    cta: { path: '/predlozheniya/monitoring-bitriks24-i-serverov/', label: 'Обсудить мониторинг и копии сервера' },
    relatedSlugs: ['hosting-poteryal-server-kak-biznesu-ne-ostatsya-bez-sajta-i-bota-2026', 'nochnaya-kopiya-bazy-na-vtoroy-server-keys-2026', 'vneshniy-storozh-serverov-opovesheniya-v-telegram-keys-2026', 'crm-logistiki-istochniki-zayavok-keys-2026'],
  },
  flagship: {
    name: 'Сервер клиента лежал три дня: копия и продление',
    slug: 'server-klienta-lezhal-tri-dnya-kopiya-prodlenie-keys-2026',
    type: 'platform', done: true, delivered: true,
    task: 'Сервер с сайтом и CRM логистической компании стал недоступен 19 декабря. Нужно было вернуть работу, не потерять базу и закрыть дыру: копий вне сервера не было и срок аренды никто не отслеживал.',
    solution: 'Внешний сторож сообщил о падении в минуты. Клиенту ушли указания: продлить аренду и включить автопродление. После подъёма я сразу снял зашифрованную копию базы и скачал её к себе. Подготовил скрипт автоматической копии на хранилище клиента и сформулировал порядок: автопродление, срок в календаре, копия у другого провайдера.',
    result: 'Сервер отвечает с 22 декабря, база цела. Одна зашифрованная копия снята вручную. Не сделано: автоматическая ночная копия вне сервера ждёт доступа к хранилищу клиента, пробное восстановление копии от 22 декабря не проводилось, сторож пока не знает дату окончания аренды. Причина отключения, вероятно аренда, не подтверждена.',
    stack: ['Linux', 'systemd', 'gpg', 'bash', 'SQLite', 'Telegram'],
    en: {
      task: 'The server hosting a logistics company\'s website and CRM went down on 19 December. The job was to get it back without losing the database and to close the gap: there were no copies outside the server and nobody tracked the rental expiry.',
      solution: 'An external watchdog reported the outage within minutes. The client was told to renew the rental and switch on auto-renewal. As soon as the server came back I took an encrypted copy of the database and downloaded it. I prepared a script for an automatic copy to the client\'s storage and formulated the routine: auto-renewal, the expiry date in a calendar, a copy at another provider.',
      result: 'The server has responded since 22 December and the database is intact. One encrypted copy was taken by hand. Not done: the automatic nightly off-server copy is waiting for access to the client\'s storage, a test restore of the 22 December copy has not been done, and the watchdog does not yet know the rental expiry date. The cause of the outage, probably the rental, is not confirmed.',
    },
    es: {
      task: 'El servidor con la web y el CRM de una empresa de logística dejó de responder el 19 de diciembre. Había que recuperarlo sin perder la base de datos y cubrir el hueco: no había copias fuera del servidor y nadie vigilaba el vencimiento del alquiler.',
      solution: 'Un vigilante externo avisó de la caída en minutos. Se indicó al cliente renovar el alquiler y activar la renovación automática. En cuanto el servidor volvió, saqué una copia cifrada de la base y la descargué. Preparé un script de copia automática al almacenamiento del cliente y dejé formulada la rutina: renovación automática, fecha en el calendario, copia en otro proveedor.',
      result: 'El servidor responde desde el 22 de diciembre y la base está intacta. Se hizo a mano una copia cifrada. Pendiente: la copia nocturna automática fuera del servidor espera acceso al almacenamiento del cliente, no se ha probado la restauración de la copia del 22 de diciembre y el vigilante aún no conoce la fecha de vencimiento. La causa de la caída, probablemente el alquiler, no está confirmada.',
    },
  },
};
