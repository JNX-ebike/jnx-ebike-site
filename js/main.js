/* ============================================================
   JNX EBIKE — 主交互脚本
   ============================================================ */

/* ============================================================
   GA4 埋点（可选开关）
   ------------------------------------------------------------
   把下方 GA4_ID 填成你的 GA4 测量 ID（形如 G-XXXXXXXXXX），
   全站自动开始统计；保持空字符串则完全不加载 Google 脚本，
   线上不产生任何 GA4 请求，也不影响站点速度。

   事件：
     generate_lead    询价表单提交成功（method 区分 form / mailto_fallback）
     whatsapp_click   点击 WhatsApp
     phone_click      点击电话
   ============================================================ */
const GA4_ID = 'G-9PD77QD89C';   // JNX EBIKE 官网 GA4 媒体资源

const JNX_GA4 = (function () {
  const ID = String(GA4_ID || '').trim();
  const enabled = /^G-[A-Z0-9]{4,20}$/i.test(ID);
  if (enabled) {
    window.dataLayer = window.dataLayer || [];
    const gtag = function () { window.dataLayer.push(arguments); };
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', ID, { anonymize_ip: true });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID);
    document.head.appendChild(s);
  }
  return {
    enabled: enabled,
    track: function (name, params) {
      if (!enabled || typeof window.gtag !== 'function') return;
      try { window.gtag('event', name, params || {}); } catch (e) { /* 统计失败不影响页面 */ }
    }
  };
})();

// 点击事件用全局委托，兼容页脚 / 浮动按钮等运行时插入的链接
document.addEventListener('click', function (e) {
  if (!JNX_GA4.enabled) return;
  const a = e.target && e.target.closest ? e.target.closest('a') : null;
  if (!a) return;
  const href = a.getAttribute('href') || '';
  const label = (a.textContent || '').trim().slice(0, 40);
  if (/wa\.me|whatsapp/i.test(href)) {
    JNX_GA4.track('whatsapp_click', { link_url: href, link_text: label });
  } else if (/^tel:/i.test(href)) {
    JNX_GA4.track('phone_click', { link_url: href, link_text: label });
  }
}, true);

// ---------- 图片：同源加载 + WebP 优先，JPG 兜底 ----------
// 说明：曾用 jsDelivr 加速，但 jsDelivr 对本仓库的图片一律 301 到 raw.githubusercontent.com，
// 国内访问该域名会超时，浏览器要等失败后才回退，反而比直连更慢，故改回同源。
// 现在统一输出 WebP（体积约为 JPG 的一半），由 <picture> 自动兜底 JPG。
// 图片缓存版本，与页面 rv 同步
const IMG_RV = '20261220c';

