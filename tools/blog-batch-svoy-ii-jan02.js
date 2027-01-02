// 02.01.2027: свой ИИ для компании, темы из Вордстата (сервер, Ollama, корпоративная нейросеть, документы).
const C = (s) => require('./blog-content-' + s + '.js');
const S = 'https://chimitdorzhi.tech';
const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => ({ id: m[1], text: m[2] }));
const SERVICES = { title: 'Что еще сделаю удаленно', services: [
  { icon: 'ph-fill ph-hard-drives', label: 'Свой ИИ на сервере компании' },
  { icon: 'ph-fill ph-files', label: 'Разбор и поиск по документам' },
  { icon: 'ph-fill ph-robot', label: 'ИИ-агенты и боты' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Связь с 1С, CRM и сайтом' },
] };
const E = (o) => {
  const html = C(o.slug);
  return Object.assign({ published: true, datePublished: '2027-01-02', dateModified: '2027-01-02', readingMinutes: 7, category: 'ai-dev',
    ctaInternal: { url: S + o.offer, label: 'Обсудить задачу' }, servicesOffer: SERVICES, toc: tocFrom(html) }, o, { contentHtml: html });
};
module.exports = [
  {
    slug: 'kakoy-server-dlya-ii-kupit-ili-arendovat-2027',
    heroIcon: 'ph-fill ph-hard-drives',
    title: 'Сервер для ИИ и ИИ-агента: какое железо взять, купить или арендовать',
    metaTitle: 'Сервер для ИИ: купить или арендовать',
    metaDescription: 'Сервер для ИИ и ИИ-агента: сколько нужно видеопамяти, что еще важно кроме карты и как посчитать, что выгоднее, аренда или покупка. Работа от 15 000 ₽.',
    excerpt: 'Таблица по видеопамяти, отличие агента от чата и простая формула окупаемости с примером.',
    tags: ['сервер для ИИ', 'видеокарта', 'ИИ-агент', 'аренда сервера'],
    relatedSlugs: ['nastroyka-ollama-na-servere-kompanii-2027', 'gpu-dlya-lokalnyh-llm-2027', 'svoy-ii-v-zakrytom-konture-kompanii-zhelezo-vnedrenie-okupaemost-2027'],
    offer: '/predlozheniya/privatnoe-ai-oblako/',
  },
  {
    slug: 'nastroyka-ollama-na-servere-kompanii-2027',
    heroIcon: 'ph-fill ph-gear-six',
    title: 'Настройка Ollama на сервере компании под ключ: что менять после установки',
    metaTitle: 'Настройка Ollama на сервере компании',
    metaDescription: 'Настройка Ollama для компании: доступ без открытого порта, контекст, параллельные запросы, отключение облака и проверка видеокарты. От 15 000 ₽.',
    excerpt: 'Настройки по умолчанию рассчитаны на одного человека. Что изменить, чтобы работала вся команда и данные не уходили наружу.',
    tags: ['Ollama', 'настройка', 'локальная нейросеть', 'безопасность'],
    relatedSlugs: ['kakoy-server-dlya-ii-kupit-ili-arendovat-2027', 'ollama-svoy-chatgpt-na-servere-2026', 'vllm-ili-ollama-server-pod-nagruzku-2026'],
    offer: '/predlozheniya/privatnoe-ai-oblako/',
  },
  {
    slug: 'korporativnaya-neyroset-dlya-vseh-sotrudnikov-2027',
    heroIcon: 'ph-fill ph-users-three',
    title: 'Корпоративная нейросеть: один доступ для всех сотрудников и права на документы',
    metaTitle: 'Корпоративная нейросеть для компании',
    metaDescription: 'Корпоративная нейросеть для компании: из чего состоит, сколько человек выдержит сервер, как разделить права и какую программу взять. От 100 000 ₽.',
    excerpt: 'Чем заменить личные аккаунты сотрудников: один адрес внутри компании, группы, права на документы и правила.',
    tags: ['корпоративная нейросеть', 'нейросеть для компании', 'Open WebUI', 'права доступа'],
    relatedSlugs: ['nastroyka-ollama-na-servere-kompanii-2027', 'korporativnyy-ai-assistent-na-svoih-dannyh-2027', 'librechat-korporativnyy-chatgpt-2026'],
    offer: '/predlozheniya/privatnoe-ai-oblako/',
  },
  {
    slug: 'neyroset-dlya-analiza-dokumentov-na-svoem-servere-2027',
    heroIcon: 'ph-fill ph-file-magnifying-glass',
    title: 'Нейросеть для анализа документов на своем сервере: файлы не уходят наружу',
    metaTitle: 'Нейросеть для анализа документов',
    metaDescription: 'Нейросеть для анализа документов на своем сервере: договоры, акты и анкеты, проверки правилами, замер точности до покупки. От 100 000 ₽.',
    excerpt: 'Как разбирать договоры и акты моделью у себя: что проверяют расчетом, где модель ошибается и как принять работу.',
    tags: ['анализ документов', 'распознавание', 'свой сервер', '152-ФЗ'],
    relatedSlugs: ['ii-yurist-proverka-dogovorov-2026', 'paperless-ngx-arhiv-dokumentov-2026', 'kakoy-server-dlya-ii-kupit-ili-arendovat-2027'],
    offer: '/predlozheniya/ai-ocr-dokumentov/',
  },
].map(E);
