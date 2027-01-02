// Предложение и короткая форма заявки внутри самых посещаемых статей.
// Имеет приоритет над article-offer-map.js. Ключ: slug статьи.
// p: id позиции прайса (prices-data.js) или готовая строка цены; t: заголовок; x: что сделаю;
// q: подсказка в поле «Задача»; u: страница услуги; note: уточнение к цене.
// Если t и x не заданы, берутся из блока blog-cta-internal самой статьи.
const PRICES = require('./prices-data.js');

const INSTALL = 'ustanovka-servisa-na-server';
const OS = '/predlozheniya/open-source-pod-klyuch/';
const MLM = { p: 'lending' };
const LLM = { p: `На одном компьютере ${PRICES.find((x) => x.id === INSTALL).priceRaw}, на сервере для команды ${PRICES.find((x) => x.id === 'svoy-ii-na-servere-kompanii').priceRaw}` };
const os = (t, x, q, u) => ({ p: INSTALL, t, x, q, u: u || OS });

const MAP = {
  // Сетевые компании: читают и партнёры, им предлагаем сайт
  'whieda-obzor-2026': MLM, 'greenleaf-obzor-2026': MLM, 'sibirskoe-zdorovie-obzor-2026': MLM, 'fohow-obzor-2026': MLM,
  'nl-international-obzor-2026': MLM, 'greenway-obzor-2026': MLM, 'm-international-obzor-2026': MLM, 'mlm-industrii-gde-rabotaet-2026': MLM,
  'oriflame-vs-sibirskoe-zdorovie-vs-faberlik-2026': { p: 'lending', u: '/predlozheniya/sayt-distributora/', t: 'Соберу личный сайт партнёру сетевой компании', x: 'Страница с вашим именем, продуктами и формой заявки. Обращения приходят вам в мессенджер, без обещаний дохода.', q: 'С какой компанией работаете и где сейчас ищете клиентов' },
  'kontent-plan-dlya-setevika-30-dney-2026': { p: 'ii-publikaciya-v-socseti' },

  // 1С, маркировка, обмены
  'token-chestnyy-znak-oshibka-400-uuid-2026': { p: 'markirovka-chestnyy-znak', u: '/predlozheniya/chestnyy-znak-markirovka/', t: 'Восстановлю обмен 1С с Честным знаком', x: 'Подключусь удалённо, найду, на каком шаге падает получение токена, настрою вход и проверю обмен на вашем документе. Если вы вернулись на JWT, заранее подготовлю переход на UUID.', q: 'Какая у вас программа 1С и версия, какой текст ошибки', b: 'Починить обмен' },
  'uskorenie-1c-postgresql': { p: 'razrabotka-po-chasam', u: '/services/devops/', t: 'Найду, почему тормозит ваша 1С на PostgreSQL', x: 'Проверю настройки базы, диски, память и тяжёлые запросы, исправлю то, что решается настройкой, и покажу замеры до и после.', q: 'Сколько пользователей, размер базы и что именно работает медленно', b: 'Ускорить 1С' },
  'integraciya-sayta-s-1c-2026': { p: '1s-i-sayt-crm-bot' },
  'vypiska-sberbanka-v-1s-ne-gruzitsya-sber-api-2026': { p: 'dorabotka-1s', u: '/services/accounting-automation/', t: 'Настрою загрузку выписки Сбербанка в 1С', x: 'Разберусь, почему выписка не грузится, настрою обмен с банком или загрузку файлом и проверю на ваших платежах.', q: 'Какая у вас 1С, как грузили выписку раньше и что пишет сейчас', b: 'Настроить выписку' },
  'obmen-zup-i-buhgalteriya-posle-obnovleniya-kd2-rib-2026': { p: 'dorabotka-1s', u: '/services/accounting-automation/', t: 'Починю обмен ЗУП и Бухгалтерии после обновления', x: 'Сделаю копию баз, найду причину сбоя в правилах обмена, исправлю и проведу контрольную выгрузку.', q: 'Версии ЗУП и Бухгалтерии, после какого обновления сломалось, текст ошибки', b: 'Починить обмен' },
  'palletnyy-uchet-1c-ut-11-5-2026': { p: 'mobilnoe-prilozhenie-s-1s', u: '/predlozheniya/palletnyy-uchet-na-tsd-1c/', t: 'Сделаю паллетный учёт на терминалах для вашей 1С', x: 'Приёмка, сборка и отгрузка паллетами на ТСД, данные сразу в 1С. Небольшие доработки УТ считаю по часам.', q: 'Какая у вас 1С, есть ли терминалы и сколько паллет в день' },

  // Свой ИИ
  'skolko-ram-dlya-lokalnogo-ii-2026': LLM, 'ollama-vs-lm-studio-2026': LLM, 'qwen-uncensored-lokalno-2026': LLM,
  'lokalnyy-llm-na-noutbuke-2026': { ...LLM, u: '/predlozheniya/privatnoe-ai-oblako/' }, 'kakoy-lokalnyy-llm-vybrat-2026': LLM,
  'strata-svoy-ii-na-igrovoy-videokarte-lokalnyy-api-2026': { ...LLM, u: '/predlozheniya/privatnoe-ai-oblako/', t: 'Поставлю свой ИИ на вашу видеокарту', x: 'Проверю, какую модель потянет ваше железо, установлю её и подключу к рабочим программам через API.', q: 'Какая видеокарта, сколько памяти и для чего нужна модель' },
  'lokalnyy-ii-na-slabom-noutbuke-2026': { ...LLM, u: '/predlozheniya/privatnoe-ai-oblako/', t: 'Настрою локальный ИИ под ваш компьютер', x: 'Подберу модель, которая не будет тормозить на вашем железе, установлю и покажу, как с ней работать. Если компьютер слабый, скажу об этом сразу.', q: 'Какой компьютер, сколько памяти и какие задачи' },
  'portativnyy-ii-na-fleshke-2026': { ...LLM, u: '/predlozheniya/privatnoe-ai-oblako/', t: 'Соберу переносной ИИ, который работает без интернета', x: 'Подготовлю накопитель с моделью и простым запуском, проверю на вашем компьютере и подключу ваши документы, если нужно.', q: 'На каких компьютерах запускать и для каких задач' },
  'besplatnye-ai-agenty-2026': { p: 'ii-konsultant', note: 'Агент с действиями в CRM и 1С от 150 000 ₽.' },
  'kak-sozdat-ai-agenta-2026': { p: 'ii-konsultant', t: 'Нужен агент без самостоятельной сборки?', x: 'Соберу агента под вашу задачу: сценарий, прототип, связь с CRM и мессенджерами, передача сложных случаев человеку.', q: 'Какую работу хотите отдать агенту', u: '/services/ai-agents/', note: 'Агент с действиями в CRM и 1С от 150 000 ₽.' },
  'rossiyskiy-ai-stack-2026': { p: 'ii-konsultant' },
  'ai-agent-vyzov-instrumentov-gigachat-2026': { p: 'ii-agent', u: '/services/ai-agents/', t: 'Соберу агента на GigaChat или YandexGPT под вашу задачу', x: 'Опишу инструменты, подключу CRM, 1С или базу, добавлю проверку действий и передачу человеку.', q: 'Что агент должен делать и с какими системами работать' },
  'dify-ai-prilozheniya-2026': os('Разверну Dify на вашем сервере', 'Поставлю платформу, подключу модель, загружу ваши документы и соберу первое рабочее приложение.', 'Какое приложение хотите собрать и где будет сервер'),
  'gemini-skills-svoy-assistent-bez-razrabotchika-2026': { p: 'ii-konsultant', u: '/services/ai-agents/', t: 'Настрою ассистента под вашу работу', x: 'Перенесу ваши инструкции, загружу документы и подключу ассистента к мессенджеру, чтобы им пользовалась вся команда.', q: 'Какую работу хотите передать ассистенту' },
  'whisperx-transkribaciya-rechi-2026': { p: INSTALL, note: 'Протоколы встреч с поручениями от 50 000 ₽.' },
  'moneyprinterturbo-ai-video-2026': { p: INSTALL },

  // Серверы и инфраструктура
  'sboy-dc-oblachnogo-provaydera-yandex-cloud-chto-delat-saytu-botu-crm-2026': { p: 'it-infrastruktura', u: '/services/devops/', t: 'Сделаю запасной вариант на случай сбоя провайдера', x: 'Настрою копии в другом месте, проверю восстановление и напишу план, что включать первым: сайт, бота или CRM.', q: 'Что у вас работает на сервере, у какого провайдера, есть ли копии', b: 'Защититься от сбоя' },
  'svoy-oblachnyy-disk-2026': { p: INSTALL },
  'svoy-vps-dlya-razrabotchika-2026': { p: INSTALL }, 'besplatnyy-vps-2026': { p: INSTALL },
  'pritunl-korporativnyy-vpn-2026': { p: INSTALL },
  'migraciya-na-astra-linux-2026': { p: 'perehod-na-rossiyskoe-po' },
  'stalwart-pochtovyy-server-2026': os('Подниму почтовый сервер компании на Stalwart', 'Настрою домен, SPF, DKIM и DMARC, заведу ящики, перенесу письма и проверю, что почта не попадает в спам.', 'Сколько ящиков и где почта сейчас'),
  'pangolin-bezopasnyy-dostup-k-servisam-2026': os('Настрою безопасный доступ к вашим внутренним сервисам', 'Поставлю Pangolin, закрою лишние порты и дам сотрудникам вход только туда, куда нужно.', 'К каким сервисам нужен доступ и сколько людей', '/services/secure-remote-access/'),
  'scanopy-avtomaticheskaya-shema-seti-ofisa-i-prilozheniy-2026': os('Сниму карту вашей сети и поставлю Scanopy', 'Покажу, что подключено в офисе, где слабые места и что устарело. Карта останется у вас и будет обновляться.', 'Сколько компьютеров и есть ли свой сервер', '/services/it-infrastructure/'),
  'yopass-odnorazovye-ssylki-dlya-paroley-klientam-2026': os('Поставлю Yopass на ваш домен', 'Пароли клиентам будут уходить ссылкой на один просмотр. Настрою сервер, HTTPS и покажу команде, как пользоваться.', 'Есть ли сервер и домен, сколько человек будет пользоваться'),
  'frigate-umnoe-videonablyudenie-2026': os('Настрою Frigate с вашими камерами', 'Подключу камеры, зоны и распознавание людей и машин, уведомления придут в мессенджер.', 'Сколько камер, какие модели и какой есть компьютер или сервер', '/services/computer-vision/'),
  'openwisp-upravlenie-wifi-2026': os('Настрою управление Wi-Fi и гостевую сеть', 'Поставлю OpenWISP, подключу точки доступа и вход для гостей с учётом требований к идентификации.', 'Сколько точек доступа, какие модели и где'),
  'srs-strim-server-2026': { p: INSTALL },
  'umami-analitika-bez-google-2026': os('Поставлю Umami на ваш сервер', 'Счётчик на своём домене, данные у вас. Настрою цели: заявки, звонки, клики в мессенджер.', 'Адрес сайта и что хотите считать'),

  // Готовые системы на своём сервере
  'snipe-it-uchet-orgtehniki-2026': { p: INSTALL }, 'bookstack-baza-znaniy-2026': { p: INSTALL }, 'redmine-upravlenie-proektami-2026': { p: INSTALL },
  'budibase-vnutrennie-prilozheniya-2026': os('Разверну Budibase и соберу первое приложение', 'Поставлю на ваш сервер, подключу базу или таблицы и настрою доступы. Приложение под ваш процесс считаю отдельно.', 'Какой процесс сейчас ведёте в таблицах'),
  'outline-baza-znaniy-2026': os('Разверну Outline на вашем сервере', 'Поставлю базу знаний, настрою вход сотрудникам и копии, перенесу документы из Notion или файлов.', 'Сколько сотрудников и где документы сейчас'),
  'wiki-js-korporativnaya-wiki-2026': os('Разверну Wiki.js на вашем сервере', 'Настрою разделы, права и резервные копии, перенесу первые документы.', 'Сколько сотрудников и где документы сейчас'),
  'inventree-skladskoy-uchet-2026': os('Разверну InvenTree под ваш склад', 'Поставлю систему, загружу номенклатуру из таблицы, настрою места хранения и печать этикеток.', 'Сколько позиций и как ведёте учёт сейчас'),
  'espocrm-besplatnaya-crm-2026': os('Разверну EspoCRM и настрою под ваши продажи', 'Поставлю на ваш сервер, заведу этапы сделок и сотрудников, перенесу клиентов из таблицы.', 'Сколько менеджеров и где клиенты сейчас'),
  'plane-upravlenie-proektami-2026': os('Разверну Plane для вашей команды', 'Поставлю на ваш сервер, настрою проекты и роли, перенесу задачи из Jira, Trello или таблиц.', 'Сколько человек и где задачи сейчас'),
  'mattermost-korporativnyy-messenger-2026': os('Разверну Mattermost для вашей компании', 'Поставлю мессенджер на ваш сервер, заведу сотрудников и каналы, настрою телефоны и копии.', 'Сколько сотрудников и чем пользуетесь сейчас'),
  'medusa-headless-magazin-2026': { p: 'internet-magazin', u: '/services/web-development/', t: 'Соберу интернет-магазин на Medusa', x: 'Витрина, корзина, оплата, доставка и обмен с учётом. Магазин остаётся на вашем сервере.', q: 'Что продаёте, сколько товаров и есть ли сайт сейчас' },
  'h5p-interaktivnye-uroki-2026': { p: INSTALL },

  // Закон
  'kak-pomechat-instagram-whatsapp-meta-na-sayte-2026': { p: 'audit-sayta-po-152-fz', u: '/services/rkn-audit/', t: 'Проверю ваш сайт и расставлю пометки за вас', x: 'Найду упоминания и ссылки на Instagram, WhatsApp и Facebook, заодно проверю формы, cookie и политику. Пришлю список с исправлениями.', q: 'Адрес вашего сайта', b: 'Проверить сайт' },
  '152-fz-dlya-psihologa-2026': { p: 'privedenie-v-poryadok-po-152-fz', note: 'Только проверка от 15 000 ₽.' },
  'cookie-banner-zakon': { p: 'privedenie-v-poryadok-po-152-fz', note: 'Только проверка от 15 000 ₽.' },
  'audit-152-fz-2026': { p: 'audit-sayta-po-152-fz', u: '/services/rkn-audit/', t: 'Проведу аудит вашего сайта по 152-ФЗ', x: 'Проверю формы, cookie, счётчики, политику и согласия, пришлю список нарушений с тем, как исправить каждое.', q: 'Адрес сайта и какие данные собираете', note: 'Исправление с документами от 30 000 ₽.', b: 'Проверить сайт' },
  'sayt-medicinskoy-kliniki-trebovaniya-zakona-2026': { p: 'audit-sayta-po-152-fz', u: '/services/clinics-digitalization/', t: 'Проверю сайт вашей клиники на обязательные сведения', x: 'Сверю сайт с требованиями к медицинским организациям и 152-ФЗ, пришлю список, чего не хватает, и могу всё добавить.', q: 'Адрес сайта клиники', note: 'Приведение в порядок от 30 000 ₽.', b: 'Проверить сайт' },

  // Безопасность
  'php-kriticheskaya-uyazvimost-naydena-ii-chto-proverit-vladeltsu-sayta-2026': { p: 'razrabotka-po-chasam', u: '/services/cybersecurity/', t: 'Проверю ваш сайт и обновлю PHP', x: 'Посмотрю версию, сделаю копию, обновлю и проверю, что сайт, формы и админка работают.', q: 'Адрес сайта и на чём он сделан', b: 'Проверить сайт' },
  'socialnaya-inzheneriya-kak-obmanyvayut-2027': { p: 'kiberbezopasnost', u: '/services/cybersecurity/', t: 'Проверю, как легко обмануть вашу компанию', x: 'Разберу доступы, почту и порядок оплаты счетов, составлю правила для сотрудников и настрою двухфакторный вход.', q: 'Сколько сотрудников и были ли попытки обмана' },
  'osint-freymvork-2026': { p: 'monitoring-cen-konkurentov' },
  'besplatnye-osint-instrumenty-2026': { p: 'monitoring-cen-konkurentov', u: '/predlozheniya/ai-monitoring-riskov/', t: 'Настрою проверку и мониторинг по открытым источникам', x: 'Соберу отслеживание бренда, контрагентов и утечек по законно доступным данным, сообщения придут в мессенджер.', q: 'Что нужно проверять или отслеживать' },

  // MAX, Telegram, боты
  'kontent-plan-max-kanala-2027': { p: 'ii-publikaciya-v-socseti' },
  'max-dlya-shkol-detsadov-2026': { p: 'bot-v-messendzhere' }, 'chto-novogo-v-max-2026': { p: 'bot-v-messendzhere' },
  'ai-bot-v-max-gigachat-yandexgpt-2026': { p: 'ii-konsultant' }, 'zarabotok-na-chat-botah-dlya-biznesa-2026': { p: 'bot-v-messendzhere' },
  'max-mini-apps-2026': { p: 'mini-prilozhenie-v-messendzhere', u: '/predlozheniya/max-mini-app-pod-klyuch/', t: 'Сделаю мини-приложение в MAX под ваш бизнес', x: 'Каталог, запись или кабинет клиента прямо в мессенджере. Если хватит бота, скажу сразу: он от 30 000 ₽.', q: 'Чем занимаетесь и что клиент должен делать в приложении' },
  'mini-app-v-max-dlya-biznesa-2026': { p: 'mini-prilozhenie-v-messendzhere', note: 'Если хватит бота, он от 30 000 ₽.' },
  'kak-ustanovit-max-bez-google-play-2026': { p: 'bot-v-messendzhere' },
  'kommentarii-v-kanalah-max-2026': { p: 'bot-v-messendzhere', u: '/development/max-bots/', t: 'Настрою канал в MAX: комментарии, бот, заявки', x: 'Включу обсуждения, поставлю бота для заявок и защиты от спама, свяжу канал с вашими продажами.', q: 'Ссылка на канал и чего от него хотите' },
  'telegram-mini-app-obyazatelnaya-domennaya-zashchita-chto-proverit-2026': { p: 'razrabotka-po-chasam', u: '/development/telegram-mini-apps/', t: 'Проверю ваше мини-приложение в Telegram', x: 'Проверю домен, вход и ссылки, исправлю то, что перестало открываться, и протестирую на телефонах.', q: 'Ссылка на бота или приложение и что не работает', b: 'Проверить приложение' },
  'zakrytyy-klub-po-podpiske-2026': { p: 'bot-dlya-biznesa' },
  'avtovydacha-cifrovogo-tovara-posle-oplaty-tilda-yukassa-2026': { p: 'priem-platezhey', u: '/predlozheniya/magazin-cifrovyh-tovarov/', t: 'Настрою автовыдачу товара после оплаты', x: 'Свяжу Tilda и ЮKassa, покупатель получит файл или доступ сразу после оплаты, а вы уведомление и чек.', q: 'Что продаёте и на чём сделан сайт', b: 'Настроить автовыдачу' },
  'email-push-rassylki-rf-2026': { p: 'email-i-sms-rassylki', u: '/services/digital-marketing/', t: 'Настрою рассылки по вашей базе', x: 'Подключу российский сервис, настрою домен, согласия и первые цепочки писем, проверю, что письма доходят.', q: 'Сколько адресов в базе и чем рассылали раньше' },
  'karta-loyalnosti-kak-igra-2026': { p: 'programma-loyalnosti-i-partnerka' },
  'nfc-tablichka-dlya-otzyvov-2026': { p: 'kvizy-i-kalkulyatory-na-sayt', u: '/predlozheniya/nps-obratnaya-svyaz/', t: 'Сделаю страницу отзывов под NFC-таблички и QR', x: 'Гость касается таблички и выбирает, где оставить отзыв: Яндекс Карты, 2ГИС или сообщение лично вам.', q: 'Сколько точек и на каких картах вы есть' },

  // Отраслевые
  'skolko-zarabatyvaet-shinomontazh-2026': { p: 'onlayn-zapis-i-bronirovanie', note: 'Начать можно с бота для записи от 30 000 ₽.' },
  'skolko-zarabatyvaet-produktovyy-magazin-2026': { p: 'moysklad-evotor-i-drugie-uchetnye-sistemy', u: '/services/business-automation/', t: 'Настрою учёт и кассу для вашего магазина', x: 'Остатки, списания, сроки годности и маркировка в одной системе, отчёт по марже каждый день в телефон.', q: 'Сколько точек, какая касса и чем ведёте учёт' },
  'cifrovizaciya-snt-tszh-2026': { p: 'bot-dlya-biznesa' },
  'proverka-avto-iz-kitaya-po-vin-istoriya-probeg-2026': { p: 'proverka-avto-po-vin', u: '/services/china-it/', t: 'Встрою проверку авто по VIN в ваш сайт или бот', x: 'Клиент вводит VIN и получает отчёт, а вы контакт и заявку. Для компаний, которые возят и продают машины.', q: 'Есть ли сайт или бот и сколько машин в месяц' },
  'kak-otkryt-punkt-vydachi-zakazov-marketpleysa-s-nulya-2026': { p: 'bot-v-messendzhere', u: '/predlozheniya/sistema-sovmestnyh-zakupok-i-pvz/', t: 'Настрою бота для вашего пункта выдачи', x: 'Напоминания о заказах, ответы на частые вопросы и график смен в MAX или Telegram.', q: 'Сколько пунктов и что отнимает больше всего времени' },
  'gruzoperevozki-i-pereezdy-na-gazeli-s-nulya-zayavki-strahovanie-2026': { p: 'lending', u: '/predlozheniya/gruzoperevozki-pereezdy/', t: 'Сделаю сайт с расчётом переезда и заявками', x: 'Клиент считает стоимость по адресам и грузу, заявка сразу приходит вам в мессенджер.', q: 'Город, сколько машин и откуда заказы сейчас' },
  'granty-podderzhka-biznesa-buryatiya-2026': { p: 'it-proekt-pod-grant', u: '/services/it-grants/', t: 'Подготовлю ИТ-проект под грант', x: 'Опишу решение, этапы и смету для заявки, сделаю прототип, который можно показать комиссии. Победу обещать не могу.', q: 'Какой проект и на какой конкурс подаёте' },
  'granty-podderzhka-biznesa-zabaykalye-2026': { p: 'it-proekt-pod-grant', u: '/services/it-grants/', t: 'Подготовлю ИТ-проект под грант', x: 'Опишу решение, этапы и смету для заявки, сделаю прототип, который можно показать комиссии. Победу обещать не могу.', q: 'Какой проект и на какой конкурс подаёте' },
  'chernaya-pyatnica-novyy-god-chek-list-na-8-nedel-dlya-magazina-2026': { p: 'razrabotka-po-chasam', u: '/services/web-development/', t: 'Подготовлю ваш магазин к следующей распродаже', x: 'Проверю скорость, корзину, оплату и остатки, исправлю то, из-за чего теряются заказы.', q: 'Адрес магазина и что не устраивает сейчас' },
  'obyavlennaya-cennost-i-pretenziya-sdek-kak-vernut-dengi-za-poteryu-2026': { p: 'avtomatizaciya-processov-i-dokumentov', u: '/services/logistics-automation/', t: 'Свяжу ваш магазин со СДЭК и поставлю контроль посылок', x: 'Накладные создаются сами с правильной объявленной ценностью, о зависшей или потерянной посылке приходит сообщение.', q: 'Сколько отправлений в месяц и на чём работает магазин' },
  'svoy-magazin-vs-wildberries-ozon-2026': { p: 'internet-magazin', u: '/services/web-development/', t: 'Сделаю свой интернет-магазин рядом с маркетплейсами', x: 'Каталог, оплата, доставка и общие остатки с Wildberries и Ozon. Сначала посчитаем, окупится ли он у вас.', q: 'Что продаёте, сколько товаров и средний чек' },
  'live-commerce-rf-2026': { p: 'от 250 000 ₽', u: '/development/marketplaces/', t: 'Запущу для вас продажи в прямом эфире', x: 'Подберу площадки и оборудование, напишу сценарий, обучу команду и проведу первые эфиры вместе с вами.', q: 'Что продаёте и были ли уже эфиры' }, 'kibertirniry-organizaciya-2026': { p: 'от 500 000 ₽', q: 'Город, дата, игра и сколько участников' }, 'sponsorstvo-kibersport-streaming-2026': { p: 'от 100 000 ₽', q: 'Какая команда, канал или турнир и сколько аудитории' },

  // Управление и кругозор
  'raci-matrica-2026': { p: 'opisanie-processov-i-reglamenty', u: '/services/operations-efficiency/', t: 'Разложу ваши процессы по ролям и перенесу в систему', x: 'Соберу матрицу ответственности, регламенты и настрою задачи так, чтобы было видно, кто за что отвечает.', q: 'Сколько человек в команде и где теряются задачи' },
  'customer-journey-map-cjm-2026': { p: 'ux-audit-s-zamerami', u: '/services/web-development/', t: 'Найду, где клиенты уходят с вашего сайта', x: 'Пройду путь покупателя по вашему сайту или боту, покажу места, где теряются заявки, и предложу исправления.', q: 'Адрес сайта и откуда приходят клиенты' },
  'mentalnye-modeli-2026': { p: 'analitika', u: '/services/business-analytics-unit-economics/', t: 'Соберу цифры бизнеса в один отчёт', x: 'Выручка, маржа и заявки из 1С, CRM и рекламы на одном экране, чтобы решать по данным.', q: 'Где сейчас лежат цифры и каких не хватает' },
  'biznes-plan-2026-shablon': { p: 'lending', u: '/predlozheniya/prototip-poc-investor/', t: 'Сделаю первую версию вашего проекта', x: 'Сайт, бот или прототип, чтобы проверить спрос до больших вложений и показать инвестору.', q: 'Какая идея и что уже есть' },
};

