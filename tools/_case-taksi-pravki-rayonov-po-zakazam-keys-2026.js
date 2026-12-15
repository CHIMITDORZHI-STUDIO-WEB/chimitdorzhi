module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-map-pin-area',
    title: 'Такси в районе города: районы и цены проверяю по настоящим заказам',
    metaTitle: 'Кейс: такси района, правки районов по заказам',
    metaDescription: 'Как после ошибок в районах такси я прогнал список улиц по 10 660 адресам из заказов и принял порядок: сначала сравнить было и стало, потом выкладывать.',
    excerpt: 'Цена такси зависит от района адреса. После ошибок в списке улиц я прогнал его по всем заказам за 30 дней, убрал лишние строки и принял порядок проверки перед правкой.',
    tags: ['кейс', 'такси', 'проверка по заказам', 'районы и цены', 'диспетчерская'],
    cta: { path: '/predlozheniya/sistema-dlya-taksi-rayona/', label: 'Своя система такси для таксопарка' },
    relatedSlugs: ['taksi-rayona-bot-pwa-predlozhenie-keys-2026', 'raspredelenie-zakazov-taksi-ochered-stoyanok-2026', 'svoe-taksi-bez-agregatora-max-2026', 'nagruzochnyy-test-pered-sezonom-skolko-zakazov-vyderzhit-sayt-i-bot-2026'],
  },
  flagship: {
    name: 'Такси района: проверка районов и цен по заказам',
    slug: 'taksi-pravki-rayonov-po-zakazam-keys-2026',
    type: 'platform', done: true, delivered: true,
    task: 'Цена поездки берётся из сетки «из района в район», поэтому ошибка в районе адреса сразу меняет сумму. После массовой заливки списка улиц в районах появились ошибки на настоящих заказах, а несколько проверочных адресов их не поймали.',
    solution: 'Исправил неверные строки и написал проверку: все адреса заказов за 30 дней идут через список «улица и район», ответ сравнивается с районом по карте и с названием района в тексте. Принял порядок на следующие правки: сначала по заказам сравнить, что было и что станет по району и цене, потом выкладывать.',
    result: 'Проверка прошла по 10 660 адресам из заказов, после неё убрал ещё четыре лишние строки, в списке 185. Система заказа работает. Полное сравнение «было и стало» с ценами применю на следующей правке: новых правок районов после 14 декабря не было.',
    stack: ['Node.js', 'PostgreSQL', 'OpenStreetMap', 'PWA'],
    en: {
      task: 'A trip price comes from a district-to-district price grid, so a wrong district for an address changes the fare at once. After a bulk upload of street names, district errors appeared in real orders, and a few test addresses had not caught them.',
      solution: 'I fixed the wrong lines and wrote a check: every address from the last 30 days of orders goes through the street-to-district list, and the answer is compared with the district on the map and the district named in the text. For later changes I set a rule: first compare before and after on real orders, by district and price, then deploy.',
      result: 'The check covered 10,660 addresses from orders, after which I removed four more extra lines, leaving 185. The ordering system is running. A full before and after comparison with prices will be applied at the next change, as districts have not been edited since 14 December.',
    },
    es: {
      task: 'El precio del viaje sale de una tabla de distrito a distrito, así que un distrito mal asignado cambia la tarifa al instante. Tras cargar de golpe una lista de calles aparecieron errores de distrito en pedidos reales, y unas pocas direcciones de prueba no los habían detectado.',
      solution: 'Corregí las líneas erróneas y escribí una comprobación: todas las direcciones de los pedidos de los últimos 30 días pasan por la lista de calle y distrito, y el resultado se compara con el distrito del mapa y con el que se nombra en el texto. Para los siguientes cambios fijé una regla: primero comparar en pedidos reales el antes y el después, por distrito y precio, y luego publicar.',
      result: 'La comprobación recorrió 10 660 direcciones de pedidos y después quité otras cuatro líneas sobrantes; quedan 185. El sistema de pedidos funciona. La comparación completa de antes y después con precios se aplicará en el próximo cambio, porque desde el 14 de diciembre no se han tocado los distritos.',
    },
  },
};
