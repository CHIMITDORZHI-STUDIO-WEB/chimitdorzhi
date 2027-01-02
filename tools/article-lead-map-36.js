// 02.01.2027: предложения под статьями про ИИ, камеры, время, топливо, мониторинг и накладные.
module.exports = () => {
  const o = (p, u, t, x, q, b) => ({ p, u, t, x, q, b });
  const map = {};
  const put = (prefix, p, u, t, x, q, b, regions) => regions.forEach((r) => { map[prefix + r + '-2027'] = o(p, u, t, x, q, b); });
  const six = ['v-irkutske', 'v-kyzyle', 'v-magadane', 'na-sahaline', 'na-kamchatke', 'v-kaliningrade'];
  put('ii-agent-dlya-biznesa-', 'ii-agent', '/predlozheniya/ii-agent-dlya-biznesa-kabinet/', 'Разберу ваши обращения', 'Посмотрю, откуда приходят вопросы и заявки, и скажу, что поручить агенту, а что оставить людям.', 'Чем занимаетесь, где пишут клиенты и сколько обращений в день', 'Обсудить агента', six);
  put('uchet-rabochego-vremeni-i-propuska-', 'avtomatizaciya-processov-i-dokumentov', '/predlozheniya/tabel-grafiki-smen/', 'Соберу учет смен', 'Посмотрю графики и то, чем люди отмечаются сейчас, и предложу доработку 1С, бота или свою программу.', 'Сколько людей и смен, есть ли проходная и какая программа', 'Обсудить учет', six);
  put('uchet-topliva-i-putevyh-listov-', 'avtomatizaciya-processov-i-dokumentov', '/predlozheniya/upravlenie-avtoparkom/', 'Сведу топливо и рейсы', 'Возьму ваш месяц: листы, чеки, карты и трекеры, и покажу, где теряются данные.', 'Сколько машин, как заправляетесь и есть ли трекеры', 'Разобрать учет', six);
  put('videoanalitika-i-raspoznavanie-lic-na-kamerah-', 'videoanalitika-na-gotovyh-modelyah', '/ceny/#p-videoanalitika-na-gotovyh-modelyah', 'Проверю ваши камеры на записи', 'Посмотрю ракурсы и пробную запись и скажу, что получится распознавать, а что нет.', 'Что нужно замечать, сколько камер и что это за объект', 'Проверить камеры', ['v-irkutske', 'na-sahaline', 'na-kamchatke']);
  put('videoanalitika-i-raspoznavanie-lic-na-kamerah-', 'videoanalitika-na-gotovyh-modelyah', '/predlozheniya/videoanalitika-riteyl/', 'Посчитаю, что дают ваши камеры', 'Посмотрю кадры и скажу, можно ли считать посетителей и очереди без перестановки камер.', 'Сколько точек и камер, что хотите узнать', 'Проверить камеры', ['v-kaliningrade']);
  put('monitoring-transporta-s-otchetami-', '1s-i-sayt-crm-bot', '/predlozheniya/svoy-gps-server-vmesto-abonentki/', 'Сделаю отчеты из ваших трекеров', 'Проверю, выгружаются ли данные, и соберу отчеты под ваши вопросы.', 'Сколько машин, какие трекеры и что хотите видеть', 'Обсудить отчеты', ['v-irkutske', 'na-sahaline', 'v-kaliningrade']);
  put('raspoznavanie-nakladnyh-i-schetov-', 'raspoznavanie-dokumentov', '/predlozheniya/ai-ocr-dokumentov/', 'Проверю на ваших накладных', 'Прогоню образцы без персональных данных и покажу, что читается и что сопоставилось с карточками.', 'Сколько документов в месяц и какая конфигурация 1С', 'Сделать пробу', ['v-irkutske', 'v-kaliningrade']);
  return map;
};
