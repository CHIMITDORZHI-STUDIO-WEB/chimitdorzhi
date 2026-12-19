module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-storefront',
    title: 'Демо интернет-магазина унтов: покупатель, владелец и продавец',
    metaTitle: 'Кейс: демо магазина унтов с остатками и доставкой',
    metaDescription: 'Демо-образец интернет-магазина унтов: размеры в наличии, заказ с телефона, кабинет владельца и продавца, общие остатки и доставка по районам.',
    excerpt: 'Я собрал демо-образец магазина унтов: покупатель видит свои размеры и заказывает с телефона, продавец ведёт заказы, владелец видит остатки, клиентов и деньги. Работает в браузере, данные придуманы, оплата и сервер не подключены.',
    tags: ['кейс', 'интернет-магазин', 'учёт остатков', 'роли и права', 'демо'],
    cta: { path: '/predlozheniya/butik-odezhdy-obuvi/', label: 'Обсудить магазин с остатками по размерам' },
    relatedSlugs: ['magazin-odezhdy-i-belya-razmery-vozvraty-2026', 'uchet-ostatkov-bez-1c-2026', 'ostatki-mezhdu-magazinami-seti-2026', 'internet-magazin-ukrasheniy-iz-kamnya-chita-keys-2026'],
  },
  flagship: {
    name: 'Демо интернет-магазина унтов с кабинетом магазина',
    slug: 'demo-magazin-untov-ostatki-dostavka-keys-2026',
    type: 'site', done: false, delivered: false,
    task: 'Показать магазину унтов без своего сайта, что он получит, ещё до договора: покупатель видит размеры в наличии и заказывает с телефона, продавец ведёт заказы и продажи у прилавка, владелец видит остатки, клиентов и деньги.',
    solution: 'Собрал демо-образец с переключателем покупатель или магазин. Один склад на оба канала продаж, подсказка размера по длине стопы, лист ожидания, доставка по городу и районам по таблице, роли владельца и продавца, выгрузка заказов в таблицу.',
    result: 'Образец открыт по ссылке, 19 декабря 2026 года прогон сценария дал 88 проверок без провалов. Это демо в браузере: товары, цены и остатки придуманы, сервера, оплаты и отправки сообщений нет, у клиента не внедрено.',
    stack: ['HTML и CSS', 'JavaScript', 'Playwright'],
    en: {
      task: 'Show an unty (fur boots) shop with no website what it would get before any contract: the buyer sees sizes in stock and orders from a phone, the seller handles orders and counter sales, the owner sees stock, customers and money.',
      solution: 'I built a demo sample with a buyer or shop switch. One stock for both sales channels, a size hint by foot length, a waiting list, delivery to the city and districts priced from a table, owner and seller roles, and order export to a spreadsheet.',
      result: 'The sample is open by link; on 19 December 2026 the scripted walkthrough gave 88 checks with no failures. It is a browser demo: goods, prices and stock are made up, there is no server, payment or message sending, and it is not deployed at a client.',
    },
    es: {
      task: 'Mostrar a una tienda de botas de piel sin sitio propio lo que obtendría antes de firmar: el comprador ve las tallas disponibles y pide desde el teléfono, el vendedor lleva los pedidos y las ventas en mostrador, el propietario ve existencias, clientes y dinero.',
      solution: 'Preparé una muestra de demostración con un selector de comprador o tienda. Un solo inventario para ambos canales de venta, ayuda de talla según la longitud del pie, lista de espera, entrega en la ciudad y los distritos según una tabla, roles de propietario y vendedor y exportación de pedidos a una hoja.',
      result: 'La muestra está abierta por enlace; el 19 de diciembre de 2026 el recorrido automático dio 88 comprobaciones sin fallos. Es una demo en el navegador: productos, precios y existencias son inventados, no hay servidor, pagos ni envío de mensajes, y no está implantada en un cliente.',
    },
  },
};
