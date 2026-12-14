// Статьи про Битрикс24: новый редактор документов, стоимость внедрения, приложение водителя и статусы рейса,
// транспортная компания, недоделанный портал, заявки из MAX через открытые линии.
// Каждая статья ведёт на конкретную услугу и содержит раздел «Как я работаю и что нужно от вас».
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-07';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const SV = (slug, label) => ({ url: `${S}/services/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка учёта, CRM, сайта и мессенджеров' },
  { icon: 'ph-fill ph-robot', label: 'Боты и ИИ-помощники для рутины' },
  { icon: 'ph-fill ph-code', label: 'Сайты, боты и системы под задачу' },
  { icon: 'ph-fill ph-shield-check', label: 'Защита данных и доступов' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 6, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'bitrix24-novyy-redaktor-dokumentov-tablica-ne-otkryvaetsya-2026', heroIcon: 'ph-fill ph-table', readingMinutes: 6,
    ctaInternal: P('monitoring-bitriks24-i-serverov', 'Проверить портал после обновления'),
    title: 'Таблица в Битрикс24 не открывается: новый редактор и что делать',
    metaTitle: 'Таблица в Битрикс24 не открывается: что делать',
    metaDescription: 'Новый редактор документов приходит в Битрикс24 поэтапно. Что подтверждено вендором, что нет, как проверить настройки и обойти сбой через Excel.',
    excerpt: 'Файл лежит на Диске, а таблица не открывается. Разбираю, что вендор подтвердил про новый редактор документов, чего в источниках нет, и как проверить портал и временно править файл в Excel.',
    tags: ['Битрикс24', 'документы', 'редактор', 'Диск'],
    relatedSlugs: ['skaner-oshibok-dlya-portala-bitriks24-chto-proveryat-kazhdye-10-minut-2026', 'bitriks24-posle-uhoda-integratora-chto-proverit-za-10-dney-2026', 'crm-bitrix24-chita-2026', 'vygruzka-iz-crm-v-tablicu-2026'] }),

  E({ slug: 'skolko-stoit-vnedrenie-bitrix24-2027', heroIcon: 'ph-fill ph-calculator', readingMinutes: 7,
    ctaInternal: SV('business-automation', 'Посчитать внедрение под вашу компанию'),
    title: 'Сколько стоит внедрение Битрикс24 в 2027: лицензия, интегратор, допы',
    metaTitle: 'Сколько стоит внедрение Битрикс24 в 2027 году',
    metaDescription: 'Тарифы Битрикс24 по официальной странице, работа интегратора, интеграции, скрытые расходы и пример сметы на первый год. Цены моих услуг от 50 000 ₽.',
    excerpt: 'Цена внедрения Битрикс24 складывается из лицензии, настройки, интеграций и сопровождения. Разбираю тарифы вендора, что удорожает проект и как посчитать свой случай.',
    tags: ['Битрикс24', 'стоимость', 'внедрение', 'CRM'],
    relatedSlugs: ['skolko-stoit-crm-vnedrenie-2026', 'crm-bitrix24-chita-2026', '1c-ili-bitrix24-2026', 'amocrm-ili-bitrix24-2026'] }),

  E({ slug: 'statusy-reysa-s-telefona-voditelya-v-bitrix24-2026', heroIcon: 'ph-fill ph-map-pin', readingMinutes: 7,
    ctaInternal: P('prilozhenie-voditelya-k-bitriks24', 'Обсудить приложение водителя к Битрикс24'),
    title: 'Приложение водителя к Битрикс24: статусы рейса с телефона',
    metaTitle: 'Приложение водителя к Битрикс24: статусы рейса',
    metaDescription: 'Как водитель с телефона двигает рейс по статусам в Битрикс24: погрузка, в пути, выгрузка. Кто ставит статус, как работают геозоны и что видит диспетчер.',
    excerpt: 'Рейс в Битрикс24 живёт стадиями, и важно решить, кто их ставит: водитель, геозона или диспетчер. Разбираю схему статусов, геозоны, смену и путь данных от телефона до портала.',
    tags: ['приложение водителя', 'Битрикс24', 'рейсы', 'грузоперевозки'],
    relatedSlugs: ['prilozhenie-voditelya-dlya-transportnoy-kompanii-smena-chekpointy-foto-ttn-oflayn-2026', 'transportnaya-kompaniya-status-gruza-2026', 'remont-bitriks24-ili-svoya-sistema-chto-vybrat-transportnoy-kompanii-2026', 'traccar-gps-monitoring-transporta-2026'] }),

  E({ slug: 'bitrix24-dlya-transportnoy-kompanii-reysy-plan-fakt-otchety-2027', category: 'industries', heroIcon: 'ph-fill ph-truck', readingMinutes: 7,
    ctaInternal: P('crm-dlya-transportnoy-kompanii', 'Обсудить CRM для перевозок'),
    title: 'Битрикс24 для транспортной компании: рейсы, план-факт, отчёты',
    metaTitle: 'Битрикс24 для транспортной компании: рейсы и отчёты',
    metaDescription: 'Рейс как сделка или смарт-процесс, какие поля нужны, как считать план-факт по марже и времени и какие отчёты собрать. Где предел Битрикс24 для перевозчика.',
    excerpt: 'Сделка отвечает за деньги клиента, рейс за исполнение. Показываю, как разделить их в Битрикс24, какие поля завести, как считать план-факт и где портал перестаёт справляться.',
    tags: ['Битрикс24', 'транспортная компания', 'рейсы', 'план-факт'],
    relatedSlugs: ['remont-bitriks24-ili-svoya-sistema-chto-vybrat-transportnoy-kompanii-2026', 'svyazat-1c-i-bitrix24-2026', 'crm-bitrix24-chita-2026', 'uyti-s-bitrix24-na-svoyu-sistemu-bez-ostanovki-2026'] }),

  E({ slug: 'integrator-brosil-bitrix24-nedodelannym-kak-spasti-portal-2026', heroIcon: 'ph-fill ph-first-aid-kit', readingMinutes: 7,
    ctaInternal: P('remont-bitriks24-posle-integratora', 'Разобрать и починить портал'),
    title: 'Интегратор бросил Битрикс24 недоделанным: как спасти портал',
    metaTitle: 'Интегратор бросил Битрикс24: как спасти портал',
    metaDescription: 'Портал настроен наполовину, интегратор пропал. Что сделать первым, как составить опись, что чинить в первую очередь и как принять работу без потери данных.',
    excerpt: 'Интегратор оставил Битрикс24 наполовину настроенным. Показываю порядок: копия и доступы, опись обещанного и работающего, приоритеты ремонта и приёмка по сценариям.',
    tags: ['Битрикс24', 'ремонт', 'интегратор', 'аудит'],
    relatedSlugs: ['bitriks24-posle-uhoda-integratora-chto-proverit-za-10-dney-2026', 'kak-zabrat-portal-bitriks24-u-podryadchika-dostupy-kopiya-licenziya-2026', 'uyti-s-bitrix24-na-svoyu-sistemu-bez-ostanovki-2026', 'zadachi-stoyat-ispolnitel-uvolen-kontrol-mertvyh-otvetstvennyh-bitriks24-2026'] }),

  E({ slug: 'zayavki-iz-max-v-bitrix24-otkrytye-linii-kartochka-sdelki-2026', category: 'sales', heroIcon: 'ph-fill ph-chats-circle', readingMinutes: 7,
    ctaInternal: P('integraciya-sistem', 'Подключить MAX к Битрикс24'),
    title: 'Заявки из MAX в Битрикс24: бот, открытая линия и карточка сделки',
    metaTitle: 'Заявки из MAX в Битрикс24: открытая линия и бот',
    metaDescription: 'Как подключить MAX к Битрикс24 через контакт-центр и открытую линию, что нужно для бота, что видит менеджер в карточке и когда нужен свой бот с API.',
    excerpt: 'У Битрикс24 есть штатное подключение MAX через открытую линию. Разбираю, что для него нужно, какие у него ограничения, что видно в карточке и когда лучше свой бот.',
    tags: ['MAX', 'Битрикс24', 'открытые линии', 'заявки'],
    relatedSlugs: ['integraciya-max-s-crm-2026', 'crm-bitrix24-chita-2026', 'kak-sozdat-bota-v-max-poshagovo-2026', 'whatsapp-blokirovka-perevesti-klientov-v-max-i-telegram-2026'] }),

];
