(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || {};
  var guides = window.GUIDES_DATA || [];
  var phrasesMap = window.GUIDE_PHRASES || {};
  var templates = window.TEMPLATES_DATA || [];
  var cases = window.CASES_DATA || [];
  var faqs = window.FAQ_DATA || [];

  var guidesCount = guides.length || 9;

  var I18N = {
    ua: {
      htmlLang: "uk",
      docTitle: "Гід Іспанія — Тимчасовий захист, TIE, прописка, SESCAM та SEM 2/2026",
      brandTitle: "Гід Іспанія",
      navGuides: "Гайди",
      navTemplates: "Шаблони",
      navCases: "Маршрути",
      navFaq: "FAQ",
      navCta: "Безкоштовний розбір",
      heroBadge: "Актуально 2026–2028 · Оновлено " + (cfg.updatedDate || "2026-12-03"),
      heroTitle: "Документи та тимчасовий захист в Іспанії — зрозуміло і без паніки",
      heroLead: "Безкоштовний інформаційний довідник із перевіреними держпосиланнями, готовими шаблонами для банків та покроковими маршрутами для Сьюдад-Реаль і всієї Іспанії.",
      heroBtnGuides: "Відкрити гайди",
      heroBtnBrief: "Безкоштовний розбір у Telegram",
      authorDesc: "Волонтер-навігатор · Побутова мовна взаємодопомога UA / RU / ES · Онлайн по всій Іспанії",
      slotsText: "Цього місяця вільно: {left} з {total} безкоштовних розборів",
      routeTitle: "Перші 7 днів у Сьюдад-Реаль / Кастилії-Ла-Манчі",
      routeSub: "Короткий орієнтир, у якій послідовності оформлювати базові документи після приїзду.",
      routeSteps: [
        { title: "Тимчасовий захист", desc: "Подача заяви, відбитки та отримання номера NIE." },
        { title: "Прописка (Padrón)", desc: "Реєстрація адреси в мерії (Ayuntamiento)." },
        { title: "Медкарта TSI (SESCAM)", desc: "Прикріплення до Centro de Salud та отримання коду CIP." },
        { title: "Пластикова карта TIE", desc: "Заява EX-17, мито 790-012 (16,08 €) та відбитки у поліції." },
        { title: "NASS та Cl@ve", desc: "Номер соцстраху та цифрова підпись для держпорталів." }
      ],
      guidesTitle: "Покрокові гайди (" + guidesCount + " головних тем)",
      guidesSub: "Натисніть на картку, щоб відкрити покрокову інструкцію, фрази іспанською, офіційні посилання або поділитися в чаті.",
      searchPlaceholder: "Пошук по гайдах і шаблонах: TIE, DGT, SESCAM, банк, EX-11...",
      searchClear: "Скинути",
      searchEmpty: "За запитом «{q}» нічого не знайдено. Спробуйте інше слово або скиньте пошук.",
      verifiedLabel: "Перевірено:",
      openGuideBtn: "Відкрити гайд",
      phrasesTitle: "Корисні фрази іспанською (покажіть або скопіюйте у віконці):",
      phraseCopyBtn: "Копіювати",
      templatesTitle: "Безкоштовні шаблони та шпаргалки",
      templatesSub: "Готові тексти та списки перевірених держпорталів — копіюйте або показуйте з екрана телефона.",
      copyBtn: "Скопіювати текст",
      openTemplateBtn: "Показати / Друк",
      casesTitle: "Типові ситуації та готові маршрути",
      casesSub: "Реальні часті сценарії по Іспанії та Сьюдад-Реаль із посиланнями на потрібні дії.",
      filterAll: "Усі",
      filterTie: "TIE, права та захист",
      filterVnj: "ВНЖ (SEM 2/2026)",
      filterCr: "Сьюдад-Реаль / CLM",
      badgeScenario: "Маршрут",
      badgeCommunity: "Кейс спільноти",
      badgeReal: "Реальний кейс",
      labelSituation: "Ситуація:",
      labelSolution: "Що робити:",
      labelResult: "Результат:",
      openLinkedGuide: "Повний гайд →",
      rulesEyebrow: "Прозорість і безпека",
      rulesTitle: "Чесні правила проєкту",
      rulesSub: "Щоб ви точно знали, що робить держава, а чим допомагає цей довідник.",
      rulesLeftTitle: "Безкоштовно від держави",
      rulesLeft: [
        "Первинна подача на тимчасовий захист у поліції або центрах CREADE — 0 €.",
        "Запис Cita Previa на офіційному порталі Sede Electrónica — 0 €.",
        "Прописка (Empadronamiento) у мерії та прикріплення до медкарти TSI / SESCAM / SIP — 0 €.",
        "Оплачується лише офіційне держмито за пластик TIE (Modelo 790-012: 16,08 € перша, 19,30 € поновлення, 21,87 € Larga Duración)."
      ],
      rulesRightTitle: "Як працює цей проєкт",
      rulesRight: [
        "Це некоммерційна база знань: 0 € за користування, без платних тарифів та подяк «на каву».",
        "Побутова мовна взаємодопомога (UA / RU / ES) у вільний час (до 3 розборів на місяць). Не присяжний перекладач (No soy traductora jurada MAEC).",
        "Ми не продаємо черги Cita Previa і не використовуємо ботів. Особиста явка та підпис заявника обов'язкові.",
        "Інформація є довідковою і не замінює колегіального адвоката чи gestor administrativo у складних справах."
      ],
      briefTitle: "Безкоштовний розбір ситуації в Telegram",
      briefSub: "Оберіть 3 пункти — сайт сам сформує зрозуміле повідомлення для Наталії у Telegram без форм і збору даних на сервері.",
      briefGroups: [
        {
          key: "region",
          label: "1. Де ви зараз?",
          options: ["Сьюдад-Реаль / Кастилія-Ла-Манча", "Інша провінція Іспанії", "Ще не в Іспанії"]
        },
        {
          key: "status",
          label: "2. Який поточний статус?",
          options: ["Ще немає захисту", "Є білий лист / TIE", "Планую перехід на ВНЖ (SEM 2/2026)"]
        },
        {
          key: "topic",
          label: "3. Головне питання?",
          options: [
            "Захист / TIE / Cita Previa",
            "Перехід на ВНЖ / EX-11",
            "Прописка / Медкарта SESCAM",
            "Мовна допомога / розбір листа (UA/RU/ES)",
            "Права DGT / Банк / Cl@ve / Інше"
          ]
        }
      ],
      briefGreeting: "Добрий день, Наталіє! Знайшов(ла) ваш довідник по Іспанії.\n• Регіон: {region}\n• Статус: {status}\n• Тема: {topic}\nПідкажіть, будь ласка, як краще діяти?",
      privacyWarn: "Важливо: будь ласка, не надсилайте фото чи скани паспортів, TIE та медичних документів у першому повідомленні.",
      briefSendBtn: "Написати Наталії в Telegram",
      faqTitle: "Часті запитання (FAQ)",
      faqSub: "Короткі відповіді про правила 2026–2028 років, дві дати TIE, EX-31/EX-32, SESCAM та безпеку даних.",
      footerGeo: "Сьюдад-Реаль (Кастилія-Ла-Манча) — інформаційний проєкт для всієї Іспанії",
      footerCookies: "Цей сайт не використовує рекламні чи аналітичні cookies.",
      footerPrivacy: "Політика конфіденційності та дисклеймер",
      shareTg: "Поділитися в Telegram",
      shareWa: "WhatsApp",
      copyLink: "Скопіювати посилання",
      printBtn: "Друк / З екрана",
      askGuideTg: "Є питання по темі? Написати в Telegram",
      askGuideText: "Добрий день, Наталіє! Читаю «{topic}» на сайті-довіднику, хочу уточнити одне питання:",
      copiedToast: "Скопійовано!",
      officialLinksTitle: "Офіційні держджерела:"
    },
    ru: {
      htmlLang: "ru",
      docTitle: "Гид Испания — Временная защита, TIE, прописка, SESCAM и SEM 2/2026",
      brandTitle: "Гид Испания",
      navGuides: "Гайды",
      navTemplates: "Шаблоны",
      navCases: "Маршруты",
      navFaq: "FAQ",
      navCta: "Бесплатный разбор",
      heroBadge: "Актуально 2026–2028 · Обновлено " + (cfg.updatedDate || "2026-12-03"),
      heroTitle: "Документы и временная защита в Испании — понятно и без паники",
      heroLead: "Бесплатный информационный справочник с проверенными госсылками, готовыми шаблонами для банков и пошаговыми маршрутами для Сьюдад-Реаль и всей Испании.",
      heroBtnGuides: "Открыть гайды",
      heroBtnBrief: "Бесплатный разбор в Telegram",
      authorDesc: "Волонтёр-навигатор · Бытовая языковая взаимопомощь UA / RU / ES · Онлайн по всей Испании",
      slotsText: "В этом месяце свободно: {left} из {total} бесплатных разборов",
      routeTitle: "Первые 7 дней в Сьюдад-Реаль / Кастилии-Ла-Манче",
      routeSub: "Короткий ориентир, в каком порядке оформлять базовые документы после приезда.",
      routeSteps: [
        { title: "Временная защита", desc: "Подача заявления, отпечатки и получение номера NIE." },
        { title: "Прописка (Padrón)", desc: "Регистрация адреса в мэрии (Ayuntamiento)." },
        { title: "Медкарта TSI (SESCAM)", desc: "Прикрепление к Centro de Salud и получение кода CIP." },
        { title: "Пластиковая карта TIE", desc: "Анкета EX-17, пошлина 790-012 (16,08 €) и отпечатки в полиции." },
        { title: "NASS и Cl@ve", desc: "Номер соцстраха и электронная подпись для госпорталов." }
      ],
      guidesTitle: "Пошаговые гайды (" + guidesCount + " главных тем)",
      guidesSub: "Нажмите на карточку, чтобы открыть пошаговую инструкцию, фразы на испанском, официальные ссылки или поделиться в чате.",
      searchPlaceholder: "Поиск по гайдам и шаблонам: TIE, DGT, SESCAM, банк, EX-11...",
      searchClear: "Сбросить",
      searchEmpty: "По запросу «{q}» ничего не найдено. Попробуйте другое слово или сбросьте поиск.",
      verifiedLabel: "Проверено:",
      openGuideBtn: "Открыть гайд",
      phrasesTitle: "Полезные фразы на испанском (покажите или скопируйте в окошке):",
      phraseCopyBtn: "Копировать",
      templatesTitle: "Бесплатные шаблоны и шпаргалки",
      templatesSub: "Готовые тексты и списки проверенных госпорталов — копируйте или показывайте с экрана телефона.",
      copyBtn: "Скопировать текст",
      openTemplateBtn: "Показать / Печать",
      casesTitle: "Типовые ситуации и готовые маршруты",
      casesSub: "Реальные частые сценарии по Испании и Сьюдад-Реаль со ссылками на нужные действия.",
      filterAll: "Все",
      filterTie: "TIE, права и защита",
      filterVnj: "ВНЖ (SEM 2/2026)",
      filterCr: "Сьюдад-Реаль / CLM",
      badgeScenario: "Маршрут",
      badgeCommunity: "Кейс сообщества",
      badgeReal: "Реальный кейс",
      labelSituation: "Ситуация:",
      labelSolution: "Что делать:",
      labelResult: "Результат:",
      openLinkedGuide: "Полный гайд →",
      rulesEyebrow: "Прозрачность и безопасность",
      rulesTitle: "Честные правила проекта",
      rulesSub: "Чтобы вы точно знали, что делает государство, а чем помогает этот справочник.",
      rulesLeftTitle: "Бесплатно от государства",
      rulesLeft: [
        "Первичная подача на временную защиту в полиции или центрах CREADE — 0 €.",
        "Запись Cita Previa на официальном портале Sede Electrónica — 0 €.",
        "Прописка (Empadronamiento) в мэрии и оформление медкарт TSI / SESCAM / SIP — 0 €.",
        "Оплачивается только официальная госпошлина за пластик TIE (Modelo 790-012: 16,08 € первая, 19,30 € продление, 21,87 € Larga Duración)."
      ],
      rulesRightTitle: "Как работает этот проект",
      rulesRight: [
        "Это некоммерческая база знаний: 0 € за пользование, без платных тарифов и благодарностей «на кофе».",
        "Бытовая языковая взаимопомощь (UA / RU / ES) в свободное время (до 3 разборов в месяц). Не присяжный переводчик (No soy traductora jurada MAEC).",
        "Мы не продаём очереди Cita Previa и не используем ботов. Личная явка и подпись заявителя обязательны.",
        "Информация носит справочный характер и не заменяет коллегиального адвоката или gestor administrativo в сложных делах."
      ],
      briefTitle: "Бесплатный разбор ситуации в Telegram",
      briefSub: "Выберите 3 пункта — сайт сам соберёт понятное сообщение для Натальи в Telegram без форм и хранения данных на сервере.",
      briefGroups: [
        {
          key: "region",
          label: "1. Где вы сейчас?",
          options: ["Сьюдад-Реаль / Кастилия-Ла-Манча", "Другая провинция Испании", "Ещё не в Испании"]
        },
        {
          key: "status",
          label: "2. Какой текущий статус?",
          options: ["Ещё нет защиты", "Есть белый лист / TIE", "Планирую переход на ВНЖ (SEM 2/2026)"]
        },
        {
          key: "topic",
          label: "3. Главный вопрос?",
          options: [
            "Защита / TIE / Cita Previa",
            "Переход на ВНЖ / EX-11",
            "Прописка / Медкарта SESCAM",
            "Языковая помощь / разбор письма (UA/RU/ES)",
            "Права DGT / Банк / Cl@ve / Другое"
          ]
        }
      ],
      briefGreeting: "Здравствуйте, Наталья! Нашёл(ла) ваш справочник по Испании.\n• Регион: {region}\n• Статус: {status}\n• Тема: {topic}\nПодскажите, пожалуйста, как лучше действовать?",
      privacyWarn: "Важно: пожалуйста, не отправляйте фото или сканы паспортов, карт TIE и медицинских документов в первом сообщении.",
      briefSendBtn: "Написать Наталье в Telegram",
      faqTitle: "Частые вопросы (FAQ)",
      faqSub: "Короткие ответы о правилах 2026–2028 годов, двух датах TIE, EX-31/EX-32, SESCAM и безопасности данных.",
      footerGeo: "Сьюдад-Реаль (Кастилия-Ла-Манча) — информационный проект для всей Испании",
      footerCookies: "Этот сайт не использует рекламные или аналитические cookies.",
      footerPrivacy: "Политика конфиденциальности и дисклеймер",
      shareTg: "Поделиться в Telegram",
      shareWa: "WhatsApp",
      copyLink: "Скопировать ссылку",
      printBtn: "Печать / С экрана",
      askGuideTg: "Есть вопрос по теме? Написать в Telegram",
      askGuideText: "Здравствуйте, Наталья! Читаю «{topic}» на сайте-справочнике, хочу уточнить вопрос:",
      copiedToast: "Скопировано!",
      officialLinksTitle: "Официальные госисточники:"
    },
    es: {
      htmlLang: "es",
      docTitle: "Guía España — Protección Temporal, TIE, Padrón, SESCAM y SEM 2/2026",
      brandTitle: "Guía España",
      navGuides: "Guías",
      navTemplates: "Plantillas",
      navCases: "Rutas",
      navFaq: "FAQ",
      navCta: "Consulta gratuita",
      heroBadge: "Actualizado 2026–2028 · Revisado " + (cfg.updatedDate || "2026-12-03"),
      heroTitle: "Trámites y protección temporal en España — claro y sin complicaciones",
      heroLead: "Portal informativo gratuito con enlaces oficiales verificados, plantillas listas para bancos y rutas paso a paso en Ciudad Real y toda España.",
      heroBtnGuides: "Ver guías",
      heroBtnBrief: "Consulta gratuita en Telegram",
      authorDesc: "Voluntaria guía · Apoyo lingüístico cotidiano UA / RU / ES · Online en toda España",
      slotsText: "Disponibles este mes: {left} de {total} orientaciones gratuitas",
      routeTitle: "Primeros 7 días en Ciudad Real / Castilla-La Mancha",
      routeSub: "Orden recomendado para gestionar los documentos básicos tras la llegada.",
      routeSteps: [
        { title: "Protección Temporal", desc: "Solicitud inicial, huellas y asignación de NIE." },
        { title: "Empadronamiento", desc: "Registro de domicilio en el Ayuntamiento." },
        { title: "Tarjeta Sanitaria (SESCAM)", desc: "Alta en el Centro de Salud y asignación de código CIP." },
        { title: "Tarjeta TIE", desc: "Formulario EX-17, tasa 790-012 (16,08 €) y huellas." },
        { title: "NASS y Cl@ve", desc: "Número de Seguridad Social y firma digital." }
      ],
      guidesTitle: "Guías paso a paso (" + guidesCount + " temas clave)",
      guidesSub: "Pulsa en cualquier tarjeta para abrir los pasos, frases útiles en español, enlaces oficiales o compartir en chats.",
      searchPlaceholder: "Buscar en guías y plantillas: TIE, DGT, SESCAM, banco, EX-11...",
      searchClear: "Limpiar",
      searchEmpty: "No hay resultados para «{q}». Prueba otra palabra o limpia la búsqueda.",
      verifiedLabel: "Revisado:",
      openGuideBtn: "Abrir guía",
      phrasesTitle: "Frases útiles en español (para mostrar o copiar en ventanilla):",
      phraseCopyBtn: "Copiar",
      templatesTitle: "Plantillas gratuitas y enlaces útiles",
      templatesSub: "Textos listos en español y directorio oficial para copiar o mostrar desde el móvil.",
      copyBtn: "Copiar texto",
      openTemplateBtn: "Ver / Imprimir",
      casesTitle: "Situaciones frecuentes y rutas paso a paso",
      casesSub: "Escenarios reales habituales en Ciudad Real y toda España con los pasos recomendados.",
      filterAll: "Todos",
      filterTie: "TIE, carné y protección",
      filterVnj: "Residencia (SEM 2/2026)",
      filterCr: "Ciudad Real / CLM",
      badgeScenario: "Ruta",
      badgeCommunity: "Caso comunitario",
      badgeReal: "Caso real",
      labelSituation: "Situación:",
      labelSolution: "Qué hacer:",
      labelResult: "Resultado:",
      openLinkedGuide: "Ver guía completa →",
      rulesEyebrow: "Transparencia y seguridad",
      rulesTitle: "Reglas honestas del proyecto",
      rulesSub: "Para distinguir claramente qué trámites públicos son gratuitos y cómo ayuda esta guía.",
      rulesLeftTitle: "Gratuito ante la Administración",
      rulesLeft: [
        "La solicitud inicial de protección temporal en Comisaría o CREADE es gratuita (0 €).",
        "La Cita Previa en la Sede Electrónica oficial es gratuita (0 €).",
        "El empadronamiento en el Ayuntamiento y la tarjeta sanitaria TSI / SESCAM / SIP son gratuitos (0 €).",
        "Solo se abona la tasa oficial por el plástico TIE (Modelo 790-012: 16,08 € inicial, 19,30 € renovación, 21,87 € Larga Duración)."
      ],
      rulesRightTitle: "Cómo funciona este portal",
      rulesRight: [
        "Base de conocimiento no comercial: 0 €, sin tarifas, publicidad ni gratificaciones económicas.",
        "Apoyo lingüístico cotidiano y voluntario (UA / RU / ES, hasta 3 consultas al mes). No soy traductora-intérprete jurada (MAEC).",
        "No vendemos citas ni usamos bots. La comparecencia y firma personal del interesado son obligatorias.",
        "Contenido meramente informativo: no sustituye a un abogado ni a un gestor administrativo colegiado."
      ],
      briefTitle: "Orientación gratuita por Telegram",
      briefSub: "Elige 3 opciones y la web preparará un mensaje claro para Telegram sin formularios ni guardado de datos.",
      briefGroups: [
        {
          key: "region",
          label: "1. ¿Dónde te encuentras?",
          options: ["Ciudad Real / Castilla-La Mancha", "Otra provincia de España", "Aún fuera de España"]
        },
        {
          key: "status",
          label: "2. ¿Cuál es tu situación actual?",
          options: ["Aún sin protección", "Tengo resguardo / TIE", "Quiero pasar a residencia (SEM 2/2026)"]
        },
        {
          key: "topic",
          label: "3. ¿Tema principal?",
          options: [
            "Protección / TIE / Cita Previa",
            "Cambio a residencia / EX-11",
            "Padrón / Tarjeta SESCAM",
            "Apoyo lingüístico / entender carta (UA/RU/ES)",
            "Carné DGT / Banco / Cl@ve / Otro"
          ]
        }
      ],
      briefGreeting: "¡Hola, Nataliia! He visto tu guía informativa.\n• Zona: {region}\n• Estatus: {status}\n• Tema: {topic}\n¿Me podrías orientar sobre los siguientes pasos?",
      privacyWarn: "Importante: no envíes fotos ni escaneos de pasaporte, TIE o informes médicos en el primer mensaje.",
      briefSendBtn: "Escribir a Nataliia en Telegram",
      faqTitle: "Preguntas frecuentes (FAQ)",
      faqSub: "Respuestas claras sobre la normativa 2026–2028, dos fechas TIE, EX-31/EX-32, SESCAM y privacidad.",
      footerGeo: "Ciudad Real (Castilla-La Mancha) — proyecto informativo para toda España",
      footerCookies: "Este sitio web no utiliza cookies analíticas ni publicitarias.",
      footerPrivacy: "Política de privacidad y aviso informativo",
      shareTg: "Compartir en Telegram",
      shareWa: "WhatsApp",
      copyLink: "Copiar enlace",
      printBtn: "Imprimir / Pantalla",
      askGuideTg: "¿Dudas sobre este tema? Escribir por Telegram",
      askGuideText: "¡Hola, Nataliia! Estoy leyendo «{topic}» en la guía y tengo una duda:",
      copiedToast: "¡Copiado!",
      officialLinksTitle: "Fuentes oficiales:"
    }
  };

  var currentLang = resolveInitialLang();
  var currentFilter = "all";
  var currentQuery = "";
  var briefSelection = { region: 0, status: 0, topic: 0 };

  function resolveInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var qLang = params.get("lang");
    if (qLang && I18N[qLang]) return qLang;
    try {
      var saved = localStorage.getItem("espana_ua_lang");
      if (saved && I18N[saved]) return saved;
    } catch (e) {}
    return I18N[cfg.defaultLang] ? cfg.defaultLang : "ua";
  }

  function t(key) {
    return I18N[currentLang][key] || I18N.ua[key] || "";
  }

  function trObj(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[currentLang] || obj.ua || obj.ru || obj.es || "";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg || t("copiedToast");
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      el.classList.remove("show");
    }, 2200);
  }

  function copyText(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(
        function () { showToast(t("copiedToast")); },
        function () { fallbackCopy(value); }
      );
    } else {
      fallbackCopy(value);
    }
  }

  function fallbackCopy(value) {
    var ta = document.createElement("textarea");
    ta.value = value;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    showToast(t("copiedToast"));
  }

  function buildShareUrl(hashId) {
    var base = window.location.protocol.indexOf("http") === 0
      ? window.location.origin + window.location.pathname
      : (cfg.siteUrl || "");
    var langQuery = "?lang=" + encodeURIComponent(currentLang);
    return base + langQuery + (hashId ? "#" + hashId : "");
  }

  function tgMessageLink(text) {
    var base = cfg.telegramUrl || ("https://t.me/" + (cfg.telegramHandle || "Nataliia2477"));
    return base + "?text=" + encodeURIComponent(text);
  }

  function matchesSearch(haystackParts) {
    if (!currentQuery) return true;
    var q = currentQuery.toLowerCase();
    return haystackParts.join(" ").toLowerCase().indexOf(q) !== -1;
  }

  function updateStaticTexts() {
    document.documentElement.lang = t("htmlLang");
    document.title = t("docTitle");

    document.getElementById("brand-title").textContent = t("brandTitle");
    document.getElementById("hero-badge").textContent = t("heroBadge");
    document.getElementById("hero-title").textContent = t("heroTitle");
    document.getElementById("hero-lead").textContent = t("heroLead");

    var authorName = trObj(cfg.authorName) + " · " + trObj(cfg.city);
    document.getElementById("author-name").textContent = authorName;
    document.getElementById("author-desc").textContent = t("authorDesc");

    var avatarEl = document.getElementById("author-avatar");
    if (cfg.authorPhoto) {
      avatarEl.innerHTML = '<img src="' + escapeHtml(cfg.authorPhoto) + '" alt="' + escapeHtml(trObj(cfg.authorName)) + '" />';
    } else {
      avatarEl.textContent = cfg.authorMonogram || "НГ";
    }

    var slotsStr = t("slotsText")
      .replace("{left}", String(cfg.freeSlotsLeft != null ? cfg.freeSlotsLeft : 3))
      .replace("{total}", String(cfg.freeSlotsThisMonth != null ? cfg.freeSlotsThisMonth : 3));
    document.getElementById("slots-text").textContent = slotsStr;

    document.getElementById("route-title").textContent = t("routeTitle");
    document.getElementById("route-sub").textContent = t("routeSub");
    document.getElementById("brief-sub").textContent = t("briefSub");
    document.getElementById("footer-brand").textContent = t("brandTitle") + " · " + trObj(cfg.authorName);
    document.getElementById("footer-geo").textContent = t("footerGeo");
    document.getElementById("footer-cookies").textContent = t("footerCookies");

    var searchInput = document.getElementById("search-input");
    if (searchInput) searchInput.setAttribute("placeholder", t("searchPlaceholder"));
    var clearBtn = document.getElementById("search-clear");
    if (clearBtn) clearBtn.style.display = currentQuery ? "inline-flex" : "none";

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute("data-i18n");
      if (t(k)) nodes[i].textContent = t(k);
    }

    var langBtns = document.querySelectorAll(".lang-btn");
    for (var j = 0; j < langBtns.length; j++) {
      langBtns[j].classList.toggle("active", langBtns[j].getAttribute("data-lang") === currentLang);
    }
  }

  function renderRouteSteps() {
    var steps = t("routeSteps");
    var html = "";
    for (var i = 0; i < steps.length; i++) {
      html +=
        '<div class="route-step">' +
        '  <span class="route-num">' + (i + 1) + '</span>' +
        '  <strong>' + escapeHtml(steps[i].title) + '</strong>' +
        '  <span>' + escapeHtml(steps[i].desc) + '</span>' +
        '</div>';
    }
    document.getElementById("route-steps").innerHTML = html;
  }

  function renderGuides() {
    var html = "";
    var matched = 0;
    for (var i = 0; i < guides.length; i++) {
      var g = guides[i];
      var gPhrases = phrasesMap[g.id] || [];
      var phraseTexts = [];
      for (var p = 0; p < gPhrases.length; p++) {
        phraseTexts.push(gPhrases[p].es, gPhrases[p].ua, gPhrases[p].ru);
      }
      var hay = [trObj(g.badge), trObj(g.title), trObj(g.summary)]
        .concat(trObj(g.steps) || [])
        .concat(phraseTexts);
      if (!matchesSearch(hay)) continue;

      matched++;
      html +=
        '<article class="card">' +
        '  <div>' +
        '    <div class="card-meta-row">' +
        '      <span class="card-badge">' + escapeHtml(trObj(g.badge)) + '</span>' +
        (g.updatedDate ? '<span class="verified-date">' + escapeHtml(t("verifiedLabel")) + ' ' + escapeHtml(g.updatedDate) + '</span>' : '') +
        '    </div>' +
        '    <h3>' + escapeHtml(trObj(g.title)) + '</h3>' +
        '    <p>' + escapeHtml(trObj(g.summary)) + '</p>' +
        '  </div>' +
        '  <div class="card-footer">' +
        '    <button type="button" class="btn btn-primary btn-sm" data-open-guide="' + escapeHtml(g.id) + '">' + escapeHtml(t("openGuideBtn")) + '</button>' +
        '  </div>' +
        '</article>';
    }

    if (matched === 0) {
      html =
        '<div class="search-empty" style="grid-column: 1 / -1;">' +
        '  <span>' + escapeHtml(t("searchEmpty").replace("{q}", currentQuery)) + '</span>' +
        '  <button type="button" class="btn btn-primary btn-sm" data-reset-search="1">' + escapeHtml(t("searchClear")) + '</button>' +
        '</div>';
    }
    document.getElementById("guides-grid").innerHTML = html;
  }

  function renderTemplates() {
    var html = "";
    var matched = 0;
    for (var i = 0; i < templates.length; i++) {
      var tpl = templates[i];
      var hay = [trObj(tpl.badge), trObj(tpl.title), trObj(tpl.description), tpl.copyText || ""];
      if (!matchesSearch(hay)) continue;
      matched++;
      html +=
        '<article class="template-card">' +
        '  <div>' +
        '    <span class="card-badge">' + escapeHtml(trObj(tpl.badge)) + '</span>' +
        '    <h3>' + escapeHtml(trObj(tpl.title)) + '</h3>' +
        '    <p>' + escapeHtml(trObj(tpl.description)) + '</p>' +
        '  </div>' +
        '  <div class="template-actions">' +
        '    <button type="button" class="btn btn-primary btn-sm" data-copy-template="' + escapeHtml(tpl.id) + '">' + escapeHtml(t("copyBtn")) + '</button>' +
        '    <button type="button" class="btn btn-secondary btn-sm" data-open-template="' + escapeHtml(tpl.id) + '">' + escapeHtml(t("openTemplateBtn")) + '</button>' +
        '  </div>' +
        '</article>';
    }
    if (matched === 0 && currentQuery) {
      html =
        '<div class="search-empty" style="grid-column: 1 / -1;">' +
        '  <span>' + escapeHtml(t("searchEmpty").replace("{q}", currentQuery)) + '</span>' +
        '  <button type="button" class="btn btn-secondary btn-sm" data-reset-search="1">' + escapeHtml(t("searchClear")) + '</button>' +
        '</div>';
    }
    document.getElementById("templates-grid").innerHTML = html;
  }

  function renderCases() {
    var filters = [
      { id: "all", label: t("filterAll") },
      { id: "tie", label: t("filterTie") },
      { id: "vnj", label: t("filterVnj") },
      { id: "ciudad-real", label: t("filterCr") }
    ];
    var fHtml = "";
    for (var f = 0; f < filters.length; f++) {
      fHtml +=
        '<button type="button" class="filter-btn' + (currentFilter === filters[f].id ? " active" : "") + '" data-filter="' + filters[f].id + '">' +
        escapeHtml(filters[f].label) +
        "</button>";
    }
    document.getElementById("cases-filters").innerHTML = fHtml;

    var cHtml = "";
    for (var i = 0; i < cases.length; i++) {
      var c = cases[i];
      if (currentFilter !== "all" && c.category !== currentFilter) continue;
      var badgeClass = c.type === "real_case" ? " real" : (c.type === "community_case" ? " community" : "");
      var badgeText = c.type === "real_case" ? t("badgeReal") : (c.type === "community_case" ? t("badgeCommunity") : t("badgeScenario"));
      cHtml +=
        '<article class="card">' +
        '  <div>' +
        '    <div class="case-tag-row">' +
        '      <span class="case-type-badge' + badgeClass + '">' + escapeHtml(badgeText) + '</span>' +
        '      <span class="case-region-badge">' + escapeHtml(trObj(c.region)) + '</span>' +
        '    </div>' +
        '    <h3>' + escapeHtml(trObj(c.title)) + '</h3>' +
        '    <div class="case-dl">' +
        '      <div><strong>' + escapeHtml(t("labelSituation")) + '</strong> ' + escapeHtml(trObj(c.situation)) + '</div>' +
        '      <div><strong>' + escapeHtml(t("labelSolution")) + '</strong> ' + escapeHtml(trObj(c.solution)) + '</div>' +
        '      <div><strong>' + escapeHtml(t("labelResult")) + '</strong> ' + escapeHtml(trObj(c.result)) + '</div>' +
        '    </div>' +
        '  </div>' +
        '  <div class="card-footer">' +
        (c.linkedGuideId
          ? '<button type="button" class="btn btn-secondary btn-sm" data-open-guide="' + escapeHtml(c.linkedGuideId) + '">' + escapeHtml(t("openLinkedGuide")) + "</button>"
          : "") +
        '  </div>' +
        '</article>';
    }
    document.getElementById("cases-grid").innerHTML = cHtml;
  }

  function renderRules() {
    var leftItems = t("rulesLeft");
    var rightItems = t("rulesRight");
    var buildList = function (arr) {
      var out = "";
      for (var i = 0; i < arr.length; i++) {
        out += "<li>" + escapeHtml(arr[i]) + "</li>";
      }
      return out;
    };
    document.getElementById("rules-grid").innerHTML =
      '<div class="rule-panel"><h3>' + escapeHtml(t("rulesLeftTitle")) + '</h3><ul class="rule-list">' + buildList(leftItems) + '</ul></div>' +
      '<div class="rule-panel"><h3>' + escapeHtml(t("rulesRightTitle")) + '</h3><ul class="rule-list">' + buildList(rightItems) + '</ul></div>';
  }

  function renderBrief() {
    var groups = t("briefGroups");
    var html = "";
    for (var g = 0; g < groups.length; g++) {
      var grp = groups[g];
      html += '<div><span class="brief-group-label">' + escapeHtml(grp.label) + '</span><div class="pill-group">';
      for (var o = 0; o < grp.options.length; o++) {
        var selected = briefSelection[grp.key] === o;
        html +=
          '<button type="button" class="pill-option' + (selected ? " selected" : "") + '" data-brief-key="' + grp.key + '" data-brief-idx="' + o + '">' +
          escapeHtml(grp.options[o]) +
          "</button>";
      }
      html += "</div></div>";
    }
    document.getElementById("brief-steps").innerHTML = html;

    var rVal = groups[0].options[briefSelection.region] || groups[0].options[0];
    var sVal = groups[1].options[briefSelection.status] || groups[1].options[0];
    var tVal = groups[2].options[briefSelection.topic] || groups[2].options[0];

    var text = t("briefGreeting")
      .replace("{region}", rVal)
      .replace("{status}", sVal)
      .replace("{topic}", tVal);

    document.getElementById("brief-preview").textContent = text;
    document.getElementById("brief-send-btn").setAttribute("href", tgMessageLink(text));
  }

  function renderFaq() {
    var html = "";
    var ldItems = [];
    for (var i = 0; i < faqs.length; i++) {
      var qText = trObj(faqs[i].q);
      var aText = trObj(faqs[i].a);
      html +=
        '<div class="faq-item' + (i === 0 ? " open" : "") + '">' +
        '  <button type="button" class="faq-btn" aria-expanded="' + (i === 0 ? "true" : "false") + '">' +
        '    <span>' + escapeHtml(qText) + '</span>' +
        '    <span class="faq-icon">' + (i === 0 ? "−" : "+") + '</span>' +
        '  </button>' +
        '  <div class="faq-answer">' + escapeHtml(aText) + '</div>' +
        '</div>';

      ldItems.push({
        "@type": "Question",
        "name": qText,
        "acceptedAnswer": { "@type": "Answer", "text": aText }
      });
    }
    document.getElementById("faq-list").innerHTML = html;

    var schemaEl = document.getElementById("jsonld-schema");
    if (schemaEl) {
      schemaEl.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "name": t("brandTitle"),
            "url": cfg.siteUrl || "https://sereban-glitch.github.io/espana-ua-guide/",
            "inLanguage": ["uk", "ru", "es"]
          },
          {
            "@type": "FAQPage",
            "mainEntity": ldItems
          }
        ]
      });
    }
  }

  function openModalForGuide(id, updateHash) {
    var guide = null;
    for (var i = 0; i < guides.length; i++) {
      if (guides[i].id === id) { guide = guides[i]; break; }
    }
    if (!guide) return;

    document.getElementById("modal-badge").textContent = trObj(guide.badge);
    document.getElementById("modal-title").textContent = trObj(guide.title);

    var steps = trObj(guide.steps) || [];
    var bodyHtml = '<p style="color: var(--text-secondary); margin: 0;">' + escapeHtml(trObj(guide.summary)) + '</p><ol class="modal-steps">';
    for (var s = 0; s < steps.length; s++) {
      bodyHtml += "<li>" + escapeHtml(steps[s]) + "</li>";
    }
    bodyHtml += "</ol>";

    var gPhrases = phrasesMap[guide.id] || [];
    if (gPhrases.length) {
      bodyHtml += '<div class="phrases-box"><div class="phrases-box-title">' + escapeHtml(t("phrasesTitle")) + '</div><div class="phrase-list">';
      for (var p = 0; p < gPhrases.length; p++) {
        var trText = currentLang === "es" ? gPhrases[p].ua : (gPhrases[p][currentLang] || gPhrases[p].ua);
        bodyHtml +=
          '<div class="phrase-item">' +
          '  <div>' +
          '    <div class="phrase-es">' + escapeHtml(gPhrases[p].es) + '</div>' +
          (currentLang !== "es" ? '    <div class="phrase-tr">' + escapeHtml(trText) + '</div>' : '') +
          '  </div>' +
          '  <button type="button" class="btn btn-secondary phrase-copy-btn" data-copy-phrase="' + escapeHtml(gPhrases[p].es) + '">' + escapeHtml(t("phraseCopyBtn")) + '</button>' +
          '</div>';
      }
      bodyHtml += '</div></div>';
    }

    if (guide.officialLinks && guide.officialLinks.length) {
      bodyHtml += '<div style="font-size:14px; font-weight:700; margin-top:16px;">' + escapeHtml(t("officialLinksTitle")) + '</div><div class="modal-links">';
      for (var l = 0; l < guide.officialLinks.length; l++) {
        bodyHtml +=
          '<a class="official-link" href="' + escapeHtml(guide.officialLinks[l].url) + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(trObj(guide.officialLinks[l].label)) + " ↗</a>";
      }
      bodyHtml += "</div>";
    }

    document.getElementById("modal-body").innerHTML = bodyHtml;
    setupModalFooter(guide.id, trObj(guide.title), trObj(guide.tgTopic));

    if (updateHash !== false) {
      try { history.replaceState(null, "", "?lang=" + currentLang + "#" + guide.id); } catch (e) { window.location.hash = guide.id; }
    }
    document.getElementById("modal-backdrop").classList.add("open");
  }

  function openModalForTemplate(id, updateHash) {
    var tpl = null;
    for (var i = 0; i < templates.length; i++) {
      if (templates[i].id === id) { tpl = templates[i]; break; }
    }
    if (!tpl) return;

    document.getElementById("modal-badge").textContent = trObj(tpl.badge);
    document.getElementById("modal-title").textContent = trObj(tpl.title);

    var bodyHtml =
      '<p style="color: var(--text-secondary); margin: 0 0 14px;">' + escapeHtml(trObj(tpl.description)) + "</p>" +
      '<div class="modal-pre">' + escapeHtml(tpl.copyText) + "</div>" +
      '<div class="modal-links no-print">' +
      '  <button type="button" class="btn btn-primary btn-sm" id="modal-copy-tpl">' + escapeHtml(t("copyBtn")) + "</button>" +
      '  <button type="button" class="btn btn-secondary btn-sm" id="modal-print-tpl">' + escapeHtml(t("printBtn")) + "</button>" +
      (tpl.officialUrl ? '  <a class="official-link" href="' + escapeHtml(tpl.officialUrl) + '" target="_blank" rel="noopener noreferrer">BOE / Portal ↗</a>' : "") +
      "</div>";

    document.getElementById("modal-body").innerHTML = bodyHtml;

    document.getElementById("modal-copy-tpl").onclick = function () { copyText(tpl.copyText); };
    document.getElementById("modal-print-tpl").onclick = function () { window.print(); };

    setupModalFooter(tpl.id, trObj(tpl.title), trObj(tpl.title));

    if (updateHash !== false) {
      try { history.replaceState(null, "", "?lang=" + currentLang + "#" + tpl.id); } catch (e) { window.location.hash = tpl.id; }
    }
    document.getElementById("modal-backdrop").classList.add("open");
  }

  function setupModalFooter(itemId, shareTitle, tgTopic) {
    var shareUrl = buildShareUrl(itemId);
    var shareEl = document.getElementById("modal-share");
    shareEl.innerHTML =
      '<a class="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer" href="https://t.me/share/url?url=' +
      encodeURIComponent(shareUrl) + "&text=" + encodeURIComponent(shareTitle) + '">' + escapeHtml(t("shareTg")) + "</a>" +
      '<a class="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=' +
      encodeURIComponent(shareTitle + " — " + shareUrl) + '">' + escapeHtml(t("shareWa")) + "</a>" +
      '<button type="button" class="btn btn-secondary btn-sm" id="modal-copy-url">' + escapeHtml(t("copyLink")) + "</button>";

    document.getElementById("modal-copy-url").onclick = function () {
      copyText(shareUrl);
    };

    var tgBtn = document.getElementById("modal-tg-ask");
    tgBtn.textContent = t("askGuideTg");
    tgBtn.setAttribute("href", tgMessageLink(t("askGuideText").replace("{topic}", tgTopic)));
  }

  function closeModal() {
    document.getElementById("modal-backdrop").classList.remove("open");
    if (window.location.hash && (window.location.hash.indexOf("#guide-") === 0 || window.location.hash.indexOf("#template-") === 0)) {
      try { history.replaceState(null, "", "?lang=" + currentLang); } catch (e) {}
    }
  }

  function checkDeepLink() {
    var h = (window.location.hash || "").replace(/^#/, "");
    if (!h) return;
    if (h.indexOf("guide-") === 0) {
      openModalForGuide(h, false);
    } else if (h.indexOf("template-") === 0) {
      openModalForTemplate(h, false);
    }
  }

  function renderAll() {
    updateStaticTexts();
    renderRouteSteps();
    renderGuides();
    renderTemplates();
    renderCases();
    renderRules();
    renderBrief();
    renderFaq();
  }

  function setLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    try { localStorage.setItem("espana_ua_lang", lang); } catch (e) {}
    try {
      var hash = window.location.hash || "";
      history.replaceState(null, "", "?lang=" + lang + hash);
    } catch (e) {}
    renderAll();
  }

  var searchEl = document.getElementById("search-input");
  if (searchEl) {
    searchEl.addEventListener("input", function (e) {
      currentQuery = e.target.value.trim();
      var clearBtn = document.getElementById("search-clear");
      if (clearBtn) clearBtn.style.display = currentQuery ? "inline-flex" : "none";
      renderGuides();
      renderTemplates();
    });
  }

  var clearBtnEl = document.getElementById("search-clear");
  if (clearBtnEl) {
    clearBtnEl.addEventListener("click", function () {
      currentQuery = "";
      if (searchEl) searchEl.value = "";
      clearBtnEl.style.display = "none";
      renderGuides();
      renderTemplates();
    });
  }

  document.addEventListener("click", function (e) {
    var target = e.target;

    var langBtn = target.closest(".lang-btn");
    if (langBtn) {
      setLanguage(langBtn.getAttribute("data-lang"));
      return;
    }

    var resetBtn = target.closest("[data-reset-search]");
    if (resetBtn) {
      currentQuery = "";
      if (searchEl) searchEl.value = "";
      if (clearBtnEl) clearBtnEl.style.display = "none";
      renderGuides();
      renderTemplates();
      return;
    }

    var guideBtn = target.closest("[data-open-guide]");
    if (guideBtn) {
      openModalForGuide(guideBtn.getAttribute("data-open-guide"), true);
      return;
    }

    var phraseBtn = target.closest("[data-copy-phrase]");
    if (phraseBtn) {
      copyText(phraseBtn.getAttribute("data-copy-phrase"));
      return;
    }

    var copyTplBtn = target.closest("[data-copy-template]");
    if (copyTplBtn) {
      var id = copyTplBtn.getAttribute("data-copy-template");
      for (var i = 0; i < templates.length; i++) {
        if (templates[i].id === id) { copyText(templates[i].copyText); break; }
      }
      return;
    }

    var openTplBtn = target.closest("[data-open-template]");
    if (openTplBtn) {
      openModalForTemplate(openTplBtn.getAttribute("data-open-template"), true);
      return;
    }

    var filterBtn = target.closest("[data-filter]");
    if (filterBtn) {
      currentFilter = filterBtn.getAttribute("data-filter");
      renderCases();
      return;
    }

    var briefOpt = target.closest("[data-brief-key]");
    if (briefOpt) {
      var k = briefOpt.getAttribute("data-brief-key");
      var idx = parseInt(briefOpt.getAttribute("data-brief-idx"), 10) || 0;
      briefSelection[k] = idx;
      renderBrief();
      return;
    }

    var faqBtn = target.closest(".faq-btn");
    if (faqBtn) {
      var item = faqBtn.closest(".faq-item");
      var isOpen = item.classList.toggle("open");
      faqBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      faqBtn.querySelector(".faq-icon").textContent = isOpen ? "−" : "+";
      return;
    }

    if (target.id === "modal-close" || target.id === "modal-backdrop") {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  renderAll();
  checkDeepLink();
})();
