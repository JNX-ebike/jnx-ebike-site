/* ============================================================
   JNX EBIKE — cat-i18n.js
   类目页多语言：元素用 data-cat="key" 标记，切换语言整块替换 innerHTML。
   语言包按需加载 js/cat-<lang>.js（window.__JNX_CAT[lang]）。
   新增语言：重跑 build_cat_i18n.py。
   ============================================================ */
const CAT_RV = '20261211e';
const CAT_LOADED = {};

function loadCatLang(lang) {
  if (!lang || lang === 'en' || CAT_LOADED[lang]) return;
  CAT_LOADED[lang] = 1;
  const sc = document.createElement('script');
  sc.src = 'js/cat-' + lang + '.js?rv=' + CAT_RV;
  sc.onload = function () {
    if (typeof applyCatI18n === 'function') applyCatI18n(currentLang);
  };
  sc.onerror = function () { CAT_LOADED[lang] = 0; };
  document.head.appendChild(sc);
}

function applyCatI18n(lang) {
  const page = document.body ? document.body.dataset.catPage : null;
  if (!page) return;
  const all = window.__JNX_CAT || {};
  const pack = all[lang];
  const dict = Object.assign({}, (pack && pack._common) || {}, (pack && pack[page]) || {});
  if (!pack) loadCatLang(lang);
  document.querySelectorAll('[data-cat]').forEach(function (el) {
    const key = el.dataset.cat;
    if (!el.dataset.en) el.dataset.en = el.innerHTML;
    const val = dict[key];
    el.innerHTML = (val === undefined || val === null || val === '') ? el.dataset.en : val;
  });
}
