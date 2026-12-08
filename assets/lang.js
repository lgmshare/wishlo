/* Wishlo 静态站三语切换
 * 约定：
 *   data-t="key"      → textContent 替换
 *   data-th="key"     → innerHTML 替换（用于含 <a> / <strong> 的文案）
 * 语言来源优先级：?lang= 参数 > localStorage > <html lang>（默认 en）
 * 切换时同时更新 <html lang>、<title>、meta description，并把语言带到站内链接，
 * 保证用户从 privacy 跳到 terms 时语言不丢。
 */
(function () {
  'use strict';

  var KEY = 'wishlo.lang';
  var SUPPORTED = ['en', 'zh-CN', 'zh-TW'];

  function normalize(raw) {
    var v = String(raw || '').trim().toLowerCase();
    if (v === 'zh' || v === 'zh-cn' || v === 'zh-hans' || v === 'zh-sg' || v === 'cn') return 'zh-CN';
    if (v === 'zh-tw' || v === 'zh-hant' || v === 'zh-hk' || v === 'tw' || v === 'hk') return 'zh-TW';
    if (v === 'en' || v === 'en-us' || v === 'en-gb') return 'en';
    return null;
  }

  function params() {
    try {
      return new URLSearchParams(window.location.search);
    } catch (e) {
      return null;
    }
  }

  function stored() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function detect() {
    var q = params();
    var fromUrl = normalize(q && q.get('lang'));
    if (fromUrl) return fromUrl;
    var fromStore = normalize(stored());
    if (fromStore) return fromStore;
    return normalize(document.documentElement.getAttribute('lang')) || 'en';
  }

  function readLang() {
    var lang = detect();
    return SUPPORTED.indexOf(lang) >= 0 ? lang : 'en';
  }

  function dict(lang) {
    var all = window.WISHLO_I18N || {};
    return all[lang] || all.en || {};
  }

  /* 首次运行时把 HTML 里的英文原文快照下来，
   * 切回 English 时直接还回去，因此 i18n 文件里不需要重复一份英文。 */
  var defaults = null;

  function snapshot() {
    defaults = { title: document.title, meta: {}, nodes: [] };
    var desc = document.querySelector('meta[name="description"]');
    if (desc) defaults.meta.description = desc.getAttribute('content') || '';
    var nodes = document.querySelectorAll('[data-t],[data-th]');
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      defaults.nodes.push({
        node: node,
        key: node.getAttribute('data-t'),
        richKey: node.getAttribute('data-th'),
        text: node.textContent,
        html: node.innerHTML
      });
    }
  }

  function apply(lang, persist) {
    if (!defaults) snapshot();
    var t = dict(lang);
    var html = document.documentElement;
    html.setAttribute('lang', lang);
    if (persist) {
      try {
        localStorage.setItem(KEY, lang);
      } catch (e) {}
    }

    for (var i = 0; i < defaults.nodes.length; i++) {
      var entry = defaults.nodes[i];
      if (entry.key) {
        var plain = t[entry.key];
        entry.node.textContent = typeof plain === 'string' ? plain : entry.text;
      }
      if (entry.richKey) {
        var rich = t[entry.richKey];
        entry.node.innerHTML = typeof rich === 'string' ? rich : entry.html;
      }
    }

    document.title = t['meta.title'] || defaults.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t['meta.description'] || defaults.meta.description || '');

    var buttons = document.querySelectorAll('.lang-switch button');
    for (var j = 0; j < buttons.length; j++) {
      var btn = buttons[j];
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    }

    // 站内链接带上 ?lang=，跨页保持语言
    var links = document.querySelectorAll('a[href]');
    for (var k = 0; k < links.length; k++) {
      var link = links[k];
      var href = link.getAttribute('href');
      if (!href || href.charAt(0) === '#' || /^(https?:|mailto:|tel:)/i.test(href)) continue;
      link.setAttribute('href', withLang(href, lang));
    }
  }

  function withLang(href, lang) {
    var parts = href.split('#');
    var path = parts[0];
    var hash = parts[1] ? '#' + parts[1] : '';
    if (!path) return href;
    var clean = path.replace(/([?&])lang=[^&]*&?/, '$1').replace(/[?&]$/, '');
    var joiner = clean.indexOf('?') >= 0 ? '&' : '?';
    return clean + joiner + 'lang=' + encodeURIComponent(lang) + hash;
  }

  /* 统一注入支持邮箱：地址只保存在 assets/contact.js 一处，
   * 页面里的 <a data-contact> 会在运行时补上 mailto: 前缀。 */
  function wireContact() {
    var address = window.WISHLO_CONTACT;
    if (!address) return;
    var links = document.querySelectorAll('[data-contact]');
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute('href', 'mailto:' + address);
    }
    var labels = document.querySelectorAll('[data-contact-text]');
    for (var j = 0; j < labels.length; j++) {
      labels[j].textContent = address;
    }
  }

  function bind() {
    var buttons = document.querySelectorAll('.lang-switch button');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function (event) {
        var next = event.currentTarget.getAttribute('data-lang');
        if (SUPPORTED.indexOf(next) < 0) return;
        var q = params();
        if (q && q.get('lang')) {
          q.set('lang', next);
          var url = window.location.pathname + '?' + q.toString() + window.location.hash;
          window.history.replaceState(null, '', url);
        }
        apply(next, true);
      });
    }
  }

  function start() {
    apply(readLang(), false);
    bind();
    wireContact();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
