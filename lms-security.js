/**
 * ASDOS DIGITAL ACADEMY — CLIENT SECURITY PRIMITIVES
 * Exports: window.ASDOS_SEC
 *
 * Security-only utilities (SEC-05, SEC-19):
 * 1. escapeHtml(str)
 * 2. safeHttpUrl(raw, allowRelative)
 * 3. sanitizeRichHtml(html)
 * 4. safeCssBackground(val, fallback)
 * 5. sanitizeNextUrl(raw, fallback)
 */
(function (global) {
  'use strict';

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str).replace(/[&<>"']/g, function (ch) {
      switch (ch) {
        case '&': return '&amp;';
        case '<': return '&lt;';
        case '>': return '&gt;';
        case '"': return '&quot;';
        case "'": return '&#39;';
        default: return ch;
      }
    });
  }

  function stripControlAndSpace(val) {
    return String(val || '').replace(/[\u0000-\u0020\u007F-\u009F\s]+/g, '');
  }

  function hasDangerousScheme(raw) {
    var compact = stripControlAndSpace(raw).toLowerCase();
    var decoded = compact;
    try {
      decoded = stripControlAndSpace(decodeURIComponent(compact)).toLowerCase();
    } catch (_) {
      decoded = compact;
    }
    return /^(javascript|data|vbscript|file|blob):/i.test(compact) ||
      /^(javascript|data|vbscript|file|blob):/i.test(decoded);
  }

  function safeHttpUrl(raw, allowRelative) {
    if (raw === null || raw === undefined) return '';
    var trimmed = String(raw).trim();
    if (!trimmed) return '';
    if (hasDangerousScheme(trimmed)) return '';
    if (trimmed.indexOf('//') === 0 || trimmed.indexOf('\\\\') === 0) return '';

    if (allowRelative) {
      if (trimmed.charAt(0) === '#' && !hasDangerousScheme(trimmed.slice(1))) {
        return trimmed;
      }
      if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
        if (trimmed.indexOf('\\') !== -1) return '';
        return trimmed;
      }
    }

    try {
      var baseOrigin = (typeof global.location !== 'undefined' && global.location.origin && global.location.origin !== 'null')
        ? global.location.origin
        : 'https://akademianimasi.my.id';
      var parsed = allowRelative ? new URL(trimmed, baseOrigin) : new URL(trimmed);
      var proto = String(parsed.protocol || '').toLowerCase();
      if (proto !== 'http:' && proto !== 'https:') {
        return '';
      }
      if (!allowRelative && !/^https?:\/\//i.test(trimmed)) {
        return '';
      }
      if (allowRelative && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
        return trimmed;
      }
      return parsed.href;
    } catch (_) {
      return '';
    }
  }

  function sanitizeRichHtml(html) {
    if (html === null || html === undefined) return '';
    var input = String(html);
    if (!input.trim()) return '';

    if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
      try {
        var tpl = document.createElement('template');
        tpl.innerHTML = input;

        var blockedTags = ['script', 'iframe', 'object', 'embed', 'applet', 'base', 'meta', 'link', 'style', 'form'];
        blockedTags.forEach(function (tag) {
          var nodes = tpl.content.querySelectorAll(tag);
          for (var i = nodes.length - 1; i >= 0; i--) {
            if (nodes[i].parentNode) nodes[i].parentNode.removeChild(nodes[i]);
          }
        });

        var all = tpl.content.querySelectorAll('*');
        for (var j = 0; j < all.length; j++) {
          var el = all[j];
          var attrs = Array.prototype.slice.call(el.attributes || []);
          for (var k = 0; k < attrs.length; k++) {
            var attrName = String(attrs[k].name || '').toLowerCase();
            var attrVal = String(attrs[k].value || '');

            if (attrName.indexOf('on') === 0 || attrName === 'srcdoc') {
              el.removeAttribute(attrs[k].name);
              continue;
            }
            if (attrName === 'href' || attrName === 'src' || attrName === 'xlink:href' || attrName === 'action' || attrName === 'formaction') {
              var safe = safeHttpUrl(attrVal, true);
              if (!safe) {
                el.removeAttribute(attrs[k].name);
              } else {
                el.setAttribute(attrs[k].name, safe);
              }
              continue;
            }
            if (attrName === 'style') {
              var lowStyle = stripControlAndSpace(attrVal).toLowerCase();
              if (/expression\s*\(|javascript:|vbscript:|url\s*\(/i.test(lowStyle)) {
                el.removeAttribute('style');
              }
            }
          }
          if (String(el.tagName || '').toLowerCase() === 'a') {
            var target = String(el.getAttribute('target') || '').toLowerCase();
            if (target === '_blank') {
              el.setAttribute('rel', 'noopener noreferrer');
            }
          }
        }
        return tpl.innerHTML;
      } catch (_) {
        // Fall through to regex sanitizer
      }
    }

    return input
      .replace(/<\s*(script|iframe|object|embed|applet|style|form)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
      .replace(/<\s*(script|iframe|object|embed|base|meta|link)[^>]*\/?>/gi, '')
      .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
      .replace(/(href|src|action)\s*=\s*(['"])\s*(?:javascript|data|vbscript):[\s\S]*?\2/gi, '$1="#"');
  }

  function safeCssBackground(val, fallback) {
    var fb = typeof fallback === 'string' && fallback ? fallback : '#FFF9F0';
    if (typeof val !== 'string') return fb;
    var trimmed = val.trim();
    if (!trimmed || trimmed.length > 260) return fb;

    if (/[;{}<>\\]|url\s*\(|expression\s*\(|javascript:|data:|@import/i.test(trimmed)) {
      return fb;
    }

    if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(trimmed)) {
      return trimmed;
    }

    if (/^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)$/i.test(trimmed)) {
      return trimmed;
    }

    if (/^linear-gradient\(\s*[a-zA-Z0-9#%,.\s()-]{5,220}\)$/.test(trimmed)) {
      var depth = 0;
      for (var i = 0; i < trimmed.length; i++) {
        if (trimmed[i] === '(') depth++;
        else if (trimmed[i] === ')') depth--;
        if (depth < 0) return fb;
      }
      if (depth === 0) return trimmed;
    }

    return fb;
  }

  function sanitizeNextUrl(raw, fallback) {
    var fb = (typeof fallback === 'string' && fallback) ? fallback : 'dashboard.html';
    if (raw === null || raw === undefined) return fb;
    var trimmed = String(raw).trim();
    if (!trimmed) return fb;

    // Reject control chars, backslashes, protocol-relative URLs, or multiple encodings
    var decoded = trimmed;
    for (var i = 0; i < 2; i++) {
      try {
        var nextDec = decodeURIComponent(decoded);
        if (nextDec === decoded) break;
        decoded = nextDec;
      } catch (_) {
        return fb;
      }
    }

    var checkStrs = [trimmed, decoded];
    for (var j = 0; j < checkStrs.length; j++) {
      var s = checkStrs[j].trim();
      if (!s) return fb;
      if (/[\u0000-\u001F\u007F\\]/.test(s)) return fb;
      if (s.indexOf('//') === 0 || /\/\/|\\\\/.test(s)) return fb;
      if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(s)) return fb;
      if (s.indexOf('@') !== -1) return fb;
    }

    // Must be a clean relative page path (e.g. dashboard.html, asdos-prompt.html?view=favs, v3.2/day1-v3.2.html)
    if (!/^(?:\/?[a-zA-Z0-9._-]+(?:\/[a-zA-Z0-9._-]+)*)(?:\?[a-zA-Z0-9._~=&%-]*)?(?:#[a-zA-Z0-9._-]*)?$/.test(trimmed)) {
      return fb;
    }
    return trimmed;
  }

  function isStorageAvailable() {
    try {
      var ls = global && global.localStorage;
      if (!ls) return false;
      var k = '__asdos_storage_probe__';
      ls.setItem(k, '1');
      ls.removeItem(k);
      return true;
    } catch (_) {
      return false;
    }
  }

  function safeStorageGet(key, fallback) {
    try {
      var val = global.localStorage.getItem(key);
      return val === null ? (fallback !== undefined ? fallback : null) : val;
    } catch (_) {
      return fallback !== undefined ? fallback : null;
    }
  }

  function safeStorageSet(key, val) {
    try {
      global.localStorage.setItem(key, val);
      return true;
    } catch (_) {
      return false;
    }
  }

  function safeStorageRemove(key) {
    try {
      global.localStorage.removeItem(key);
      return true;
    } catch (_) {
      return false;
    }
  }

  function showStorageBlockedBannerIfNeeded(targetEl) {
    if (isStorageAvailable()) return false;
    if (typeof document === 'undefined') return true;
    if (document.getElementById('asdosStorageBlockedBanner')) return true;

    var banner = document.createElement('div');
    banner.id = 'asdosStorageBlockedBanner';
    banner.setAttribute('role', 'alert');
    banner.style.cssText =
      'max-width:560px;margin:12px auto 16px;padding:16px 18px;border-radius:16px;' +
      'background:#FFF8E7;border:1.5px solid #E5B95C;color:#4A3510;' +
      'font:13.5px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;' +
      'box-shadow:0 6px 18px rgba(80,55,20,0.08);text-align:left;';

    var title = document.createElement('div');
    title.style.cssText = 'font-weight:850;font-size:14.5px;color:#7A4B00;margin-bottom:6px';
    title.textContent = 'Browser Ini Memblokir Penyimpanan Login (Cookie / Storage)';

    var desc = document.createElement('div');
    desc.style.cssText = 'margin-bottom:12px;color:#5A4319';
    desc.innerHTML =
      'Agar bisa login &amp; menyimpan progres belajar, <strong>buka link kelas ini langsung di aplikasi Google Chrome atau Safari</strong> ' +
      '(jangan dari browser di dalam TikTok / Instagram / WhatsApp, dan matikan pengaturan <em>Blokir semua cookie</em>).';

    var actions = document.createElement('div');
    actions.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;align-items:center';

    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.style.cssText =
      'background:#1F6B7A;color:#fff;border:0;border-radius:10px;padding:9px 14px;' +
      'font-size:13px;font-weight:800;cursor:pointer;font-family:inherit';
    copyBtn.textContent = 'Salin Link Kelas untuk Buka di Chrome/Safari';
    copyBtn.addEventListener('click', function () {
      var curUrl = (typeof location !== 'undefined' && location.href) ? location.href : 'https://akademianimasi.my.id/login.html';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(curUrl).then(function () {
          copyBtn.textContent = 'Link Tersalin! Tempel di Chrome / Safari';
          copyBtn.style.background = '#2E7D4F';
        }).catch(function () {
          window.prompt('Salin link ini lalu buka di Chrome / Safari:', curUrl);
        });
      } else {
        window.prompt('Salin link ini lalu buka di Chrome / Safari:', curUrl);
      }
    });

    actions.appendChild(copyBtn);
    banner.appendChild(title);
    banner.appendChild(desc);
    banner.appendChild(actions);

    if (targetEl && targetEl.parentNode) {
      targetEl.parentNode.insertBefore(banner, targetEl);
    } else if (document.body) {
      document.body.insertBefore(banner, document.body.firstChild);
    }
    return true;
  }

  var LARGE_TEXT_KEY = 'asdos_large_text_v1';
  var INAPP_DISMISS_KEY = 'asdos_inapp_banner_dismissed_v1';

  function injectA11yStylesheet() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('asdos-a11y-style')) return;
    var style = document.createElement('style');
    style.id = 'asdos-a11y-style';
    style.textContent = [
      'html.asdos-large-text {',
      '  --muted: #433A33 !important;',
      '  --asdos-nav-muted: #433A33 !important;',
      '}',
      'html.asdos-large-text body {',
      '  font-size: 18px !important;',
      '  line-height: 1.68 !important;',
      '}',
      'html.asdos-large-text p, html.asdos-large-text li, html.asdos-large-text small,',
      'html.asdos-large-text .muted, html.asdos-large-text .header-page-sub,',
      'html.asdos-large-text .acc-desc, html.asdos-large-text .card-desc,',
      'html.asdos-large-text .step-desc {',
      '  font-size: max(15px, 1.04em) !important;',
      '  color: #3E352E;',
      '}',
      'html.asdos-large-text button, html.asdos-large-text .btn,',
      'html.asdos-large-text input, html.asdos-large-text select {',
      '  min-height: 46px;',
      '}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(style);
  }

  function isLargeTextEnabled() {
    return safeStorageGet(LARGE_TEXT_KEY, '0') === '1';
  }

  function applyLargeTextState(enabled) {
    if (typeof document === 'undefined') return;
    injectA11yStylesheet();
    if (enabled) {
      document.documentElement.classList.add('asdos-large-text');
    } else {
      document.documentElement.classList.remove('asdos-large-text');
    }
    var btns = document.querySelectorAll('[data-asdos-a11y-toggle]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', enabled ? 'true' : 'false');
      btns[i].classList.toggle('active', Boolean(enabled));
      var lbl = btns[i].querySelector('[data-asdos-a11y-label]');
      if (lbl) {
        lbl.textContent = enabled ? 'Teks Besar (Aa+): Aktif' : 'Perbesar Teks (Aa+)';
      }
    }
  }

  function toggleLargeText(forceState) {
    var next = typeof forceState === 'boolean' ? forceState : !isLargeTextEnabled();
    safeStorageSet(LARGE_TEXT_KEY, next ? '1' : '0');
    applyLargeTextState(next);
    return next;
  }

  function initAccessibilityMode() {
    injectA11yStylesheet();
    applyLargeTextState(isLargeTextEnabled());
    return isLargeTextEnabled();
  }

  function isRestrictedInAppBrowser() {
    if (typeof navigator === 'undefined') return false;
    var ua = String(navigator.userAgent || '');
    return /WhatsApp|FBAN|FBAV|Instagram|Line|Musical_ly|BytedanceWebview|TikTok/i.test(ua);
  }

  function initInAppBrowserBanner() {
    if (typeof document === 'undefined') return false;
    if (!isRestrictedInAppBrowser()) return false;
    try {
      if (global.sessionStorage && global.sessionStorage.getItem(INAPP_DISMISS_KEY) === '1') {
        return false;
      }
    } catch (_) {}

    if (document.getElementById('asdosInAppBanner') || document.getElementById('asdosStorageBlockedBanner')) {
      return true;
    }

    var banner = document.createElement('div');
    banner.id = 'asdosInAppBanner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Info Buka di Browser Utama');
    banner.style.cssText = [
      'position:relative',
      'z-index:9999',
      'background:#FFF3BF',
      'color:#2A2420',
      'border-bottom:2px solid #E8A427',
      'padding:11px 16px',
      'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif',
      'font-size:13.5px',
      'line-height:1.45',
      'display:flex',
      'flex-wrap:wrap',
      'align-items:center',
      'justify-content:space-between',
      'gap:10px'
    ].join(';');

    var msg = document.createElement('div');
    msg.style.cssText = 'flex:1 1 220px;font-weight:600';
    msg.innerHTML =
      'Biar login awet &amp; tidak ulang-ulang, ketuk <strong>titik tiga (&#8942;)</strong> pojok kanan atas lalu pilih <strong>Buka di Chrome / Safari</strong>.';

    var actions = document.createElement('div');
    actions.style.cssText = 'display:flex;align-items:center;gap:8px;flex-shrink:0';

    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.textContent = 'Salin Link';
    copyBtn.style.cssText = 'background:#1F6B7A;color:#fff;border:0;border-radius:10px;padding:8px 12px;font-size:13px;font-weight:750;cursor:pointer;min-height:40px;font-family:inherit';
    copyBtn.addEventListener('click', function () {
      var url = String(global.location && global.location.href || '');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          copyBtn.textContent = 'Link Disalin!';
          setTimeout(function () { copyBtn.textContent = 'Salin Link'; }, 2000);
        }).catch(function () {
          window.prompt('Salin link kelas ini:', url);
        });
      } else {
        window.prompt('Salin link kelas ini:', url);
      }
    });

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Tutup pemberitahuan');
    closeBtn.textContent = 'Tutup';
    closeBtn.style.cssText = 'background:#fff;color:#2A2420;border:1.5px solid #D8C7B2;border-radius:10px;padding:8px 12px;font-size:13px;font-weight:750;cursor:pointer;min-height:40px;font-family:inherit';
    closeBtn.addEventListener('click', function () {
      if (banner.parentNode) banner.parentNode.removeChild(banner);
      try {
        if (global.sessionStorage) global.sessionStorage.setItem(INAPP_DISMISS_KEY, '1');
      } catch (_) {}
    });

    actions.appendChild(copyBtn);
    actions.appendChild(closeBtn);
    banner.appendChild(msg);
    banner.appendChild(actions);

    var mount = function () {
      if (document.body && !document.getElementById('asdosInAppBanner')) {
        document.body.insertBefore(banner, document.body.firstChild);
      }
    };
    if (document.body) mount();
    else document.addEventListener('DOMContentLoaded', mount);
    return true;
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        initAccessibilityMode();
      });
    } else {
      initAccessibilityMode();
    }
  }

  global.ASDOS_SEC = {
    escapeHtml: escapeHtml,
    safeHttpUrl: safeHttpUrl,
    sanitizeRichHtml: sanitizeRichHtml,
    safeCssBackground: safeCssBackground,
    sanitizeNextUrl: sanitizeNextUrl,
    isStorageAvailable: isStorageAvailable,
    safeStorageGet: safeStorageGet,
    safeStorageSet: safeStorageSet,
    safeStorageRemove: safeStorageRemove,
    showStorageBlockedBannerIfNeeded: showStorageBlockedBannerIfNeeded,
    isLargeTextEnabled: isLargeTextEnabled,
    toggleLargeText: toggleLargeText,
    initAccessibilityMode: initAccessibilityMode,
    isRestrictedInAppBrowser: isRestrictedInAppBrowser,
    initInAppBrowserBanner: initInAppBrowserBanner
  };
})(typeof window !== 'undefined' ? window : globalThis);