Object.assign(MAP, require('./article-lead-map-2.js')({ os, MLM, LLM }));

Object.assign(MAP, require('./article-lead-map-3.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-4.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-5.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-6.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-7.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-8.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-9.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-10.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-11.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-12.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-13.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-14.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-15.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-16.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-17.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-18.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-19.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-20.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-21.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-22.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-23.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-24.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-25.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-26.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-27.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-28.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-29.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-30.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-31.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-regiony.js')());
Object.assign(MAP, require('./article-lead-map-regiony-dfo.js')());
Object.assign(MAP, require('./article-lead-map-chukotka.js')());
Object.assign(MAP, require('./article-lead-map-regiony-sibir.js')());
Object.assign(MAP, require('./article-lead-map-goroda.js')());
Object.assign(MAP, require('./article-lead-map-goroda2.js')());
Object.assign(MAP, require('./article-lead-map-kaliningrad.js')());
Object.assign(MAP, require('./article-lead-map-sfo.js')());
Object.assign(MAP, require('./article-lead-map-rf1.js')());
Object.assign(MAP, require('./article-lead-map-rf2.js')());
Object.assign(MAP, require('./article-lead-map-rf3.js')());
Object.assign(MAP, require('./article-lead-map-rf8.js')());
Object.assign(MAP, require('./article-lead-map-32.js')());
Object.assign(MAP, require('./article-lead-map-33.js')());
Object.assign(MAP, require('./article-lead-map-34.js')());
Object.assign(MAP, require('./article-lead-map-35.js')());
Object.assign(MAP, require('./article-lead-map-36.js')());
Object.assign(MAP, require('./article-lead-map-37.js')());
Object.assign(MAP, require('./article-lead-map-38.js')());
Object.assign(MAP, require('./article-lead-map-39.js')());
Object.assign(MAP, require('./article-lead-map-40.js')());
Object.assign(MAP, require('./article-lead-map-etrn-markirovka.js')());
Object.assign(MAP, require('./article-lead-map-ai-dodelka.js')({ os, LLM }));
Object.assign(MAP, require('./article-lead-map-ai-dodelka2.js')({ os, LLM }));
const priceOf = (p) => {
  if (/₽/.test(p)) return p;
  const it = PRICES.find((x) => x.id === p);
  if (!it) throw new Error('article-lead-map: нет позиции прайса ' + p);
  return it.priceRaw;
};
const { matchOffer } = require('./article-offer-map.js');
const { AUTO, REFINE } = require('./article-lead-auto.js');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const CTA_RE = /<div class="blog-cta-internal">[\s\S]*?<\/div>\s*<\/div>/;

