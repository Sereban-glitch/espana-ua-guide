/* ============================================================
   ГІД ІСПАНІЯ — data/templates.js (оновлення 2026-12-03)
   Додано: таблиця 7 маршрутів SEM 2/2026, пам'ятка для банку
   на випадок дати 04.03.2027 на картці, чек-лист
   «Апостиль + присяжний переклад».
   ============================================================ */
window.TEMPLATES_DATA = [
  {
    id: "template-boe-tie",
    badge: {
      ua: "Хіт для пересилань",
      ru: "Хит для пересылок",
      es: "Muy útil en bancos"
    },
    title: {
      ua: "Пам'ятка для банку чи роботодавця: якщо на TIE «стара» дата",
      ru: "Памятка для банка или работодателя: если на TIE «старая» дата",
      es: "Nota oficial para bancos o empresas: prórroga automática de la TIE"
    },
    description: {
      ua: "Готовий ввічливий текст іспанською мовою з посиланням на офіційний бюлетень BOE-A-2026-3712. Можна скопіювати, показати з екрана або роздрукувати.",
      ru: "Готовый вежливый текст на испанском со ссылкой на официальный бюллетень BOE-A-2026-3712. Можно скопировать, показать с экрана или распечатать.",
      es: "Texto formal en español con referencia directa al BOE-A-2026-3712 (Orden INT/96/2026) para presentar en sucursales o recursos humanos."
    },
    copyText:
      "Estimado/a gestor/a:\n\n" +
      "Le informo de que mi Tarjeta de Identidad de Extranjero (TIE) expedida al amparo del régimen de protección temporal se encuentra plenamente vigente y prorrogada de forma automática en virtud de la Orden INT/96/2026 del Ministerio del Interior (publicada en el Boletín Oficial del Estado, BOE-A-2026-3712), sin necesidad de expedir una nueva tarjeta física ni realizar trámites adicionales.\n\n" +
      "Puede verificar el texto oficial en el BOE:\n" +
      "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-3712\n\n" +
      "Asimismo, recuerdo mi derecho a una cuenta de pago básica conforme al Real Decreto-ley 19/2017 (BOE-A-2017-13644) y la Orden ECE/228/2019.\n\n" +
      "Muchas gracias por su atención.",
    officialUrl: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-3712"
  },
  {
    id: "template-sem-routes",
    badge: {
      ua: "Таблиця для чатів",
      ru: "Таблица для чатов",
      es: "Tabla para chats"
    },
    title: {
      ua: "7 маршрутів переходу з тимчасового захисту на ВНЖ (SEM 2/2026)",
      ru: "7 маршрутов перехода с временной защиты на ВНЖ (SEM 2/2026)",
      es: "Las 7 vías de transición desde la protección temporal (SEM 2/2026)"
    },
    description: {
      ua: "Стисла таблиця «ситуація → форма → мито» для швидкого пересилання в чати. Основа: RD 316/2026 (DA 19) та Інструкція SEM 2/2026 від 22.06.2026.",
      ru: "Сжатая таблица «ситуация → форма → пошлина» для быстрой пересылки в чаты. База: RD 316/2026 (DA 19) и Инструкция SEM 2/2026 от 22.06.2026.",
      es: "Resumen «situación → modelo → tasa» para reenviar en chats. Base: RD 316/2026 (DA 19) e Instrucción SEM 2/2026 del 22.06.2026."
    },
    copyText:
      "ПЕРЕХІД З ТИМЧАСОВОГО ЗАХИСТУ НА ВНЖ — 7 МАРШРУТІВ (SEM 2/2026):\n" +
      "Роки під захистом РАХУЮТЬСЯ: для arraigo (2 роки) і для ПМЖ (5 років)!\n" +
      "• Робота або autónomo → форма EX-26 (ст. 191; >1 року резиденції = ВНЖ на 4 роки). Мито 790-052 (autónomo — 10,94 €).\n" +
      "• Arraigo (соціальний / трудовий / навчальний) → EX-10, мито 790-052 (епіграф 2.3.1).\n" +
      "• Дружина/чоловік чи батько дитини-громадянина Іспанії → EX-24 (ВНЖ на 5 років).\n" +
      "• Діти → EX-25 (без вимоги 2 років і без підтвердження доходів, поки батько на захисті).\n" +
      "• 5 років проживання → EX-11 (Larga Duración), мито 790-052 (2.6).\n" +
      "• Віддалена робота / стартап → Ley 14/2013.\n" +
      "⚠️ НЕ подавайте EX-31/EX-32 (регуляризація DA20/DA21) — вони НЕ для українців із захистом!\n" +
      "⚠️ ПОРЯДОК: подача → схвалення → і лише ПОТІМ renuncia (відмова від захисту). Не навпаки!\n" +
      "Офіційне джерело: https://www.inclusion.gob.es/web/migraciones/instrucciones",
    officialUrl: "https://www.inclusion.gob.es/web/migraciones/instrucciones"
  },
  {
    id: "template-tie-2027",
    badge: {
      ua: "Чек-лист 2027",
      ru: "Чек-лист 2027",
      es: "Guía rápida 2027"
    },
    title: {
      ua: "Дві дати: на картці TIE — 04.03.2027, захист — до 04.03.2028",
      ru: "Две даты: на карте TIE — 04.03.2027, защита — до 04.03.2028",
      es: "Dos fechas: TIE hasta 04.03.2027, protección hasta 04.03.2028"
    },
    description: {
      ua: "Пояснення «чому дати різні» для банку, роботодавця чи школи іспанською + українською. Оновлюється, щойно вийде новий наказ МВС на 2028 рік.",
      ru: "Объяснение «почему даты разные» для банка, работодателя или школы на испанском + украинском. Обновляется, как только выйдет новый приказ МВД на 2028 год.",
      es: "Explicación de las dos fechas en español y ucraniano para bancos, empresas o escuelas; se actualiza cuando se publique la nueva orden."
    },
    copyText:
      "ПОЯСНЕННЯ ДАТ (українською):\n" +
      "Статус тимчасового захисту продовжено до 4 березня 2028 року Рішенням Ради ЄС 2026/1912 (опубліковано 4 серпня 2026). Пластикові картки TIE в Іспанії продовжено до 4 березня 2027 наказом INT/96/2026 (BOE-A-2026-3712). Така практика щорічна: новий наказ про продовження карток до 2028 року очікується на початку 2027 року. Якщо картку не приймають через дату — посилайтесь на обидва документи нижче.\n\n" +
      "EXPLICACIÓN DE FECHAS (en español):\n" +
      "La protección temporal está prorrogada hasta el 4 de marzo de 2028 por la Decisión (UE) 2026/1912 (DOUE, 4 de agosto de 2026). Las tarjetas TIE españolas están prorrogadas hasta el 4 de marzo de 2027 por la Orden INT/96/2026 (BOE-A-2026-3712), siguiendo la práctica anual; cabe esperar una nueva orden de prórroga hasta 2028 a comienzos de 2027.\n" +
      "Documentos: https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-3712 · https://ucraniaurgente.inclusion.gob.es",
    officialUrl: "https://ucraniaurgente.inclusion.gob.es/proteccion-temporal1"
  },
  {
    id: "template-ex17",
    badge: {
      ua: "Шпаргалка",
      ru: "Шпаргалка",
      es: "Guía rápida"
    },
    title: {
      ua: "Розшифровка полів анкети EX-17 та квитанції Tasa 790 (012)",
      ru: "Расшифровка полей анкеты EX-17 и квитанции Tasa 790 (012)",
      es: "Guía de campos del formulario EX-17 y Tasa 790 (012)"
    },
    description: {
      ua: "Коротка пам'ятка, що писати в основних блоках бланка EX-17 (дані заявника, адреса, тип запиту) перед візитом до поліції.",
      ru: "Короткая шпаргалка, что заполнять в основных блоках бланка EX-17 (данные заявителя, адрес, тип запроса) перед визитом в полицию.",
      es: "Resumen práctico de los apartados principales del modelo EX-17 y pago correcto de la tasa policial Modelo 790 código 012."
    },
    copyText:
      "Чек-лист для EX-17 та Modelo 790 (012):\n" +
      "1) Datos del extranjero/a: NIE, прізвище (1º Apellido) та ім'я (Nombre) латиницею як у закордонному паспорті.\n" +
      "2) Domicilio en España: ваша іспанська адреса за пропискою (Empadronamiento), поштовий індекс, місто (напр. Ciudad Real) і провінція.\n" +
      "3) Tipo de documento / Motivo: первинне оформлення картки за тимчасовим захистом (Tarjeta inicial — Protección Temporal). Для переходу на ВНЖ за SEM 2/2026 — теж «tarjeta inicial» (новий тип резиденції).\n" +
      "4) Tasa Modelo 790 (código 012): https://sede.policia.gob.es/Tasa790_012/ — перша картка 16,08 €, поновлення 19,30 €, Larga Duración 21,87 €.",
    officialUrl: "https://sede.policia.gob.es/Tasa790_012/"
  },
  {
    id: "template-apostille",
    badge: {
      ua: "Документи з України",
      ru: "Документы из Украины",
      es: "Documentos de Ucrania"
    },
    title: {
      ua: "Апостиль і присяжний переклад: правильний порядок дій",
      ru: "Апостиль и присяжный перевод: правильный порядок действий",
      es: "Apostilla y traducción jurada: el orden correcto"
    },
    description: {
      ua: "Чек-лист підготовки українських документів (свідоцтва про народження, довідки про несудимість) до подачі в Іспанії. Довідка про несудимість діє 3 місяці!",
      ru: "Чек-лист подготовки украинских документов (свидетельства о рождении, справки о несудимости) к подаче в Испании. Справка о несудимости действует 3 месяца!",
      es: "Checklist para preparar documentos ucranianos (actas, certificados penales) para presentarlos en España. El certificado penal caduca a los 3 meses."
    },
    copyText:
      "АПОСТИЛЬ + ПЕРЕКЛАД — ПРАВИЛЬНИЙ ПОРЯДОК:\n" +
      "1) Отримати документ в Україні (краще нового зразка; багато послуг — онлайн через Дію/е-сервіси).\n" +
      "2) Поставити апостиль В УКРАЇНІ (Мін'юст; для довідок про несудимість — відповідні органи).\n" +
      "3) Зробити ПРИСЯЖНИЙ переклад у ІСПАНІЇ (traductor jurado з офіційного реєстру MAEC — перевіряйте за посиланням нижче). Перекладач перекладе й апостиль.\n" +
      "4) Зібрати все в один PDF: оригінал + апостиль + переклад.\n" +
      "⚠️ Довідка про несудимість дійсна 3 місяці — замовляйте її ОСТАННЬОЮ.\n" +
      "⚠️ Паспорти та іспанські документи не апостилюються і не перекладаються для внутрішніх процедур Іспанії.\n" +
      "Реєстр присяжних перекладачів: https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Traductores-Interpretes-Jurados.aspx",
    officialUrl: "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Traductores-Interpretes-Jurados.aspx"
  },
  {
    id: "template-official-links",
    badge: {
      ua: "Тільки держсайти",
      ru: "Только госсайты",
      es: "Portales oficiales"
    },
    title: {
      ua: "Список перевірених безкоштовних держпорталів Іспанії",
      ru: "Список проверенных бесплатных госпорталов Испании",
      es: "Directorio de portales oficiales gratuitos de España"
    },
    description: {
      ua: "Усі ключові посилання в одному повідомленні: тимчасовий захист, перехід на ВНЖ, Cita Previa, мито, медкарта, обмін прав та реєстр перекладачів.",
      ru: "Все ключевые ссылки в одном сообщении: временная защита, переход на ВНЖ, Cita Previa, пошлина, медкарта, обмен прав и реестр переводчиков.",
      es: "Enlaces directos y verificados: protección temporal, transición, Cita Previa, tasas, sanidad, canje de permisos y traductores jurados."
    },
    copyText:
      "Офіційні портали Іспанії (безкоштовний доступ):\n" +
      "• Інструкція захисту (Ministerio): https://ucraniaurgente.inclusion.gob.es/proteccion-temporal1\n" +
      "• Інструкції SEM 2/2026 та ін. (перехід на ВНЖ): https://www.inclusion.gob.es/web/migraciones/instrucciones\n" +
      "• Продлення TIE (BOE-A-2026-3712): https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-3712\n" +
      "• RD 316/2026 (основа переходу): https://www.boe.es/buscar/doc.php?id=BOE-A-2026-8284\n" +
      "• Запис у поліцію (Cita Previa): https://sede.administracionespublicas.gob.es/icpplus/\n" +
      "• Квитанція мита 790-012: https://sede.policia.gob.es/Tasa790_012/\n" +
      "• Обмін водійських прав (DGT, Україна): https://sede.dgt.gob.es/es/permisos-de-conducir/canjes-de-permisos/canjes-de-permisos-extranjeros/extracomunitarios/canje-paises-G3-SL-CP-UC/?pais=ua\n" +
      "• Базовий банківський рахунок (RDL 19/2017): https://www.boe.es/buscar/doc.php?id=BOE-A-2017-13644\n" +
      "• Медкарта у Кастилії-Ла-Манчі (JCCM / SESCAM): https://www.jccm.es/tramites/1002411\n" +
      "• Офіційні присяжні перекладачі (MAEC): https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Traductores-Interpretes-Jurados.aspx",
    officialUrl: "https://www.jccm.es/tramites/1002411"
  }
];
