# PRD & Master Context — Asdos Digital Academy (LMS)

## ZONA ATAS: SPESIFIKASI SISTEM BERJALAN (REVERSE-PRD)

### 1. Identitas Produk & Masalah yang Diselesaikan
- **Nama Produk**: Asdos Digital Academy (`akademianimasi.my.id`)
- **Tujuan**: Portal pembelajaran (LMS) statis + cloud database untuk peserta kelas Animasi AI (Program Fundamental 7 Hari, Modul Builder Interaktif, dan Prompt Gallery) beserta Panel Admin & Landing Page.

### 2. Peran Pengguna
- **Calon Pembeli / Pengunjung Publik (`index.html`)**: Melihat penawaran kelas, kurikulum 7 hari, testimoni peserta, FAQ, dan mencoba Day 1 gratis.
- **Siswa / Member (`dashboard.html`, `module.html`, `v3.2/day1..day7`)**: Login tanpa password via OTP/kode aktivasi (whitelist Lynk.id, maks 2 perangkat aktif per email), belajar materi bertahap, menyalin & memfavoritkan Prompt Gallery.
- **Admin / Pengajar (`admin.html`, `builder.html`)**: Login admin (`haniyo.sakyamuni@gmail.com`, `hamisesashanu@gmail.com`), kelola whitelist siswa, kurikulum/kategori modul, modul builder, Informasi & Tools Asdos, dan Prompt Gallery Studio.

### 3. Arsitektur & Lingkungan Kerja
- **Frontend**: Multi-page Web Statis (HTML5, Vanilla CSS, Vanilla JS) — di-host di GitHub Pages (`akademianimasi.my.id`, repo `asdosdigital/asdos-lms`, branch `main`).
- **Backend / Database Cloud**: Supabase REST API (`lms-db.js`) + `localStorage` / `sessionStorage` cache lokal.
- **Palet Desain**: "Dapur Hangat" (`--bg: #FFF9F0`, `--ink: #2A2420`, `--brand: #1F6B7A`, `--go: #2E7D4F`, `--line: #E8DCCB`, font sans-serif bersih, ikon SVG vektor minimalis, responsif mobile-first).

### 4. Halaman Utama Sistem
- `index.html` — Landing page bergaya "Dapur Hangat" Asdos Digital Academy (preview kurikulum Day 1–7, CTA Day 1 gratis & login member, FAQ, & section testimoni dari `fetchPublicReviews`).
- `dashboard.html` — Ruang belajar siswa (Branded Asdos loader, header adaptif dengan tombol sidebar kiri + judul dinamis + avatar kanan, slide-in sidebar drawer `#studentSidebarDrawer`, dock mobile 4 tombol Belajar/Prompt/Info & Tools/Menu, profil ringkas collapsible mobile, Smart "Terakhir Dipelajari", tab Belajar / Prompt Gallery / Info & Tools dengan memori scroll per-tab, pencarian & filter, Prompt Gallery yang otomatis menyembunyikan prompt berstatus `isHidden`, pop-up ulasan Day 5+/4x visit & `?ulasan=1`, serta **Onboarding Spotlight Tour 6 langkah** untuk login pertama + pintasan replay di sidebar & `?tour=1`).
- `ulasan.html` — Form ulasan & saran mandiri untuk dibagikan ke alumni/member lama (alur cepat tanpa OTP via cek whitelist `verifyWhitelistEmailInCloud`, anti-timpa `allowOverwrite: false`, & jalur fallback *Lupa Email* dengan status `is_published: false`).
- `module.html` — Pemutar langkah modul interaktif Studio Builder dengan sinkron progres ke `student_progress`.
- `v3.2/day1-v3.2.html` s/d `day7-v3.2.html` — Modul inti 7 hari dengan curriculum drawer (`lms-core.js`).
- `admin.html`, `admin-manifest.json` & `builder.html` — Panel manajemen LMS mobile-friendly & installable PWA (topbar anti-zoom, Slide-in Left Sidebar Drawer `#adminSidebarDrawer`, Mobile Bottom Dock, pagination 25/hal + member cards di `sec-whitelist`, category accordions di `sec-modules`, sub-tab di `sec-info`, pagination 12/hal & Hide/Show di `sec-prompts`, moderasi di `sec-reviews`) dan editor modul langkah-demi-langkah.

