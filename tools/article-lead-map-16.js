// 28.12.2026: статьи про виджеты, партия 5 (темы из Вордстата), своё предложение в каждой.
module.exports = () => {
  const o = (p, u, t, x, q, b) => ({ p, u, t, x, q, b });
  const list = {};
  const U = '/predlozheniya/programma-ucheta-na-zakaz/';
  Object.assign(list, {
  'vidzhet-max-na-sayt-2027': o('bot-v-messendzhere', '/predlozheniya/bot-dlya-biznesa/', 'Подключу MAX к вашему сайту', 'Сделаю бота в MAX или окно чата на сайте, ответы из которого менеджеры пишут прямо в MAX. Если хватит обычной кнопки, так и скажу.', 'Адрес сайта, кто отвечает клиентам и что они чаще спрашивают', 'Обсудить MAX'),
  'vidzhet-formy-zayavki-na-sayt-2027': o('kvizy-i-kalkulyatory-na-sayt', '/predlozheniya/programma-ucheta-na-zakaz/', 'Сделаю форму заявки под ваши правила', 'Соберу виджет с проверками и расчётом, с сохранением заявки на вашем сервере и отправкой в мессенджер и CRM.', 'На чём сделан сайт, какие поля нужны и куда слать заявки', 'Обсудить форму'),
  'vidzhet-na-ekran-telefona-dlya-prilozheniya-2027': o('razrabotka-po-chasam', '/services/mobile-apps/', 'Добавлю виджет в ваше приложение', 'Посмотрю исходный код и данные, скажу, что получится на Android и iPhone. Если хватит значка и уведомлений, так и скажу.', 'Что за приложение, есть ли код и что показать на виджете', 'Обсудить виджет'),
  });
  return list;
};
