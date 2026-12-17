/**
 * ASDOS DIGITAL ACADEMY — SHARED PERSISTENT NAVIGATION (lms-nav.js)
 * Menyatukan Desktop Tab Bar, Mobile Floating Bottom Dock, Sidebar Menu,
 * Modal Program 7 Hari, dan Modal Bantuan & Kontak Mentor di semua halaman utama:
 * - dashboard.html (activeTab: 'belajar')
 * - asdos-prompt.html (activeTab: 'prompt')
 * - karya.html (activeTab: 'karya')
 */
(function () {
  'use strict';

  var ASDOS_CHECKOUT_URL = 'https://lynk.id/asdos.digital/k1k66ww0zg4p';

  var navState = {
    activeTab: 'belajar',
    initialized: false,
    dockVisible: true,
    onOpenLogin: null,
    onOpenReview: null,
    onReplayTour: null,
    onEditUsername: null,
    onLogout: null
  };

  function isMemberAuthenticated() {
    if (!window.LMS_DB || !window.LMS_DB.getCurrentStudent) return false;
    var st = window.LMS_DB.getCurrentStudent();
    if (!st || !st.email) return false;
    if (st.isWhitelisted === true) return true;
    if (window.LMS_DB.isEmailWhitelisted) return Boolean(window.LMS_DB.isEmailWhitelisted(st.email));
    return true;
  }

  var deferredPwaPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPwaPrompt = e;
  });

  function isStandalonePwa() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  }

  function escapeHtml(str) {
    if (window.ASDOS_SEC && typeof window.ASDOS_SEC.escapeHtml === 'function') {
      return window.ASDOS_SEC.escapeHtml(str);
    }
    return String(str || '').replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function isDeprecatedCustomGptLink(item) {
    if (!item) return false;
    var u = String(item.url || '').toLowerCase();
    var t = String(item.title || '').toLowerCase();
    return u.indexOf('chatgpt.com/g/') !== -1 || t.indexOf('custom gpt') !== -1;
  }

  function renderMentorCard(mentor, num) {
    if (!mentor) {
      mentor = {
        role: 'WhatsApp Mentor ' + num,
        name: 'Admin Mentor',
        phone: '081289795589',
        message: 'Halo Mentor, saya peserta Akademi Animasi Asdos...'
      };
    }
    var cleanPhone = (window.LMS_DB && window.LMS_DB.formatWhatsAppLink)
      ? window.LMS_DB.formatWhatsAppLink(mentor.phone, mentor.message)
      : ('https://wa.me/' + (mentor.phone || ''));
    return (
      '<a href="' + escapeHtml(cleanPhone) + '" target="_blank" rel="noopener noreferrer" class="mentor-compact-item">' +
        '<div class="m-compact-icon">' +
          '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20.52 3.48A11.93 11.93 0 0012.04 0C5.46 0 .1 5.36.1 11.94c0 2.1.55 4.16 1.6 5.97L0 24l6.26-1.64a11.9 11.9 0 005.78 1.48h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.19-3.47-8.42zM12.04 21.82c-1.78 0-3.52-.48-5.04-1.39l-.36-.21-3.72.98.99-3.63-.24-.38a9.92 9.92 0 01-1.52-5.25c0-5.48 4.46-9.94 9.95-9.94 2.65 0 5.15 1.03 7.03 2.91a9.88 9.88 0 012.91 7.03c0 5.49-4.46 9.94-9.96 9.94zm5.45-7.44c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.23-.65.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.68-1.64-.93-2.25-.24-.59-.49-.51-.68-.52-.18-.01-.38-.01-.58-.01s-.53.08-.8.38c-.28.3-1.05 1.03-1.05 2.51s1.08 2.91 1.23 3.11c.15.2 2.12 3.24 5.14 4.54.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35z"/></svg>' +
        '</div>' +
        '<div class="m-compact-info">' +
          '<strong>' + escapeHtml(mentor.role || ('WhatsApp Mentor ' + num)) + '</strong>' +
          '<small>' + escapeHtml(mentor.name || 'Admin Asdos') + ' &bull; ' + escapeHtml(mentor.phone || '') + '</small>' +
        '</div>' +
        '<span class="m-compact-arrow">&rarr;</span>' +
      '</a>'
    );
  }

  function renderAsdosCompactCard(item) {
    var itemName = item.title || item.name || 'Tool Asdos';
    var badgeText = item.badge || item.platform;
    var badgeHtml = badgeText ? ('<span class="acc-badge">' + escapeHtml(badgeText) + '</span>') : '';
    var descText = item.desc || item.url || '';
    var rawUrl = String(item.url || '#');
    var isLocal = rawUrl.indexOf('http') !== 0;
    var targetAttr = isLocal ? '' : ' target="_blank" rel="noopener noreferrer"';
    return (
      '<a href="' + escapeHtml(rawUrl) + '"' + targetAttr + ' class="asdos-compact-card">' +
        '<div class="acc-main">' +
          '<div class="acc-row">' +
            '<strong class="acc-title">' + escapeHtml(itemName) + '</strong>' +
            badgeHtml +
          '</div>' +
          '<div class="acc-desc">' + escapeHtml(descText) + '</div>' +
        '</div>' +
        '<span class="acc-arrow" aria-hidden="true">&rarr;</span>' +
      '</a>'
    );
  }

  function ensureShellContainers() {
    if (!document.getElementById('studentSidebarDrawer')) {
      var sbWrap = document.createElement('div');
      sbWrap.innerHTML =
        '<div class="sb-backdrop" id="studentSidebarBackdrop"></div>' +
        '<aside class="sb-drawer" id="studentSidebarDrawer" aria-label="Menu Navigasi Siswa" aria-hidden="true">' +
          '<div class="sb-head">' +
            '<div class="sb-brand">' +
              '<img src="asdos-square.png" alt="Asdos Digital">' +
              '<div class="sb-brand-texts">' +
                '<strong>Asdos Digital Academy</strong>' +
                '<span>Ruang Belajar Siswa</span>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="sb-close-btn" id="asdosSbCloseBtn" aria-label="Tutup menu">' +
              '<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
            '</button>' +
          '</div>' +
          '<div id="studentSidebarDynamicBody" style="display:flex;flex-direction:column;flex:1;min-height:0"></div>' +
        '</aside>';
      while (sbWrap.firstChild) document.body.appendChild(sbWrap.firstChild);
    }

    if (!document.getElementById('mobileBottomNav')) {
      var nav = document.createElement('nav');
      nav.className = 'mobile-bottom-nav' + (navState.dockVisible ? '' : ' d-none');
      nav.id = 'mobileBottomNav';
      nav.setAttribute('aria-label', 'Navigasi Menu Belajar');
      nav.innerHTML = buildBottomDockHtml();
      document.body.appendChild(nav);
    } else {
      var existingDock = document.getElementById('mobileBottomNav');
      existingDock.innerHTML = buildBottomDockHtml();
      existingDock.classList.toggle('d-none', !navState.dockVisible);
    }

    if (!document.getElementById('modal7Day')) {
      var m7 = document.createElement('div');
      m7.id = 'modal7Day';
      m7.className = 'asdos-shared-backdrop';
      m7.innerHTML =
        '<div class="asdos-shared-modal">' +
          '<div class="asdos-shared-modal-head">' +
            '<div>' +
              '<h3>Program Fundamental 7 Hari Animasi AI</h3>' +
              '<p style="margin:2px 0 0;font-size:13px;color:var(--asdos-nav-muted)">Selesaikan langkah bertahap untuk membuka sertifikat di Day 7</p>' +
            '</div>' +
            '<button type="button" class="asdos-shared-close" data-close-shared="modal7Day" aria-label="Tutup">' +
              '<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2.5" fill="none"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
            '</button>' +
          '</div>' +
          '<div id="modal7DayList"></div>' +
        '</div>';
      document.body.appendChild(m7);
    }

    if (!document.getElementById('modalMentorHelp')) {
      var mh = document.createElement('div');
      mh.id = 'modalMentorHelp';
      mh.className = 'asdos-shared-backdrop';
      mh.innerHTML =
        '<div class="asdos-shared-modal">' +
          '<div class="asdos-shared-modal-head">' +
            '<div>' +
              '<h3>Bantuan &amp; Kontak Mentor</h3>' +
              '<p style="margin:2px 0 0;font-size:13px;color:var(--asdos-nav-muted)">Pengumuman resmi, WhatsApp Mentor 1 &amp; 2, serta link praktik harian.</p>' +
            '</div>' +
            '<button type="button" class="asdos-shared-close" data-close-shared="modalMentorHelp" aria-label="Tutup">' +
              '<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2.5" fill="none"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
            '</button>' +
          '</div>' +
          '<div id="modalMentorHelpBody"></div>' +
        '</div>';
      document.body.appendChild(mh);
    }

    if (!document.getElementById('modalMemberPwa')) {
      var mp = document.createElement('div');
      mp.id = 'modalMemberPwa';
      mp.className = 'asdos-shared-backdrop';
      mp.innerHTML =
        '<div class="asdos-shared-modal" style="max-width:480px">' +
          '<div class="asdos-shared-modal-head">' +
            '<div>' +
              '<h3>Pasang Shortcut Kelas di HP</h3>' +
              '<p style="margin:2px 0 0;font-size:13px;color:var(--asdos-nav-muted)">Buka kelas langsung dari layar utama HP seperti aplikasi tanpa download di App Store / Play Store.</p>' +
            '</div>' +
            '<button type="button" class="asdos-shared-close" data-close-shared="modalMemberPwa" aria-label="Tutup">' +
              '<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2.5" fill="none"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
            '</button>' +
          '</div>' +
          '<div style="background:#FAF6EE;border:1.5px solid #E8DCCB;border-radius:14px;padding:13px 14px;margin-bottom:12px">' +
            '<div style="font-size:13.5px;font-weight:850;color:#164F5B;margin-bottom:6px">iPhone / iPad (Safari)</div>' +
            '<ol style="margin:0;padding-left:18px;font-size:13px;color:#2A2420;line-height:1.55">' +
              '<li>Pastikan membuka halaman kelas lewat browser <strong>Safari</strong>.</li>' +
              '<li>Ketuk tombol <strong>Bagikan (Share)</strong> ikon kotak + panah ke atas di bagian bawah layar.</li>' +
              '<li>Pilih <strong>Tambah ke Layar Utama (Add to Home Screen)</strong> lalu ketuk <strong>Tambah</strong>.</li>' +
            '</ol>' +
          '</div>' +
          '<div style="background:#F4F9F5;border:1.5px solid #C8E3CF;border-radius:14px;padding:13px 14px;margin-bottom:14px">' +
            '<div style="font-size:13.5px;font-weight:850;color:#226139;margin-bottom:6px">Android (Google Chrome)</div>' +
            '<ol style="margin:0;padding-left:18px;font-size:13px;color:#2A2420;line-height:1.55">' +
              '<li>Buka halaman kelas di <strong>Google Chrome</strong>.</li>' +
              '<li>Ketuk ikon titik tiga (<strong>&#8942;</strong>) di pojok kanan atas browser.</li>' +
              '<li>Pilih <strong>Tambahkan ke layar utama</strong> / <strong>Install aplikasi</strong>.</li>' +
            '</ol>' +
          '</div>' +
          '<button type="button" data-close-shared="modalMemberPwa" style="width:100%;padding:12px;border:0;border-radius:12px;background:#1F6B7A;color:#FFFFFF;font-size:14px;font-weight:850;cursor:pointer">Saya Mengerti</button>' +
        '</div>';
      document.body.appendChild(mp);
    }

    if (!document.getElementById('modalMemberUpgrade')) {
      var mu = document.createElement('div');
      mu.id = 'modalMemberUpgrade';
      mu.className = 'asdos-shared-backdrop';
      mu.innerHTML =
        '<div class="asdos-shared-modal" style="max-width:460px">' +
          '<div class="asdos-shared-modal-head" style="align-items:flex-start">' +
            '<div>' +
              '<span id="upgradeModalEyebrow" style="display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:850;letter-spacing:.5px;text-transform:uppercase;background:#FFF3BF;color:#7A4B00;border:1px solid #E8CF6A;padding:3px 9px;border-radius:999px;margin-bottom:6px">KHUSUS MEMBER KELAS</span>' +
              '<h3 id="upgradeModalTitle" style="margin:0;font-size:20px;line-height:1.25">Buka Akses Penuh Kelas Asdos</h3>' +
            '</div>' +
            '<button type="button" class="asdos-shared-close" data-close-shared="modalMemberUpgrade" aria-label="Tutup">' +
              '<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2.5" fill="none"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
            '</button>' +
          '</div>' +
          '<p id="upgradeModalDesc" style="margin:0 0 14px;font-size:13.5px;color:var(--asdos-nav-muted);line-height:1.55">Aktifkan akun member Anda untuk membuka seluruh materi belajar, salin semua prompt siap pakai, dan bertanya langsung ke Asdos AI.</p>' +
          '<div style="background:#FAF6EE;border:1.5px solid #E8DCCB;border-radius:14px;padding:12px 14px;margin-bottom:16px">' +
            '<div style="font-size:12px;font-weight:850;color:#164F5B;margin-bottom:8px">Yang Anda dapatkan di Akses Full (Bayar 1x Selamanya):</div>' +
            '<ul style="margin:0;padding-left:18px;font-size:13px;color:#2A2420;line-height:1.6">' +
              '<li><strong>Kurikulum Lengkap Day 1–7</strong> + seluruh modul praktik tambahan</li>' +
              '<li><strong>Asdos Prompt Unlimited</strong> — rakit &amp; salin prompt tinggal tempel</li>' +
              '<li><strong>Tanya Asdos AI 24 Jam</strong> — asisten belajar khusus animasi AI</li>' +
              '<li><strong>Grup WA &amp; Update Materi</strong> gratis tanpa biaya bulanan</li>' +
            '</ul>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:9px">' +
            '<a href="' + ASDOS_CHECKOUT_URL + '" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;gap:6px;width:100%;padding:13px 16px;border-radius:13px;background:#2E7D4F;color:#FFFFFF;font-size:14.5px;font-weight:850;text-decoration:none;box-shadow:0 4px 12px rgba(46,125,79,0.24)">' +
              '<span>Ambil Promo &amp; Akses Full (Lynk.id) &rarr;</span>' +
            '</a>' +
            '<button type="button" data-upgrade-login="1" style="width:100%;padding:11px 16px;border-radius:13px;border:1.5px solid #1F6B7A;background:#FFFFFF;color:#164F5B;font-size:13.5px;font-weight:850;cursor:pointer">' +
              'Sudah Beli? Login Member di Sini' +
            '</button>' +
            '<a href="v3.2/day1-v3.2.html" style="display:block;text-align:center;padding:6px;font-size:12.5px;font-weight:800;color:#5E544C;text-decoration:underline">' +
              'Atau Coba Materi Day 1 Gratis Dulu &rarr;' +
            '</a>' +
          '</div>' +
        '</div>';
      document.body.appendChild(mu);
    }
  }

  function buildBottomDockHtml() {
    var t = navState.activeTab;
    return (
      '<a href="dashboard.html" class="mobile-bottom-btn' + (t === 'belajar' ? ' active' : '') + '" data-nav-tab="belajar">' +
        '<svg viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/><path d="M6 10h10"/></svg>' +
        '<span>Belajar</span>' +
      '</a>' +
      '<a href="asdos-prompt.html" class="mobile-bottom-btn' + (t === 'prompt' ? ' active' : '') + '" data-nav-tab="prompt">' +
        '<svg viewBox="0 0 24 24"><path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="m3 21 9-9"/></svg>' +
        '<span>Asdos Prompt</span>' +
      '</a>' +
      '<a href="karya.html" class="mobile-bottom-btn' + (t === 'karya' ? ' active' : '') + '" data-nav-tab="karya">' +
        '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3"/><polygon points="10 9 15 12 10 15 10 9"/></svg>' +
        '<span>Karya</span>' +
      '</a>' +
      '<button type="button" class="mobile-bottom-btn" id="btnDockSidebarMenu" data-nav-action="sidebar" aria-label="Buka menu lengkap">' +
        '<svg viewBox="0 0 24 24" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>' +
        '<span>Menu</span>' +
      '</button>'
    );
  }

  function renderDesktopTabs(mountId) {
    var mount = document.getElementById(mountId || 'asdosDesktopTabsMount');
    if (!mount) return;
    var t = navState.activeTab;
    mount.innerHTML =
      '<div class="dash-tabs-nav" id="dashTabsNav" role="navigation" aria-label="Menu Utama Asdos">' +
        '<a href="dashboard.html" class="dash-tab-btn' + (t === 'belajar' ? ' active' : '') + '" data-nav-tab="belajar">' +
          '<svg viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/><path d="M6 10h10"/></svg>' +
          '<span>Belajar</span>' +
        '</a>' +
        '<a href="asdos-prompt.html" class="dash-tab-btn' + (t === 'prompt' ? ' active' : '') + '" id="deskTabStudioLink" data-nav-tab="prompt">' +
          '<svg viewBox="0 0 24 24"><path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="m3 21 9-9"/></svg>' +
          '<span>Asdos Prompt</span>' +
        '</a>' +
        '<a href="karya.html" class="dash-tab-btn' + (t === 'karya' ? ' active' : '') + '" id="deskTabKaryaLink" data-nav-tab="karya">' +
          '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3"/><polygon points="10 9 15 12 10 15 10 9"/></svg>' +
          '<span>Karya Member</span>' +
        '</a>' +
      '</div>';
  }

  function renderSidebar(studentOverride, levelOverride, overallOverride) {
    var body = document.getElementById('studentSidebarDynamicBody');
    if (!body) return;

    var student = studentOverride || (window.LMS_DB && window.LMS_DB.getCurrentStudent ? window.LMS_DB.getCurrentStudent() : null);
    var overall = overallOverride || (window.getOverallLmsProgress ? window.getOverallLmsProgress() : { completedDays: 0, percent: 0 });
    var levelInfo = levelOverride || (window.LMS_DB && window.LMS_DB.getStudentLevel ? window.LMS_DB.getStudentLevel(overall.completedDays || 0) : { levelNumber: 1 });

    var displayName = String(student ? (student.username || student.name || 'Peserta Asdos') : 'Mode Pratinjau (Tamu)');
    var initial = student ? (displayName.trim().charAt(0).toUpperCase() || 'A') : 'P';
    var subText = student
      ? ('Level ' + (levelInfo ? levelInfo.levelNumber : 1) + ' &bull; ' + (overall ? overall.percent : 0) + '% Tuntas')
      : 'Belum login &bull; Day 1 &amp; Karya terbuka';

    var t = navState.activeTab;
    var hasReview = typeof navState.onOpenReview === 'function';
    var hasTour = typeof navState.onReplayTour === 'function';
    var hasEditName = typeof navState.onEditUsername === 'function';

    body.innerHTML =
      '<div class="sb-student-box">' +
        '<div class="sb-student-ava">' + escapeHtml(initial) + '</div>' +
        '<div class="sb-student-info">' +
          '<strong>' + escapeHtml(displayName) + '</strong>' +
          '<span>' + subText + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="sb-scroll">' +
        '<div class="sb-group-label">Menu Utama</div>' +
        '<a class="sb-nav-item' + (t === 'belajar' ? ' active' : '') + '" href="dashboard.html">' +
          '<svg viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/><path d="M6 10h10"/></svg>' +
          '<span>Materi Belajar</span>' +
        '</a>' +
        '<a class="sb-nav-item' + (t === 'prompt' ? ' active' : '') + '" href="asdos-prompt.html">' +
          '<svg viewBox="0 0 24 24"><path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="m3 21 9-9"/></svg>' +
          '<span>Asdos Prompt</span>' +
        '</a>' +
        '<a class="sb-nav-item' + (t === 'karya' ? ' active' : '') + '" href="karya.html">' +
          '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3"/><polygon points="10 9 15 12 10 15 10 9"/></svg>' +
          '<span>Karya Member</span>' +
        '</a>' +
        '<a class="sb-nav-item' + (t === 'ai' ? ' active' : '') + '" href="asdos-ai.html">' +
          '<svg viewBox="0 0 24 24"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg>' +
          '<span>Tanya Asdos AI</span>' +
        '</a>' +
        '<div class="sb-group-label" style="margin-top:8px">Pintasan Cepat</div>' +
        '<button type="button" class="sb-nav-item" data-sb-action="7day">' +
          '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>' +
          '<span>Peta Program 7 Hari</span>' +
        '</button>' +
        '<a class="sb-nav-item" href="asdos-prompt.html?view=favs">' +
          '<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' +
          '<span>Prompt Favorit Saya</span>' +
        '</a>' +
        '<button type="button" class="sb-nav-item" data-sb-action="mentor">' +
          '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>' +
          '<span>Bantuan &amp; Kontak Mentor</span>' +
        '</button>' +
        (hasReview
          ? '<button type="button" class="sb-nav-item" data-sb-action="review"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span>Beri Ulasan &amp; Saran</span></button>'
          : '<a class="sb-nav-item" href="dashboard.html?ulasan=1"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span>Beri Ulasan &amp; Saran</span></a>'
        ) +
        (hasTour
          ? '<button type="button" class="sb-nav-item" id="btnSidebarTourReplay" data-sb-action="tour"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg><span>Panduan Fitur Kelas</span></button>'
          : ''
        ) +
        '<div class="sb-group-label" style="margin-top:8px">Akun &amp; Tampilan</div>' +
        '<button type="button" class="sb-nav-item' + ((window.ASDOS_SEC && window.ASDOS_SEC.isLargeTextEnabled && window.ASDOS_SEC.isLargeTextEnabled()) ? ' active' : '') + '" id="btnSidebarLargeText" data-sb-action="toggle-large-text" data-asdos-a11y-toggle="1" aria-pressed="' + ((window.ASDOS_SEC && window.ASDOS_SEC.isLargeTextEnabled && window.ASDOS_SEC.isLargeTextEnabled()) ? 'true' : 'false') + '">' +
          '<svg viewBox="0 0 24 24"><path d="M4 20L10 4l6 16"/><path d="M6.5 14h7"/><path d="M18 9v6"/><path d="M15 12h6"/></svg>' +
          '<span data-asdos-a11y-label="1">' + ((window.ASDOS_SEC && window.ASDOS_SEC.isLargeTextEnabled && window.ASDOS_SEC.isLargeTextEnabled()) ? 'Teks Besar (Aa+): Aktif' : 'Perbesar Teks (Aa+)') + '</span>' +
        '</button>' +
        (student && hasEditName
          ? '<button type="button" class="sb-nav-item" data-sb-action="editname"><svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg><span>Ganti Nama Publik</span></button>'
          : ''
        ) +
        '<a class="sb-nav-item" href="index.html">' +
          '<svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>' +
          '<span>Halaman Depan Kelas</span>' +
        '</a>' +
      '</div>' +
      '<div class="sb-footer">' +
        (!isStandalonePwa()
          ? '<button type="button" class="sb-nav-item" id="btnSidebarInstallPwa" data-sb-action="install-pwa"><svg viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg><span>Pasang Shortcut di HP</span></button>'
          : ''
        ) +
        (student
          ? '<button type="button" class="sb-nav-item danger" data-sb-action="logout"><svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg><span>Keluar Akun</span></button>'
          : '<button type="button" class="sb-nav-item active" data-sb-action="login"><svg viewBox="0 0 24 24"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg><span>Masuk Akun Member</span></button>' +
            '<a class="sb-nav-item" href="' + ASDOS_CHECKOUT_URL + '" target="_blank" rel="noopener" style="color:#226139;font-weight:850"><svg viewBox="0 0 24 24" style="stroke:#226139"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><span>Beli Akses Full &rarr;</span></a>'
        ) +
      '</div>';
  }

  function openSidebar() {
    var backdrop = document.getElementById('studentSidebarBackdrop');
    var drawer = document.getElementById('studentSidebarDrawer');
    var btn = document.getElementById('btnSidebarToggle');
    renderSidebar();
    if (backdrop) backdrop.classList.add('open');
    if (drawer) {
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
    }
    if (btn) btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    var backdrop = document.getElementById('studentSidebarBackdrop');
    var drawer = document.getElementById('studentSidebarDrawer');
    var btn = document.getElementById('btnSidebarToggle');
    if (backdrop) backdrop.classList.remove('open');
    if (drawer) {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (!document.querySelector('.modal-backdrop.open, .asdos-shared-backdrop.open')) {
      document.body.style.overflow = '';
    }
  }

  function toggleSidebar() {
    var drawer = document.getElementById('studentSidebarDrawer');
    if (drawer && drawer.classList.contains('open')) {
      closeSidebar();
    } else {
      openSidebar();
    }
  }

  function openModal7Day() {
    var modal = document.getElementById('modal7Day');
    var container = document.getElementById('modal7DayList');
    if (!modal || !container) return;

    var cur = window.ASDOS_CURRICULUM || [
      { day: 1, title: 'Kenalan dengan Flow', desc: 'Gambar & edit kucing pertama', url: 'v3.2/day1-v3.2.html', steps: 4 },
      { day: 2, title: 'Bikin Character Sheet', desc: 'Karakter konsisten multi-view', url: 'v3.2/day2-v3.2.html', steps: 4 },
      { day: 3, title: 'Gabungkan Dua Referensi', desc: 'Gambar + karakter jadi video', url: 'v3.2/day3-v3.2.html', steps: 4 },
      { day: 4, title: 'Video Fakta Unik', desc: 'Skrip ChatGPT & 3 adegan Flow', url: 'v3.2/day4-v3.2.html', steps: 5 },
      { day: 5, title: 'Voice Over & Dialog AI', desc: 'Audio narasi natural AI Studio', url: 'v3.2/day5-v3.2.html', steps: 3 },
      { day: 6, title: 'Edit Video di Canva', desc: 'Susun klip, audio & export MP4', url: 'v3.2/day6-v3.2.html', steps: 5 },
      { day: 7, title: 'Panggung Karya & Kelulusan', desc: 'Kartu prestasi IG & langkah baru', url: 'v3.2/day7-v3.2.html', steps: 4 }
    ];
    var progress = window.getLmsProgress ? window.getLmsProgress() : {};
    var isAuthedMember = isMemberAuthenticated();

    container.innerHTML = cur.map(function (item) {
      var isDone = window.isDayCompleted ? window.isDayCompleted(item.day) : false;
      var arr = progress['day' + item.day] || [];
      var count = Array.isArray(arr) ? arr.filter(Boolean).length : 0;
      var isLocked = item.day > 1 && !isAuthedMember;
      var statusPill = '';
      if (isLocked) {
        statusPill = '<span style="font-size:12px;font-weight:800;color:#7A4B00;background:#FFF3BF;border:1px solid #E8CF6A;padding:3px 9px;border-radius:999px;display:inline-flex;align-items:center;gap:4px;white-space:nowrap"><svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.4" fill="none"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg><span>Member</span></span>';
      } else if (isDone) {
        statusPill = '<span style="font-size:13px;font-weight:800;color:var(--asdos-nav-go);display:inline-flex;align-items:center;gap:4px"><svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="3" fill="none"><polyline points="20 6 9 17 4 12"/></svg><span>Selesai</span></span>';
      } else if (count > 0) {
        statusPill = '<span style="font-size:13px;font-weight:800;color:var(--asdos-nav-brand)">' + count + '/' + item.steps + '</span>';
      } else if (item.day === 1 && !isAuthedMember) {
        statusPill = '<span style="font-size:12px;font-weight:850;color:#226139;background:#E6F4E4;border:1px solid #A7F3D0;padding:3px 9px;border-radius:999px;white-space:nowrap">Coba Gratis &rarr;</span>';
      } else {
        statusPill = '<span style="font-size:13px;font-weight:800;color:var(--asdos-nav-muted)">Mulai &rarr;</span>';
      }
      if (isLocked) {
        return (
          '<button type="button" class="asdos-lesson-row" data-locked-day="' + item.day + '" data-locked-title="Day ' + item.day + ' - ' + escapeHtml(item.title) + '" style="width:100%;text-align:left;cursor:pointer;opacity:0.9">' +
            '<div>' +
              '<strong style="display:block;font-size:14.5px;color:var(--asdos-nav-ink)">Day ' + item.day + ' - ' + escapeHtml(item.title) + '</strong>' +
              '<small style="color:var(--asdos-nav-muted);font-size:12.5px">' + escapeHtml(item.desc) + '</small>' +
            '</div>' +
            statusPill +
          '</button>'
        );
      }
      return (
        '<a href="' + escapeHtml(item.url) + '" class="asdos-lesson-row' + (isDone ? ' done' : '') + '">' +
          '<div>' +
            '<strong style="display:block;font-size:14.5px;color:var(--asdos-nav-ink)">Day ' + item.day + ' - ' + escapeHtml(item.title) + '</strong>' +
            '<small style="color:var(--asdos-nav-muted);font-size:12.5px">' + escapeHtml(item.desc) + '</small>' +
          '</div>' +
          statusPill +
        '</a>'
      );
    }).join('');

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal7Day() {
    var modal = document.getElementById('modal7Day');
    if (modal) modal.classList.remove('open');
    if (!document.querySelector('.modal-backdrop.open, .asdos-shared-backdrop.open')) {
      document.body.style.overflow = '';
    }
  }

  function openMentorHelpModal() {
    var modal = document.getElementById('modalMentorHelp');
    var body = document.getElementById('modalMentorHelpBody');
    if (!modal || !body) return;

    var infoSettings = (window.LMS_DB && window.LMS_DB.getInfoSettings) ? window.LMS_DB.getInfoSettings() : {};
    var announcements = Array.isArray(infoSettings.announcements) ? infoSettings.announcements : [];
    var importantLinks = (Array.isArray(infoSettings.importantLinks) ? infoSettings.importantLinks : [])
      .filter(function (link) { return !isDeprecatedCustomGptLink(link); });
    var cleanTools = (Array.isArray(infoSettings.toolsAsdos) ? infoSettings.toolsAsdos : [])
      .filter(function (tool) { return !isDeprecatedCustomGptLink(tool); });

    body.innerHTML =
      '<div class="mentor-help-section">' +
        '<h4>WhatsApp Mentor (Bantuan Login &amp; Kredit Flow)</h4>' +
        '<div class="mentors-compact-group">' +
          renderMentorCard(infoSettings.mentor1, 1) +
          renderMentorCard(infoSettings.mentor2, 2) +
        '</div>' +
      '</div>' +
      (announcements.length > 0
        ? '<div class="mentor-help-section">' +
            '<h4>Informasi Penting Pengajar</h4>' +
            '<ol class="info-announcement-list">' + announcements.map(function (txt) { return '<li>' + escapeHtml(txt) + '</li>'; }).join('') + '</ol>' +
          '</div>'
        : '') +
      '<div class="mentor-help-section">' +
        '<h4>Alat Utama Kelas Asdos</h4>' +
        '<div class="asdos-compact-grid">' +
          renderAsdosCompactCard({ title: 'Asdos Prompt', desc: 'Pengganti Custom GPT — rakit & salin prompt siap tempel', url: 'asdos-prompt.html' }) +
          renderAsdosCompactCard({ title: 'Tanya Asdos AI', desc: 'Asisten AI 24 jam khusus materi animasi AI Asdos', url: 'asdos-ai.html' }) +
          cleanTools.map(renderAsdosCompactCard).join('') +
        '</div>' +
      '</div>' +
      (importantLinks.length > 0
        ? '<div class="mentor-help-section">' +
            '<h4>Link Penting Praktik</h4>' +
            '<div class="asdos-compact-grid">' +
              importantLinks.map(renderAsdosCompactCard).join('') +
            '</div>' +
          '</div>'
        : '');

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMentorHelpModal() {
    var modal = document.getElementById('modalMentorHelp');
    if (modal) modal.classList.remove('open');
    if (!document.querySelector('.modal-backdrop.open, .asdos-shared-backdrop.open')) {
      document.body.style.overflow = '';
    }
  }

  function openMemberUpgradeModal(opts) {
    opts = opts || {};
    ensureShellContainers();
    var modal = document.getElementById('modalMemberUpgrade');
    if (!modal) return;
    var eyebrowEl = document.getElementById('upgradeModalEyebrow');
    var titleEl = document.getElementById('upgradeModalTitle');
    var descEl = document.getElementById('upgradeModalDesc');
    if (eyebrowEl) eyebrowEl.textContent = opts.eyebrow || 'KHUSUS MEMBER KELAS';
    if (titleEl) titleEl.textContent = opts.title || 'Buka Akses Penuh Kelas Asdos';
    if (descEl) {
      descEl.textContent = opts.desc || 'Aktifkan akun member Anda untuk membuka seluruh materi belajar, salin semua prompt siap pakai, dan bertanya langsung ke Asdos AI.';
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMemberUpgradeModal() {
    var modal = document.getElementById('modalMemberUpgrade');
    if (modal) modal.classList.remove('open');
    if (!document.querySelector('.modal-backdrop.open, .asdos-shared-backdrop.open')) {
      document.body.style.overflow = '';
    }
  }

  function openMemberPwaModal() {
    var modal = document.getElementById('modalMemberPwa');
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeMemberPwaModal() {
    var modal = document.getElementById('modalMemberPwa');
    if (modal) modal.classList.remove('open');
    if (!document.querySelector('.modal-backdrop.open, .asdos-shared-backdrop.open')) {
      document.body.style.overflow = '';
    }
  }

  function triggerMemberPwaInstall() {
    if (deferredPwaPrompt && typeof deferredPwaPrompt.prompt === 'function') {
      try {
        var promptRes = deferredPwaPrompt.prompt();
        if (promptRes && typeof promptRes.catch === 'function') {
          promptRes.catch(function () {
            deferredPwaPrompt = null;
            openMemberPwaModal();
          });
        }
        if (deferredPwaPrompt.userChoice && typeof deferredPwaPrompt.userChoice.then === 'function') {
          deferredPwaPrompt.userChoice.then(function () {
            deferredPwaPrompt = null;
          }, function () {
            deferredPwaPrompt = null;
          });
        } else {
          deferredPwaPrompt = null;
        }
        return;
      } catch (err) {
        deferredPwaPrompt = null;
      }
    }
    openMemberPwaModal();
  }

  function bindGlobalEvents() {
    if (navState.initialized) return;
    navState.initialized = true;

    document.addEventListener('click', function (e) {
      var dockMenuBtn = e.target.closest('#btnDockSidebarMenu');
      if (dockMenuBtn) {
        toggleSidebar();
        return;
      }

      if (e.target && e.target.id === 'studentSidebarBackdrop') {
        closeSidebar();
        return;
      }

      var closeSbBtn = e.target.closest('#asdosSbCloseBtn');
      if (closeSbBtn) {
        closeSidebar();
        return;
      }

      var closeShared = e.target.closest('[data-close-shared]');
      if (closeShared) {
        var targetId = closeShared.getAttribute('data-close-shared');
        if (targetId === 'modal7Day') closeModal7Day();
        if (targetId === 'modalMentorHelp') closeMentorHelpModal();
        if (targetId === 'modalMemberPwa') closeMemberPwaModal();
        if (targetId === 'modalMemberUpgrade') closeMemberUpgradeModal();
        return;
      }

      if (e.target && e.target.classList && e.target.classList.contains('asdos-shared-backdrop')) {
        if (e.target.id === 'modal7Day') closeModal7Day();
        if (e.target.id === 'modalMentorHelp') closeMentorHelpModal();
        if (e.target.id === 'modalMemberPwa') closeMemberPwaModal();
        if (e.target.id === 'modalMemberUpgrade') closeMemberUpgradeModal();
        return;
      }

      var lockedDayBtn = e.target.closest('[data-locked-day]');
      if (lockedDayBtn) {
        closeModal7Day();
        var lTitle = lockedDayBtn.getAttribute('data-locked-title') || 'Materi Program 7 Hari';
        openMemberUpgradeModal({
          title: 'Buka ' + lTitle,
          desc: 'Materi Day 1 terbuka gratis untuk Anda coba! Untuk membuka Day 2 sampai Day 7 beserta seluruh modul tambahan, silakan login atau ambil akses full.'
        });
        return;
      }

      var upgradeLoginBtn = e.target.closest('[data-upgrade-login]');
      if (upgradeLoginBtn) {
        closeMemberUpgradeModal();
        if (typeof navState.onOpenLogin === 'function') {
          navState.onOpenLogin('email');
        } else {
          var pageFile = (window.location.pathname.split('/').pop() || 'dashboard.html');
          window.location.href = (pageFile && pageFile !== 'dashboard.html' && pageFile !== 'login.html')
            ? ('login.html?next=' + encodeURIComponent(pageFile))
            : 'login.html';
        }
        return;
      }

      var sbAction = e.target.closest('[data-sb-action]');
      if (sbAction) {
        var act = sbAction.getAttribute('data-sb-action');
        if (act === 'toggle-large-text') {
          if (window.ASDOS_SEC && typeof window.ASDOS_SEC.toggleLargeText === 'function') {
            var isOn = window.ASDOS_SEC.toggleLargeText();
            if (typeof window.showToast === 'function') {
              window.showToast(isOn ? 'Mode Teks Besar (Aa+) diaktifkan.' : 'Ukuran teks kembali normal.');
            }
          }
          return;
        }
        closeSidebar();
        if (act === '7day') openModal7Day();
        else if (act === 'mentor') openMentorHelpModal();
        else if (act === 'install-pwa') triggerMemberPwaInstall();
        else if (act === 'login') {
          if (typeof navState.onOpenLogin === 'function') {
            navState.onOpenLogin('email');
          } else {
            var sbPageFile = (window.location.pathname.split('/').pop() || 'dashboard.html');
            window.location.href = (sbPageFile && sbPageFile !== 'dashboard.html' && sbPageFile !== 'login.html')
              ? ('login.html?next=' + encodeURIComponent(sbPageFile))
              : 'login.html';
          }
        }
        else if (act === 'review' && typeof navState.onOpenReview === 'function') navState.onOpenReview('sidebar');
        else if (act === 'tour' && typeof navState.onReplayTour === 'function') navState.onReplayTour(true);
        else if (act === 'editname' && typeof navState.onEditUsername === 'function') navState.onEditUsername();
        else if (act === 'logout') {
          if (typeof navState.onLogout === 'function') {
            navState.onLogout();
          } else if (window.LMS_DB && window.LMS_DB.logoutStudent) {
            if (confirm('Keluar dari ruang belajar? Sesi perangkat ini akan dinonaktifkan.')) {
              window.LMS_DB.logoutStudent().then(function () {
                window.location.href = 'dashboard.html';
              });
            }
          }
        }
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeSidebar();
        closeModal7Day();
        closeMentorHelpModal();
        closeMemberPwaModal();
        closeMemberUpgradeModal();
      }
    });
  }

  function setDockVisible(isVisible) {
    navState.dockVisible = Boolean(isVisible);
    var dock = document.getElementById('mobileBottomNav');
    if (dock) {
      dock.classList.toggle('d-none', !navState.dockVisible);
    }
  }

  function scheduleSiblingPrefetch() {
    if (!document.head || document.head.dataset.asdosPrefetched === '1') return;
    document.head.dataset.asdosPrefetched = '1';
    var pages = ['dashboard.html', 'asdos-prompt.html', 'karya.html'];
    var run = function () {
      pages.forEach(function (href) {
        try {
          var link = document.createElement('link');
          link.rel = 'prefetch';
          link.href = href;
          link.as = 'document';
          document.head.appendChild(link);
        } catch (e) {}
      });
    };
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(run, { timeout: 1200 });
    } else {
      setTimeout(run, 400);
    }
  }

  function init(opts) {
    opts = opts || {};
    navState.activeTab = opts.activeTab || 'belajar';
    if (typeof opts.dockVisible === 'boolean') navState.dockVisible = opts.dockVisible;
    if (opts.onOpenLogin) navState.onOpenLogin = opts.onOpenLogin;
    if (opts.onOpenReview) navState.onOpenReview = opts.onOpenReview;
    if (opts.onReplayTour) navState.onReplayTour = opts.onReplayTour;
    if (opts.onEditUsername) navState.onEditUsername = opts.onEditUsername;
    if (opts.onLogout) navState.onLogout = opts.onLogout;

    ensureShellContainers();
    setDockVisible(navState.dockVisible);
    bindGlobalEvents();
    renderDesktopTabs(opts.desktopMountId || 'asdosDesktopTabsMount');
    renderSidebar();
    scheduleSiblingPrefetch();
    if (window.ASDOS_SEC) {
      if (typeof window.ASDOS_SEC.initAccessibilityMode === 'function') {
        window.ASDOS_SEC.initAccessibilityMode();
      }
      if (typeof window.ASDOS_SEC.initInAppBrowserBanner === 'function') {
        window.ASDOS_SEC.initInAppBrowserBanner();
      }
    }
  }

  window.ASDOS_NAV = {
    init: init,
    setDockVisible: setDockVisible,
    renderDesktopTabs: renderDesktopTabs,
    renderSidebar: renderSidebar,
    renderMentorCard: renderMentorCard,
    renderAsdosCompactCard: renderAsdosCompactCard,
    openSidebar: openSidebar,
    closeSidebar: closeSidebar,
    toggleSidebar: toggleSidebar,
    openModal7Day: openModal7Day,
    closeModal7Day: closeModal7Day,
    openMentorHelpModal: openMentorHelpModal,
    closeMentorHelpModal: closeMentorHelpModal,
    openMemberUpgradeModal: openMemberUpgradeModal,
    closeMemberUpgradeModal: closeMemberUpgradeModal,
    isMemberAuthenticated: isMemberAuthenticated,
    CHECKOUT_URL: ASDOS_CHECKOUT_URL
  };

  // Global aliases agar kompatibel dengan event handler lama
  window.openStudentSidebar = openSidebar;
  window.closeStudentSidebar = closeSidebar;
  window.toggleStudentSidebar = toggleSidebar;
  window.openModal7Day = openModal7Day;
  window.closeModal7Day = closeModal7Day;
  window.openMentorHelpModal = openMentorHelpModal;
  window.closeMentorHelpModal = closeMentorHelpModal;
  window.renderStudentSidebarContent = renderSidebar;
})();