---

## ZONA BAWAH: MASTER CONTEXT & LOGIKA SISTEM TERKINI (LIVING CONTEXT)

### Status Arsitektur Aktif
- **Domain Resmi**: `https://akademianimasi.my.id` (GitHub Pages + file `CNAME`).
- **Data Engine Bersama**: `lms-db.js` (seluruh halaman membaca/menulis ke Supabase + cache `localStorage`).

### Skema Tabel Supabase Terkini (`lms-db.js` -> `SUPABASE_SQL_SCHEMA`)
1. `whitelist_students`: `id`, `email` (unique), `username`, `note`, `created_at`
2. `lms_global_settings`: `key` (PK: `courses`, `info_settings`, `prompts`, `prompt_categories`, `activation_code_config`, `builder_card_*`), `value` (JSONB), `updated_at`
3. `trusted_devices`: `id`, `student_email`, `device_token` (unique), `device_name`, `expires_at`, `last_active`
4. `course_categories` & `course_cards`: struktur katalog kursus relasional
5. `student_progress`: `id`, `student_email`, `course_id`, `progress_state` (JSONB), `last_active`, unique `(student_email, course_id)`
6. `student_reviews`: `id`, `student_email` (unique), `student_name`, `rating` (1–5), `review_text` (publik), `suggestion_text` (privat admin), `is_published` (boolean: 4–5★ auto-true, 1–3★ auto-false), `is_suggestion_read`, `trigger_source`, `created_at`, `updated_at`

### Logik & Aturan Bisnis Terbaru (Sistem Ulasan)
- **Trigger Pop-up (`dashboard.html`)**: Tampil otomatis ~2.4 detik setelah render untuk siswa login (`hasSetUsername: true`) yang belum mengirim ulasan jika **Day 5+ tercapai** ATAU **>= 4 kali kunjungan unik** (maks 1 hitungan visit per 30 menit). Tombol `"Nanti Saja"` menunda 3 hari (maks 3x pengingat).
- **Privasi Data (`lms-db.js` & `index.html`)**: Landing page `index.html` hanya memanggil `fetchPublicReviews()` (`select=id,student_name,rating,review_text,created_at&is_published=eq.true`) sehingga `suggestion_text` & `student_email` tidak pernah dikirim ke browser publik; `admin.html` (`sec-reviews`) mengelola seluruh review & saran privat.

