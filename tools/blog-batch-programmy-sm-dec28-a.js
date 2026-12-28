// Статьи «программа для …»: сметы, журнал, инвентаризация, накладные, счета (партия 28.12.2026, пакет A).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-28';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для учёта и документов', services: [
  { icon: 'ph-fill ph-app-window', label: 'Веб-программы под ваш процесс' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Связка с 1С и учётными системами' },
  { icon: 'ph-fill ph-chat-circle', label: 'Боты в MAX и Telegram для отметок и напоминаний' },
  { icon: 'ph-fill ph-chart-bar', label: 'Отчёты и уведомления руководителю' },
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

  E({ slug: 'programma-dlya-sostavleniya-smet-2027', heroIcon: 'ph-fill ph-calculator',
    title: 'Программа для составления смет по своим расценкам: замер, материалы и смета клиенту с телефона',
    metaTitle: 'Программа для составления смет на ремонт и монтаж',
    metaDescription: 'Программа для составления смет по вашим расценкам: замер, материалы, наценка, смета клиенту с телефона. Готовые сервисы и своя от 60 000 ₽.',
    excerpt: 'Как описать замер и расценки, что говорит закон о смете для клиента, когда хватит готового сервиса и когда нужна своя программа.',
    tags: ['составление смет', 'смета на ремонт', 'монтаж', 'расценки', 'замер'],
    relatedSlugs: ['programma-dlya-rascheta-stoimosti-2027', 'versii-smety-i-soglasovanie-klientom-v-bote-2026', 'smeta-protiv-fakta-gde-podryadchik-teryaet-marzhu-2026', 'remkontrol-bot-zayavka-zamer-smeta-predlozhenie-keys-2026'] }),

  E({ slug: 'programma-dlya-vedeniya-zhurnala-2027', heroIcon: 'ph-fill ph-notebook',
    title: 'Программа для ведения журнала работ, инструктажей и регистрации: что можно перенести в телефон',
    metaTitle: 'Программа для ведения журнала работ и регистрации',
    metaDescription: 'Программа для ведения журнала с телефона: фото, время, приемка. Что закон требует от журналов инструктажей и работ на стройке, своя от 30 000 ₽.',
    excerpt: 'Какие журналы можно вести с телефона, где нужна подпись по закону, когда хватит формы и когда нужна своя программа.',
    tags: ['ведение журнала', 'журнал работ', 'журнал инструктажей', 'регистрация', 'фотоотчет'],
    relatedSlugs: ['programma-ucheta-instruktazhey-po-ohrane-truda-2027', 'elektronnyy-zhurnal-temperatur-chek-listy-2026', 'peredacha-smeny-zhurnal-v-bote-2026', 'prilozhenie-dlya-obekta-bez-interneta-oflayn-rezhim-pwa-2026'] }),

  E({ slug: 'programma-dlya-inventarizacii-2027', heroIcon: 'ph-fill ph-barcode',
    title: 'Программа для инвентаризации: пересчет телефоном по штрихкоду и QR, расхождения и опись',
    metaTitle: 'Программа для инвентаризации склада и имущества',
    metaDescription: 'Программа для инвентаризации с телефона по штрихкоду и QR: расхождения, опись, требования ФСБУ 28/2023. МойСклад, 1С или своя от 60 000 ₽.',
    excerpt: 'Как идет пересчет с телефона, что требует стандарт инвентаризации и когда хватит МойСклад, 1С или Snipe-IT.',
    tags: ['инвентаризация', 'штрихкод', 'QR', 'склад', 'учет имущества'],
    relatedSlugs: ['inventarizaciya-po-palletam-s-tsd-2026', 'snipe-it-uchet-orgtehniki-2026', 'programma-dlya-ucheta-oborudovaniya-2027', 'priemka-postavki-po-shtrihkodam-na-telefone-bez-1s-2026'] }),

  E({ slug: 'programma-dlya-nakladnyh-2027', heroIcon: 'ph-fill ph-truck',
    title: 'Программа для накладных: документ из заказа без повторного набора',
    metaTitle: 'Программа для накладных из заказа без ручного набора',
    metaDescription: 'Программа для накладных: документ из заказа и факта отгрузки, реквизиты, электронная транспортная накладная. МойСклад, 1С или своя от 60 000 ₽.',
    excerpt: 'Какие накладные бывают, что требует закон, как получить документ из факта отгрузки и когда нужна своя программа.',
    tags: ['накладные', 'товарная накладная', 'УПД', 'ЭТрН', '1С'],
    relatedSlugs: ['elektronnaya-transportnaya-nakladnaya-etrn-2026', 'elektronnye-nakladnye-upd-edo-2026', 'programma-dlya-vystavleniya-schetov-2027', 'zakazy-pokupateley-plan-fakt-peremeshcheniya-tsd-keys-2026'] }),

  E({ slug: 'programma-dlya-vystavleniya-schetov-2027', heroIcon: 'ph-fill ph-receipt',
    title: 'Программа для выставления счетов: из заявки до отметки об оплате и напоминания должнику',
    metaTitle: 'Программа для выставления счетов из заявок и заказов',
    metaDescription: 'Программа для выставления счетов: из заявки, с нумерацией, отправкой, отметкой оплаты и напоминаниями. Что указать в счете и своя от 60 000 ₽.',
    excerpt: 'Что обязательно в счете и УПД, как отмечать оплату, как напоминать должнику и когда хватит МойСклад или Битрикс24.',
    tags: ['выставление счетов', 'счет на оплату', 'УПД', 'напоминания об оплате', 'дебиторка'],
    relatedSlugs: ['programma-dlya-ucheta-platezhey-2027', 'debitorka-iz-1c-napominaniya-dolzhnikam-2026', 'programma-dlya-nakladnyh-2027', 'programma-dlya-sostavleniya-aktov-2027'] }),

];
