# Rencana Revisi: Upgrade Studio Rakit Prompt, Kontrol Admin (Resmi Asdos & Komunitas) & Panduan Website Interaktif

> **STATUS:** SELESAI DIIMPLEMENTASIKAN LOKAL & LOLOS UJI SINTAKS + RUNTIME SIMULASI. Menunggu konfirmasi user untuk preview lokal atau `git push` ke GitHub Pages.

---

## 1. Ringkasan Permintaan & Klarifikasi Arsitektur Admin

### A. Status Kontrol Panel Admin Saat Ini (`admin.html` & `lms-db.js`)
1. **Prompt `Resmi Asdos`:** Sudah tersimpan di Supabase (`lms_global_settings.prompts`) dan sudah bisa ditambah, diedit, disembunyikan, dan diurutkan lewat `admin.html`.
2. **Prompt `Baru (Draft)` / `Komunitas`:** Saat ini **masih hardcoded di berkas statis `studio-prompt-catalog.js`** sehingga **belum bisa langsung diedit/hapus di Panel Admin** (di `admin.html` saat ini hanya ada Inbox Draft untuk menyalinnya jadi Prompt Resmi).
3. **Solusi Terpadu (Rekomendasi ZettBOT):**
   Menjadikan `lms_global_settings.prompts` (Supabase) sebagai **Satu Sumber Kebenaran (Single Source of Truth)** untuk **Resmi Asdos** dan **Komunitas**:
   - Menambahkan properti non-destruktif pada item prompt:
     - `tier`: `'official'` (**Resmi Asdos**) atau `'community'` (**Komunitas**) — item lama di Supabase otomatis terbaca `'official'`.
     - `studioRole`: `'auto'` (deteksi otomatis) / `'video'` (Jenis Video) / `'style'` (Gaya Visual) / `'revision'` (Aturan Revisi).
     - `authorNote`: opsional nama kontributor/referensi (misal: *"Kiriman Member"* / *"Kurasi Komunitas"*).
   - **Migrasi 11 Item Lama (`4 Jenis Video + 7 Gaya Visual`) ke Resmi Asdos:**
     - Seluruh 4 jenis video & 7 gaya visual yang tadinya berlabel `BARU (Draft)` di `studio-prompt-catalog.js` dipindahkan statusnya menjadi **Resmi Asdos** dan ikut di-merge ke katalog Supabase saat `admin.html` / `lms-db.js` memuat, sehingga **langsung bisa Anda edit** gambar, judul, ringkasan, dan isi prompt-nya dari Panel Admin!

---

## 2. Rincian Perubahan Teknis Per Fitur

### 1. Hapus Label `Baru (Draft)` → Ganti Menjadi `Komunitas` (`studio-prompt.html`, `studio-prompt-catalog.js`, `studio-prompts-adapted.js`, `admin.html`)
- Filter di bagian **1. Jenis Video** dan **3. Gaya Visual** diubah menjadi:
  - `Semua` | `Resmi Asdos` | `Komunitas`
- Seluruh 11 item eksisting dari `studio-prompt-catalog.js` dipindahkan ke **Resmi Asdos** (`isNewDraft: false`, `tier: 'official'`).
- Jika kategori `Komunitas` belum memiliki item (atau setelah admin menambahkan item ber-tier `Komunitas` di `admin.html`), Studio menampilkan empty state yang rapi atau kartu berbadge `KOMUNITAS` — siap menerima kiriman prompt terbaik member dari Panel Admin.

### 2. Upgrade `"Atur detail lanjutan (opsional)"` (`studio-prompt.html` & `studio-prompts-adapted.js`)
- **Tampilan Tombol Lebih Jelas & Menarik:**
  - Accordion diubah menjadi kartu tombol aksen `#E9F4F6` berborder tegas (`#9CCCD6`), tulisan jelas **"Atur Detail Lanjutan (Opsional)"** dengan pill badge **`Opsional`** dan tombol langsung **`Acak Detail`** di sisi kanan agar member langsung sadar fitur ini ada dan mudah mencobanya.
- **Isi Field Baru di Dalam Detail Lanjutan:**
  1. **Karakter *(opsional — bisa lebih dari 1)*:** Input/textarea + keterangan jelas *"Bisa isi lebih dari 1 karakter (misal: 1. Ibu Rina hijab dusty pink, 2. Kucing oranye pakai celemek)"* + tombol **`Acak`**.
  2. **Latar Tempat *(opsional — bisa lebih dari 1)*:** Input/textarea + keterangan jelas *"Bisa isi lebih dari 1 latar tempat (misal: 1. Dapur hangat pagi hari, 2. Teras toko roti)"* + tombol **`Acak`**.
  3. **Mode Generasi Video *(default: Text to Video)*:** Pilihan chip:
     - **`Text to Video` *(Default)*** — AI langsung menyusun prompt adegan video siap generate dari teks.
     - **`Image to Video`** — AI menyusun Prompt Gambar referensi per adegan terlebih dahulu lalu diikuti Prompt Gerakan Video-nya.
  4. Tetap menjaga **Target Tempel** (*Langsung Google Flow* otomatis muncul hanya jika durasi `< 15 detik`) & checkbox **Aturan Optimasi Omni 1.2**.
