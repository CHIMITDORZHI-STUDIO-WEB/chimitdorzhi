// 02.01.2027: статьи про ЭТрН и Честный знак.
const C = (s) => require('./blog-content-' + s + '.js');
const S = 'https://chimitdorzhi.tech';
const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => ({ id: m[1], text: m[2] }));
const SERVICES = {"title": "Что еще сделаю удаленно", "services": [{"icon": "ph-fill ph-gear", "label": "Настройка и доработка 1С"}, {"icon": "ph-fill ph-robot", "label": "Боты в Telegram и MAX"}, {"icon": "ph-fill ph-plugs-connected", "label": "Обмен с сайтом и банком"}, {"icon": "ph-fill ph-chart-bar", "label": "Отчеты и программы учета"}]};
const E = (o) => {
  const html = C(o.slug);
  return Object.assign({ published: true, datePublished: '2027-01-02', dateModified: '2027-01-02', readingMinutes: 7, category: 'development',
    ctaInternal: { url: S + o.offer, label: 'Обсудить задачу' }, servicesOffer: SERVICES, toc: tocFrom(html) }, o, { contentHtml: html });
};
module.exports = [
  {
    "slug": "nastroyka-etrn-pod-klyuch-chto-vhodit-i-cena-2027",
    "heroIcon": "ph-fill ph-truck",
    "title": "Настройка ЭТрН под ключ: что входит и сколько стоит",
    "metaTitle": "Настройка ЭТрН под ключ: услуги и цена",
    "metaDescription": "Услуги по настройке ЭТрН: что входит в работу под ключ, что оплачивается отдельно, как принимать результат. Подключение ЭДО и подписи от 10 000 ₽.",
    "excerpt": "Из чего состоит настройка ЭТрН, что остается на вашей стороне и как понять, что работа действительно сделана.",
    "tags": [
      "настройка ЭТрН",
      "услуги по настройке ЭТрН",
      "ЭПД",
      "1С",
      "электронная подпись"
    ],
    "relatedSlugs": [
      "etrn-v-1s-cherez-sbis-kontur-astral-chto-vybrat-2027",
      "kontrol-nepodpisannyh-etrn-napominaniya-voditelyam-2027",
      "nastroyka-1s-pod-chestnyy-znak-cena-2027",
      "etrn-v-1s-kak-nastroit-i-podpisat-2027"
    ],
    "offer": "/predlozheniya/edo-elektronnaya-podpis/"
  },
  {
    "slug": "etrn-v-1s-cherez-sbis-kontur-astral-chto-vybrat-2027",
    "heroIcon": "ph-fill ph-plugs-connected",
    "title": "ЭТрН в 1С через СБИС, Контур или Астрал: что выбрать и проверить",
    "metaTitle": "ЭТрН в 1С: интеграция СБИС, Контур, Астрал",
    "metaDescription": "ЭТрН и интеграция с 1С: 1С-ЭПД с Астралом, обработка СБИС (Saby), модуль Контура. Что проверить в своей базе до выбора, чтобы не переделывать.",
    "excerpt": "Три пути подключить электронные накладные к 1С и вопросы, которые стоит задать до договора с оператором.",
    "tags": [
      "ЭТрН 1С",
      "СБИС ЭТрН",
      "Контур Логистика",
      "1С-ЭПД",
      "Астрал"
    ],
    "relatedSlugs": [
      "nastroyka-etrn-pod-klyuch-chto-vhodit-i-cena-2027",
      "kontrol-nepodpisannyh-etrn-napominaniya-voditelyam-2027",
      "etrn-v-1s-kak-nastroit-i-podpisat-2027",
      "edo-v-1s-diadok-sbis-1s-edo-rouming-2026"
    ],
    "offer": "/predlozheniya/integraciya-sistem/"
  },
  {
    "slug": "kontrol-nepodpisannyh-etrn-napominaniya-voditelyam-2027",
    "heroIcon": "ph-fill ph-bell-ringing",
    "title": "Контроль неподписанных ЭТрН: напоминания водителям и складу в мессенджер",
    "metaTitle": "Подписание ЭТрН: сроки и контроль подписей",
    "metaDescription": "Подписание ЭТрН: к каким событиям привязаны подписи и как настроить напоминания складу и водителям в мессенджер. Связка 1С с ботом от 40 000 ₽.",
    "excerpt": "Как не узнавать о висящей накладной через неделю: внутренние сроки, источники статусов и напоминания без подмены подписи.",
    "tags": [
      "подписание ЭТрН",
      "сроки подписания ЭТрН",
      "напоминания водителям",
      "бот для 1С",
      "ЭПД"
    ],
    "relatedSlugs": [
      "nastroyka-etrn-pod-klyuch-chto-vhodit-i-cena-2027",
      "etrn-v-1s-cherez-sbis-kontur-astral-chto-vybrat-2027",
      "epd-i-mchd-kto-chto-podpisyvaet-etrn-zavis-2026",
      "etrn-v-1s-kak-nastroit-i-podpisat-2027"
    ],
    "offer": "/predlozheniya/integraciya-sistem/"
  },
  {
    "slug": "nastroyka-1s-pod-chestnyy-znak-cena-2027",
    "heroIcon": "ph-fill ph-barcode",
    "title": "Настройка 1С под «Честный знак»: цена и что входит",
    "metaTitle": "Настройка 1С под «Честный знак»: цена услуг",
    "metaDescription": "Настройка 1С под «Честный знак» от 15 000 ₽: что входит в услуги, от чего зависит цена и по каким проверкам принимать работу. Удаленно.",
    "excerpt": "Состав работ, причины разной цены у разных исполнителей и проверки, после которых настройку можно считать сданной.",
    "tags": [
      "Честный знак",
      "1С",
      "маркировка",
      "цена настройки",
      "приемка работ"
    ],
    "relatedSlugs": [
      "nastrojka-chestnogo-znaka-v-1s-i-na-kasse-skaner-i-lokalnyj-modul-2026",
      "nastroyka-edo-dlya-markirovki-chestnyy-znak-2027",
      "nastroyka-etrn-pod-klyuch-chto-vhodit-i-cena-2027",
      "etrn-v-1s-cherez-sbis-kontur-astral-chto-vybrat-2027"
    ],
    "offer": "/predlozheniya/chestnyy-znak-markirovka/"
  }
].map(E);
