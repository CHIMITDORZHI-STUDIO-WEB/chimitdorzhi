// Статьи под реальные поисковые запросы (партия 23.12.2026, пакет E): переезд на новую CRM, оплата зарубежных сервисов,
// бот или мини-приложение в MAX, темы для канала в MAX, запасной план на случай аварии облака.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-23';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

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
    { published: true, datePublished: D, dateModified: D, readingMinutes: 8, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'pereezd-na-novuyu-crm-poka-staraya-rabotaet-dubli-otkat-2027', heroIcon: 'ph-fill ph-arrows-left-right', category: 'development', readingMinutes: 8,
    ctaInternal: P('vnedrenie-crm-1s-sklad-dlya-kompanii', 'Обсудить переезд на новую CRM'),
    title: 'Переезжаем на новую CRM, старая ещё работает: дубли и откат',
    metaTitle: 'Переезд на новую CRM, пока старая ещё работает',
    metaDescription: 'Переезжаем на новую CRM, старая ещё работает: кто главный, перенос в два приёма, дубли, интеграции, план отката, этапы и бюджет по моему прайсу.',
    excerpt: 'Как переехать на новую CRM, пока менеджеры работают в старой: три способа переключения, главная система, слепок и добор изменений, борьба с дублями, чек-лист дня переезда и условия отката.',
    tags: ['CRM', 'переезд на новую CRM', 'перенос данных', 'дубли', 'откат'],
    relatedSlugs: ['perehod-s-crm-na-crm-perenos-dannyh-2026', 'perenos-klientskoy-bazy-iz-excel-v-crm-bez-dublirovaniya-2026', 'perenos-iz-amocrm-i-excel-v-bitrix24-bez-poter-2027', 'migraciya-dannyh-slozhnee-chem-kazhetsya-2026'] }),

  E({ slug: 'kak-oplachivat-zarubezhnye-servisy-iz-rossii-biznesu-2027', heroIcon: 'ph-fill ph-bank', category: 'finance', readingMinutes: 9,
    ctaInternal: P('russkiy-analog-servisa', 'Подобрать замену зарубежному сервису'),
    title: 'Как оплачивать зарубежные сервисы из России для бизнеса',
    metaTitle: 'Как оплачивать зарубежные сервисы из России бизнесу',
    metaDescription: 'Как оплачивать зарубежные сервисы из России для бизнеса законно: SendGrid, Tencent Hunyuan, WeChat, платёжный агент, НДС, валютный контроль и аналоги.',
    excerpt: 'Четыре законных пути оплаты зарубежных сервисов для компании: прямой договор и банк, платёжный агент, российский аналог, свой сервер. Примеры SendGrid, Tencent Hunyuan и WeChat, НДС и валютный контроль.',
    tags: ['оплата зарубежных сервисов', 'SendGrid', 'Tencent Hunyuan', 'WeChat', 'платёжный агент'],
    relatedSlugs: ['platezhi-iz-za-rubezha-2026', 'oplata-postavshchiku-v-kitay-ved-2026', 'email-push-rassylki-rf-2026', 'usesend-svoy-servis-pisem-o-zakazakh-i-rassylok-2026'] }),

  E({ slug: 'bot-ili-mini-prilozhenie-v-max-chto-vybrat-biznesu-2027', heroIcon: 'ph-fill ph-arrows-split', category: 'development', readingMinutes: 8,
    ctaInternal: P('max-mini-app-pod-klyuch', 'Обсудить бота или мини-приложение в MAX'),
    title: 'Бот или мини-приложение в MAX (Макс): что выбрать бизнесу',
    metaTitle: 'Бот или мини-приложение в MAX (Макс): что выбрать',
    metaDescription: 'Бот или мини-приложение в MAX (Макс): что выбрать бизнесу. Сравнение по задачам, правила платформы, порядок запуска, сроки и бюджет по моему прайсу.',
    excerpt: 'Кому хватит бота в MAX, а кому нужно мини-приложение: таблица по задачам, ограничения платформы на рассылки и конкурсы, порядок «сначала бот, потом экраны» и ориентиры по цене.',
    tags: ['MAX', 'Макс', 'бот', 'мини-приложение', 'выбор формата'],
    relatedSlugs: ['mini-app-v-max-dlya-biznesa-2026', 'chat-bot-v-max-zakazat-2026', 'kak-sdelat-mini-prilozhenie-v-max-chto-nuzhno-2026', 'konstruktory-botov-max-sravnenie-2026'] }),

  E({ slug: 'o-chem-pisat-v-kanale-max-30-tem-po-sferam-biznesa-2027', heroIcon: 'ph-fill ph-megaphone', category: 'marketing', readingMinutes: 8,
    ctaInternal: P('avto-posting-kontent-plan', 'Заказать темы и автопостинг для канала'),
    title: 'О чём писать в канале MAX (Макс): 30 тем по сферам бизнеса',
    metaTitle: 'Идеи для канала в Максе (MAX): 30 тем для бизнеса',
    metaDescription: 'О чём писать в канале MAX (Макс): идеи для канала в максе по сферам бизнеса, 30 тем с примерами, кто может создать канал и план на две недели.',
    excerpt: '30 тем для канала в MAX: по пять для кафе, салонов, магазинов, ремонта, клиник и обучения, опта и производства. Как выбрать тему канала, кто может его создать и план на первые две недели.',
    tags: ['MAX', 'Макс', 'канал', 'идеи для постов', 'контент'],
    relatedSlugs: ['kontent-plan-max-kanala-2027', 'oficialnyy-kanal-kompanii-v-max-kak-podtverdit-organizaciyu-2026', 'posty-v-kanal-max-po-raspisaniyu-avtomaticheski-2026', 'vovlechennost-v-max-2027'] }),

  E({ slug: 'yandex-klaud-ne-rabotaet-zapasnoy-plan-dlya-sayta-i-bota-2027', heroIcon: 'ph-fill ph-cloud', category: 'security', readingMinutes: 8,
    ctaInternal: P('monitoring-bitriks24-i-serverov', 'Составить план восстановления'),
    title: 'Если Яндекс Клауд (Yandex Cloud) не работает: запасной план',
    metaTitle: 'Яндекс Клауд (Yandex Cloud) не работает: что делать',
    metaDescription: 'Яндекс Клауд (Yandex Cloud) не работает: как за 10 минут понять причину, что делать сайту и боту, webhook в MAX и Telegram, копии и запасной план.',
    excerpt: 'Не работает Яндекс Клауд: проверяем, авария это или ваша оплата, домен и webhook, что делать в первый час и какой запасной план для сайта и бота собрать за неделю.',
    tags: ['Яндекс Клауд', 'Yandex Cloud', 'авария облака', 'запасной план', 'бот'],
    relatedSlugs: ['sboy-dc-oblachnogo-provaydera-yandex-cloud-chto-delat-saytu-botu-crm-2026', 'hosting-poteryal-server-kak-biznesu-ne-ostatsya-bez-sajta-i-bota-2026', 'proverka-vosstanovleniya-iz-kopii-2026', 'sayt-upal-monitoring-sayta-i-domena-2026'] }),

];
