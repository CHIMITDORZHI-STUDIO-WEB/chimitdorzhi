// 28.12.2026: статьи «программа для …», партия 2 (темы из Вордстата), своё предложение в каждой.
module.exports = () => {
  const o = (p, u, t, x, q, b) => ({ p, u, t, x, q, b });
  const list = {};
  const U = '/predlozheniya/programma-ucheta-na-zakaz/';
  Object.assign(list, {
  'programma-dlya-sostavleniya-aktov-2027': o('avtomatizaciya-processov-i-dokumentov', '/predlozheniya/programma-ucheta-na-zakaz/', 'Соберу акты из ваших заявок и заказов', 'Работу отмечают один раз, акт формируется по вашему шаблону, вы видите неподписанные. Бухгалтерию оставляем, связываем с ней.', 'Какие акты, сколько в месяц и где сейчас отмечаете работу', 'Обсудить акты'),
  'programma-dlya-sostavleniya-grafika-raboty-2027': o('avtomatizaciya-processov-i-dokumentov', '/predlozheniya/tabel-grafiki-smen/', 'Сделаю график смен с заменами и проверками', 'Шаблоны режимов, замены с подтверждением, подсчет часов и уведомления сотрудникам. Начнем с одной точки.', 'Сколько людей и точек, какие режимы и в чем график сейчас', 'Обсудить график'),
  'programma-dlya-rascheta-stoimosti-2027': o('kvizy-i-kalkulyatory-na-sayt', '/predlozheniya/programma-ucheta-na-zakaz/', 'Сделаю расчет стоимости по вашим расценкам', 'Калькулятор на сайт или расчет для менеджеров с расшифровкой и историей. Если хватит конструктора, так и скажу.', 'Что считаете, от чего зависит цена и кто будет считать', 'Обсудить расчет'),
  'programma-dlya-sostavleniya-raspisaniya-2027': o('bot-v-messendzhere', '/predlozheniya/programma-ucheta-na-zakaz/', 'Наведу порядок в расписании и напоминаниях', 'Добавлю к вашему сервису бота с напоминаниями и переносами или соберу свое расписание с проверкой накладок.', 'Какие занятия или услуги, сколько кабинетов и что сейчас путается', 'Обсудить расписание'),
  'programma-dlya-sostavleniya-otchetov-2027': o('otchety-dlya-sobstvennika', '/predlozheniya/programma-ucheta-na-zakaz/', 'Соберу отчет, который приходит сам', 'Разберу ваши источники и правила расчета и настрою отчет по расписанию. Начнем с одного, самого трудоемкого.', 'Какой отчет собираете, откуда цифры и кому он нужен', 'Обсудить отчеты'),
  });
  Object.assign(list, {
  'programma-dlya-sostavleniya-dogovorov-2027': o('avtomatizaciya-processov-i-dokumentov', '/predlozheniya/upravlenie-dogovorami-clm/', 'Соберу договоры из карточки клиента', 'Разберу ваш шаблон, вынесу переменные поля в карточку и соберу выпуск договора с номером и приложениями.', 'Какие договоры составляете, что в них меняется и где лежат реквизиты клиентов', 'Обсудить договоры'),
  'programma-dlya-rascheta-premiy-2027': o('avtomatizaciya-processov-i-dokumentov', '/predlozheniya/programma-ucheta-na-zakaz/', 'Посчитаю премии по вашим правилам', 'Разберу положение о премировании, источники фактов и соберу расчет с расшифровкой для каждого сотрудника.', 'За что платите премию, сколько сотрудников и где лежат данные о работе', 'Обсудить расчет премий'),
  'programma-dlya-sostavleniya-tehnologicheskih-kart-2027': o('avtomatizaciya-processov-i-dokumentov', '/predlozheniya/programma-ucheta-na-zakaz/', 'Переведу технологические карты из файлов в программу', 'Заведу сырье и составы, настрою пересчет на партию, версии карт и печать вашего бланка.', 'Кухня или цех, сколько карт, чем пользуетесь сейчас и что считается дольше всего', 'Обсудить техкарты'),
  'programma-dlya-kontrolya-kachestva-2027': o('bot-v-messendzhere', '/predlozheniya/programma-ucheta-na-zakaz/', 'Соберу проверки с фото под ваш список', 'Переложу ваш список проверки в бота: фото нарушения, сообщение ответственному и отметка об исправлении.', 'Что и где проверяете, кто исправляет замечания и есть ли на месте связь', 'Обсудить проверки'),
  'programma-dlya-kontrolya-ispolneniya-2027': o('bot-v-messendzhere', '/predlozheniya/programma-ucheta-na-zakaz/', 'Настрою контроль поручений с напоминаниями', 'Соберу путь поручения: ответственный, срок, напоминания и приемка результата в привычном мессенджере.', 'Кто ставит поручения, сколько исполнителей и где задачи теряются сейчас', 'Обсудить поручения'),
  });
  return list;
};