function pic(path, alt, w, h, cls) {
  const jpg = String(path).replace(/^\.\//, '');
  const webp = jpg.replace(/\.(jpe?g|png)$/i, '.webp');
  // 图片版本号：替换同名图片后靠它绕过浏览器/边缘缓存
  const v = '?v=' + IMG_RV;
  return '<picture><source type="image/webp" srcset="' + webp + v + '">' +
    '<img src="' + jpg + v + '" width="' + w + '" height="' + h + '" alt="' + alt +
    '" loading="lazy" decoding="async" class="' + cls + '"></picture>';
}

// ---------- SVG 图标 ----------
const ICONS = {
  bike: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5L9 7l4-1 2 5h3"/><path d="M9 7l-2.5 6.5h11"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  factory: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20h20M4 20V9l6 4V9l6 4V4h4v16"/><path d="M8 20v-4M14 20v-4"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20 15.3 15.3 0 0 1 0-20z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
  chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m20 6-11 11-5-5"/></svg>',
  battery: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="16" height="10" rx="2"/><path d="M22 11v2"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/></svg>',
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.6 7.6l-6.3 6.3a2.1 2.1 0 0 1-3-3l6.3-6.3a6 6 0 0 1 7.6-7.6z"/></svg>'
};

// ---------- 注入共享 Header / Footer ----------
function injectLayout() {
  const navItems = [
    ['index.html','nav.home'], ['products.html','nav.products'], ['about.html','nav.about'], ['contact.html','nav.contact']
  ];
  const current = location.pathname.split('/').pop() || 'index.html';
  const navHtml = navItems.map(([href,key]) =>
    `<a href="${href}" class="${href===current?'active':''}" data-i18n="${key}"></a>`).join('');

  const header = `
  <header class="site-header" id="site-header">
    <div class="container header-inner">
      <a href="index.html" class="brand">
        <span class="brand-mark">${ICONS.bike}</span>
        <span class="brand-text"><strong>JNX EBIKE</strong><small>Juenengxing New Energy</small></span>
      </a>
      <nav class="main-nav" id="main-nav">${navHtml}</nav>
      <div class="header-tools">
        <div class="lang-switch">
          <button class="lang-btn" id="lang-btn" aria-label="Language" aria-haspopup="true" aria-expanded="false" aria-controls="lang-menu">
            <span class="lang-name" id="lang-code">EN</span>${ICONS.chevronDown}
          </button>
          <div class="lang-menu" id="lang-menu">
            ${LANGS.map(l=>`<button data-lang="${l.code}" class="${l.code===currentLang?'active':''}">${l.label}</button>`).join('')}
          </div>
        </div>
        <a href="contact.html" class="btn btn-dark" data-i18n="nav.quote"></a>
        <button class="menu-toggle" id="menu-toggle" aria-label="Menu" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>`;

  const footer = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="brand">
            <span class="brand-mark">${ICONS.bike}</span>
            <span class="brand-text"><strong>JNX EBIKE</strong><small>Juenengxing New Energy</small></span>
          </a>
          <p data-i18n="footer.desc"></p>
        </div>
        <div class="footer-col">
          <h3 data-i18n="footer.quick"></h3>
          <a href="index.html" data-i18n="nav.home"></a>
          <a href="products.html" data-i18n="nav.products"></a>
          <a href="about.html" data-i18n="nav.about"></a>
          <a href="contact.html" data-i18n="nav.contact"></a>
        </div>
        <div class="footer-col">
          <h3 data-i18n="footer.cat"></h3>
          <a href="products.html" data-i18n="pl.special"></a>
          <a href="products.html" data-i18n="prod.2w"></a>
          <a href="products.html" data-i18n="prod.3w"></a>
          <a href="contact.html" data-i18n="nav.quote"></a>
        </div>
        <div class="footer-col footer-contact">
          <h3 data-i18n="footer.contact"></h3>
          <ul>
            <li>${ICONS.map}<span>${COMPANY.addressEn}</span></li>
            <li>${ICONS.phone}<span>WhatsApp: <a href="tel:+85259642358">${COMPANY.phone}</a> · <a href="${COMPANY.whatsapp}" target="_blank" rel="noopener">Chat</a><br>WeChat: <a href="tel:+8615951022288">${COMPANY.wechat}</a></span></li>
            <li>${ICONS.mail}<span>Nanjing Juenengxing New Energy Technology Co., Ltd.</span></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} JNX EBIKE. <span data-i18n="footer.rights"></span></span>
        <span>${COMPANY.creditCode}</span>
      </div>
    </div>
  </footer>`;

  // 页面已内置静态 header/footer 时不重复注入（关 JS 时爬虫/用户仍能看到导航）
  const h = document.getElementById('site-header');
  const f = document.getElementById('site-footer');
  if (h && !h.querySelector('.site-header')) h.innerHTML = header;
  if (f && !f.querySelector('.site-footer')) f.innerHTML = footer;
  if (!document.querySelector('.jnx-wa-float')) {
    document.body.insertAdjacentHTML('beforeend',
      `<div role="region" aria-label="WhatsApp contact"><a class="jnx-wa-float" href="${COMPANY.whatsapp}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ICONS.phone}</a></div>`);
  }
}

