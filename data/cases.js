/* ============================================================
   ГІД ІСПАНІЯ — data/cases.js (оновлення 2026-12-03)
   Додано: реальний задокументований маршрут переходу за
   SEM 2/2026 (Mercurio + recurso, цикл ~1 місяць) та сценарій
   «прибули у 2022 — готуй EX-11 навесні 2027».
   ============================================================ */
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
      ua: "Міняти картку не потрібно. Підготуйте роздруківку наказу Orden INT/96/2026 (BOE-A-2026-3712) і шаблон ввічливого пояснення іспанською.",
      ru: "Менять карту не требуется. Подготовьте распечатку приказа Orden INT/96/2026 (BOE-A-2026-3712) и шаблон вежливого объяснения на испанском.",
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
    id: "case-mercurio-month",
    type: "community_case",
    category: "vnj",
    region: {
      ua: "Вся Іспанія",
      ru: "Вся Испания",
      es: "Toda España"
    },
    title: {
      ua: "Перехід на ВНЖ за місяць: подача через Mercurio, помилкова відмова і виправна апеляція",
      ru: "Переход на ВНЖ за месяц: подача через Mercurio, ошибочный отказ и удачная апелляция",
      es: "Cambio de estatus en un mes: Mercurio, inadmisión errónea y recurso exitoso"
    },
    situation: {
      ua: "Людина з тимчасовим захистом подала заяву на перехід на робочий ВНЖ (EX-26, маршрут autónomo) онлайн через Mercurio у липні 2026 року — і отримала відмову у прийнятті: офіс помилково застосував строк «поновлення» (art. 80.1) і вирішив, що заява подана «завчасно».",
      ru: "Человек с временной защитой подал заявление на переход на рабочий ВНЖ (EX-26, маршрут autónomo) онлайн через Mercurio в июле 2026 — и получил отказ в принятии: офис ошибочно применил срок «продления» (art. 80.1) и счёл заявление «преждевременным».",
      es: "Una persona con protección temporal presentó el EX-26 (vía autónomo) por Mercurio en julio de 2026 y recibió una inadmisión: la oficina aplicó erróneamente el plazo de renovación (art. 80.1)."
    },
    solution: {
      ua: "Було подано адміністративну апеляцію (recurso potestativo de reposición) з посиланнями на ст. 191.3, DA 19 RD 1155/2024 та Інструкцію SEM 2/2026. Офіс переглянув рішення, скасував відмову і повернув справу на розгляд.",
      ru: "Была подана административная апелляция (recurso potestativo de reposición) со ссылками на ст. 191.3, DA 19 RD 1155/2024 и Инструкцию SEM 2/2026. Офис пересмотрел решение, отменил отказ и вернул дело в рассмотрение.",
      es: "Se presentó recurso potestativo de reposición citando el art. 191.3, la DA 19 del RD 1155/2024 y la Instrucción SEM 2/2026; la oficina anuló la inadmisión."
    },
    result: {
      ua: "Резиденцію схвалено одразу на 4 роки (cuenta ajena y propia), потім онлайн оформлено renuncia і здано відбитки для нової TIE (EX-17 «tarjeta inicial», мито 16,08 €). Весь цикл — від подачі до карти на руках — близько 7 тижнів. Головний висновок: офіси ще вчаться новим правилам — помилкова відмова не є кінцем справи.",
      ru: "Резиденцию одобрено сразу на 4 года (cuenta ajena y propia), затем онлайн оформлен renuncia и сданы отпечатки для новой TIE (EX-17 «tarjeta inicial», пошлина 16,08 €). Весь цикл — от подачи до карты на руках — около 7 недель. Главный вывод: офисы ещё учатся новым правилам — ошибочный отказ не конец дела.",
      es: "Residencia concedida por 4 años (cuenta ajena y propia), renuncia online y nueva TIE (EX-17 «tarjeta inicial», tasa 16,08 €). Ciclo completo: unas 7 semanas. Conclusión: las oficinas aún aprenden las reglas nuevas; una inadmisión errónea no es el final."
    },
    linkedGuideId: "guide-sem-2026"
  },
  {
    id: "case-five-years-2027",
    type: "scenario",
    category: "vnj",
    region: {
      ua: "Вся Іспанія",
      ru: "Вся Испания",
      es: "Toda España"
    },
    title: {
      ua: "Прибули у 2022-му: навесні 2027 набігають 5 років для постійного резидента",
      ru: "Приехали в 2022-м: весной 2027 наступает 5 лет для постоянного резидента",
      es: "Llegada en 2022: en 2027 se cumplen los 5 años de residencia"
    },
    situation: {
      ua: "Родина отримала тимчасовий захист у квітні 2022 року. У квітні 2027 року їм виповнюється 5 років легального проживання, але в чатах панікують: «захист закінчиться, усі зміняться, стаж зникне».",
      ru: "Семья получила временную защиту в апреле 2022 года. В апреле 2027 им исполняется 5 лет легального проживания, но в чатах паникуют: «защита закончится, всех переведут, стаж исчезнет».",
      es: "Familia con protección temporal desde abril de 2022: en abril de 2027 cumplen 5 años de residencia legal, pero los chats siembran pánico sobre la pérdida del tiempo acumulado."
    },
    solution: {
      ua: "Стаж не зникає: за Інструкцією SEM 2/2026 роки під захистом зараховуються повністю. За 4–6 місяців до дати збираємо: empadronamiento histórico, vida laboral, контракти, свіжу довідку про несудимість з України (апостиль + присяжний переклад — робимо останньою, бо діє 3 місяці) і подаємо EX-11 (мито 790-052, епіграф 2.6).",
      ru: "Стаж не исчезает: по Инструкции SEM 2/2026 годы под защитой засчитываются полностью. За 4–6 месяцев до даты собираем: empadronamiento histórico, vida laboral, контракты, свежую справку о несудимости из Украины (апостиль + присяжный перевод — делаем последней, т.к. действует 3 месяца) и подаём EX-11 (пошлина 790-052, эпиграф 2.6).",
      es: "El tiempo computa íntegramente (Instrucción SEM 2/2026). Con 4–6 meses de margen se reúnen: empadronamiento histórico, vida laboral, contratos y certificado penal ucraniano reciente (apostilla + traducción jurada, al final); después, EX-11 (tasa 790-052, epígrafe 2.6)."
    },
    result: {
      ua: "Спокійна подача на Larga Duración без поспіху і біганини за свіжими довідками. Після надання — нова картка TIE (21,87 €) з правом жити і працювати без строку.",
      ru: "Спокойная подача на Larga Duración без спешки и беготни за свежими справками. После одобрения — новая карта TIE (21,87 €) с правом жить и работать без срока.",
      es: "Presentación serena de la Larga Duración sin prisas; tras la concesión, nueva TIE (21,87 €) con derecho a residir y trabajar sin límite temporal."
    },
    linkedGuideId: "guide-larga-duracion"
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
