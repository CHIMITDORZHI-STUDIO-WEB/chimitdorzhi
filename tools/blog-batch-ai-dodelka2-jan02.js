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
    "slug": "korzina-i-oplata-na-sayte-sobrannom-s-ii-chto-dodelat-2027",
    "category": "development",
    "heroIcon": "ph-fill ph-shopping-cart",
    "title": "Корзина на сайт от нейросети: что доделать до оплаты",
    "metaTitle": "Корзина на сайт от нейросети: что доделать до оплаты",
    "metaDescription": "Корзина на сайт, собранный с ИИ: проверка цены и остатка на сервере, сохранение товаров, защита от двойных заказов, статусы и готовые решения.",
    "excerpt": "Корзина от нейросети добавляет товары и считает сумму. Проверяю, что в ней доделать, прежде чем принимать деньги, и когда проще взять готовое решение.",
    "tags": [
      "корзина на сайт",
      "интернет-магазин",
      "оплата на сайте",
      "ИИ"
    ],
    "relatedSlugs": [
      "kak-podklyuchit-oplatu-v-prilozhenie-sobrannoe-s-ii-2027",
      "zayavki-s-sayta-ne-prihodyat-gde-teryayutsya-pisma-i-formy-2027",
      "adminka-dlya-sayta-sobrannogo-neyrosetyu-kak-sdelat-i-zakryt-2027",
      "baza-dannyh-v-proekte-ot-neyroseti-prava-dostupa-i-kopii-2027"
    ]
  },
  {
    "slug": "lichnyy-kabinet-v-proekte-ot-neyroseti-kak-dobavit-i-ne-otkryt-chuzhie-dannye-2027",
    "category": "development",
    "heroIcon": "ph-fill ph-user-circle",
    "title": "Сделать личный кабинет на сайте от нейросети и не открыть чужие данные",
    "metaTitle": "Сделать личный кабинет на сайте, собранном с ИИ",
    "metaDescription": "Как сделать личный кабинет на сайте от нейросети: разработка личного кабинета, вход, проверка прав на сервере и тест двумя учетками.",
    "excerpt": "Добавляем кабинет в готовый проект: владелец у каждой записи, вход и восстановление, проверка прав на сервере и прогон двумя тестовыми учетками.",
    "tags": [
      "личный кабинет",
      "проект с ИИ",
      "права доступа",
      "персональные данные"
    ],
    "relatedSlugs": [
      "razrabotka-lichnogo-kabineta-chto-zakazyvat-i-skolko-stoit-2027",
      "lichnyy-kabinet-dlya-klientov-2026",
      "baza-dannyh-v-proekte-ot-neyroseti-prava-dostupa-i-kopii-2027",
      "adminka-dlya-sayta-sobrannogo-neyrosetyu-kak-sdelat-i-zakryt-2027"
    ]
  },
  {
    "slug": "zayavki-s-sayta-ne-prihodyat-gde-teryayutsya-pisma-i-formy-2027",
    "category": "development",
    "heroIcon": "ph-fill ph-envelope-simple-open",
    "title": "Письма с сайта не приходят: где теряются заявки и формы",
    "metaTitle": "Письма с сайта не приходят: где теряется заявка",
    "metaDescription": "Письма с сайта не приходят после сборки нейросетью: пустая форма, обработчик, порты SMTP, тестовые режимы почты, спам. Проверка цепочки по шагам.",
    "excerpt": "Форма пишет «спасибо», а в ящике пусто. Прохожу путь заявки по звеньям, от кнопки до телефона, и показываю, где она пропадает в проекте от нейросети.",
    "tags": [
      "заявки с сайта",
      "форма на сайт",
      "SMTP",
      "ИИ"
    ],
    "relatedSlugs": [
      "ne-prihodyat-zayavki-s-sayta-2026",
      "pisma-v-spam-spf-dkim-dmarc-2026",
      "vidzhet-formy-zayavki-na-sayt-2027",
      "korzina-i-oplata-na-sayte-sobrannom-s-ii-chto-dodelat-2027"
    ]
  },
  {
    "slug": "adminka-dlya-sayta-sobrannogo-neyrosetyu-kak-sdelat-i-zakryt-2027",
    "category": "development",
    "heroIcon": "ph-fill ph-sliders",
    "title": "Админ панель для сайта от нейросети: как сделать и закрыть",
    "metaTitle": "Админ панель для сайта от нейросети: сделать и закрыть",
    "metaDescription": "Админ панель для сайта, собранного нейросетью: как менять товары и тексты, видеть заявки, выбрать вариант, настроить роли и закрыть вход.",
    "excerpt": "Сайт от нейросети работает, а цену не поменять без программиста. Три варианта админки, роли, защита входа и журнал действий.",
    "tags": [
      "админ панель",
      "проект с ИИ",
      "роли и доступы",
      "headless CMS"
    ],
    "relatedSlugs": [
      "payload-cms-svoy-sayt-s-adminkoy-2026",
      "appsmith-admin-paneli-2026",
      "kto-chto-vidit-v-prilozhenii-roli-i-prava-dlya-biznesa-2026",
      "lichnyy-kabinet-v-proekte-ot-neyroseti-kak-dobavit-i-ne-otkryt-chuzhie-dannye-2027"
    ]
  }
].map(E);
