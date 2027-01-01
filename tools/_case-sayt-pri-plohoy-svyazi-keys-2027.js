module.exports = {
  "meta": {
    "heroIcon": "ph-fill ph-wifi-slash",
    "title": "Сайт при плохой связи: пустой экран 21 секунда превратился в 0,2",
    "metaTitle": "Кейс: сайт долго грузится при плохой связи",
    "metaDescription": "Почему сайт висел пустым и подвисал: чужой шрифт, тяжёлый поиск на сервере, долгие ожидания. Что исправлено и какие цифры замерены.",
    "dateModified": "2027-01-01",
    "shortForm": true,
    "excerpt": "Жалоба «что так долго грузится» вскрыла три разные причины. Рассказываю о каждой: шрифт с чужого сервера, поиск совпадений, останавливающий весь сайт, и запросы, которые ждали слишком долго.",
    "tags": [
      "кейс",
      "скорость сайта",
      "плохая связь",
      "VPN",
      "оптимизация",
      "диагностика"
    ],
    "cta": {
      "path": "/predlozheniya/audit-i-uskorenie-sayta/",
      "label": "Заказать ускорение сайта"
    },
    "relatedSlugs": [
      "medlennyy-sayt-ubivaet-prodazhi-2026",
      "chek-list-bezopasnosti-sayta-47-punktov"
    ]
  },
  "flagship": {
    "name": "Сайт, который открывается при плохой связи",
    "slug": "sayt-pri-plohoy-svyazi-keys-2027",
    "type": "platform",
    "done": true,
    "delivered": true,
    "task": "Разобраться, почему сайт подвисает и долго открывается при плохой связи.",
    "solution": "Свой шрифт вместо чужого сервера, тяжёлый расчёт в отдельном потоке, повтор чтения, сохранённая страница и кнопка «Повторить».",
    "result": "Пустой экран без связи с Google: было 21 секунда, стало 0,2. На телефоне с VPN ещё не подтверждено.",
    "stack": [
      "React",
      "Node.js",
      "Service Worker",
      "worker_threads"
    ],
    "en": {
      "task": "Find out why a site hangs and opens slowly on a poor connection.",
      "solution": "Self-hosted font, heavy computation moved to a worker thread, read retries, cached page and a retry button.",
      "result": "Blank screen without access to Google went from 21 seconds to 0.2. Not yet confirmed on the affected phone."
    },
    "es": {
      "task": "Averiguar por qué la web se cuelga y tarda con mala conexión.",
      "solution": "Fuente propia, cálculo pesado en un hilo aparte, reintentos de lectura, página guardada y botón de reintentar.",
      "result": "La pantalla en blanco sin acceso a Google pasó de 21 segundos a 0,2. Sin confirmar en el teléfono afectado."
    }
  }
};