// Своё предложение статьи, а если его нет, общее по теме из article-offer-map.js. Без темы null.
function autoEntry(a) {
  const r = matchOffer(a);
  if (!r) return null;
  const c = (a.contentHtml.match(CTA_RE) || [''])[0];
  const p = ((c.match(/<p>([\s\S]*?)<\/p>/) || [])[1] || '').trim();
  const own = /<strong>/.test(c) && p && !/^(?:Напишите|Начать можно)|Начать просто|Опишите в|Бесплатно/.test(p);
  const w = AUTO[r.id];
  if (!w) throw new Error('article-lead-auto: нет текста для темы ' + r.id);
  const t = a.title.toLowerCase().replace(/ё/g, 'е');
  const f = own ? null : REFINE.find((x) => x.from.includes(r.id) && x.re.test(t));
  if (f) return { p: f.p, u: f.u, t: f.w[0], x: f.w[1], q: f.w[2], b: f.w[3] };
  return own ? { p: r.price, u: r.url, b: w[3] } : { p: r.price, u: r.url, t: w[0], x: w[1], q: w[2], b: w[3], caseSlug: r.caseSlug };
}
// Книги и общий кругозор: высокая цена «от» отпугивает, там почасовая работа.
const SOFT = new Set(["nds-i-elektronnye-scheta-v-oae-e-invoicing-2026", "vyplaty-partneram-i-referalam-uchet-sroki-nalogi-2026", "skladskoy-uchet-v-tablice-poka-rano-dlya-1s-kogda-perehodit-2026", "odin-bot-v-telegram-i-max-chto-obshchee-i-chto-raznoe-2026", "bot-peredaet-dialog-cheloveku-operator-istoriya-2026", "svoya-platforma-obucheniya-vmesto-getcourse-kogda-nuzhna-2026", "perenos-klientskoy-bazy-iz-excel-v-crm-bez-dublirovaniya-2026", "kto-chto-vidit-v-prilozhenii-roli-i-prava-dlya-biznesa-2026", "ezhednevnyy-otchet-prorabov-v-messendzhere-format-foto-2026", "akty-i-ispolnitelnaya-dokumentaciya-na-obekte-kak-ne-teryat-2026", "intervyu-s-klientami-do-razrabotki-10-voprosov-2026", "kak-ne-stat-zalozhnikom-podryadchika-dostupy-repozitoriy-dokumentaciya-2026", "montazh-kondicionerov-s-nulya-dopuski-garantiya-zayavki-2026", "organizator-svadeb-i-meropriyatiy-s-nulya-dogovor-smeta-predoplaty-2026", "dostavka-domashnih-obedov-v-ofisy-s-nulya-sanitariya-predzakaz-marshruty-2026", "grooming-salon-i-zoogostinica-s-nulya-dogovor-veterinarnye-pravila-zapis-2026", "masterskaya-remonta-tehniki-odezhdy-obuvi-s-nulya-priem-garantii-2026", "domashnyaya-konditerskaya-s-nulya-zakonno-zakazy-predoplata-2026", "mini-sklad-hraneniya-s-nulya-boksy-dogovor-ohrana-2026", "avtomoyka-samoobsluzhivaniya-s-nulya-uchastok-oborudovanie-razresheniya-2026", "nishevyy-internet-magazin-bez-sklada-s-nulya-2026", "klining-s-nulya-brigady-zakazy-akty-2026", "prokat-i-arenda-oborudovaniya-s-nulya-zalog-dogovory-uchet-2026", "kofe-s-soboy-mini-tochka-s-nulya-2026", "kak-vybrat-nishu-i-proverit-ideyu-za-2-nedeli-do-vlozheniy-2026", "ii-audit-processov-tri-dorogie-rutiny-2026", "kak-vernut-domen-u-razrabotchika-2026", "contagious-berger-2027", "getting-to-yes-fisher-yuri-2027", "high-output-management-grouv-2027", "scaling-up-harnish-2027", "crossing-the-chasm-mur-2027", "traction-eos-uikman-2027", "start-with-why-sinek-2027", "positioning-rays-traut-2027", "nudge-taler-2027", "circle-of-competence-baffet-2027", "tuckman-model-komandy-2027", "metod-ayvi-li-2027", "margin-of-safety-baffet-2027", "ooda-petlya-boyda-2027", "cynefin-framework-2027", "value-proposition-canvas-2027", "vrio-analiz-2027", "konkurentnaya-strategiya-porter-2026", "na-kryuchke-eyal-2026", "strategiya-golubogo-okeana-kim-2026", "antihrupkost-taleb-2026", "okr-izmeryayte-vazhnoe-dorr-2026", "lin-startap-ris-2026", "dao-toyota-layker-2026", "cel-goldratt-2026", "piramida-minto-2026", "dumay-i-bogatey-hill-2026", "marketing-ot-a-do-ya-kotler-2026", "ne-zastavlyayte-menya-dumat-krug-2026", "dogovoritsya-mozhno-obo-vsyom-kennedi-2026", "45-tatuirovok-menedzhera-batyrev-2026", "pyat-porokov-komandy-lensioni-2026", "fioletovaya-korova-godin-2026", "profit-first-mikalovic-2026", "sdelano-v-amerike-uolton-2026", "e-myth-gerber-2026", "pishi-sokrashchay-ilyahov-2026", "drayv-pink-2026", "nikogda-ne-eshte-v-odinochku-ferracci-2026", "kak-zavoyovyvat-druzey-karnegi-2026", "dostavlyaya-schaste-shey-zappos-2026", "klienty-na-vsyu-zhizn-syuell-2026", "psihologiya-vliyaniya-chaldini-2026", "nikogda-ne-delite-raznicu-voss-2026", "spin-prodazhi-rekhem-2026", "dilemma-innovatora-kristensen-2026", "ot-horoshego-k-velikomu-kollinz-2026", "dumay-medlenno-reshay-bystro-kaneman-2026", "7-navykov-kovi-kratko-2026", "essencializm-makkeon-kratko-2026", "atomnye-privychki-klir-kratko-2026", "kategoriynyy-dizayn-dominirovanie-v-nishe-2026", "kak-prinimat-resheniya-chast-3-2026", "7-powers-istochniki-preimushchestva-2026", "bullseye-vybor-kanalov-2026", "flywheel-mahovik-rosta-2026", "mentalnye-modeli-dlya-resheniy-2026", "calm-tech-spokoynyy-interfeys-2026", "bowtie-funnel-galstuk-babochka-2026", "peak-end-rule-2026", "hook-model-petlya-privychki-2026", "fogg-behavior-model-2026", "see-think-do-care-2026", "consumer-decision-journey-mckinsey-2026", "zmot-moment-istiny-2026", "sayd-hasl-pravilo-90-dney-2026", "situacionnaya-model-klienta-2026", "klyuchevoy-chelovek-vliyaniya-kpi-2026", "pravilo-7-11-4-zapominaemost-brenda-2026", "zakon-gudharta-2026", "sistemnoe-myshlenie-2026", "myshlenie-ot-pervyh-principov-2026", "kogortnyy-analiz-2026", "podpiska-mrr-arr-2026", "cifrovoy-minimalizm-2026", "setevoy-effekt-effekt-masshtaba-2026", "raundy-investiciy-seed-a-b-c-2026", "capex-opex-prostymi-slovami-2026", "b2b-b2c-b2g-raznica-2026", "radikalnaya-pryamota-radical-candor-2026", "aktivnoe-slushanie-2026", "rentabelnost-ros-roa-roe-2026", "ottok-uderzhanie-churn-retention-2026", "ebitda-prostymi-slovami-2026", "rice-ice-prioritizaciya-2026", "diagramma-isikavy-2026", "pdca-cikl-deminga-2026", "motivaciya-maslou-gercberg-2026", "effekt-danninga-kryugera-2026", "kognitivnye-iskazheniya-2026", "konversiya-cr-voronka-2026", "pest-pestel-analiz-2026", "matrica-bcg-2026", "metod-feynmana-2026", "energomenedzhment-2026", "sostoyanie-potoka-flow-2026", "myshlenie-rosta-growth-mindset-2026", "roi-romi-2026", "teoriya-ogranicheniy-toc-2026", "lean-canvas-2026", "personal-crm-lichnaya-crm-2026", "digital-gardens-cifrovye-sady-2026", "slow-productivity-medlennaya-produktivnost-2026", "working-backwards-prfaq-amazon-2026", "async-first-asinhronnaya-rabota-2026", "product-led-growth-plg-2026", "continuous-discovery-opportunity-solution-tree-2026", "wardley-mapping-kartirovanie-2026", "metod-5-pochemu-koren-problemy-2026", "kak-nauchitsya-govorit-net-assertivnost-2026", "finansovaya-gramotnost-s-chego-nachat-2026", "zakon-parkinsona-2026", "taym-bloking-planirovanie-2026", "glubokaya-rabota-deep-work-2026", "metod-syesh-lyagushku-2026", "lean-startup-mvp-zapusk-2026", "diagramma-ganta-planirovanie-proekta-2026", "jobs-to-be-done-jtbd-2026", "dizayn-myshlenie-design-thinking-2026", "berezhlivoe-proizvodstvo-lean-kaizen-2026", "kriticheskoe-myshlenie-2026", "intellekt-karty-mind-map-2026", "taym-menedzhment-12-tehnik-2026", "swot-analiz-prostymi-slovami-2026", "kak-puteshestvovat-deshevle-2026"]);
const DEAR = ['veb-servis-ili-saas', 'marketpleys-ili-agregator', 'crm-pod-process'];
for (const slug of SOFT) if (MAP[slug] && DEAR.includes(MAP[slug].p)) MAP[slug] = { ...MAP[slug], p: 'razrabotka-po-chasam' };
for (const slug of Object.keys(MAP)) if (MAP[slug].p === 'pilot-za-3-dnya') MAP[slug] = { ...MAP[slug], p: 'razrabotka-po-chasam' };