// ---------- 产品卡片渲染 ----------
// 中文界面下把英文规格值翻成中文，其余语言保留原始数据
function specVal(v) {
  return (typeof currentLang !== 'undefined' && currentLang === 'zh' && SPEC_ZH[v]) ? SPEC_ZH[v] : v;
}

// ---------- 车型详情：卡片只显示名称，参数收进详情弹窗 ----------
const DETAIL_DATA = {};
let activeDetailId = null;

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function specRows(p, kind) {
  if (kind === 'offer') {
    let config = p.config;
    let note = p.note;
    if (typeof currentLang !== 'undefined' && currentLang !== 'zh' &&
        typeof OFFER_I18N !== 'undefined') {
      // 新增语种若暂未提供 OFFER_I18N，回退英文，不能再露出中文原始配置
      const tr = (OFFER_I18N[currentLang] && OFFER_I18N[currentLang][p.model]) ||
                 (OFFER_I18N.en && OFFER_I18N.en[p.model]);
      if (tr) {
        config = tr.config || config;
        note = (tr.note !== undefined) ? tr.note : note;
      }
    }
    const rows = [['spec.config', config]];
    if (note) rows.push(['spec.remark', note]);
    return rows;
  }
  if (kind === 'special') {
    return [['spec.battery',p.battery],['spec.motor',p.motor],['spec.brake',p.brake],['spec.tire',p.tire],['spec.size',p.size]];
  }
  if (kind === '2w') {
    const rows = [['spec.battery',p.battery],['spec.motor',p.motor]];
    if (p.ctrl) rows.push(['spec.ctrl',p.ctrl]);
    rows.push(['spec.brake',p.brake],['spec.tire',p.tire]);
    if (p.size) rows.push(['spec.size',p.size]);
    rows.push(['spec.extra',p.extra]);
    return rows;
  }
  return [['spec.size',p.size],['spec.motor',p.motor],['spec.brake',p.brake],['spec.tire',p.tire],['spec.weight',p.weight]];
}

function registerDetail(p, kind, img, seriesKey) {
  const id = kind + '-' + encodeURIComponent(String(p.model));
  DETAIL_DATA[id] = { model: p.model, cn: p.cn, slug: slugifyModel(p.model), specs: specRows(p, kind), img: img, seriesKey: seriesKey };
  return id;
}

function slugifyModel(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'model';
}

// 有独立详情页的车型才输出链接（清单由 js/model-pages.js 提供）
function modelPageLink(id) {
  const d = DETAIL_DATA[id];
  if (!d || !d.slug) return '';
  if (typeof MODEL_PAGES === 'undefined' || !MODEL_PAGES.has(d.slug)) return '';
  return '<a class="card-specs" href="models/' + d.slug + '.html"><span data-i18n="prod.full">Full specifications</span>' + ICONS.arrowRight + '</a>';
}

function detailBtn(id) {
  return '<button type="button" class="detail-btn" data-detail="' + id + '">' +
    '<span data-i18n="prod.details"></span>' + ICONS.arrowRight + '</button>';
}

function injectDetailModal() {
  if (document.getElementById('jnx-detail-modal')) return;
  document.body.insertAdjacentHTML('beforeend',
    '<div class="jnx-modal" id="jnx-detail-modal" hidden>' +
      '<div class="jnx-modal-backdrop" data-close></div>' +
      '<div class="jnx-modal-panel" role="dialog" aria-modal="true" aria-labelledby="jnx-detail-title">' +
        '<button type="button" class="jnx-modal-close" data-close aria-label="Close">&times;</button>' +
        '<div class="jnx-modal-media" id="jnx-detail-media"></div>' +
        '<div class="jnx-modal-body">' +
          '<div class="product-model" id="jnx-detail-series"></div>' +
          '<h3 id="jnx-detail-title"></h3>' +
          '<div class="jnx-modal-spec-title" data-i18n="prod.specs"></div>' +
          '<div class="jnx-modal-specs" id="jnx-detail-specs"></div>' +
          '<p class="jnx-modal-note" data-i18n="pl.hint"></p>' +
          '<div class="jnx-modal-foot">' +
            '<a class="btn btn-primary" href="contact.html"><span data-i18n="prod.inquire"></span> ' + ICONS.arrowRight + '</a>' +
            '<span class="moq" data-i18n="prod.moq"></span>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>');
  const modal = document.getElementById('jnx-detail-modal');
  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeDetailModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) closeDetailModal();
  });
}

