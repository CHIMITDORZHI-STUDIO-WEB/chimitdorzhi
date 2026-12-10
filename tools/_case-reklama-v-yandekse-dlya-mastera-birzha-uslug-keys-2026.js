module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-megaphone',
    title: 'Реклама в Яндексе внутри биржи мастеров Калининграда',
    metaTitle: 'Кейс: реклама в Яндексе для мастера внутри биржи услуг',
    metaDescription: 'Раздел «Реклама в Яндексе» в бирже мастеров: вход через Яндекс, объявление из страницы услуги, кампания через API Директа, бюджет и статистика.',
    excerpt: 'В бирже срочных услуг Калининграда мастер запускает рекламу в Яндексе сам: подключает свой аккаунт, выбирает услугу и бюджет, а объявление собирается из его страницы. Кампания создаётся через API Директа, деньги идут с его баланса. Раздел собран и проверен тестами, живой Директ я пока не гонял.',
    tags: ['кейс', 'Яндекс Директ', 'API', 'биржа услуг', 'Mini App', 'реклама'],
    cta: 'bots',
    relatedSlugs: ['birzha-srochnyh-masterov-bot-mini-app-keys-2026', 'servis-sosedskoy-vzaimopomoschi-telegram-max-keys-2026', 'yandex-direkt-s-nulya-2026', 'lending-pod-direkt-kalkulyator-keys-2026'],
  },
  flagship: {
    name: 'Реклама в Яндексе внутри биржи мастеров',
    slug: 'reklama-v-yandekse-dlya-mastera-birzha-uslug-keys-2026',
    type: 'platform', done: false, delivered: false,
    task: 'В бирже срочных мастеров Калининграда мастер должен запускать рекламу своей услуги в Яндексе, не открывая Директ и не разбираясь в его настройках. Объявление собирается из его страницы услуги, деньги идут с его собственного баланса в Директе.',
    solution: 'Раздел «Реклама в Яндексе» в профиле мастера: вход через Яндекс, объявление из полей страницы в лимитах Директа, кампания с недельным лимитом, минус-словами, регионом города и автотаргетингом через API Директа, пауза, смена бюджета и статистика за 7 и 30 дней. Ошибки Директа показываются понятным текстом. На страницах услуг пустые места под фото занимают нарисованные заглушки.',
    result: 'Раздел собран, его проверяют 4 автотеста с подменой ответов Яндекса. Боевой Директ с аккаунтом настоящего мастера я не прогонял, реальных кампаний и цифр кликов нет, а подключение зависит от ключей приложения Яндекса.',
    stack: ['Python', 'FastAPI', 'API Яндекс Директа v5', 'OAuth Яндекса', 'PostgreSQL', 'Mini App на JS'],
    en: {
      task: 'In an exchange of urgent tradespeople in Kaliningrad, a tradesperson has to be able to run an ad for their service on Yandex without opening Direct or learning its settings. The ad is built from their service page, and the money comes from their own Direct balance.',
      solution: 'A "Yandex advertising" section in the tradesperson profile: sign-in with Yandex, an ad built from the page fields within Direct limits, a campaign with a weekly limit, negative keywords, the city region and autotargeting through the Direct API, pause, budget change and statistics for 7 and 30 days. Direct errors are shown in plain language. On service pages, empty photo slots are filled with drawn placeholders.',
      result: 'The section is built and covered by 4 automated tests with Yandex responses replaced by stubs. I have not run live Direct with a real tradesperson account, so there are no real campaigns or click figures, and the connection depends on the Yandex application keys.',
    },
    es: {
      task: 'En una bolsa de profesionales urgentes de Kaliningrado, un profesional debe poder lanzar un anuncio de su servicio en Yandex sin abrir Direct ni aprender sus ajustes. El anuncio se construye con su página de servicio y el dinero sale de su propio saldo en Direct.',
      solution: 'Una sección «Publicidad en Yandex» en el perfil del profesional: acceso con Yandex, un anuncio hecho con los campos de la página dentro de los límites de Direct, una campaña con límite semanal, palabras negativas, la región de la ciudad y autotargeting a través de la API de Direct, pausa, cambio de presupuesto y estadísticas de 7 y 30 días. Los errores de Direct se muestran en lenguaje claro. En las páginas de servicio, los huecos vacíos para fotos se llenan con ilustraciones de relleno.',
      result: 'La sección está construida y la cubren 4 pruebas automáticas con las respuestas de Yandex sustituidas. No he probado Direct real con la cuenta de un profesional de verdad, así que no hay campañas reales ni cifras de clics, y la conexión depende de las claves de la aplicación de Yandex.',
    },
  },
};
