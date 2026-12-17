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
    showStorageBlockedBannerIfNeeded: showStorageBlockedBannerIfNeeded
  };
})(typeof window !== 'undefined' ? window : globalThis);
