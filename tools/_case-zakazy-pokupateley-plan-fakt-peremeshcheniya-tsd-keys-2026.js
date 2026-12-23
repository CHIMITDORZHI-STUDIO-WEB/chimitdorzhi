module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-barcode',
    title: 'Заказы покупателей, план-факт и перемещения на ТСД поверх 1С для оптовика',
    metaTitle: 'Кейс: заказы и план-факт на ТСД поверх 1С',
    metaDescription: 'К паллетному учёту оптовика добавил заказы покупателей, план и факт перемещений, перемещения без ТСД и отчёт «План и факт». Что проверено тестами и что нет.',
    dateModified: '2026-12-23',
    excerpt: 'Оптовик хотел, чтобы терминал сбора данных работал не только с паллетами, но и с заказами покупателей. 23 декабря я передал расширение 1С 2.7.0 и приложение 1.8.0: документ в 1С следует за фактом отгрузки, план и факт перемещений видны в отчёте. Проверено тестами, на живом терминале ещё не запускали.',
    tags: ['кейс', 'ТСД', '1С', 'складской учёт', 'заказы покупателей', 'план-факт'],
    cta: { path: '/predlozheniya/palletnyy-uchet-na-tsd-1c/', label: 'Обсудить учёт на ТСД для 1С' },
    relatedSlugs: ['palletnyy-uchet-tsd-1c-keys-2026', 'svoe-prilozhenie-tsd-ili-gotovoe-reshenie-2026', 'inventarizaciya-po-palletam-s-tsd-2026', 'http-servis-1c-dlya-prilozheniya-2026'],
  },
  flagship: {
    name: 'Заказы покупателей и план-факт на ТСД поверх 1С',
    slug: 'zakazy-pokupateley-plan-fakt-peremeshcheniya-tsd-keys-2026',
    type: 'platform', done: false, delivered: true,
    task: 'У оптовика паллетный учёт на терминалах уже работал, но заказы покупателей оставались в 1С отдельно от реальной отгрузки, а перемещения между складами нуждались в учёте плана и факта, в варианте без терминала и в россыпи.',
    solution: 'Расширение 1С 2.7.0 и приложение 1.8.0: заказ покупателя передаётся на терминал, палеты закрепляются за ним, после отгрузки 1С создаёт реализацию и меняет заказ по факту с пересчётом сумм и пределом превышения. Перемещения запоминают план и факт, есть вариант без терминала и отчёт «План и факт» с товаром в пути.',
    result: 'Версии переданы заказчику 23 декабря. Пройдены 25 наборов автотестов 1С и 204 теста приложения, четыре недочёта в экранах найдены просмотром и исправлены до сдачи. На живом терминале на складе версия ещё не запускалась, отзыва склада и согласия заказчика на условия следующего этапа пока нет.',
    stack: ['1С УТ', 'расширение 1С', 'HTTP-сервис', 'Flutter', 'Android', 'GS1-128'],
    en: {
      task: 'A wholesaler already used pallet tracking on data-collection terminals, but customer orders stayed in 1C separate from real shipments, and transfers between warehouses needed plan and fact tracking, a variant without a terminal and loose-box handling.',
      solution: 'A 1C extension 2.7.0 and an app 1.8.0: a customer order goes to the terminal, pallets are reserved for it, and after shipping 1C creates the sales document and adjusts the order to the actual weight with recalculated totals and an overage limit. Transfers store plan and fact, there is a variant without a terminal and a "Plan and fact" report with goods in transit.',
      result: 'The versions were handed to the customer on 23 December. 25 1C test suites and 204 app tests pass, and four flaws in the screens were found by eye and fixed before delivery. The version has not yet run on a live warehouse terminal, and there is no warehouse feedback or customer agreement on the next stage so far.',
    },
    es: {
      task: 'Un mayorista ya usaba el control de palés en terminales de captura de datos, pero los pedidos de clientes seguían en 1C separados del envío real, y los traslados entre almacenes necesitaban plan y hecho, una variante sin terminal y manejo de cajas sueltas.',
      solution: 'Una extensión de 1C 2.7.0 y una app 1.8.0: el pedido del cliente pasa al terminal, los palés se reservan para él y, tras el envío, 1C crea la venta y ajusta el pedido al peso real con totales recalculados y un límite de exceso. Los traslados guardan plan y hecho, hay una variante sin terminal y un informe «Plan y hecho» con mercancía en tránsito.',
      result: 'Las versiones se entregaron al cliente el 23 de diciembre. Pasan 25 conjuntos de pruebas de 1C y 204 pruebas de la app, y cuatro fallos en las pantallas se hallaron a ojo y se corrigieron antes de la entrega. La versión aún no se ha ejecutado en un terminal real del almacén, y por ahora no hay opinión del almacén ni acuerdo del cliente sobre la siguiente etapa.',
    },
  },
};
