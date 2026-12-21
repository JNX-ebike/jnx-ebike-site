/* ============================================================
   JNX EBIKE — 多语言核心 (中/英/俄/阿/法/波斯/土耳其/希伯来)
   词典按语言拆分到 js/i18n-<code>.js，首屏只加载当前语言
   ============================================================ */

const LANGS = [
  { code: "zh", label: "中文", flag: "🇨🇳", dir: "ltr" },
  { code: "en", label: "English", flag: "🇬🇧", dir: "ltr" },
  { code: "ru", label: "Русский", flag: "🇷🇺", dir: "ltr" },
  { code: "ar", label: "العربية", flag: "🇸🇦", dir: "rtl" },
  { code: "fr", label: "Français", flag: "🇫🇷", dir: "ltr" },
  { code: "fa", label: "فارسی", flag: "🇮🇷", dir: "rtl" },
  { code: "tr", label: "Türkçe", flag: "🇹🇷", dir: "ltr" },
  { code: "he", label: "עברית", flag: "🇮🇱", dir: "rtl" }
];

const I18N_RV = '20261220e';

// 语言包目录：从本脚本自身 URL 推导，兼容 /models/ 等子目录页面
const JNX_JS_BASE = (function () {
  try {
    const s = document.currentScript;
    if (s && s.src) return s.src.replace(/js\/i18n\.js[^/]*$/, '');
  } catch (e) { /* 忽略 */ }
  return '';
})();
const I18N = {};

function initialLang() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  const stored = localStorage.getItem('jnx-lang');
  const candidate = fromUrl || stored || 'en';
  const valid = LANGS.some(l => l.code === candidate);
  const code = valid ? candidate : 'en';
  if (fromUrl && valid) localStorage.setItem('jnx-lang', code);
  return code;
}

let currentLang = initialLang();

function loadLang(code, done) {
  if (I18N[code]) { done(); return; }
  const existing = document.querySelector('script[data-lang-file="' + code + '"]');
  if (existing) {
    existing.addEventListener('load', () => {
      I18N[code] = window.__JNX_LANG;
      done();
    }, { once: true });
    return;
  }
  const script = document.createElement('script');
  script.src = JNX_JS_BASE + 'js/i18n-' + code + '.js?rv=' + I18N_RV;
  script.dataset.langFile = code;
  script.onload = () => {
    I18N[code] = window.__JNX_LANG;
    done();
  };
  script.onerror = () => done();
  document.head.appendChild(script);
}

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) ||
         (I18N.en && I18N.en[key]) || key;
}

const LONG_ORIGINAL = {};
const LONG_LOADING = {};
const LONG_FAILED = {};

// 长文页（guides / applications / 12 篇指南）的当前语言正文按需加载；英文为页面内原始正文。
function loadLongContent(slug, lang) {
  const key = slug + '|' + lang;
  if (LONG_LOADING[key] || LONG_FAILED[key]) return;
  LONG_LOADING[key] = true;
  const script = document.createElement('script');
  script.src = JNX_JS_BASE + 'i18n-content/' + slug + '.' + lang + '.js?rv=' + I18N_RV;
  script.dataset.longFile = key;
  script.onload = function () { delete LONG_LOADING[key]; applyI18n(); };
  script.onerror = function () { delete LONG_LOADING[key]; LONG_FAILED[key] = true; };
  document.head.appendChild(script);
}

