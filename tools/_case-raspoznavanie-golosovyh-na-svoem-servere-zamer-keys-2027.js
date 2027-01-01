module.exports = {
  "meta": {
    "heroIcon": "ph-fill ph-microphone",
    "title": "Распознавание голосовых на своём сервере: замер четырёх моделей на 30 живых записях",
    "metaTitle": "Кейс: распознавание голосовых на своём сервере",
    "metaDescription": "Сравнил TinyASR и три варианта Whisper на 30 настоящих голосовых: расхождения, память, скорость. Где замер ограничен и что поставил в работу.",
    "dateModified": "2027-01-01",
    "shortForm": true,
    "excerpt": "Облачное распознавание удобно, пока работает и пока голосовые можно отдавать наружу. Проверил, что умеет небольшая открытая модель на обычном процессоре, и взял её запасной в своё приложение.",
    "tags": [
      "кейс",
      "распознавание речи",
      "голосовые сообщения",
      "свой сервер",
      "открытые модели",
      "замер"
    ],
    "cta": {
      "path": "/predlozheniya/golosovoy-ai-bot/",
      "label": "Обсудить распознавание голоса"
    },
    "relatedSlugs": [
      "golosovoy-ii-robot-obzvon-zayavki-2026",
      "kinly-semeynyy-assistent-telegram-max-keys-2026",
      "cifrovizaciya-snt-tszh-2026"
    ]
  },
  "flagship": {
    "name": "Распознавание голосовых на своём сервере",
    "slug": "raspoznavanie-golosovyh-na-svoem-servere-zamer-keys-2027",
    "type": "ai",
    "done": true,
    "delivered": true,
    "task": "Найти распознавание русских голосовых, которое работает на недорогом сервере без видеокарты.",
    "solution": "Замер TinyASR и трёх вариантов Whisper на 30 живых записях: расхождения, память, скорость, лицензия.",
    "result": "Маленькая модель показала 8,1% расхождения против 13,9% у Whisper small и стоит запасной в приложении.",
    "stack": [
      "Rust",
      "TinyASR",
      "Whisper",
      "Python",
      "Linux"
    ],
    "en": {
      "task": "Find Russian speech recognition that runs on a cheap server without a GPU.",
      "solution": "A test of TinyASR and three Whisper variants on 30 real voice messages: differences, memory, speed, licence.",
      "result": "The small model differed by 8.1% against 13.9% for Whisper small and now serves as the fallback in the app."
    },
    "es": {
      "task": "Encontrar reconocimiento de voz en ruso que funcione en un servidor barato sin GPU.",
      "solution": "Prueba de TinyASR y tres variantes de Whisper con 30 mensajes reales: diferencias, memoria, velocidad y licencia.",
      "result": "El modelo pequeño difirió un 8,1% frente al 13,9% de Whisper small y queda como respaldo."
    }
  }
};
