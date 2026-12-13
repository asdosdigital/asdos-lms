/* ==========================================================================
   ASDOS DIGITAL ACADEMY — KATALOG STUDIO RESMI, KOMUNITAS & PRESET ACAK
   Seluruh 11 template hasil kurasi kini masuk kelompok Resmi Asdos (dapat
   dikelola & diedit lewat Panel Admin admin.html). Bagian Komunitas diisi
   dinamis lewat Supabase oleh admin (tier: 'community').
   ========================================================================== */

(function (global) {
  'use strict';

  var OFFICIAL_916_THUMBS = {
    'prompt-1795917752476': 'assets/lms-media/studio/style-2d-indie.jpg',
    'prompt-1795995907709': 'assets/lms-media/studio/style-lego.jpg',
    'prompt-1795995953220': 'assets/lms-media/studio/style-folk-art.jpg',
    'prompt-1796441553711': 'assets/lms-media/studio/vid-character-sheet.jpg',
    'prompt-1796441706359': 'assets/lms-media/studio/vid-komedi-promosi.jpg',
    'prompt-1796647788013': 'assets/lms-media/studio/vid-fakta-unik.jpg',
    'prompt-1796648124428': 'assets/lms-media/studio/vid-edukasi.jpg',
    'prompt-1796648202588': 'assets/lms-media/studio/vid-podcast.jpg',
    'prompt-1796648291020': 'assets/lms-media/studio/vid-affiliate.jpg',
    'prompt-1796648429436': 'assets/lms-media/studio/vid-object-talk.jpg',
    'prompt-1796648620733': 'assets/lms-media/studio/vid-cerita.jpg'
  };

  var MIGRATED_OFFICIAL_VIDEO_PROMPTS = [
    {
      id: 'draft-vid-explainer-3d',
      title: 'Explainer 3D Penampang (Curiosity)',
      category: 'Prompt Video',
      tier: 'official',
      studioRole: 'video',
      targetTool: 'ChatGPT / Gemini -> Flow / Muse / Nexabot',
      isNewDraft: false,
      shortSummary: 'Video edukasi 3D rasa penasaran dengan efek penampang/ilustrasi jelas per adegan.',
      description: 'Cocok untuk konten fakta sains, anatomi, dan cara kerja benda dengan visual penampang 3D yang menarik.',
      imageUrl: 'assets/lms-media/studio/vid-explainer-3d.jpg',
      previewBg: 'linear-gradient(135deg, #1E4E5F 0%, #2C7A8C 100%)',
      previewTag: '3D Explainer',
      promptText: [
        '# PERAN & TUJUAN',
        'Kamu adalah sutradara video edukasi 3D singkat bergaya explainer visual (curiosity loop) khusus untuk Google Flow.',
        'Tugasmu mengubah 1 topik menjadi skrip visual padat yang mudah dipahami pemula dalam 10 detik per klip.',
        '',
        '# ALUR OUTPUT WAJIB',
        '1. **Hook 2 Detik Pertama:** 1 kalimat pertanyaan atau fakta mengejutkan Bahasa Indonesia santai.',
        '2. **Pecah Menjadi Adegan Ringkas (sesuai target durasi):**',
        '   Untuk SETIAP adegan, wajib tulis:',
        '   - **Narasi VO (Bahasa Indonesia):** 1-2 kalimat singkat alami.',
        '   - **Prompt Gambar (Bahasa Inggris):** Fokus visual jelas, gunakan efek cutaway/cross-section atau zoom makro bila menjelaskan bagian dalam, konsisten dengan Gaya Visual pilihan.',
        '   - **Prompt Video Flow (Bahasa Inggris):** Instruksikan 1 gerakan kamera halus (smooth dolly-in / gentle pan) + 1 aksi utama yang jelas tanpa transisi patah-patah.',
        '3. **Penutup Penasaran:** 1 kalimat penutup singkat yang memancing penonton komentar atau simpan video.',
        '',
        '# ATURAN KONSISTENSI',
        '- Jaga palet warna, pencahayaan, dan gaya visual seragam dari Adegan 1 sampai akhir.',
        '- Hindari teks panjang di dalam gambar AI agar tidak berantakan.'
      ].join('\n')
    },
    {
      id: 'draft-vid-micro-drama',
      title: 'Micro-Drama Sinematik 3 Adegan',
      category: 'Prompt Video',
      tier: 'official',
      studioRole: 'video',
      targetTool: 'ChatGPT / Gemini -> Flow / Muse / Nexabot',
      isNewDraft: false,
      shortSummary: 'Cerita pendek beremosi (Awal -> Konflik/Twist -> Solusi) dengan pengunci wajah karakter.',
      description: 'Struktur cerita 3 babak pendek agar emosi penonton tersentuh atau terhibur sampai akhir.',
      imageUrl: 'assets/lms-media/studio/vid-micro-drama.svg',
      previewBg: 'linear-gradient(135deg, #2D4A3E 0%, #3E7B5F 100%)',
      previewTag: 'Micro-Drama',
      promptText: [
        '# PERAN & TUJUAN',
        'Kamu adalah penulis skenario micro-drama animasi pendek untuk Google Flow dengan kontinuitas karakter yang ketat.',
        '',
        '# ALUR OUTPUT WAJIB',
        '1. **Kartu Pengunci Karakter (Identity Anchor):** Tulis 1 paragraf deskripsi singkat karakter utama dalam Bahasa Inggris (wajah, rambut/hijab, warna baju, aksesoris khas) yang WAJIB diulang konsisten di setiap adegan.',
        '2. **Struktur 3 Babak Emosional:**',
        '   - Adegan 1 (Setup): Situasi sehari-hari yang dekat dengan penonton.',
        '   - Adegan 2 (Konflik/Twist): Momen tak terduga atau masalah yang muncul.',
        '   - Adegan 3 (Resolusi/Pesan): Penyelesaian hangat atau plot twist lucu.',
        '3. **Format Setiap Adegan:**',
        '   - **Dialog / Narasi (Bahasa Indonesia):** Singkat, natural, mudah diucapkan.',
        '   - **Prompt Gambar Referensi (Bahasa Inggris):** Selalu sisipkan ciri Identity Anchor + ekspresi wajah + sudut kamera.',
        '   - **Prompt Video Flow (Bahasa Inggris):** Jelaskan gerak ekspresi & kamera halus (eye-level / slow push-in), hindari perubahan baju/latar mendadak.'
      ].join('\n')
    },
    {
      id: 'draft-vid-commercial-ad',
      title: 'Iklan Produk Komersial (Veo/Flow)',
      category: 'Prompt Video',
      tier: 'official',
      studioRole: 'video',
      targetTool: 'ChatGPT / Gemini -> Flow / Muse / Nexabot',
      isNewDraft: false,
      shortSummary: 'Blueprint iklan produk profesional: Hero Shot makro, pemakaian nyata, dan penutup CTA.',
      description: 'Fokus menonjolkan wujud dan manfaat produk dengan alur problem, hero shot, dan CTA.',
      imageUrl: 'assets/lms-media/studio/vid-commercial-ad.svg',
      previewBg: 'linear-gradient(135deg, #6B4423 0%, #B87333 100%)',
      previewTag: 'Iklan Produk',
      promptText: [
        '# PERAN & TUJUAN',
        'Kamu adalah creative director iklan produk pendek untuk Google Flow / Veo.',
        'Fokus utamamu menonjolkan wujud produk secara menarik tanpa mengubah bentuk atau warna asli produk referensi.',
        '',
        '# STRUKTUR IKLAN WAJIB',
        '1. **Adegan 1 — Problem / Attention Hook:** Visual masalah harian yang langsung terasa dekat dengan pembeli.',
        '2. **Adegan 2 — Product Hero Shot:** Tampilkan produk dengan pencahayaan studio lembut, fokus tajam pada tekstur/detail, kamera slow orbit atau macro push-in.',
        '3. **Adegan 3 — Lifestyle & Benefit + CTA:** Karakter tersenyum puas memakai produk dalam suasana hangat.',
        '',
        '# FORMAT PER ADEGAN',
        '- **Naskah VO (Bahasa Indonesia):** Bahasa jualan ramah, tidak kaku, maks. 15 kata per adegan.',
        '- **Prompt Gambar (Bahasa Inggris):** Ingatkan penggunaan foto produk referensi tanpa mengubah label/bentuk.',
        '- **Prompt Video Flow (Bahasa Inggris):** Fokus gerakan elegan & stabil (smooth cinematic motion, soft natural lighting).'
      ].join('\n')
    },
    {
      id: 'draft-vid-quick-charsheet',
      title: 'Character Sheet Cepat 3 Sudut (16:9)',
      category: 'Karakter & Skrip',
      tier: 'official',
      studioRole: 'video',
      targetTool: 'ChatGPT / Flow / Muse / Nexabot',
      isNewDraft: false,
      shortSummary: 'Template cepat merancang 3 pose karakter (Depan, Close-Up, Samping) agar konsisten di Flow.',
      description: 'Menghasilkan lembar referensi karakter 3 sudut supaya karakter tidak berubah wajah di tiap adegan.',
      imageUrl: 'assets/lms-media/studio/vid-quick-charsheet.svg',
      previewBg: 'linear-gradient(135deg, #3B4F6B 0%, #5B7FA6 100%)',
      previewTag: 'Character Sheet',
      promptText: [
        '# PERAN & TUJUAN',
        'Buat 1 prompt Bahasa Inggris siap tempel langsung ke Google Flow (rasio 16:9) untuk menghasilkan Character Reference Sheet 3 panel yang bersih dan konsisten.',
        '',
        '# SPESIFIKASI WAJIB CHARACTER SHEET',
        '- Tata letak 3 panel horizontal bersih di latar belakang netral polos (clean neutral studio background):',
        '  1) Panel Kiri: Full-body tampak depan berdiri santai.',
        '  2) Panel Tengah: Close-up wajah & ekspresi ramah yang detail.',
        '  3) Panel Kanan: Full-body tampak 3/4 samping atau belakang.',
        '- Kunci konsistensi pakaian, warna aksesoris, proporsi tubuh, dan pencahayaan merata tanpa bayangan dramatis.',
        '- Langsung keluarkan 1 kotak kode berisi prompt Bahasa Inggris final yang tinggal copy-paste ke Google Flow.'
      ].join('\n')
    }
  ];

  var MIGRATED_OFFICIAL_STYLE_PROMPTS = [
    {
      id: 'draft-style-pixar',
      title: 'Pixar 3D Cartoon',
      category: 'Prompt Gaya',
      tier: 'official',
      studioRole: 'style',
      targetTool: 'Semua Generator Gambar & Video',
      isNewDraft: false,
      shortSummary: 'Gaya animasi 3D ekspresif dengan mata besar, tekstur halus, dan pencahayaan hangat.',
      imageUrl: 'assets/lms-media/studio/style-pixar.jpg',
      previewBg: 'linear-gradient(145deg, #1F6B7A 0%, #56B4C6 100%)',
      previewBadge: '3D Hangat',
      promptText: 'Pixar-style 3D animated film aesthetic, expressive large eyes, soft rounded character proportions, smooth matte-gloss materials, subsurface skin scattering, warm cinematic global illumination, cozy depth of field, ultra-clean high-detail 3D render.'
    },
    {
      id: 'draft-style-claymation',
      title: 'Claymation Stop-Motion',
      category: 'Prompt Gaya',
      tier: 'official',
      studioRole: 'style',
      targetTool: 'Semua Generator Gambar & Video',
      isNewDraft: false,
      shortSummary: 'Gaya boneka tanah liat stop-motion buatan tangan yang unik dan menggemaskan.',
      imageUrl: 'assets/lms-media/studio/style-claymation.svg',
      previewBg: 'linear-gradient(145deg, #A85B3C 0%, #E09168 100%)',
      previewBadge: 'Tanah Liat',
      promptText: 'Handcrafted claymation stop-motion animation style, sculpted plasticine clay figures with subtle handmade fingerprint textures, miniature practical set props, soft cozy studio tabletop lighting, shallow macro depth of field, charming playful tactile feel.'
    },
    {
      id: 'draft-style-diorama',
      title: 'Diorama 3D Isometrik',
      category: 'Prompt Gaya',
      tier: 'official',
      studioRole: 'style',
      targetTool: 'Semua Generator Gambar & Video',
      isNewDraft: false,
      shortSummary: 'Gaya miniatur ruangan atau dunia kecil isometrik 3D dengan sudut pandang atas yang rapi.',
      imageUrl: 'assets/lms-media/studio/style-diorama.jpg',
      previewBg: 'linear-gradient(145deg, #2E7D4F 0%, #6CC08A 100%)',
      previewBadge: 'Miniatur 3D',
      promptText: 'Isometric 3D miniature diorama render, angled elevated perspective, cozy cutaway room or tiny floating world, soft rounded shapes, warm pastel color harmony, tilt-shift miniature lens effect, clean studio softbox lighting, crisp stylized textures.'
    },
    {
      id: 'draft-style-ghibli',
      title: 'Anime Hangat Sinematik',
      category: 'Prompt Gaya',
      tier: 'official',
      studioRole: 'style',
      targetTool: 'Semua Generator Gambar & Video',
      isNewDraft: false,
      shortSummary: 'Gaya anime 2D lukisan tangan dengan latar pemandangan rindang dan cahaya senja lembut.',
      imageUrl: 'assets/lms-media/studio/style-ghibli.jpg',
      previewBg: 'linear-gradient(145deg, #3D6B82 0%, #86BBD8 100%)',
      previewBadge: '2D Anime',
      promptText: 'Warm nostalgic hand-painted 2D anime film aesthetic, lush gouache and watercolor painted backgrounds, soft billowing clouds, gentle sunlit golden-hour glow, clean expressive cel-shaded character linework, peaceful heartfelt storybook atmosphere.'
    },
    {
      id: 'draft-style-papercut',
      title: 'Kertas Guntingan (Papercut)',
      category: 'Prompt Gaya',
      tier: 'official',
      studioRole: 'style',
      targetTool: 'Semua Generator Gambar & Video',
      isNewDraft: false,
      shortSummary: 'Gaya lapisan kertas guntingan bertumpuk dengan bayangan lembut ala buku cerita.',
      imageUrl: 'assets/lms-media/studio/style-papercut.jpg',
      previewBg: 'linear-gradient(145deg, #9E6A2C 0%, #E4B262 100%)',
      previewBadge: 'Craft Paper',
      promptText: 'Layered 3D papercut craft illustration style, stacked matte textured cardstock paper layers with realistic soft drop shadows between layers, warm handcrafted shadow-box diorama look, clean geometric silhouettes, rich cozy storybook colors.'
    },
    {
      id: 'draft-style-voxel',
      title: 'Voxel / Low-Poly Retro',
      category: 'Prompt Gaya',
      tier: 'official',
      studioRole: 'style',
      targetTool: 'Semua Generator Gambar & Video',
      isNewDraft: false,
      shortSummary: 'Gaya balok 3D kotak-kotak (voxel) yang ceria dan penuh warna.',
      imageUrl: 'assets/lms-media/studio/style-voxel.svg',
      previewBg: 'linear-gradient(145deg, #4B4E7D 0%, #8689C2 100%)',
      previewBadge: 'Kotak 3D',
      promptText: 'Charming 3D voxel and stylized low-poly miniature art style, crisp colorful blocky forms, clean geometric lighting, playful isometric game-world feel, soft ambient occlusion shadows, vibrant friendly palette.'
    },
    {
      id: 'draft-style-cinematic',
      title: 'Sinematik Realistis',
      category: 'Prompt Gaya',
      tier: 'official',
      studioRole: 'style',
      targetTool: 'Semua Generator Gambar & Video',
      isNewDraft: false,
      shortSummary: 'Gaya foto/film nyata 35mm dengan pencahayaan alami dan bokeh lembut.',
      imageUrl: 'assets/lms-media/studio/style-cinematic.svg',
      previewBg: 'linear-gradient(145deg, #2A2420 0%, #63574F 100%)',
      previewBadge: 'Film 35mm',
      promptText: 'Photorealistic cinematic 35mm film aesthetic, natural golden-hour lighting, shallow depth of field with creamy bokeh, lifelike textures and natural skin tones, steady smooth dolly camera movement, clean commercial film color grading.'
    }
  ];

  var CHARACTER_PRESETS = [
    '1) Ibu Rina (35 thn, ramah, hijab dusty pink & apron krem)\n2) Adik Bima (6 thn, rambut ikal pakai kaos kuning ceria)',
    'Kucing oranye gemuk pakai celemek bakso, kacamata bulat kecil, dan topi koki mungil',
    '1) Mbak Dira (kreator muda ceria, kemeja linen sage & tote bag)\n2) Maskot botol tumbler mint bermata lucu yang bisa bicara',
    'Nenek Sari (62 thn, lembut, berkebaya katun pastel) bersama seekor kucing abu-abu berbulu lebat',
    '1) Dokter Gigi Tika (jas putih rapi & senyum menenangkan)\n2) Kuman Gula ungu mungil bertanduk lucu',
    'Robot mini warna putih-teal dengan layar LED wajah ekspresif dan topi jerami kecil'
  ];

  var LOCATION_PRESETS = [
    '1) Dapur rumah hangat dengan cahaya jendela pagi\n2) Teras depan rumah bertanaman hijau segar',
    '1) Pasar tradisional pagi hari yang ramai warna-warni\n2) Ruang makan keluarga yang nyaman & rapi',
    'Sudut kafe kecil bergaya kayu hangat dengan lampu gantung kuning lembut dan meja bar kopi',
    '1) Halaman sekolah dasar ceria\n2) Ruang kelas papan tulis kayu dengan poster warna-warni',
    'Studio podcast mini hangat dengan sofa krem, mikrofon meja, dan rak buku estetik di belakang',
    'Kebun sayur halaman belakang saat golden hour sore yang damai'
  ];

  var CONTEXT_DETAIL_PRESETS = [
    {
      key: 'affiliate_iklan',
      keywords: ['affiliate', 'iklan', 'promosi', 'komersial', 'produk', 'gamis', 'baju', 'skincare', 'serum', 'tumbler', 'bumbu', 'jualan', 'review'],
      characters: [
        '1) Kak Nadia (28 thn, ramah, hijab beige & outfit kasual rapi)\n2) Produk utama yang tampil tajam & proporsional di tangan',
        '1) Ibu Rina (34 thn, ekspresif, blus katun pastel)\n2) Asisten mini karakter maskot merek yang menggemaskan',
        'Host muda energik dengan kemeja linen sage memegang produk secara natural di dekat kamera'
      ],
      locations: [
        '1) Ruang tamu minimalis terang cahaya jendela pagi\n2) Meja review estetik dengan dekor tanaman kecil',
        '1) Dapur rumah bersih bernuansa kayu hangat\n2) Sudut teras depan saat cuaca cerah alami',
        'Mini studio foto produk berlatar krem lembut dengan pencahayaan softbox natural'
      ]
    },
    {
      key: 'object_talk',
      keywords: ['object talk', 'benda', 'wajan', 'hp', 'charger', 'es krim', 'kopi', 'botol', 'curhat', 'berbicara'],
      characters: [
        '1) Benda utama bergaya kartun hidup bermata ekspresif & mulut kecil lucu\n2) Benda pendamping mungil di sebelahnya dengan ekspresi kaget',
        'Karakter benda sehari-hari berwajah imut lengkap dengan tangan-kaki mini yang ekspresif saat berdialog',
        '1) Tokoh benda tua bijak berkacamata bulat kecil\n2) Tokoh benda baru yang ceria dan penuh semangat'
      ],
      locations: [
        'Atas meja dapur hangat dengan sudut pandang makro setara tinggi benda',
        'Meja kamar tidur estetik di samping lampu meja kuning redup yang cozy',
        'Rak kulkas atau meja makan keluarga dengan latar bokeh lembut di belakang'
      ]
    },
    {
      key: 'podcast',
      keywords: ['podcast', 'ngobrol', 'obrolan', 'debat', 'diskusi', 'host', 'tamu'],
      characters: [
        '1) Host utama (wanita ramah berkacamata, blazer santai krem)\n2) Bintang tamu ceria (hoodie pastel, gestur tangan aktif saat bicara)',
        '1) Ibu Rina (gaya keibuan tenang, hijab sage)\n2) Kak Dira (kreator muda antusias dengan catatan kecil)',
        'Dua sahabat karib karakter animasi duduk berhadapan santai sambil sesekali tertawa kecil'
      ],
      locations: [
        'Studio podcast mini hangat dengan dua mikrofon meja, sofa krem, lampu neon lembut & rak buku estetik',
        'Sudut ruang kerja cozy berlatar dinding bata putih, tanaman monstera, dan lampu meja hangat'
      ]
    },
    {
      key: 'fakta_edukasi',
      keywords: ['fakta', 'unik', 'kenapa', 'sains', 'edukasi', 'explainer', 'penampang', 'bulan', 'langit', 'gunung', 'air', 'matematika', 'guru', 'anak', 'sejarah'],
      characters: [
        '1) Kak Bima (pemandu edukasi muda ramah berkacamata, jaket teal)\n2) Maskot robot mini melayang yang membantu menunjuk diagram',
        'Karakter guru muda ceria menunjuk model visual 3D yang melayang jelas di depan kamera',
        'Penjelajah cilik penuh rasa ingin tahu memakai ransel kecil dan kaca pembesar'
      ],
      locations: [
        '1) Ruang diorama laboratorium mini penuh model peraga bersih\n2) Latar ilustrasi alam terbuka yang lapang',
        'Ruang kelas hangat papan tulis kayu dengan model bumi/sains tiga dimensi di atas meja',
        'Pemandangan alam cerah dengan visual penampang potong melintang yang rapi & jelas'
      ]
    },
    {
      key: 'cerita_drama',
      keywords: ['cerita', 'dongeng', 'drama', 'micro-drama', 'kisah', 'kucing', 'semut', 'nenek', 'robot', 'petualangan'],
      characters: [
        '1) Kucing oranye gemuk bercelemek kain lucu & ekspresif\n2) Anak kecil berseragam bermain yang penasaran dan ceria',
        '1) Nenek Sari (62 thn, lembut, berkebaya katun pastel)\n2) Kucing abu-abu setia yang selalu mengikuti ke mana pun',
        '1) Tokoh utama berhati hangat dengan jaket kuning mencolok\n2) Sahabat mungilnya yang ceroboh tapi menggemaskan'
      ],
      locations: [
        '1) Gang perumahan tradisional yang tenang saat senja keemasan\n2) Teras rumah kayu penuh pot bunga hangat',
        '1) Dapur kayu klasik dengan uap masakan pagi\n2) Taman belakang rindang bermandikan sinar matahari sore',
        '1) Jalan setapak desa yang damai\n2) Ruang keluarga hangat saat malam hari dengan lampu kuning lembut'
      ]
    },
    {
      key: 'character_sheet',
      keywords: ['character sheet', 'karakter sheet', '3 sudut', 'referensi karakter'],
      characters: [
        'Satu karakter utama unik (misal: gadis kreator ceria berhijab dusty pink, kacamata bulat tipis, blazer krem & tas selempang cokelat)',
        'Satu maskot hewan lucu (misal: kucing oranye chubby memakai celemek biru muda dan topi koki kecil)'
      ],
      locations: [
        'Latar belakang studio netral abu-abu krem polos bersih tanpa distraksi (clean neutral backdrop)'
      ]
    }
  ];

  var IDEA_BANK = [
    // UMKM / AFFILIATE
    {
      id: 'idea-umkm-1',
      category: 'Affiliate / UMKM',
      title: 'Gamis adem anti gerah buat aktivitas seharian',
      hook: '"Keluar siang bolong kok tetap adem dan nggak lecek?"',
      topic: 'Review jujur gamis bahan adem anti gerah untuk ibu aktif seharian dari pagi sampai sore',
      recommendedVideo: 'Asdos Affiliate',
      recommendedStyle: 'Pixar 3D Cartoon',
      tagLabel: 'Affiliate'
    },
    {
      id: 'idea-umkm-2',
      category: 'Affiliate / UMKM',
      title: 'Tumbler es batu awet sampai sore',
      hook: '"Bikin es kopi jam 8 pagi, jam 5 sore es batunya masih utuh."',
      topic: 'Video promosi lucu tumbler insulated yang menjaga minuman tetap dingin seharian',
      recommendedVideo: 'Asdos Video Cerita Komedi Promosi',
      recommendedStyle: 'Diorama 3D Isometrik',
      tagLabel: 'Komedi Promosi'
    },
    {
      id: 'idea-umkm-3',
      category: 'Affiliate / UMKM',
      title: 'Bumbu dapur praktis 5 menit matang',
      hook: '"Masak enak buat keluarga nggak harus ribet ulek bumbu satu jam."',
      topic: 'Video affiliate bumbu dapur siap pakai untuk ibu rumah tangga sibuk biar masak cepat dan lezat',
      recommendedVideo: 'Asdos Affiliate',
      recommendedStyle: 'Claymation Stop-Motion',
      tagLabel: 'Affiliate'
    },
    {
      id: 'idea-umkm-4',
      category: 'Affiliate / UMKM',
      title: 'Skincare ringan untuk kulit kusam',
      hook: '"Baru bangun tidur muka langsung kelihatan segar tanpa ribet 10 step."',
      topic: 'Iklan pendek serum wajah harian yang ringan, cepat meresap, dan bikin wajah tampak cerah alami',
      recommendedVideo: 'Iklan Produk Komersial (Veo/Flow)',
      recommendedStyle: 'Sinematik Realistis',
      tagLabel: 'Iklan Produk'
    },

    // FAKTA UNIK
    {
      id: 'idea-fakta-1',
      category: 'Fakta Unik',
      title: 'Kenapa langit warnanya biru?',
      hook: '"Padahal cahaya matahari warnanya putih, lalu birunya datang dari mana?"',
      topic: 'Kenapa langit di siang hari berwarna biru padahal cahaya matahari berwarna putih',
      recommendedVideo: 'Asdos Fakta Unik',
      recommendedStyle: 'Diorama 3D Isometrik',
      tagLabel: 'Fakta Unik'
    },
    {
      id: 'idea-fakta-2',
      category: 'Fakta Unik',
      title: 'Kenapa kucing selalu masuk kardus?',
      hook: '"Dibelikan kasur mahal, ujung-ujungnya tetap tidur di kardus paket."',
      topic: 'Alasan ilmiah kenapa kucing sangat suka masuk dan tidur di dalam kotak kardus sempit',
      recommendedVideo: 'Asdos Fakta Unik',
      recommendedStyle: 'Pixar 3D Cartoon',
      tagLabel: 'Fakta Unik'
    },
    {
      id: 'idea-fakta-3',
      category: 'Fakta Unik',
      title: 'Air minummu lebih tua dari dinosaurus',
      hook: '"Air di gelasmu hari ini mungkin pernah diminum T-Rex jutaan tahun lalu."',
      topic: 'Fakta unik siklus air bumi yang membuat air minum kita hari ini sama dengan air di zaman dinosaurus',
      recommendedVideo: 'Explainer 3D Penampang (Curiosity)',
      recommendedStyle: 'Diorama 3D Isometrik',
      tagLabel: '3D Explainer'
    },
    {
      id: 'idea-fakta-4',
      category: 'Fakta Unik',
      title: 'Kenapa suara sendiri terasa aneh di rekaman?',
      hook: '"Pas ngomong terasa merdu, pas dengar voice note sendiri kok beda banget?"',
      topic: 'Kenapa suara kita terdengar berbeda saat direkam di HP dibanding yang kita dengar sendiri',
      recommendedVideo: 'Asdos Fakta Unik',
      recommendedStyle: 'Prompt visual 2d animation hand drawn indie',
      tagLabel: 'Fakta Unik'
    },

    // CERITA & DONGENG
    {
      id: 'idea-cerita-1',
      category: 'Cerita & Dongeng',
      title: 'Kucing oren penjual bakso keliling',
      hook: '"Di sudut gang sore itu, ada gerobak bakso paling ramai yang koki-nya seekor kucing oren."',
      topic: 'Kisah lucu kucing oren pakai celemek yang berjualan bakso keliling dan selalu kehabisan kuah',
      recommendedVideo: 'Asdos Cerita',
      recommendedStyle: 'Pixar 3D Cartoon',
      tagLabel: 'Cerita 3D'
    },
    {
      id: 'idea-cerita-2',
      category: 'Cerita & Dongeng',
      title: 'Semut kecil dan remah kue raksasa',
      hook: '"Sendirian tak sanggup mengangkat, tapi begitu teman datang semuanya berubah."',
      topic: 'Dongeng anak tentang semut kecil yang belajar pentingnya gotong royong saat menemukan potongan kue',
      recommendedVideo: 'Asdos Cerita',
      recommendedStyle: 'Kertas Guntingan (Papercut)',
      tagLabel: 'Dongeng'
    },
    {
      id: 'idea-cerita-3',
      category: 'Cerita & Dongeng',
      title: 'Nenek pembuat jamu dan kucing abu-abu',
      hook: '"Setiap subuh, aroma jahe hangat dari dapur nenek selalu membangunkan seluruh desa."',
      topic: 'Cerita hangat tentang seorang nenek ramah pembuat jamu tradisional ditemani kucing abu-abunya',
      recommendedVideo: 'Micro-Drama Sinematik 3 Adegan',
      recommendedStyle: 'Anime Hangat Sinematik',
      tagLabel: 'Micro-Drama'
    },
    {
      id: 'idea-cerita-4',
      category: 'Cerita & Dongeng',
      title: 'Robot mini yang ingin belajar berkebun',
      hook: '"Robot kecil ini bingung kenapa benih bunga tidak langsung tumbuh dalam 5 detik."',
      topic: 'Cerita pendek menggemaskan tentang robot mini yang belajar sabar merawat bunga matahari pertamanya',
      recommendedVideo: 'Asdos Cerita',
      recommendedStyle: 'Prompt Visual Lego',
      tagLabel: 'Cerita Lego'
    },

    // EDUKASI & GURU
    {
      id: 'idea-edu-1',
      category: 'Edukasi & Anak',
      title: 'Kenapa bulan berubah-ubah bentuk?',
      hook: '"Bulan sebenarnya tidak pernah berubah bentuk. Yang berubah adalah sudut pandang kita."',
      topic: 'Penjelasan sederhana untuk anak SD tentang fase bulan sabit, separuh, dan purnama',
      recommendedVideo: 'Asdos Video Edukasi',
      recommendedStyle: 'Prompt visual Contemporary folk art',
      tagLabel: 'Edukasi'
    },
    {
      id: 'idea-edu-2',
      category: 'Edukasi & Anak',
      title: 'Belajar pecahan pakai potongan pizza',
      hook: '"Mana yang lebih besar, 1/3 atau 1/4 potongan pizza? Jangan sampai ketuker!"',
      topic: 'Cara mudah mengajarkan konsep pecahan matematika 1/2, 1/3, dan 1/4 memakai animasi potongan pizza',
      recommendedVideo: 'Asdos Video Edukasi',
      recommendedStyle: 'Claymation Stop-Motion',
      tagLabel: 'Matematika'
    },
    {
      id: 'idea-edu-3',
      category: 'Edukasi & Anak',
      title: 'Ayo gosok gigi sebelum tidur',
      hook: '"Saat lampu dimatikan, kuman manis di gigi baru mulai pesta!"',
      topic: 'Video edukasi ceria mengajak anak-anak rajin sikat gigi sebelum tidur melawan bakteri gula',
      recommendedVideo: 'Asdos Video Edukasi',
      recommendedStyle: 'Pixar 3D Cartoon',
      tagLabel: 'Kebiasaan Baik'
    },
    {
      id: 'idea-edu-4',
      category: 'Edukasi & Anak',
      title: 'Bagaimana gunung berapi bisa meletus?',
      hook: '"Di bawah tanah yang tenang, ada dapur magma yang tekanannya terus naik."',
      topic: 'Animasi penampang cara kerja magma di bawah bumi hingga terjadi letusan gunung berapi',
      recommendedVideo: 'Explainer 3D Penampang (Curiosity)',
      recommendedStyle: 'Diorama 3D Isometrik',
      tagLabel: 'Sains'
    },

    // OBJECT TALK
    {
      id: 'idea-obj-1',
      category: 'Object Talk',
      title: 'Curhatan wajan teflon di dapur',
      hook: '"Tolong ya, kalau goreng telur jangan pakai sodet besi, badanku baret semua!"',
      topic: 'Animasi object talk lucu: wajan teflon punya mata dan mulut yang curhat soal cara merawatnya',
      recommendedVideo: 'Asdos Object Talk',
      recommendedStyle: 'Pixar 3D Cartoon',
      tagLabel: 'Object Talk'
    },
    {
      id: 'idea-obj-2',
      category: 'Object Talk',
      title: 'HP lowbat ngobrol sama charger',
      hook: '"Baterai tinggal 2 persen masih aja dipakai scroll sambil tiduran!"',
      topic: 'Percakapan kocak antara HP yang lemas baterai 2 persen dengan kabel charger di samping kasur',
      recommendedVideo: 'Asdos Object Talk',
      recommendedStyle: 'Claymation Stop-Motion',
      tagLabel: 'Object Talk'
    },
    {
      id: 'idea-obj-3',
      category: 'Object Talk',
      title: 'Kotak es krim yang isinya ikan bandeng',
      hook: '"Maaf ya nak, aku cuma kotak es krim, dalamnya ternyata ikan dari pasar."',
      topic: 'Animasi benda berbicara: kotak es krim di freezer yang merasa bersalah karena isinya ikan bukan es krim',
      recommendedVideo: 'Asdos Object Talk',
      recommendedStyle: 'Pixar 3D Cartoon',
      tagLabel: 'Komedi'
    },

    // PODCAST
    {
      id: 'idea-pod-1',
      category: 'Podcast',
      title: 'Ibu sibuk tetap sempat bikin konten',
      hook: '"Bikin konten animasi nggak perlu 3 jam, cukup 15 menit setelah rumah tenang."',
      topic: 'Obrolan podcast santai dua karakter ibu rumah tangga tentang trik bagi waktu belajar animasi AI',
      recommendedVideo: 'Asdos Podcast',
      recommendedStyle: 'Pixar 3D Cartoon',
      tagLabel: 'Podcast'
    },
    {
      id: 'idea-pod-2',
      category: 'Podcast',
      title: 'Debat santai: Kopi vs Teh pagi hari',
      hook: '"Tim kopi butuh melek cepat, tim teh butuh tenang dulu sebelum mulai kerja."',
      topic: 'Podcast animasi lucu dua karakter berdebat ringan soal enaknya minum kopi vs teh di pagi hari',
      recommendedVideo: 'Asdos Podcast',
      recommendedStyle: 'Prompt visual 2d animation hand drawn indie',
      tagLabel: 'Podcast'
    },
    {
      id: 'idea-pod-3',
      category: 'Podcast',
      title: 'Tips mulai jualan affiliate tanpa tampil wajah',
      hook: '"Malu depan kamera? Pakai karakter animasi aja buat review produk!"',
      topic: 'Obrolan podcast inspiratif cara jualan affiliate pakai video animasi AI tanpa harus tampil wajah sendiri',
      recommendedVideo: 'Asdos Podcast',
      recommendedStyle: 'Voxel / Low-Poly Retro',
      tagLabel: 'Affiliate Tips'
    }
  ];

  var PROMOTED_OFFICIAL_PROMPTS = MIGRATED_OFFICIAL_VIDEO_PROMPTS.concat(MIGRATED_OFFICIAL_STYLE_PROMPTS);

  global.ASDOS_STUDIO_CATALOG = {
    OFFICIAL_916_THUMBS: OFFICIAL_916_THUMBS,
    PROMOTED_OFFICIAL_PROMPTS: PROMOTED_OFFICIAL_PROMPTS,
    MIGRATED_OFFICIAL_VIDEO_PROMPTS: MIGRATED_OFFICIAL_VIDEO_PROMPTS,
    MIGRATED_OFFICIAL_STYLE_PROMPTS: MIGRATED_OFFICIAL_STYLE_PROMPTS,
    NEW_DRAFT_VIDEO_PROMPTS: [],
    NEW_DRAFT_STYLE_PROMPTS: [],
    CHARACTER_PRESETS: CHARACTER_PRESETS,
    LOCATION_PRESETS: LOCATION_PRESETS,
    CONTEXT_DETAIL_PRESETS: CONTEXT_DETAIL_PRESETS,
    IDEA_BANK: IDEA_BANK
  };
})(window);
