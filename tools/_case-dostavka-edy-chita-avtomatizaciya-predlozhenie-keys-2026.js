module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-moped',
    title: 'Автоматизация доставки еды в Чите: от предложения к рабочей системе',
    metaTitle: 'Кейс: автоматизация доставки еды в Чите, система «Раздача»',
    metaDescription: 'Доставка еды в Чите: по договору собрана система «Раздача» с заказами, кухней, маршрутами и CRM. Бот в Telegram подключён, MAX и оплата ждут данных клиента.',
    excerpt: 'Работающая доставка еды в Чите хотела снять с людей рутину. Я начал с трёх вариантов и анкеты для сотрудников, после рассказа управляющей собрал систему «Раздача»: заказы, кухня, маршруты курьеров, наклейки, CRM. Теперь по договору она доработана, бот в Telegram отвечает, адреса подсказывает DaData. Боевой запуск впереди: ждём от клиента токены, меню, районы и сервер.',
    dateModified: '2026-12-07',
    tags: ['кейс', 'доставка еды', 'бот в Telegram', 'автоматизация', 'CRM'],
    cta: 'bots',
    relatedSlugs: ['dostavka-edy-chita-2026', 'bot-dlya-dostavki-edy-2026', 'avtomaticheskaya-peredacha-zakazov-v-dostavku-2026', 'iiko-ili-r-keeper-chto-vybrat-2026'],
  },
  flagship: {
    name: 'Автоматизация доставки еды в Чите',
    slug: 'dostavka-edy-chita-avtomatizaciya-predlozhenie-keys-2026',
    type: 'platform', done: false, delivered: false,
    task: 'Доставка еды в Чите уже работает и хочет автоматизировать часть процессов. Основной поток это частные заказы обедов с развозом по районам, плюс организации. Маршрутные листы, наклейки и сверку оплаты сейчас делают вручную.',
    solution: 'Три варианта по объёму и анкета для сотрудников, затем система «Раздача»: заказы и время приёма по районам, план кухни, маршруты курьеров, наклейки, CRM клиентов, согласие на персональные данные, журнал действий, ежедневные копии. Подключены бот в Telegram и подсказки адресов DaData. Ставится на сервер заказчика.',
    result: 'По договору получена предоплата, система работает на сервере студии и проходит 57 проверок API и 7 проверок диалога бота по последнему прогону. Боевой запуск для покупателей ещё впереди: оплата тестовая, MAX и ВКонтакте ждут токенов, перенос на сервер клиента ждёт сервера и домена.',
    stack: ['Node.js', 'SQLite', 'Telegram', 'MAX', 'VK', 'DaData', 'PWA'],
    en: {
      task: 'A food delivery business in Chita is already running and wants to automate part of its processes. Most of the flow is private lunch orders delivered by district, plus some organizations. Route sheets, parcel labels and payment reconciliation are still done by hand.',
      solution: 'Three options by scope and a questionnaire for the staff, then a system called "Razdacha": orders and cut-off times by district, a kitchen plan, courier routes, labels, a customer CRM, consent to personal data processing, an action log and daily backups. A Telegram bot and DaData address suggestions are connected. It is installed on a server owned by the client.',
      result: 'An advance payment has been received under the contract, and the system runs on the studio server and passes 57 API checks and 7 bot dialogue checks. The live launch for customers is still ahead: payment is in test mode, MAX and VK are waiting for tokens, and the move to the client server is waiting for the server and a domain.',
    },
    es: {
      task: 'Un servicio de comida a domicilio en Chitá ya funciona y quiere automatizar parte de sus procesos. La mayor parte son pedidos particulares de comidas repartidos por distritos, además de algunas organizaciones. Las hojas de ruta, las etiquetas de los paquetes y la conciliación de pagos aún se hacen a mano.',
      solution: 'Tres opciones según el alcance y un cuestionario para el personal, y después un sistema llamado "Razdacha": pedidos y horarios de recepción por distritos, plan de cocina, rutas de repartidores, etiquetas, un CRM de clientes, consentimiento para el tratamiento de datos personales, un registro de acciones y copias de seguridad diarias. Se han conectado un bot de Telegram y las sugerencias de direcciones de DaData. Se instala en el servidor del propio cliente.',
      result: 'Según el contrato se ha recibido un anticipo, y el sistema funciona en el servidor del estudio y pasa 57 comprobaciones de la API y 7 del diálogo del bot. El lanzamiento real para los clientes aún está por delante: el pago está en modo de prueba, MAX y VK esperan sus tokens y el traslado al servidor del cliente espera el servidor y un dominio.',
    },
  },
};
