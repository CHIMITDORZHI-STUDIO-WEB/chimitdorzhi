module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-storefront',
    title: 'Пекарня в Перу: штампы у покупателя и касса в телефоне кассира',
    metaTitle: 'Кейс: пекарня в Перу, касса штампов в телефоне',
    metaDescription: 'Электронные штампы для пекарни в Перу с двумя точками: карта в телефоне покупателя и касса значком на телефоне кассира. Что проверено и чего ещё нет.',
    excerpt: 'Покупатель открывает карту в телефоне, кассир запускает кассу значком, сканирует код и выдаёт подарок после пяти штампов. Выложено и открывается, боевым запуском пока не называю.',
    tags: ['кейс', 'пекарня', 'программа лояльности', 'PWA', 'касса в телефоне'],
    cta: { path: '/predlozheniya/programma-loyalnosti/', label: 'Карта лояльности и касса в телефоне' },
    relatedSlugs: ['peru-loyalty-keys-2026', 'tsifrovaya-karta-loyalnosti-pwa-keys-2026', 'karta-loyalnosti-v-telefone-bez-prilozheniya-2026', 'it-dlya-pekarni-konditerskoy-2026'],
  },
  flagship: {
    name: 'Пекарня в Перу: касса штампов на телефоне кассира',
    slug: 'kassa-v-telefone-kassira-pekarnya-peru-keys-2026',
    type: 'platform', done: true, delivered: true,
    task: 'Пекарне в Перу с двумя точками нужны электронные штампы: после пяти шестой хлеб в подарок. Касса должна работать на обычном телефоне у прилавка, открываться в одно касание и сразу показывать, что пора выдать подарок.',
    solution: 'Покупатель открывает карту в браузере телефона. Касса сделана как PWA со значком на экране: сканирует код, ставит штамп, после пяти показывает кнопку подарка. Кассир остаётся в системе 90 дней, при смене пароля или отключении сотрудника доступ обрывается сразу.',
    result: '15 декабря приложение открывается и выложено на рабочий сервер, проверки сервера проходят 218 из 218. Боевым запуском это пока не называю: свежих штампов от покупателей пекарни не видно, камера в режиме значка на живых телефонах не проверена.',
    stack: ['PWA', 'React', 'Python', 'PostgreSQL'],
    en: {
      task: 'A bakery in Peru with two shops needed electronic stamps: after five, the sixth loaf is free. The till had to run on an ordinary phone at the counter, open with one tap and show at once when a reward is due.',
      solution: 'The customer opens the card in the phone browser. The till is a PWA with an icon on the screen: it scans the code, adds a stamp and, after five, shows the reward button. The cashier stays signed in for 90 days, and access is cut at once if the password changes or the employee is disabled.',
      result: 'On 15 December the app opens and is deployed on the live server, and the server checks pass 218 of 218. I do not call it a live launch yet: there are no recent stamps from bakery customers, and the camera in icon mode has not been tested on real phones.',
    },
    es: {
      task: 'Una panadería en Perú con dos locales necesitaba sellos electrónicos: con cinco, el sexto pan es gratis. La caja debía funcionar en un teléfono corriente en el mostrador, abrirse con un toque y mostrar enseguida cuándo toca entregar el premio.',
      solution: 'El cliente abre su tarjeta en el navegador del teléfono. La caja es una PWA con icono en la pantalla: escanea el código, pone el sello y, al llegar a cinco, muestra el botón del premio. El cajero sigue conectado 90 días, y el acceso se corta al momento si cambia la contraseña o se desactiva al empleado.',
      result: 'El 15 de diciembre la aplicación se abre y está publicada en el servidor de producción, y las pruebas del servidor pasan 218 de 218. Todavía no lo llamo lanzamiento real: no se ven sellos recientes de clientes de la panadería y la cámara en modo icono no se ha probado en teléfonos reales.',
    },
  },
};
