module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-graduation-cap',
    title: 'Замечания пользователей учебного приложения стали автопроверками',
    metaTitle: 'Кейс: замечания пользователей стали автопроверками',
    metaDescription: 'Учебное приложение старомонгольского письма: 12 замечаний в журнале, по каждому причина, исправление и автопроверка, без которой выкладка не проходит.',
    excerpt: 'Каждое замечание пользователя учебного приложения я записываю с причиной ошибки и превращаю в автоматическую проверку. Скрипт выкладки не пускает новую версию, если проверка упала. Приложение в статусе прототипа курса.',
    tags: ['кейс', 'учебное приложение', 'автопроверка', 'контроль качества', 'старомонгольское письмо'],
    cta: { path: '/predlozheniya/obrazovatelnaya-platforma-lms/', label: 'Обсудить учебное приложение' },
    relatedSlugs: ['tihie-sboi-kod-kotoryy-proshel-testy-2026', 'no-mistakes-avtoproverka-koda-pered-otpravkoy-chto-trebovat-ot-studii-2026', 'testirovanie-bota-i-sayta-pered-zapuskom-2026', 'vertikalnoe-mongolskoe-pismo-na-sayte-shrifty-centrovka-2027'],
  },
  flagship: {
    name: 'Замечания пользователей в автопроверки учебного приложения',
    slug: 'uchebnik-pisma-zamechaniya-v-avtoproverki-keys-2026',
    type: 'site', done: true, delivered: false,
    task: 'В учебном приложении старомонгольского письма пользователи находили ошибки. Часть исправлений оказывалась неполной: правилось присланное место, а такая же ошибка оставалась рядом. Нужен был порядок, при котором ошибка не возвращается.',
    solution: 'Завёл журнал замечаний с причиной и исправлением и на каждую запись написал автоматическую проверку: написание слов по знакам, тексты уроков, варианты в тесте, центровку букв, снимки экранов и прохождение курса. Скрипт выкладки не пускает версию, если проверка упала.',
    result: 'В журнале 12 замечаний с 10 по 12 декабря 2026 года, по каждому есть проверка. 15 декабря она прошла на трёх движках и трёх размерах экрана при запуске по одному движку, а на старой версии приложения падала. Приложение имеет статус прототипа курса.',
    stack: ['JavaScript', 'Playwright', 'Chromium', 'WebKit', 'Firefox'],
    en: {
      task: 'Users found mistakes in a learning app for Old Mongolian script. Some fixes were incomplete: the reported spot was corrected while the same mistake stayed nearby. It needed a routine that keeps a mistake from coming back.',
      solution: 'I keep a log of remarks with the cause and the fix, and wrote an automated check for every entry: word spelling sign by sign, lesson texts, quiz options, letter centring, screen snapshots and a full course run. The deploy script rejects a version when the check fails.',
      result: 'The log holds 12 remarks from 10 to 12 December 2026, each with a check. On 15 December it passed on three engines and three screen sizes when run one engine at a time, and it failed on an older version of the app. The app is a course prototype.',
    },
    es: {
      task: 'Los usuarios encontraban errores en una aplicación para aprender la escritura mongola antigua. Algunas correcciones quedaban incompletas: se arreglaba el lugar señalado y el mismo error seguía al lado. Hacía falta un método para que el error no volviera.',
      solution: 'Llevo un registro de observaciones con la causa y la corrección, y escribí una comprobación automática para cada entrada: ortografía signo por signo, textos de las lecciones, opciones del test, centrado de las letras, capturas de pantalla y un recorrido completo del curso. El script de publicación rechaza la versión si la comprobación falla.',
      result: 'El registro tiene 12 observaciones del 10 al 12 de diciembre de 2026, cada una con su comprobación. El 15 de diciembre pasó en tres motores y tres tamaños de pantalla al ejecutarla motor por motor, y falló en una versión anterior. La aplicación es un prototipo de curso.',
    },
  },
};
