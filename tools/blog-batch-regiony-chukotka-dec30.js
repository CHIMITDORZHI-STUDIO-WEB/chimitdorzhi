// 30.12.2026: статья под Чукотку (настройка 1С, завоз и слабая связь).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));
const slug = 'nastroyka-1s-v-anadyre-2027';
const html = C(slug);

module.exports = [{
  slug, heroIcon: 'ph-fill ph-gear', published: true, datePublished: D, dateModified: D, readingMinutes: 4, category: 'development',
  toc: tocFrom(html), contentHtml: html,
  title: 'Настройка 1С в Анадыре и на Чукотке: завоз и слабая связь',
  metaTitle: 'Настройка 1С в Анадыре: услуги и цены',
  metaDescription: 'Настройка 1С в Анадыре, Билибино и Певеке: заявка на навигацию, себестоимость с доставкой, работа при слабой связи, ЗУП. От 2 700 ₽ за час.',
  excerpt: 'Как собрать заявку на завоз из данных 1С, настраивать базу при слабой связи и что проверить в северной зарплате.',
  tags: ['настройка 1с анадырь', '1с чукотка', 'программист 1с анадырь', 'северный завоз 1с', 'настройка 1с зуп'],
  ctaInternal: { url: `${S}/predlozheniya/integraciya-sistem/`, label: 'Интеграция 1С и других систем' },
  servicesOffer: { title: 'Что я делаю для 1С на Чукотке', services: [
    { icon: 'ph-fill ph-package', label: 'Учёт завоза и товаров в пути' },
    { icon: 'ph-fill ph-file-text', label: 'Отчёт для заявки на навигацию' },
    { icon: 'ph-fill ph-wifi-slash', label: 'Работа и обмены при слабой связи' },
    { icon: 'ph-fill ph-wrench', label: 'Доработка без лишних изменений типовой базы' },
  ] },
  relatedSlugs: ['nastroyka-1s-v-magadane-2027', 'nastroyka-1s-v-petropavlovske-kamchatskom-2027', 'nastroyka-1s-v-yakutske-2027', 'nastroyka-1s-upravlenie-torgovley-pod-sklad-i-prodazhi-2027'],
}];
