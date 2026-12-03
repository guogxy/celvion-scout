(() => {
  const SUPPORTED = ["zh", "en", "zh-hant", "fr", "it", "es", "de", "ja", "ko", "pt", "ru"];
  const OPTIONS = [
    ["zh", "简体中文"], ["zh-hant", "繁體中文"], ["en", "English"],
    ["ja", "日本語"], ["ko", "한국어"], ["de", "Deutsch"],
    ["fr", "Français"], ["es", "Español"], ["it", "Italiano"],
    ["pt", "Português"], ["ru", "Русский"]
  ];
  const STORAGE_KEY = "celvion-scout-language";
  const DICT = {
    "zh-hant": {
      "Skip to content": "跳至正文",
      "Overview": "功能",
      "Plans": "方案",
      "Support": "支援",
      "Privacy": "隱私",
      "Terms": "條款",
      "Licenses": "授權",
      "Field planning instrument.": "保留所有權利。",
      "Photography field planning · v1.5": "風光與星空勘景規劃 · v1.5",
      "Plan the light.": "先看懂光線，",
      "Find the frame.": "再找到畫面。",
      "Bring curated locations, Apple Weather, inverse sun & moon corridors, 3D night-AR ridge wireframes, drone ascent scouting, and NOAA aurora alerts into one focused app for iPhone, iPad, and Apple Watch.": "在專注的 iPhone、iPad 與 Apple Watch App 中，統一掌握精選機位、Apple 天氣、反向懸日懸月走廊、黑夜 3D AR 山脊線框、無人機升空評估與 NOAA 即時極光預警。",
      "Download on the App Store": "前往 App Store 下載",
      "Get support": "取得支援",
      "193 curated spots across 39 countries & regions (10 languages, iPhone/iPad/Watch)": "覆蓋 39 個國家與地區的 193 個精選機位 · 10 種語言 · 支援 iPhone、iPad 與 Apple Watch",
      "Inverse Corridor (4.2 km)": "反向懸月走廊 · 4.2 km",
      "Alignment": "對齊視窗",
      "94, Full Moon": "94 分 · 滿月懸塔",
      "Optics & Dew": "氣象與防霧",
      "Clear, Kp 4.3": "晴朗，Kp 4.3",
      "Lens / Drone": "焦段 / 空拍",
      "One field system, end to end": "一套現場系統，貫穿全流程",
      "Know before you go.": "出發前，先做到心中有數。",
      "From finding the exact vantage point 15 km away to pacing your holy-grail timelapse in sub-zero darkness.": "從 15 公里外反推精準拍攝機位，到黑夜低溫現場把控聖杯縮時與鏡頭防起霧。",
      "Inverse Sun, Moon & Milky Way Corridor": "反向懸日 / 懸月 / 銀河機位走廊",
      "Pick a tower or mountain peak and your target date. Celvion Scout runs a 15 km DEM line-of-sight sweep to draw unobstructed vantage corridors with exact focal lengths and solar/lunar disk ratios.": "點選地標或雪山主峰與日期，引擎結合 DEM 視線遮擋於方圓 15 公里內自動繪製無遮擋黃金機位走廊，並標註等效焦段與日月視直徑比例。",
      "3D Night & Fog AR Ridge Wireframe": "黑夜與大霧 3D AR 山脊線框透視",
      "Preview glowing 3D DEM ridgelines, labeled peak bearings, celestial arcs, and 42° rainbow cones directly on live camera video, even when pitch darkness or thick fog hides the horizon.": "在伸手不見五指的午夜或濃霧天，透過高程資料在 AR 取景框疊繪發光 3D 山脊天際線、主峰方位與 42° 彩虹拱門，盲構圖也能精準卡位。",
      "3D Drone Ascent & Cloud-Sea Scouting": "無人機 120 to 500 m 三維升空評估",
      "Slide camera altitude from ground level up to 500 m AGL to check DEM ridge clearance, cloud-sea breakout potential, aloft wind shear, and cold-weather battery reduction estimates.": "滑動離地升空高度，即時重算升空後的山體遮擋解除、穿出雲海雲頂機率、高空風切變風險與低溫電池續航折損估算。",
      "Bortle Dark-Sky Map & Moonlit Softbox": "Bortle 暗空熱力圖與殘月天然補光",
      "Visualize VIIRS dark-sky radiance corridors alongside Milky Way core arcs and pinpoint crescent-moon windows that softly illuminate snowy foregrounds without washing out the stars.": "檢視 VIIRS 光污染暗空熱力分佈與銀河核心軌跡，精準鎖定柔和照亮雪山前景且不沖淡星空的殘月補光時段。",
      "Holy Grail Timelapse, Dew Guard & Watch": "聖杯縮時排期、防起霧與手錶聯動",
      "Step smoothly through twilight EV shifts with shutter/ISO schedules, lens dew-point warnings, Live Activity & Dynamic Island countdowns, Action Button shortcuts, and Apple Watch complications.": "自動產生黃昏/黎明聖杯縮時快門與 ISO 漸進排期，結合露點防起霧預警、動態島倒數、動作按鈕捷徑與 Apple Watch 複雜功能。",
      "Live NOAA Aurora Alerts & GPX/KML Trails": "NOAA 即時極光預警與徒步軌跡尋機位",
      "Track live NOAA SWPC Kp and Bz geomagnetic telemetry for aurora windows, and import GPX, KML, CSV, or GeoJSON hikes to spot sunlit alpenglow vantage points along your route.": "串接 NOAA SWPC 即時地磁 Kp / Bz 觸發極光視窗提醒；匯入 GPX / KML / CSV / GeoJSON 軌跡，自動掃描沿途日照金山機位。",
      "193 Curated Spots & Local Field Records": "193 個精選機位與本地拍攝紀錄",
      "Explore editorial spots across 39 countries and regions, compare two destinations side by side, and log actual light, parking, and EXIF-stripped reference photos privately on device.": "探索 39 個國家與地區的精選機位，雙機位同屏對比天氣與光線，並在裝置本地私密記錄實拍光線與去除 EXIF 的參考圖。",
      "Shot Parameter Posters & Studio Roadbooks": "參數戰報海報與 Studio 客戶路書",
      "Pair your finished photo with focal length, azimuth, DEM horizon, and optics telemetry in a clean parameter poster, or export multi-stop batch briefs and client roadbooks for crews.": "一鍵將成片與焦段、方位角、DEM 視線剖面合成黑金參數海報；團隊領隊還可批次巡檢氣象並匯出脫敏客戶路書。",
      "Transparent plans": "清晰透明的訂閱方案",
      "Start free. Scale when you shoot deeper.": "免費起步，按需進階。",
      "Every tier receives the same 10-day raw Apple Weather forecasts, private iCloud sync, and unlimited folders.": "Free、Pro 與 Studio 享有完全一致的 10 天原始 Apple 天氣預報、私有 iCloud 同步與無限資料夾。",
      "Free": "免費版",
      "Daily Scouting": "日常踩點",
      "$0, No account required": "免費使用 · 無需註冊",
      "Most popular · Save 50% yearly": "最受歡迎 · 年付省 50%",
      "$29.99/yr (7-day trial, Family Sharing) or $4.99/mo": "年付 $29.99（7 天免費試用 · 家人共享）· 月付 $4.99",
      "Crews & Tours · Save 33% yearly": "團隊與旅拍領隊 · 年付省 33%",
      "$79.99/yr (7-day trial, Family Sharing) or $9.99/mo": "年付 $79.99（7 天免費試用 · 家人共享）· 月付 $9.99",
      "Private by design": "從設計上保護隱私",
      "Your plans stay yours.": "你的計畫，只屬於你。",
      "Celvion Scout has no advertising trackers or developer accounts. Saved places, imported trails, and shooting records stay on your devices, with optional private iCloud sync.": "Celvion Scout 不含廣告追蹤器，也無需開發者帳號。儲存地點、匯入軌跡與拍攝紀錄留在你的裝置上，並支援私有 iCloud 同步。",
      "Read the privacy policy": "閱讀隱私權政策",
      "Licenses & data": "授權與資料",
      "Terms of use": "使用條款",
      "__notice__": "介面與導覽已切換為繁體中文；支援與法律條文完整內文請參閱英文或簡體中文參考版本。"
    },
    "ja": {
      "Skip to content": "本文へスキップ",
      "Overview": "機能",
      "Plans": "プラン",
      "Support": "サポート",
      "Privacy": "プライバシー",
      "Terms": "利用規約",
      "Licenses": "ライセンス",
      "Field planning instrument.": "Field planning instrument.",
      "Photography field planning · v1.5": "風景・星景撮影ロケハン計画 · v1.5",
      "Plan the light.": "光を読み、",
      "Find the frame.": "構図を掴む。",
      "Bring curated locations, Apple Weather, inverse sun & moon corridors, 3D night-AR ridge wireframes, drone ascent scouting, and NOAA aurora alerts into one focused app for iPhone, iPad, and Apple Watch.": "厳選スポット、Apple天気、逆算の太陽・月・天の川コリドー、暗闇対応3D AR稜線ワイヤーフレーム、ドローン上昇評価、NOAAオーロラ警報をiPhone・iPad・Apple Watchひとつに。",
      "Download on the App Store": "App Storeでダウンロード",
      "Get support": "サポートを見る",
      "193 curated spots across 39 countries & regions (10 languages, iPhone/iPad/Watch)": "39の国と地域から193スポット収録 · 10言語対応 · iPhone・iPad・Apple Watch",
      "One field system, end to end": "撮影計画から現場まで一気通貫",
      "Know before you go.": "出発前に、すべてを見通す。",
      "Inverse Sun, Moon & Milky Way Corridor": "逆算・太陽／月／天の川撮影コリドー",
      "3D Night & Fog AR Ridge Wireframe": "暗闇・濃霧対応 3D AR稜線ワイヤーフレーム",
      "3D Drone Ascent & Cloud-Sea Scouting": "ドローン120–500m 3D上昇＆雲海評価",
      "Bortle Dark-Sky Map & Moonlit Softbox": "Bortle暗空マップ＆三日月ソフトボックス",
      "Holy Grail Timelapse, Dew Guard & Watch": "ホーリーグレイル・結露警告・Watch連携",
      "Live NOAA Aurora Alerts & GPX/KML Trails": "NOAAリアルタイムオーロラ＆GPX/KML解析",
      "193 Curated Spots & Local Field Records": "193厳選スポット＆ローカル撮影記録",
      "Shot Parameter Posters & Studio Roadbooks": "撮影データポスター＆Studioロードブック",
      "Transparent plans": "シンプルな料金プラン",
      "Start free. Scale when you shoot deeper.": "無料で始めて、本格撮影へ。",
      "Private by design": "プライバシー重視の設計",
      "Your plans stay yours.": "あなたの計画は、あなただけのもの。",
      "Read the privacy policy": "プライバシーポリシーを読む",
      "Licenses & data": "ライセンスとデータ",
      "Terms of use": "利用規約",
      "__notice__": "ナビゲーションは日本語で表示されています。サポートおよび法務ページの全文は英語を基準としています。"
    },
    "ko": {
      "Skip to content": "본문으로 건너뛰기",
      "Overview": "기능",
      "Plans": "요금제",
      "Support": "지원",
      "Privacy": "개인정보",
      "Terms": "이용약관",
      "Licenses": "라이선스",
      "Field planning instrument.": "Field planning instrument.",
      "Photography field planning · v1.5": "풍경·밤하늘 출사 플래닝 · v1.5",
      "Plan the light.": "빛을 먼저 읽고,",
      "Find the frame.": "장면을 찾으세요.",
      "Bring curated locations, Apple Weather, inverse sun & moon corridors, 3D night-AR ridge wireframes, drone ascent scouting, and NOAA aurora alerts into one focused app for iPhone, iPad, and Apple Watch.": "엄선된 출사지, Apple 날씨, 15km 역추적 일출·월출·은하수 코리더, 야간 3D AR 능선 와이어프레임, 드론 고도 상승 분석, NOAA 오로라 알림을 iPhone·iPad·Apple Watch에서 한 번에.",
      "Download on the App Store": "App Store에서 다운로드",
      "Get support": "지원 받기",
      "One field system, end to end": "출발 전부터 현장까지 하나의 시스템",
      "Know before you go.": "출발 전에 미리 파악하세요.",
      "Inverse Sun, Moon & Milky Way Corridor": "역추적 태양·달·은하수 촬영 코리더",
      "3D Night & Fog AR Ridge Wireframe": "야간·짙은 안개 3D AR 능선 와이어프레임",
      "3D Drone Ascent & Cloud-Sea Scouting": "드론 120–500m 3D 상승·운해 분석",
      "Bortle Dark-Sky Map & Moonlit Softbox": "Bortle 암흑 하늘 지도·초승달 전경광",
      "Holy Grail Timelapse, Dew Guard & Watch": "홀리 그레일 타임랩스·결로 경고·Watch",
      "Live NOAA Aurora Alerts & GPX/KML Trails": "NOAA 실시간 오로라 알림·GPX/KML 트레일",
      "193 Curated Spots & Local Field Records": "193개 엄선 출사지·로컬 촬영 기록",
      "Shot Parameter Posters & Studio Roadbooks": "촬영 파라미터 포스터·Studio 로드북",
      "Transparent plans": "투명한 구독 플랜",
      "Start free. Scale when you shoot deeper.": "무료로 시작하고, 필요할 때 확장하세요.",
      "Private by design": "설계부터 프라이버시 우선",
      "Your plans stay yours.": "당신의 계획은 오직 당신의 것입니다.",
      "Read the privacy policy": "개인정보 처리방침 읽기",
      "Licenses & data": "라이선스 및 데이터",
      "Terms of use": "이용약관",
      "__notice__": "내비게이션은 한국어로 표시됩니다. 지원 및 법률 문서의 전문은 영문 기준본으로 제공됩니다."
    },
    "de": {
      "Skip to content": "Zum Inhalt springen",
      "Overview": "Funktionen",
      "Plans": "Tarife",
      "Support": "Support",
      "Privacy": "Datenschutz",
      "Terms": "Nutzung",
      "Licenses": "Lizenzen",
      "Field planning instrument.": "Alle Rechte vorbehalten.",
      "Photography field planning · v1.5": "Foto-Planung im Gelände · v1.5",
      "Plan the light.": "Plane das Licht.",
      "Find the frame.": "Finde den Ausschnitt.",
      "Download on the App Store": "Im App Store laden",
      "Get support": "Hilfe erhalten",
      "Know before you go.": "Wissen, bevor du losziehst.",
      "Inverse Sun, Moon & Milky Way Corridor": "Inverser Sonnen-, Mond- & Milchstraßen-Korridor",
      "3D Night & Fog AR Ridge Wireframe": "3D-Nacht- & Nebel-AR-Gratlinien",
      "3D Drone Ascent & Cloud-Sea Scouting": "3D-Drohnenaufstieg & Wolkenmeer-Check",
      "Bortle Dark-Sky Map & Moonlit Softbox": "Bortle-Dunkelhimmelkarte & Mondlicht-Fenster",
      "Holy Grail Timelapse, Dew Guard & Watch": "Holy-Grail-Zeitraffer, Tauschutz & Watch",
      "Live NOAA Aurora Alerts & GPX/KML Trails": "Live NOAA-Polarlichter & GPX/KML-Routen",
      "193 Curated Spots & Local Field Records": "193 kuratierte Spots & lokale Aufnahmenotizen",
      "Shot Parameter Posters & Studio Roadbooks": "Aufnahme-Poster & Studio-Roadbooks",
      "Transparent plans": "Transparente Tarife",
      "Start free. Scale when you shoot deeper.": "Kostenlos starten. Bei Bedarf erweitern.",
      "Private by design": "Datenschutz ab Werk",
      "Your plans stay yours.": "Deine Pläne bleiben deine.",
      "Read the privacy policy": "Datenschutzerklärung lesen",
      "Licenses & data": "Lizenzen & Daten",
      "Terms of use": "Nutzungsbedingungen",
      "__notice__": "Die Navigation wird auf Deutsch angezeigt. Der vollständige Text der Support- und Rechtsseiten steht auf Englisch als Referenz bereit."
    },
    "fr": {
      "Skip to content": "Aller au contenu",
      "Overview": "Fonctions",
      "Plans": "Offres",
      "Support": "Assistance",
      "Privacy": "Confidentialité",
      "Terms": "Conditions",
      "Licenses": "Licences",
      "Field planning instrument.": "Tous droits réservés.",
      "Photography field planning · v1.5": "Planification photo terrain · v1.5",
      "Plan the light.": "Planifiez la lumière.",
      "Find the frame.": "Trouvez le cadre.",
      "Download on the App Store": "Télécharger sur l’App Store",
      "Get support": "Obtenir de l’aide",
      "Know before you go.": "Anticipez avant de partir.",
      "Inverse Sun, Moon & Milky Way Corridor": "Corridor inversé Soleil, Lune & Voie lactée",
      "3D Night & Fog AR Ridge Wireframe": "AR 3D lignes de crête nuit & brouillard",
      "3D Drone Ascent & Cloud-Sea Scouting": "Montée drone 3D & mer de nuages",
      "Bortle Dark-Sky Map & Moonlit Softbox": "Carte Bortle ciel noir & clair de lune",
      "Holy Grail Timelapse, Dew Guard & Watch": "Timelapse Holy Grail, buée & Apple Watch",
      "Live NOAA Aurora Alerts & GPX/KML Trails": "Alertes aurores NOAA & traces GPX/KML",
      "193 Curated Spots & Local Field Records": "193 lieux sélectionnés & carnets locaux",
      "Shot Parameter Posters & Studio Roadbooks": "Affiches techniques & roadbooks Studio",
      "Transparent plans": "Offres transparentes",
      "Start free. Scale when you shoot deeper.": "Commencez gratuitement, évoluez selon vos besoins.",
      "Private by design": "Confidentiel par conception",
      "Your plans stay yours.": "Vos plans vous appartiennent.",
      "Read the privacy policy": "Lire la politique de confidentialité",
      "Licenses & data": "Licences & données",
      "Terms of use": "Conditions d’utilisation",
      "__notice__": "La navigation est affichée en français. Le texte complet des pages d’assistance et mentions légales est présenté en anglais comme référence."
    },
    "es": {
      "Skip to content": "Ir al contenido",
      "Overview": "Funciones",
      "Plans": "Planes",
      "Support": "Soporte",
      "Privacy": "Privacidad",
      "Terms": "Términos",
      "Licenses": "Licencias",
      "Field planning instrument.": "Todos los derechos reservados.",
      "Photography field planning · v1.5": "Planificación fotográfica · v1.5",
      "Plan the light.": "Planifica la luz.",
      "Find the frame.": "Encuentra el encuadre.",
      "Download on the App Store": "Descargar en el App Store",
      "Get support": "Obtener soporte",
      "Know before you go.": "Anticípate antes de salir.",
      "Inverse Sun, Moon & Milky Way Corridor": "Corredor inverso Sol, Luna y Vía Láctea",
      "3D Night & Fog AR Ridge Wireframe": "AR 3D de crestas en noche y niebla",
      "3D Drone Ascent & Cloud-Sea Scouting": "Ascenso dron 3D y mar de nubes",
      "Bortle Dark-Sky Map & Moonlit Softbox": "Mapa Bortle cielo oscuro y luz lunar",
      "Holy Grail Timelapse, Dew Guard & Watch": "Timelapse Holy Grail, rocío y Watch",
      "Live NOAA Aurora Alerts & GPX/KML Trails": "Alertas de aurora NOAA y rutas GPX/KML",
      "193 Curated Spots & Local Field Records": "193 lugares seleccionados y registros locales",
      "Shot Parameter Posters & Studio Roadbooks": "Pósteres de parámetros y roadbooks Studio",
      "Transparent plans": "Planes transparentes",
      "Start free. Scale when you shoot deeper.": "Empieza gratis. Crece cuando dispares más.",
      "Private by design": "Privacidad por diseño",
      "Your plans stay yours.": "Tus planes son solo tuyos.",
      "Read the privacy policy": "Leer la política de privacidad",
      "Licenses & data": "Licencias y datos",
      "Terms of use": "Términos de uso",
      "__notice__": "La navegación se muestra en español. El texto completo de soporte y avisos legales se presenta en inglés como referencia."
    },
    "it": {
      "Skip to content": "Vai al contenuto",
      "Overview": "Funzioni",
      "Plans": "Piani",
      "Support": "Supporto",
      "Privacy": "Privacy",
      "Terms": "Termini",
      "Licenses": "Licenze",
      "Field planning instrument.": "Tutti i diritti riservati.",
      "Photography field planning · v1.5": "Pianificazione fotografica · v1.5",
      "Plan the light.": "Pianifica la luce.",
      "Find the frame.": "Trova l’inquadratura.",
      "Download on the App Store": "Scarica su App Store",
      "Get support": "Ottieni supporto",
      "Know before you go.": "Sappi tutto prima di partire.",
      "Inverse Sun, Moon & Milky Way Corridor": "Corridoio inverso Sole, Luna e Via Lattea",
      "3D Night & Fog AR Ridge Wireframe": "AR 3D crinali in notte e nebbia",
      "3D Drone Ascent & Cloud-Sea Scouting": "Salita drone 3D e mare di nuvole",
      "Bortle Dark-Sky Map & Moonlit Softbox": "Mappa Bortle cielo buio e luce lunare",
      "Holy Grail Timelapse, Dew Guard & Watch": "Timelapse Holy Grail, condensa e Watch",
      "Live NOAA Aurora Alerts & GPX/KML Trails": "Avvisi aurora NOAA e tracce GPX/KML",
      "193 Curated Spots & Local Field Records": "193 luoghi selezionati e diario locale",
      "Shot Parameter Posters & Studio Roadbooks": "Poster parametri e roadbook Studio",
      "Transparent plans": "Piani trasparenti",
      "Start free. Scale when you shoot deeper.": "Inizia gratis, cresci sul campo.",
      "Private by design": "Privacy fin dal progetto",
      "Your plans stay yours.": "I tuoi piani restano tuoi.",
      "Read the privacy policy": "Leggi l’informativa sulla privacy",
      "Licenses & data": "Licenze e dati",
      "Terms of use": "Termini d’uso",
      "__notice__": "La navigazione è in italiano. Il testo completo di supporto e note legali è presentato in inglese come riferimento."
    },
    "pt": {
      "Skip to content": "Pular para o conteúdo",
      "Overview": "Recursos",
      "Plans": "Planos",
      "Support": "Suporte",
      "Privacy": "Privacidade",
      "Terms": "Termos",
      "Licenses": "Licenças",
      "Field planning instrument.": "Todos os direitos reservados.",
      "Photography field planning · v1.5": "Planejamento fotográfico · v1.5",
      "Plan the light.": "Planeje a luz.",
      "Find the frame.": "Encontre o enquadramento.",
      "Download on the App Store": "Baixar na App Store",
      "Get support": "Obter suporte",
      "Know before you go.": "Saiba antes de sair.",
      "Inverse Sun, Moon & Milky Way Corridor": "Corredor inverso Sol, Lua e Via Láctea",
      "3D Night & Fog AR Ridge Wireframe": "AR 3D de cristas à noite e neblina",
      "3D Drone Ascent & Cloud-Sea Scouting": "Subida de drone 3D e mar de nuvens",
      "Bortle Dark-Sky Map & Moonlit Softbox": "Mapa Bortle céu escuro e luar",
      "Holy Grail Timelapse, Dew Guard & Watch": "Timelapse Holy Grail, orvalho e Watch",
      "Live NOAA Aurora Alerts & GPX/KML Trails": "Alertas de aurora NOAA e trilhas GPX/KML",
      "193 Curated Spots & Local Field Records": "193 locais selecionados e registros locais",
      "Shot Parameter Posters & Studio Roadbooks": "Pôsteres de parâmetros e roadbooks Studio",
      "Transparent plans": "Planos transparentes",
      "Start free. Scale when you shoot deeper.": "Comece grátis. Evolua quando precisar.",
      "Private by design": "Privacidade desde o projeto",
      "Your plans stay yours.": "Seus planos pertencem só a você.",
      "Read the privacy policy": "Ler a política de privacidade",
      "Licenses & data": "Licenças e dados",
      "Terms of use": "Termos de uso",
      "__notice__": "A navegação está em português. O texto completo das páginas de suporte e termos legais é apresentado em inglês como referência."
    },
    "ru": {
      "Skip to content": "К основному содержанию",
      "Overview": "Функции",
      "Plans": "Тарифы",
      "Support": "Поддержка",
      "Privacy": "Приватность",
      "Terms": "Условия",
      "Licenses": "Лицензии",
      "Field planning instrument.": "Все права защищены.",
      "Photography field planning · v1.5": "Планирование фотосъёмки · v1.5",
      "Plan the light.": "Планируйте свет.",
      "Find the frame.": "Находите кадр.",
      "Download on the App Store": "Скачать в App Store",
      "Get support": "Поддержка",
      "Know before you go.": "Знайте заранее до выезда.",
      "Transparent plans": "Прозрачные тарифы",
      "Private by design": "Приватность по умолчанию",
      "Your plans stay yours.": "Ваши планы остаются вашими.",
      "Read the privacy policy": "Читать политику конфиденциальности",
      "Licenses & data": "Лицензии и данные",
      "Terms of use": "Условия использования",
      "__notice__": "Навигация отображается на русском языке. Полный текст страниц поддержки и юридических разделов приведён на английском."
    }
  };

  const originals = new WeakMap();
  let activeLang = "en";
  let observer = null;
  let rafScheduled = false;

  function norm(raw) {
    if (!raw) return null;
    const s = String(raw).trim().toLowerCase();
    if (s === "zh-tw" || s === "zh-hk" || s === "zh-mo" || s === "zh-hant") return "zh-hant";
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
      const trimmed = orig.trim().replace(/\s+/g, " ");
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
    document.documentElement.lang = activeLang === "zh" ? "zh-Hans" : activeLang === "zh-hant" ? "zh-Hant" : activeLang;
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
    setTimeout(() => applyLang(activeLang, false), 60);
    setTimeout(() => applyLang(activeLang, false), 350);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