### Log Pembaruan Resmi Terakhir
- Prompt Gallery Studio di `dashboard.html` & `admin.html` (termasuk perbaikan overlay modal editor `#modalAdminPromptEditor`).
- Upgrade LX & Mobile UX Dashboard Fase 1–3 (memori scroll per-tab, profil ringkas mobile, Smart Continue, pencarian/filter/accordion Belajar, navigasi adaptif desktop vs mobile).
- Branded Asdos loading stage ("Sebentar, Asdos lagi siap-siap...") dengan timeout pengaman 4.5 detik di `dashboard.html`.
- Pemasangan custom domain `akademianimasi.my.id` via `CNAME`.
- Implementasi Sistem Ulasan Bintang, Review Publik & Saran Privat Siswa lintas `lms-db.js`, `dashboard.html`, `index.html`, dan `admin.html`.
- Penambahan halaman `ulasan.html` (form alumni tanpa OTP dengan verifikasi email whitelist, proteksi anti-timpa `allowOverwrite: false`, jalur fallback *Lupa Email* berstatus menunggu moderasi admin, parameter cepat `dashboard.html?ulasan=1`, serta kotak salin link & template WA di `admin.html`).
- Navigasi Sidebar Drawer Kiri & Header App-Style di `dashboard.html` + `lms-core.css` (tombol garis tiga `#btnSidebarToggle` di kiri, judul & subjudul tab dinamis, avatar inisial di kanan dengan menu cepat akun, drawer slide-in `#studentSidebarDrawer` berisi Menu Utama, Pintasan Cepat: Peta Program 7 Hari / Prompt Favorit Saya / Beri Ulasan & Saran, dan Akun, serta mobile bottom dock 4 tombol: Belajar, Prompt, Info & Tools, Menu).
- Fitur Hide & Show per Prompt di kolom Prompts (`lms-db.js` via `togglePromptVisibility(id)` & properti `isHidden`, `admin.html` dengan badge status `Tampil`/`Tersembunyi`, tombol toggle cepat per kartu, filter `#adminPromptFilterVis`, serta checkbox `#inPromptIsHidden` di modal editor, dan penyaringan otomatis di `dashboard.html`).
- Onboarding Spotlight Tour Perkenalan Awal di `dashboard.html` (`#onboardingTourOverlay`, 6 langkah interaktif dengan sorotan target + auto-geser tab ke Prompt Gallery dan Info & Tools + tombol penutup **"Mulai dari Day 1 →"** ke `v3.2/day1-v3.2.html`; muncul otomatis untuk login pertama/progres 0% setelah set nama publik, dilengkapi tombol **"Panduan Fitur Kelas"** di Sidebar Kiri & parameter tes `?tour=1`).
- Optimasi Egress Supabase Tahap 1 di `lms-db.js` (Delta sync berbasis `updated_at` + TTL cache 10 menit `asdos_lms_settings_versions_v1` agar `lms_global_settings` tidak diunduh ulang bila tidak berubah, query single-email `syncSingleWhitelistEmailFromSupabase` menggantikan download 840 baris saat login siswa, penghapusan duplikasi fungsi `syncWhitelistFromSupabase`, pembatasan auto-sync global hanya untuk `admin.html` & `builder.html`, serta pembaruan `?v=20261209-egress1` di entry pages).
- Optimasi Egress Supabase Tahap 2 / Opsi C (`lms-db.js`, `admin.html`, `builder.html`, `assets/lms-media/`): migrasi 31 referensi Base64 di `lms_global_settings` menjadi 29 file gambar unik di `assets/lms-media/` sehingga payload `lms_global_settings` menyusut dari **3.505 MB → 77.68 KB** (`stillHasBase64: false` di seluruh key), penambahan `uploadImageAsset` di `lms-db.js` untuk mengunggah upload baru dari `admin.html` (`handleThumbnailUpload`, `handleAdminPromptImageUpload`) dan `builder.html` (`handleImageFileUpload`, `handleThumbnailUpload`) ke Supabase Storage bucket `lms-media` (dengan fallback kompresi DataURL otomatis jika bucket belum dibuat), serta penambahan SQL bucket `lms-media` ke `SUPABASE_SQL_SCHEMA`.
- Upgrade Halaman Karya Member (`karya.html`) menjadi **FYP TikTok Feed sebagai tampilan utama** (`scroll-snap-type: y mandatory`, autoplay `muted=1` untuk 1 video aktif via `IntersectionObserver`, tombol navigasi cepat `↑`/`↓`, serta fallback cover + perbaikan persistensi `getGlobalSettingFromSupabase` di `lms-db.js`), disertai tombol kecil toggle **Feeds Grid** (`#btnToggleKaryaView`) untuk browse daftar karya seperti sebelumnya.
- Penambahan tombol menu garis tiga `#btnSidebarToggle` (`☰`) di kiri header `asdos-ai.html` terhubung ke `lms-nav.js` (`ASDOS_NAV.init({ activeTab: 'ai', dockVisible: false })` agar tidak menumpuk kotak ketik chat bawah, sekaligus menandai item sidebar `Tanya Asdos AI` aktif).
- Pembaruan landing page `index.html` dengan dual-path CTA **Uji Coba Day 1 Gratis** vs **Beli Akses Full Lynk.id** (`https://lynk.id/asdos.digital/k1k66ww0zg4p`) lintas Top Promo Bar, Navbar, Hero Monitor Sutradara, Strip Kurikulum, Section Perbandingan `#akses`, dan Final CTA bergaya Studio Animasi.
- Redesign Mobile-First & PWA Shortcut untuk Panel Admin (`admin.html` + `admin-manifest.json`): meta PWA/iOS Safari standalone (`viewport-fit=cover`, `apple-mobile-web-app-capable`), topbar anti-zoom (`#btnAdminSidebarToggle` `☰` + judul dinamis + pill status cloud + avatar admin), Slide-in Left Sidebar Drawer `#adminSidebarDrawer` bergaya dashboard lengkap dengan Menu Utama, Pintasan Cepat (`+ Tambah Member`, `+ Tambah Materi`, `+ Tambah Karya TikTok`, `+ Tambah Prompt`, `Upload ke Cloud Sekarang`), Tautan Studio & panduan pasang shortcut HP (`#modalInstallAdminPwa`), Mobile Bottom Dock (`Member`, `Materi`, `Prompt`, `Karya`, `Menu ☰`), pagination 25/hal + member card 1 kolom di `sec-whitelist` dengan panel form collapsible, **Course Builder `sec-modules` intuitif** (Opsi A kartu bersih: chip toggle `Tampil`/`Draft` + `Edit Info` + `Studio →` + menu `⋮`, header kategori ramping dengan menu `⋮` & tombol `+ Tambah Materi di Kategori Ini`, bar cari + chip filter status + toggle Mode `Atur Urutan`, modal `#modalAddModuleCard` 2 jalur simpan, `#modalEditCategory` dual Tambah/Edit, & `#modalMoveModuleCard`), sub-tab di `sec-info`, pagination 12/hal di `sec-prompts`, serta target sentuh mobile `>= 40px` & nol horizontal overflow teruji di `390px`, `360px`, dan `1280px`.
- Dukungan PWA Shortcut Sisi Member (`manifest.json`, `dashboard.html`, `lms-nav.js` v `20261213-pwa1`): meta iOS standalone & manifest `"Asdos Kelas"` (`start_url: "./dashboard.html"`), tombol **"Pasang Shortcut di HP"** (`#btnSidebarInstallPwa`) di pojok bawah kiri Sidebar Drawer (`.sb-footer`) yang mendukung native `beforeinstallprompt` Android Chrome serta fallback modal panduan 3 langkah iPhone Safari/Android (`#modalMemberPwa`), otomatis tersembunyi bila sudah dibuka dalam mode *standalone*.
- Revert khusus `index.html` ke versi sebelum gaya Cinema Studio (commit `fbdeca7`) sehingga halaman depan kembali ke desain "Dapur Hangat" klasik tanpa memengaruhi pembaruan di `karya.html`, `asdos-ai.html`, `admin.html`, dan `dashboard.html`.
- Perbaikan Progress Tracking & Sinkronisasi Cloud Lintas Perangkat (`lms-db.js` & `lms-core.js` v `20261215-prog1`, `dashboard.html`): penambahan `fetchAllStudentProgressFromSupabase(email)` di `lms-db.js` (1 query ringan untuk menghidrasi progres modul, video, & `core_7day_summary` antar-HP/laptop/PWA), sinkronisasi progres Day 1–7 (`saveLmsDayProgress`) & video modal (`toggleCurrentVideoComplete`) ke `student_progress`, serta `getCombinedDashboardProgress()` di `dashboard.html` agar kartu profil menghitung seluruh materi tampil (`TUNTAS (X DARI Y MATERI)`) sehingga persentase & level siswa langsung naik saat modul selesai.
- Login Admin PWA dengan Biometrik Face ID / Touch ID (WebAuthn) & iCloud Keychain AutoFill (`lms-db.js` v `20261215-bio1`, `admin.html`): penyimpanan sesi perangkat terpercaya 30 hari (`asdos_admin_trusted_device_v1` via `saveAdminBiometricTrust` / `restoreAdminSessionFromBiometric`), atribut `autocomplete="username"` & `"current-password"`, checkbox opt-in aktivasi Face ID saat login password pertama, tombol utama `#btnAdminBiometricLogin` ("Masuk dengan Face ID / Biometrik") di `#adminPinGate`, serta manajemen kunci Face ID di menu akun admin.
