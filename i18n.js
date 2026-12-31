(function (global) {
  const STORAGE_KEY = 'tally_ui_lang';

  const TRANSLATIONS = {
    en: {
      appTitle: 'Tally System',
      navHome: 'Home',
      navRoom: 'Room View',
      navTally: 'Tally View',
      languageLabel: 'Language',
      roomPrefix: 'Room',
      cameraPrefix: 'Camera',
      camPrefix: 'CAM',
      stateStandby: 'STANDBY',
      statePreview: 'PREVIEW',
      stateOnAir: 'ON AIR',
      btnStandby: 'Standby',
      btnPreview: 'Preview',
      btnOnAir: 'On Air',
      btnAlert: 'Alert',
      btnClearAlert: 'Clear Alert',
      btnOpenRoom: 'Open Room',
      btnOpenCamera: 'Open Camera',
      btnSaveConfig: 'Save Settings',
      btnAutoDetect: 'Auto Detect IP',
      sampleAlert: 'STANDBY NEXT SHOT',
      homeSubtitle: 'Choose a production room or open a camera tally screen directly',
      roomLabelInput: 'Room ID',
      camLabelInput: 'Camera No.',
      selectRoomPrompt: 'Live sync active across rooms and cameras',
      syncLive: 'LIVE SYNC',
      syncLocal: 'LOCAL SYNC',
      configTitle: 'Tally Control / Switcher & ESP32 Settings',
      configModel: 'Switcher Model',
      configIp: 'Switcher IP',
      configPort: 'Port',
      configEsp32Ip: 'ESP32 IP (Optional)',
      configSaved: 'Settings saved to room',
      configDetecting: 'Scanning LAN for Switcher...',
      configFoundIp: 'Found Switcher IP'
    },
    th: {
      appTitle: 'ระบบไฟ Tally',
      navHome: 'หน้าแรก',
      navRoom: 'มุมมองห้อง',
      navTally: 'หน้าจอ Tally',
      languageLabel: 'ภาษา',
      roomPrefix: 'ห้อง',
      cameraPrefix: 'กล้อง',
      camPrefix: 'กล้อง',
      stateStandby: 'สแตนด์บาย',
      statePreview: 'พรีวิว',
      stateOnAir: 'ออกอากาศสด',
      btnStandby: 'สแตนด์บาย',
      btnPreview: 'พรีวิว',
      btnOnAir: 'ออกอากาศสด',
      btnAlert: 'แจ้งเตือน',
      btnClearAlert: 'ล้างแจ้งเตือน',
      btnOpenRoom: 'เปิดหน้าห้อง',
      btnOpenCamera: 'เปิดหน้ากล้อง',
      btnSaveConfig: 'บันทึกการตั้งค่า',
      btnAutoDetect: 'ค้นหา IP อัตโนมัติ',
      sampleAlert: 'เตรียมตัวถ่ายช็อตถัดไป',
      homeSubtitle: 'เลือกห้องถ่ายทอดสดหรือเปิดหน้าจอ Tally ของกล้องได้ทันที',
      roomLabelInput: 'รหัสห้อง',
      camLabelInput: 'หมายเลขกล้อง',
      selectRoomPrompt: 'เชื่อมต่อซิงก์สถานะสดระหว่างหน้าห้องและหน้ากล้อง',
      syncLive: 'ซิงก์สด',
      syncLocal: 'ซิงก์ภายในเครื่อง',
      configTitle: 'ตั้งค่า Tally Control / Switcher และ ESP32',
      configModel: 'รุ่นโมเดล Switcher',
      configIp: 'IP ของ Switcher',
      configPort: 'พอร์ต (Port)',
      configEsp32Ip: 'IP ของ ESP32 (ไม่บังคับ)',
      configSaved: 'บันทึกการตั้งค่าลงห้องเรียบร้อย',
      configDetecting: 'กำลังสแกนหา Switcher ในวง LAN...',
      configFoundIp: 'พบ IP ของ Switcher'
    },
    ja: {
      appTitle: 'タリーシステム',
      navHome: 'ホーム',
      navRoom: 'ルーム画面',
      navTally: 'タリー画面',
      languageLabel: '言語',
      roomPrefix: 'ルーム',
      cameraPrefix: 'カメラ',
      camPrefix: 'CAM',
      stateStandby: 'スタンバイ',
      statePreview: 'プレビュー',
      stateOnAir: 'オンエア',
      btnStandby: 'スタンバイ',
      btnPreview: 'プレビュー',
      btnOnAir: 'オンエア',
      btnAlert: 'アラート',
      btnClearAlert: '解除',
      btnOpenRoom: 'ルームを開く',
      btnOpenCamera: 'カメラを開く',
      btnSaveConfig: '設定を保存',
      btnAutoDetect: 'IP自動検出',
      sampleAlert: '次のカット待機中',
      homeSubtitle: 'ルームを選択するか、カメラのタリー画面を直接開いてください',
      roomLabelInput: 'ルームID',
      camLabelInput: 'カメラ番号',
      selectRoomPrompt: 'ルームとカメラ間でリアルタイム同期中',
      syncLive: 'ライブ同期',
      syncLocal: 'ローカル同期',
      configTitle: 'タリー制御 / スイッチャー＆ESP32設定',
      configModel: 'スイッチャーモデル',
      configIp: 'スイッチャーIP',
      configPort: 'ポート',
      configEsp32Ip: 'ESP32 IP（任意）',
      configSaved: 'ルームに設定を保存しました',
      configDetecting: 'LAN内のスイッチャーを検索中...',
      configFoundIp: 'スイッチャーIPを検出'
    },
    zh: {
      appTitle: '提示灯系统',
      navHome: '首页',
      navRoom: '房间视图',
      navTally: '监视器',
      languageLabel: '语言',
      roomPrefix: '房间',
      cameraPrefix: '机位',
      camPrefix: '机位',
      stateStandby: '待机',
      statePreview: '预监',
      stateOnAir: '直播中',
      btnStandby: '待机',
      btnPreview: '预监',
      btnOnAir: '直播中',
      btnAlert: '提醒',
      btnClearAlert: '清除提醒',
      btnOpenRoom: '打开房间',
      btnOpenCamera: '打开机位',
      btnSaveConfig: '保存设置',
      btnAutoDetect: '自动检测 IP',
      sampleAlert: '准备下一个镜头',
      homeSubtitle: '选择制作房间或直接打开机位提示灯监视器',
      roomLabelInput: '房间编号',
      camLabelInput: '机位编号',
      selectRoomPrompt: '房间与机位实时同步已启用',
      syncLive: '实时同步',
      syncLocal: '本地同步',
      configTitle: 'Tally 控制 / 切换台与 ESP32 设置',
      configModel: '切换台型号',
      configIp: '切换台 IP',
      configPort: '端口',
      configEsp32Ip: 'ESP32 IP（可选）',
      configSaved: '设置已保存到房间',
      configDetecting: '正在扫描局域网切换台...',
      configFoundIp: '已找到切换台 IP'
    }
  };

  const listeners = new Set();
  let currentLang = 'en';

  function readSavedLang() {
    try {
      const saved = global.localStorage.getItem(STORAGE_KEY);
      return saved && TRANSLATIONS[saved] ? saved : 'en';
    } catch (e) {
      return 'en';
    }
  }

  function saveLang(lang) {
    try {
      global.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function t(key, fallback = '') {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    return dict[key] || (TRANSLATIONS.en[key] ?? fallback);
  }

  function applyDomTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val) el.textContent = val;
    });
    document.querySelectorAll('[data-lang-select]').forEach((select) => {
      if (select.value !== currentLang) select.value = currentLang;
    });
  }

  function setLanguage(lang) {
    currentLang = TRANSLATIONS[lang] ? lang : 'en';
    saveLang(currentLang);
    applyDomTranslations();
    listeners.forEach((fn) => fn(currentLang));
  }

  function bindLanguageDropdown(selectorOrElement) {
    const el =
      typeof selectorOrElement === 'string'
        ? document.querySelector(selectorOrElement)
        : selectorOrElement;
    if (!el) return;

    if (!el.options || el.options.length === 0) {
      [
        { value: 'en', label: 'English' },
        { value: 'th', label: 'ไทย' },
        { value: 'ja', label: '日本語' },
        { value: 'zh', label: '中文' }
      ].forEach((opt) => {
        const optionEl = document.createElement('option');
        optionEl.value = opt.value;
        optionEl.textContent = opt.label;
        el.appendChild(optionEl);
      });
    }

    el.setAttribute('data-lang-select', 'true');
    el.value = currentLang;
    el.addEventListener('change', (e) => setLanguage(e.target.value));
  }

  function onLanguageChange(callback) {
    if (typeof callback === 'function') {
      listeners.add(callback);
      callback(currentLang);
    }
  }

  global.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY && e.newValue && TRANSLATIONS[e.newValue]) {
      setLanguage(e.newValue);
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    currentLang = readSavedLang();
    document.querySelectorAll('[data-lang-select]').forEach((select) => {
      bindLanguageDropdown(select);
    });
    applyDomTranslations();
  });

  currentLang = readSavedLang();

  global.TallyI18n = {
    t,
    setLanguage,
    getLanguage: () => currentLang,
    bindLanguageDropdown,
    onLanguageChange,
    applyDomTranslations,
    translations: TRANSLATIONS
  };
})(window);