function applyI18n() {
  if (!I18N[currentLang]) return;
  const langMeta = LANGS.find(l => l.code === currentLang);
  const langDir = langMeta ? langMeta.dir : 'ltr';
  const mainEl = document.querySelector('main');
  const longSlug = document.body ? document.body.getAttribute('data-longform') : null;
  let longApplied = true;
  if (longSlug && mainEl) {
    if (!(longSlug in LONG_ORIGINAL)) LONG_ORIGINAL[longSlug] = mainEl.innerHTML;
    if (currentLang === 'en') {
      if (mainEl.innerHTML !== LONG_ORIGINAL[longSlug]) {
        mainEl.innerHTML = LONG_ORIGINAL[longSlug];
        document.dispatchEvent(new CustomEvent('jnx:content-applied', { detail: { lang: currentLang, slug: longSlug } }));
      }
      mainEl.dataset.longLang = 'en';
    } else {
      const longPack = window.__JNX_LONG_CONTENT && window.__JNX_LONG_CONTENT[longSlug + '|' + currentLang];
      if (longPack) {
        if (mainEl.innerHTML !== longPack) {
          mainEl.innerHTML = longPack;
          document.dispatchEvent(new CustomEvent('jnx:content-applied', { detail: { lang: currentLang, slug: longSlug } }));
        }
        mainEl.dataset.longLang = currentLang;
      } else {
        longApplied = false;
        loadLongContent(longSlug, currentLang);
      }
    }
  }
  // 长文翻译包加载中/加载失败时先回退英文正文；翻译到位后正文与外壳都按当前语言方向排版。
  const contentLang = document.body ? document.body.getAttribute('data-content-lang') : null;
  const bodyForeign = !!(contentLang && contentLang !== currentLang && !longApplied);
  document.documentElement.lang = currentLang;
  document.documentElement.dir = bodyForeign ? 'ltr' : langDir;
  document.body.setAttribute('dir', bodyForeign ? 'ltr' : langDir);
  if (mainEl) {
    if (bodyForeign) { mainEl.setAttribute('lang', contentLang); mainEl.setAttribute('dir', 'ltr'); }
    else { mainEl.removeAttribute('lang'); mainEl.removeAttribute('dir'); }
  }
  if (bodyForeign) {
    // 外壳（导航/页脚）仍按当前语言方向排版
    const hdr = document.querySelector('.site-header');
    if (hdr) hdr.setAttribute('dir', langDir);
    const ftr = document.querySelector('.site-footer');
    if (ftr) ftr.setAttribute('dir', langDir);
  } else {
    const hdr = document.querySelector('.site-header');
    if (hdr) hdr.removeAttribute('dir');
    const ftr = document.querySelector('.site-footer');
    if (ftr) ftr.removeAttribute('dir');
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
  });
  applyOfferDirectoryNames(currentLang);
  if (typeof applyCatI18n === 'function') applyCatI18n(currentLang);

  const cur = LANGS.find(l => l.code === currentLang);
  const btnCode = document.getElementById('lang-code');
  if (btnCode) btnCode.textContent = cur.code.toUpperCase();
  document.querySelectorAll('.lang-menu button').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === currentLang);
  });
  // 语言页 canonical 自指：?lang=xx 不指向默认语言页，避免与 hreflang 声明冲突（过渡方案）
  try {
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      if (!canonical.dataset.defaultUrl) canonical.dataset.defaultUrl = canonical.href;
      const lang = new URLSearchParams(window.location.search).get('lang');
      canonical.href = (lang && lang !== 'en') ? window.location.href : canonical.dataset.defaultUrl;
    }
  } catch (e) { /* file:// 或受限环境忽略 */ }

  if (typeof renderProducts === 'function') renderProducts();
}

function setLang(code) {
  currentLang = code;
  localStorage.setItem('jnx-lang', code);
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', code);
    window.history.replaceState(null, '', url);
  } catch (e) {
    // file:// 或受限制环境下降级为仅本地存储
  }
  const menu = document.getElementById('lang-menu');
  if (menu) menu.classList.remove('open');
  loadLang(code, applyI18n);
}

document.addEventListener('DOMContentLoaded', () => loadLang(currentLang, applyI18n));

// 静态型号目录（产品页 #model-directory）里的中文型号跟随语言切换
function applyOfferDirectoryNames(lang) {
  if (typeof OFFER_NAME_LATIN === 'undefined') return;
  document.querySelectorAll('#model-directory .md-list b').forEach(el => {
    if (!el.dataset.cn) el.dataset.cn = el.textContent.trim();
    const cn = el.dataset.cn;
    // 形如「中文 / Latin」的组合名：按语言只保留对应部分
    if (cn.indexOf(' / ') > -1) {
      const parts = cn.split(' / ');
      el.textContent = (lang === 'zh') ? parts[0] : parts.slice(1).join(' / ');
      return;
    }
    el.textContent = (lang === 'zh') ? cn : (OFFER_NAME_LATIN[cn] || cn);
  });
}