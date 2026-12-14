// Статьи про 1С на удалёнке (партия 11.12.2026, пакет A): ускорение, обновление доработанной базы, переезд на сервер.
// Бюджеты складываются из позиций tools/prices-data.js, лицензии 1С и Windows оплачиваются поставщику отдельно.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-11';
const S = 'https://chimitdorzhi.tech';
const SV = (slug, label) => ({ url: `${S}/services/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-database', label: 'Сопровождение, обновление и ускорение 1С' },
  { icon: 'ph-fill ph-hard-drives', label: 'Сервер для 1С, копии и удалённый доступ' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Обмены 1С с сайтом, CRM и другими базами' },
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

  E({ slug: '1s-tormozit-chto-uskorit-udalenno-poryadok-i-cena-2026', heroIcon: 'ph-fill ph-gauge', category: 'expert', readingMinutes: 10,
    ctaInternal: SV('it-audit', 'Технический аудит: почему тормозит 1С, разбор и смета'),
    title: '1С тормозит: что ускорить удалённо, в каком порядке и сколько стоит',
    metaTitle: '1С тормозит: что ускорить удалённо и сколько стоит',
    metaDescription: 'Почему тормозит 1С и что ускорить удалённо: файловая база, регламентные задания, ошибки базы, индексы СУБД, блокировки, обмены, железо. Порядок работ и цены.',
    excerpt: 'Восемь мест, где тормозит 1С, и порядок работ от дешёвого к дорогому: замер, настройки без затрат, обслуживание базы, обмены и отчёты, сервер и железо. Что делается удалённо, что требует человека на месте, и бюджет суммой позиций.',
    tags: ['1С', 'ускорение 1С', 'файловая база', 'сервер 1С', 'технический аудит'],
    relatedSlugs: ['uskorenie-1c-postgresql', 'rezervnoe-kopirovanie-1c-2026', '1c-v-oblake-ili-na-svoem-servere-2026', 'podderzhka-1s-i-it-irkutsk-udalenno-chto-bez-vyezda-2027'] }),

  E({ slug: 'obnovlenie-dorabotannoy-1s-bez-prostoya-2026', heroIcon: 'ph-fill ph-arrows-clockwise', readingMinutes: 10,
    ctaInternal: SV('it-audit', 'Опись доработок и смета на обновление 1С'),
    title: 'Обновление доработанной 1С: почему ломается и как обновить без простоя',
    metaTitle: 'Обновление доработанной 1С без простоя: порядок',
    metaDescription: 'Почему доработанная 1С ломается при обновлении и как обновить без простоя: снятие с поддержки, сравнение и объединение, тест на копии, расширения, обмены.',
    excerpt: 'Доработанная 1С ломается при обновлении из-за правок в типовых объектах. Разбираю, как оценить масштаб, порядок обновления на копии с проверкой по сценариям и обменов, перенос доработок в расширения и бюджет по часам.',
    tags: ['1С', 'обновление 1С', 'расширения 1С', 'снятие с поддержки', 'сопровождение 1С'],
    relatedSlugs: ['dorabotki-1c-cherez-rasshireniya-2026', 'prinimaem-chuzhuyu-1s-pasport-dorabotok-ishodniki-2026', 'obmen-zup-i-buhgalteriya-posle-obnovleniya-kd2-rib-2026', 'quickemu-virtualnaya-mashina-s-windows-odnoy-komandoy-dlya-starogo-po-2026'] }),

  E({ slug: 'perenos-1s-s-pk-buhgaltera-na-server-2026', heroIcon: 'ph-fill ph-hard-drives', readingMinutes: 10,
    ctaInternal: SV('secure-remote-access', 'Удалённый доступ к 1С: разбор и смета'),
    title: 'Перенос 1С с ПК бухгалтера на сервер: работа из дома и из филиалов',
    metaTitle: 'Перенос 1С на сервер: работа из дома и филиалов',
    metaDescription: 'Как перенести 1С с компьютера бухгалтера на сервер: офис, аренда или облако, вход через удалённый стол, веб-клиент и VPN, лицензии, копии, шаги и цена.',
    excerpt: 'База 1С на компьютере бухгалтера держится на одном диске и одном человеке. Пошаговый переезд на сервер за неделю без остановки учёта, способы входа из дома и филиалов, лицензии, копии и что меняется в работе бухгалтера.',
    tags: ['1С', 'сервер 1С', 'удалённый доступ', 'удалённый рабочий стол', 'резервные копии'],
    relatedSlugs: ['1c-v-oblake-ili-na-svoem-servere-2026', 'nps-dostup-k-ustroystvam-i-servisam-bez-belogo-ip-2026', 'rezervnoe-kopirovanie-1c-2026', 'easytier-mesh-set-mezhdu-filialami-bez-centralnogo-servera-1s-kamery-printery-2026'] }),

];
