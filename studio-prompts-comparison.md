# Audit & Perbandingan Integrasi Prompt Resmi Asdos (Asli vs Adaptasi Seamless)

> **Catatan Penting:** Seluruh data prompt asli di Supabase (`lms_global_settings.prompts`) **TIDAK DIUBAH** dan juga dibackup utuh di [studio-prompts-original-backup.json](studio-prompts-original-backup.json).  
> Versi adaptasi seamless disimpan terpisah di [studio-prompts-adapted.js](studio-prompts-adapted.js) agar kamu mudah membandingkan, meninjau, atau sewaktu-waktu beralih ke versi asli.

---

## Ringkasan Perubahan Umum di Semua Prompt Video Asdos
1. **Menghapus pembuka kuesioner Custom GPT** (seperti *"Pada setiap chat baru, GPT wajib membuka percakapan: Halo mau bikin video apa hari ini? Judul: ... Durasi: ..."*) yang sebelumnya bentrok dengan blok `DATA PROYEK SAYA`.
2. **Mengubah peran *"GPT bernama..."*** menjadi *"Kamu berperan sebagai..."* agar bekerja optimal saat ditempel di ChatGPT biasa maupun Gemini biasa.
3. **Menghilangkan kontradiksi "tunggu persetujuan / tanya ulang"** terhadap parameter yang sudah diisi user di Studio Rakit Prompt (Topik, Gaya Visual, Format, Durasi, Suara, Karakter/Produk).
4. **Menjaga 100% esensi teknis & standar mentor** pada setiap prompt (rumus jumlah kata, batas 1.300 karakter, background abu-abu/putih polos Character Sheet, 3-panel / 4-sudut, struktur audio & voice profile, hingga aturan anti-frasa *"the same character"*).

---

## Tabel Perbandingan Per Prompt

| # | Nama Prompt Resmi | Redundansi / Artefak Custom GPT yang Dibersihkan | Esensi & Rumus Asli yang 100% Dipertahankan |
| :-: | :--- | :--- | :--- |
| 1 | **Prompt Character Sheet** (`prompt-1796441553711`) | Menghapus tambahan blok bawah ganda; input Topik/Karakter & Gaya Visual langsung masuk ke slot `# DESKRIPSI KARAKTER` dan `# STYLE / GAYA VISUAL` | Layout 16:9 3 panel (Front, Close-up 85mm, Back), divider hitam tipis, `pure solid neutral grey background`, flat uniform lighting, orthographic camera, full Negative Prompt |
| 2 | **Asdos Fakta Unik** (`prompt-1796647788013`) | Menghapus sapaan wajib 6 baris *"Halo mau bikin video fakta unik..."* & jeda tunggu konfirmasi untuk data yang sudah diisi | Narasi Full dalam 1 codeblock (maks. 15 kata/adegan, hook FYP TikTok), estimasi 8 dtk/scene, Prompt Gambar & Video Bahasa Inggris <= 1.300 karakter, Foreground/Midground/Background, fisika gaya animasi |
| 3 | **Asdos Video Edukasi** (`prompt-1796648124428`) | Menghapus sapaan wajib 6 kolom & memetakan mode Narasi otomatis dari pilihan *Suara / VO* Studio | Mode Prosedural/Konseptual, 8–10 dtk/scene, Narasi Full, Character Sheet (bila Karakter berbicara, default 1 karakter), detail profil vokal lengkap, & tawaran penutup persis *"Apakah kamu mau coba menggabungkan prompt gambar dan video..."* |
| 4 | **Asdos Podcast** (`prompt-1796648202588`) | Menghapus form pembuka 6 baris & menyetel default angle studio (`3/4 close-up front`) bila user tidak menyebut angle spesifik | Wajib studio podcast profesional + mikrofon terlihat jelas, urutan wajib `(1) Narasi Full → (2) 1 Master Reference Image → (3) Prompt Video per 10 dtk` dengan dialog di dalam video prompt + profil suara + pemisahan jelas siapa yang berbicara |
| 5 | **Asdos Affiliate** (`prompt-1796648291020`) | Menghapus form pembuka 5 baris & menyelesaikan bentrok Gaya Visual (*Ikut Bawaan* = `ultra realistic, photorealistic`, atau ikut Gaya Visual pilihan user secara konsisten) | Default subjek & latar Indonesia, Character Sheet 4 sudut (front/left/back/right) di `pure white background` polos, Storyboard grid 6 panel per 10 dtk (<= 1.300 char), Prompt Video (<= 1.300 char) optimasi Veo 3.1/Seedance 2.0/Flow, tanpa tabel, `no watermark/text/caption` |
| 6 | **Asdos Object Talk** (`prompt-1796648429436`) | Menghapus form pembuka 5 baris & menyesuaikan target dari hanya Leonardo menjadi Google Flow / Leonardo | Fokus penuh pada objek antropomorfik yang punya wajah/emosi/berbicara, 1 Character Sheet gabungan di background polos abu-abu, breakdown 5–15 dtk/scene, Prompt Gambar (Foreground/Midground/Background) & Prompt Video Bahasa Inggris <= 1.300 char dengan dialog bahasa user |
| 7 | **Asdos Cerita** (`prompt-1796648620733`) | Menghapus form pembuka 5 baris & menghilangkan jeda tunggu tanya karakter bila detail sudah ada di Studio (atau rancang otomatis bila kosong) | 1 Character Sheet tunggal (grid multi-character), 1 Background Sheet tunggal (grid environment), breakdown 5–15 dtk/scene, Prompt Gambar & Video Bahasa Inggris sangat detail, dialog sesuai bahasa user, aturan konsistensi ringkas tanpa ulang seluruh sheet |
| 8 | **Asdos Video Cerita Komedi Promosi** (`prompt-1796441706359`) | Merapikan Bagian 2 (*Alur percakapan*) & Bagian 8 (*Cara memulai*) agar langsung membaca `DATA PROYEK SAYA` tanpa menyapa ulang | **100% ASDOS STORY ADS v1.1 utuh:** Story first & product integrated, larangan klaim palsu, Background Sheet per lokasi tanpa karakter, Character Sheet terpisah per karakter (landscape 3 panel + grey background + flat lighting + negative prompt), Image & Video Prompt mandiri, format wajib `AUDIO AND VOICE DIRECTION` + `CHARACTER VOICE PROFILE`, & larangan keras frasa *"the same character / as before"* |
| 9 | **Prompt Revisi Video Khusus Omni 1.2** (`prompt-1796855690026`) | Mengubah kalimat pembuka *"Sesuaikan prompt video berikut..."* menjadi blok aturan `ATURAN TAMBAHAN OPTIMASI GEMINI OMNI 1.2` agar menyatu saat dicentang | 4 pilar wajib Omni 1.2: konsistensi referensi identitas, pemisahan dialog & lip-sync, keselarasan gerak-durasi, dan kelengkapan audio/SFX |