function renderDetailModal(id) {
  const d = DETAIL_DATA[id];
  const modal = document.getElementById('jnx-detail-modal');
  if (!d || !modal) return;
  activeDetailId = id;
  modal.querySelector('#jnx-detail-media').innerHTML = pic(d.img, d.model, 720, 480, 'prod-img');
  modal.querySelector('#jnx-detail-series').textContent = t(d.seriesKey);
  modal.querySelector('#jnx-detail-title').textContent =
    (currentLang === 'zh' && d.cn) ? d.cn : offerName(d.model, currentLang);
  modal.querySelector('#jnx-detail-specs').innerHTML = d.specs.map(([k, v]) =>
    '<div class="spec-item"><span><b>' + escapeHtml(t(k)) + '</b>: ' + escapeHtml(specVal(v)) + '</span></div>').join('');
  modal.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.getAttribute('data-i18n')));
}

function openDetailModal(id) {
  const modal = document.getElementById('jnx-detail-modal');
  if (!modal || !DETAIL_DATA[id]) return;
  renderDetailModal(id);
  modal.hidden = false;
  document.body.classList.add('jnx-modal-open');
  const closeBtn = modal.querySelector('.jnx-modal-close');
  if (closeBtn) closeBtn.focus();
}

function closeDetailModal() {
  const modal = document.getElementById('jnx-detail-modal');
  if (!modal) return;
  modal.hidden = true;
  document.body.classList.remove('jnx-modal-open');
  activeDetailId = null;
}

// 卡片类型角标：让客户一眼看出这台车属于哪一类
function typeBadge(key) {
  const MAP = {
    'pl.passenger': '#2563eb',   // 客运三轮
    'pl.cargo':     '#0f766e',   // 货运三轮
    'pl.dump':      '#b45309',   // 自卸三轮
    'pl.cargo2w':   '#0e7490',   // 两轮货运
    'pl.2w':        '#475569',   // 普通两轮
    'pl.2wmoto':    '#6d28d9',   // 电摩
    'pl.speed':     '#dc2626',   // 特供·竞速
    'pl.storm':     '#0e7490',   // 特供·飓风
    'pl.aurora':    '#7c3aed'    // 特供·极光
  };
  if (!MAP[key]) return '';
  return '<span class="product-tag" style="background:' + MAP[key] + '">' + escapeHtml(t(key)) + '</span>';
}

function productCard2W(p, idx, featured) {
  // 每款车自带固定图片，避免增删车型时图片错位
  const img = p.img || `images/products/bike_2w_${String(idx+2).padStart(2,'0')}.jpg`;
  const label = (currentLang === 'zh' && p.cn) ? p.cn : p.model;
  const isMoto = p.type === '2wmoto';
  const id = registerDetail(p, '2w', img, isMoto ? 'prod.seriesMoto' : 'prod.series2w');
  return `<article class="product-card" data-type="${p.type || '2w'}">
    <div class="product-media">${typeBadge(isMoto ? 'pl.2wmoto' : 'pl.2w')}${pic(img, label, 720, 480, 'prod-img')}</div>
    <div class="product-body">
      <h3 translate="no" class="notranslate">${escapeHtml(label)}</h3>
      ${detailBtn(id)}${modelPageLink(id)}
    </div>
  </article>`;
}

