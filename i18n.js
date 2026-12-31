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
      btnOpenRoom: 'Open Room',
      btnOpenCamera: 'Open Camera',
      sampleAlert: 'STANDBY NEXT SHOT',
      homeSubtitle: 'Choose a production room or open a camera tally screen directly',
      roomLabelInput: 'Room ID',
      camLabelInput: 'Camera No.',
      selectRoomPrompt: 'Select a room or camera to open monitor'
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
      btnOpenRoom: 'เปิดหน้าห้อง',
      btnOpenCamera: 'เปิดหน้ากล้อง',
      sampleAlert: 'เตรียมตัวถ่ายช็อตถัดไป',
      homeSubtitle: 'เลือกห้องถ่ายทอดสดหรือเปิดหน้าจอ Tally ของกล้องได้ทันที',
      roomLabelInput: 'รหัสห้อง',
      camLabelInput: 'หมายเลขกล้อง',
      selectRoomPrompt: 'เลือกห้องหรือกล้องเพื่อเปิดหน้าจอมอนิเตอร์'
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
      btnOpenRoom: 'ルームを開く',
      btnOpenCamera: 'カメラを開く',
      sampleAlert: '次のカット待機中',
      homeSubtitle: 'ルームを選択するか、カメラのタリー画面を直接開いてください',
      roomLabelInput: 'ルームID',
      camLabelInput: 'カメラ番号',
      selectRoomPrompt: 'モニターを開くルームまたはカメラを選択してください'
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
      btnOpenRoom: '打开房间',
      btnOpenCamera: '打开机位',
      sampleAlert: '准备下一个镜头',
      homeSubtitle: '选择制作房间或直接打开机位提示灯监视器',
      roomLabelInput: '房间编号',
      camLabelInput: '机位编号',
      selectRoomPrompt: '选择房间或机位以打开监视器'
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
    } catch (e) {
      // ignore storage errors
    }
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
      if (val) {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-lang-select]').forEach((select) => {
      if (select.value !== currentLang) {
        select.value = currentLang;
      }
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
      const options = [
        { value: 'en', label: 'English' },
        { value: 'th', label: 'ไทย' },
        { value: 'ja', label: '日本語' },
        { value: 'zh', label: '中文' }
      ];
      options.forEach((opt) => {
        const optionEl = document.createElement('option');
        optionEl.value = opt.value;
        optionEl.textContent = opt.label;
        el.appendChild(optionEl);
      });
    }

    el.setAttribute('data-lang-select', 'true');
    el.value = currentLang;
    el.addEventListener('change', (e) => {
      setLanguage(e.target.value);
    });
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