// Статьи под реальные поисковые запросы (партия 23.12.2026, пакет «d»): персональные данные психолога, отзывы на Яндекс Картах,
// выплаты самозанятым курьерам, продажи госзаказчикам, обзвон должников роботом, опросы в каналах MAX.
// Каждая заканчивается разделом «как я работаю и что нужно от заказчика», есть призыв к заявке и ссылки на существующие материалы.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-23';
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
    { published: true, datePublished: D, dateModified: D, readingMinutes: 5, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'psiholog-samozanyatyy-uvedomlenie-rkn-ili-hvatit-soglasiy-2027', heroIcon: 'ph-fill ph-shield-check', category: 'expert', readingMinutes: 8,
    ctaInternal: P('komplaens-152fz-psiholog', 'Привести практику психолога в порядок по 152-ФЗ'),
    title: 'Психолог-самозанятый: нужно ли уведомление в РКН или хватит согласий',
    metaTitle: 'Самозанятый психолог: уведомление в РКН или согласия',
    metaDescription: 'Может ли психолог работать самозанятым без уведомления в Роскомнадзор: что отменили в 2022 году, что входит в уведомление, штрафы и порядок действий.',
    excerpt: 'Согласия клиентов не заменяют уведомление в Роскомнадзор. Разбираю статью 22 закона 152-ФЗ в редакции на декабрь 2026, что изменилось с 1 сентября 2022 года, что писать в уведомлении и с чего начать самозанятому психологу.',
    tags: ['152-ФЗ', 'психолог', 'самозанятый', 'Роскомнадзор', 'уведомление', 'персональные данные'],
    relatedSlugs: ['152-fz-dlya-psihologa-2026', 'uvedomlenie-rkn-2026', 'politika-obrabotki-pd-obrazec-2026', 'klinicheskie-zametki-dlya-psihologov-2027'] }),

  E({ slug: 'otvet-na-otzyv-v-yandeks-kartah-shablony-2027', heroIcon: 'ph-fill ph-chat-circle-dots', category: 'sales', readingMinutes: 8,
    ctaInternal: P('ai-upravlenie-reputaciey', 'Разобрать работу с отзывами на картах'),
    title: 'Как ответить на отзыв в Яндекс Картах: шаблоны на хорошие и плохие',
    metaTitle: 'Ответ на отзыв в Яндекс Картах: 11 шаблонов',
    metaDescription: 'Как написать ответ на отзыв в Яндекс Картах: где публикуется, сколько ждать модерации, когда жаловаться, 11 шаблонов для хороших и плохих отзывов.',
    excerpt: 'Ответ на отзыв проходит модерацию и публикуется под отзывом, корректный негатив удалить нельзя. Показываю порядок ответа по справке Яндекса, пять правил и 11 шаблонов, которые можно менять под свой случай.',
    tags: ['Яндекс Карты', 'отзывы', 'ответ на отзыв', 'репутация', 'Яндекс Бизнес', 'шаблоны'],
    relatedSlugs: ['reputaciya-otzyvy-yandex-2gis-2026', 'udalit-otzyv-s-yandex-kart-2026', 'ii-otvety-na-otzyvy-2026', 'sbor-otzyvov-cherez-qr-2026'] }),

  E({ slug: 'vyplaty-samozanyatym-kuryeram-v-10-gorodah-cheki-akty-2027', heroIcon: 'ph-fill ph-truck', category: 'industries', readingMinutes: 9,
    ctaInternal: P('dostavka-dlya-seti', 'Обсудить учёт курьеров и выплаты для сети доставки'),
    title: 'Выплаты самозанятым курьерам: чеки и акты в Telegram (Телеграм)',
    metaTitle: 'Самозанятые курьеры: выплаты и чеки в Telegram (Телеграм)',
    metaDescription: 'Как платить курьерам-самозанятым каждый день в нескольких городах: сроки чеков, акт, лимит 2,4 млн, риск трудовых отношений и схема с ботом без бухгалтера.',
    excerpt: 'Ежедневные выплаты курьерам-самозанятым в десяти городах держатся на трёх вещах: чек и статус, лимит дохода и защита от переквалификации в штат. Показываю схему с ботом в Telegram, реестром выплат и сверкой чеков.',
    tags: ['самозанятые', 'курьеры', 'выплаты', 'чеки', 'акты', 'Telegram', 'доставка'],
    relatedSlugs: ['samozanyatye-ispolniteli-akt-chek-oplata-2026', 'pervyy-sotrudnik-tk-gph-ili-samozanyatyy-stoimost-oshibki-2026', 'svoya-kurerskaya-sluzhba-restorana-2027', 'samozanyatye-limit-60-chasov-zakazchiku-2026'] }),

  E({ slug: 'rynok-b2g-kak-prodavat-po-goszakazchikam-s-chego-nachat-2027', heroIcon: 'ph-fill ph-buildings', category: 'sales', readingMinutes: 9,
    ctaInternal: P('ai-dlya-tenderov', 'Подготовить продукт и материалы к продажам госзаказчикам'),
    title: 'Рынок B2G: как продавать софт госзаказчикам и с чего начать',
    metaTitle: 'Рынок B2G: как продавать софт госзаказчикам',
    metaDescription: 'С чего начать продажи программ госзаказчикам: ЕИС и подпись, реестр российского ПО, закупки до 600 тысяч у единственного поставщика, КП и бюджет подготовки.',
    excerpt: 'Для продаж ПО госзаказчикам нужны регистрация в ЕИС, реестр российского ПО и правильно оформленные КП. Разбираю три канала входа, цикл сделки и считаю бюджет подготовки по своему прайсу.',
    tags: ['B2G', 'госзакупки', '44-ФЗ', '223-ФЗ', 'реестр российского ПО', 'продажи'],
    relatedSlugs: ['goszakupki-44-fz-223-fz-kak-nachat-2026', 'b2b-b2c-b2g-raznica-2026', 'reestr-rossiyskogo-po-2026', 'monitoring-goszakupok-44fz-2026'] }),

  E({ slug: 'obzvon-dolzhnikov-robotom-230-fz-chto-razresheno-i-gde-risk-2027', heroIcon: 'ph-fill ph-phone-call', category: 'expert', readingMinutes: 9,
    ctaInternal: P('golosovoy-ai-bot', 'Обсудить голосового бота для напоминаний об оплате'),
    title: 'Обзвон должников роботом: что разрешает 230-ФЗ и где риск',
    metaTitle: 'Обзвон должников роботом: что разрешает 230-ФЗ',
    metaDescription: 'Можно ли обзванивать должников роботом по 230-ФЗ: лимиты звонков, время, представление агента, переход на оператора, где риск и сколько стоит запуск.',
    excerpt: 'Закон с 2024 года называет автоматизированного интеллектуального агента способом взаимодействия с должником. Разбираю лимиты по времени и частоте, требования к представлению робота и шесть мест, где компании получают жалобы.',
    tags: ['230-ФЗ', 'должники', 'голосовой робот', 'обзвон', 'дебиторская задолженность'],
    relatedSlugs: ['golosovoy-robot-obzvon-dolzhnikov-2026', 'debitorka-iz-1c-napominaniya-dolzhnikam-2026', 'golosovoy-robot-obzvon-2026', 'golosovoy-bot-zaderzhka-otveta-kak-sokratit-2026'] }),

  E({ slug: 'opros-v-kanale-max-odnoy-knopkoy-vstroennyy-ili-bot-2027', heroIcon: 'ph-fill ph-list-checks', category: 'development', readingMinutes: 8,
    ctaInternal: P('oprosy-golosovaniya', 'Заказать бота с голосованием для канала'),
    title: 'Опрос в канале MAX (МАКС) одной кнопкой: встроенный или бот',
    metaTitle: 'Опрос в канале MAX (МАКС): встроенный или бот',
    metaDescription: 'Можно ли сделать опрос в канале MAX, чтобы люди просто нажимали на вариант: как создать встроенный опрос, чего он не умеет и когда нужен бот с кнопками.',
    excerpt: 'В каналах MAX появились встроенные опросы: скрепка, пункт «Опрос», варианты, готово. Показываю, как их создать, что они не умеют и когда для голосования нужен бот с кнопками, и сколько он стоит.',
    tags: ['MAX', 'МАКС', 'опрос', 'канал', 'голосование', 'бот'],
    relatedSlugs: ['oprosy-v-max-dlya-biznesa-2026', 'vovlechennost-v-max-2027', 'kommentarii-v-kanalah-max-2026', 'kak-sozdat-bota-v-max-poshagovo-2026'] }),

];