function productCard2WCargo(p) {
  const img = p.img || 'images/products/bike_2w_15.jpg';
  const label = (currentLang === 'zh' && p.cn) ? p.cn : p.model;
  const id = registerDetail(p, '2wcargo', img, 'prod.cargo2w');
  return `<article class="product-card" data-type="2wcargo">
    <div class="product-media">${typeBadge('pl.cargo2w')}${pic(img, label, 720, 480, 'prod-img')}</div>
    <div class="product-body">
      <h3 translate="no" class="notranslate">${escapeHtml(label)}</h3>
      ${detailBtn(id)}${modelPageLink(id)}
    </div>
  </article>`;
}

function productCard3W(p, idx, tagIdx) {
  // 每款车自带固定图片，避免增删车型时图片错位
  const img = p.img || TRI_IMAGES[idx % TRI_IMAGES.length];
  const dt = p.type === 'dump' ? '3wdump' : (p.type === 'cargo' ? '3wcargo' : '3wpass');
  const badge = p.type === 'dump' ? 'pl.dump' : (p.type === 'cargo' ? 'pl.cargo' : 'pl.passenger');
  const id = registerDetail(p, '3w', img, 'prod.series3w');
  return `<article class="product-card" data-type="${dt}">
    <div class="product-media">${typeBadge(badge)}${pic(img, p.model, 720, 480, 'prod-img')}</div>
    <div class="product-body">
      <h3 translate="no" class="notranslate">${escapeHtml(p.model)}</h3>
      ${detailBtn(id)}${modelPageLink(id)}
    </div>
  </article>`;
}

// 特供系列三支：竞速 / 飓风 / 极光（按外观与配置分段，编号沿用原图册 01–13）
const SPECIAL_SERIES = { speed: 'pl.speed', storm: 'pl.storm', aurora: 'pl.aurora' };
const SPECIAL_SERIES_DETAIL = { speed: 'prod.seriesSpeed', storm: 'prod.seriesStorm', aurora: 'prod.seriesAurora' };

function productCardSpecial(p, idx) {
  const key = SPECIAL_SERIES[p.series] || '';
  const label = (currentLang === 'zh' && p.cn) ? p.cn : p.model;
  const id = registerDetail(p, 'special', p.img, SPECIAL_SERIES_DETAIL[p.series] || 'prod.seriesSpecial');
  return `<article class="product-card" data-type="special">
    <div class="product-media">${typeBadge(key)}${pic(p.img, label, 720, 480, 'prod-img')}</div>
    <div class="product-body">
      <h3 translate="no" class="notranslate">${escapeHtml(label)}</h3>
      ${detailBtn(id)}${modelPageLink(id)}
    </div>
  </article>`;
}

function productCardOffer(p, idx) {
  const id = registerDetail(p, 'offer', p.img, 'prod.seriesOffer');
  return `<article class="product-card" data-type="offer">
    <div class="product-media">${pic(p.img, p.model, 720, 480, 'prod-img')}</div>
    <div class="product-body">
      <h3 translate="no" class="notranslate">${escapeHtml(offerName(p.model, currentLang))}</h3>
      ${detailBtn(id)}${modelPageLink(id)}
    </div>
  </article>`;
}