- **Integrasi ke `DATA PROYEK SAYA` (`studio-prompts-adapted.js`):**
  - Menyuntikkan **Karakter**, **Latar Tempat**, dan **Mode Video (Text to Video / Image to Video)** ke blok `# DATA PROYEK SAYA` serta instruksi penyesuaian ringkas di sistem prompt agar AI mengikuti preferensi mode dan multi-karakter/multi-latar secara otomatis.

### 3. Generalisasi `Checklist Sebelum Tempel` (`studio-prompt.html`)
- Mengganti isi kotak **CHECKLIST SEBELUM TEMPEL** agar seragam/general untuk semua jenis video dan gaya:
  - *Siapkan foto-foto produk / karakter / background (jika ada) sebelum mulai.*
  - *Upload foto produk / karakter / background tersebut bersamaan saat Anda menempel prompt ini ke ChatGPT / Gemini.*
  - *Setelah AI membuat prompt adegan, salin satu per satu ke website generate gambar dan video (Google Flow / Muse / Nexabot / dll.).*
  - *Seluruh detail video yang kamu masukkan sudah ikut disuntikkan otomatis ke dalam racikan.*

### 4. Kontrol Admin Panel (`admin.html` + `lms-db.js`)
- Pada tab **Manajemen Prompt** (`sec-prompts`) & modal **Tambah/Edit Prompt**:
  - Tambah filter & badge status: **Resmi Asdos** vs **Komunitas** vs **Semua**.
  - Tambah dropdown **`Kelompok Studio`** (`Resmi Asdos` / `Komunitas`), **`Peran di Studio`** (`Auto / Jenis Video / Gaya Visual / Aturan Revisi Omni`), serta kolom opsional **`Kontributor / Sumber`**.
  - Auto-sync 11 item Studio yang dipindahkan ke `Resmi Asdos` agar langsung tampil & bisa diedit penuh di daftar `admin.html` tanpa menduplikasi data Supabase yang sudah ada.

### 5. Panduan Website Interaktif User Baru (`studio-prompt.html` + integrasi `dashboard.html`)
- **Spotlight Tour Interaktif (Bukan Video)** dengan UI spotlight + tooltip hangat yang konsisten dengan `dashboard.html`:
  - **Integrasi dari `dashboard.html`:** Pada langkah tur user baru di `dashboard.html`, menambahkan penunjuk ke tab/menu `Rakit Prompt` & tombol cepat **"Lanjut Tur Studio Rakit Prompt →"** (mengarah ke `studio-prompt.html?tour=1`).
  - **Spotlight Tour di `studio-prompt.html`:**
    - Otomatis berjalan **1 kali** saat member pertama kali masuk ke `studio-prompt.html` (disimpan di `localStorage` `asdos_studio_tour_done_v1`) atau saat dibuka dengan `?tour=1` / tombol **`Panduan`** di topbar/sidebar.
    - 5 langkah spotlight berurutan:
      1. **Pilih Jenis Video** (Resmi Asdos & Komunitas)
      2. **Isi Topik / Bank Ide / Tombol Acak**
      3. **Pilih Gaya Visual, Format, Durasi & Suara**
      4. **Atur Detail Lanjutan (Opsional)** — Karakter, Latar Tempat, Text/Image to Video, & Acak
      5. **Prompt Siap Tempel + Checklist Sebelum Tempel + Semua Prompt (Ketengan)**

---

## 3. Daftar Berkas yang Akan Diubah (Menunggu `OKE TERAPKAN`)
1. `lms-db.js` — Tambah dukungan non-destruktif field `tier`, `studioRole`, `authorNote`, serta helper sinkronisasi katalog Resmi Asdos ke `prompts`.
2. `admin.html` — Tambah kontrol filter & editor untuk **Resmi Asdos / Komunitas**, **Peran Studio**, & **Kontributor** (menggantikan konsep Inbox Draft statis menjadi pengelola penuh langsung ke Supabase).
3. `studio-prompt-catalog.js` & `studio-prompts-adapted.js` — Pindahkan 11 item lama menjadi Resmi Asdos, tambah bank acak Karakter & Latar Tempat, serta suntikkan `characters`, `locations`, dan `generationMode` (`text_to_video` default vs `image_to_video`) ke rakitan prompt.
4. `studio-prompt.html` — Filter `Komunitas`, UI **Atur Detail Lanjutan (Opsional)** yang tegas + tombol **Acak**, Checklist General, & Spotlight Tour interaktif Studio.
5. `dashboard.html` & `lms-nav.js` — Integrasikan alur tur user baru dari Dashboard → Studio Rakit Prompt (`?tour=1`) serta pintasan putar ulang panduan.
