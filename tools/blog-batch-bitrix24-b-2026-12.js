// Битрикс24, часть B: роботы, телефония и ИИ-разбор звонков, BitrixGPT или свой агент,
// отчёты руководителю в мессенджер, коробка или облако, внедрение в Улан-Удэ, Красноярске и Калининграде.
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
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'roboty-bitrix24-10-scenariev-2026', category: 'development', heroIcon: 'ph-fill ph-flow-arrow',
    ctaInternal: SV('business-automation', 'Обсудить роботы и автоматизацию в Битрикс24'),
    title: 'Роботы Битрикс24: 10 готовых сценариев для малого бизнеса',
    metaTitle: 'Роботы Битрикс24: 10 сценариев для малого бизнеса',
    metaDescription: 'Роботы и бизнес-процессы Битрикс24: 10 сценариев для малого бизнеса. Задачи, напоминания, счета, согласования, повторные продажи и где роботов не хватает.',
    excerpt: 'Менеджер забыл перезвонить, счёт ушёл на третий день, сделка зависла. Разбираю десять сценариев роботов Битрикс24, которые закрывают такие потери, и границы их возможностей.',
    tags: ['Битрикс24', 'роботы', 'бизнес-процессы', 'автоматизация CRM'],
    relatedSlugs: ['avtomatizirovat-haos-snachala-processy-2026', 'bitrix24-vs-amocrm-2026', 'svyazat-1c-i-bitrix24-2026', 'crm-dlya-malogo-biznesa-2026'] }),

  E({ slug: 'bitrix24-telefoniya-ii-razbor-zvonkov-kartochka-sdelki-2026', category: 'sales', heroIcon: 'ph-fill ph-phone-call',
    ctaInternal: P('ai-analiz-zvonkov-prodazh', 'Обсудить разбор звонков в карточке сделки'),
    title: 'Телефония в Битрикс24 и ИИ-разбор звонков: что попадёт в сделку',
    metaTitle: 'Телефония Битрикс24 и ИИ-разбор звонков в сделке',
    metaDescription: 'Как подключить телефонию к Битрикс24, записать и расшифровать звонки и получить итог разговора в полях сделки. Что умеет встроенный ИИ, а что хайп.',
    excerpt: 'Разговор на двадцать минут, а в сделке написано «созвонились». Показываю, как подключить телефонию к Битрикс24 и сделать так, чтобы итог звонка попадал в карточку.',
    tags: ['Битрикс24', 'телефония', 'расшифровка звонков', 'ИИ'],
    relatedSlugs: ['analiz-zvonkov-menedzherov-neyrosetyu-2026', 'telefoniya-i-1c-kartochka-klienta-2026', 'zapis-telefonnyh-razgovorov-s-klientami-po-zakonu-2026', 'ii-slushaet-zvonki-prodazh-2026'] }),

  E({ slug: 'bitrixgpt-ili-svoy-ii-agent-2027', category: 'development', heroIcon: 'ph-fill ph-brain',
    ctaInternal: SV('ai-agents', 'Обсудить ИИ-агента для вашей CRM'),
    title: 'BitrixGPT (БитриксGPT) или свой ИИ-агент для Битрикс24: что выбрать',
    metaTitle: 'BitrixGPT (БитриксGPT) или свой ИИ-агент: что выбрать',
    metaDescription: 'Встроенный ИИ Битрикс24 или свой ИИ-агент: сравнение по задачам, данным, цене и 152-ФЗ. Где хватает BitrixGPT, а где нужен отдельный агент.',
    excerpt: 'В Битрикс24 уже есть BitrixGPT, зачем платить за агента? Сравниваю встроенный ИИ и своего агента по задачам, данным, цене и 152-ФЗ, без рекламы любой из сторон.',
    tags: ['BitrixGPT', 'ИИ-агент', 'Битрикс24', '152-ФЗ'],
    relatedSlugs: ['ai-agenty-v-biznese-2026', 'kak-sozdat-ai-agenta-2026', 'konstruktor-ii-agenta-ili-razrabotka-pod-klyuch-2026', 'chto-schitaetsya-personalnymi-dannymi-2026'] }),

  E({ slug: 'otchety-iz-bitrix24-v-telegram-max-2026', category: 'development', heroIcon: 'ph-fill ph-chart-line-up',
    ctaInternal: P('dashboard-rukovoditelya', 'Обсудить сводку из Битрикс24 в мессенджере'),
    title: 'Отчёты из Битрикс24 руководителю в Telegram (Телеграм) и MAX (МАКС)',
    metaTitle: 'Отчёты из Битрикс24 в Telegram (Телеграм) и MAX',
    metaDescription: 'Ежедневная сводка из Битрикс24 в Telegram и MAX: сделки, оплаты, задачи. Как строится на REST API и вебхуках, где расходятся цифры и что нужно для запуска.',
    excerpt: 'Руководитель редко открывает портал, а сводка в мессенджере читается каждый день. Показываю, как собрать её из Битрикс24 через REST API и вебхук, и где расходятся цифры.',
    tags: ['Битрикс24', 'отчёты', 'Telegram', 'MAX', 'REST API'],
    relatedSlugs: ['dashbord-rukovoditelyu-v-telegram-max-2026', 'avtootchety-rukovoditelyu-telegram-2027', 'otchet-iz-1c-na-pochtu-i-v-messendzher-2026', 'bi-dashbordy-metabase-2026'] }),

  E({ slug: 'bitrix24-korobka-ili-oblako-2027', category: 'development', heroIcon: 'ph-fill ph-hard-drives',
    ctaInternal: SV('it-infrastructure', 'Обсудить сервер и поддержку для Битрикс24'),
    title: 'Битрикс24: коробка на своём сервере или облако в 2027, цена и 152-ФЗ',
    metaTitle: 'Битрикс24: коробка или облако в 2027, цена и 152-ФЗ',
    metaDescription: 'Коробка Битрикс24 на своём сервере или облако: сколько стоит, что с 152-ФЗ и реестром ПО, как идут обновления. Цифры с датой проверки и оговорки.',
    excerpt: 'Облако или коробка, решается в начале внедрения. Сравниваю цену, 152-ФЗ, обновления и администрирование, отдельно называю то, что не удалось подтвердить.',
    tags: ['Битрикс24', 'коробка', 'облако', '152-ФЗ', 'лицензии'],
    relatedSlugs: ['saas-ili-korobka-chto-vybrat-2026', 'gde-zhit-rabochey-sisteme-svoy-server-oblako-ili-podryadchik-2026', 'uyti-s-bitrix24-na-svoyu-sistemu-bez-ostanovki-2026', 'chto-schitaetsya-personalnymi-dannymi-2026'] }),

  E({ slug: 'vnedrenie-bitrix24-ulan-ude-krasnoyarsk-kaliningrad-2026', category: 'industries', heroIcon: 'ph-fill ph-map-pin',
    ctaInternal: SV('business-automation', 'Обсудить внедрение Битрикс24'),
    title: 'Внедрение Битрикс24 в Улан-Удэ, Красноярске и Калининграде: как начать',
    metaTitle: 'Внедрение Битрикс24 в Улан-Удэ, Красноярске, Калининграде',
    metaDescription: 'Как начать внедрение Битрикс24 в Улан-Удэ, Красноярске и Калининграде и выбрать исполнителя: местный или удалённый, часовые пояса, чеклист проверки.',
    excerpt: 'Искать исполнителя в своём городе или работать удалённо? Разбираю, с чего начать внедрение Битрикс24, чем отличаются местный и удалённый подрядчик и как учесть часовые пояса.',
    tags: ['Битрикс24', 'внедрение', 'Улан-Удэ', 'Красноярск', 'Калининград'],
    relatedSlugs: ['crm-bitrix24-chita-2026', 'crm-bitrix24-irkutsk-2026', 'kak-vybrat-it-podryadchika-chita-2026', 'frilanser-vs-studiya-vs-agentstvo-2026'] }),

];