function renderProducts() {
  const featured = document.getElementById('featured-grid');
  if (featured) {
    let html = '';
    const pickBy = (arr, model) => (arr || []).find(x => x.model === model);
    // 首页六款：按客户指定的顺序陈列（三轮客运 → 两轮货运 → 特供 → 货运三轮 → 特供 → 山地车）
    const seq = [
      () => productCard3W(BIKES_3W[0], 0, 0),                                   // 1 三轮客运 TUKTUK B6-6
      () => { const p = pickBy(BIKES_2W_CARGO, 'Yingzhao'); return p ? productCard2WCargo(p) : ''; },  // 2 两轮货运 英招
      () => { const p = pickBy(BIKES_SPECIAL, 'JNX Storm 10'); return p ? productCardSpecial(p, 9) : ''; },
      () => { const p = pickBy(BIKES_OFFER, '爬坡王160'); return p ? productCardOffer(p, 5) : ''; },
      () => { const p = pickBy(BIKES_SPECIAL, 'JNX Speed 03'); return p ? productCardSpecial(p, 2) : ''; },
      () => { const p = pickBy(BIKES_2W, 'Shangao'); return p ? productCard2W(p, 13, true) : ''; }        // 6 山地车
    ];
    seq.forEach(fn => html += fn());
    if (!html) {
      // 兜底：数据异常时退回原顺序
      BIKES_SPECIAL.slice(0, 3).forEach((p, i) => html += productCardSpecial(p, i));
      html += productCard2W(BIKES_2W[0], 0, true);
      html += productCard2W(BIKES_2W[1], 1, true);
      html += productCard3W(BIKES_3W[0], 0, 9);
    }
    featured.innerHTML = html;
    // 翻译新注入的动态文本
    featured.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.getAttribute('data-i18n')));
  }

  const allGrid = document.getElementById('all-products-grid');
  if (allGrid) {
    let html = '';
    // 展示顺序：2026 特供系列 → 两轮车 → 货运三轮 → 三轮客运（最后）
    BIKES_SPECIAL.forEach((p,i)=> html += productCardSpecial(p, i));
    BIKES_2W.forEach((p,i)=> html += productCard2W(p, i, false));
    if (typeof BIKES_2W_CARGO !== 'undefined') BIKES_2W_CARGO.forEach(p=> html += productCard2WCargo(p));
    // 三轮车按 type 分组：客运 → 货运 → 自卸
    BIKES_3W.forEach((p,i)=>{ if (p.type === 'passenger') html += productCard3W(p, i, 9); });
    BIKES_3W.forEach((p,i)=>{ if (p.type === 'cargo')     html += productCard3W(p, i, 9); });
    BIKES_3W.forEach((p,i)=>{ if (p.type === 'dump')      html += productCard3W(p, i, 9); });
    // 2026 特惠三轮车（来源：2026特惠三轮车.xlsx）
    if (typeof BIKES_OFFER !== 'undefined') BIKES_OFFER.forEach((p,i)=> html += productCardOffer(p, i));
    allGrid.innerHTML = html;
    allGrid.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.getAttribute('data-i18n')));
    applyFilterState();
  }
  // 语言切换时保持详情弹窗内容同步
  if (activeDetailId) renderDetailModal(activeDetailId);
}

// ---------- 筛选 ----------
let activeFilter = 'all';
function applyFilterState() {
  const grid = document.getElementById('all-products-grid');
  if (!grid) return;
  grid.querySelectorAll('.product-card').forEach(card => {
    const type = card.getAttribute('data-type');
    const show = activeFilter === 'all' || activeFilter === type;
    card.classList.toggle('hide', !show);
  });
}