function leadFor(a) {
  const m = MAP[a.slug] || autoEntry(a);
  if (!m) return null;
  const own = (a.contentHtml.match(CTA_RE) || [''])[0];
  const text = (re) => ((own.match(re) || [])[1] || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim();
  const ownP = text(/<p>([\s\S]*?)<\/p>/);
  const ask = ownP.match(/(?:Напишите в Telegram,?|Начать можно с сообщения в Telegram)\s*([^.]*)/);
  const ownUrl = ((own.match(/href="(?:https:\/\/chimitdorzhi\.tech)?(\/[^"]+)"/) || [])[1]);
  const o = {
    title: (m.t || text(/<strong>([\s\S]*?)<\/strong>/)).replace(/\.\s*От [\d ]+₽$/, ''),
    text: m.x || ownP.replace(/\s*(?:Напишите в Telegram|Начать можно с сообщения в Telegram)[\s\S]*$/, ''),
    ask: m.q || (m.t ? '' : cap((ask && ask[1].replace(/, и я .*$/, '').trim()) || '')) || 'Коротко: что нужно сделать и к какому сроку',
    price: priceOf(m.p), note: m.note || '', url: m.u || ownUrl, btn: m.b || 'Оставить заявку', caseSlug: m.caseSlug,
  };
  if (!o.title || !o.text || !o.url) throw new Error('article-lead-map: неполное предложение ' + a.slug);
  return o;
}

module.exports = { leadFor, CTA_RE, MAP };
