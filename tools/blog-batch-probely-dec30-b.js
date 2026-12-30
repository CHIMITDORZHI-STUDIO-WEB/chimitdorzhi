// 30.12.2026, партия 55, часть B: цена RAG системы, стоимость аудита сайта на соответствие закону.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (path, label) => ({ url: `${S}${path}`, label });

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'rag-sistema-na-zakaz-cena-2027', category: 'ai-dev', heroIcon: 'ph-fill ph-magnifying-glass',
    title: 'RAG система на заказ: цена, состав работ и расчет на 1200 файлов',
    metaTitle: 'RAG система на заказ: цена и расчет на 1200 файлов',
    metaDescription: 'RAG система простыми словами: из чего складывается цена, расчет на примере 1200 файлов, когда хватит готового сервиса и что требует 152-ФЗ. От 150 000 ₽.',
    excerpt: 'Что влияет на смету поиска по документам, как разобрать архив примерно в 1200 файлов, какие готовые сервисы попробовать сначала и что прислать для оценки.',
    tags: ['rag система', 'разработка rag систем', 'поиск по документам', 'rag цена', 'база знаний с ии'],
    ctaInternal: P('/services/rag-systems/', 'RAG-системы для документов'),
    servicesOffer: { title: 'Что я делаю для поиска по документам', services: [
      { icon: 'ph-fill ph-files', label: 'Опись архива и отбор действующих редакций' },
      { icon: 'ph-fill ph-magnifying-glass', label: 'Ответы со ссылкой на файл' },
      { icon: 'ph-fill ph-lock-key', label: 'Доступ по ролям и журнал обращений' },
      { icon: 'ph-fill ph-hard-drives', label: 'Размещение на вашем сервере' },
    ]},
    relatedSlugs: ['rag-sistemy-dlya-biznesa-2026', 'finetuning-rag-api-chto-vybrat-2027', 'korporativnyy-ai-assistent-na-svoih-dannyh-2027', 'baza-znaniy-spravochnyy-portal-keys-2026'] }),

  E({ slug: 'audit-sayta-na-sootvetstvie-zakonu-stoimost-2027', category: 'legal', heroIcon: 'ph-fill ph-shield-check',
    title: 'Аудит сайта на соответствие требованиям закона: стоимость и состав',
    metaTitle: 'Аудит сайта на соответствие требованиям: стоимость и состав',
    metaDescription: 'Аудит сайта на соответствие требованиям закона: что проверяют, стоимость от 15 000 ₽ по 152-ФЗ, штрафы по КоАП, отчет на руки и бесплатная самопроверка.',
    excerpt: 'Персональные данные, cookie, реклама и права покупателей: что входит в проверку, от чего зависит цена и что можно посмотреть самому.',
    tags: ['аудит сайта на соответствие требованиям', 'аудит сайта на соответствие 152 фз', 'стоимость аудита сайта', 'проверка сайта по закону', '152-фз'],
    ctaInternal: P('/services/rkn-audit/', 'Аудит сайта по 152-ФЗ'),
    servicesOffer: { title: 'Что я делаю при аудите сайта', services: [
      { icon: 'ph-fill ph-list-magnifying-glass', label: 'Перечень форм, скриптов и получателей данных' },
      { icon: 'ph-fill ph-cookie', label: 'Проверка cookie до и после согласия' },
      { icon: 'ph-fill ph-file-text', label: 'Отчет с нормами и очередью правок' },
      { icon: 'ph-fill ph-wrench', label: 'Исправления на сайте' },
    ]},
    relatedSlugs: ['audit-152-fz-2026', 'audit-sayta-po-152-fz-dokazatelstva-keys-2026', 'politika-obrabotki-pd-obrazec-2026', 'soglasie-na-obrabotku-pd-2026'] }),

];
