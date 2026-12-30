// 30.12.2026, партия 54, часть A: Хорриот, СДИЗ ФГИС «Зерно», ФГИС «Сатурн».
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'industries', toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'horriot-i-uchet-skota-v-hozyaystve-2027', heroIcon: 'ph-fill ph-cow',
    title: 'Хорриот: вход, сроки и свой учет скота без двойного ввода',
    metaTitle: 'Хорриот: вход, сроки и свой учет скота без двойного ввода',
    metaDescription: 'Хорриот: официальный вход, кто и в какие сроки передает сведения о животных, доступ по API и свой учет стада без повторного набора. Учет от 60 000 ₽.',
    excerpt: 'Где входить, что и за сколько дней передавать, как получить доступ и как вести стадо в своей программе, чтобы не набирать животных дважды.',
    tags: ['хорриот', 'маркировка животных', 'учет скота', 'ветис api', 'программа для фермы'],
    ctaInternal: P('programma-ucheta-na-zakaz', 'Программа учета на заказ'),
    servicesOffer: { title: 'Что я делаю для учета стада', services: [
      { icon: 'ph-fill ph-device-mobile', label: 'Запись событий в коровнике с телефона' },
      { icon: 'ph-fill ph-bell', label: 'Очередь на передачу и напоминания о сроках' },
      { icon: 'ph-fill ph-arrows-clockwise', label: 'Связь с ВетИС.API после получения доступа' },
      { icon: 'ph-fill ph-file-xls', label: 'Перенос поголовья из таблиц' },
    ]},
    relatedSlugs: ['programma-ucheta-skota-i-molochnoy-fermy-2027', 'gps-trekking-skota-osheyniki-2026', 'peredacha-dannyh-bez-svyazi-v-pole-2026', 'sklad-bez-1c-uchet-na-telefone-2026'] }),

  E({ slug: 'fgis-zerno-i-sdiz-iz-uchetnoy-programmy-2027', heroIcon: 'ph-fill ph-grains',
    title: 'СДИЗ ФГИС «Зерно» из учетной программы: сроки и настройка обмена',
    metaTitle: 'СДИЗ ФГИС «Зерно» из учетной программы: как настроить',
    metaDescription: 'СДИЗ ФГИС «Зерно»: кто и в какие сроки оформляет, что дает 1С, в каком порядке вносить данные и когда хватит кабинета. Обмен из 1С от 20 000 ₽.',
    excerpt: 'Сроки оформления, цепочка данных от весовой до погашения, типовой обмен в 1С и случаи, когда достаточно личного кабинета.',
    tags: ['сдиз фгис зерно', '1с фгис зерно', 'интеграция 1с', 'учет зерна', 'элеватор'],
    ctaInternal: P('integraciya-sistem', 'Интеграция 1С и других систем'),
    servicesOffer: { title: 'Что я делаю для учета зерна', services: [
      { icon: 'ph-fill ph-arrows-clockwise', label: 'Обмен с ФГИС «Зерно» из 1С' },
      { icon: 'ph-fill ph-scales', label: 'Связка весовой и партий без перенабора' },
      { icon: 'ph-fill ph-list-checks', label: 'Список неоформленных и непогашенных СДИЗ' },
      { icon: 'ph-fill ph-wrench', label: 'Доработка отчетов и форм 1С' },
    ]},
    relatedSlugs: ['merkuriy-fgis-zerno-eis-iz-1s-oshibki-obmena-2026', 'programma-dlya-elevatora-uchet-zerna-2027', 'fgis-saturn-zhurnal-obrabotok-poley-2027', 'crm-dlya-agrobiznesa-2026'] }),

  E({ slug: 'fgis-saturn-zhurnal-obrabotok-poley-2027', heroIcon: 'ph-fill ph-leaf',
    title: 'ФГИС «Сатурн» и журнал обработок полей с телефона агронома',
    metaTitle: 'ФГИС «Сатурн»: вход, сроки и журнал обработок полей',
    metaDescription: 'ФГИС «Сатурн»: официальный вход, сроки внесения применения, оповещение пчеловодов, журнал обработок и склад химии. Свой журнал от 60 000 ₽.',
    excerpt: 'Что и когда вносить, как вести журнал обработок с телефона, контролировать сроки ожидания и склад химии, и когда хватит кабинета и тетради.',
    tags: ['фгис сатурн', 'фгис сатурн 1с', 'журнал обработок', 'пестициды', 'учет агронома'],
    ctaInternal: P('programma-ucheta-na-zakaz', 'Программа учета на заказ'),
    servicesOffer: { title: 'Что я делаю для агрослужбы', services: [
      { icon: 'ph-fill ph-device-mobile', label: 'Журнал обработок на телефоне агронома' },
      { icon: 'ph-fill ph-bell', label: 'Даты оповещения, отчета и ожидания' },
      { icon: 'ph-fill ph-package', label: 'Склад химии по партиям и акты' },
      { icon: 'ph-fill ph-arrows-clockwise', label: 'Обмен с «Сатурном» из 1С' },
    ]},
    relatedSlugs: ['fgis-zerno-i-sdiz-iz-uchetnoy-programmy-2027', 'crm-dlya-agrobiznesa-2026', 'peredacha-dannyh-bez-svyazi-v-pole-2026', 'sklad-bez-1c-uchet-na-telefone-2026'] }),

];
