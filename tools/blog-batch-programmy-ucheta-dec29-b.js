// Статьи «программа для …»: ТОиР, АЗС, шины автопарка, спецтехника (партия 29.12.2026, пакет B).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-29';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для учёта', services: [
  { icon: 'ph-fill ph-app-window', label: 'Веб-программы учёта под ваш процесс' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Связка с 1С и учётными системами' },
  { icon: 'ph-fill ph-chat-circle', label: 'Боты в MAX и Telegram для заявок и отметок' },
  { icon: 'ph-fill ph-chart-bar', label: 'Отчёты и напоминания руководителю' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development',
      ctaInternal: P('programma-ucheta-na-zakaz', 'Программа учёта под ваш процесс'),
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'programma-toir-remont-i-obsluzhivanie-oborudovaniya-2027', heroIcon: 'ph-fill ph-wrench',
    title: 'Программа ТОиР: обслуживание и ремонт оборудования предприятия',
    metaTitle: 'Программа ТОиР для предприятия: ремонт оборудования',
    metaDescription: 'Программа ТОиР: реестр оборудования, график ППР, дефекты, наряды, запчасти и простои. Готовые системы и своя программа от 300 000 ₽.',
    excerpt: 'Из чего состоит программа ТОиР, как построить реестр и график ППР, что есть из готового и когда нужна своя.',
    tags: ['ТОиР', 'ремонт оборудования', 'ППР', 'главный механик', 'простои'],
    relatedSlugs: ['grafik-to-i-remontov-oborudovaniya-2026', 'programma-dlya-ucheta-oborudovaniya-2027', 'programma-dlya-ucheta-remontov-2027', 'programma-dlya-ucheta-spectehniki-2027'] }),

  E({ slug: 'programma-dlya-azs-2027', heroIcon: 'ph-fill ph-gas-pump',
    title: 'Программа для АЗС: смены, резервуары, колонки и учет топлива',
    metaTitle: 'Программа для АЗС: учет топлива, смены и лояльность',
    metaDescription: 'Программа для АЗС: смены, резервуары, колонки, карты, талоны и лояльность. Что брать готовым и что дописать вокруг, от 60 000 ₽.',
    excerpt: 'Что должна вести программа на заправке, какие готовые решения есть, что проверить и что разумно дописать поверх них.',
    tags: ['АЗС', 'учет топлива', 'сменный отчет', 'топливные карты', 'лояльность'],
    relatedSlugs: ['uchet-topliva-i-gsm-po-mashinam-2026', 'toplivnye-karty-v-1c-zagruzka-zapravok-2026', 'sistema-kontrolya-topliva-datchiki-slivy-i-otchet-2027', 'karta-loyalnosti-v-telefone-bez-prilozheniya-2026'] }),

  E({ slug: 'programma-dlya-ucheta-shin-2027', heroIcon: 'ph-fill ph-tire',
    title: 'Программа для учета шин автопарка: установка, пробег и списание',
    metaTitle: 'Программа для учета шин автопарка: пробег и списание',
    metaDescription: 'Программа для учета шин: карточка, ось и позиция, пробег, замеры протектора и списание. Excel, 1С или своя программа от 300 000 ₽.',
    excerpt: 'Что вести по каждой шине, как считать пробег, какие проверки встроить в установку и чем заменить таблицу.',
    tags: ['учет шин', 'автопарк', 'пробег шин', 'списание шин', '1С'],
    relatedSlugs: ['uchet-avtoparka-putevye-listy-2026', 'programma-dlya-ucheta-spectehniki-2027', 'programma-toir-remont-i-obsluzhivanie-oborudovaniya-2027', 'programma-dlya-shinomontazha-zapis-hranenie-shin-uchet-2027'] }),

  E({ slug: 'programma-dlya-ucheta-spectehniki-2027', heroIcon: 'ph-fill ph-tractor',
    title: 'Программа учета спецтехники: моточасы, смены, топливо и ТО',
    metaTitle: 'Программа учета спецтехники: моточасы, топливо и ТО',
    metaDescription: 'Программа учета спецтехники своего парка: сменные рапорты, моточасы, топливо, ТО и сроки документов. Варианты и своя от 300 000 ₽.',
    excerpt: 'Сменный рапорт, источники моточасов, топливо, обслуживание по наработке и документы: что вести и в чем.',
    tags: ['спецтехника', 'моточасы', 'сменный рапорт', 'топливо', 'техобслуживание'],
    relatedSlugs: ['programma-toir-remont-i-obsluzhivanie-oborudovaniya-2027', 'programma-dlya-ucheta-shin-2027', 'uchet-topliva-i-gsm-po-mashinam-2026', 'kalkulyator-arendy-spectehniki-2026'] }),

];
