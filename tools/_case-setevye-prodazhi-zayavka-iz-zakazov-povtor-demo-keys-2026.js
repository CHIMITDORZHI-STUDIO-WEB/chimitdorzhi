module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-tree-structure',
    title: 'Сетевые продажи товаров: заявка из заказов и напоминание о повторе',
    metaTitle: 'Кейс: сетевые продажи, заявка из заказов, демо',
    metaDescription: 'Демо-образец для сетевых продаж товаров: клиент заказывает из каталога, заявка лидеру собирается сама, партнёр видит, кому пора напомнить о повторе.',
    excerpt: 'Я собрал демо-образец с тремя видами: клиент, партнёр и лидер. Заказ набирается один раз и сам переезжает в заявку команды, а страница подсказывает, у кого товар заканчивается. Люди и заказы придуманы, к системе компании образец не подключён.',
    tags: ['кейс', 'сетевые продажи', 'заявка из заказов', 'повторные продажи', 'демо-образец'],
    cta: { path: '/predlozheniya/crm-setevika/', label: 'Обсудить учёт для команды' },
    relatedSlugs: ['crm-dlya-setevika-iz-excel-2026', 'kak-seteviku-avtomatizirovat-strukturu-2026', 'dozakaz-v-opte-napominaniya-klientam-2026', 'istochniki-zayavok-dlya-setevika-2026'],
  },
  flagship: {
    name: 'Сетевые продажи: клиент, партнёр, лидер (демо)',
    slug: 'setevye-prodazhi-zayavka-iz-zakazov-povtor-demo-keys-2026',
    type: 'crm', done: true, delivered: false,
    task: 'Показать путь заказа в сетевых продажах товаров: от выбора клиентом до общей заявки команды, без перепечатывания позиций, и подсказать партнёру, кому пора предложить товар снова.',
    solution: 'Сделал демо-образец с тремя видами. Клиент заказывает из каталога и видит статус. Партнёр принимает заказы, отправляет собранную заявку лидеру и копирует готовое напоминание. Лидер видит команду и общую заявку с выгрузкой таблицы.',
    result: 'Путь от заказа клиента до общей заявки лидера проходит в браузере. Названия, цены и фото товаров взяты с открытого сайта производителя, люди и заказы придуманы. Сервера, оплаты, бота и связи с системой компании нет, у заказчика образец не внедрён.',
    stack: ['HTML и CSS', 'JavaScript', 'Playwright'],
    en: {
      task: 'Show the path of an order in network product sales: from the customer choosing goods to a combined team request without retyping items, and prompt the partner who to offer the product to again.',
      solution: 'I built a demo sample with three views. The customer orders from a catalogue and sees the status. The partner accepts orders, sends the collected request to the leader and copies a ready reminder. The leader sees the team and a combined request with a spreadsheet export.',
      result: 'The path from a customer order to the leader combined request works in the browser. Product names, prices and photos come from the manufacturer public site, people and orders are invented. There is no server, payment, bot or link to the company system, and no customer runs it.',
    },
    es: {
      task: 'Mostrar el camino de un pedido en la venta de productos en red: desde la elección del cliente hasta la solicitud común del equipo sin volver a escribir los artículos, y sugerir al socio a quién ofrecer de nuevo el producto.',
      solution: 'Preparé una muestra de demostración con tres vistas. El cliente pide del catálogo y ve el estado. El socio acepta pedidos, envía la solicitud reunida al líder y copia un recordatorio listo. El líder ve el equipo y la solicitud común con exportación a tabla.',
      result: 'El camino desde el pedido del cliente hasta la solicitud común del líder funciona en el navegador. Los nombres, precios y fotos provienen del sitio público del fabricante, las personas y los pedidos son inventados. No hay servidor, pago, bot ni conexión con el sistema de la empresa, y ningún cliente la usa.',
    },
  },
};
