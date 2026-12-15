module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-gauge',
    title: 'Вертикальное монгольское письмо: проверка центровки по пикселям',
    metaTitle: 'Кейс: центровка монгольского письма по пикселям',
    metaDescription: 'Буквы вертикальной вязи стояли криво в ровных рамках. Переделал вывод и проверяю каждую букву по пикселям: три движка, три размера экрана, допуск 3 px.',
    excerpt: 'В учебном приложении старомонгольского письма буквы съезжали с центра, хотя блоки были ровными. Каждая буква теперь ставится по настоящим краям рисунка, а программа меряет это по пикселям до выкладки.',
    tags: ['кейс', 'вертикальное письмо', 'вёрстка', 'автопроверка', 'старомонгольское письмо'],
    cta: { path: '/predlozheniya/ocifrovka-pismennosti/', label: 'Обсудить сайт со старомонгольским письмом' },
    relatedSlugs: ['vertikalnoe-mongolskoe-pismo-na-sayte-shrifty-centrovka-2027', 'raspoznavanie-staromongolskogo-teksta-keys-2026', 'tihie-sboi-kod-kotoryy-proshel-testy-2026', 'sayt-i-bot-na-buryatskom-i-russkom-2027'],
  },
  flagship: {
    name: 'Центровка вертикальной вязи с проверкой по пикселям',
    slug: 'vertikalnoe-pismo-proverka-centrovki-po-pikselyam-keys-2026',
    type: 'site', done: true, delivered: false,
    task: 'В учебном приложении старомонгольского письма буквы стояли не по центру рамок, хотя сами блоки были выровнены. Проверка глазами не помогала: три раза подряд приходили скриншоты с новыми местами.',
    solution: 'Каждую букву рисую на холсте, обрезаю по настоящим краям рисунка и кладу по центру блока, текст остаётся на странице прозрачным. Написал проверку, которая меряет поля вокруг каждой буквы по пикселям с допуском 3 пикселя и проверяет все формы в прописи.',
    result: '15 декабря 2026 года проверка прошла на трёх движках и трёх размерах экрана при запуске по одному движку: 5 851 замер букв без замечаний. С выключенной подгонкой она находит кривые буквы. На настоящих iPhone и Mac проверка не запускается, приложение имеет статус прототипа курса.',
    stack: ['JavaScript', 'canvas', 'CSS', 'Playwright'],
    en: {
      task: 'In a learning app for Old Mongolian script the letters sat off centre in their frames although the blocks themselves were aligned. Checking by eye did not help: screenshots with new spots arrived three times in a row.',
      solution: 'Each letter is drawn on a canvas, cropped to the real edges of the drawing and placed in the centre of the block, while the text stays on the page as transparent. I wrote a check that measures the margins around each letter in pixels with a tolerance of 3 pixels and covers every form in the tracing pad.',
      result: 'On 15 December 2026 the check passed on three engines and three screen sizes when run one engine at a time: 5,851 letter measurements with no findings. With the fitting switched off it catches the crooked letters. It does not run on a real iPhone or Mac, and the app is a course prototype.',
    },
    es: {
      task: 'En una aplicación para aprender la escritura mongola antigua las letras quedaban descentradas en sus marcos aunque los bloques estaban alineados. Revisar a ojo no servía: llegaron tres veces seguidas capturas con lugares nuevos.',
      solution: 'Cada letra se dibuja en un lienzo, se recorta por los bordes reales del dibujo y se coloca en el centro del bloque, mientras el texto sigue en la página como transparente. Escribí una comprobación que mide en píxeles los márgenes de cada letra con una tolerancia de 3 píxeles y revisa todas las formas del trazado.',
      result: 'El 15 de diciembre de 2026 la comprobación pasó en tres motores y tres tamaños de pantalla al ejecutarla motor por motor: 5 851 mediciones de letras sin observaciones. Con el ajuste desactivado detecta las letras torcidas. No se ejecuta en un iPhone ni en un Mac reales y la aplicación es un prototipo de curso.',
    },
  },
};
