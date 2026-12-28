// Статьи про геймификацию персонала, разработку игр на заказ и обучающие игры (партия 28.12.2026, часть a).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-28';
const S = 'https://chimitdorzhi.tech';
const P = (path, label) => ({ url: `${S}${path}`, label });

const SVC = { title: 'Что я делаю с играми и обучением', services: [
  { icon: 'ph-fill ph-game-controller', label: 'Игры на заказ для веба, мессенджеров и телефона' },
  { icon: 'ph-fill ph-chart-bar', label: 'Геймификация для сотрудников и клиентов' },
  { icon: 'ph-fill ph-graduation-cap', label: 'Игровые тренажеры и обучающие приложения' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Связка с 1С, CRM и ботами' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'igry-dlya-biznesa',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'geymifikaciya-personala-2027', heroIcon: 'ph-fill ph-users-three',
    title: 'Геймификация персонала: мотивация, обучение и адаптация без самообмана',
    metaTitle: 'Геймификация персонала: мотивация, обучение и цена',
    metaDescription: 'Геймификация персонала в управлении, обучении и адаптации: что говорят ТК РФ и налоги, когда хватит готовой платформы и своя от 150 000 ₽.',
    excerpt: 'Четыре задачи под одним названием, первая версия, призы и рейтинги по закону, готовые платформы и когда нужна своя система.',
    tags: ['геймификация персонала', 'мотивация сотрудников', 'адаптация', 'обучение персонала', 'ТК РФ'],
    ctaInternal: P('/predlozheniya/geymifikaciya-obucheniya-personala/', 'Геймификация обучения и адаптации'),
    relatedSlugs: ['geymifikaciya-otdela-prodazh-i-sotrudnikov-2027', 'onbording-sotrudnikov-cherez-igru-2026', 'komandnaya-igra-mezhdu-filialami-seti-2026', 'razrabotka-obuchayushchih-igr-2027'] }),

  E({ slug: 'razrabotka-igr-na-zakaz-2027', heroIcon: 'ph-fill ph-game-controller',
    title: 'Разработка игр на заказ: этапы, что прислать и из чего складывается цена',
    metaTitle: 'Разработка игр на заказ: этапы и цена от 100 000 ₽',
    metaDescription: 'Разработка игр на заказ по шагам: прототип, графика, права на код, что прислать для оценки и цена от 100 000 ₽. Когда хватит конструктора.',
    excerpt: 'Как заказать игру: этапы и результат каждого, что должна уметь первая версия, права по ГК, цены и частые поломки.',
    tags: ['разработка игр на заказ', 'заказать игру', 'игры для бизнеса', 'прототип', 'авторские права'],
    ctaInternal: P('/development/games/', 'Разработка игр на заказ'),
    relatedSlugs: ['skolko-stoit-igra-dlya-biznesa-2026', 'tehzadanie-na-igru-dlya-biznesa-2026', 'razrabotka-mobilnoy-igry-pod-klyuch-2027', 'razrabotka-obuchayushchih-igr-2027'] }),

  E({ slug: 'razrabotka-obuchayushchih-igr-2027', heroIcon: 'ph-fill ph-graduation-cap',
    title: 'Разработка обучающих игр для сотрудников, учебных центров и клиентов',
    metaTitle: 'Разработка обучающих игр для сотрудников и клиентов',
    metaDescription: 'Разработка обучающих игр и тренажеров: форматы, первая версия, когда хватит H5P или iSpring и сколько стоит своя игра, от 100 000 ₽.',
    excerpt: 'Кому нужна обучающая игра, форматы от квиза до симулятора, что должна уметь первая версия и когда достаточно конструктора.',
    tags: ['разработка обучающих игр', 'тренажер для сотрудников', 'обучающая игра', 'обучение персонала', 'H5P'],
    ctaInternal: P('/predlozheniya/igrovoy-trenazher-obucheniya/', 'Игровой тренажер для обучения'),
    relatedSlugs: ['igrovoy-trenazher-standartov-servisa-2026', 'godot-trenazhery-obucheniya-2026', 'h5p-interaktivnye-uroki-2026', 'geymifikaciya-personala-2027'] }),

];
