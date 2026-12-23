module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-map-pin-line',
    title: 'GPS-сервер парка: фильтр бросков на ходу, выбор карт и дополнение листов',
    metaTitle: 'Кейс: GPS парка, фильтр бросков на ходу и листы',
    metaDescription: 'За два дня доработал рабочий GPS-сервер парка: фильтр точек на ходу, выбор карт, кнопка «Отделы», автодополнение путевых листов. Что выложено, что нет.',
    dateModified: '2026-12-23',
    excerpt: 'Сотрудники парка прислали машины, которые за день «побывали» в другом городе, и жалобы на карты и кнопку «Отделы». 22 и 23 декабря я выложил выбор карт для всех ролей, возврат кнопки, дополнение неполных путевых листов и новый фильтр бросков на ходу. Три листа пересобраны, пять ждут пересборки у заказчика.',
    tags: ['кейс', 'GPS-мониторинг', 'Traccar', 'путевые листы', 'ложные точки GPS', 'автопарк'],
    cta: { path: '/predlozheniya/putevye-listy-iz-trekera/', label: 'Обсудить путевые листы из трекера' },
    relatedSlugs: ['gps-server-vmesto-abonplaty-putevye-listy-keys-2026', 'lozhnye-tochki-gps-probeg-vret-kak-otseyat-musor-2026', 'avtozapolnenie-putevyh-listov-iz-trekera-chto-avtomatizirovat-2026', 'putevye-listy-4-s-4-p-proverki-pered-pechatyu-iz-trekera-2027'],
  },
  flagship: {
    name: 'GPS-сервер парка: фильтр бросков на ходу и дополнение листов',
    slug: 'gps-parka-broski-na-hodu-dopolnenie-listov-keys-2026',
    type: 'platform', done: true, delivered: true,
    task: 'В работающем GPS-сервере парка из 50 машин сотрудники нашли четыре проблемы: нет выбора карты у части ролей, пропала кнопка «Отделы», путевые листы остаются неполными, а машина за день «оказывается» в другом городе и в лист попадают сотни лишних километров.',
    solution: 'Добавил три подложки карты с выбором у всех ролей, исправил положение кнопки «Отделы» и права на отделы, сделал автодополнение неполных листов с сохранением прежней версии и написал фильтр, который режет трек на куски и убирает те, где нет настоящей езды. Плашка в листе позволяет вернуть убранное.',
    result: 'Все четыре правки выложены 22 и 23 декабря. Три листа с броском пересобраны, километры по GPS в них упали с 585 до 250, с 427 до 95 и с 227 до 224. Пять листов пересобирает сам заказчик, подтверждения, что броски исчезли на всех машинах, пока нет. Известный предел: при глушении сигнала на ходу настоящая поездка иногда убирается вместе с броском и возвращается кнопкой.',
    stack: ['Traccar', 'Python', 'FastAPI', 'SQLite', 'JavaScript'],
    en: {
      task: 'In a working GPS server for a fleet of 50 vehicles, staff found four problems: some roles had no map selector, the "Departments" button vanished, waybills stayed incomplete, and a vehicle would "end up" in another city during the day, adding hundreds of false kilometres to a sheet.',
      solution: 'I added three map layers selectable by every role, fixed the position of the "Departments" button and the department permissions, made incomplete waybills complete themselves while keeping the previous version, and wrote a filter that splits a track into segments and drops those with no real driving. A banner in the sheet lets staff restore what was removed.',
      result: 'All four fixes went live on 22 and 23 December. Three sheets with a jump were rebuilt, and their GPS distance fell from 585 to 250, from 427 to 95 and from 227 to 224 km. The customer rebuilds five more sheets, and there is no confirmation yet that the jumps are gone on every vehicle. A known limit: if the signal is jammed while driving, a real trip is sometimes removed with the jump and restored by a button.',
    },
    es: {
      task: 'En un servidor GPS en funcionamiento para una flota de 50 vehículos, el personal encontró cuatro problemas: algunos roles no tenían selector de mapa, desapareció el botón «Departamentos», las hojas de ruta quedaban incompletas y un vehículo «aparecía» durante el día en otra ciudad, con cientos de kilómetros falsos en la hoja.',
      solution: 'Añadí tres capas de mapa seleccionables para todos los roles, corregí la posición del botón «Departamentos» y los permisos por departamento, hice que las hojas incompletas se completen solas conservando la versión anterior y escribí un filtro que divide el recorrido en tramos y descarta los que no tienen conducción real. Un aviso en la hoja permite recuperar lo eliminado.',
      result: 'Las cuatro correcciones se publicaron el 22 y el 23 de diciembre. Se reconstruyeron tres hojas con salto: sus kilómetros por GPS bajaron de 585 a 250, de 427 a 95 y de 227 a 224. El cliente reconstruye otras cinco, y aún no hay confirmación de que los saltos hayan desaparecido en todos los vehículos. Límite conocido: si la señal se bloquea en marcha, a veces se elimina un viaje real junto con el salto, y se recupera con un botón.',
    },
  },
};