// ---------- 交互初始化 ----------
function initInteractions() {
  // 语言切换
  const langBtn = document.getElementById('lang-btn');
  const langMenu = document.getElementById('lang-menu');
  if (langBtn && langMenu) {
    langBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = langMenu.classList.toggle('open');
      langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', () => {
      langMenu.classList.remove('open');
      langBtn.setAttribute('aria-expanded', 'false');
    });
    langMenu.querySelectorAll('button').forEach(b => {
      b.addEventListener('click', () => setLang(b.dataset.lang));
    });
  }

  // 移动端菜单
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', ()=> {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // 滚动阴影
  const header = document.getElementById('site-header');
  if (header) window.addEventListener('scroll', ()=> header.classList.toggle('scrolled', window.scrollY > 10));

  // 筛选按钮
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
    btn.addEventListener('click', ()=> {
      document.querySelectorAll('.filter-btn').forEach(b=>{
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      activeFilter = btn.dataset.filter;
      applyFilterState();
    });
  });

  // 车型详情按钮（事件委托，覆盖首页与产品页动态卡片）
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-detail]');
    if (btn) {
      e.preventDefault();
      openDetailModal(btn.getAttribute('data-detail'));
    }
  });

  // FAQ 折叠（含键盘可访问状态）
  document.querySelectorAll('.faq-q').forEach((q, i) => {
    q.setAttribute('type', 'button');
    q.setAttribute('aria-expanded', 'false');
    const answer = q.parentElement.querySelector('.faq-a');
    if (answer) {
      if (!answer.id) answer.id = 'faq-a' + (i + 1);
      q.setAttribute('aria-controls', answer.id);
      answer.setAttribute('aria-hidden', 'true');
    }
    q.addEventListener('click', ()=> {
      const open = q.parentElement.classList.toggle('open');
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (answer) answer.setAttribute('aria-hidden', open ? 'false' : 'true');
    });
  });

  // 询价表单 —— 真实发信（FormSubmit.co AJAX，邮件直达 sales@jnx-ebike.com）
  const form = document.getElementById('inquiry-form');
  if (form) {
    const msg = document.getElementById('form-msg');
    const btn = form.querySelector('button[type="submit"]');
    const showMsg = (text, isError) => {
      if (!msg) return;
      msg.textContent = text;
      msg.classList.toggle('error', !!isError);
      msg.classList.add('show');
      msg.scrollIntoView({behavior:'smooth', block:'center'});
    };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (btn) { btn.disabled = true; }
      showMsg(t('ct.sending'), false);
      try {
        const resp = await fetch('https://formsubmit.co/ajax/sales@jnx-ebike.com', {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        });
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        showMsg(t('ct.ok'), false);
        form.reset();
        JNX_GA4.track('generate_lead', { method: 'form' });
      } catch (err) {
        showMsg(t('ct.fail'), true);
        JNX_GA4.track('generate_lead', { method: 'mailto_fallback' });
        // 兜底：FormSubmit 未激活 / 被广告拦截 / 网络不通时，用 mailto 把询盘送出去
        try {
          const fd = new FormData(form);
          const body = Array.from(fd.entries())
            .filter(([k]) => String(k).charAt(0) !== '_')
            .map(([k, v]) => k + ': ' + v).join('\n');
          const mail = 'mailto:sales@jnx-ebike.com'
            + '?subject=' + encodeURIComponent('[JNX EBIKE] Website inquiry')
            + '&body=' + encodeURIComponent(body + '\n\n---\nAuto-submit failed; sent from jnx-ebike.com');
          window.location.href = mail;
        } catch (e2) { /* 无邮件客户端时忽略，页面上的邮箱/WhatsApp 仍可点 */ }
      } finally {
        if (btn) { btn.disabled = false; }
      }
    });
  }
}

function initGallery() {
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  if (!items.length || document.getElementById('jnx-lightbox')) return;
  const lb = document.createElement('div');
  lb.className = 'jnx-lightbox';
  lb.id = 'jnx-lightbox';
  lb.innerHTML = '<button class="lb-close" aria-label="Close">&times;</button>' +
    '<button class="lb-nav lb-prev" aria-label="Previous">&#8249;</button>' +
    '<img alt=""><button class="lb-nav lb-next" aria-label="Next">&#8250;</button>' +
    '<div class="lb-cap"></div>';
  document.body.appendChild(lb);
  const img = lb.querySelector('img');
  const cap = lb.querySelector('.lb-cap');
  let cur = 0;
  function show(i) {
    cur = (i + items.length) % items.length;
    const a = items[cur];
    img.src = a.getAttribute('href');
    img.alt = a.querySelector('img')?.alt || '';
    cap.textContent = a.getAttribute('data-caption') || '';
  }
  function close() { lb.classList.remove('open'); img.src = ''; }
  items.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); show(i); lb.classList.add('open'); }));
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', e => { e.stopPropagation(); show(cur - 1); });
  lb.querySelector('.lb-next').addEventListener('click', e => { e.stopPropagation(); show(cur + 1); });
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'ArrowRight') show(cur + 1);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  injectLayout();
  injectDetailModal();
  applyI18n();       // i18n.js 也监听了，这里重复调用确保动态内容被翻译
  initInteractions();
  initGallery();
});

// 语言切换后重绘产品能力由 i18n.js 中的 applyI18n 调用 renderProducts 完成
