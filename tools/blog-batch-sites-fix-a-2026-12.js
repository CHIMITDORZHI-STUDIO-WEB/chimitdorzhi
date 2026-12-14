// Статьи про ремонт сайтов: 1С-Битрикс (обновление, ускорение, лечение), вирус на WordPress, сайт не в поиске Яндекса (декабрь 2026).
// Цены из tools/prices-data.js, лицензии и платные сервисы третьих сторон считаются отдельно.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-11';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-magnifying-glass', label: 'Технический аудит сайта и план исправлений' },
  { icon: 'ph-fill ph-shield-check', label: 'Лечение после взлома и защита сайта' },
  { icon: 'ph-fill ph-gauge', label: 'Ускорение и обновление сайтов' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Обмен сайта с 1С, CRM и мессенджерами' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 9, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'sayt-na-1s-bitriks-obnovlenie-uskorenie-lechenie-posle-vzloma-2026', heroIcon: 'ph-fill ph-wrench', readingMinutes: 10,
    ctaInternal: P('audit-i-uskorenie-sayta', 'Оставить заявку на аудит сайта на Битриксе'),
    title: '1С-Битрикс (1C-Bitrix): обновление, ускорение и лечение после взлома',
    metaTitle: 'Сайт на 1С-Битрикс (1C-Bitrix): обновление и лечение',
    metaDescription: 'Сайт на 1С-Битрикс тормозит, не обновлялся или взломан: порядок обновления ядра, лицензия, PHP, кеш и композит, следы взлома, обмен с 1С и цены работ.',
    excerpt: 'Старый сайт на 1С-Битрикс с просроченной лицензией, медленный и с риском взлома. Разбираю порядок обновления ядра и модулей, продление лицензии, переход на новый PHP, кеш и композитный режим, следы взлома, обмен с 1С и бюджет работ.',
    tags: ['1С-Битрикс', 'обновление сайта', 'скорость сайта', 'взлом сайта', 'обмен с 1С'],
    relatedSlugs: ['vzlomali-sayt-chto-delat-2026', 'obmen-1c-s-saytom-perestal-rabotat-2026', 'skorost-sayta-pagespeed-chto-chinit-2026', 'chek-list-bezopasnosti-sayta-47-punktov'] }),

  E({ slug: 'virus-na-sayte-wordpress-kak-nayti-vylechit-zakryt-2026', heroIcon: 'ph-fill ph-bug', readingMinutes: 10,
    ctaInternal: P('audit-i-uskorenie-sayta', 'Оставить заявку на лечение сайта'),
    title: 'Вирус на сайте WordPress (Вордпресс): как найти, вылечить и закрыть',
    metaTitle: 'Вирус на сайте WordPress (Вордпресс): найти и вылечить',
    metaDescription: 'Как найти вирус на сайте WordPress: редиректы, спам-страницы, проверка файлов и базы, пароли, плагины, обновления, копии и снятие пометки Яндекса.',
    excerpt: 'Заражённый WordPress перекидывает посетителей с телефона, плодит спам-страницы и получает пометку в Яндексе. Показываю порядок: копия, пароли, сверка файлов с эталоном, чистка базы, обновления, перепроверка в Вебмастере и защита на будущее.',
    tags: ['WordPress', 'вирус на сайте', 'взлом сайта', 'безопасность сайта', 'Яндекс Вебмастер'],
    relatedSlugs: ['vzlomali-sayt-chto-delat-2026', 'chek-list-bezopasnosti-sayta-47-punktov', 'rezervnye-kopii-vazhnee-chem-kazhetsya-2026', 'menedzher-paroley-vazhnee-antivirusa-2026'] }),

  E({ slug: 'sayta-net-v-poiske-yandeksa-pochemu-kak-proverit-2026', heroIcon: 'ph-fill ph-magnifying-glass', readingMinutes: 11,
    ctaInternal: P('audit-i-uskorenie-sayta', 'Оставить заявку на проверку индексации'),
    title: 'Сайта нет в поиске Яндекса: почему и как проверить самому',
    metaTitle: 'Сайта нет в поиске Яндекса: почему и как проверить',
    metaDescription: 'Сайт не находится в Яндексе: проверка за час в Вебмастере, robots.txt и noindex, карта сайта и переобход, дубли, санкции, переезд, молодой сайт и скорость.',
    excerpt: 'Сайт запустили, а в Яндексе его нет даже по названию. Разбираю, как проверить самому: site:, отчёты Вебмастера, robots.txt и noindex, карта сайта, переобход и IndexNow, дубли, нарушения, переезд и чек-лист на один час.',
    tags: ['Яндекс', 'индексация', 'Яндекс Вебмастер', 'robots.txt', 'SEO'],
    relatedSlugs: ['yandeks-vebmaster-dlya-vladelca-biznesa-2026', 'pereezd-sayta-bez-poteri-poziciy-2026', 'tehnicheskiy-audit-sayta-404-2026', 'seo-audit-bloga-1500-statey-keys-2026'] }),

];
