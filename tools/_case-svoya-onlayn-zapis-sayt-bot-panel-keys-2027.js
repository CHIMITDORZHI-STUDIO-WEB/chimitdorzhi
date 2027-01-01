module.exports = {
  "meta": {
    "heroIcon": "ph-fill ph-calendar-check",
    "title": "Своя основа онлайн-записи: сайт, бот и панель владельца с одним календарём",
    "metaTitle": "Кейс: своя онлайн-запись, сайт, бот и панель",
    "metaDescription": "Рабочая основа записи клиентов: сайт, Telegram-бот и панель с одним календарём, пересечения запрещает сама база. Что проверено, а что нет.",
    "dateModified": "2027-01-01",
    "shortForm": true,
    "excerpt": "Собрал свою основу записи на услуги, чтобы не начинать каждый такой проект с нуля: клиент записывается на сайте или в боте, владелец управляет из панели, а двойная запись на одно время невозможна.",
    "tags": [
      "кейс",
      "онлайн запись",
      "салон красоты",
      "telegram бот",
      "панель владельца",
      "своя разработка"
    ],
    "cta": {
      "path": "/predlozheniya/zapis-salon-krasoty/",
      "label": "Обсудить запись для салона"
    },
    "relatedSlugs": [
      "it-dlya-salonov-krasoty-2026",
      "cal-com-onlayn-zapis-2026",
      "onlayn-zapis-psiholog-kouch-2026"
    ]
  },
  "flagship": {
    "name": "Своя основа онлайн-записи для салона",
    "slug": "svoya-onlayn-zapis-sayt-bot-panel-keys-2027",
    "type": "platform",
    "done": true,
    "delivered": false,
    "task": "Сделать основу записи на услуги: клиент записывается сам, двойных записей не бывает, владелец управляет из одного места.",
    "solution": "Сайт, Telegram-бот и панель с одним календарём на Node.js и PostgreSQL, запрет пересечений на уровне базы, копии.",
    "result": "Работает на моём сервере на примере вымышленного салона. С настоящими клиентами ещё не обкатана.",
    "stack": [
      "Node.js",
      "PostgreSQL",
      "Telegram",
      "nginx",
      "systemd"
    ],
    "en": {
      "task": "Build a booking base: clients book themselves, no double bookings, the owner manages everything in one place.",
      "solution": "Website, Telegram bot and admin panel sharing one calendar on Node.js and PostgreSQL, overlap ban enforced by the database.",
      "result": "Runs on my server with a fictional salon. Not yet used by real clients."
    },
    "es": {
      "task": "Crear una base de reservas: el cliente reserva solo, sin duplicados, y el dueño gestiona todo en un sitio.",
      "solution": "Web, bot de Telegram y panel con un calendario en Node.js y PostgreSQL; la base impide solapamientos.",
      "result": "Funciona en mi servidor con un salón ficticio. Aún sin clientes reales."
    }
  }
};
