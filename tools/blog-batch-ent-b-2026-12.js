// Статьи под руководителей компаний с бюджетом от 1 млн ₽ (пакет «ent B», декабрь 2026):
// свой ИИ в закрытом контуре, ИИ в отделе продаж на 20+ менеджеров, замена зарубежного ПО.
// Каждая заканчивается разделом «как я работаю» и считает бюджет по позициям prices-data.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-08';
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

  E({ slug: 'svoy-ii-v-zakrytom-konture-kompanii-zhelezo-vnedrenie-okupaemost-2027', heroIcon: 'ph-fill ph-lock-key', readingMinutes: 11,
    ctaInternal: P('korporativnyy-mozg-rag', 'Обсудить корпоративный ИИ в закрытом контуре'),
    title: 'Свой ИИ на своём сервере для компании: сколько стоит и когда окупится',
    metaTitle: 'Свой ИИ в закрытом контуре: цена железа и внедрения',
    metaDescription: 'Языковая модель на своём сервере без выхода данных наружу: какие открытые модели ставить, цена железа и внедрения, формула окупаемости и когда проще облако.',
    excerpt: 'Директору нужен ИИ, который не отправляет договоры и персональные данные в чужое облако. Разбираю модели на декабрь 2026, цены железа, бюджет проекта по позициям, формулу окупаемости и случаи, когда свой сервер не нужен.',
    tags: ['свой ИИ', 'закрытый контур', 'локальные модели', '152-ФЗ', 'бюджет'],
    relatedSlugs: ['svoy-ai-server-dlya-biznesa-2027', 'lokalnyy-llm-vs-oblako-biznes-2027', 'gpu-dlya-lokalnyh-llm-2027', 'rag-sistemy-dlya-biznesa-2026'] }),

  E({ slug: 'ii-v-otdele-prodazh-i-koll-centre-20-menedzherov-pilot-byudzhet-2027', heroIcon: 'ph-fill ph-headset', category: 'sales', readingMinutes: 11,
    ctaInternal: P('ai-analiz-zvonkov-prodazh', 'Обсудить разбор звонков для отдела продаж'),
    title: 'ИИ в отделе продаж и колл-центре: звонки, оценка, подсказки, цена',
    metaTitle: 'ИИ в отделе продаж: разбор звонков, пилот, бюджет',
    metaDescription: 'Расшифровка звонков, оценка менеджеров и итог в сделке для отдела от 20 человек: пилот на пяти менеджерах, метрики до и после, 152-ФЗ и бюджет по статьям.',
    excerpt: 'Для отдела от 20 менеджеров разбираю корпоративный сценарий: что ИИ делает надёжно, как провести пилот на пяти менеджерах, какие метрики мерить, как избежать саботажа и сколько это стоит.',
    tags: ['ИИ в продажах', 'анализ звонков', 'колл-центр', '152-ФЗ', 'бюджет'],
    relatedSlugs: ['ii-slushaet-zvonki-prodazh-2026', 'analiz-zvonkov-menedzherov-neyrosetyu-2026', 'bitrix24-telefoniya-ii-razbor-zvonkov-kartochka-sdelki-2026', 'ii-assistent-otdela-prodazh-2026'] }),

  E({ slug: 'zamena-zarubezhnogo-po-na-rossiyskoe-ili-svoe-etapy-byudzhet-2027', heroIcon: 'ph-fill ph-arrows-left-right', readingMinutes: 11,
    ctaInternal: SV('russian-stack-migration', 'Обсудить переход на российское ПО'),
    title: 'Замена зарубежного ПО на российское или своё: что менять и цена',
    metaTitle: 'Замена зарубежного ПО на российское: этапы и бюджет',
    metaDescription: 'Как заменить зарубежное ПО в компании: инвентаризация, матрица «сейчас, позже, оставить», типовые замены, перенос данных и бюджет по этапам из прайса.',
    excerpt: 'Руководителю нужен план, а не список аналогов. Разбираю инвентаризацию ПО, матрицу решений, типовые замены, собственное решение как вариант, перенос данных, этапы и бюджет по позициям.',
    tags: ['импортозамещение', 'российское ПО', 'перенос данных', 'бюджет', 'миграция'],
    relatedSlugs: ['importozameshchenie-po-2026', 'importozameshchenie-crm-2026', 'uyti-s-bitrix24-na-svoyu-sistemu-bez-ostanovki-2026', 'perehod-s-crm-na-crm-perenos-dannyh-2026'] }),

];
