module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-map-pin-line',
    title: 'Свой GPS-сервер вместо абонентской платы: путевые листы из данных трекера',
    metaTitle: 'Кейс: свой GPS-сервер и путевые листы из трекера',
    metaDescription: 'Парк около 50 машин ушёл от платного мониторинга: сервер Traccar, путевые листы 4-С, 4-П и № 3 по данным трекера, фильтр ложных точек GPS. Что принято, что в работе.',
    dateModified: '2026-12-07',
    excerpt: 'Компания с парком около 50 легковых и грузовых машин платила облачному сервису за каждую машину. Я поставил Traccar на её сервер и написал модуль путевых листов: формы 4-С, 4-П и № 3 заполняются по данным трекера, ложные броски координат отсеиваются. Оба этапа договора приняты по актам, на связи два типа трекеров, остальной парк переводится.',
    tags: ['кейс', 'GPS-мониторинг', 'Traccar', 'путевые листы', 'автопарк', 'абонентская плата'],
    cta: 'gps',
    relatedSlugs: ['svoy-gps-server-avtopark-putevye-listy-predlozhenie-keys-2026', 'traccar-gps-monitoring-transporta-2026', 'lozhnye-tochki-gps-probeg-vret-kak-otseyat-musor-2026', 'putevoy-list-formy-4-s-4-p-3-kakaya-nuzhna-vashemu-parku-2026', 'avtozapolnenie-putevyh-listov-iz-trekera-chto-avtomatizirovat-2026', 'monitoring-transporta-abonplata-ili-svoy-server-traccar-za-3-5-let-2026'],
  },
  flagship: {
    name: 'Свой GPS-сервер вместо абонентской платы: путевые листы из трекера',
    slug: 'gps-server-vmesto-abonplaty-putevye-listy-keys-2026',
    type: 'platform', done: true, delivered: false,
    task: 'Компания с парком около 50 легковых и грузовых машин платила облачному сервису за каждую машину и хотела уйти от абонентской платы. Цель: путевые листы без ручного заполнения, с правкой перед печатью, отсевом ложных точек GPS и нужной формой для каждого типа машины.',
    solution: 'Поставил сервер Traccar, перенёс его на инфраструктуру заказчика и написал модуль путевых листов: формы 4-С, 4-П и № 3, справочник водителей, одометр от механика, печать за период и реестр Excel. Ложные броски координат отсеиваются: скачки скорости выше 150 км/ч выбрасываются, дальние вылеты с возвратом помечаются.',
    result: 'Оба этапа договора приняты по актам, исходники переданы, сопровождение идёт. Подтверждённо на связи трекеры двух разных типов. Остальной парк переводится, и как модуль поведёт себя на всех машинах, покажет первый месяц.',
    stack: ['Traccar', 'Python', 'FastAPI', 'HTML и CSS', 'PDF', 'Excel'],
    en: {
      task: 'A company with a fleet of about 50 cars and trucks paid a cloud service for every vehicle and wanted to drop the subscription. The goal: waybills without manual filling, with editing before printing, filtering of false GPS points and the right form for each vehicle type.',
      solution: 'I set up a Traccar server, moved it to the customer\'s infrastructure and wrote a waybill module: forms 4-S, 4-P and No. 3, a driver directory, odometer readings from the mechanic, printing for a period and an Excel register. False coordinate jumps are filtered: speed spikes above 150 km/h are dropped, and long excursions with a return are flagged.',
      result: 'Both stages of the contract have been accepted by signed acts, the source code is handed over, and support is under way. Trackers of two different types are confirmed online. The rest of the fleet is being moved, and the first month will show how the module behaves on all vehicles.',
    },
    es: {
      task: 'Una empresa con una flota de unos 50 coches y camiones pagaba a un servicio en la nube por cada vehículo y quería dejar la suscripción. El objetivo: hojas de ruta sin rellenado manual, con edición antes de imprimir, filtrado de puntos GPS falsos y el formulario adecuado para cada tipo de vehículo.',
      solution: 'Instalé un servidor Traccar, lo trasladé a la infraestructura del cliente y escribí un módulo de hojas de ruta: formularios 4-S, 4-P y n.º 3, directorio de conductores, lectura del odómetro por el mecánico, impresión por período y registro en Excel. Los saltos falsos de coordenadas se filtran: se descartan los picos de velocidad superiores a 150 km/h y se marcan las salidas lejanas con regreso.',
      result: 'Las dos etapas del contrato se aceptaron mediante actas firmadas, el código fuente está entregado y el soporte sigue en curso. Hay rastreadores de dos tipos distintos confirmados en línea. El resto de la flota se está trasladando y el primer mes mostrará cómo se comporta el módulo con todos los vehículos.',
    },
  },
};
