window.CASES_DATA = [
  {
    id: "case-bank-tie",
    type: "scenario",
    category: "tie",
    region: {
      ua: "Вся Іспанія",
      ru: "Вся Испания",
      es: "Toda España"
    },
    title: {
      ua: "Банк або роботодавець не приймає TIE через дату минулого року",
      ru: "Банк или работодатель не принимает TIE из-за даты прошлого года",
      es: "El banco o la empresa rechaza la TIE por la fecha impresa"
    },
    situation: {
      ua: "На пластиковій картці TIE вказано термін 2024 або 2025 року, і працівник банку або HR просить «нову картку».",
      ru: "На пластиковой карте TIE указан срок 2024 или 2025 года, и сотрудник банка или HR просит «новую карту».",
      es: "La tarjeta física muestra una fecha pasada y el gestor bancario o de RRHH exige una renovación física."
    },
    solution: {
      ua: "Друкувати нову картку не потрібно. Підготуйте паперовий або електронний витяг із наказу Orden INT/96/2026 (BOE-A-2026-3712) і шаблон ввічливого пояснення іспанською.",
      ru: "Менять карту не требуется. Подготовьте распечатку или ссылку на приказ Orden INT/96/2026 (BOE-A-2026-3712) и шаблон вежливого пояснения на испанском.",
      es: "No hay que renovar el plástico. Se presenta el enlace o copia de la Orden INT/96/2026 (BOE-A-2026-3712) junto con la nota explicativa."
    },
    result: {
      ua: "Співробітник бачить номер документа в офіційному BOE і приймає чинну картку без зайвих візитів до поліції.",
      ru: "Сотрудник видит норму в официальном BOE и принимает действующую карту без лишних походов в полицию.",
      es: "La entidad verifica el BOE y acepta la tarjeta prorrogada sin trámites adicionales en comisaría."
    },
    linkedGuideId: "guide-tie-2026"
  },
  {
    id: "case-sescam-clm",
    type: "scenario",
    category: "ciudad-real",
    region: {
      ua: "Сьюдад-Реаль / CLM",
      ru: "Сьюдад-Реаль / CLM",
      es: "Ciudad Real / CLM"
    },
    title: {
      ua: "Переїзд у Сьюдад-Реаль: де оформити «SIP» та як він тут називається",
      ru: "Переезд в Сьюдад-Реаль: где оформить «SIP» и как он здесь называется",
      es: "Llegada a Ciudad Real: cómo pedir la tarjeta sanitaria (SESCAM)"
    },
    situation: {
      ua: "Людина приїхала в Сьюдад-Реаль і шукає по чатах, де отримати «карту SIP», хоча в регіоні Кастилія-Ла-Манча такої назви немає.",
      ru: "Человек переехал в Сьюдад-Реаль и ищет, где получить «карту SIP», хотя в регионе Кастилия-Ла-Манча этого названия нет.",
      es: "La persona recién llegada busca una «tarjeta SIP» sin saber que en Castilla-La Mancha tiene otra denominación."
    },
    solution: {
      ua: "Спочатку робимо прописку в мерії (Ayuntamiento de Ciudad Real), потім із довідкою про прописку, паспортом і захистом звертаємося до свого Centro de Salud за картою TSI (система SESCAM, код CIP).",
      ru: "Сначала оформляется прописка в мэрии (Ayuntamiento), затем со справкой о прописке, паспортом и документом защиты обращаемся в свой Centro de Salud за картой TSI (система SESCAM, код CIP).",
      es: "Primero se tramita el padrón en el Ayuntamiento y luego, en el Centro de Salud asignado, se solicita la Tarjeta Sanitaria Individual (TSI) del SESCAM."
    },
    result: {
      ua: "Прикріплення до сімейного лікаря та отримання індивідуальної медичної картки TSI у Кастилії-Ла-Манчі.",
      ru: "Прикрепление к семейному врачу и получение индивидуальной медицинской карты TSI в Кастилии-Ла-Манче.",
      es: "Asignación de médico de cabecera y emisión de la TSI regional con código CIP."
    },
    linkedGuideId: "guide-empadronamiento-salud"
  },
  {
    id: "case-sem-transition",
    type: "scenario",
    category: "vnj",
    region: {
      ua: "Вся Іспанія",
      ru: "Вся Испания",
      es: "Toda España"
    },
    title: {
      ua: "Робота по контракту або autónomo: коли переходити на ВНЖ за SEM 2/2026",
      ru: "Работа по контракту или autónomo: когда переходить на ВНЖ по SEM 2/2026",
      es: "Trabajo o autónomo: cuándo pasar a residencia por la SEM 2/2026"
    },
    situation: {
      ua: "Людина вже має постійну роботу в Іспанії під тимчасовим захистом і хвилюється, чи «згорять» попередні роки при зміні статусу.",
      ru: "Человек уже официально работает под временной защитой и переживает, не «сгорят» ли прожитые годы при смене статуса.",
      es: "Persona con contrato o actividad estable que duda si perderá los años acumulados al cambiar a residencia ordinaria."
    },
    solution: {
      ua: "Роки під тимчасовим захистом не згорають — за Інструкцією SEM 2/2026 вони сумуються до 5-річного строку ПМЖ. Перевірте вимоги до контракту або доходу та не відмовляйтеся від захисту до схвалення нового ВНЖ.",
      ru: "Годы под защитой не сгорают — по Инструкции SEM 2/2026 они суммируются в 5-летний срок для ПМЖ. Проверьте требования по контракту и не отказывайтесь от защиты до одобрения нового ВНЖ.",
      es: "Los años bajo protección temporal computan para la Larga Duración. Se prepara el expediente y solo se renuncia al estatus tras la resolución favorable."
    },
    result: {
      ua: "Спокійний маршрут переходу на стандартний ВНЖ із залученням ліцензованого фахівця за потреби.",
      ru: "Спокойный маршрут перехода на обычный ВНЖ с подключением лицензированного специалиста при необходимости.",
      es: "Ruta ordenada hacia la residencia ordinaria con apoyo de profesional colegiado si el caso lo requiere."
    },
    linkedGuideId: "guide-sem-2026"
  }
];
