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

const I18N_RV = '20261220c';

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

function applyI18n() {
  if (!I18N[currentLang]) return;
  const langMeta = LANGS.find(l => l.code === currentLang);
  const langDir = langMeta ? langMeta.dir : 'ltr';
  // 长文指南/应用页正文仍为英文：切到未翻译语言（尤其 RTL 的 ar/fa/he）时
  // 只有站点外壳用当前语言方向，正文区保持 lang="en" dir="ltr"，避免把英文按 RTL 排。
  const contentLang = document.body ? document.body.getAttribute('data-content-lang') : null;
  const bodyForeign = !!(contentLang && contentLang !== currentLang);
  document.documentElement.lang = currentLang;
  document.documentElement.dir = bodyForeign ? 'ltr' : langDir;
  document.body.setAttribute('dir', bodyForeign ? 'ltr' : langDir);
  const mainEl = document.querySelector('main');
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
