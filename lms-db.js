/**
 * ASDOS DIGITAL ACADEMY — LMS DATA & WHITELIST ENGINE (V2.0)
 * Handles:
 * 1. Whitelist Verification for Lynk.id Buyer Emails
 * 2. Student Authentication & Dynamic Level Progression
 * 3. Course Modules (Fundamental 7 Hari as 1 Unified Track + Additional Modules)
 * 4. Notion-style Info, Tools & Prompt Bank Management
 * 5. Cloud Database (Supabase) Adapter & Backup Export/Import
 */

(function(window) {
  'use strict';

  // Storage Keys
  const KEY_WHITELIST = 'asdos_lms_whitelist_v1';
  const KEY_SESSION = 'asdos_lms_student_session_v1';
  const KEY_COURSES = 'asdos_lms_courses_v3';
  const KEY_INFO = 'asdos_lms_info_settings_v2';
  const KEY_PROMPTS = 'asdos_lms_prompts_v1';
  const KEY_PROMPT_CATEGORIES = 'asdos_lms_prompt_categories_v1';
  const KEY_HALL_OF_FAME = 'asdos_lms_hall_of_fame_v1';
  const KEY_SUPABASE = 'asdos_lms_supabase_config_v1';
  const DEFAULT_PROMPT_CATEGORIES = [
    'Gaya Animasi',
    'Prompt Video',
    'Prompt Revisi',
    'Karakter & Skrip',
    'Affiliate & UMKM',
    'Cerita & Keluarga',
    'Komedi & Hiburan',
    'Dakwah & Renungan',
    'Edukasi & Pengetahuan',
    'Podcast & Interaksi',
    'Voice Over / Audio',
    'Lainnya'
  ];
  const KEY_DEVICE_TOKEN = 'asdos_lms_device_token_v1';
  const KEY_SESSION_FALLBACK = 'asdos_lms_student_session_fallback_v1';
  const KEY_STUDENT_JWT = 'asdos_lms_student_jwt_v1';
  const KEY_STUDENT_JWT_FALLBACK = 'asdos_lms_student_jwt_fb_v1';
  const KEY_ADMIN_AUTH = 'asdos_admin_jwt_v1';
  const KEY_ADMIN_SESSION = 'asdos_admin_session_v1';
  const KEY_ADMIN_TRUST = 'asdos_admin_trusted_device_v1';

  // Default Seed Whitelist kosong di sisi klien (whitelist asli hanya di Supabase)
  const DEFAULT_WHITELIST = [];

  // Default Seed Info & Tools Asdos (Sesuai Database Notion Akademi Animasi Asdos)
  const DEFAULT_INFO = {
    announcements: [
      'Untuk membeli 1000 Flow Credit/Bulan silahkan hubungi Admin Haniyo (081289795589)',
      'Untuk Program Affiliate Akademi Animasi Asdos silahkan hubungi Admin Haniyo (081289795589)'
    ],
    mentor1: {
      name: 'Admin Haniyo',
      phone: '081289795589',
      role: 'WhatsApp Mentor 1 (Flow Credit & Materi Belajar)',
      message: 'Halo Mentor Haniyo, saya peserta Akademi Animasi Asdos ingin bertanya seputar Flow Credit dan materi belajar...'
    },
    mentor2: {
      name: 'Admin Hamisesa',
      phone: '081289795589',
      role: 'WhatsApp Mentor 2 (Program Affiliate & Komunitas)',
      message: 'Halo Mentor Hamisesa, saya peserta Akademi Animasi Asdos ingin bertanya seputar Program Affiliate...'
    },
    importantLinks: [
      {
        title: 'Google Flow (Generator Gambar & Video)',
        desc: 'labs.google/fx/tools/flow',
        url: 'https://labs.google/fx/tools/flow',
        platform: 'Google Labs',
        badge: 'Google Labs'
      },
      {
        title: 'Google AI Studio (Voice Over)',
        desc: 'aistudio.google.com/generate-speech',
        url: 'https://aistudio.google.com/generate-speech',
        platform: 'Voice Studio',
        badge: 'Google Audio'
      },
      {
        title: 'Leonardo.AI',
        desc: 'Platform generator alternatif untuk visual dan aset gerak',
        url: 'https://leonardo.ai/',
        platform: 'Leonardo AI',
        badge: 'AI Generator'
      },
      {
        title: 'Figma AI Weave',
        desc: 'Alat bantu visual layout dan perancangan storyboard',
        url: 'https://weave.figma.com/',
        platform: 'Figma',
        badge: 'Design Layout'
      },
      {
        title: 'Firefox Relay',
        desc: 'Pembuat email sementara untuk testing akun',
        url: 'https://relay.firefox.com/',
        platform: 'Umum',
        badge: 'Privasi Akun'
      }
    ],
    toolsAsdos: [
      {
        name: 'Asdos Fakta Unik (Gemini)',
        desc: 'Gemini Gem generator topik fakta unik otomatis',
        url: 'https://gemini.google.com/gem/12VPsc6TiZUe32hk7rYj4bVVtRLjAhTfw?usp=sharing',
        platform: 'Gemini',
        badge: 'Gemini Gem'
      },
      {
        name: 'Asdos Fakta Unik GPT (ChatGPT)',
        desc: 'Custom GPT pembuat skrip 3 adegan terstruktur',
        url: 'https://chatgpt.com/g/g-6a2018b9bbf8819197fc5ecc837a99d6-asdos-fakta-unik',
        platform: 'ChatGPT',
        badge: 'Custom GPT'
      },
      {
        name: 'Asdos Design',
        desc: 'Panduan visual, palet warna, dan aset desain',
        url: 'https://gemini.google.com/gem/1boLNPNZyXk_QMPV_MVNSzQ5ECg6uf5KM?usp=sharing',
        platform: 'Gemini',
        badge: 'Gemini Gem'
      },
      {
        name: 'Asdos Object Talk',
        desc: 'Generator animasi benda mati berbicara',
        url: 'https://chatgpt.com/g/g-6a2014888bc88191961fbe2e19ba5544-asdos-object-talk',
        platform: 'ChatGPT',
        badge: 'Custom GPT'
      },
      {
        name: 'Asdos Cerita',
        desc: 'Penyusun narasi dongeng & dialog karakter',
        url: 'https://chatgpt.com/g/g-6a1f84d222d881918f218e22f5984311-asdos-cerita',
        platform: 'ChatGPT',
        badge: 'Custom GPT'
      },
      {
        name: 'Asdos Affiliate GPT',
        desc: 'Generator storyboard video promosi & UGC',
        url: 'https://chatgpt.com/g/g-6a20679037848191a01befec4b0e6e8d-asdos-affiliate-ugc',
        platform: 'ChatGPT',
        badge: 'Custom GPT'
      },
      {
        name: 'Asdos Video Edukasi',
        desc: 'Formula skrip konten pengetahuan & edukasi',
        url: 'https://chatgpt.com/g/g-6a35126955948191ab28a9f7283eedd4-asdos-video-edukasi',
        platform: 'ChatGPT',
        badge: 'Custom GPT'
      },
      {
        name: 'Asdos Podcast',
        desc: 'Generator konsep percakapan & podcast 2 arah',
        url: 'https://chatgpt.com/g/g-6a23d5cef6948191a91a7ce570e58e5b-asdos-podcast',
        platform: 'ChatGPT',
        badge: 'Custom GPT'
      },
      {
        name: 'Asdos Iklan 1.5 (Gemini)',
        desc: 'Penyusun panel storyboard iklan komersial',
        url: 'https://gemini.google.com/gem/1BGY1PuBHfHl80Uy_lRZ9vAzidZ3hLtbi?usp=sharing',
        platform: 'Gemini',
        badge: 'Gemini Gem'
      }
    ]
  };

  // Default Seed Prompts Bank (Untuk Tab "Prompt" di Dashboard Siswa)
  const DEFAULT_PROMPTS = [
    {
      id: 'prompt-1',
      title: 'Prompt Day 1 — Gambar Kucing di Taman (Rasio 9:16)',
      targetTool: 'Google Flow',
      isHidden: true,
      description: 'Gunakan ini di Google Flow untuk membuat gambar pertama yang tajam dan nyaman di layar HP.',
      promptText: 'Seekor kucing oren duduk santai di taman kecil penuh bunga warna-warni. Cahaya matahari pagi yang hangat, warna cerah dan bersih, gaya animasi 3D lembut, rasio vertikal 9:16, resolusi tinggi.'
    },
    {
      id: 'prompt-2',
      title: 'Prompt Day 2 — Karakter Konsisten (Character Sheet 3 Sudut)',
      targetTool: 'Google Flow',
      isHidden: true,
      description: 'Format acuan paten agar tokoh animasi tidak berubah bentuk wajahnya di setiap adegan.',
      promptText: 'Professional 3D character turnaround sheet of an Indonesian boy named Budi, 9 years old, wearing green t-shirt and dark jeans. Showing 3 angles: front view, side view, and 3/4 view. Clean white studio background, neutral lighting, consistent proportions, high resolution, 9:16.'
    },
    {
      id: 'prompt-3',
      title: 'Prompt Day 4 — Skrip Fakta Unik 3 Adegan (ChatGPT)',
      targetTool: 'ChatGPT',
      isHidden: true,
      description: 'Kirimkan perintah ini ke ChatGPT untuk merumuskan fakta menarik + prompt visual Flow sekaligus.',
      promptText: 'Tolong buatkan 1 skrip video fakta unik tentang lebah madu yang terdiri dari 3 adegan pendek (masing-masing 3-4 detik). Untuk tiap adegan, sertakan: 1 kalimat narasi suara dan 1 deskripsi prompt visual dalam bahasa Inggris untuk dibuat di Flow dengan format vertikal 9:16.'
    },
    {
      id: 'prompt-4',
      title: 'Prompt Day 7 — Formula Eksplorasi Karya Lanjutan',
      targetTool: 'Flow & ChatGPT',
      isHidden: true,
      description: 'Rumus membuat tema animasi baru setelah menyelesaikan kelas fundamental 7 hari.',
      promptText: '[Subjek Karakter] + [Aktivitas Utama] + [Latar Tempat & Suasana] + [Pencahayaan & Warna] + [Gaya Visual 3D Halus] + [Format 9:16]'
    }
  ];

  // Default Categories & Modules (Sesuai Kurikulum Akademi Animasi Asdos)
  const DEFAULT_MODULE_CATEGORIES = [
    {
      categoryTitle: 'Fundamental Animasi AI',
      categorySubtitle: 'Fondasi wajib: ikuti langkah demi langkah untuk membuat karya pertama',
      cards: [
        {
          id: 'card-7hari',
          title: '7 Hari Belajar Animasi AI',
          badge: 'Program Inti (7 Hari)',
          desc: 'Program fundamental terstruktur dari membuat gambar karakter, video gerak di Flow, voice over AI, hingga panggung kelulusan.',
          thumbnail: 'banner-2.jpg',
          type: 'core_7day',
          url: 'v3.2/day1-v3.2.html',
          isFree: false
        },
        {
          id: 'card-character-sheet',
          title: 'Tutorial Lengkap Character Sheet',
          badge: 'Pendalaman Fundamental',
          desc: 'Panduan membuat lembar karakter konsisten 3 sudut pandang (depan, close-up dada, belakang) dengan rumus paten studio.',
          thumbnail: 'cs-thumbnail.jpeg',
          type: 'interactive_module',
          url: 'module.html?id=card-character-sheet',
          isFree: false
        },
        {
          id: 'card-perkenalan',
          title: 'Video Perkenalan & Orientasi',
          badge: 'Video Orientasi',
          desc: 'Selamat datang di Akademi Animasi Asdos. Pahami alur belajar santai, fokus buat karakter kucing dulu sebelum proyek kompleks.',
          thumbnail: 'asdos-square.png',
          type: 'interactive_module',
          videoUrl: 'https://www.youtube-nocookie.com/embed/y7uuQRH_aCw?rel=0&playsinline=1',
          url: 'module.html?id=card-perkenalan',
          isFree: true
        },
        {
          id: 'card-alur',
          title: 'Alur Membuat Animasi AI (Berlaku Universal)',
          badge: 'Konsep Mindset',
          desc: 'Mindset alur produksi standar: dari ide cerita, karakter acuan, render klip gerak, hingga editing audio akhir.',
          thumbnail: 'banner-2.jpg',
          type: 'interactive_module',
          videoUrl: 'https://www.youtube-nocookie.com/embed/EU0-LG3zQXE?rel=0&playsinline=1',
          url: 'module.html?id=card-alur',
          isFree: true
        }
      ]
    },
    {
      categoryTitle: 'Materi 2: Mengenali Berbagai Aplikasi & Web Animasi AI',
      categorySubtitle: 'Panduan teknis Google Flow, YouTube Create, dan platform pendukung',
      cards: [
        {
          id: 'card-flow-generate',
          title: 'Tutorial Google Flow & Manajemen Token',
          badge: 'Modul Interaktif',
          desc: 'Panduan lengkap antarmuka Google Flow, manajemen kredit 0-100 token, dan trik render video tanpa boros kuota.',
          thumbnail: 'banner-2.jpg',
          type: 'interactive_module',
          videoUrl: 'https://www.youtube-nocookie.com/embed/eOZVJUmjjwA?rel=0&playsinline=1',
          url: 'module.html?id=card-flow-generate',
          isFree: false
        },
        {
          id: 'card-yt-create',
          title: 'Cara Pakai YouTube Create di HP',
          badge: 'Video Tutorial',
          desc: 'Aplikasi resmi YouTube di HP untuk mengedit video, dubbing suara, dan formula prompt max 900 karakter.',
          thumbnail: 'banner-2.jpg',
          type: 'interactive_module',
          videoUrl: 'https://www.youtube-nocookie.com/embed/SdeMH0knyac?rel=0&playsinline=1',
          url: 'module.html?id=card-yt-create',
          isFree: false
        },
        {
          id: 'card-leonardo',
          title: 'Cara Bikin Animasi AI Pakai Leonardo',
          badge: 'Alternatif Web',
          desc: 'Mencoba platform alternatif Leonardo AI untuk variasi karakter dan gaya visual sinematik (Modul opsional).',
          thumbnail: 'banner-2.jpg',
          type: 'interactive_module',
          videoUrl: 'https://www.youtube-nocookie.com/embed/5-dRbxvYlec?rel=0&playsinline=1',
          url: 'module.html?id=card-leonardo',
          isFree: false
        }
      ]
    },
    {
      categoryTitle: 'Materi 3: Membuat Berbagai Tipe Video Animasi',
      categorySubtitle: 'Praktik produksi video iklan produk, video affiliate UGC, video edukasi, dan dialog bercerita',
      cards: [
        {
          id: 'card-iklan-seedance',
          title: 'Cara Bikin Iklan (Gemini + Seedance 2.0)',
          badge: 'Video Iklan',
          desc: 'Membuat panel storyboard iklan produk di Gemini Gem Asdos Iklan 1.5 lalu render video di Leonardo Seedance.',
          thumbnail: 'banner-2.jpg',
          type: 'interactive_module',
          videoUrl: 'https://www.youtube-nocookie.com/embed/Ai9ddkB-bCY?rel=0&playsinline=1',
          url: 'module.html?id=card-iklan-seedance',
          isFree: false
        },
        {
          id: 'card-affiliate-ugc',
          title: 'Cara Bikin Video Affiliate TikTok / UGC',
          badge: 'Video Affiliate',
          desc: 'Alur 6 langkah dari Asdos Affiliate GPT, generate storyboard di Flow (Nano Banana), hingga render video vertikal 9:16.',
          thumbnail: 'banner-2.jpg',
          type: 'interactive_module',
          videoUrl: 'https://www.youtube-nocookie.com/embed/ozI7-rC2gVI?rel=0&playsinline=1',
          url: 'module.html?id=card-affiliate-ugc',
          isFree: false
        },
        {
          id: 'card-video-edukasi',
          title: 'Tutorial Video Edukasi & Pengetahuan',
          badge: 'Video Edukasi',
          desc: 'Membuat konten edukasi fakta menarik dengan struktur 3 adegan menggunakan bantuan Asdos Video Edukasi GPT.',
          thumbnail: 'banner-2.jpg',
          type: 'interactive_module',
          videoUrl: 'https://www.youtube-nocookie.com/embed/djFDIvJG08g?rel=0&playsinline=1',
          url: 'module.html?id=card-video-edukasi',
          isFree: false
        },
        {
          id: 'card-narasi-cerita',
          title: 'Video Narasi Bercerita dan Dialog',
          badge: 'Storytelling',
          desc: 'Menyusun animasi kisah fiksi dan dongeng dengan dialog antartokoh memanfaatkan Asdos Cerita GPT.',
          thumbnail: 'banner-2.jpg',
          type: 'interactive_module',
          videoUrl: 'https://www.youtube-nocookie.com/embed/FwCu0RuVmvE?rel=0&playsinline=1',
          url: 'module.html?id=card-narasi-cerita',
          isFree: false
        }
      ]
    },
    {
      categoryTitle: 'Materi 4: Tutorial Tambahan & Optimasi Medsos',
      categorySubtitle: 'Strategi tembus algoritma TikTok, penambahan followers, character sheet, dan voice over',
      cards: [
        {
          id: 'card-algoritma-tiktok',
          title: 'Penghancur Algoritma TikTok',
          badge: 'Strategi Medsos',
          desc: 'Solusi akun terkena shadowban, views mentok di bawah 200, dan trik memancing algoritma rekomendasi FYP.',
          thumbnail: 'banner-2.jpg',
          type: 'interactive_module',
          videoUrl: 'https://www.youtube-nocookie.com/embed/BqsBpcJ68Hk?rel=0&playsinline=1',
          url: 'module.html?id=card-algoritma-tiktok',
          isFree: false
        },
        {
          id: 'card-1000-followers',
          title: 'Cara Tembus 1000 Followers Pertama',
          badge: 'Growth Akun',
          desc: 'Langkah taktis bagi kreator baru untuk mencapai 1000 followers pertama agar fitur keranjang kuning dan live terbuka.',
          thumbnail: 'banner-2.jpg',
          type: 'interactive_module',
          videoUrl: 'https://www.youtube-nocookie.com/embed/cm8bxLwLnVA?rel=0&playsinline=1',
          url: 'module.html?id=card-1000-followers',
          isFree: false
        },
        {
          id: 'card-prompting-segala',
          title: 'Formula Prompting Segala Jenis Video',
          badge: 'Mastery Prompt',
          desc: 'Rumus universal menyusun prompt visual karakter, pencahayaan, dan kamera untuk berbagai tema video animasi.',
          thumbnail: 'banner-2.jpg',
          type: 'interactive_module',
          videoUrl: 'https://www.youtube-nocookie.com/embed/dLb719vkG6k?rel=0&playsinline=1',
          url: 'module.html?id=card-prompting-segala',
          isFree: false
        },
        {
          id: 'card-voice-over',
          title: 'Cara Membuat Voice Over (Google AI Studio)',
          badge: 'Audio & Dubbing',
          desc: 'Panduan membuat rekaman suara narasi berbahasa Indonesia yang jernih dan natural secara gratis.',
          thumbnail: 'banner-2.jpg',
          type: 'interactive_module',
          videoUrl: 'https://www.youtube-nocookie.com/embed/iZ7lQFOsQwk?rel=0&playsinline=1',
          url: 'module.html?id=card-voice-over',
          isFree: false
        },
        {
          id: 'card-gabung-edit',
          title: 'Cara Menggabungkan & Edit Video',
          badge: 'Editing Final',
          desc: 'Menyatukan klip animasi hasil generate dari Flow dengan audio narasi dan musik latar menjadi video utuh.',
          thumbnail: 'banner-2.jpg',
          type: 'interactive_module',
          videoUrl: 'https://www.youtube-nocookie.com/embed/4_tAKLSC9Ws?rel=0&playsinline=1',
          url: 'module.html?id=card-gabung-edit',
          isFree: false
        }
      ]
    }
  ];

  // ==========================================================================
  // WHITELIST MANAGEMENT
  // ==========================================================================
  function getWhitelist() {
    try {
      const data = localStorage.getItem(KEY_WHITELIST);
      if (!data) {
        localStorage.setItem(KEY_WHITELIST, JSON.stringify(DEFAULT_WHITELIST));
        return DEFAULT_WHITELIST;
      }
      return JSON.parse(data);
    } catch(e) {
      return DEFAULT_WHITELIST;
    }
  }

  function saveWhitelist(list) {
    try {
      localStorage.setItem(KEY_WHITELIST, JSON.stringify(list));
      return true;
    } catch(e) {
      return false;
    }
  }

  // ==========================================================================
  // SECURE STORAGE & JWT SESSION ENGINE (STUDENT & ADMIN AUTO-REFRESH)
  // ==========================================================================
  function evictHeavyCachesFromLocalStorage() {
    try {
      const toRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && (k.startsWith('asdos_builder_card_') || k === KEY_HALL_OF_FAME || k === 'asdos_lms_local_reviews_v1')) {
          toRemove.push(k);
        }
      }
      toRemove.forEach(k => { try { localStorage.removeItem(k); } catch(e){} });
    } catch(e){}
  }

  function safeSetLocalStorage(key, value, isCritical) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch(e) {
      if (isCritical) {
        evictHeavyCachesFromLocalStorage();
        try {
          localStorage.setItem(key, value);
          return true;
        } catch(e2) {
          try { localStorage.removeItem(KEY_PROMPTS); } catch(e3){}
          try {
            localStorage.setItem(key, value);
            return true;
          } catch(e4) {}
        }
      }
      return false;
    }
  }

  function getStudentJwtRecord() {
    try {
      const raw = localStorage.getItem(KEY_STUDENT_JWT);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.accessToken) return parsed;
      }
    } catch(e) {}
    try {
      const fb = sessionStorage.getItem(KEY_STUDENT_JWT_FALLBACK);
      if (fb) {
        const parsedFb = JSON.parse(fb);
        if (parsedFb && parsedFb.accessToken) return parsedFb;
      }
    } catch(e) {}
    return null;
  }

  function saveStudentJwtRecord(rec) {
    if (!rec || !rec.accessToken) return false;
    const serialized = JSON.stringify(rec);
    safeSetLocalStorage(KEY_STUDENT_JWT, serialized, true);
    try { sessionStorage.setItem(KEY_STUDENT_JWT_FALLBACK, serialized); } catch(e){}
    return true;
  }

  function clearStudentJwtRecord() {
    try { localStorage.removeItem(KEY_STUDENT_JWT); } catch(e){}
    try { sessionStorage.removeItem(KEY_STUDENT_JWT_FALLBACK); } catch(e){}
  }

  let activeStudentJwtRefreshPromise = null;

  async function getValidStudentAccessToken() {
    const rec = getStudentJwtRecord();
    if (!rec || !rec.accessToken) return '';
    const now = Date.now();
    if (rec.expiresAt && now < (Number(rec.expiresAt) - 60000)) {
      return String(rec.accessToken);
    }
    if (!rec.refreshToken) {
      return rec.expiresAt && now < Number(rec.expiresAt) ? String(rec.accessToken) : '';
    }
    if (activeStudentJwtRefreshPromise) return activeStudentJwtRefreshPromise;

    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) return '';

    activeStudentJwtRefreshPromise = (async () => {
      try {
        const cleanUrl = cleanSupabaseUrl(cfg.url);
        const resp = await fetch(`${cleanUrl}/auth/v1/token?grant_type=refresh_token`, {
          method: 'POST',
          headers: {
            'apikey': cfg.anonKey,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ refresh_token: rec.refreshToken })
        });
        if (!resp.ok) {
          if (resp.status === 400 || resp.status === 401) {
            clearStudentJwtRecord();
          }
          return '';
        }
        const data = await resp.json().catch(() => null);
        if (!data || !data.access_token) return '';
        const nextRec = {
          accessToken: data.access_token,
          refreshToken: data.refresh_token || rec.refreshToken,
          expiresAt: Date.now() + ((Number(data.expires_in) || 3600) * 1000),
          email: rec.email || (data.user && data.user.email ? String(data.user.email).toLowerCase() : '')
        };
        saveStudentJwtRecord(nextRec);
        return String(nextRec.accessToken);
      } catch(e) {
        return '';
      } finally {
        activeStudentJwtRefreshPromise = null;
      }
    })();

    return activeStudentJwtRefreshPromise;
  }

  function getAdminJwtRecord() {
    try {
      const sRaw = sessionStorage.getItem(KEY_ADMIN_SESSION);
      if (sRaw) {
        const parsed = JSON.parse(sRaw);
        if (parsed && parsed.accessToken) return parsed;
      }
    } catch(e) {}
    try {
      const lRaw = localStorage.getItem(KEY_ADMIN_AUTH);
      if (lRaw) {
        const parsedL = JSON.parse(lRaw);
        if (parsedL && parsedL.accessToken) {
          try { sessionStorage.setItem(KEY_ADMIN_SESSION, JSON.stringify(parsedL)); } catch(e){}
          return parsedL;
        }
      }
    } catch(e) {}
    return null;
  }

  function saveAdminJwtRecord(rec) {
    if (!rec || !rec.accessToken || !rec.email) return false;
    const serialized = JSON.stringify(rec);
    try { sessionStorage.setItem(KEY_ADMIN_SESSION, serialized); } catch(e){}
    safeSetLocalStorage(KEY_ADMIN_AUTH, serialized, true);
    return true;
  }

  function clearAdminJwtRecord() {
    try { sessionStorage.removeItem(KEY_ADMIN_SESSION); } catch(e){}
    try { localStorage.removeItem(KEY_ADMIN_AUTH); } catch(e){}
    try { localStorage.removeItem(KEY_ADMIN_TRUST); } catch(e){}
  }

  async function verifyAdminJwtServerSide(cleanUrl, anonKey, accessToken) {
    if (!cleanUrl || !anonKey || !accessToken) return false;
    try {
      const resp = await fetch(`${cleanUrl}/rest/v1/rpc/is_lms_admin`, {
        method: 'POST',
        headers: {
          'apikey': anonKey,
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: '{}'
      });
      if (!resp.ok) return false;
      const val = await resp.json().catch(() => false);
      return val === true;
    } catch(e) {
      return false;
    }
  }

  let activeAdminJwtRefreshPromise = null;

  async function getValidAdminAccessToken() {
    const rec = getAdminJwtRecord();
    if (!rec || !rec.accessToken) return '';
    const now = Date.now();
    if (rec.expiresAt && now < (Number(rec.expiresAt) - 60000)) {
      return String(rec.accessToken);
    }
    if (!rec.refreshToken) {
      clearAdminJwtRecord();
      return '';
    }
    if (activeAdminJwtRefreshPromise) return activeAdminJwtRefreshPromise;

    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) return '';

    activeAdminJwtRefreshPromise = (async () => {
      try {
        const cleanUrl = cleanSupabaseUrl(cfg.url);
        const resp = await fetch(`${cleanUrl}/auth/v1/token?grant_type=refresh_token`, {
          method: 'POST',
          headers: {
            'apikey': cfg.anonKey,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ refresh_token: rec.refreshToken })
        });
        if (!resp.ok) {
          clearAdminJwtRecord();
          return '';
        }
        const data = await resp.json().catch(() => null);
        if (!data || !data.access_token) {
          clearAdminJwtRecord();
          return '';
        }
        const stillAdmin = await verifyAdminJwtServerSide(cleanUrl, cfg.anonKey, data.access_token);
        if (!stillAdmin) {
          clearAdminJwtRecord();
          return '';
        }
        const cleanEmail = (rec.email || (data.user && data.user.email) || '').trim().toLowerCase();
        const nextRec = {
          email: cleanEmail,
          name: rec.name || cleanEmail.split('@')[0],
          role: rec.role || 'admin',
          accessToken: data.access_token,
          refreshToken: data.refresh_token || rec.refreshToken,
          expiresAt: Date.now() + ((Number(data.expires_in) || 3600) * 1000),
          verifiedAdminAt: Date.now(),
          loggedInAt: rec.loggedInAt || new Date().toISOString()
        };
        saveAdminJwtRecord(nextRec);
        return String(nextRec.accessToken);
      } catch(e) {
        return '';
      } finally {
        activeAdminJwtRefreshPromise = null;
      }
    })();

    return activeAdminJwtRefreshPromise;
  }

  async function ensureAdminSession() {
    const token = await getValidAdminAccessToken();
    if (!token) return null;
    const rec = getAdminJwtRecord();
    if (!rec || !rec.accessToken) return null;

    // Verifikasi ulang hak admin di server minimal setiap 10 menit
    const cfg = getSupabaseConfig();
    if (cfg && cfg.url && cfg.anonKey && (!rec.verifiedAdminAt || (Date.now() - Number(rec.verifiedAdminAt)) > 10 * 60 * 1000)) {
      const ok = await verifyAdminJwtServerSide(cleanSupabaseUrl(cfg.url), cfg.anonKey, token);
      if (!ok) {
        clearAdminJwtRecord();
        return null;
      }
      rec.verifiedAdminAt = Date.now();
      saveAdminJwtRecord(rec);
    }
    return rec;
  }

  async function buildSupabaseHeaders(mode, extra) {
    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) return null;
    let bearer = '';
    if (mode === 'admin') {
      bearer = await getValidAdminAccessToken();
      if (!bearer) return null;
    } else if (mode === 'student') {
      bearer = await getValidStudentAccessToken();
      if (!bearer) return null;
    } else if (mode === 'student_or_admin') {
      bearer = (await getValidAdminAccessToken()) || (await getValidStudentAccessToken()) || cfg.anonKey;
    } else {
      bearer = cfg.anonKey;
    }
    return Object.assign({
      'apikey': cfg.anonKey,
      'Authorization': `Bearer ${bearer}`
    }, extra || {});
  }

  async function syncSingleWhitelistEmailFromSupabase(email) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail) return null;
    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) return null;
    const headers = await buildSupabaseHeaders('student');
    if (!headers) return null;
    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(
        `${cleanUrl}/rest/v1/whitelist_students?email=eq.${encodeURIComponent(cleanEmail)}&select=email,username,note,created_at&limit=1`,
        { headers }
      );
      if (!resp.ok) return null;
      const rows = await resp.json();
      if (!Array.isArray(rows) || rows.length === 0) return null;

      const r = rows[0];
      const remoteUsername = (r.username || '').trim();
      const localList = getWhitelist();
      const existing = localList.find(item => item && item.email && item.email.toLowerCase() === cleanEmail);
      const normalized = {
        email: cleanEmail,
        username: remoteUsername,
        hasSetUsername: !!remoteUsername,
        note: r.note || (existing ? existing.note : 'Pembelian Lynk.id'),
        dateAdded: r.created_at || (existing ? existing.dateAdded : new Date().toISOString())
      };

      if (existing) {
        Object.assign(existing, normalized);
      } else {
        localList.push(normalized);
      }
      saveWhitelist(localList);

      const currentStudent = getCurrentStudent();
      if (currentStudent && currentStudent.email && currentStudent.email.trim().toLowerCase() === cleanEmail) {
        if (remoteUsername && currentStudent.username !== remoteUsername) {
          currentStudent.username = remoteUsername;
          currentStudent.name = remoteUsername;
          currentStudent.hasSetUsername = true;
          const ser = JSON.stringify(currentStudent);
          safeSetLocalStorage(KEY_SESSION, ser, true);
          try { sessionStorage.setItem(KEY_SESSION_FALLBACK, ser); } catch(e){}
        }
      }
      return normalized;
    } catch(e) {
      return null;
    }
  }

  let activeWhitelistSyncPromise = null;
  const KEY_WHITELIST_SYNC_AT = 'asdos_lms_whitelist_sync_at_v1';
  const WHITELIST_SYNC_TTL_MS = 10 * 60 * 1000;

  async function syncWhitelistFromSupabase(force = false) {
    if (activeWhitelistSyncPromise) return activeWhitelistSyncPromise;

    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) return false;
    const adminHeaders = await buildSupabaseHeaders('admin');
    if (!adminHeaders) return false;

    if (!force) {
      try {
        const lastAt = Number(localStorage.getItem(KEY_WHITELIST_SYNC_AT) || 0);
        const curList = getWhitelist();
        if (lastAt && (Date.now() - lastAt) < WHITELIST_SYNC_TTL_MS && Array.isArray(curList) && curList.length > 0) {
          return true;
        }
      } catch(e){}
    }

    activeWhitelistSyncPromise = (async () => {
      try {
        const cleanUrl = cleanSupabaseUrl(cfg.url);
        const resp = await fetch(`${cleanUrl}/rest/v1/whitelist_students?select=email,username,note,created_at`, {
          headers: adminHeaders
        });
        if (!resp.ok) return false;
        const remoteList = await resp.json();
        if (!Array.isArray(remoteList) || remoteList.length === 0) return false;

        const localList = getWhitelist();
        const map = new Map();
        localList.forEach(item => {
          if (item && item.email) map.set(item.email.trim().toLowerCase(), item);
        });

        let changed = false;
        remoteList.forEach(r => {
          if (!r || !r.email) return;
          const key = r.email.trim().toLowerCase();
          const existing = map.get(key);
          if (existing) {
            if (r.username && r.username.trim() && existing.username !== r.username.trim()) {
              existing.username = r.username.trim();
              existing.hasSetUsername = true;
              changed = true;
            }
            if (r.note && existing.note !== r.note) {
              existing.note = r.note;
              changed = true;
            }
          } else {
            map.set(key, {
              email: key,
              username: (r.username || '').trim(),
              hasSetUsername: !!(r.username && r.username.trim()),
              note: r.note || 'Pembelian Lynk.id',
              dateAdded: r.created_at || new Date().toISOString()
            });
            changed = true;
          }
        });

        try { localStorage.setItem(KEY_WHITELIST_SYNC_AT, String(Date.now())); } catch(e){}

        if (changed) {
          const merged = Array.from(map.values());
          saveWhitelist(merged);

          if (typeof window !== 'undefined' && typeof window.renderWhitelistTable === 'function') {
            window.renderWhitelistTable();
          }

          const currentStudent = getCurrentStudent();
          if (currentStudent && currentStudent.email) {
            const match = map.get(currentStudent.email.trim().toLowerCase());
            if (match && match.username && currentStudent.username !== match.username) {
              currentStudent.username = match.username;
              currentStudent.name = match.username;
              currentStudent.hasSetUsername = true;
              localStorage.setItem(KEY_SESSION, JSON.stringify(currentStudent));
            }
          }
        }
        return true;
      } catch(e) {
        return false;
      } finally {
        activeWhitelistSyncPromise = null;
      }
    })();

    return activeWhitelistSyncPromise;
  }

  // ==========================================================================
  // MEMBER ACTIVATION CODE MANAGEMENT (SELF-REGISTRATION)
  // ==========================================================================
  const KEY_ACTIVATION_CONFIG = 'asdos_lms_activation_config_v1';
  const DEFAULT_ACTIVATION_CONFIG = {
    isEnabled: true,
    code: '',
    note: 'Aktivasi Mandiri Member (Divalidasi Server)'
  };

  function getActivationConfig() {
    try {
      const raw = localStorage.getItem(KEY_ACTIVATION_CONFIG);
      if (!raw) return Object.assign({}, DEFAULT_ACTIVATION_CONFIG);
      const parsed = JSON.parse(raw);
      return Object.assign({}, DEFAULT_ACTIVATION_CONFIG, parsed);
    } catch(e) {
      return Object.assign({}, DEFAULT_ACTIVATION_CONFIG);
    }
  }

  function saveActivationConfig(config) {
    try {
      const merged = Object.assign({}, getActivationConfig(), config);
      localStorage.setItem(KEY_ACTIVATION_CONFIG, JSON.stringify(merged));
      try {
        saveGlobalSettingToSupabase('activation_code_config', merged);
      } catch(e){}
      return merged;
    } catch(e) {
      return getActivationConfig();
    }
  }

  async function registerStudentWithActivationCode(email, inputCode) {
    if (!email || !inputCode) {
      return { success: false, message: 'Email dan Kode Akses wajib diisi.' };
    }
    const cleanEmail = email.trim().toLowerCase();
    const cleanCode = inputCode.trim().toUpperCase();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return { success: false, message: 'Format alamat email tidak valid.' };
    }

    // SEC-03: Validasi kode aktivasi wajib dilakukan di server melalui RPC redeem_activation_code
    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      return { success: false, message: 'Layanan aktivasi server sedang tidak tersedia.' };
    }

    let redeemData = null;
    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(`${cleanUrl}/rest/v1/rpc/redeem_activation_code`, {
        method: 'POST',
        headers: {
          'apikey': cfg.anonKey,
          'Authorization': `Bearer ${cfg.anonKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ p_email: cleanEmail, p_code: cleanCode })
      });
      redeemData = await resp.json().catch(() => null);
      if (!resp.ok || !redeemData || redeemData.ok !== true) {
        return {
          success: false,
          message: (redeemData && redeemData.message) ? String(redeemData.message) : 'Kode akses tidak valid atau aktivasi dibatasi.'
        };
      }
    } catch(e) {
      return { success: false, message: 'Gagal memverifikasi kode aktivasi ke server. Silakan coba lagi.' };
    }

    // Simpan ke daftar lokal sesi ini agar UI mengenali email saat kirim OTP
    const currentList = getWhitelist();
    if (!currentList.some(item => item && item.email && item.email.toLowerCase() === cleanEmail)) {
      currentList.push({
        email: cleanEmail,
        username: '',
        hasSetUsername: false,
        dateAdded: new Date().toISOString(),
        note: 'Aktivasi Mandiri (Terverifikasi Server)'
      });
      saveWhitelist(currentList);
    }

    // Kirim OTP resmi Supabase Auth ke email peserta
    const otpRes = await requestStudentOtp(cleanEmail);
    if (otpRes.success) {
      return {
        success: true,
        email: cleanEmail,
        message: 'Kode aktivasi valid! Kode OTP masuk telah dikirim ke email Anda.'
      };
    } else {
      return {
        success: false,
        message: otpRes.message || 'Gagal mengirim kode OTP ke email. Silakan coba lagi.'
      };
    }
  }

  function addWhitelistBatch(inputString, defaultNote = 'Input Admin Lynk.id') {
    if (!inputString) return { added: 0, total: 0 };
    const rawTokens = inputString.split(/[\r\n,;\s]+/);
    const validEmails = [];
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    rawTokens.forEach(token => {
      const cleaned = token.trim().toLowerCase();
      if (cleaned && emailRegex.test(cleaned)) {
        validEmails.push(cleaned);
      }
    });

    const currentList = getWhitelist();
    const existingEmails = new Set(currentList.map(item => item.email.toLowerCase()));
    let addedCount = 0;
    const now = new Date().toISOString();

    validEmails.forEach(email => {
      if (!existingEmails.has(email)) {
        currentList.push({
          email: email,
          dateAdded: now,
          note: defaultNote
        });
        existingEmails.add(email);
        addedCount++;
      }
    });

    if (addedCount > 0) {
      saveWhitelist(currentList);
      pushWhitelistToSupabase(validEmails, defaultNote);
    }
    return { added: addedCount, total: currentList.length };
  }

  function removeWhitelistEmail(email) {
    const list = getWhitelist();
    const target = email.trim().toLowerCase();
    const filtered = list.filter(item => item.email.toLowerCase() !== target);
    saveWhitelist(filtered);
    return filtered.length;
  }

  function isEmailWhitelisted(email) {
    if (!email) return false;
    const clean = email.trim().toLowerCase();
    const list = getWhitelist();
    return list.some(item => item.email.toLowerCase() === clean);
  }

  // ==========================================================================
  // STUDENT SESSION & LEVEL PROGRESSION
  // ==========================================================================
  function getCurrentStudent() {
    try {
      const session = localStorage.getItem(KEY_SESSION);
      if (session) return JSON.parse(session);
    } catch(e) {}
    try {
      const fallback = sessionStorage.getItem(KEY_SESSION_FALLBACK);
      if (fallback) return JSON.parse(fallback);
    } catch(e) {}
    return null;
  }

  function loginStudent(email, name = '') {
    if (!email) return { success: false, reason: 'Email wajib diisi.' };
    const cleanEmail = email.trim().toLowerCase();

    const whitelist = getWhitelist();
    const whitelistItem = whitelist.find(item => item.email.toLowerCase() === cleanEmail);

    if (!whitelistItem) {
      return {
        success: false,
        reason: 'not_whitelisted',
        message: 'Email belum terdaftar di whitelist Lynk.id. Pastikan memakai email yang sama saat membeli kelas.'
      };
    }

    const hasSetUsername = !!(whitelistItem.username && whitelistItem.username.trim());
    let displayName = hasSetUsername ? whitelistItem.username.trim() : name.trim();
    if (!displayName) {
      const parts = cleanEmail.split('@')[0].replace(/[._-]+/g, ' ');
      displayName = parts.charAt(0).toUpperCase() + parts.slice(1);
    }

    const studentSession = {
      email: cleanEmail,
      name: displayName,
      username: hasSetUsername ? whitelistItem.username.trim() : '',
      hasSetUsername: hasSetUsername,
      loggedInAt: new Date().toISOString()
    };

    const serializedSession = JSON.stringify(studentSession);
    safeSetLocalStorage(KEY_SESSION, serializedSession, true);
    try { sessionStorage.setItem(KEY_SESSION_FALLBACK, serializedSession); } catch(e){}

    return { success: true, student: studentSession, hasSetUsername: hasSetUsername };
  }

  function getStudentUsername(email) {
    if (!email) return '';
    const cleanEmail = email.trim().toLowerCase();
    const whitelist = getWhitelist();
    const item = whitelist.find(it => it.email.toLowerCase() === cleanEmail);
    return (item && item.username) ? item.username : '';
  }

  async function saveStudentUsername(email, username) {
    if (!email || !username) {
      return { success: false, message: 'Email dan Username wajib diisi.' };
    }
    const cleanEmail = email.trim().toLowerCase();
    const cleanUsername = username.trim();

    if (cleanUsername.length < 2) {
      return { success: false, message: 'Username minimal 2 karakter.' };
    }

    // 1. Perbarui pada whitelist lokal
    const list = getWhitelist();
    let found = false;
    list.forEach(item => {
      if (item.email.toLowerCase() === cleanEmail) {
        item.username = cleanUsername;
        item.hasSetUsername = true;
        found = true;
      }
    });

    if (found) {
      saveWhitelist(list);
    }

    // 2. Perbarui pada sesi siswa lokal
    let currentSession = getCurrentStudent();
    if (!currentSession || currentSession.email.toLowerCase() === cleanEmail) {
      currentSession = {
        email: cleanEmail,
        name: cleanUsername,
        username: cleanUsername,
        hasSetUsername: true,
        loggedInAt: currentSession ? currentSession.loggedInAt : new Date().toISOString()
      };
      const serialized = JSON.stringify(currentSession);
      safeSetLocalStorage(KEY_SESSION, serialized, true);
      try { sessionStorage.setItem(KEY_SESSION_FALLBACK, serialized); } catch(e){}
    }

    // 3. Sinkronkan username ke Supabase melalui RPC aman berbasis Student JWT
    const cfg = getSupabaseConfig();
    const stuHeaders = await buildSupabaseHeaders('student', { 'Content-Type': 'application/json' });
    if (cfg && cfg.url && stuHeaders) {
      try {
        const cleanUrl = cleanSupabaseUrl(cfg.url);
        await Promise.race([
          fetch(`${cleanUrl}/rest/v1/rpc/update_own_student_username`, {
            method: 'POST',
            headers: stuHeaders,
            body: JSON.stringify({ p_username: cleanUsername })
          }).catch(() => {}),
          new Promise(r => setTimeout(r, 1800))
        ]);
      } catch(e){}
    }

    return { success: true, username: cleanUsername, student: currentSession };
  }

  async function logoutStudent() {
    let deviceToken = '';
    try { deviceToken = localStorage.getItem(KEY_DEVICE_TOKEN) || ''; } catch(e){}
    if (deviceToken) {
      const cfg = getSupabaseConfig();
      const stuHeaders = await buildSupabaseHeaders('student');
      if (cfg && cfg.url && stuHeaders) {
        try {
          const cleanUrl = cleanSupabaseUrl(cfg.url);
          await fetch(`${cleanUrl}/rest/v1/trusted_devices?device_token=eq.${encodeURIComponent(deviceToken)}`, {
            method: 'DELETE',
            headers: stuHeaders
          });
        } catch(e) {}
      }
      try { localStorage.removeItem(KEY_DEVICE_TOKEN); } catch(e){}
    }
    clearStudentJwtRecord();
    try {
      localStorage.removeItem(KEY_SESSION);
    } catch(e){}
    try {
      sessionStorage.removeItem(KEY_SESSION_FALLBACK);
    } catch(e){}
    return true;
  }

  // ==========================================================================
  // PASSWORDLESS AUTH: OTP & TRUSTED DEVICES (60 HARI & MAX 2 PERANGKAT)
  // ==========================================================================
  function getDeviceSummary() {
    if (typeof navigator === 'undefined') return 'Perangkat Web';
    const ua = navigator.userAgent || '';
    let os = 'Perangkat';
    if (/Windows/i.test(ua)) os = 'Windows';
    else if (/iPhone/i.test(ua)) os = 'iPhone';
    else if (/iPad/i.test(ua)) os = 'iPad';
    else if (/Macintosh|Mac OS X/i.test(ua)) os = 'Mac';
    else if (/Android/i.test(ua)) os = 'Android';
    else if (/Linux/i.test(ua)) os = 'Linux';

    let browser = 'Browser';
    if (/Edg/i.test(ua)) browser = 'Edge';
    else if (/Chrome|CriOS/i.test(ua)) browser = 'Chrome';
    else if (/Safari/i.test(ua)) browser = 'Safari';
    else if (/Firefox/i.test(ua)) browser = 'Firefox';

    const isMobile = /Mobi|Android|iPhone|iPad/i.test(ua);
    return `${os} ${browser} (${isMobile ? 'HP' : 'PC'})`;
  }

  async function requestStudentOtp(email) {
    if (!email) return { success: false, message: 'Email wajib diisi.' };
    const cleanEmail = email.trim().toLowerCase();
    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      return { success: false, message: 'Layanan login server belum terkonfigurasi.' };
    }

    // 1. Validasi Whitelist Lynk.id melalui RPC aman (tidak membuka tabel whitelist_students ke publik)
    const wlCheck = await verifyWhitelistEmailInCloud(cleanEmail);
    if (!wlCheck || !wlCheck.found) {
      return {
        success: false,
        reason: 'not_whitelisted',
        message: 'Email belum terdaftar di whitelist pembelian Lynk.id. Pastikan email sama persis dengan saat membeli kelas.'
      };
    }

    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(`${cleanUrl}/auth/v1/otp`, {
        method: 'POST',
        headers: {
          'apikey': cfg.anonKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: cleanEmail })
      });

      if (resp.ok) {
        return {
          success: true,
          email: cleanEmail,
          message: 'Kode OTP telah dikirim ke email ' + cleanEmail + '. Periksa kotak masuk atau folder spam.'
        };
      } else {
        const errJson = await resp.json().catch(() => ({}));
        if (resp.status === 429) {
          return {
            success: false,
            message: 'Terlalu banyak permintaan kode OTP. Mohon tunggu 60 detik lalu coba lagi.'
          };
        }
        return {
          success: false,
          message: errJson.msg || errJson.message || 'Gagal mengirim kode OTP. Silakan coba lagi.'
        };
      }
    } catch(err) {
      return {
        success: false,
        message: 'Gagal menghubungi layanan email: ' + err.message
      };
    }
  }

  async function verifyStudentOtp(email, token, trustDevice = true) {
    if (!email || !token) {
      return { success: false, message: 'Email dan kode OTP wajib diisi.' };
    }
    const cleanEmail = email.trim().toLowerCase();
    const cleanToken = token.trim();

    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      return { success: false, message: 'Layanan verifikasi Supabase tidak aktif.' };
    }
    const cleanUrl = cleanSupabaseUrl(cfg.url);

    // SEC-03: Verifikasi WAJIB ke Supabase Auth /auth/v1/verify (ZERO backdoor bypass)
    let authPayload = null;
    try {
      const resp = await fetch(`${cleanUrl}/auth/v1/verify`, {
        method: 'POST',
        headers: {
          'apikey': cfg.anonKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          type: 'email',
          email: cleanEmail,
          token: cleanToken
        })
      });

      if (!resp.ok) {
        const errData = await resp.json().catch(() => ({}));
        return {
          success: false,
          message: errData.msg || errData.message || 'Kode OTP salah atau sudah kadaluarsa. Silakan periksa kembali email Anda.'
        };
      }
      authPayload = await resp.json().catch(() => null);
    } catch(e) {
      return {
        success: false,
        message: 'Gagal memverifikasi kode OTP: ' + e.message
      };
    }

    if (!authPayload || !authPayload.access_token) {
      return { success: false, message: 'Sesi otentikasi server tidak diterima. Silakan coba ulangi login.' };
    }

    // Simpan JWT asli siswa
    saveStudentJwtRecord({
      accessToken: authPayload.access_token,
      refreshToken: authPayload.refresh_token || '',
      expiresAt: Date.now() + ((Number(authPayload.expires_in) || 3600) * 1000),
      email: cleanEmail
    });

    // Pastikan data email member tersinkron ke lokal memakai JWT terverifikasi
    const syncedRow = await syncSingleWhitelistEmailFromSupabase(cleanEmail);
    if (!syncedRow) {
      clearStudentJwtRecord();
      return {
        success: false,
        reason: 'not_whitelisted',
        message: 'Email ini belum terdaftar di whitelist Lynk.id.'
      };
    }

    // Login lokal
    const loginResult = loginStudent(cleanEmail);
    if (!loginResult.success) {
      clearStudentJwtRecord();
      return loginResult;
    }

    // Bersihkan device token lama agar tidak bentrok dengan sesi baru
    try { localStorage.removeItem(KEY_DEVICE_TOKEN); } catch(e){}

    // 4. Pengelolaan Trusted Device memakai Student JWT (Maksimal 2 Perangkat & 60 Hari)
    let deviceNotice = '';
    const stuHeaders = await buildSupabaseHeaders('student');
    if (trustDevice && stuHeaders) {
      try {
        const randomBytes = new Uint8Array(24);
        if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
          crypto.getRandomValues(randomBytes);
        } else {
          for (let i = 0; i < 24; i++) randomBytes[i] = Math.floor(Math.random() * 256);
        }
        const deviceToken = 'dev_' + Array.from(randomBytes).map(b => b.toString(16).padStart(2, '0')).join('');
        const deviceName = getDeviceSummary();
        const expiresAt = new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString();
        const nowIso = new Date().toISOString();

        const checkResp = await fetch(`${cleanUrl}/rest/v1/trusted_devices?student_email=eq.${encodeURIComponent(cleanEmail)}&select=id,device_name,last_active&order=last_active.asc`, {
          headers: stuHeaders
        });

        if (checkResp.ok) {
          const activeDevices = await checkResp.json();
          if (Array.isArray(activeDevices) && activeDevices.length >= 2) {
            const oldest = activeDevices[0];
            await fetch(`${cleanUrl}/rest/v1/trusted_devices?id=eq.${oldest.id}`, {
              method: 'DELETE',
              headers: stuHeaders
            });
            deviceNotice = 'Batas 2 perangkat aktif: Sesi pada perangkat lama (' + (oldest.device_name || 'perangkat lain') + ') telah dikeluarkan otomatis.';
          }
        }

        const postResp = await fetch(`${cleanUrl}/rest/v1/trusted_devices`, {
          method: 'POST',
          headers: Object.assign({}, stuHeaders, {
            'Content-Type': 'application/json',
            'Prefer': 'return=minimal'
          }),
          body: JSON.stringify({
            student_email: cleanEmail,
            device_token: deviceToken,
            device_name: deviceName,
            expires_at: expiresAt,
            last_active: nowIso
          })
        });

        if (postResp && postResp.ok) {
          safeSetLocalStorage(KEY_DEVICE_TOKEN, deviceToken, true);
        }
      } catch(e) {
        console.warn('Gagal menyimpan trusted device:', e);
      }
    }

    return {
      success: true,
      student: loginResult.student,
      deviceNotice: deviceNotice,
      message: 'Verifikasi berhasil!'
    };
  }

  async function checkTrustedDeviceSession() {
    let deviceToken = '';
    try { deviceToken = localStorage.getItem(KEY_DEVICE_TOKEN) || ''; } catch(e){}
    const existingStudent = getCurrentStudent();
    const validJwt = await getValidStudentAccessToken();

    // Transisi ketat JWT (SEC-01/SEC-04): sesi lama tanpa JWT diminta 1x login ulang OTP
    if (!validJwt) {
      if (existingStudent || deviceToken) {
        await logoutStudent();
        return {
          authenticated: false,
          kicked: true,
          message: 'Pembaruan keamanan aktif: silakan login ulang 1x dengan kode OTP email untuk mengaktifkan sesi aman.'
        };
      }
      return { authenticated: false, student: null };
    }

    if (!deviceToken) {
      if (existingStudent && existingStudent.email && !isEmailWhitelisted(existingStudent.email)) {
        await syncSingleWhitelistEmailFromSupabase(existingStudent.email);
      }
      return { authenticated: !!existingStudent, student: existingStudent };
    }

    const cfg = getSupabaseConfig();
    const stuHeaders = await buildSupabaseHeaders('student');
    if (!cfg || !cfg.url || !stuHeaders) {
      return { authenticated: !!existingStudent, student: existingStudent };
    }

    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(`${cleanUrl}/rest/v1/trusted_devices?device_token=eq.${encodeURIComponent(deviceToken)}&select=id,student_email,device_name,expires_at`, {
        headers: stuHeaders
      });

      if (!resp.ok) {
        return { authenticated: !!existingStudent, student: existingStudent };
      }

      const rows = await resp.json();
      if (!Array.isArray(rows) || rows.length === 0) {
        await logoutStudent();
        return {
          authenticated: false,
          kicked: true,
          message: 'Sesi perangkat ini telah dikeluarkan karena akun digunakan di perangkat lain (maksimal 2 perangkat aktif).'
        };
      }

      const dev = rows[0];
      const isExpired = new Date(dev.expires_at) < new Date();
      if (isExpired) {
        await logoutStudent();
        return {
          authenticated: false,
          expired: true,
          message: 'Masa aktif 60 hari untuk perangkat ini telah berakhir. Silakan minta kode OTP baru.'
        };
      }

      const nowIso = new Date().toISOString();
      fetch(`${cleanUrl}/rest/v1/trusted_devices?id=eq.${dev.id}`, {
        method: 'PATCH',
        headers: Object.assign({}, stuHeaders, { 'Content-Type': 'application/json' }),
        body: JSON.stringify({ last_active: nowIso })
      }).catch(() => {});

      if (!isEmailWhitelisted(dev.student_email)) {
        try { await syncSingleWhitelistEmailFromSupabase(dev.student_email); } catch(e){}
      }

      loginStudent(dev.student_email);
      return {
        authenticated: true,
        student: getCurrentStudent(),
        deviceName: dev.device_name
      };
    } catch(e) {
      return { authenticated: !!existingStudent, student: existingStudent };
    }
  }

  // Hitung Level Siswa berdasarkan jumlah hari tuntas
  function getStudentLevel(completedDays = 0) {
    if (completedDays >= 7) {
      return {
        levelNumber: 4,
        title: 'Level 4: Kreator Animasi Mandiri',
        statusBadge: 'Alumni Terverifikasi',
        badgeSvg: 'assets/badges/level-4.svg',
        desc: 'Selamat! Anda telah menuntaskan seluruh materi 7 hari dan siap berkarya secara mandiri.'
      };
    }
    if (completedDays >= 4) {
      return {
        levelNumber: 3,
        title: 'Level 3: Perangkai Adegan & Suara',
        statusBadge: 'Tingkat Menengah',
        badgeSvg: 'assets/badges/level-3.svg',
        desc: 'Hebat! Anda sudah menguasai pembuatan alur cerita fakta dan integrasi narasi suara AI.'
      };
    }
    if (completedDays >= 2) {
      return {
        levelNumber: 2,
        title: 'Level 2: Penjelajah Gambar & Karakter',
        statusBadge: 'Tingkat Dasar Lanjutan',
        badgeSvg: 'assets/badges/level-2.svg',
        desc: 'Bagus sekali! Anda telah belajar membuat gambar dan karakter yang konsisten.'
      };
    }
    return {
      levelNumber: 1,
      title: 'Level 1: Pemula Antusias',
      statusBadge: 'Langkah Pertama',
      badgeSvg: 'assets/badges/level-1.svg',
      desc: 'Selamat datang! Mari mulai praktik langkah demi langkah dari Day 1.'
    };
  }

  function isDayAccessible(dayNumber) {
    if (dayNumber === 1 || dayNumber === '1') return true;
    const student = getCurrentStudent();
    const jwt = getStudentJwtRecord();
    if (!student || !student.email || !jwt || !jwt.accessToken) return false;
    return isEmailWhitelisted(student.email);
  }

  // ==========================================================================
  // MODULES & CATEGORIES MANAGEMENT
  // ==========================================================================
  function getModuleCategories() {
    try {
      const raw = localStorage.getItem(KEY_COURSES);
      if (!raw) {
        localStorage.setItem(KEY_COURSES, JSON.stringify(DEFAULT_MODULE_CATEGORIES));
        return DEFAULT_MODULE_CATEGORIES;
      }
      let data = JSON.parse(raw);
      if (!Array.isArray(data) || data.length === 0) {
        data = DEFAULT_MODULE_CATEGORIES;
        localStorage.setItem(KEY_COURSES, JSON.stringify(data));
        return data;
      }

      // Pastikan semua default cards yang penting ada (jika belum ada sama sekali di kategori mana pun)
      const allExistingCardIds = new Set();
      data.forEach(cat => {
        if (Array.isArray(cat.cards)) {
          cat.cards.forEach(c => {
            if (c && c.id) allExistingCardIds.add(c.id);
          });
        } else {
          cat.cards = [];
        }
      });

      let changed = false;
      DEFAULT_MODULE_CATEGORIES.forEach(defCat => {
        defCat.cards.forEach(defCard => {
          if (!allExistingCardIds.has(defCard.id)) {
            let targetCat = data.find(c => c.categoryTitle === defCat.categoryTitle);
            if (!targetCat) targetCat = data[0];
            if (targetCat) {
              if (defCard.id === 'card-character-sheet') {
                const idx7 = targetCat.cards.findIndex(c => c.id === 'card-7hari');
                if (idx7 !== -1) {
                  targetCat.cards.splice(idx7 + 1, 0, JSON.parse(JSON.stringify(defCard)));
                } else {
                  targetCat.cards.unshift(JSON.parse(JSON.stringify(defCard)));
                }
              } else {
                targetCat.cards.push(JSON.parse(JSON.stringify(defCard)));
              }
              allExistingCardIds.add(defCard.id);
              changed = true;
            }
          }
        });
      });

      // Pastikan seluruh modul terarah ke module viewer interaktif (tidak ada pop-up video MVP)
      data.forEach(cat => {
        if (Array.isArray(cat.cards)) {
          cat.cards.forEach(c => {
            if (c && c.id && c.id !== 'card-7hari') {
              if (c.type === 'single_video' || !c.url || c.url === '#' || c.url.startsWith('javascript:')) {
                c.url = 'module.html?id=' + encodeURIComponent(c.id);
                c.type = 'interactive_module';
                changed = true;
              }
              if (c.id === 'card-character-sheet') {
                c.url = 'module.html?id=card-character-sheet';
                c.type = 'interactive_module';
                c.thumbnail = c.thumbnail || 'cs-thumbnail.jpeg';
                c.badge = c.badge || 'Pendalaman Fundamental';
                changed = true;
              }
            }
          });
        }
      });

      if (changed) {
        localStorage.setItem(KEY_COURSES, JSON.stringify(data));
      }
      return data;
    } catch(e) {
      return DEFAULT_MODULE_CATEGORIES;
    }
  }

  function syncDefaultModules(forceReset = false) {
    if (forceReset) {
      localStorage.setItem(KEY_COURSES, JSON.stringify(DEFAULT_MODULE_CATEGORIES));
      return DEFAULT_MODULE_CATEGORIES;
    }
    localStorage.removeItem(KEY_COURSES);
    const refreshed = getModuleCategories();
    return refreshed;
  }

  function saveModuleCategories(categories) {
    localStorage.setItem(KEY_COURSES, JSON.stringify(categories));
    try { saveGlobalSettingToSupabase('courses', categories); } catch(e){}
    return categories;
  }

  function addCardToCategory(categoryIndex, cardData) {
    const list = getModuleCategories();
    if (categoryIndex >= 0 && categoryIndex < list.length) {
      if (!cardData.id) cardData.id = 'card-' + Date.now();
      list[categoryIndex].cards.push(cardData);
      saveModuleCategories(list);
      return true;
    }
    return false;
  }

  function createNewCategory(title, subtitle = '') {
    const list = getModuleCategories();
    list.push({
      categoryTitle: title,
      categorySubtitle: subtitle,
      cards: []
    });
    saveModuleCategories(list);
    return list;
  }

  function updateCategory(catIdx, title, subtitle = '') {
    const list = getModuleCategories();
    if (catIdx >= 0 && catIdx < list.length) {
      list[catIdx].categoryTitle = title;
      list[catIdx].categorySubtitle = subtitle;
      saveModuleCategories(list);
      return true;
    }
    return false;
  }

  function deleteCategory(catIdx) {
    const list = getModuleCategories();
    if (catIdx >= 0 && catIdx < list.length) {
      list.splice(catIdx, 1);
      saveModuleCategories(list);
      return true;
    }
    return false;
  }

  function moveCategory(catIdx, direction) {
    const list = getModuleCategories();
    const targetIdx = catIdx + direction;
    if (targetIdx < 0 || targetIdx >= list.length) return false;
    const item = list.splice(catIdx, 1)[0];
    list.splice(targetIdx, 0, item);
    saveModuleCategories(list);
    return true;
  }

  function moveCard(catIdx, cardIdx, direction) {
    const list = getModuleCategories();
    if (!list[catIdx] || !list[catIdx].cards) return false;
    const cards = list[catIdx].cards;
    const targetIdx = cardIdx + direction;
    if (targetIdx < 0 || targetIdx >= cards.length) return false;
    const item = cards.splice(cardIdx, 1)[0];
    cards.splice(targetIdx, 0, item);
    saveModuleCategories(list);
    return true;
  }

  function transferCardCategory(fromCatIdx, cardIdx, toCatIdx) {
    const list = getModuleCategories();
    toCatIdx = parseInt(toCatIdx, 10);
    if (!list[fromCatIdx] || !list[toCatIdx]) return false;
    const item = list[fromCatIdx].cards.splice(cardIdx, 1)[0];
    if (item) {
      list[toCatIdx].cards.push(item);
      saveModuleCategories(list);
      return true;
    }
    return false;
  }

  function deleteCard(catIdx, cardIdx) {
    const list = getModuleCategories();
    if (list[catIdx] && list[catIdx].cards && list[catIdx].cards[cardIdx]) {
      list[catIdx].cards.splice(cardIdx, 1);
      saveModuleCategories(list);
      return true;
    }
    return false;
  }

  function updateCardData(catIdx, cardIdx, patchData) {
    const list = getModuleCategories();
    if (list[catIdx] && list[catIdx].cards && list[catIdx].cards[cardIdx]) {
      Object.assign(list[catIdx].cards[cardIdx], patchData);
      saveModuleCategories(list);
      return true;
    }
    return false;
  }

  function toggleCardVisibility(catIdx, cardIdx) {
    const list = getModuleCategories();
    if (list[catIdx] && list[catIdx].cards && list[catIdx].cards[cardIdx]) {
      const card = list[catIdx].cards[cardIdx];
      card.isHidden = !card.isHidden;
      saveModuleCategories(list);
      return { success: true, isHidden: card.isHidden, card };
    }
    return { success: false, message: 'Kartu tidak ditemukan.' };
  }

  function setCardVisibility(catIdx, cardIdx, isHidden) {
    const list = getModuleCategories();
    if (list[catIdx] && list[catIdx].cards && list[catIdx].cards[cardIdx]) {
      list[catIdx].cards[cardIdx].isHidden = !!isHidden;
      saveModuleCategories(list);
      return { success: true, isHidden: list[catIdx].cards[cardIdx].isHidden };
    }
    return { success: false, message: 'Kartu tidak ditemukan.' };
  }

  function toggleCategoryVisibility(catIdx) {
    const list = getModuleCategories();
    if (list[catIdx]) {
      list[catIdx].isHidden = !list[catIdx].isHidden;
      saveModuleCategories(list);
      return { success: true, isHidden: list[catIdx].isHidden, category: list[catIdx] };
    }
    return { success: false, message: 'Kategori tidak ditemukan.' };
  }

  function findCardById(cardId) {
    const list = getModuleCategories();
    for (let catIdx = 0; catIdx < list.length; catIdx++) {
      const cards = list[catIdx].cards || [];
      for (let cardIdx = 0; cardIdx < cards.length; cardIdx++) {
        if (cards[cardIdx].id === cardId) {
          return { card: cards[cardIdx], catIdx, cardIdx, category: list[catIdx] };
        }
      }
    }
    return null;
  }

  // ==========================================================================
  // IMAGE COMPRESSION & UPLOAD UTILITY (OFFLINE-FIRST CANVAS BASE64)
  // ==========================================================================
  function compressAndReadImage(file, maxWidth = 800, quality = 0.82) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type || !file.type.startsWith('image/')) {
        return reject(new Error('Berkas yang dipilih harus berupa file foto gambar (JPG, PNG, atau WebP).'));
      }
      const reader = new FileReader();
      reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
          let width = img.width;
          let height = img.height;
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          // Latar belakang putih agar PNG transparan tetap jernih
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve(dataUrl);
        };
        img.onerror = function() {
          reject(new Error('Gagal memuat gambar dari file yang dipilih.'));
        };
        img.src = e.target.result;
      };
      reader.onerror = function() {
        reject(new Error('Gagal membaca berkas dari perangkat.'));
      };
      reader.readAsDataURL(file);
    });
  }

  const STORAGE_MEDIA_BUCKET = 'lms-media';

  function dataUrlToBlob(dataUrl) {
    const parts = String(dataUrl || '').split(',');
    const metaMatch = parts[0].match(/data:([^;]+);base64/i);
    const mimeType = metaMatch ? metaMatch[1] : 'image/jpeg';
    const binary = atob(parts[1] || '');
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new Blob([bytes], { type: mimeType });
  }

  async function uploadImageAsset(file, options = {}) {
    const opts = options || {};
    const maxWidth = opts.maxWidth || 900;
    const quality = opts.quality || 0.82;
    const folder = String(opts.folder || 'uploads').replace(/[^a-z0-9/_-]/gi, '').replace(/^\/+|\/+$/g, '') || 'uploads';

    const dataUrl = await compressAndReadImage(file, maxWidth, quality);
    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      return { success: true, url: dataUrl, storage: false };
    }

    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const blob = dataUrlToBlob(dataUrl);
      const ext = (blob.type === 'image/png') ? 'png' : ((blob.type === 'image/webp') ? 'webp' : 'jpg');
      const randHex = Math.random().toString(16).slice(2, 8);
      const objectPath = `${folder}/${Date.now()}-${randHex}.${ext}`;

      const headers = await buildSupabaseHeaders('admin', {
        'Content-Type': blob.type || 'image/jpeg',
        'x-upsert': 'true',
        'cache-control': '31536000'
      });
      if (!headers) {
        return { success: false, url: '', storage: false, status: 401, message: 'Login Admin dibutuhkan untuk mengunggah media ke Cloud.' };
      }

      const resp = await fetch(`${cleanUrl}/storage/v1/object/${STORAGE_MEDIA_BUCKET}/${objectPath}`, {
        method: 'POST',
        headers,
        body: blob
      });

      if (resp.ok) {
        const publicUrl = `${cleanUrl}/storage/v1/object/public/${STORAGE_MEDIA_BUCKET}/${objectPath}`;
        return { success: true, url: publicUrl, storage: true };
      }
      return { success: false, url: '', storage: false, status: resp.status, message: 'Gagal mengunggah gambar (' + resp.status + ').' };
    } catch(e) {
      return { success: false, url: '', storage: false, message: e.message };
    }
  }

  // ==========================================================================
  // INFORMASI & TOOLS SETTINGS
  // ==========================================================================
  function detectPlatform(item) {
    if (!item) return 'Web Tool';
    if (item.platform && item.platform !== 'Auto' && item.platform !== 'Otomatis') {
      return item.platform;
    }
    const text = ((item.title || item.name || '') + ' ' + (item.url || '') + ' ' + (item.desc || '')).toLowerCase();
    if (text.includes('gemini')) return 'Gemini';
    if (text.includes('chatgpt') || text.includes('openai') || text.includes('custom gpt')) return 'ChatGPT';
    if (text.includes('flow') || text.includes('labs.google')) return 'Google Labs';
    if (text.includes('aistudio') || text.includes('speech') || text.includes('voice')) return 'Voice Studio';
    if (text.includes('leonardo')) return 'Leonardo AI';
    if (text.includes('figma')) return 'Figma';
    if (text.includes('relay') || text.includes('firefox')) return 'Firefox Relay';
    return 'Web Tool';
  }

  function formatWhatsAppLink(phone, message) {
    if (!phone) return '#';
    let clean = String(phone).replace(/[^\d]/g, '');
    if (clean.startsWith('0')) {
      clean = '62' + clean.slice(1);
    }
    const textParam = message ? ('?text=' + encodeURIComponent(message)) : '';
    return 'https://wa.me/' + clean + textParam;
  }

  function getInfoSettings() {
    try {
      const raw = localStorage.getItem(KEY_INFO);
      if (!raw) {
        localStorage.setItem(KEY_INFO, JSON.stringify(DEFAULT_INFO));
        return DEFAULT_INFO;
      }
      const data = JSON.parse(raw);
      let changed = false;

      // Mentor 1 Migration / Fallback
      if (!data.mentor1 || typeof data.mentor1 !== 'object') {
        data.mentor1 = Object.assign({}, DEFAULT_INFO.mentor1);
        changed = true;
      } else {
        if (!data.mentor1.name) data.mentor1.name = DEFAULT_INFO.mentor1.name;
        if (!data.mentor1.phone) data.mentor1.phone = DEFAULT_INFO.mentor1.phone;
        if (!data.mentor1.role) data.mentor1.role = DEFAULT_INFO.mentor1.role;
      }

      // Mentor 2 Migration / Fallback
      if (!data.mentor2 || typeof data.mentor2 !== 'object') {
        data.mentor2 = Object.assign({}, DEFAULT_INFO.mentor2);
        changed = true;
      } else {
        if (!data.mentor2.name) data.mentor2.name = DEFAULT_INFO.mentor2.name;
        if (!data.mentor2.phone) data.mentor2.phone = DEFAULT_INFO.mentor2.phone;
        if (!data.mentor2.role) data.mentor2.role = DEFAULT_INFO.mentor2.role;
      }

      // Announcements Migration / Fallback
      if (!Array.isArray(data.announcements) || data.announcements.length === 0) {
        data.announcements = DEFAULT_INFO.announcements.slice();
        changed = true;
      }

      // Important Links Normalization
      if (!Array.isArray(data.importantLinks) || data.importantLinks.length === 0) {
        data.importantLinks = JSON.parse(JSON.stringify(DEFAULT_INFO.importantLinks));
        changed = true;
      } else {
        // Hapus link legacy 'Asdos Member Hub' jika masih tersisa
        const filtered = data.importantLinks.filter(l => {
          const t = (l.title || '').toLowerCase();
          const u = (l.url || '').toLowerCase();
          return !t.includes('asdos member hub') && !u.includes('asdosmemberhub');
        });
        if (filtered.length !== data.importantLinks.length) {
          data.importantLinks = filtered;
          changed = true;
        }
        // Pastikan setiap link punya platform & badge
        data.importantLinks.forEach(link => {
          if (!link.platform) {
            link.platform = detectPlatform(link);
            changed = true;
          }
          if (!link.badge) {
            link.badge = link.platform;
            changed = true;
          }
        });
      }

      // Tools Asdos Normalization
      if (!Array.isArray(data.toolsAsdos) || data.toolsAsdos.length === 0) {
        data.toolsAsdos = JSON.parse(JSON.stringify(DEFAULT_INFO.toolsAsdos));
        changed = true;
      } else {
        data.toolsAsdos.forEach(tool => {
          if (!tool.platform) {
            tool.platform = detectPlatform(tool);
            changed = true;
          }
          if (!tool.badge) {
            tool.badge = tool.platform;
            changed = true;
          }
        });
      }

      if (changed) {
        localStorage.setItem(KEY_INFO, JSON.stringify(data));
      }
      return data;
    } catch(e) {
      return DEFAULT_INFO;
    }
  }

  function saveInfoSettings(data) {
    localStorage.setItem(KEY_INFO, JSON.stringify(data));
    try { saveGlobalSettingToSupabase('info_settings', data); } catch(e){}
    return data;
  }

  function saveMentorsConfig(mentor1, mentor2) {
    const info = getInfoSettings();
    if (mentor1) info.mentor1 = Object.assign(info.mentor1 || {}, mentor1);
    if (mentor2) info.mentor2 = Object.assign(info.mentor2 || {}, mentor2);
    saveInfoSettings(info);
    return { mentor1: info.mentor1, mentor2: info.mentor2 };
  }

  function addImportantLink(linkObj) {
    const info = getInfoSettings();
    if (!info.importantLinks) info.importantLinks = [];
    info.importantLinks.push(linkObj);
    saveInfoSettings(info);
    return info.importantLinks;
  }

  function updateImportantLink(idx, linkObj) {
    const info = getInfoSettings();
    if (info.importantLinks && info.importantLinks[idx]) {
      info.importantLinks[idx] = linkObj;
      saveInfoSettings(info);
      return true;
    }
    return false;
  }

  function deleteImportantLink(idx) {
    const info = getInfoSettings();
    if (info.importantLinks && info.importantLinks[idx]) {
      info.importantLinks.splice(idx, 1);
      saveInfoSettings(info);
      return true;
    }
    return false;
  }

  function moveImportantLink(idx, direction) {
    const info = getInfoSettings();
    const list = info.importantLinks || [];
    const target = idx + direction;
    if (target < 0 || target >= list.length) return false;
    const item = list.splice(idx, 1)[0];
    list.splice(target, 0, item);
    saveInfoSettings(info);
    return true;
  }

  function addToolAsdos(toolObj) {
    const info = getInfoSettings();
    if (!info.toolsAsdos) info.toolsAsdos = [];
    info.toolsAsdos.push(toolObj);
    saveInfoSettings(info);
    return info.toolsAsdos;
  }

  function updateToolAsdos(idx, toolObj) {
    const info = getInfoSettings();
    if (info.toolsAsdos && info.toolsAsdos[idx]) {
      info.toolsAsdos[idx] = toolObj;
      saveInfoSettings(info);
      return true;
    }
    return false;
  }

  function deleteToolAsdos(idx) {
    const info = getInfoSettings();
    if (info.toolsAsdos && info.toolsAsdos[idx]) {
      info.toolsAsdos.splice(idx, 1);
      saveInfoSettings(info);
      return true;
    }
    return false;
  }

  function moveToolAsdos(idx, direction) {
    const info = getInfoSettings();
    const list = info.toolsAsdos || [];
    const target = idx + direction;
    if (target < 0 || target >= list.length) return false;
    const item = list.splice(idx, 1)[0];
    list.splice(target, 0, item);
    saveInfoSettings(info);
    return true;
  }

  // ==========================================================================
  // PROMPTS BANK MANAGEMENT
  // ==========================================================================
  const LEGACY_HIDDEN_SEED_IDS = new Set(['prompt-1', 'prompt-2', 'prompt-3', 'prompt-4']);

  function getPrompts() {
    try {
      const raw = localStorage.getItem(KEY_PROMPTS);
      if (!raw) {
        localStorage.setItem(KEY_PROMPTS, JSON.stringify(DEFAULT_PROMPTS));
        return DEFAULT_PROMPTS;
      }
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map(p => {
          if (p && LEGACY_HIDDEN_SEED_IDS.has(String(p.id || '')) && p.isHidden === undefined && p.promptTextEditedInAdmin !== true) {
            return Object.assign({}, p, { isHidden: true });
          }
          return p;
        });
      }
      return DEFAULT_PROMPTS;
    } catch(e) {
      return DEFAULT_PROMPTS;
    }
  }

  function savePrompts(list) {
    localStorage.setItem(KEY_PROMPTS, JSON.stringify(list));
    try { saveGlobalSettingToSupabase('prompts', list); } catch(e){}
    return list;
  }

  function addPrompt(promptObj) {
    const list = getPrompts();
    if (!promptObj.id) promptObj.id = 'prompt-' + Date.now();
    list.push(promptObj);
    savePrompts(list);
    return promptObj;
  }

  function deletePrompt(id) {
    const list = getPrompts();
    const filtered = list.filter(p => p.id !== id);
    savePrompts(filtered);
    return filtered;
  }

  function updatePrompt(id, patch) {
    const list = getPrompts();
    const idx = list.findIndex(p => p.id === id);
    if (idx < 0) return null;
    list[idx] = Object.assign({}, list[idx], patch, { id });
    savePrompts(list);
    return list[idx];
  }

  function movePrompt(id, direction) {
    const list = getPrompts();
    const idx = list.findIndex(p => p.id === id);
    if (idx < 0) return false;
    const target = idx + direction;
    if (target < 0 || target >= list.length) return false;
    const item = list.splice(idx, 1)[0];
    list.splice(target, 0, item);
    savePrompts(list);
    return true;
  }

  function togglePromptVisibility(id) {
    const list = getPrompts();
    const idx = list.findIndex(p => String(p.id) === String(id));
    if (idx < 0) return { success: false, message: 'Prompt tidak ditemukan.' };
    list[idx].isHidden = !list[idx].isHidden;
    savePrompts(list);
    return { success: true, isHidden: !!list[idx].isHidden, prompt: list[idx] };
  }

  function getPromptTier(p) {
    return (p && p.tier === 'community') ? 'community' : 'official';
  }

  function getPromptStudioRole(p) {
    if (!p) return 'video';
    if (p.studioRole === 'video' || p.studioRole === 'style' || p.studioRole === 'revision') {
      return p.studioRole;
    }
    const cat = String(p.category || '').toLowerCase();
    const titleLow = String(p.title || '').toLowerCase();
    if (cat.indexOf('revisi') !== -1 || titleLow.indexOf('revisi') !== -1) return 'revision';
    if (cat.indexOf('gaya') !== -1 || titleLow.indexOf('prompt visual') !== -1) return 'style';
    return 'video';
  }

  function mergeStudioCatalogPrompts(existingList, catalogItems) {
    const base = Array.isArray(existingList) ? existingList.slice() : [];
    const extras = Array.isArray(catalogItems) ? catalogItems : [];
    const indexById = new Map();
    base.forEach((p, idx) => {
      const pid = String((p && p.id) || '').trim();
      if (pid && !indexById.has(pid)) indexById.set(pid, idx);
    });
    const existingIds = new Set(indexById.keys());
    const existingTitles = new Set(base.map(p => String((p && p.title) || '').toLowerCase().trim()).filter(Boolean));
    let addedCount = 0;
    let updatedCount = 0;

    extras.forEach(item => {
      if (!item || !item.id || !item.title) return;
      const cid = String(item.id).trim();
      const cTitle = String(item.title).toLowerCase().trim();

      if (indexById.has(cid)) {
        const idx = indexById.get(cid);
        const ex = base[idx] || {};
        const patch = {};
        let changed = false;

        const metaKeys = ['group', 'groupLabel', 'badge', 'styleLock', 'previewBg', 'previewBadge', 'previewTag', 'studioCategory'];
        metaKeys.forEach(k => {
          if (item[k] !== undefined && (ex[k] === undefined || ex[k] === '')) {
            patch[k] = item[k];
            changed = true;
          }
        });
        if (item.formSchema && !ex.formSchema) {
          patch.formSchema = item.formSchema;
          changed = true;
        }

        const adminLocked = ex.promptTextEditedInAdmin === true;
        if (item.upgradeLegacy === true && !adminLocked) {
          if (ex.title !== item.title) { patch.title = item.title; changed = true; }
          if (item.category && ex.category !== item.category) { patch.category = item.category; changed = true; }
          if (item.studioCategory && ex.studioCategory !== item.studioCategory) { patch.studioCategory = item.studioCategory; changed = true; }
          if (item.shortSummary && ex.shortSummary !== item.shortSummary) { patch.shortSummary = item.shortSummary; changed = true; }
          if (item.description && ex.description !== item.description) { patch.description = item.description; changed = true; }
          if (item.promptText && ex.promptText !== item.promptText) { patch.promptText = item.promptText; changed = true; }
          if (item.imageUrl && ex.imageUrl !== item.imageUrl) { patch.imageUrl = item.imageUrl; changed = true; }
          if (item.styleLock && ex.styleLock !== item.styleLock) { patch.styleLock = item.styleLock; changed = true; }
          if (item.group && ex.group !== item.group) { patch.group = item.group; changed = true; }
          if (item.groupLabel && ex.groupLabel !== item.groupLabel) { patch.groupLabel = item.groupLabel; changed = true; }
          if (item.badge && ex.badge !== item.badge) { patch.badge = item.badge; changed = true; }
          if (item.formSchema && JSON.stringify(ex.formSchema || null) !== JSON.stringify(item.formSchema)) {
            patch.formSchema = item.formSchema;
            changed = true;
          }
        }

        if (changed) {
          base[idx] = Object.assign({}, ex, patch);
          updatedCount++;
        }
        return;
      }

      if (existingIds.has(cid) || existingTitles.has(cTitle)) return;
      const cloned = Object.assign({}, item, {
        tier: item.tier === 'community' ? 'community' : 'official',
        studioRole: item.studioRole || getPromptStudioRole(item),
        isHidden: !!item.isHidden
      });
      delete cloned.upgradeLegacy;
      base.push(cloned);
      indexById.set(cid, base.length - 1);
      existingIds.add(cid);
      existingTitles.add(cTitle);
      addedCount++;
    });

    return { list: base, addedCount: addedCount, updatedCount: updatedCount };
  }

  function syncStudioCatalogToCloud(catalogItems) {
    const current = getPrompts();
    const res = mergeStudioCatalogPrompts(current, catalogItems);
    if (res.addedCount > 0 || res.updatedCount > 0) {
      savePrompts(res.list);
    }
    return res;
  }

  function getPromptCategories() {
    try {
      const raw = localStorage.getItem(KEY_PROMPT_CATEGORIES);
      if (!raw) {
        localStorage.setItem(KEY_PROMPT_CATEGORIES, JSON.stringify(DEFAULT_PROMPT_CATEGORIES));
        return [...DEFAULT_PROMPT_CATEGORIES];
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        return [...DEFAULT_PROMPT_CATEGORIES];
      }
      return parsed.filter(c => typeof c === 'string' && c.trim().length > 0);
    } catch (e) {
      return [...DEFAULT_PROMPT_CATEGORIES];
    }
  }

  function savePromptCategories(list) {
    const clean = (Array.isArray(list) ? list : [])
      .map(c => (typeof c === 'string' ? c.trim() : ''))
      .filter((c, i, arr) => c && arr.indexOf(c) === i);
    const finalCats = clean.length > 0 ? clean : [...DEFAULT_PROMPT_CATEGORIES];
    localStorage.setItem(KEY_PROMPT_CATEGORIES, JSON.stringify(finalCats));
    try { saveGlobalSettingToSupabase('prompt_categories', finalCats); } catch (e) {}
    return finalCats;
  }

  function addPromptCategory(name) {
    const cleanName = (name || '').trim();
    if (!cleanName) return { success: false, message: 'Nama klasifikasi tidak boleh kosong.' };
    const cats = getPromptCategories();
    if (cats.some(c => c.toLowerCase() === cleanName.toLowerCase())) {
      return { success: false, message: `Klasifikasi "${cleanName}" sudah ada.` };
    }
    cats.push(cleanName);
    savePromptCategories(cats);
    return { success: true, categories: cats };
  }

  function renamePromptCategory(oldName, newName) {
    const cleanOld = (oldName || '').trim();
    const cleanNew = (newName || '').trim();
    if (!cleanOld || !cleanNew) return { success: false, message: 'Nama klasifikasi tidak valid.' };
    const cats = getPromptCategories();
    const idx = cats.indexOf(cleanOld);
    if (idx < 0) return { success: false, message: 'Klasifikasi tidak ditemukan.' };
    if (cleanOld.toLowerCase() !== cleanNew.toLowerCase() && cats.some(c => c.toLowerCase() === cleanNew.toLowerCase())) {
      return { success: false, message: `Klasifikasi "${cleanNew}" sudah ada.` };
    }
    cats[idx] = cleanNew;
    savePromptCategories(cats);

    const prompts = getPrompts();
    let promptsChanged = false;
    prompts.forEach(p => {
      if (p && p.category === cleanOld) {
        p.category = cleanNew;
        promptsChanged = true;
      }
    });
    if (promptsChanged) savePrompts(prompts);
    return { success: true, categories: cats };
  }

  function deletePromptCategory(name) {
    const cleanName = (name || '').trim();
    const cats = getPromptCategories();
    if (cats.length <= 1) return { success: false, message: 'Minimal harus ada 1 klasifikasi prompt.' };
    const nextCats = cats.filter(c => c !== cleanName);
    const fallback = nextCats.includes('Lainnya') ? 'Lainnya' : nextCats[0];
    savePromptCategories(nextCats);

    const prompts = getPrompts();
    let promptsChanged = false;
    prompts.forEach(p => {
      if (p && p.category === cleanName) {
        p.category = fallback;
        promptsChanged = true;
      }
    });
    if (promptsChanged) savePrompts(prompts);
    return { success: true, categories: nextCats, fallback };
  }

  function movePromptCategory(idx, direction) {
    const cats = getPromptCategories();
    const target = idx + direction;
    if (idx < 0 || idx >= cats.length || target < 0 || target >= cats.length) return false;
    const item = cats.splice(idx, 1)[0];
    cats.splice(target, 0, item);
    savePromptCategories(cats);
    return true;
  }

  // ==========================================================================
  // SUPABASE CONFIG & BACKUP
  // ==========================================================================
  const DEFAULT_SUPABASE = {
    url: 'https://jxfvwrhwidtidasctiif.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp4ZnZ3cmh3aWR0aWRhc2N0aWlmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTMyNDAzMjMsImV4cCI6MjEwODgxNjMyM30.hqFF5CJQpXC7YE0wYA5cxYSvUuJLZHjDMH7_hIqlAlE'
  };

  function cleanSupabaseUrl(url) {
    if (!url) return '';
    return url.trim().replace(/\/+$/, '').replace(/\/rest\/v1\/?$/, '');
  }

  function getSupabaseConfig() {
    try {
      const stored = JSON.parse(localStorage.getItem(KEY_SUPABASE) || '{}');
      if (stored.url && stored.anonKey) {
        return {
          url: cleanSupabaseUrl(stored.url),
          anonKey: stored.anonKey.trim(),
          updatedAt: stored.updatedAt
        };
      }
      return DEFAULT_SUPABASE;
    } catch(e) {
      return DEFAULT_SUPABASE;
    }
  }

  function saveSupabaseConfig(url, anonKey) {
    const cfg = {
      url: cleanSupabaseUrl(url || DEFAULT_SUPABASE.url),
      anonKey: (anonKey || DEFAULT_SUPABASE.anonKey).trim(),
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(KEY_SUPABASE, JSON.stringify(cfg));
    if (cfg.url && cfg.anonKey && isAdminContextPage()) {
      setTimeout(() => { syncWhitelistFromSupabase(true); }, 100);
    }
    return cfg;
  }

  async function pushWhitelistToSupabase(emailsArray, note = 'Input Admin Lynk.id') {
    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      return { success: false, reason: 'URL atau Anon Key Supabase belum diisi.' };
    }
    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const validEmails = (emailsArray || [])
        .map(em => (typeof em === 'string' ? em.trim().toLowerCase() : (em && em.email ? em.email.trim().toLowerCase() : '')))
        .filter(em => em && em.includes('@'));

      if (validEmails.length === 0) {
        return { success: true, count: 0, message: 'Tidak ada email valid untuk diunggah.' };
      }

      const payload = validEmails.map(em => {
        const itemObj = (emailsArray || []).find(x => (typeof x === 'object' && x && x.email && x.email.toLowerCase() === em));
        return {
          email: em,
          username: (itemObj && itemObj.username) ? itemObj.username : null,
          note: (itemObj && itemObj.note) ? itemObj.note : note
        };
      });

      const headers = await buildSupabaseHeaders('admin', {
        'Content-Type': 'application/json',
        'Prefer': 'resolution=merge-duplicates'
      });
      if (!headers) {
        return { success: false, status: 401, reason: 'Sesi Admin valid diperlukan untuk mengubah daftar member.' };
      }

      const resp = await fetch(`${cleanUrl}/rest/v1/whitelist_students?on_conflict=email`, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      });

      if (resp.ok || resp.status === 200 || resp.status === 201 || resp.status === 204) {
        return { success: true, count: validEmails.length };
      } else {
        const errText = await resp.text();
        console.error('Supabase push error:', resp.status, errText);
        return { success: false, status: resp.status, reason: errText };
      }
    } catch(e) {
      console.error('Supabase push exception:', e);
      return { success: false, reason: e.message };
    }
  }

  // ==========================================================================
  // CLOUD SETTINGS SYNC (DELTA updated_at + TTL CACHE + PAGE SCOPING)
  // ==========================================================================
  const KEY_SETTINGS_VERSIONS = 'asdos_lms_settings_versions_v1';
  const SETTINGS_META_TTL_MS = 10 * 60 * 1000;
  const CORE_SETTINGS_KEYS = ['courses', 'info_settings', 'prompts', 'prompt_categories', 'activation_code_config'];
  const PUBLIC_CORE_SETTINGS_KEYS = ['courses', 'info_settings', 'prompt_categories'];
  const MEMBER_CORE_SETTINGS_KEYS = ['courses', 'info_settings', 'prompts', 'prompt_categories'];
  let activeGlobalSyncPromise = null;

  function isAdminContextPage() {
    if (typeof window === 'undefined' || !window.location || !window.location.pathname) return false;
    const p = window.location.pathname.toLowerCase();
    return p.endsWith('/admin.html') || p === 'admin.html' || p.endsWith('/builder.html') || p === 'builder.html';
  }

  function isBuilderContextPage() {
    if (typeof window === 'undefined' || !window.location || !window.location.pathname) return false;
    const p = window.location.pathname.toLowerCase();
    return p.endsWith('/builder.html') || p === 'builder.html';
  }

  function getSettingsVersionsMeta() {
    try {
      const raw = localStorage.getItem(KEY_SETTINGS_VERSIONS);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object') {
        return {
          lastMetaCheckAt: Number(parsed.lastMetaCheckAt || 0),
          updatedAtByKey: (parsed.updatedAtByKey && typeof parsed.updatedAtByKey === 'object') ? parsed.updatedAtByKey : {}
        };
      }
    } catch(e){}
    return { lastMetaCheckAt: 0, updatedAtByKey: {} };
  }

  function saveSettingsVersionsMeta(meta) {
    try {
      localStorage.setItem(KEY_SETTINGS_VERSIONS, JSON.stringify(meta));
    } catch(e){}
  }

  function updateSettingsVersionMeta(key, updatedAt) {
    if (!key || !updatedAt) return;
    const meta = getSettingsVersionsMeta();
    meta.updatedAtByKey[key] = updatedAt;
    meta.lastMetaCheckAt = Date.now();
    saveSettingsVersionsMeta(meta);
  }

  function getLocalStorageKeyForSetting(key) {
    if (key === 'courses') return KEY_COURSES;
    if (key === 'info_settings') return KEY_INFO;
    if (key === 'prompts') return KEY_PROMPTS;
    if (key === 'prompt_categories') return KEY_PROMPT_CATEGORIES;
    if (key === 'hall_of_fame') return KEY_HALL_OF_FAME;
    if (key === 'activation_code_config') return KEY_ACTIVATION_CONFIG;
    if (key && key.startsWith('builder_card_')) return 'asdos_' + key;
    return null;
  }

  function isLocalGlobalSettingPresent(key) {
    try {
      const storageKey = getLocalStorageKeyForSetting(key);
      if (!storageKey) return false;
      const raw = localStorage.getItem(storageKey);
      return !!(raw && raw.length > 2);
    } catch(e) {
      return false;
    }
  }

  function applyGlobalSettingRowToLocal(row) {
    if (!row || !row.key) return { coursesChanged: false, infoChanged: false };
    let coursesChanged = false;
    let infoChanged = false;

    if (row.key === 'courses' && Array.isArray(row.value) && row.value.length > 0) {
      safeSetLocalStorage(KEY_COURSES, JSON.stringify(row.value), false);
      coursesChanged = true;
    } else if (row.key === 'info_settings' && row.value && typeof row.value === 'object') {
      safeSetLocalStorage(KEY_INFO, JSON.stringify(row.value), false);
      infoChanged = true;
    } else if (row.key === 'prompts' && Array.isArray(row.value)) {
      safeSetLocalStorage(KEY_PROMPTS, JSON.stringify(row.value), false);
      infoChanged = true;
    } else if (row.key === 'prompt_categories' && Array.isArray(row.value)) {
      safeSetLocalStorage(KEY_PROMPT_CATEGORIES, JSON.stringify(row.value), false);
      infoChanged = true;
    } else if (row.key === 'hall_of_fame' && Array.isArray(row.value)) {
      safeSetLocalStorage(KEY_HALL_OF_FAME, JSON.stringify(row.value), false);
      infoChanged = true;
    } else if (row.key === 'activation_code_config' && row.value && typeof row.value === 'object') {
      safeSetLocalStorage(KEY_ACTIVATION_CONFIG, JSON.stringify(row.value), false);
    } else if (row.key.startsWith('builder_card_') && row.value) {
      safeSetLocalStorage('asdos_' + row.key, JSON.stringify(row.value), false);
    }

    return { coursesChanged, infoChanged };
  }

  function getHallOfFame() {
    try {
      const raw = localStorage.getItem(KEY_HALL_OF_FAME);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveHallOfFame(list) {
    const clean = Array.isArray(list) ? list : [];
    try {
      localStorage.setItem(KEY_HALL_OF_FAME, JSON.stringify(clean));
    } catch (e) {}
    saveGlobalSettingToSupabase('hall_of_fame', clean);
    return clean;
  }

  function addHallOfFameItem(item) {
    const list = getHallOfFame();
    const rec = {
      id: 'hof-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      videoId: String(item.videoId || '').trim(),
      canonicalUrl: String(item.canonicalUrl || '').trim(),
      originalUrl: String(item.originalUrl || item.canonicalUrl || '').trim(),
      memberName: String(item.memberName || 'Member Asdos').trim(),
      tiktokHandle: String(item.tiktokHandle || '').trim(),
      title: String(item.title || 'Karya Animasi AI').trim(),
      category: String(item.category || 'Cerita').trim(),
      thumbnailUrl: String(item.thumbnailUrl || '').trim(),
      createdAt: new Date().toISOString()
    };
    list.unshift(rec);
    saveHallOfFame(list);
    return rec;
  }

  function deleteHallOfFameItem(id) {
    const next = getHallOfFame().filter(x => x && x.id !== id);
    return saveHallOfFame(next);
  }

  function moveHallOfFameItem(id, dir) {
    const list = getHallOfFame();
    const idx = list.findIndex(x => x && x.id === id);
    if (idx < 0) return list;
    const nextIdx = idx + (dir < 0 ? -1 : 1);
    if (nextIdx < 0 || nextIdx >= list.length) return list;
    const tmp = list[idx];
    list[idx] = list[nextIdx];
    list[nextIdx] = tmp;
    return saveHallOfFame(list);
  }

  async function saveGlobalSettingToSupabase(key, value) {
    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey || !key) return false;
    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const headers = await buildSupabaseHeaders('admin', {
        'Content-Type': 'application/json',
        'Prefer': 'resolution=merge-duplicates'
      });
      if (!headers) return false;
      const updatedAt = new Date().toISOString();
      const resp = await fetch(`${cleanUrl}/rest/v1/lms_global_settings?on_conflict=key`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          key: key,
          value: value,
          updated_at: updatedAt
        })
      });
      if (resp.ok) {
        updateSettingsVersionMeta(key, updatedAt);
      }
      return resp.ok;
    } catch(e) {
      return false;
    }
  }

  async function getGlobalSettingFromSupabase(key, force = false) {
    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey || !key) return null;
    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const headers = await buildSupabaseHeaders('student_or_admin');
      if (!headers) return null;
      const meta = getSettingsVersionsMeta();
      const hasLocal = isLocalGlobalSettingPresent(key);

      if (!force && hasLocal && meta.updatedAtByKey[key]) {
        const headResp = await fetch(
          `${cleanUrl}/rest/v1/lms_global_settings?key=eq.${encodeURIComponent(key)}&select=updated_at&limit=1`,
          { headers }
        );
        if (headResp.ok) {
          const headRows = await headResp.json();
          if (Array.isArray(headRows) && headRows.length > 0 && headRows[0].updated_at === meta.updatedAtByKey[key]) {
            return null;
          }
        }
      }

      const resp = await fetch(`${cleanUrl}/rest/v1/lms_global_settings?key=eq.${encodeURIComponent(key)}&select=value,updated_at&limit=1`, {
        headers
      });
      if (!resp.ok) return null;
      const rows = await resp.json();
      if (Array.isArray(rows) && rows.length > 0 && rows[0].value !== undefined) {
        applyGlobalSettingRowToLocal({ key: key, value: rows[0].value });
        if (rows[0].updated_at) {
          updateSettingsVersionMeta(key, rows[0].updated_at);
        }
        return rows[0].value;
      }
      return null;
    } catch(e) {
      return null;
    }
  }

  function getStudentProgress(email, cardId) {
    if (!cardId) return null;
    try {
      const raw = localStorage.getItem('asdos_module_progress_' + cardId);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch(e) {
      return null;
    }
  }

  function saveStudentProgress(email, cardId, state) {
    if (!cardId || !state || typeof state !== 'object') return false;
    const prev = getStudentProgress(email, cardId);
    let wasLocalCompleted = false;
    try {
      wasLocalCompleted = localStorage.getItem('asdos_module_completed_' + cardId) === 'true';
    } catch(e) {}
    const wasCompleted = (prev && prev.completed) || wasLocalCompleted;
    const nextState = {
      cardIndex: Number.isFinite(state.cardIndex) ? state.cardIndex : 0,
      totalCards: Number.isFinite(state.totalCards) ? state.totalCards : 1,
      completed: Boolean(state.completed || wasCompleted),
      updatedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem('asdos_module_progress_' + cardId, JSON.stringify(nextState));
      localStorage.setItem('asdos_lms_last_activity_v1', JSON.stringify({
        kind: 'module',
        cardId: cardId,
        cardIndex: nextState.cardIndex,
        totalCards: nextState.totalCards,
        completed: nextState.completed,
        updatedAt: nextState.updatedAt
      }));
      if (nextState.completed) {
        localStorage.setItem('asdos_module_completed_' + cardId, 'true');
      }
    } catch(e) {}

    const cleanEmail = (email || '').trim().toLowerCase();
    const cfg = getSupabaseConfig();
    if (cleanEmail && cfg && cfg.url && cfg.anonKey) {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      (async () => {
        try {
          const headers = await buildSupabaseHeaders('student', {
            'Content-Type': 'application/json',
            'Prefer': 'resolution=merge-duplicates'
          });
          if (!headers) return;
          await fetch(`${cleanUrl}/rest/v1/student_progress?on_conflict=student_email,course_id`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
              student_email: cleanEmail,
              course_id: cardId,
              progress_state: nextState,
              last_active: nextState.updatedAt
            })
          });
        } catch(e) {}
      })();
    }
    return true;
  }

  async function fetchStudentProgressFromSupabase(email, cardId) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const cfg = getSupabaseConfig();
    if (!cleanEmail || !cardId || !cfg || !cfg.url || !cfg.anonKey) return null;
    try {
      const headers = await buildSupabaseHeaders('student');
      if (!headers) return null;
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(
        `${cleanUrl}/rest/v1/student_progress?student_email=eq.${encodeURIComponent(cleanEmail)}&course_id=eq.${encodeURIComponent(cardId)}&select=progress_state,last_active&limit=1`,
        { headers }
      );
      if (!resp.ok) return null;
      const rows = await resp.json();
      if (Array.isArray(rows) && rows.length > 0 && rows[0].progress_state) {
        const remoteState = rows[0].progress_state;
        try {
          localStorage.setItem('asdos_module_progress_' + cardId, JSON.stringify(remoteState));
          if (remoteState.completed) {
            localStorage.setItem('asdos_module_completed_' + cardId, 'true');
          }
        } catch(e) {}
        return remoteState;
      }
      return null;
    } catch(e) {
      return null;
    }
  }

  async function fetchAllStudentProgressFromSupabase(email) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const cfg = getSupabaseConfig();
    if (!cleanEmail || !cfg || !cfg.url || !cfg.anonKey) return { synced: false, count: 0 };
    try {
      const headers = await buildSupabaseHeaders('student');
      if (!headers) return { synced: false, count: 0 };
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(
        `${cleanUrl}/rest/v1/student_progress?student_email=eq.${encodeURIComponent(cleanEmail)}&select=course_id,progress_state,last_active`,
        { headers }
      );
      if (!resp.ok) return { synced: false, count: 0 };
      const rows = await resp.json();
      if (!Array.isArray(rows) || rows.length === 0) return { synced: true, count: 0 };

      let latestModActivity = null;
      try {
        const rawLast = localStorage.getItem('asdos_lms_last_activity_v1');
        if (rawLast) latestModActivity = JSON.parse(rawLast);
      } catch(e) {}

      rows.forEach(row => {
        if (!row || !row.course_id || !row.progress_state) return;
        const cid = String(row.course_id);
        const remote = row.progress_state;

        if (cid === 'core_7day_summary' && remote.days && typeof remote.days === 'object') {
          try {
            const rawLocal = localStorage.getItem('asdos_lms_progress_v32');
            const localDays = rawLocal ? JSON.parse(rawLocal) : {};
            let changed = false;
            Object.keys(remote.days).forEach(dayKey => {
              const rArr = remote.days[dayKey];
              if (!Array.isArray(rArr)) return;
              const lArr = Array.isArray(localDays[dayKey]) ? localDays[dayKey] : [];
              const merged = rArr.map((val, idx) => Boolean(val) || Boolean(lArr[idx]));
              if (merged.filter(Boolean).length > lArr.filter(Boolean).length) {
                localDays[dayKey] = merged;
                changed = true;
              }
            });
            if (changed) {
              localStorage.setItem('asdos_lms_progress_v32', JSON.stringify(localDays));
            }
          } catch(e) {}
          return;
        }

        try {
          let localState = null;
          const rawLocal = localStorage.getItem('asdos_module_progress_' + cid);
          if (rawLocal) localState = JSON.parse(rawLocal);

          const remoteTs = Date.parse(remote.updatedAt || row.last_active || '') || 0;
          const localTs = Date.parse((localState && localState.updatedAt) || '') || 0;
          const shouldAdopt = !localState
            || (remote.completed && !localState.completed)
            || (remoteTs > localTs && !(localState.completed && !remote.completed));

          if (shouldAdopt) {
            localStorage.setItem('asdos_module_progress_' + cid, JSON.stringify(remote));
          }
          if (remote.completed || (localState && localState.completed)) {
            localStorage.setItem('asdos_module_completed_' + cid, 'true');
          }

          if (remoteTs > (Date.parse((latestModActivity && latestModActivity.updatedAt) || '') || 0)) {
            latestModActivity = {
              kind: 'module',
              cardId: cid,
              cardIndex: remote.cardIndex || 0,
              totalCards: remote.totalCards || 1,
              completed: Boolean(remote.completed),
              updatedAt: remote.updatedAt || row.last_active
            };
          }
        } catch(e) {}
      });

      if (latestModActivity) {
        try {
          localStorage.setItem('asdos_lms_last_activity_v1', JSON.stringify(latestModActivity));
        } catch(e) {}
      }
      return { synced: true, count: rows.length };
    } catch(e) {
      return { synced: false, count: 0 };
    }
  }

  async function syncGlobalSettingsFromSupabase(options = {}) {
    if (activeGlobalSyncPromise) return activeGlobalSyncPromise;

    const opts = (typeof options === 'boolean') ? { force: options } : (options || {});
    const force = Boolean(opts.force || opts.forceDownload);
    const forceDownload = Boolean(opts.forceDownload);
    const includeBuilderCards = (typeof opts.includeBuilderCards === 'boolean')
      ? opts.includeBuilderCards
      : isBuilderContextPage();

    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) return false;

    const hasAdminJwt = Boolean(getAdminJwtRecord()?.accessToken);
    const hasStudentJwt = Boolean(getStudentJwtRecord()?.accessToken);
    const expectedCoreKeys = (isAdminContextPage() && hasAdminJwt)
      ? CORE_SETTINGS_KEYS
      : ((hasAdminJwt || hasStudentJwt) ? MEMBER_CORE_SETTINGS_KEYS : PUBLIC_CORE_SETTINGS_KEYS);

    const meta = getSettingsVersionsMeta();
    const coreCached = expectedCoreKeys.every(k => isLocalGlobalSettingPresent(k) && meta.updatedAtByKey[k]);
    if (!force && !includeBuilderCards && coreCached && (Date.now() - meta.lastMetaCheckAt) < SETTINGS_META_TTL_MS) {
      return true;
    }

    activeGlobalSyncPromise = (async () => {
      try {
        const cleanUrl = cleanSupabaseUrl(cfg.url);
        const headers = await buildSupabaseHeaders('student_or_admin');
        if (!headers) return false;

        // 1. Cek metadata ringan (~500 byte) — TIDAK mengunduh JSONB gambar jika versi sama
        const metaResp = await fetch(`${cleanUrl}/rest/v1/lms_global_settings?select=key,updated_at`, {
          headers
        });
        if (!metaResp.ok) return false;
        const metaRows = await metaResp.json();
        if (!Array.isArray(metaRows) || metaRows.length === 0) return false;

        const staleKeys = [];
        metaRows.forEach(r => {
          if (!r || !r.key) return;
          if (!includeBuilderCards && r.key.startsWith('builder_card_')) return;
          if (!isAdminContextPage() && (r.key === 'activation_code_config' || r.key === 'bot_mentor_rules')) return;
          const prevTs = meta.updatedAtByKey[r.key];
          if (forceDownload || !prevTs || prevTs !== r.updated_at || !isLocalGlobalSettingPresent(r.key)) {
            staleKeys.push(r.key);
          }
        });

        meta.lastMetaCheckAt = Date.now();
        saveSettingsVersionsMeta(meta);

        if (staleKeys.length === 0) {
          return true;
        }

        // 2. Unduh value HANYA untuk key yang benar-benar berubah atau belum tersimpan lokal
        const inExpr = staleKeys.map(k => '"' + String(k).replace(/"/g, '\\"') + '"').join(',');
        const resp = await fetch(
          `${cleanUrl}/rest/v1/lms_global_settings?key=in.(${encodeURIComponent(inExpr)})&select=key,value,updated_at`,
          { headers }
        );
        if (!resp.ok) return false;
        const rows = await resp.json();
        if (!Array.isArray(rows) || rows.length === 0) return false;

        let hasUpdatedCourses = false;
        let hasUpdatedInfo = false;

        rows.forEach(row => {
          const applied = applyGlobalSettingRowToLocal(row);
          if (applied.coursesChanged) hasUpdatedCourses = true;
          if (applied.infoChanged) hasUpdatedInfo = true;
          if (row && row.key && row.updated_at) {
            meta.updatedAtByKey[row.key] = row.updated_at;
          }
        });

        meta.lastMetaCheckAt = Date.now();
        saveSettingsVersionsMeta(meta);

        if (hasUpdatedCourses || hasUpdatedInfo) {
          if (typeof window !== 'undefined') {
            if (typeof window.renderDashboard === 'function') window.renderDashboard();
            if (typeof window.renderCurriculum === 'function') window.renderCurriculum();
            if (typeof window.renderCourseCategoriesAdmin === 'function') window.renderCourseCategoriesAdmin();
            if (typeof window.renderAdminPrompts === 'function') window.renderAdminPrompts();
          }
        }
        return true;
      } catch(e) {
        return false;
      } finally {
        activeGlobalSyncPromise = null;
      }
    })();

    return activeGlobalSyncPromise;
  }

  async function pushAllSettingsToSupabase() {
    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      return { success: false, message: 'URL atau Anon Key Supabase belum diisi.' };
    }
    try {
      const courses = getModuleCategories();
      const info = getInfoSettings();
      const prompts = getPrompts();
      const promptCategories = getPromptCategories();

      await saveGlobalSettingToSupabase('courses', courses);
      await saveGlobalSettingToSupabase('info_settings', info);
      await saveGlobalSettingToSupabase('prompts', prompts);
      await saveGlobalSettingToSupabase('prompt_categories', promptCategories);
      const actCfg = getActivationConfig();
      await saveGlobalSettingToSupabase('activation_code_config', actCfg);

      try {
        if (typeof localStorage !== 'undefined') {
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && k.startsWith('asdos_builder_card_')) {
              const subKey = k.replace('asdos_', '');
              try {
                const val = JSON.parse(localStorage.getItem(k));
                await saveGlobalSettingToSupabase(subKey, val);
              } catch(e){}
            }
          }
        }
      } catch(e){}

      return { success: true, message: 'Seluruh kurikulum, tools, link, dan modul berhasil diunggah ke Supabase Cloud!' };
    } catch(e) {
      return { success: false, message: 'Gagal mengunggah ke Supabase: ' + e.message };
    }
  }

  async function testSupabaseConnection() {
    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      return { success: false, message: 'URL atau Anon Key belum diisi.' };
    }
    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const adminHeaders = await buildSupabaseHeaders('admin');
      const targetUrl = adminHeaders
        ? `${cleanUrl}/rest/v1/whitelist_students?select=count`
        : `${cleanUrl}/rest/v1/lms_global_settings?key=eq.courses&select=key&limit=1`;
      const headers = adminHeaders || (await buildSupabaseHeaders('student_or_admin'));
      const resp = await fetch(targetUrl, { headers });
      if (resp.ok) {
        return {
          success: true,
          message: adminHeaders
            ? 'Koneksi Supabase + Sesi Admin terverifikasi aman!'
            : 'Koneksi ke Supabase Berhasil! Tabel pengaturan terhubung.'
        };
      } else {
        const errText = await resp.text();
        return { success: false, message: `Gagal (${resp.status}): ${errText}` };
      }
    } catch(e) {
      return { success: false, message: `Gagal terhubung: ${e.message}` };
    }
  }

  async function syncAllLocalWhitelistToSupabase() {
    const list = getWhitelist();
    if (!list || list.length === 0) return { success: true, count: 0 };
    return await pushWhitelistToSupabase(list, 'Sinkronisasi Awal');
  }

  // Auto-sync hanya dijalankan pada halaman Panel Admin/Builder (hemat egress di halaman publik/harian)
  if (typeof window !== 'undefined' && isAdminContextPage()) {
    setTimeout(() => { syncWhitelistFromSupabase(false); }, 300);
    setTimeout(() => { syncGlobalSettingsFromSupabase({ includeBuilderCards: isBuilderContextPage() }); }, 600);
  }

  const SUPABASE_SQL_SCHEMA = `-- Skema database LMS kini dikelola melalui file migrasi Supabase resmi:
-- 1. migrations/20261216_001_security_rls_hardening.sql
-- 2. migrations/20261217_002_security_rpcs_and_auto_backup.sql
-- Jalankan migrasi melalui Supabase CLI (supabase db push) atau SQL Editor Dashboard.
`;

  // ==========================================================================
  // ADMINISTRATOR AUTHENTICATION (SUPABASE AUTH JWT + public.admin_users)
  // ==========================================================================
  function isAdminEmail(email) {
    const clean = String(email || '').trim().toLowerCase();
    if (!clean) return false;
    const cur = getCurrentAdmin();
    return Boolean(cur && cur.email && String(cur.email).trim().toLowerCase() === clean);
  }

  async function loginAdminWithPassword(email, password) {
    const clean = (email || '').trim().toLowerCase();
    if (!clean || !clean.includes('@')) {
      return { success: false, message: 'Masukkan email Administrator yang valid.' };
    }
    if (!password) {
      return { success: false, message: 'Password wajib diisi.' };
    }

    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      return { success: false, message: 'Koneksi Supabase belum terkonfigurasi.' };
    }

    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(`${cleanUrl}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: {
          'apikey': cfg.anonKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: clean,
          password: password
        })
      });

      if (!resp.ok) {
        const errJson = await resp.json().catch(() => ({}));
        let errMsg = errJson.error_description || errJson.msg || '';
        if (errMsg.includes('Invalid login credentials')) {
          errMsg = 'Email atau password salah, atau akun belum dibuat di Supabase Auth.';
        }
        return {
          success: false,
          message: errMsg || 'Login gagal. Periksa email dan password Anda.'
        };
      }

      const data = await resp.json().catch(() => null);
      if (!data || !data.access_token) {
        return { success: false, message: 'Server tidak mengembalikan token sesi admin.' };
      }

      const isAdmin = await verifyAdminJwtServerSide(cleanUrl, cfg.anonKey, data.access_token);
      if (!isAdmin) {
        fetch(`${cleanUrl}/auth/v1/logout`, {
          method: 'POST',
          headers: {
            'apikey': cfg.anonKey,
            'Authorization': `Bearer ${data.access_token}`
          }
        }).catch(() => {});
        clearAdminJwtRecord();
        return {
          success: false,
          message: 'Akses ditolak: Akun ini belum terdaftar pada tabel Administrator (public.admin_users).'
        };
      }

      const rec = {
        email: clean,
        name: clean.split('@')[0],
        role: 'admin',
        accessToken: data.access_token,
        refreshToken: data.refresh_token || '',
        expiresAt: Date.now() + ((Number(data.expires_in) || 3600) * 1000),
        verifiedAdminAt: Date.now(),
        loggedInAt: new Date().toISOString()
      };
      saveAdminJwtRecord(rec);
      return { success: true, admin: rec };
    } catch(e) {
      return { success: false, message: 'Gagal menghubungi server: ' + e.message };
    }
  }

  async function sendAdminPasswordReset(email) {
    const clean = (email || '').trim().toLowerCase();
    if (!clean || !clean.includes('@')) {
      return {
        success: false,
        message: 'Masukkan alamat email Administrator yang valid terlebih dahulu.'
      };
    }

    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      return { success: false, message: 'Koneksi database Supabase belum terhubung.' };
    }

    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(`${cleanUrl}/auth/v1/recover`, {
        method: 'POST',
        headers: {
          'apikey': cfg.anonKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: clean })
      });

      if (resp.ok) {
        return {
          success: true,
          message: 'Jika email terdaftar sebagai Administrator, tautan pengaturan ulang password telah dikirim ke ' + clean + '.'
        };
      } else {
        const errJson = await resp.json().catch(() => ({}));
        return { success: false, message: errJson.msg || 'Gagal mengirim email reset password.' };
      }
    } catch(e) {
      return { success: false, message: 'Terjadi kesalahan: ' + e.message };
    }
  }

  function getCurrentAdmin() {
    const rec = getAdminJwtRecord();
    if (!rec || !rec.accessToken) return null;
    return rec;
  }

  function logoutAdmin() {
    const rec = getAdminJwtRecord();
    const cfg = getSupabaseConfig();
    clearAdminJwtRecord();
    if (rec && rec.accessToken && cfg && cfg.url && cfg.anonKey) {
      try {
        const cleanUrl = cleanSupabaseUrl(cfg.url);
        fetch(`${cleanUrl}/auth/v1/logout`, {
          method: 'POST',
          headers: {
            'apikey': cfg.anonKey,
            'Authorization': `Bearer ${rec.accessToken}`
          }
        }).catch(() => {});
      } catch(e) {}
    }
    return true;
  }

  // ==========================================================================
  // STUDENT REVIEWS (PUBLIC STARS/REVIEW) & PRIVATE SUGGESTIONS
  // ==========================================================================
  const KEY_LOCAL_REVIEWS = 'asdos_lms_local_reviews_v1';
  const KEY_REVIEW_SUBMITTED_PREFIX = 'asdos_review_submitted_';

  function getLocalReviewsList() {
    try {
      const raw = localStorage.getItem(KEY_LOCAL_REVIEWS);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveLocalReviewsList(list) {
    try {
      localStorage.setItem(KEY_LOCAL_REVIEWS, JSON.stringify(Array.isArray(list) ? list : []));
    } catch (e) {}
  }

  async function hasStudentSubmittedReview(email) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail) return false;
    try {
      if (localStorage.getItem(KEY_REVIEW_SUBMITTED_PREFIX + cleanEmail) === '1') {
        return true;
      }
    } catch (e) {}

    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      return getLocalReviewsList().some(r => String(r.student_email || '').toLowerCase() === cleanEmail);
    }

    try {
      const headers = await buildSupabaseHeaders('student');
      if (!headers) return false;
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(`${cleanUrl}/rest/v1/student_reviews?student_email=eq.${encodeURIComponent(cleanEmail)}&select=id&limit=1`, {
        headers
      });
      if (!resp.ok) return false;
      const rows = await resp.json();
      if (Array.isArray(rows) && rows.length > 0) {
        try { localStorage.setItem(KEY_REVIEW_SUBMITTED_PREFIX + cleanEmail, '1'); } catch (e) {}
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  async function verifyWhitelistEmailInCloud(email) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { found: false, username: '' };
    }

    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      return { found: false, username: '' };
    }

    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(`${cleanUrl}/rest/v1/rpc/check_student_email_whitelisted`, {
        method: 'POST',
        headers: {
          'apikey': cfg.anonKey,
          'Authorization': `Bearer ${cfg.anonKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ p_email: cleanEmail })
      });
      if (!resp.ok) return { found: false, username: '' };
      const data = await resp.json().catch(() => null);
      const row = Array.isArray(data) ? data[0] : data;
      if (row && row.found) {
        return { found: true, username: String(row.username || '').trim() };
      }
      return { found: false, username: '' };
    } catch (e) {
      return { found: false, username: '' };
    }
  }

  async function submitStudentReview(input) {
    const cleanEmail = String((input && input.studentEmail) || '').trim().toLowerCase();
    const cleanName = String((input && input.studentName) || 'Peserta Asdos').trim() || 'Peserta Asdos';
    const ratingNum = Math.max(1, Math.min(5, parseInt(input && input.rating, 10) || 0));
    const reviewText = String((input && input.reviewText) || '').trim();
    const suggestionText = String((input && input.suggestionText) || '').trim();
    const triggerSource = String((input && input.triggerSource) || '').trim();
    const allowOverwrite = (input && typeof input.allowOverwrite === 'boolean') ? input.allowOverwrite : true;
    const forceUnverifiedPending = Boolean(input && input.forceUnverifiedPending);

    if (!cleanEmail) {
      return { success: false, message: 'Identitas pengirim belum lengkap. Silakan lengkapi email atau kontak Anda.' };
    }
    if (!ratingNum || ratingNum < 1 || ratingNum > 5) {
      return { success: false, message: 'Silakan pilih rating 1 sampai 5 bintang terlebih dahulu.' };
    }
    if (!reviewText && !suggestionText) {
      return { success: false, message: 'Tuliskan review singkat atau saran Anda terlebih dahulu.' };
    }

    if (!allowOverwrite) {
      const exists = await hasStudentSubmittedReview(cleanEmail);
      if (exists) {
        return {
          success: false,
          alreadyExists: true,
          message: 'Email ini sudah pernah mengirimkan ulasan sebelumnya. Untuk mengubah ulasan, silakan login lewat Ruang Belajar.'
        };
      }
    }

    const isPublished = forceUnverifiedPending ? false : (ratingNum >= 4);
    const nowIso = new Date().toISOString();

    const payload = {
      student_email: cleanEmail,
      student_name: cleanName.slice(0, 60),
      rating: ratingNum,
      review_text: reviewText.slice(0, 1000),
      suggestion_text: suggestionText.slice(0, 1500),
      is_published: isPublished,
      is_suggestion_read: suggestionText ? false : true,
      trigger_source: triggerSource.slice(0, 40),
      updated_at: nowIso
    };

    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      const localList = getLocalReviewsList().filter(r => String(r.student_email || '').toLowerCase() !== cleanEmail);
      const localItem = Object.assign({ id: 'local-' + Date.now(), created_at: nowIso }, payload);
      localList.unshift(localItem);
      saveLocalReviewsList(localList);
      try { localStorage.setItem(KEY_REVIEW_SUBMITTED_PREFIX + cleanEmail, '1'); } catch (e) {}
      return { success: true, isPublished, review: localItem, offline: true };
    }

    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const preferHeader = allowOverwrite
        ? 'resolution=merge-duplicates,return=representation'
        : 'return=representation';
      const studentHeaders = await buildSupabaseHeaders('student', {
        'Content-Type': 'application/json',
        'Prefer': preferHeader
      });

      if (studentHeaders) {
        const endpoint = allowOverwrite
          ? `${cleanUrl}/rest/v1/student_reviews?on_conflict=student_email`
          : `${cleanUrl}/rest/v1/student_reviews`;

        const resp = await fetch(endpoint, {
          method: 'POST',
          headers: studentHeaders,
          body: JSON.stringify(payload)
        });

        if (!resp.ok) {
          if (resp.status === 409) {
            return {
              success: false,
              alreadyExists: true,
              message: 'Email ini sudah pernah mengirimkan ulasan sebelumnya. Untuk mengubah ulasan, silakan login lewat Ruang Belajar.'
            };
          }
          return { success: false, message: 'Gagal menyimpan ulasan (' + resp.status + '). Coba lagi sebentar lagi.' };
        }

        const rows = await resp.json().catch(() => []);
        const saved = (Array.isArray(rows) && rows[0]) ? rows[0] : Object.assign({ id: 'srv-' + Date.now(), created_at: nowIso }, payload);
        try { localStorage.setItem(KEY_REVIEW_SUBMITTED_PREFIX + cleanEmail, '1'); } catch (e) {}
        return { success: true, isPublished, review: saved };
      }

      // Jalur link ulasan publik (tanpa JWT student): lewat SECURITY DEFINER RPC
      const rpcResp = await fetch(`${cleanUrl}/rest/v1/rpc/submit_public_student_review`, {
        method: 'POST',
        headers: {
          'apikey': cfg.anonKey,
          'Authorization': `Bearer ${cfg.anonKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          p_student_email: cleanEmail,
          p_student_name: cleanName.slice(0, 60),
          p_rating: ratingNum,
          p_review_text: reviewText.slice(0, 1000),
          p_suggestion_text: suggestionText.slice(0, 1500),
          p_trigger_source: triggerSource.slice(0, 40),
          p_force_unverified_pending: forceUnverifiedPending
        })
      });

      const rpcData = await rpcResp.json().catch(() => null);
      if (!rpcResp.ok) {
        const msg = (rpcData && rpcData.message) ? String(rpcData.message) : '';
        if (rpcResp.status === 409 || msg.includes('ALREADY_SUBMITTED')) {
          return {
            success: false,
            alreadyExists: true,
            message: 'Email ini sudah pernah mengirimkan ulasan sebelumnya. Untuk mengubah ulasan, silakan login lewat Ruang Belajar.'
          };
        }
        return { success: false, message: 'Gagal menyimpan ulasan (' + rpcResp.status + '). Coba lagi sebentar lagi.' };
      }

      const row = Array.isArray(rpcData) ? rpcData[0] : rpcData;
      if (row && row.already_exists) {
        return {
          success: false,
          alreadyExists: true,
          message: 'Email ini sudah pernah mengirimkan ulasan sebelumnya. Untuk mengubah ulasan, silakan login lewat Ruang Belajar.'
        };
      }
      if (row && row.ok === false) {
        return { success: false, message: row.message || 'Gagal menyimpan ulasan.' };
      }

      try { localStorage.setItem(KEY_REVIEW_SUBMITTED_PREFIX + cleanEmail, '1'); } catch (e) {}
      return {
        success: true,
        isPublished: row && typeof row.is_published === 'boolean' ? row.is_published : isPublished,
        review: Object.assign({ id: (row && row.id) || ('rpc-' + Date.now()), created_at: nowIso }, payload)
      };
    } catch (e) {
      return { success: false, message: 'Koneksi sedang lambat. Gagal mengirim ulasan, silakan coba lagi.' };
    }
  }

  // PENTING: Halaman publik (index.html) HANYA membaca SQL view public_reviews (tanpa email & tanpa saran).
  async function fetchPublicReviews(limit = 30) {
    const safeLimit = Math.max(1, Math.min(100, Number(limit) || 30));
    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      return getLocalReviewsList()
        .filter(r => r && r.is_published && String(r.review_text || '').trim().length > 0)
        .map(r => ({
          id: r.id,
          student_name: r.student_name,
          rating: r.rating,
          review_text: r.review_text,
          created_at: r.created_at
        }))
        .slice(0, safeLimit);
    }

    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(`${cleanUrl}/rest/v1/public_reviews?select=id,student_name,rating,review_text,created_at&order=created_at.desc&limit=${safeLimit}`, {
        headers: {
          'apikey': cfg.anonKey,
          'Authorization': `Bearer ${cfg.anonKey}`
        }
      });
      if (!resp.ok) return [];
      const rows = await resp.json();
      if (!Array.isArray(rows)) return [];
      return rows.filter(r => r && String(r.review_text || '').trim().length > 0);
    } catch (e) {
      return [];
    }
  }

  async function fetchAllReviewsForAdmin() {
    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      return { success: true, reviews: getLocalReviewsList(), offline: true };
    }

    try {
      const headers = await buildSupabaseHeaders('admin');
      if (!headers) {
        return { success: false, reviews: [], message: 'Sesi Admin valid diperlukan untuk melihat data ulasan & saran.' };
      }
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(`${cleanUrl}/rest/v1/student_reviews?select=id,student_email,student_name,rating,review_text,suggestion_text,is_published,is_suggestion_read,trigger_source,created_at&order=created_at.desc&limit=200`, {
        headers
      });
      if (!resp.ok) {
        const errText = await resp.text().catch(() => '');
        return { success: false, reviews: [], message: `Gagal memuat ulasan (${resp.status}): ${errText}` };
      }
      const rows = await resp.json();
      return { success: true, reviews: Array.isArray(rows) ? rows : [] };
    } catch (e) {
      return { success: false, reviews: [], message: 'Gagal terhubung ke Supabase: ' + e.message };
    }
  }

  async function updateStudentReviewAdmin(id, patch) {
    const cleanId = String(id || '').trim();
    if (!cleanId || !patch || typeof patch !== 'object') {
      return { success: false, message: 'ID ulasan tidak valid.' };
    }
    const cleanPatch = { updated_at: new Date().toISOString() };
    if (typeof patch.is_published === 'boolean') cleanPatch.is_published = patch.is_published;
    if (typeof patch.is_suggestion_read === 'boolean') cleanPatch.is_suggestion_read = patch.is_suggestion_read;

    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      const localList = getLocalReviewsList();
      const idx = localList.findIndex(r => String(r.id) === cleanId);
      if (idx >= 0) {
        localList[idx] = Object.assign({}, localList[idx], cleanPatch);
        saveLocalReviewsList(localList);
        return { success: true, review: localList[idx] };
      }
      return { success: false, message: 'Ulasan tidak ditemukan.' };
    }

    try {
      const headers = await buildSupabaseHeaders('admin', {
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      });
      if (!headers) {
        return { success: false, message: 'Sesi Admin valid diperlukan.' };
      }
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(`${cleanUrl}/rest/v1/student_reviews?id=eq.${encodeURIComponent(cleanId)}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify(cleanPatch)
      });
      if (!resp.ok) {
        return { success: false, message: 'Gagal memperbarui status ulasan (' + resp.status + ').' };
      }
      const rows = await resp.json().catch(() => []);
      return { success: true, review: Array.isArray(rows) ? rows[0] : null };
    } catch (e) {
      return { success: false, message: 'Gagal memperbarui ulasan: ' + e.message };
    }
  }

  async function deleteStudentReviewAdmin(id) {
    const cleanId = String(id || '').trim();
    if (!cleanId) return { success: false, message: 'ID ulasan tidak valid.' };

    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      const next = getLocalReviewsList().filter(r => String(r.id) !== cleanId);
      saveLocalReviewsList(next);
      return { success: true };
    }

    try {
      const headers = await buildSupabaseHeaders('admin');
      if (!headers) return { success: false, message: 'Sesi Admin valid diperlukan.' };
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(`${cleanUrl}/rest/v1/student_reviews?id=eq.${encodeURIComponent(cleanId)}`, {
        method: 'DELETE',
        headers
      });
      if (!resp.ok) {
        return { success: false, message: 'Gagal menghapus ulasan (' + resp.status + ').' };
      }
      return { success: true };
    } catch (e) {
      return { success: false, message: 'Gagal menghapus ulasan: ' + e.message };
    }
  }

  // ==========================================================================
  // AUTO BACKUP HARIAN CLOUD (EDGE FUNCTION daily-db-backup, ADMIN JWT ONLY)
  // ==========================================================================
  async function triggerDailyBackupNow() {
    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      return { success: false, message: 'Konfigurasi Supabase belum tersedia.' };
    }
    const headers = await buildSupabaseHeaders('admin', { 'Content-Type': 'application/json' });
    if (!headers) {
      return { success: false, status: 401, message: 'Sesi Admin valid diperlukan untuk menjalankan backup.' };
    }
    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(`${cleanUrl}/functions/v1/daily-db-backup`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ action: 'backup', source: 'admin_manual' })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        return { success: false, status: resp.status, message: (data && data.error) || ('Gagal backup (' + resp.status + ').') };
      }
      return { success: true, data };
    } catch (e) {
      return { success: false, message: 'Koneksi gagal: ' + e.message };
    }
  }

  async function listCloudBackups() {
    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      return { success: false, files: [], message: 'Konfigurasi Supabase belum tersedia.' };
    }
    const headers = await buildSupabaseHeaders('admin', { 'Content-Type': 'application/json' });
    if (!headers) {
      return { success: false, files: [], status: 401, message: 'Sesi Admin valid diperlukan.' };
    }
    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(`${cleanUrl}/functions/v1/daily-db-backup`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ action: 'list' })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        return { success: false, files: [], status: resp.status, message: (data && data.error) || ('Gagal memuat daftar backup (' + resp.status + ').') };
      }
      return { success: true, files: Array.isArray(data.files) ? data.files : [] };
    } catch (e) {
      return { success: false, files: [], message: 'Koneksi gagal: ' + e.message };
    }
  }

  async function getBackupDownloadPayload(filename) {
    const cfg = getSupabaseConfig();
    if (!cfg || !cfg.url || !cfg.anonKey) {
      return { success: false, message: 'Konfigurasi Supabase belum tersedia.' };
    }
    const headers = await buildSupabaseHeaders('admin', { 'Content-Type': 'application/json' });
    if (!headers) {
      return { success: false, status: 401, message: 'Sesi Admin valid diperlukan.' };
    }
    try {
      const cleanUrl = cleanSupabaseUrl(cfg.url);
      const resp = await fetch(`${cleanUrl}/functions/v1/daily-db-backup`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ action: 'download', filename: String(filename || '') })
      });
      if (!resp.ok) {
        const errData = await resp.json().catch(() => ({}));
        return { success: false, status: resp.status, message: (errData && errData.error) || ('Gagal mengunduh (' + resp.status + ').') };
      }
      const data = await resp.json();
      return { success: true, data };
    } catch (e) {
      return { success: false, message: 'Koneksi gagal: ' + e.message };
    }
  }

  function exportAllData() {
    let unified = {};
    try {
      unified = JSON.parse(localStorage.getItem('asdos_lms_unified_state_v1') || '{}');
    } catch(e) {}
    return JSON.stringify({
      version: '2.0',
      exportedAt: new Date().toISOString(),
      whitelist: getWhitelist(),
      categories: getModuleCategories(),
      info: getInfoSettings(),
      prompts: getPrompts(),
      promptCategories: getPromptCategories(),
      unifiedState: unified
    }, null, 2);
  }

  function importAllData(jsonStr) {
    try {
      const data = JSON.parse(jsonStr);
      if (Array.isArray(data.whitelist)) saveWhitelist(data.whitelist);
      if (Array.isArray(data.categories)) saveModuleCategories(data.categories);
      if (data.info) saveInfoSettings(data.info);
      if (Array.isArray(data.prompts)) savePrompts(data.prompts);
      if (Array.isArray(data.promptCategories)) savePromptCategories(data.promptCategories);
      if (data.unifiedState) localStorage.setItem('asdos_lms_unified_state_v1', JSON.stringify(data.unifiedState));
      return { success: true };
    } catch(e) {
      return { success: false, error: e.message };
    }
  }

  // Expose to window
  window.LMS_DB = {
    getWhitelist,
    saveWhitelist,
    addWhitelistBatch,
    removeWhitelistEmail,
    isEmailWhitelisted,
    getCurrentStudent,
    loginStudent,
    logoutStudent,
    saveStudentUsername,
    getStudentUsername,
    requestStudentOtp,
    verifyStudentOtp,
    checkTrustedDeviceSession,
    getDeviceSummary,
    KEY_DEVICE_TOKEN,
    getStudentLevel,
    isDayAccessible,
    getModuleCategories,
    saveModuleCategories,
    syncDefaultModules,
    addCardToCategory,
    createNewCategory,
    updateCategory,
    deleteCategory,
    moveCategory,
    moveCard,
    transferCardCategory,
    deleteCard,
    updateCardData,
    toggleCardVisibility,
    setCardVisibility,
    toggleCategoryVisibility,
    findCardById,
    compressAndReadImage,
    uploadImageAsset,
    getInfoSettings,
    saveInfoSettings,
    saveMentorsConfig,
    detectPlatform,
    formatWhatsAppLink,
    addImportantLink,
    updateImportantLink,
    deleteImportantLink,
    moveImportantLink,
    addToolAsdos,
    updateToolAsdos,
    deleteToolAsdos,
    moveToolAsdos,
    getPrompts,
    savePrompts,
    addPrompt,
    updatePrompt,
    movePrompt,
    togglePromptVisibility,
    deletePrompt,
    getPromptTier,
    getPromptStudioRole,
    mergeStudioCatalogPrompts,
    syncStudioCatalogToCloud,
    getPromptCategories,
    savePromptCategories,
    addPromptCategory,
    renamePromptCategory,
    deletePromptCategory,
    movePromptCategory,
    getHallOfFame,
    saveHallOfFame,
    addHallOfFameItem,
    deleteHallOfFameItem,
    moveHallOfFameItem,
    getSupabaseConfig,
    saveSupabaseConfig,
    syncWhitelistFromSupabase,
    syncSingleWhitelistEmailFromSupabase,
    pushWhitelistToSupabase,
    getActivationConfig,
    saveActivationConfig,
    registerStudentWithActivationCode,
    saveGlobalSettingToSupabase,
    getGlobalSettingFromSupabase,
    syncGlobalSettingsFromSupabase,
    saveStudentProgress,
    getStudentProgress,
    fetchStudentProgressFromSupabase,
    fetchAllStudentProgressFromSupabase,
    hasStudentSubmittedReview,
    verifyWhitelistEmailInCloud,
    submitStudentReview,
    fetchPublicReviews,
    fetchAllReviewsForAdmin,
    updateStudentReviewAdmin,
    deleteStudentReviewAdmin,
    pushAllSettingsToSupabase,
    testSupabaseConnection,
    syncAllLocalWhitelistToSupabase,
    SUPABASE_SQL_SCHEMA,
    isAdminEmail,
    loginAdminWithPassword,
    sendAdminPasswordReset,
    getCurrentAdmin,
    logoutAdmin,
    getStudentAccessToken: getValidStudentAccessToken,
    getAdminAccessToken: getValidAdminAccessToken,
    ensureAdminSession,
    triggerDailyBackupNow,
    listCloudBackups,
    getBackupDownloadPayload,
    exportAllData,
    importAllData
  };

})(window);
