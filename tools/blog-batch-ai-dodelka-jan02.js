// 02.01.2027: статьи под услугу «Доделаем проект, собранный с ИИ».
const C = (s) => require('./blog-content-' + s + '.js');
const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => ({ id: m[1], text: m[2] }));
const SERVICES = { title: 'Что еще сделаю удаленно', services: [
  { icon: 'ph-fill ph-gear', label: 'Доделаем проект, собранный с ИИ' },
  { icon: 'ph-fill ph-robot', label: 'Боты в Telegram и MAX' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Обмен с сайтом и банком' },
] };
const E = (o) => {
  const html = C(o.slug);
  return Object.assign({ published: true, datePublished: '2027-01-02', dateModified: '2027-01-02', readingMinutes: 6,
    ctaInternal: { url: 'https://chimitdorzhi.tech/predlozheniya/dodelat-proekt-s-ii/', label: 'Доделаем проект, собранный с ИИ' }, servicesOffer: SERVICES, toc: tocFrom(html) }, o, { contentHtml: html });
};
module.exports = [
  {
    "slug": "dorabotka-prilozheniya-nachatogo-s-neyrosetyu-kak-dodelat-2027",
    "category": "development",
    "heroIcon": "ph-fill ph-wrench",
    "title": "Доработка приложения, начатого с нейросетью: как довести до рабочего",
    "metaTitle": "Доработка приложения после нейросети: как доделать",
    "metaDescription": "Доработка приложения, начатого с нейросетью: почему агент ходит по кругу, что собрать для разработчика, чинить или переписывать и как принимать.",
    "excerpt": "Приложение собрали с нейросетью и застряли: правки идут по кругу. Разбираю, что подготовить для разработчика, когда чинить, когда переписывать и как принимать работу.",
    "tags": [
      "доработка приложения",
      "вайбкодинг",
      "нейросеть",
      "приемка"
    ],
    "relatedSlugs": [
      "vaybkoding-prilozheniya-chto-dodelat-do-pervyh-klientov-2027",
      "audit-koda-pered-zapuskom-proekta-ot-neyroseti-2027",
      "priemka-raboty-podryadchika-2026",
      "vaybkoding-dolg-sobral-sam-neyrosetyu-2026"
    ]
  },
  {
    "slug": "vaybkoding-prilozheniya-chto-dodelat-do-pervyh-klientov-2027",
    "category": "development",
    "heroIcon": "ph-fill ph-list-checks",
    "title": "Вайбкодинг приложения: что доделать до первых клиентов",
    "metaTitle": "Вайбкодинг: приложение до первых клиентов, чек-лист",
    "metaDescription": "Вайбкодинг, приложение готово, а клиентов пускать страшно: чек-лист по входу, ошибкам, ключам, копиям, письмам, оплате и 152-ФЗ. Проверка за вечер.",
    "excerpt": "Что обычно остается недоделанным в приложении после вайбкодинга и как проверить это самому за один вечер: права, пустые экраны, ключи, копии, письма, оплата, данные.",
    "tags": [
      "вайбкодинг",
      "чек-лист",
      "запуск приложения",
      "152-ФЗ"
    ],
    "relatedSlugs": [
      "dorabotka-prilozheniya-nachatogo-s-neyrosetyu-kak-dodelat-2027",
      "audit-bezopasnosti-sayta-sobrannogo-s-ii-2027",
      "sdelal-prilozhenie-v-lovable-ili-cursor-kak-zapustit-dlya-nastoyashchih-klientov-2026",
      "vaybkoding-dolg-sobral-sam-neyrosetyu-2026"
    ]
  },
  {
    "slug": "hosting-dlya-prilozheniya-ot-neyroseti-chto-vybrat-i-kak-vylozhit-2027",
    "category": "development",
    "heroIcon": "ph-fill ph-hard-drives",
    "title": "Хостинг для приложения от нейросети: что выбрать и как выложить",
    "metaTitle": "Хостинг для приложения от нейросети: что выбрать",
    "metaDescription": "Как выбрать хостинг для приложения, собранного нейросетью: статика, сервер, база, VPS или платформа, домен, SSL, копии и данные россиян в РФ.",
    "excerpt": "Приложение работает в конструкторе, а куда его выложить, непонятно. Разбираю по частям: страницы, сервер, база, файлы, бот. И что проверить до первых клиентов.",
    "tags": [
      "хостинг для приложения",
      "деплой",
      "ИИ",
      "152-ФЗ"
    ],
    "relatedSlugs": [
      "vps-vs-hosting-2026",
      "coolify-svoya-platforma-deploya-2026",
      "sdelal-prilozhenie-v-lovable-ili-cursor-kak-zapustit-dlya-nastoyashchih-klientov-2026",
      "lokalizaciya-baz-dannyh-rf-152-fz-2026"
    ]
  },
  {
    "slug": "kak-podklyuchit-oplatu-v-prilozhenie-sobrannoe-s-ii-2027",
    "category": "development",
    "heroIcon": "ph-fill ph-credit-card",
    "title": "Как подключить оплату в приложение, собранное с ИИ",
    "metaTitle": "Подключить оплату в приложение, собранное с ИИ",
    "metaDescription": "Как подключить оплату в приложение, собранное нейросетью: вебхук и проверка статуса, ключи на сервере, чеки по 54-ФЗ, тесты, возвраты и RuStore.",
    "excerpt": "Кнопка оплаты есть, тестовый платеж прошел, а пускать клиентов рано. Проверяю, кто решает, что заказ оплачен, где лежат ключи, как уходят чеки и возвраты.",
    "tags": [
      "прием оплаты",
      "вебхук",
      "54-ФЗ",
      "ИИ"
    ],
    "relatedSlugs": [
      "priem-oplaty-na-sayt-yukassa-2026",
      "kak-prinimat-oplatu-na-sayte-ekvayring-2026",
      "54-fz-dlya-platezhey-samozanyatyy-ip-ooo-2027",
      "kak-vylozhit-prilozhenie-v-rustore-2026"
    ]
  },
  {
    "slug": "baza-dannyh-v-proekte-ot-neyroseti-prava-dostupa-i-kopii-2027",
    "category": "development",
    "heroIcon": "ph-fill ph-database",
    "title": "База данных для сайта от нейросети: кто видит ваши записи",
    "metaTitle": "База данных для сайта от нейросети: проверка доступа",
    "metaDescription": "База данных для сайта, собранного с ИИ: правила доступа RLS, публичный и служебный ключ, проверка двумя учетками, миграции, индексы и переезд.",
    "excerpt": "Нейросеть создала таблицы, и все сохраняется. Разбираю, как проверить, что чужой пользователь не читает ваши записи, где должен лежать служебный ключ и что не переедет вместе с базой.",
    "tags": [
      "база данных",
      "Supabase",
      "права доступа",
      "вайбкодинг"
    ],
    "relatedSlugs": [
      "supabase-backend-dlya-prilozheniy-2026",
      "sdelal-prilozhenie-v-lovable-ili-cursor-kak-zapustit-dlya-nastoyashchih-klientov-2026",
      "rezervnoe-kopirovanie-sayta-kotoryy-sobrali-sami-2027",
      "audit-bezopasnosti-sayta-sobrannogo-s-ii-2027"
    ]
  },
  {
    "slug": "audit-bezopasnosti-sayta-sobrannogo-s-ii-2027",
    "category": "development",
    "heroIcon": "ph-fill ph-shield-check",
    "title": "Аудит безопасности сайта, собранного с ИИ: что проверяют и что вы получите",
    "metaTitle": "Аудит безопасности сайта, собранного с ИИ",
    "metaDescription": "Аудит безопасности сайта от нейросети: ключи в коде, открытая база, права на сервере, файлы и 152-ФЗ. Что проверить самому и что получить на руки.",
    "excerpt": "Что проверяет аудит у сайта, собранного нейросетью: секреты в коде, доступ к базе, права на сервере, формы, библиотеки, заголовки и персональные данные. Что посмотреть самому и как выглядит результат.",
    "tags": [
      "аудит безопасности сайта",
      "вайбкодинг",
      "защита данных",
      "152-ФЗ"
    ],
    "relatedSlugs": [
      "chek-list-bezopasnosti-sayta-47-punktov",
      "sdelal-prilozhenie-v-lovable-ili-cursor-kak-zapustit-dlya-nastoyashchih-klientov-2026",
      "audit-koda-pered-zapuskom-proekta-ot-neyroseti-2027",
      "zashchita-formy-ot-botov-cloudflare-2026"
    ]
  },
  {
    "slug": "audit-koda-pered-zapuskom-proekta-ot-neyroseti-2027",
    "category": "development",
    "heroIcon": "ph-fill ph-file-code",
    "title": "Аудит кода перед запуском проекта от нейросети: что смотрит человек",
    "metaTitle": "Аудит кода перед запуском проекта от нейросети",
    "metaDescription": "Аудит кода перед запуском проекта от нейросети: что смотрит человек, какие бесплатные сканеры взять, как выглядит отчет и когда проще переписать часть.",
    "excerpt": "Разбор кода перед первыми клиентами: деньги, права, сбои и повторы. Что дают бесплатные сканеры, чего не заменит вторая нейросеть, пример отчета и признаки, что кусок проще переписать.",
    "tags": [
      "аудит кода",
      "вайбкодинг",
      "запуск проекта",
      "проверка кода"
    ],
    "relatedSlugs": [
      "audit-bezopasnosti-sayta-sobrannogo-s-ii-2027",
      "vaybkoding-dolg-sobral-sam-neyrosetyu-2026",
      "audit-chuzhogo-koda-zakladki-telemetriya-klyuchi-2026",
      "tihie-sboi-kod-kotoryy-proshel-testy-2026"
    ]
  },
  {
    "slug": "rezervnoe-kopirovanie-sayta-kotoryy-sobrali-sami-2027",
    "category": "development",
    "heroIcon": "ph-fill ph-hard-drives",
    "title": "Резервное копирование сайта, который вы собрали сами",
    "metaTitle": "Резервное копирование сайта, собранного с ИИ",
    "metaDescription": "Резервное копирование сайта, собранного нейросетью: что копировать кроме кода, что дают бесплатные тарифы, как часто делать копии и проверять их.",
    "excerpt": "Код в репозитории еще не копия: записи клиентов, файлы и настройки лежат в других местах. Разбираю, что сохранять, что обещают бесплатные тарифы платформ и как проверить восстановление.",
    "tags": [
      "резервные копии",
      "вайбкодинг",
      "база данных",
      "Supabase"
    ],
    "relatedSlugs": [
      "proverka-vosstanovleniya-iz-kopii-2026",
      "rezervnye-kopii-vazhnee-chem-kazhetsya-2026",
      "baza-dannyh-v-proekte-ot-neyroseti-prava-dostupa-i-kopii-2027",
      "vosstanovlenie-sayta-posle-sboya-vzloma-ili-udaleniya-2027"
    ]
  },
  {
    "slug": "bot-ot-chatgpt-padaet-ili-molchit-kak-dovesti-do-rabochego-2027",
    "category": "development",
    "heroIcon": "ph-fill ph-robot",
    "title": "Доработка бота от ChatGPT: почему он падает или молчит и как довести до рабочего",
    "metaTitle": "Доработка бота от ChatGPT: если падает или молчит",
    "metaDescription": "Доработка бота, написанного нейросетью: ошибка 409, работа только на вашем компьютере, потеря данных, лимиты Telegram и MAX, перенос на сервер.",
    "excerpt": "Бот от нейросети отвечал на ноутбуке и замолчал, как только закрыли окно. Разбираю ошибку 409, память после перезапуска, лимиты, токен в коде и перенос на сервер с автозапуском и журналом.",
    "tags": [
      "доработка бота",
      "бот от ChatGPT",
      "ошибка 409",
      "Telegram и MAX"
    ],
    "relatedSlugs": [
      "bot-perestal-otvechat-diagnostika-15-minut-2026",
      "perenesti-bota-na-drugoy-server-ne-poteryav-polzovateley-2026",
      "limity-telegram-i-max-rassylka-vstala-2026",
      "bot-zapisan-na-razrabotchika-kak-zabrat-bota-token-i-bazu-klientov-2026"
    ]
  },
  {
    "slug": "sdelali-sayt-neyrosetyu-nuzhno-prilozhenie-kak-sdelat-i-opublikovat-2027",
    "category": "development",
    "heroIcon": "ph-fill ph-device-mobile",
    "title": "Как сделать из сайта приложение, если сайт собрала нейросеть",
    "metaTitle": "Сделать из сайта приложение, собранного нейросетью",
    "metaDescription": "Как сделать из сайта приложение, если его собрала нейросеть: PWA, TWA, WebView, Capacitor, что доделать до упаковки, правила RuStore и что с iPhone.",
    "excerpt": "Сайт от нейросети готов, теперь нужно приложение. Сравниваю PWA, APK и отдельную разработку, даю список доделок перед упаковкой и требования RuStore по пунктам.",
    "tags": [
      "сделать из сайта приложение",
      "PWA",
      "APK",
      "RuStore"
    ],
    "relatedSlugs": [
      "web-to-app-upakovka-saytov-i-pwa-v-android-apk-na-telefone-webview-twa-rustore-2026",
      "kak-vylozhit-prilozhenie-v-rustore-2026",
      "prilozhenie-dlya-iphone-v-rossii-2027",
      "sayt-kak-prilozhenie-ikonka-i-uvedomleniya-keys-2027"
    ]
  }
].map(E);
