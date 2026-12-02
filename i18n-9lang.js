(() => {
  const SUPPORTED = ["zh", "en", "fr", "it", "es", "de", "ru", "ja", "ko"];
  const OPTIONS = [
    ["zh", "简体中文"], ["en", "English"], ["fr", "Français"], ["it", "Italiano"],
    ["es", "Español"], ["de", "Deutsch"], ["ru", "Русский"], ["ja", "日本語"], ["ko", "한국어"]
  ];
  const STORAGE_KEY = "celvion-scout-language";
  const DICT = {
  "fr": {
    "Skip to content": "Aller au contenu",
    "Overview": "Fonctions",
    "Support": "Assistance",
    "Privacy": "Confidentialité",
    "Terms": "Conditions",
    "Licenses": "Licences",
    "All rights reserved.": "Tous droits réservés.",
    "Photography field planning": "Planification photo sur le terrain",
    "Plan the light.": "Planifiez la lumière.",
    "Find the frame.": "Trouvez le cadre.",
    "Bring locations, weather, sun and moon paths, terrain, and camera planning into one focused iPhone and iPad app.": "Réunissez lieux, météo, trajectoires du soleil et de la lune, relief et préparation de prise de vue dans une seule app iPhone et iPad.",
    "Available on the App Store": "Disponible sur l’App Store",
    "Get support": "Obtenir de l’aide",
    "193 curated locations across 39 countries and regions.": "193 lieux sélectionnés dans 39 pays et régions.",
    "Scout plan": "Plan de repérage",
    "Light": "Lumière",
    "Golden hour": "Heure dorée",
    "Weather": "Météo",
    "Clear · 20°C": "Clair · 20°C",
    "Lens": "Objectif",
    "One plan, the full picture": "Un plan, une vision complète",
    "Know before you go.": "Anticipez avant de partir.",
    "Spend less time switching apps and more time preparing the photograph.": "Passez moins de temps à jongler entre apps et plus de temps à préparer votre photo.",
    "Scout real places": "Explorez de vrais lieux",
    "Browse curated landscape, night-sky, and city locations, with practical access and safety notes.": "Parcourez des spots de paysage, de ciel nocturne et de ville avec des notes pratiques d’accès et de sécurité.",
    "Read the sky": "Lisez le ciel",
    "See weather, golden and blue hour, moon position, and local time in one planning timeline.": "Consultez météo, heure dorée et bleue, position de la lune et heure locale sur une seule frise.",
    "Understand the horizon": "Comprenez l’horizon",
    "Use regional and global terrain estimates to anticipate when surrounding land may block the light.": "Utilisez les estimations de relief pour anticiper quand le terrain environnant masque la lumière.",
    "Frame on location": "Cadrez sur place",
    "Prepare camera direction and focal length, then use the AR planning view as an on-site estimate.": "Préparez direction et focale, puis utilisez la vue AR comme repère estimatif sur le terrain.",
    "Private by design": "Confidentiel par conception",
    "Your plans stay yours.": "Vos plans vous appartiennent.",
    "Celvion Scout has no advertising trackers. Saved places and plans stay on your devices, with optional private iCloud sync.": "Celvion Scout ne contient aucun traceur publicitaire. Vos lieux et plans restent sur vos appareils, avec synchronisation iCloud privée optionnelle.",
    "Read the privacy policy": "Lire la politique de confidentialité",
    "Licenses & data": "Licences & données",
    "Terms of use": "Conditions d’utilisation",
    "__notice__": "La navigation est affichée en français. Le texte complet des pages d’assistance et mentions légales est présenté en anglais comme référence."
  },
  "it": {
    "Skip to content": "Vai al contenuto",
    "Overview": "Funzioni",
    "Support": "Supporto",
    "Privacy": "Privacy",
    "Terms": "Termini",
    "Licenses": "Licenze",
    "All rights reserved.": "Tutti i diritti riservati.",
    "Photography field planning": "Pianificazione fotografica sul campo",
    "Plan the light.": "Pianifica la luce.",
    "Find the frame.": "Trova l’inquadratura.",
    "Bring locations, weather, sun and moon paths, terrain, and camera planning into one focused iPhone and iPad app.": "Riunisci luoghi, meteo, traiettorie di sole e luna, terreno e pianificazione fotocamera in un’unica app per iPhone e iPad.",
    "Available on the App Store": "Disponibile su App Store",
    "Get support": "Ottieni supporto",
    "193 curated locations across 39 countries and regions.": "193 località selezionate in 39 paesi e regioni.",
    "Scout plan": "Piano di scatto",
    "Light": "Luce",
    "Golden hour": "Ora d’oro",
    "Weather": "Meteo",
    "Clear · 20°C": "Sereno · 20°C",
    "Lens": "Obiettivo",
    "One plan, the full picture": "Un solo piano, il quadro completo",
    "Know before you go.": "Sapere prima di partire.",
    "Spend less time switching apps and more time preparing the photograph.": "Passa meno tempo a cambiare app e più tempo a preparare la fotografia.",
    "Scout real places": "Esplora luoghi reali",
    "Browse curated landscape, night-sky, and city locations, with practical access and safety notes.": "Sfoglia luoghi curati per paesaggi, cielo notturno e città con note pratiche di accesso e sicurezza.",
    "Read the sky": "Leggi il cielo",
    "See weather, golden and blue hour, moon position, and local time in one planning timeline.": "Visualizza meteo, ora d’oro e blu, posizione della luna e ora locale in un’unica timeline.",
    "Understand the horizon": "Comprendi l’orizzonte",
    "Use regional and global terrain estimates to anticipate when surrounding land may block the light.": "Usa le stime del terreno per prevedere quando il rilievo circostante può bloccare la luce.",
    "Frame on location": "Inquadra sul posto",
    "Prepare camera direction and focal length, then use the AR planning view as an on-site estimate.": "Prepara direzione e focale, poi usa la vista AR come stima di inquadratura sul campo.",
    "Private by design": "Privacy integrata",
    "Your plans stay yours.": "I tuoi piani restano tuoi.",
    "Celvion Scout has no advertising trackers. Saved places and plans stay on your devices, with optional private iCloud sync.": "Celvion Scout non contiene tracker pubblicitari. Luoghi e piani restano sui tuoi dispositivi, con sincronizzazione iCloud privata opzionale.",
    "Read the privacy policy": "Leggi l’informativa sulla privacy",
    "Licenses & data": "Licenze e dati",
    "Terms of use": "Termini di utilizzo",
    "__notice__": "La navigazione è in italiano. Il testo completo delle pagine di supporto e note legali è mostrato in inglese come riferimento."
  },
  "es": {
    "Skip to content": "Ir al contenido",
    "Overview": "Funciones",
    "Support": "Soporte",
    "Privacy": "Privacidad",
    "Terms": "Términos",
    "Licenses": "Licencias",
    "All rights reserved.": "Todos los derechos reservados.",
    "Photography field planning": "Planificación fotográfica en campo",
    "Plan the light.": "Planifica la luz.",
    "Find the frame.": "Encuentra el encuadre.",
    "Bring locations, weather, sun and moon paths, terrain, and camera planning into one focused iPhone and iPad app.": "Reúne localizaciones, tiempo, trayectorias de sol y luna, relieve y planificación de cámara en una sola app para iPhone y iPad.",
    "Available on the App Store": "Disponible en el App Store",
    "Get support": "Obtener soporte",
    "193 curated locations across 39 countries and regions.": "193 localizaciones seleccionadas en 39 países y regiones.",
    "Scout plan": "Plan de campo",
    "Light": "Luz",
    "Golden hour": "Hora dorada",
    "Weather": "Tiempo",
    "Clear · 20°C": "Despejado · 20°C",
    "Lens": "Objetivo",
    "One plan, the full picture": "Un plan, toda la escena",
    "Know before you go.": "Anticípate antes de salir.",
    "Spend less time switching apps and more time preparing the photograph.": "Dedica menos tiempo a cambiar de app y más a preparar tu fotografía.",
    "Scout real places": "Explora lugares reales",
    "Browse curated landscape, night-sky, and city locations, with practical access and safety notes.": "Explora ubicaciones seleccionadas de paisaje, cielo nocturno y ciudad con notas prácticas de acceso y seguridad.",
    "Read the sky": "Lee el cielo",
    "See weather, golden and blue hour, moon position, and local time in one planning timeline.": "Consulta clima, hora dorada y azul, posición lunar y hora local en una sola línea temporal.",
    "Understand the horizon": "Entiende el horizonte",
    "Use regional and global terrain estimates to anticipate when surrounding land may block the light.": "Usa estimaciones de relieve para anticipar cuándo el terreno puede bloquear la luz.",
    "Frame on location": "Encuadra en el lugar",
    "Prepare camera direction and focal length, then use the AR planning view as an on-site estimate.": "Prepara dirección y distancia focal, y usa la vista AR como referencia estimada en el sitio.",
    "Private by design": "Privacidad por diseño",
    "Your plans stay yours.": "Tus planes son solo tuyos.",
    "Celvion Scout has no advertising trackers. Saved places and plans stay on your devices, with optional private iCloud sync.": "Celvion Scout no incluye rastreadores publicitarios. Tus lugares y planes permanecen en tus dispositivos, con sincronización privada opcional en iCloud.",
    "Read the privacy policy": "Leer la política de privacidad",
    "Licenses & data": "Licencias y datos",
    "Terms of use": "Términos de uso",
    "__notice__": "La navegación está en español. El texto completo de soporte y documentos legales se muestra en inglés como referencia."
  },
  "de": {
    "Skip to content": "Zum Inhalt springen",
    "Overview": "Funktionen",
    "Support": "Support",
    "Privacy": "Datenschutz",
    "Terms": "Bedingungen",
    "Licenses": "Lizenzen",
    "All rights reserved.": "Alle Rechte vorbehalten.",
    "Photography field planning": "Fotografie-Standortplanung",
    "Plan the light.": "Plane das Licht.",
    "Find the frame.": "Finde den Bildausschnitt.",
    "Bring locations, weather, sun and moon paths, terrain, and camera planning into one focused iPhone and iPad app.": "Vereine Orte, Wetter, Sonnen- und Mondbahnen, Gelände und Kameraplanung in einer fokussierten iPhone- und iPad-App.",
    "Available on the App Store": "Im App Store verfügbar",
    "Get support": "Support erhalten",
    "193 curated locations across 39 countries and regions.": "193 kuratierte Orte in 39 Ländern und Regionen.",
    "Scout plan": "Aufnahmeplan",
    "Light": "Licht",
    "Golden hour": "Goldene Stunde",
    "Weather": "Wetter",
    "Clear · 20°C": "Klar · 20°C",
    "Lens": "Objektiv",
    "One plan, the full picture": "Ein Plan, das ganze Bild",
    "Know before you go.": "Vorher genau wissen.",
    "Spend less time switching apps and more time preparing the photograph.": "Weniger App-Wechsel, mehr Zeit für die eigentliche Foto-Vorbereitung.",
    "Scout real places": "Echte Orte entdecken",
    "Browse curated landscape, night-sky, and city locations, with practical access and safety notes.": "Entdecke kuratierte Landschafts-, Nachthimmel- und Stadt-Spots mit praktischen Zugangs- und Sicherheitshinweisen.",
    "Read the sky": "Den Himmel lesen",
    "See weather, golden and blue hour, moon position, and local time in one planning timeline.": "Sieh Wetter, goldene und blaue Stunde, Mondstand und Ortszeit in einer gemeinsamen Zeitachse.",
    "Understand the horizon": "Den Horizont verstehen",
    "Use regional and global terrain estimates to anticipate when surrounding land may block the light.": "Nutze regionale und globale Geländeschätzungen, um abzusehen, wann Berge oder Gelände das Licht verdecken.",
    "Frame on location": "Vor Ort komponieren",
    "Prepare camera direction and focal length, then use the AR planning view as an on-site estimate.": "Plane Kamerarichtung und Brennweite vorab und nutze die AR-Ansicht als Orientierung vor Ort.",
    "Private by design": "Datenschutz ab Werk",
    "Your plans stay yours.": "Deine Pläne bleiben deine.",
    "Celvion Scout has no advertising trackers. Saved places and plans stay on your devices, with optional private iCloud sync.": "Celvion Scout enthält keine Werbe-Tracker. Gespeicherte Orte und Pläne bleiben auf deinen Geräten, optional mit privater iCloud-Synchronisierung.",
    "Read the privacy policy": "Datenschutzerklärung lesen",
    "Licenses & data": "Lizenzen & Daten",
    "Terms of use": "Nutzungsbedingungen",
    "__notice__": "Die Navigation wird auf Deutsch angezeigt. Der vollständige Text der Support- und Rechtsseiten erscheint als englische Referenzfassung."
  },
  "ru": {
    "Skip to content": "Перейти к содержимому",
    "Overview": "Функции",
    "Support": "Поддержка",
    "Privacy": "Приватность",
    "Terms": "Условия",
    "Licenses": "Лицензии",
    "All rights reserved.": "Все права защищены.",
    "Photography field planning": "Полевое планирование фотосъёмки",
    "Plan the light.": "Планируйте свет.",
    "Find the frame.": "Находите кадр.",
    "Bring locations, weather, sun and moon paths, terrain, and camera planning into one focused iPhone and iPad app.": "Локации, погода, траектории солнца и луны, рельеф и планирование камеры в одном продуманном приложении для iPhone и iPad.",
    "Available on the App Store": "Доступно в App Store",
    "Get support": "Получить поддержку",
    "193 curated locations across 39 countries and regions.": "193 отобранные локации в 39 странах и регионах.",
    "Scout plan": "План съёмки",
    "Light": "Свет",
    "Golden hour": "Золотой час",
    "Weather": "Погода",
    "Clear · 20°C": "Ясно · 20°C",
    "Lens": "Объектив",
    "One plan, the full picture": "Один план — вся картина",
    "Know before you go.": "Знайте всё до выезда.",
    "Spend less time switching apps and more time preparing the photograph.": "Тратьте меньше времени на переключение приложений и больше — на подготовку кадра.",
    "Scout real places": "Изучайте реальные места",
    "Browse curated landscape, night-sky, and city locations, with practical access and safety notes.": "Просматривайте отобранные пейзажные, ночные и городские точки с практическими заметками о доступе и безопасности.",
    "Read the sky": "Читайте небо",
    "See weather, golden and blue hour, moon position, and local time in one planning timeline.": "Погода, золотой и синий час, положение луны и местное время на одной шкале.",
    "Understand the horizon": "Учитывайте горизонт",
    "Use regional and global terrain estimates to anticipate when surrounding land may block the light.": "Используйте оценки рельефа, чтобы заранее понять, когда возвышенности перекроют свет.",
    "Frame on location": "Выстраивайте кадр на месте",
    "Prepare camera direction and focal length, then use the AR planning view as an on-site estimate.": "Задайте направление и фокусное расстояние, а затем используйте AR-просмотр как ориентир на локации.",
    "Private by design": "Приватность по замыслу",
    "Your plans stay yours.": "Ваши планы остаются вашими.",
    "Celvion Scout has no advertising trackers. Saved places and plans stay on your devices, with optional private iCloud sync.": "В Celvion Scout нет рекламных трекеров. Сохранённые места и планы хранятся на ваших устройствах с опциональной приватной синхронизацией iCloud.",
    "Read the privacy policy": "Читать политику конфиденциальности",
    "Licenses & data": "Лицензии и данные",
    "Terms of use": "Условия использования",
    "__notice__": "Навигация отображается на русском языке. Полный текст разделов поддержки и юридических документов представлен на английском языке."
  },
  "ja": {
    "Skip to content": "本文へスキップ",
    "Overview": "機能",
    "Support": "サポート",
    "Privacy": "プライバシー",
    "Terms": "利用規約",
    "Licenses": "ライセンス",
    "All rights reserved.": "All rights reserved.",
    "Photography field planning": "撮影ロケーション＆ロケハン計画",
    "Plan the light.": "光を読み、",
    "Find the frame.": "構図を見つける。",
    "Bring locations, weather, sun and moon paths, terrain, and camera planning into one focused iPhone and iPad app.": "撮影地・天気・太陽と月の軌道・地形・カメラ計画を、ひとつの集中できる iPhone / iPad アプリにまとめました。",
    "Available on the App Store": "App Store で配信中",
    "Get support": "サポートを見る",
    "193 curated locations across 39 countries and regions.": "39の国と地域にまたがる193の厳選ロケーションを収録。",
    "Scout plan": "撮影プラン",
    "Light": "光",
    "Golden hour": "ゴールデンアワー",
    "Weather": "天気",
    "Clear · 20°C": "快晴 · 20°C",
    "Lens": "レンズ",
    "One plan, the full picture": "ひとつの計画で全体像を把握",
    "Know before you go.": "出発前に、現場を知る。",
    "Spend less time switching apps and more time preparing the photograph.": "複数アプリを行き来する時間を減らし、撮影そのものの準備に集中できます。",
    "Scout real places": "実在のロケーションを探索",
    "Browse curated landscape, night-sky, and city locations, with practical access and safety notes.": "風景・星空・都市の厳選スポットを、アクセスや安全に関する実用メモ付きで閲覧できます。",
    "Read the sky": "空を読み解く",
    "See weather, golden and blue hour, moon position, and local time in one planning timeline.": "天気、ゴールデン＆ブルーアワー、月の位置、現地時刻を1本のタイムラインで確認できます。",
    "Understand the horizon": "地平線と地形を把握",
    "Use regional and global terrain estimates to anticipate when surrounding land may block the light.": "地域およびグローバル地形推定により、周囲の山や地形が光を遮るタイミングを予測します。",
    "Frame on location": "現地で素早くフレーミング",
    "Prepare camera direction and focal length, then use the AR planning view as an on-site estimate.": "撮影方向と焦点距離を事前設定し、現地では AR プランニングビューを構図の目安として活用できます。",
    "Private by design": "設計段階からのプライバシー",
    "Your plans stay yours.": "あなたの計画は、あなただけのもの。",
    "Celvion Scout has no advertising trackers. Saved places and plans stay on your devices, with optional private iCloud sync.": "広告トラッカーは一切ありません。保存した場所と計画は端末内に保たれ、任意でプライベート iCloud 同期を利用できます。",
    "Read the privacy policy": "プライバシーポリシーを読む",
    "Licenses & data": "ライセンスとデータ",
    "Terms of use": "利用規約",
    "__notice__": "ナビゲーションは日本語で表示しています。サポートおよび法的文書の本文は参照用の英語版を表示しています。"
  },
  "ko": {
    "Skip to content": "본문으로 건너뛰기",
    "Overview": "기능",
    "Support": "지원",
    "Privacy": "개인정보",
    "Terms": "이용약관",
    "Licenses": "라이선스",
    "All rights reserved.": "All rights reserved.",
    "Photography field planning": "출사지 탐색 및 촬영 계획",
    "Plan the light.": "빛을 먼저 읽고,",
    "Find the frame.": "장면을 찾으세요.",
    "Bring locations, weather, sun and moon paths, terrain, and camera planning into one focused iPhone and iPad app.": "장소, 날씨, 해와 달의 궤적, 지형, 카메라 구도 계획을 하나의 집중된 iPhone 및 iPad 앱으로 모았습니다.",
    "Available on the App Store": "App Store에서 이용 가능",
    "Get support": "지원 받기",
    "193 curated locations across 39 countries and regions.": "39개 국가 및 지역의 엄선된 촬영지 193곳 수록.",
    "Scout plan": "촬영 계획",
    "Light": "빛",
    "Golden hour": "골든 아워",
    "Weather": "날씨",
    "Clear · 20°C": "맑음 · 20°C",
    "Lens": "렌즈",
    "One plan, the full picture": "하나의 계획으로 현장 전체를 파악",
    "Know before you go.": "출발 전에 미리 파악하세요.",
    "Spend less time switching apps and more time preparing the photograph.": "여러 앱을 오가는 시간을 줄이고 실제 사진 준비에 더 집중할 수 있습니다.",
    "Scout real places": "실제 촬영지 탐색",
    "Browse curated landscape, night-sky, and city locations, with practical access and safety notes.": "풍경·밤하늘·도시 추천 포인트와 실용적인 접근 및 안전 안내를 확인하세요.",
    "Read the sky": "하늘을 읽다",
    "See weather, golden and blue hour, moon position, and local time in one planning timeline.": "날씨, 골든/블루 아워, 달 위치, 현지 시각을 하나의 타임라인에서 한눈에 살펴봅니다.",
    "Understand the horizon": "지평선과 지형 파악",
    "Use regional and global terrain estimates to anticipate when surrounding land may block the light.": "지역 및 글로벌 지형 추정을 통해 주변 지형이 빛을 가리는 시점을 미리 가늠합니다.",
    "Frame on location": "현장에서 빠르게 구도 잡기",
    "Prepare camera direction and focal length, then use the AR planning view as an on-site estimate.": "카메라 방향과 초점 거리를 미리 설정하고 현장에서 AR 플래닝 뷰를 구도 참고로 활용하세요.",
    "Private by design": "설계부터 프라이버시 우선",
    "Your plans stay yours.": "당신의 계획은 오직 당신의 것입니다.",
    "Celvion Scout has no advertising trackers. Saved places and plans stay on your devices, with optional private iCloud sync.": "광고 추적기가 없습니다. 저장된 장소와 계획은 기기에 보관되며 선택적으로 비공개 iCloud 동기화를 사용할 수 있습니다.",
    "Read the privacy policy": "개인정보 처리방침 읽기",
    "Licenses & data": "라이선스 및 데이터",
    "Terms of use": "이용약관",
    "__notice__": "내비게이션은 한국어로 표시됩니다. 지원 및 법률 문서의 전문은 영문 기준본으로 제공됩니다."
  }
};

  const originals = new WeakMap();
  let activeLang = "en";
  let observer = null;
  let rafScheduled = false;

  function norm(raw) {
    if (!raw) return null;
    const s = String(raw).trim().toLowerCase();
    if (SUPPORTED.includes(s)) return s;
    for (const c of SUPPORTED) if (s.startsWith(c)) return c;
    return null;
  }

  function resolveInitial() {
    try {
      const q = norm(new URLSearchParams(window.location.search).get("lang"));
      if (q) return q;
      const saved = norm(localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (_) {}
    return norm(navigator.language || "en") || "en";
  }

  function injectStyles() {
    if (document.getElementById("scout-9lang-style")) return;
    const style = document.createElement("style");
    style.id = "scout-9lang-style";
    style.textContent = `
      .scout-has-9lang .language-toggle { display: none !important; }
      .scout-lang-select {
        appearance: none; -webkit-appearance: none;
        min-height: 36px; margin-left: 6px; padding: 6px 28px 6px 11px;
        color: #f3efe6; border: 1px solid rgba(255,255,255,0.22); border-radius: 10px;
        background: rgba(20, 24, 28, 0.85) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='%23e5be78' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat right 9px center;
        font: inherit; font-size: 0.85rem; font-weight: 600; cursor: pointer;
        transition: border-color 160ms ease, background-color 160ms ease;
      }
      .scout-lang-select:hover, .scout-lang-select:focus-visible { border-color: #e5be78; outline: none; }
      .scout-lang-select option { background: #14181c; color: #f3efe6; }
      .scout-lang-notice {
        margin: 18px 0 0; max-width: 680px; padding: 12px 16px;
        border: 1px solid rgba(229, 190, 120, 0.34); border-radius: 13px;
        background: rgba(229, 190, 120, 0.09); color: inherit; font-size: 0.9rem; line-height: 1.55;
      }
    `;
    document.head.appendChild(style);
  }

  function ensureSelect() {
    const navLinks = document.querySelector(".nav-links");
    if (!navLinks) return null;
    let sel = navLinks.querySelector("select.scout-lang-select");
    if (!sel) {
      sel = document.createElement("select");
      sel.className = "scout-lang-select";
      sel.setAttribute("aria-label", "Language");
      for (const [code, label] of OPTIONS) {
        const opt = document.createElement("option");
        opt.value = code;
        opt.textContent = label;
        sel.appendChild(opt);
      }
      sel.addEventListener("change", () => applyLang(sel.value, true));
      navLinks.appendChild(sel);
    }
    if (sel.value !== activeLang) sel.value = activeLang;
    document.documentElement.classList.add("scout-has-9lang");
    return sel;
  }

  function translateTextNodes(rootEl, map) {
    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.closest("select, script, style, [data-lang='zh']")) continue;
      if (!originals.has(node)) {
        originals.set(node, node.nodeValue);
      }
      const orig = originals.get(node);
      if (!orig) continue;
      const trimmed = orig.trim();
      if (!trimmed) continue;
      if (map && Object.prototype.hasOwnProperty.call(map, trimmed)) {
        const leading = orig.match(/^\s*/)[0];
        const trailing = orig.match(/\s*$/)[0];
        const nextVal = leading + map[trimmed] + trailing;
        if (node.nodeValue !== nextVal) node.nodeValue = nextVal;
      } else if (!map && node.nodeValue !== orig) {
        node.nodeValue = orig;
      }
    }
  }

  function applyLang(lang, updateUrl) {
    activeLang = norm(lang) || "en";
    const blockMode = activeLang === "zh" ? "zh" : "en";

    if (observer) observer.disconnect();

    injectStyles();
    document.documentElement.dataset.language = blockMode;
    document.documentElement.dataset.uiLanguage = activeLang;
    document.documentElement.lang = activeLang === "zh" ? "zh-Hans" : activeLang;
    try { localStorage.setItem(STORAGE_KEY, activeLang); } catch (_) {}

    ensureSelect();

    const map = (activeLang !== "zh" && activeLang !== "en") ? DICT[activeLang] : null;
    translateTextNodes(document.body, map);

    const infoHero = document.querySelector(".info-hero .wrap");
    if (infoHero) {
      let notice = document.getElementById("scout-lang-notice");
      if (!notice) {
        notice = document.createElement("p");
        notice.id = "scout-lang-notice";
        notice.className = "scout-lang-notice";
        infoHero.appendChild(notice);
      }
      if (map && map.__notice__) {
        notice.textContent = map.__notice__;
        notice.style.display = "block";
      } else {
        notice.style.display = "none";
      }
    }

    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", activeLang);
      window.history.replaceState({}, "", url.toString());
    }

    startObserver();
  }

  function startObserver() {
    if (!observer) {
      observer = new MutationObserver(() => {
        if (rafScheduled) return;
        rafScheduled = true;
        requestAnimationFrame(() => {
          rafScheduled = false;
          applyLang(activeLang, false);
        });
      });
    }
    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  function boot() {
    activeLang = resolveInitial();
    // Apply after Next.js hydration tick to avoid hydration mismatch
    setTimeout(() => applyLang(activeLang, false), 60);
    setTimeout(() => applyLang(activeLang, false), 350);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
