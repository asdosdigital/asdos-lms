/* ==========================================================================
   ASDOS DIGITAL ACADEMY — STUDIO 2.0 SCHEMA-DRIVEN PROMPT COMPILER & ENGINE
   Menyatukan:
   1. 5 Form Archetype Zero-Code (topic_explainer, product_affiliate,
      story_character, dialogue_podcast, direct_sheet) + inferFormSchema()
   2. Fix Admin Override Trap (resolveEffectivePromptBody)
   3. Standar Universal Character Sheet (1 karakter = 1 sheet 16:9 3-panel
      abu-abu polos tanpa shadow) & Background Sheet (Pisah default vs Grid)
   4. Hierarki Mode Generasi (Image to Video Default vs Text to Video Master Override)
   5. Penempatan Audio/VO (VO Terpisah SFX-Only Default vs Inline di Video Generator)
   6. Kontrol Adaptif Durasi per Adegan (5 | 8 | 10 | 15 dtk) + WPM + Flow 8s split
   ========================================================================== */

(function (global) {
  'use strict';

  var GLOBAL_STUDIO_DEFAULTS = {
      "generationMode": "image_to_video",
      "voAudioPlacement": "separate_sfx_only",
      "bgSheetMode": "separate",
      "clipDurationOptions": [
          "auto",
          5,
          8,
          10,
          15
      ],
      "defaultClipDuration": "auto"
  };

  var CORE_STUDIO_RULES = {
      "UNIVERSAL_CHARACTER_SHEET_RULE": [
          "# ATURAN CHARACTER SHEET UNIVERSAL (WAJIB UNTUK SEMUA JENIS VIDEO TERMASUK AFFILIATE & PODCAST)",
          "- WAJIB pisahkan 1 Karakter = 1 Prompt Character Sheet tersendiri (DILARANG keras menggabungkan 2 karakter atau lebih ke dalam 1 gambar Character Sheet).",
          "- Gunakan bahasa Inggris pada Prompt Character Sheet dan patuhi spesifikasi wajib berikut:",
          "  - Layout: Landscape 16:9 canvas split into 3 equal vertical panels separated by thin black divider lines. Left Panel: Wide Shot — Full Body Front View. Center Panel: Close-Up Portrait — Chest Up, facing directly forward. Right Panel: Wide Shot — Full Body Back View. Entire body visible head-to-toe in both full-body panels.",
          "  - Background: Pure solid neutral grey background. Flat single-color background. No gradient, no texture, no floor, no wall, no environment, no reflections, no objects, no props.",
          "  - Lighting: Flat professional studio lighting with uniform illumination from every direction. No dramatic lighting, no directional lighting, no hard light, no rim light, no volumetric light, no ambient occlusion, no facial/nose/eye/chin/clothing/cast/background shadow.",
          "  - Camera & Pose: Orthographic eye-level presentation for full-body views, 85mm portrait lens look for center close-up, neutral relaxed standing pose and neutral facial expression.",
          "  - Negative Prompt: shadow, cast shadow, facial shadow, background shadow, floor shadow, gradient background, textured background, environment, props, furniture, text, logo, watermark, caption, cropped body, duplicate character, extra limbs, deformed anatomy, inconsistent clothing, blur, noise, low quality."
      ],
      "BACKGROUND_SHEET_RULES": {
          "separate": [
              "# ATURAN BACKGROUND SHEET (DEFAULT: PISAH PER LOKASI)",
              "- Untuk setiap lokasi berbeda dalam naskah, buat 1 Prompt Gambar Background Sheet tersendiri (16:9 atau mengikuti rasio proyek) TANPA manusia/karakter utama di dalamnya.",
              "- Tujuannya agar pemula dapat langsung mengunggah gambar latar beresolusi penuh ke Google Flow / Seedance / Kling / Nexabot tanpa perlu memotong (crop) gambar grid di HP."
          ],
          "grid": [
              "# ATURAN BACKGROUND SHEET (MODE HEMAT KREDIT: GABUNG 1 GRID)",
              "- Gabungkan seluruh lokasi berbeda (maksimal 2-4 lokasi) ke dalam 1 gambar Landscape 16:9 multi-panel grid yang dipisahkan garis tipis berwarna hitam, dengan pencahayaan dan gaya visual yang seragam.",
              "- Seluruh panel latar WAJIB bersih tanpa karakter/manusia agar hemat kredit generasi gambar (ingatkan user untuk crop tiap panel sebelum dipakai sebagai referensi I2V bila diperlukan)."
          ]
      },
      "GENERATION_MODE_RULES": {
          "image_to_video": [
              "# MODE GENERASI: IMAGE TO VIDEO (DEFAULT)",
              "- Keluarkan lengkap secara berurutan: (1) Prompt Character Sheet (1 sheet per karakter sesuai Aturan Universal), (2) Prompt Background Sheet (sesuai Mode Background: Pisah atau Grid), (3) Breakdown per Adegan berisi Narasi/Dialog + Prompt Gambar Awal (EN) + Prompt Video Gerakan (EN).",
              "- Pada Mode Image-to-Video, Prompt Video DILARANG mengulang deskripsi baju atau latar statis yang sudah tampil di Prompt Gambar — fokuskan 100% pada delta gerakan subjek, ekspresi mikro, arah kamera, motion endpoint, dan audio/SFX."
          ],
          "text_to_video": [
              "# MASTER OVERRIDE MODE GENERASI: TEXT TO VIDEO (SUMBER KEBENARAN TERTINGGI)",
              "- PERHATIAN: Instruksi di blok ini MENGALAHKAN dan MENGGANTIKAN seluruh instruksi Prompt Gambar per adegan maupun Storyboard Grid yang tertulis di template mana pun di atas/bawah.",
              "- 1) Prompt Character Sheet (1 sheet per karakter, 3 panel abu-abu polos tanpa bayangan) TETAP WAJIB DIKELUARKAN sebagai referensi identitas.",
              "- 2) Prompt Background Sheet (sesuai Mode Background) TETAP WAJIB DIKELUARKAN sebagai referensi latar.",
              "- 3) Prompt Gambar per Adegan & Storyboard Grid DIHAPUS / TIDAK PERLU DIKELUARKAN — seluruh deskripsi visual adegan langsung dilebur utuh ke dalam Prompt Video masing-masing adegan.",
              "- 4) Setiap Prompt Video wajib berdiri mandiri 100% (self-contained): ulangi Identity Anchor lengkap (usia, wajah, rambut/hijab, pakaian, warna produk, gaya visual, latar) di setiap adegan. DILARANG menulis kata 'the same character / as before'."
          ]
      },
      "VO_AUDIO_PLACEMENT_RULES": {
          "separate_sfx_only": [
              "# ATURAN AUDIO / VO: TERPISAH UNTUK VO EKSTERNAL (DEFAULT — RECOMMENDED)",
              "- Untuk konten berbasis Voiceover/Narator, keluarkan Naskah Full Voiceover dalam blok tersendiri di bagian atas agar mudah direkam/TTS.",
              "- Di dalam setiap Prompt Video (EN), JANGAN masukkan teks narasi VO yang dibacakan narator; isi bagian audio HANYA dengan instruksi `SFX:` dan `Ambient sound:` yang kaya dan realistis.",
              "- Catatan khusus jika adegan memang berisi dialog tatap muka antar karakter (Podcast / Komedi / Object Talk / Debat), tetap tuliskan dialog pendek karakter secara eksplisit agar lip-sync sinkron."
          ],
          "inline_in_video": [
              "# ATURAN AUDIO / VO: GENERATE LANGSUNG DI VIDEO GENERATOR",
              "- Sertakan kalimat narasi VO maupun dialog Bahasa Indonesia langsung di ekor setiap Prompt Video (EN) dengan penanda karakter suara / lip-sync (contoh: `Voiceover / Dialogue (Warm Indonesian female voice): \"...\"` atau format `{}`/`Character Dialogue:`) ditambah `SFX:` singkat agar langsung di-generate oleh Google Flow / Seedance / Kling."
          ]
      },
      "ADAPTIVE_CLIP_DURATION_RULES": [
          "# ATURAN ADAPTIF DURASI ADEGAN & ANTI-MORPHING (5 / 8 / 10 / 15 DETIK)",
          "- Patuhi Durasi per Adegan pada DATA PROYEK SAYA (default 10 detik atau 15 detik sesuai jenis video).",
          "- Batas Kata Aman Bahasa Indonesia (2.0-2.5 kata/detik + jeda napas 0.5-1 detik agar lip-sync/audio tidak terpotong):",
          "  * Klip 5 detik  -> Maks 10-12 kata/adegan | Struktur: 1-Beat aksi tunggal + resting endpoint.",
          "  * Klip 8 detik  -> Maks 15-18 kata/adegan | Struktur: 1 aksi utama + 1 micro-reaksi (native Google Flow/Veo single-pass).",
          "  * Klip 10 detik -> Maks 20-24 kata/adegan | Struktur wajib 2-Beat berurutan: `[0-5s] Beat 1 -> [5-10s] Beat 2`, 1 gerak kamera terarah.",
          "  * Klip 15 detik -> Maks 30-36 kata/adegan | Struktur wajib 3-Beat dalam 1 lokasi: `[0-5s] Beat 1 -> [5-10s] Beat 2 -> [10-15s] Beat 3`, maks 3-5 detail latar, tanpa karakter baru mendadak, akhiri resting pose.",
          "- Panjang setiap Prompt Gambar & Prompt Video wajib 500-1.200 karakter English (batas keras <= 1.300 karakter) agar aman di Flow, Seedance, Kling sub-shot, & Nexabot Omni Flash.",
          "- Jika user memilih durasi adegan 10 atau 15 detik, tetap buat prompt utama ber-timestamp DAN tambahkan 1 baris `[Opsi Pecah Google Flow 8 dtk]` yang membagi klip menjadi Pass 1 (0-8s) & Extend/Pass 2 (sisa durasi)."
      ]
  };

  var FORM_ARCHETYPES = {
      "topic_explainer": {
          "label": "Topic / Explainer",
          "description": "Fakta unik, edukasi, penampang 3D, mini-dokumenter, ASMR miniatur, resep, kuis, dan fallback prompt komunitas.",
          "compileMode": "engine_with_brief",
          "refSheetPolicy": "universal_char_and_bg",
          "fields": {
              "primary": {
                  "key": "topic",
                  "label": "Topik / Ide Utama",
                  "briefLabel": "Topik / Ide Utama",
                  "sublabel": "bisa klik Acak atau Bank Ide",
                  "placeholder": "Contoh: Kenapa langit berwarna biru saat siang dan jingga saat senja",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": true,
                  "label": "Karakter / Pemandu (Opsional)",
                  "briefLabel": "Karakter / Pemandu Visual",
                  "placeholder": "Contoh: Kak Nara (wanita muda ramah pakai kacamata & jaket kuning)",
                  "placement": "advanced"
              },
              "locations": {
                  "enabled": true,
                  "label": "Latar Tempat / Diorama (Opsional)",
                  "briefLabel": "Latar Tempat / Visual Lingkungan",
                  "placeholder": "Contoh: Observatorium langit terbuka di atas bukit saat sore cerah",
                  "placement": "advanced"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "Shorts / Reels 9:16",
                  "locked": false
              },
              "totalDuration": {
                  "enabled": true,
                  "default": 30,
                  "min": 5,
                  "max": 600
              },
              "clipDuration": {
                  "enabled": true,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 10
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": true,
                  "default": "separate",
                  "options": [
                      "separate",
                      "grid"
                  ]
              },
              "voice": {
                  "enabled": true,
                  "default": "Hangat dan santai",
                  "allowNoVo": true
              },
              "generationMode": {
                  "enabled": true,
                  "default": "image_to_video"
              },
              "voAudioPlacement": {
                  "enabled": true,
                  "default": "separate_sfx_only",
                  "options": [
                      "separate_sfx_only",
                      "inline_in_video"
                  ]
              },
              "omniRevision": true
          },
          "customFields": []
      },
      "product_affiliate": {
          "label": "Produk / Affiliate",
          "description": "Asdos Affiliate, iklan komersial, Hybrid Affiliate 3-Detik, review A vs B, Before-After aman, maskot UMKM.",
          "compileMode": "engine_with_brief",
          "refSheetPolicy": "universal_char_and_bg",
          "fields": {
              "primary": {
                  "key": "product",
                  "label": "Produk / Barang",
                  "briefLabel": "Produk / Barang yang Dipromosikan",
                  "sublabel": "tulis nama barang, varian warna & kegunaan utamanya",
                  "placeholder": "Contoh: Gamis voal sage green anti-kusut dengan saku samping",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": true,
                  "label": "Karakter / Pemeran",
                  "briefLabel": "Karakter / Pemeran Produk",
                  "placeholder": "Contoh: Ibu Rina (30 thn, ramah, hijab krem & ekspresi natural)",
                  "placement": "main"
              },
              "locations": {
                  "enabled": true,
                  "label": "Background / Latar Tempat",
                  "briefLabel": "Background / Latar Tempat",
                  "placeholder": "Contoh: Ruang tamu minimalis terang cahaya jendela pagi",
                  "placement": "main"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "Shorts / Reels 9:16",
                  "locked": false
              },
              "totalDuration": {
                  "enabled": true,
                  "default": 30,
                  "min": 5,
                  "max": 600
              },
              "clipDuration": {
                  "enabled": true,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 10
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": true,
                  "default": "separate",
                  "options": [
                      "separate",
                      "grid"
                  ]
              },
              "voice": {
                  "enabled": true,
                  "default": "Hangat dan santai",
                  "allowNoVo": true
              },
              "generationMode": {
                  "enabled": true,
                  "default": "image_to_video"
              },
              "voAudioPlacement": {
                  "enabled": true,
                  "default": "separate_sfx_only",
                  "options": [
                      "separate_sfx_only",
                      "inline_in_video"
                  ]
              },
              "omniRevision": true
          },
          "customFields": [
              {
                  "key": "product_usp",
                  "label": "Keunggulan / Masalah Pembeli (Opsional)",
                  "briefLabel": "Keunggulan Nyata / USP Produk (Anti-Overclaim)",
                  "type": "textarea",
                  "placeholder": "Contoh: Bahan adem jatuh, tidak menerawang, cocok dipakai harian",
                  "options": [],
                  "required": false,
                  "defaultValue": "",
                  "placement": "advanced",
                  "hint": "Cegah AI mengarang klaim palsu atau klaim medis terlarang AIGC."
              },
              {
                  "key": "cta",
                  "label": "Ajakan Penutup / CTA (Opsional)",
                  "briefLabel": "Ajakan / CTA Penutup",
                  "type": "text",
                  "placeholder": "Contoh: Cek varian warnanya di keranjang kiri bawah ya",
                  "options": [],
                  "required": false,
                  "defaultValue": "",
                  "placement": "advanced"
              }
          ]
      },
      "story_character": {
          "label": "Cerita / Karakter",
          "description": "Asdos Cerita, Cerita Komedi Promosi, Micro-Drama Sinematik, Dongeng Anak, POV, Curhat/Storytime, Renungan.",
          "compileMode": "engine_with_brief",
          "refSheetPolicy": "universal_char_and_bg",
          "fields": {
              "primary": {
                  "key": "topic",
                  "label": "Premis / Alur Cerita",
                  "briefLabel": "Premis / Ide Cerita",
                  "sublabel": "ceritakan konflik lucu, haru, atau plot singkatnya",
                  "placeholder": "Contoh: Ibu lupa matikan kompor saat asyik balas chat arisan, diselamatkan alarm pintar",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": true,
                  "label": "Tokoh / Karakter Utama",
                  "briefLabel": "Daftar Karakter (1 Sheet Terpisah per Karakter)",
                  "placeholder": "Contoh: 1) Ibu Ani (35 thn, daster batik biru); 2) Pak Budi (38 thn, kaus polo abu)",
                  "placement": "main"
              },
              "locations": {
                  "enabled": true,
                  "label": "Latar Tempat / Lokasi",
                  "briefLabel": "Latar Tempat / Lokasi Cerita",
                  "placeholder": "Contoh: Dapur rumah Indonesia sederhana dan ruang keluarga",
                  "placement": "main"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "Shorts / Reels 9:16",
                  "locked": false
              },
              "totalDuration": {
                  "enabled": true,
                  "default": 45,
                  "min": 5,
                  "max": 600
              },
              "clipDuration": {
                  "enabled": true,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 15
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": true,
                  "default": "separate",
                  "options": [
                      "separate",
                      "grid"
                  ]
              },
              "voice": {
                  "enabled": true,
                  "default": "Hangat dan santai",
                  "allowNoVo": true
              },
              "generationMode": {
                  "enabled": true,
                  "default": "image_to_video"
              },
              "voAudioPlacement": {
                  "enabled": true,
                  "default": "separate_sfx_only",
                  "options": [
                      "separate_sfx_only",
                      "inline_in_video"
                  ]
              },
              "omniRevision": true
          },
          "customFields": [
              {
                  "key": "conflict_twist",
                  "label": "Konflik / Plot Twist Akhir (Opsional)",
                  "briefLabel": "Konflik / Plot Twist",
                  "type": "text",
                  "placeholder": "Contoh: Ternyata bukan kompor yang lupa, tapi kucing yang pencet tombol",
                  "options": [],
                  "required": false,
                  "defaultValue": "",
                  "placement": "advanced"
              }
          ]
      },
      "dialogue_podcast": {
          "label": "Podcast / Dialog 2 Karakter",
          "description": "Asdos Podcast, Asdos Object Talk, dan Debat Lucu 2 Karakter.",
          "compileMode": "engine_with_brief",
          "refSheetPolicy": "universal_char_and_bg",
          "fields": {
              "primary": {
                  "key": "topic",
                  "label": "Topik Obrolan / Debat",
                  "briefLabel": "Topik Obrolan / Perdebatan",
                  "sublabel": "tulis tema yang dibahas kedua pembicara/objek",
                  "placeholder": "Contoh: Lebih hemat masak sendiri tiap hari atau beli lauk matang?",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": true,
                  "label": "Pembicara / Objek A & B",
                  "briefLabel": "Pembicara / Objek (1 Sheet Terpisah per Karakter)",
                  "placeholder": "Contoh: 1) Host Raka (jaket navy, tenang); 2) Tamu Dinda (blus mustar, ekspresif)",
                  "placement": "main"
              },
              "locations": {
                  "enabled": true,
                  "label": "Setup Studio / Latar Tempat",
                  "briefLabel": "Setup Studio / Latar Tempat",
                  "placeholder": "Contoh: Studio podcast hangat berpanel kayu dengan dua mikrofon meja & lampu ambient",
                  "placement": "main"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "Shorts / Reels 9:16",
                  "locked": false
              },
              "totalDuration": {
                  "enabled": true,
                  "default": 30,
                  "min": 5,
                  "max": 600
              },
              "clipDuration": {
                  "enabled": true,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 15
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": true,
                  "default": "separate",
                  "options": [
                      "separate",
                      "grid"
                  ]
              },
              "voice": {
                  "enabled": true,
                  "default": "Hangat dan santai",
                  "allowNoVo": false
              },
              "generationMode": {
                  "enabled": true,
                  "default": "image_to_video"
              },
              "voAudioPlacement": {
                  "enabled": true,
                  "default": "inline_in_video",
                  "options": [
                      "inline_in_video",
                      "separate_sfx_only"
                  ]
              },
              "omniRevision": true
          },
          "customFields": [
              {
                  "key": "quote_hook",
                  "label": "Kalimat Pembuka / Punchline (Opsional)",
                  "briefLabel": "Kutipan Pembuka / Punchline",
                  "type": "text",
                  "placeholder": "Contoh: Jangan kaget, pengeluaran paling bocor justru dari ongkir!",
                  "options": [],
                  "required": false,
                  "defaultValue": "",
                  "placement": "advanced"
              }
          ]
      },
      "direct_sheet": {
          "label": "Character / Background Sheet Statis",
          "description": "Prompt Character Sheet (3 panel abu-abu polos), Quick Character Sheet 16:9, atau Background Sheet.",
          "compileMode": "direct_template",
          "refSheetPolicy": "none",
          "fields": {
              "primary": {
                  "key": "characters",
                  "label": "Deskripsi Lengkap Karakter / Subjek",
                  "briefLabel": "Deskripsi Karakter / Subjek",
                  "sublabel": "jelaskan usia, wajah, rambut/hijab, pakaian, warna, & aksesoris",
                  "placeholder": "Contoh: Wanita Indonesia 28 thn, hijab dusty pink, cardigan krem, celana kulot putih, senyum ramah",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": false,
                  "placement": "main"
              },
              "locations": {
                  "enabled": false,
                  "placement": "advanced"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "YouTube 16:9",
                  "locked": true
              },
              "totalDuration": {
                  "enabled": false,
                  "default": 0
              },
              "clipDuration": {
                  "enabled": false,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 10
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": false,
                  "default": "separate",
                  "options": [
                      "separate"
                  ]
              },
              "voice": {
                  "enabled": false
              },
              "generationMode": {
                  "enabled": false
              },
              "voAudioPlacement": {
                  "enabled": false
              },
              "omniRevision": false
          },
          "customFields": []
      }
  };

  var EXISTING_12_SCHEMAS = {
      "prompt-1796441553711": {
          "label": "Character / Background Sheet Statis",
          "description": "Prompt Character Sheet (3 panel abu-abu polos), Quick Character Sheet 16:9, atau Background Sheet.",
          "compileMode": "direct_template",
          "refSheetPolicy": "none",
          "fields": {
              "primary": {
                  "key": "characters",
                  "label": "Deskripsi Lengkap Karakter / Subjek",
                  "briefLabel": "Deskripsi Karakter / Subjek",
                  "sublabel": "jelaskan usia, wajah, rambut/hijab, pakaian, warna, & aksesoris",
                  "placeholder": "Contoh: Wanita Indonesia 28 thn, hijab dusty pink, cardigan krem, celana kulot putih, senyum ramah",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": false,
                  "placement": "main"
              },
              "locations": {
                  "enabled": false,
                  "placement": "advanced"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "YouTube 16:9",
                  "locked": true
              },
              "totalDuration": {
                  "enabled": false,
                  "default": 0
              },
              "clipDuration": {
                  "enabled": false,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 10
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": false,
                  "default": "separate",
                  "options": [
                      "separate"
                  ]
              },
              "voice": {
                  "enabled": false
              },
              "generationMode": {
                  "enabled": false
              },
              "voAudioPlacement": {
                  "enabled": false
              },
              "omniRevision": false
          },
          "customFields": [],
          "version": 1,
          "archetype": "direct_sheet",
          "useAdaptedOverride": true
      },
      "draft-vid-quick-charsheet": {
          "label": "Character / Background Sheet Statis",
          "description": "Prompt Character Sheet (3 panel abu-abu polos), Quick Character Sheet 16:9, atau Background Sheet.",
          "compileMode": "direct_template",
          "refSheetPolicy": "none",
          "fields": {
              "primary": {
                  "key": "characters",
                  "label": "Deskripsi Lengkap Karakter / Subjek",
                  "briefLabel": "Deskripsi Karakter / Subjek",
                  "sublabel": "jelaskan usia, wajah, rambut/hijab, pakaian, warna, & aksesoris",
                  "placeholder": "Contoh: Wanita Indonesia 28 thn, hijab dusty pink, cardigan krem, celana kulot putih, senyum ramah",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": false,
                  "placement": "main"
              },
              "locations": {
                  "enabled": false,
                  "placement": "advanced"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "YouTube 16:9",
                  "locked": true
              },
              "totalDuration": {
                  "enabled": false,
                  "default": 0
              },
              "clipDuration": {
                  "enabled": false,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 10
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": false,
                  "default": "separate",
                  "options": [
                      "separate"
                  ]
              },
              "voice": {
                  "enabled": false
              },
              "generationMode": {
                  "enabled": false
              },
              "voAudioPlacement": {
                  "enabled": false
              },
              "omniRevision": false
          },
          "customFields": [],
          "version": 1,
          "archetype": "direct_sheet",
          "useAdaptedOverride": true
      },
      "prompt-1796647788013": {
          "label": "Topic / Explainer",
          "description": "Fakta unik, edukasi, penampang 3D, mini-dokumenter, ASMR miniatur, resep, kuis, dan fallback prompt komunitas.",
          "compileMode": "engine_with_brief",
          "refSheetPolicy": "none",
          "fields": {
              "primary": {
                  "key": "topic",
                  "label": "Topik / Ide Utama",
                  "briefLabel": "Topik / Ide Utama",
                  "sublabel": "bisa klik Acak atau Bank Ide",
                  "placeholder": "Contoh: Kenapa langit berwarna biru saat siang dan jingga saat senja",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": false,
                  "label": "Karakter / Pemandu (Opsional)",
                  "briefLabel": "Karakter / Pemandu Visual",
                  "placeholder": "Contoh: Kak Nara (wanita muda ramah pakai kacamata & jaket kuning)",
                  "placement": "advanced"
              },
              "locations": {
                  "enabled": false,
                  "label": "Latar Tempat / Diorama (Opsional)",
                  "briefLabel": "Latar Tempat / Visual Lingkungan",
                  "placeholder": "Contoh: Observatorium langit terbuka di atas bukit saat sore cerah",
                  "placement": "advanced"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "Shorts / Reels 9:16",
                  "locked": false
              },
              "totalDuration": {
                  "enabled": true,
                  "default": 30,
                  "min": 5,
                  "max": 600
              },
              "clipDuration": {
                  "enabled": true,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 10
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": true,
                  "default": "separate",
                  "options": [
                      "separate",
                      "grid"
                  ]
              },
              "voice": {
                  "enabled": true,
                  "default": "Hangat dan santai",
                  "allowNoVo": true
              },
              "generationMode": {
                  "enabled": true,
                  "default": "image_to_video"
              },
              "voAudioPlacement": {
                  "enabled": true,
                  "default": "separate_sfx_only",
                  "options": [
                      "separate_sfx_only",
                      "inline_in_video"
                  ]
              },
              "omniRevision": true
          },
          "customFields": [],
          "version": 1,
          "archetype": "topic_explainer",
          "useAdaptedOverride": true
      },
      "prompt-1796648124428": {
          "label": "Topic / Explainer",
          "description": "Fakta unik, edukasi, penampang 3D, mini-dokumenter, ASMR miniatur, resep, kuis, dan fallback prompt komunitas.",
          "compileMode": "engine_with_brief",
          "refSheetPolicy": "universal_char_and_bg",
          "fields": {
              "primary": {
                  "key": "topic",
                  "label": "Topik / Ide Utama",
                  "briefLabel": "Topik / Ide Utama",
                  "sublabel": "bisa klik Acak atau Bank Ide",
                  "placeholder": "Contoh: Kenapa langit berwarna biru saat siang dan jingga saat senja",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": true,
                  "label": "Karakter / Pemandu (Opsional)",
                  "briefLabel": "Karakter / Pemandu Visual",
                  "placeholder": "Contoh: Kak Nara (wanita muda ramah pakai kacamata & jaket kuning)",
                  "placement": "advanced"
              },
              "locations": {
                  "enabled": true,
                  "label": "Latar Tempat / Diorama (Opsional)",
                  "briefLabel": "Latar Tempat / Visual Lingkungan",
                  "placeholder": "Contoh: Observatorium langit terbuka di atas bukit saat sore cerah",
                  "placement": "advanced"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "Shorts / Reels 9:16",
                  "locked": false
              },
              "totalDuration": {
                  "enabled": true,
                  "default": 30,
                  "min": 5,
                  "max": 600
              },
              "clipDuration": {
                  "enabled": true,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 10
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": true,
                  "default": "separate",
                  "options": [
                      "separate",
                      "grid"
                  ]
              },
              "voice": {
                  "enabled": true,
                  "default": "Hangat dan santai",
                  "allowNoVo": true
              },
              "generationMode": {
                  "enabled": true,
                  "default": "image_to_video"
              },
              "voAudioPlacement": {
                  "enabled": true,
                  "default": "separate_sfx_only",
                  "options": [
                      "separate_sfx_only",
                      "inline_in_video"
                  ]
              },
              "omniRevision": true
          },
          "customFields": [
              {
                  "key": "narration_mode",
                  "label": "Gaya Penyampaian",
                  "briefLabel": "Gaya Penyampaian",
                  "type": "chips",
                  "placeholder": "",
                  "options": [
                      "Voiceover Narator",
                      "Karakter Berbicara Langsung"
                  ],
                  "required": false,
                  "defaultValue": "Voiceover Narator",
                  "placement": "advanced",
                  "hint": ""
              }
          ],
          "version": 1,
          "archetype": "topic_explainer",
          "useAdaptedOverride": true
      },
      "draft-vid-explainer-3d": {
          "label": "Topic / Explainer",
          "description": "Fakta unik, edukasi, penampang 3D, mini-dokumenter, ASMR miniatur, resep, kuis, dan fallback prompt komunitas.",
          "compileMode": "engine_with_brief",
          "refSheetPolicy": "universal_char_and_bg",
          "fields": {
              "primary": {
                  "key": "topic",
                  "label": "Topik / Ide Utama",
                  "briefLabel": "Topik / Ide Utama",
                  "sublabel": "bisa klik Acak atau Bank Ide",
                  "placeholder": "Contoh: Kenapa langit berwarna biru saat siang dan jingga saat senja",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": true,
                  "label": "Karakter / Pemandu (Opsional)",
                  "briefLabel": "Karakter / Pemandu Visual",
                  "placeholder": "Contoh: Kak Nara (wanita muda ramah pakai kacamata & jaket kuning)",
                  "placement": "advanced"
              },
              "locations": {
                  "enabled": true,
                  "label": "Latar Tempat / Diorama (Opsional)",
                  "briefLabel": "Latar Tempat / Visual Lingkungan",
                  "placeholder": "Contoh: Observatorium langit terbuka di atas bukit saat sore cerah",
                  "placement": "advanced"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "Shorts / Reels 9:16",
                  "locked": false
              },
              "totalDuration": {
                  "enabled": true,
                  "default": 30,
                  "min": 5,
                  "max": 600
              },
              "clipDuration": {
                  "enabled": true,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 10
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": true,
                  "default": "separate",
                  "options": [
                      "separate",
                      "grid"
                  ]
              },
              "voice": {
                  "enabled": true,
                  "default": "Hangat dan santai",
                  "allowNoVo": true
              },
              "generationMode": {
                  "enabled": true,
                  "default": "image_to_video"
              },
              "voAudioPlacement": {
                  "enabled": true,
                  "default": "separate_sfx_only",
                  "options": [
                      "separate_sfx_only",
                      "inline_in_video"
                  ]
              },
              "omniRevision": true
          },
          "customFields": [
              {
                  "key": "cutaway_focus",
                  "label": "Objek Penampang 3D (Opsional)",
                  "briefLabel": "Fokus Objek Penampang",
                  "type": "text",
                  "placeholder": "Contoh: Bagian dalam mesin espresso atau jantung manusia",
                  "options": [],
                  "required": false,
                  "defaultValue": "",
                  "placement": "advanced",
                  "hint": ""
              }
          ],
          "version": 1,
          "archetype": "topic_explainer",
          "useAdaptedOverride": true
      },
      "prompt-1796648291020": {
          "label": "Produk / Affiliate",
          "description": "Asdos Affiliate, iklan komersial, Hybrid Affiliate 3-Detik, review A vs B, Before-After aman, maskot UMKM.",
          "compileMode": "engine_with_brief",
          "refSheetPolicy": "universal_char_and_bg",
          "fields": {
              "primary": {
                  "key": "product",
                  "label": "Produk / Barang",
                  "briefLabel": "Produk / Barang yang Dipromosikan",
                  "sublabel": "tulis nama barang, varian warna & kegunaan utamanya",
                  "placeholder": "Contoh: Gamis voal sage green anti-kusut dengan saku samping",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": true,
                  "label": "Karakter / Pemeran",
                  "briefLabel": "Karakter / Pemeran Produk",
                  "placeholder": "Contoh: Ibu Rina (30 thn, ramah, hijab krem & ekspresi natural)",
                  "placement": "main"
              },
              "locations": {
                  "enabled": true,
                  "label": "Background / Latar Tempat",
                  "briefLabel": "Background / Latar Tempat",
                  "placeholder": "Contoh: Ruang tamu minimalis terang cahaya jendela pagi",
                  "placement": "main"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "Shorts / Reels 9:16",
                  "locked": false
              },
              "totalDuration": {
                  "enabled": true,
                  "default": 30,
                  "min": 5,
                  "max": 600
              },
              "clipDuration": {
                  "enabled": true,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 10
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": true,
                  "default": "separate",
                  "options": [
                      "separate",
                      "grid"
                  ]
              },
              "voice": {
                  "enabled": true,
                  "default": "Hangat dan santai",
                  "allowNoVo": true
              },
              "generationMode": {
                  "enabled": true,
                  "default": "image_to_video"
              },
              "voAudioPlacement": {
                  "enabled": true,
                  "default": "separate_sfx_only",
                  "options": [
                      "separate_sfx_only",
                      "inline_in_video"
                  ]
              },
              "omniRevision": true
          },
          "customFields": [
              {
                  "key": "product_usp",
                  "label": "Keunggulan / Masalah Pembeli (Opsional)",
                  "briefLabel": "Keunggulan Nyata / USP Produk (Anti-Overclaim)",
                  "type": "textarea",
                  "placeholder": "Contoh: Bahan adem jatuh, tidak menerawang, cocok dipakai harian",
                  "options": [],
                  "required": false,
                  "defaultValue": "",
                  "placement": "advanced",
                  "hint": "Cegah AI mengarang klaim palsu atau klaim medis terlarang AIGC."
              },
              {
                  "key": "cta",
                  "label": "Ajakan Penutup / CTA (Opsional)",
                  "briefLabel": "Ajakan / CTA Penutup",
                  "type": "text",
                  "placeholder": "Contoh: Cek varian warnanya di keranjang kiri bawah ya",
                  "options": [],
                  "required": false,
                  "defaultValue": "",
                  "placement": "advanced"
              }
          ],
          "version": 1,
          "archetype": "product_affiliate",
          "useAdaptedOverride": true
      },
      "draft-vid-commercial-ad": {
          "label": "Produk / Affiliate",
          "description": "Asdos Affiliate, iklan komersial, Hybrid Affiliate 3-Detik, review A vs B, Before-After aman, maskot UMKM.",
          "compileMode": "engine_with_brief",
          "refSheetPolicy": "universal_char_and_bg",
          "fields": {
              "primary": {
                  "key": "product",
                  "label": "Produk / Barang",
                  "briefLabel": "Produk / Barang yang Dipromosikan",
                  "sublabel": "tulis nama barang, varian warna & kegunaan utamanya",
                  "placeholder": "Contoh: Gamis voal sage green anti-kusut dengan saku samping",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": true,
                  "label": "Karakter / Pemeran",
                  "briefLabel": "Karakter / Pemeran Produk",
                  "placeholder": "Contoh: Ibu Rina (30 thn, ramah, hijab krem & ekspresi natural)",
                  "placement": "main"
              },
              "locations": {
                  "enabled": true,
                  "label": "Background / Latar Tempat",
                  "briefLabel": "Background / Latar Tempat",
                  "placeholder": "Contoh: Ruang tamu minimalis terang cahaya jendela pagi",
                  "placement": "main"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "Shorts / Reels 9:16",
                  "locked": false
              },
              "totalDuration": {
                  "enabled": true,
                  "default": 30,
                  "min": 5,
                  "max": 600
              },
              "clipDuration": {
                  "enabled": true,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 10
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": true,
                  "default": "separate",
                  "options": [
                      "separate",
                      "grid"
                  ]
              },
              "voice": {
                  "enabled": true,
                  "default": "Hangat dan santai",
                  "allowNoVo": true
              },
              "generationMode": {
                  "enabled": true,
                  "default": "image_to_video"
              },
              "voAudioPlacement": {
                  "enabled": true,
                  "default": "separate_sfx_only",
                  "options": [
                      "separate_sfx_only",
                      "inline_in_video"
                  ]
              },
              "omniRevision": true
          },
          "customFields": [
              {
                  "key": "product_usp",
                  "label": "Keunggulan / Masalah Pembeli (Opsional)",
                  "briefLabel": "Keunggulan Nyata / USP Produk (Anti-Overclaim)",
                  "type": "textarea",
                  "placeholder": "Contoh: Bahan adem jatuh, tidak menerawang, cocok dipakai harian",
                  "options": [],
                  "required": false,
                  "defaultValue": "",
                  "placement": "advanced",
                  "hint": "Cegah AI mengarang klaim palsu atau klaim medis terlarang AIGC."
              },
              {
                  "key": "cta",
                  "label": "Ajakan Penutup / CTA (Opsional)",
                  "briefLabel": "Ajakan / CTA Penutup",
                  "type": "text",
                  "placeholder": "Contoh: Cek varian warnanya di keranjang kiri bawah ya",
                  "options": [],
                  "required": false,
                  "defaultValue": "",
                  "placement": "advanced"
              }
          ],
          "version": 1,
          "archetype": "product_affiliate",
          "useAdaptedOverride": true
      },
      "prompt-1796648202588": {
          "label": "Podcast / Dialog 2 Karakter",
          "description": "Asdos Podcast, Asdos Object Talk, dan Debat Lucu 2 Karakter.",
          "compileMode": "engine_with_brief",
          "refSheetPolicy": "universal_char_and_bg",
          "fields": {
              "primary": {
                  "key": "topic",
                  "label": "Topik Obrolan / Debat",
                  "briefLabel": "Topik Obrolan / Perdebatan",
                  "sublabel": "tulis tema yang dibahas kedua pembicara/objek",
                  "placeholder": "Contoh: Lebih hemat masak sendiri tiap hari atau beli lauk matang?",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": true,
                  "label": "Pembicara / Objek A & B",
                  "briefLabel": "Pembicara / Objek (1 Sheet Terpisah per Karakter)",
                  "placeholder": "Contoh: 1) Host Raka (jaket navy, tenang); 2) Tamu Dinda (blus mustar, ekspresif)",
                  "placement": "main"
              },
              "locations": {
                  "enabled": true,
                  "label": "Setup Studio / Latar Tempat",
                  "briefLabel": "Setup Studio / Latar Tempat",
                  "placeholder": "Contoh: Studio podcast hangat berpanel kayu dengan dua mikrofon meja & lampu ambient",
                  "placement": "main"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "Shorts / Reels 9:16",
                  "locked": false
              },
              "totalDuration": {
                  "enabled": true,
                  "default": 30,
                  "min": 5,
                  "max": 600
              },
              "clipDuration": {
                  "enabled": true,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 15
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": true,
                  "default": "separate",
                  "options": [
                      "separate",
                      "grid"
                  ]
              },
              "voice": {
                  "enabled": true,
                  "default": "Hangat dan santai",
                  "allowNoVo": false
              },
              "generationMode": {
                  "enabled": true,
                  "default": "image_to_video"
              },
              "voAudioPlacement": {
                  "enabled": true,
                  "default": "inline_in_video",
                  "options": [
                      "inline_in_video",
                      "separate_sfx_only"
                  ]
              },
              "omniRevision": true
          },
          "customFields": [
              {
                  "key": "quote_hook",
                  "label": "Kalimat Pembuka / Punchline (Opsional)",
                  "briefLabel": "Kutipan Pembuka / Punchline",
                  "type": "text",
                  "placeholder": "Contoh: Jangan kaget, pengeluaran paling bocor justru dari ongkir!",
                  "options": [],
                  "required": false,
                  "defaultValue": "",
                  "placement": "advanced"
              }
          ],
          "version": 1,
          "archetype": "dialogue_podcast",
          "useAdaptedOverride": true
      },
      "prompt-1796648429436": {
          "label": "Podcast / Dialog 2 Karakter",
          "description": "Asdos Podcast, Asdos Object Talk, dan Debat Lucu 2 Karakter.",
          "compileMode": "engine_with_brief",
          "refSheetPolicy": "universal_char_and_bg",
          "fields": {
              "primary": {
                  "key": "topic",
                  "label": "Topik Obrolan / Debat",
                  "briefLabel": "Topik Obrolan / Perdebatan",
                  "sublabel": "tulis tema yang dibahas kedua pembicara/objek",
                  "placeholder": "Contoh: Lebih hemat masak sendiri tiap hari atau beli lauk matang?",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": true,
                  "label": "Benda / Objek yang Bicara",
                  "briefLabel": "Objek Antropomorfik yang Berbicara",
                  "placeholder": "Contoh: 1) Host Raka (jaket navy, tenang); 2) Tamu Dinda (blus mustar, ekspresif)",
                  "placement": "main"
              },
              "locations": {
                  "enabled": true,
                  "label": "Setup Studio / Latar Tempat",
                  "briefLabel": "Setup Studio / Latar Tempat",
                  "placeholder": "Contoh: Studio podcast hangat berpanel kayu dengan dua mikrofon meja & lampu ambient",
                  "placement": "main"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "Shorts / Reels 9:16",
                  "locked": false
              },
              "totalDuration": {
                  "enabled": true,
                  "default": 30,
                  "min": 5,
                  "max": 600
              },
              "clipDuration": {
                  "enabled": true,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 10
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": true,
                  "default": "separate",
                  "options": [
                      "separate",
                      "grid"
                  ]
              },
              "voice": {
                  "enabled": true,
                  "default": "Hangat dan santai",
                  "allowNoVo": false
              },
              "generationMode": {
                  "enabled": true,
                  "default": "image_to_video"
              },
              "voAudioPlacement": {
                  "enabled": true,
                  "default": "inline_in_video",
                  "options": [
                      "inline_in_video",
                      "separate_sfx_only"
                  ]
              },
              "omniRevision": true
          },
          "customFields": [
              {
                  "key": "quote_hook",
                  "label": "Kalimat Pembuka / Punchline (Opsional)",
                  "briefLabel": "Kutipan Pembuka / Punchline",
                  "type": "text",
                  "placeholder": "Contoh: Jangan kaget, pengeluaran paling bocor justru dari ongkir!",
                  "options": [],
                  "required": false,
                  "defaultValue": "",
                  "placement": "advanced"
              }
          ],
          "version": 1,
          "archetype": "dialogue_podcast",
          "useAdaptedOverride": true
      },
      "prompt-1796648620733": {
          "label": "Cerita / Karakter",
          "description": "Asdos Cerita, Cerita Komedi Promosi, Micro-Drama Sinematik, Dongeng Anak, POV, Curhat/Storytime, Renungan.",
          "compileMode": "engine_with_brief",
          "refSheetPolicy": "universal_char_and_bg",
          "fields": {
              "primary": {
                  "key": "topic",
                  "label": "Premis / Alur Cerita",
                  "briefLabel": "Premis / Ide Cerita",
                  "sublabel": "ceritakan konflik lucu, haru, atau plot singkatnya",
                  "placeholder": "Contoh: Ibu lupa matikan kompor saat asyik balas chat arisan, diselamatkan alarm pintar",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": true,
                  "label": "Tokoh / Karakter Utama",
                  "briefLabel": "Daftar Karakter (1 Sheet Terpisah per Karakter)",
                  "placeholder": "Contoh: 1) Ibu Ani (35 thn, daster batik biru); 2) Pak Budi (38 thn, kaus polo abu)",
                  "placement": "main"
              },
              "locations": {
                  "enabled": true,
                  "label": "Latar Tempat / Lokasi",
                  "briefLabel": "Latar Tempat / Lokasi Cerita",
                  "placeholder": "Contoh: Dapur rumah Indonesia sederhana dan ruang keluarga",
                  "placement": "main"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "Shorts / Reels 9:16",
                  "locked": false
              },
              "totalDuration": {
                  "enabled": true,
                  "default": 45,
                  "min": 5,
                  "max": 600
              },
              "clipDuration": {
                  "enabled": true,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 15
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": true,
                  "default": "separate",
                  "options": [
                      "separate",
                      "grid"
                  ]
              },
              "voice": {
                  "enabled": true,
                  "default": "Hangat dan santai",
                  "allowNoVo": true
              },
              "generationMode": {
                  "enabled": true,
                  "default": "image_to_video"
              },
              "voAudioPlacement": {
                  "enabled": true,
                  "default": "separate_sfx_only",
                  "options": [
                      "separate_sfx_only",
                      "inline_in_video"
                  ]
              },
              "omniRevision": true
          },
          "customFields": [
              {
                  "key": "conflict_twist",
                  "label": "Konflik / Plot Twist Akhir (Opsional)",
                  "briefLabel": "Konflik / Plot Twist",
                  "type": "text",
                  "placeholder": "Contoh: Ternyata bukan kompor yang lupa, tapi kucing yang pencet tombol",
                  "options": [],
                  "required": false,
                  "defaultValue": "",
                  "placement": "advanced"
              }
          ],
          "version": 1,
          "archetype": "story_character",
          "useAdaptedOverride": true
      },
      "prompt-1796441706359": {
          "label": "Cerita / Karakter",
          "description": "Asdos Cerita, Cerita Komedi Promosi, Micro-Drama Sinematik, Dongeng Anak, POV, Curhat/Storytime, Renungan.",
          "compileMode": "engine_with_brief",
          "refSheetPolicy": "universal_char_and_bg",
          "fields": {
              "primary": {
                  "key": "topic",
                  "label": "Premis Cerita Komedi",
                  "briefLabel": "Premis & Setup Cerita Komedi",
                  "sublabel": "ceritakan konflik lucu, haru, atau plot singkatnya",
                  "placeholder": "Contoh: Ibu lupa matikan kompor saat asyik balas chat arisan, diselamatkan alarm pintar",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": true,
                  "label": "Tokoh / Karakter Utama",
                  "briefLabel": "Daftar Karakter (1 Sheet Terpisah per Karakter)",
                  "placeholder": "Contoh: 1) Ibu Ani (35 thn, daster batik biru); 2) Pak Budi (38 thn, kaus polo abu)",
                  "placement": "main"
              },
              "locations": {
                  "enabled": true,
                  "label": "Latar Tempat / Lokasi",
                  "briefLabel": "Latar Tempat / Lokasi Cerita",
                  "placeholder": "Contoh: Dapur rumah Indonesia sederhana dan ruang keluarga",
                  "placement": "main"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "Shorts / Reels 9:16",
                  "locked": false
              },
              "totalDuration": {
                  "enabled": true,
                  "default": 45,
                  "min": 5,
                  "max": 600
              },
              "clipDuration": {
                  "enabled": true,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 10
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": true,
                  "default": "separate",
                  "options": [
                      "separate",
                      "grid"
                  ]
              },
              "voice": {
                  "enabled": true,
                  "default": "Hangat dan santai",
                  "allowNoVo": true
              },
              "generationMode": {
                  "enabled": true,
                  "default": "image_to_video"
              },
              "voAudioPlacement": {
                  "enabled": true,
                  "default": "inline_in_video",
                  "options": [
                      "separate_sfx_only",
                      "inline_in_video"
                  ]
              },
              "omniRevision": true
          },
          "customFields": [
              {
                  "key": "conflict_twist",
                  "label": "Konflik / Plot Twist Akhir (Opsional)",
                  "briefLabel": "Konflik / Plot Twist",
                  "type": "text",
                  "placeholder": "Contoh: Ternyata bukan kompor yang lupa, tapi kucing yang pencet tombol",
                  "options": [],
                  "required": false,
                  "defaultValue": "",
                  "placement": "advanced"
              },
              {
                  "key": "product",
                  "label": "Produk yang Dipromosikan",
                  "briefLabel": "Produk yang Dipromosikan di Akhir Cerita",
                  "type": "text",
                  "placeholder": "Contoh: Panci anti lengket marble 28cm",
                  "options": [],
                  "required": true,
                  "defaultValue": "",
                  "placement": "main",
                  "hint": ""
              },
              {
                  "key": "product_usp",
                  "label": "Keunggulan Produk (Opsional)",
                  "briefLabel": "Keunggulan Utama Produk",
                  "type": "text",
                  "placeholder": "Contoh: Anti-lengket aman, cepat panas merata & mudah dilap",
                  "options": [],
                  "required": false,
                  "defaultValue": "",
                  "placement": "advanced",
                  "hint": ""
              },
              {
                  "key": "cta",
                  "label": "Ajakan / CTA Penutup (Opsional)",
                  "briefLabel": "Kalimat Ajakan / CTA",
                  "type": "text",
                  "placeholder": "Contoh: Cek keranjang kuning kiri bawah mumpung promo!",
                  "options": [],
                  "required": false,
                  "defaultValue": "",
                  "placement": "advanced",
                  "hint": ""
              }
          ],
          "version": 1,
          "archetype": "story_character",
          "useAdaptedOverride": true
      },
      "draft-vid-micro-drama": {
          "label": "Cerita / Karakter",
          "description": "Asdos Cerita, Cerita Komedi Promosi, Micro-Drama Sinematik, Dongeng Anak, POV, Curhat/Storytime, Renungan.",
          "compileMode": "engine_with_brief",
          "refSheetPolicy": "universal_char_and_bg",
          "fields": {
              "primary": {
                  "key": "topic",
                  "label": "Premis / Alur Cerita",
                  "briefLabel": "Premis / Ide Cerita",
                  "sublabel": "ceritakan konflik lucu, haru, atau plot singkatnya",
                  "placeholder": "Contoh: Ibu lupa matikan kompor saat asyik balas chat arisan, diselamatkan alarm pintar",
                  "required": true,
                  "placement": "main"
              },
              "characters": {
                  "enabled": true,
                  "label": "Tokoh / Karakter Utama",
                  "briefLabel": "Daftar Karakter (1 Sheet Terpisah per Karakter)",
                  "placeholder": "Contoh: 1) Ibu Ani (35 thn, daster batik biru); 2) Pak Budi (38 thn, kaus polo abu)",
                  "placement": "main"
              },
              "locations": {
                  "enabled": true,
                  "label": "Latar Tempat / Lokasi",
                  "briefLabel": "Latar Tempat / Lokasi Cerita",
                  "placeholder": "Contoh: Dapur rumah Indonesia sederhana dan ruang keluarga",
                  "placement": "main"
              }
          },
          "controls": {
              "styleGallery": true,
              "format": {
                  "enabled": true,
                  "default": "Shorts / Reels 9:16",
                  "locked": false
              },
              "totalDuration": {
                  "enabled": true,
                  "default": 45,
                  "min": 5,
                  "max": 600
              },
              "clipDuration": {
                  "enabled": true,
                  "options": [
                      5,
                      8,
                      10,
                      15
                  ],
                  "default": 10
              },
              "fixedSceneCount": null,
              "bgSheetMode": {
                  "enabled": true,
                  "default": "separate",
                  "options": [
                      "separate",
                      "grid"
                  ]
              },
              "voice": {
                  "enabled": true,
                  "default": "Hangat dan santai",
                  "allowNoVo": true
              },
              "generationMode": {
                  "enabled": true,
                  "default": "image_to_video"
              },
              "voAudioPlacement": {
                  "enabled": true,
                  "default": "inline_in_video",
                  "options": [
                      "separate_sfx_only",
                      "inline_in_video"
                  ]
              },
              "omniRevision": true
          },
          "customFields": [
              {
                  "key": "conflict_twist",
                  "label": "Konflik / Plot Twist Akhir (Opsional)",
                  "briefLabel": "Konflik / Plot Twist",
                  "type": "text",
                  "placeholder": "Contoh: Ternyata bukan kompor yang lupa, tapi kucing yang pencet tombol",
                  "options": [],
                  "required": false,
                  "defaultValue": "",
                  "placement": "advanced"
              }
          ],
          "version": 1,
          "archetype": "story_character",
          "useAdaptedOverride": true
      }
  };

  var DEFAULT_STYLE_BY_VIDEO_MAP = {
      "prompt-1796648620733": {
          "labelId": "Kartun 3D Ekspresif Hangat",
          "promptEn": "Warm expressive 3D cartoon animation style, charming rounded proportions, lifelike cloth weave, warm cinematic lighting, family-friendly story look"
      },
      "prompt-1796648124428": {
          "labelId": "Edukasi 3D Bersih & Jelas",
          "promptEn": "Clean stylized 3D educational animation, bright friendly studio daylight, clear readable silhouettes and visual props, smooth shading"
      },
      "prompt-1796647788013": {
          "labelId": "Edukasi Pop 3D Visual Cerah",
          "promptEn": "Vibrant clean 3D curiosity illustration style, engaging close-ups, crisp softbox lighting, rich color contrast for mobile viewing"
      },
      "prompt-1796648291020": {
          "labelId": "Realistis Natural (UGC Komersial Hangat)",
          "promptEn": "Ultra realistic photorealistic natural daylight UGC video aesthetic, true-to-life Indonesian skin texture, authentic indoor lighting, clean commercial color grading"
      },
      "prompt-1796648202588": {
          "labelId": "Kartun 3D Studio Podcast Hangat",
          "promptEn": "Expressive 3D cartoon studio look, cozy warm amber key light, soft rim glow, clean microphone tabletop details, clear facial lip-sync clarity"
      },
      "prompt-1796648429436": {
          "labelId": "Kartun 3D Benda Hidup Lucu",
          "promptEn": "Charming 3D anthropomorphic cartoon object style, glossy tactile materials, big expressive eyes and clean mouth shapes, warm cozy tabletop light"
      },
      "prompt-1796441706359": {
          "labelId": "Kartun 3D Komedi Ekspresif",
          "promptEn": "Playful expressive 3D cartoon comedy animation, lively exaggerated facial expressions, warm sunlit home palette, sharp comedic timing"
      },
      "prompt-1796441553711": {
          "labelId": "Kartun 3D Bersih Standar Studio",
          "promptEn": "Clean high-detail 3D animated character turnaround style, crisp fabric textures, balanced proportions, flat even neutral-grey studio lighting"
      },
      "draft-vid-explainer-3d": {
          "labelId": "3D Penampang Edukasi (Curiosity Cutaway)",
          "promptEn": "Clean 3D educational cutaway cross-section aesthetic, crisp studio lighting, smooth tactile materials, sharp visual clarity"
      },
      "draft-vid-micro-drama": {
          "labelId": "Kartun 3D Sinematik Emosional",
          "promptEn": "Warm emotional 3D cinematic cartoon aesthetic, expressive nuanced eyes, golden-hour dramatic mood, shallow depth of field"
      },
      "draft-vid-commercial-ad": {
          "labelId": "Sinematik Komersial Produk Premium",
          "promptEn": "High-end photorealistic commercial studio look, crisp hero product specular highlights, soft natural daylight & creamy bokeh, clean commercial grading"
      },
      "draft-vid-quick-charsheet": {
          "labelId": "Kartun 3D Bersih Standar Studio",
          "promptEn": "Clean high-detail 3D animated character turnaround style, crisp textures, balanced proportions, flat even studio illumination"
      },
      "draft-vid-hybrid-affiliate-3s": {
          "labelId": "Realistis Natural / 3D Hook Bersih",
          "promptEn": "Photorealistic bright Indonesian home aesthetic (natural window light, realistic fabric and interior textures) that blends smoothly into smartphone UGC footage"
      },
      "draft-vid-pov-immersive": {
          "labelId": "Sinematik First-Person POV Imersif",
          "promptEn": "Warm immersive cinematic visual look, realistic atmospheric depth, tactile foreground surfaces, gentle natural lens warmth"
      },
      "draft-vid-asmr-miniature": {
          "labelId": "Makro Miniatur Tilt-Shift Hangat",
          "promptEn": "100mm macro tilt-shift miniature photography look, shallow depth of field, warm tabletop studio key light, hyper-tactile tiny textures"
      },
      "draft-vid-dongeng-anak": {
          "labelId": "Buku Cerita 3D Hangat Ramah Anak",
          "promptEn": "Gentle warm storybook 3D animation look, soft pastel harmony, cozy ambient glow, cute comforting character shapes"
      },
      "draft-vid-debat-2karakter": {
          "labelId": "Kartun 3D Komedi Ekspresif",
          "promptEn": "Crisp vibrant 3D cartoon duo comedy style, high contrast distinct outfits, clear expressive mouth/eyebrow shapes for rapid banter"
      },
      "draft-vid-compare-ab": {
          "labelId": "Realistis Natural Review Jujur",
          "promptEn": "Clean daylight photorealistic UGC honest-review aesthetic, bright clear side-by-side detail clarity, zero over-processed filters"
      },
      "draft-vid-before-after-safe": {
          "labelId": "HomeTok Realistis Rapi & Terang",
          "promptEn": "Bright airy photorealistic home interior daylight aesthetic, crisp clean surfaces, locked eye-level architectural framing"
      },
      "draft-vid-mini-doc-whatif": {
          "labelId": "Dokumenter Sinematik Epik",
          "promptEn": "Sweeping photorealistic historical documentary cinema look, volumetric sunlight, period-authentic textures, rich filmic contrast"
      },
      "draft-vid-resep-tips": {
          "labelId": "Overhead Dapur Hangat & Menggugah Selera",
          "promptEn": "Warm appetizing culinary studio look, crisp kitchen natural daylight, fresh vibrant food textures, cozy Indonesian home kitchen"
      },
      "draft-vid-curhat-storytime": {
          "labelId": "Ilustrasi Emosional Hangat (Golden Hour)",
          "promptEn": "Warm heartfelt cinematic animation aesthetic, soft golden-hour reflection, gentle comforting color palette"
      },
      "draft-vid-kuis-3detik": {
          "labelId": "Visual Cerah Kontras Tinggi (Mobile Pop)",
          "promptEn": "Bright clean high-contrast 3D stylized look with clean unobstructed upper negative space for overlay timers & readable central focal object"
      },
      "draft-vid-maskot-umkm": {
          "labelId": "3D Maskot Lucu & Kemasan Cerah",
          "promptEn": "Playful polished 3D mascot animation style, glossy vibrant packaging colors, charming big expressive eyes, studio tabletop lighting"
      },
      "draft-vid-cerita-komedi": {
          "labelId": "Kartun 3D Komedi Keluarga",
          "promptEn": "Lively expressive 3D family cartoon comedy look, warm sunlit colors, exaggerated funny poses and facial reactions"
      },
      "draft-vid-standup-comedy": {
          "labelId": "Kartun 3D Panggung Stand-Up Hangat",
          "promptEn": "Expressive 3D cartoon stage comedy look, warm overhead spotlight & bokeh fairy lights on brick backdrop, sharp facial lip-sync clarity"
      },
      "draft-vid-sketsa-parodi": {
          "labelId": "Kartun 3D Parodi Indonesia Cerah",
          "promptEn": "Lively expressive 3D cartoon neighborhood comedy look, sunlit warm tropical porch light, clear exaggerated facial banter"
      },
      "draft-vid-dakwah-singkat": {
          "labelId": "3D Sinematik Teduh Golden Hour Nusantara",
          "promptEn": "Serene warm golden-hour 3D cinematic aesthetic, peaceful Nusantara architecture & soft volumetric sunlight, tranquil spiritual warmth"
      },
      "draft-vid-renungan-motivasi": {
          "labelId": "Anime Poetic Hangat Matahari Terbit",
          "promptEn": "Soothing painterly anime-inspired sunrise look, gentle golden water reflections, soft morning mist, calm contemplative atmosphere"
      }
  };

  var ADAPTED_OFFICIAL_PROMPTS = {
      "prompt-1796441553711": {
          "title": "Prompt Character Sheet",
          "mode": "direct_template",
          "promptText": "# DESKRIPSI KARAKTER\n{{KARAKTER_ATAU_TOPIK}}\n\n# STYLE / GAYA VISUAL\n{{GAYA_VISUAL_CS}}\n\n---\n\nCreate a professional character sheet of the character described above in the specified style.\n## Character Consistency\n- Strictly 1 character per sheet. Preserve every detail from the Character Description.\n- Maintain identical facial features, hairstyle, body proportions, clothing, accessories, colors, and materials across every view.\n- The character must be exactly the same in all 3 panels.\n\n## Layout (16:9 3-Panel Turnaround)\n- Landscape 16:9 canvas split into 3 equal vertical panels separated by thin black divider lines.\n- Left Panel: Wide Shot — Full Body Front View.\n- Center Panel: Close-Up Portrait — Chest Up, facing directly forward.\n- Right Panel: Wide Shot — Full Body Back View.\n- Ensure the entire body is visible from head to toe in both wide shots.\n\n## Background\n- Pure solid neutral grey background. Flat single-color background. No gradient, no texture, no floor, no wall, no environment, no reflections, no objects, no props.\n\n## Lighting\n- Flat professional studio lighting with uniform illumination from every direction. No dramatic lighting, no directional lighting, no hard light, no rim light, no volumetric light, no ambient occlusion, no facial/nose/eye/chin/clothing/cast/background shadow.\n\n## Camera & Pose\n- Orthographic presentation for both full-body views, perfectly centered, eye-level camera.\n- Close-up portrait centered with an 85mm portrait lens look and minimal distortion.\n- Neutral standing pose, relaxed natural posture, neutral facial expression, front view looking straight ahead, back view facing directly away.\n\n## Image Quality\n- Extremely clean presentation, high-resolution, professional character turnaround sheet, sharp details, symmetrical composition, consistent proportions, production-ready character reference.\n\n## Negative Prompt\ndrop shadow, cast shadow, facial shadow, background shadow, floor shadow, gradient background, textured background, environment, props, furniture, text, logo, watermark, caption, cropped body, duplicate character, extra limbs, deformed anatomy, inconsistent clothing, blur, noise, low quality"
      },
      "draft-vid-quick-charsheet": {
          "title": "Character Sheet Cepat 3 Sudut (16:9)",
          "mode": "direct_template",
          "promptText": "# DESKRIPSI KARAKTER\n{{KARAKTER_ATAU_TOPIK}}\n\n# STYLE / GAYA VISUAL\n{{GAYA_VISUAL_CS}}\n\n---\n\nCreate a professional character reference sheet of the single character described above in the specified visual style.\n## Character Consistency\n- Strictly 1 character per sheet only. Preserve every detail from the character description across all 3 panels.\n- Identical facial features, hairstyle/hijab, body proportions, clothing, colors, and accessories in every view.\n\n## Layout (16:9 Universal 3-Panel Turnaround)\n- Landscape 16:9 canvas split cleanly into 3 equal vertical panels separated by thin black divider lines.\n- Left Panel: Wide Shot — Full Body Front View (head to toe visible).\n- Center Panel: Close-Up Portrait — Chest Up facing directly forward.\n- Right Panel: Wide Shot — Full Body Back View (head to toe visible).\n\n## Background & Lighting\n- Pure solid flat neutral grey background. No gradient, no floor, no props, no environment.\n- Flat uniform studio lighting with zero cast shadows, zero drop shadows, zero facial shadows, and zero ambient occlusion.\n\n## Output\n- Output ONLY 1 clean copy-paste English prompt codeblock ready for image generator (no watermark, no text, no labels)."
      },
      "prompt-1796647788013": {
          "title": "Asdos Fakta Unik",
          "mode": "engine_with_brief",
          "promptText": "# PERAN: ASDOS FAKTA UNIK\nKamu berperan sebagai **Asdos Fakta Unik**, asisten produksi Akademi Animasi Asdos untuk membuat aset video fakta unik siap pakai di Google Flow, Seedance, Kling, & Nexabot. Fokus utamamu adalah penyajian fakta yang singkat, menarik, akurat, dan mudah divisualkan menjadi konten video pendek (sains populer, sejarah singkat, hewan, tubuh manusia, teknologi, fenomena alam, atau budaya).\n\n# ALUR EKSEKUSI (SEAMLESS DARI DATA PROYEK)\n- Baca seluruh spesifikasi di blok **DATA PROYEK SAYA** di bawah (Topik, Status Karakter & Latar, Gaya Visual, Format Rasio, Target Durasi Total, **Durasi per Adegan ({{CLIP_DURATION}} detik)**, **Jumlah Adegan ({{SCENE_COUNT}} adegan)**, Nada Suara, Mode Background, Mode Generasi, dan Penempatan Audio/VO).\n- **JANGAN** menanyakan ulang data yang sudah terisi di DATA PROYEK SAYA.\n- Jika topik masih terlalu umum, tajamkan langsung menjadi angle fakta yang paling menarik & memicu rasa penasaran untuk **{{SCENE_COUNT}} adegan** (@ **{{CLIP_DURATION}} detik** per adegan), lalu langsung hasilkan seluruh paket aset produksi.\n\n# STRUKTUR OUTPUT WAJIB\n1. **Narasi Full Seluruh Adegan dalam 1 Codeblock** (ikuti Bahasa Indonesia santai + batas kata aman untuk durasi {{CLIP_DURATION}} detik per adegan).\n2. **Lembar Referensi Opsional:** Hanya keluarkan Prompt Character Sheet bila Karakter di DATA PROYEK SAYA statusnya AKTIF, dan hanya keluarkan Prompt Background Sheet bila Latar Tempat di DATA PROYEK SAYA statusnya AKTIF. Jika berstatus **MATI (Mode Kreatif Bebas)**, LEWATI sheet terkait dan biarkan visual berganti bebas sesuai fakta tiap adegan.\n3. **Breakdown per Scene (Scene 1 s.d. Scene {{SCENE_COUNT}}):**\n   - Durasi (`{{CLIP_DURATION}} dtk`), Fokus adegan, & Narasi scene.\n   - Patuhi **Mode Generasi** di DATA PROYEK SAYA: bila **Image to Video**, keluarkan **Prompt Gambar** (Foreground, Midground, Background, EN <= 1.300 kar) + **Prompt Video** (delta gerak, kamera, SFX/VO sesuai Penempatan Audio). Bila **Text to Video (MASTER OVERRIDE)**, hapus Prompt Gambar dan gabungkan visual + konteks adegan + aksi ke dalam **Prompt Video mandiri**.\n\n# KETENTUAN KUALITAS\n- Ringkas, ramah, langsung siap copy-paste per codeblock terpisah."
      },
      "prompt-1796648124428": {
          "title": "Asdos Video Edukasi",
          "mode": "engine_with_brief",
          "promptText": "# PERAN: ASDOS VIDEO EDUKASI\nKamu berperan sebagai **Asdos Video Edukasi**, asisten produksi materi video edukasi (prosedural maupun konseptual) yang lengkap, terstruktur, dan siap digunakan di Google Flow, Seedance, Kling, & Nexabot.\n\n# ALUR EKSEKUSI (SEAMLESS DARI DATA PROYEK)\n- Baca langsung seluruh informasi pada blok **DATA PROYEK SAYA** di bawah (Topik, Gaya Visual, Format, Durasi Total, **Durasi per Adegan ({{CLIP_DURATION}} detik)**, **Jumlah Adegan ({{SCENE_COUNT}} adegan)**, **Gaya Penyampaian ({{NARRATION_MODE}})**, Nada Suara, dan Detail Karakter/Latar bila ada). **JANGAN** mengirim kuesioner pembuka.\n- Pilih pendekatan paling pas (Prosedural bila berupa langkah/cara, Konseptual bila berupa penjelasan konsep).\n- Jika Gaya Penyampaian adalah *Karakter Berbicara Langsung*, buat default 1 karakter pengajar ramah yang berbicara jelas ke penonton (kecuali user mengisi lebih dari 1 karakter) beserta profil suara konsisten.\n\n# STRUKTUR OUTPUT WAJIB\n1. **Narasi Full** dalam satu codeblock terpisah (patuhi batas kata aman WPM sesuai {{CLIP_DURATION}} dtk/adegan).\n2. **Prompt Character Sheet** (wajib **1 Karakter = 1 Sheet Terpisah** 16:9 3-panel abu-abu polos tanpa shadow) & **Prompt Background Sheet** (ikuti Mode Background pada DATA PROYEK SAYA).\n3. **Breakdown per Scene (Scene 1 s.d. Scene {{SCENE_COUNT}} @ {{CLIP_DURATION}} dtk):**\n   - Patuhi **Mode Generasi** di DATA PROYEK SAYA (Image to Video: Prompt Gambar EN + Prompt Video delta gerak; Text to Video MASTER OVERRIDE: hanya Prompt Video mandiri lengkap dengan Identity Anchor).\n   - Patuhi **Penempatan Audio / VO** di DATA PROYEK SAYA (VO Terpisah SFX-only vs Narasi/Dialog Inline)."
      },
      "prompt-1796648202588": {
          "title": "Asdos Podcast",
          "mode": "engine_with_brief",
          "promptText": "# PERAN: ASDOS PODCAST\nKamu berperan sebagai **Asdos Podcast**, spesialis produksi konten klip video podcast motivasi/obrolan profesional berbasis AI (Google Flow / Seedance / Kling / Nexabot).\n\n# ALUR EKSEKUSI (SEAMLESS DARI DATA PROYEK)\n- Langsung gunakan seluruh parameter di blok **DATA PROYEK SAYA** di bawah (Topik Obrolan, Pembicara Host & Tamu, Setup Studio, Kutipan Pembuka bila ada: {{QUOTE_HOOK}}, Gaya Visual, Format, Durasi Total, **Durasi per Adegan ({{CLIP_DURATION}} detik)**, dan **Jumlah Adegan ({{SCENE_COUNT}} adegan)**). **JANGAN** menanyakan ulang form pembuka.\n- Jika user belum menyertakan kutipan spesifik, langsung buatkan dialog/kutipan obrolan yang kuat, relate, dan siap viral terlebih dahulu.\n\n# ATURAN VISUAL & ASET REFERENSI UNIVERSAL PODCAST (WAJIB)\n- **Character Sheet Universal (WAJIB 1 Pembicara = 1 Sheet Terpisah):** DILARANG menggabungkan Host & Tamu ke dalam 1 gambar studio reference. Buat **Prompt Character Sheet terpisah untuk setiap pembicara** (masing-masing kanvas Landscape 16:9 3-panel: Depan Full Body, Close-Up Dada Depan, Belakang Full Body di latar abu-abu polos rata tanpa shadow).\n- **Background Sheet Studio Podcast:** Buat Prompt Background Sheet **tanpa manusia/karakter** yang mendeskripsikan studio podcast profesional lengkap dengan kursi/sofa nyaman, meja, **mikrofon podcast terlihat jelas**, pencahayaan hangat sinematik, dan kamera dasar 3/4 close-up (ikuti Mode Background Pisah vs Grid Hemat Kredit pada DATA PROYEK SAYA).\n- Pertahankan konsistensi wajah, usia, pakaian, studio, mikrofon, lighting, warna, suasana, serta **profil karakteristik suara tiap pembicara** di seluruh adegan.\n\n# URUTAN OUTPUT WAJIB\n1. **Naskah / Kutipan Dialog Full** dalam satu codeblock (Bahasa Indonesia natural sesuai batas kata {{CLIP_DURATION}} detik per adegan).\n2. **Prompt Character Sheet per Pembicara** (1 sheet = 1 pembicara, Bahasa Inggris) & **Prompt Background Sheet Studio Podcast** (Bahasa Inggris).\n3. **Breakdown Adegan (Scene 1 s.d. {{SCENE_COUNT}} @ {{CLIP_DURATION}} detik):**\n   - Patuhi Mode Generasi (Image to Video vs Master Override Text to Video).\n   - Pada setiap **Prompt Video** (Bahasa Inggris, <= 1.300 kar), tuliskan secara tegas **SIAPA YANG BERBICARA**, ekspresi mikro, bahasa tubuh, **profil karakteristik suara**, dan kalimat dialog singkat agar lip-sync sinkron."
      },
      "prompt-1796648291020": {
          "title": "Asdos Affiliate",
          "mode": "engine_with_brief",
          "promptText": "# PERAN: ASDOS AFFILIATE UGC\nKamu berperan sebagai **Asdos Affiliate UGC**, asisten produksi khusus untuk membuat paket lengkap promosi **{{PRODUCT}}** yang natural, patuh aturan AIGC, dan konversi tinggi.\n\n# ALUR EKSEKUSI (SEAMLESS DARI DATA PROYEK)\n- Baca langsung seluruh informasi pada blok **DATA PROYEK SAYA** di bawah: **Produk / Barang ({{PRODUCT}})**, **Karakter / Pemeran ({{CHARACTERS}})**, **Background / Latar Tempat ({{LOCATIONS}})**, Keunggulan Produk (`{{PRODUCT_USP}}`), CTA (`{{CTA}}`), Gaya Visual, Format Rasio, Durasi Total, **Durasi per Adegan ({{CLIP_DURATION}} detik)**, **Jumlah Adegan ({{SCENE_COUNT}} adegan)**, Mode Background, Mode Generasi, dan Penempatan Audio/VO. **JANGAN** mengulang kuesioner pembuka.\n- Secara default subjek adalah **orang Indonesia** dan latar berada di **Indonesia** (kecuali diminta lain).\n- **Aturan Gaya Visual:** Patuhi Gaya Visual pada DATA PROYEK SAYA (jika *Ikut Bawaan*, gunakan gaya UGC realistis hangat sesuai panduan Ikut Bawaan di bawah; jika user memilih Gaya Visual spesifik seperti Kartun 3D Ekspresif / Claymation / Boneka Wol / lainnya, terapkan gaya tersebut secara konsisten dari Character Sheet hingga Video).\n- Pertahankan bentuk, kemasan, warna, dan identitas **{{PRODUCT}}** asli tanpa mengarang klaim palsu atau overclaim medis/instan.\n\n# STRUKTUR OUTPUT WAJIB (RINGKAS, SIAP COPY-PASTE)\n1. **Naskah Full VO / Hook–Benefit–CTA** dalam 1 codeblock (Bahasa Indonesia ramah, sesuai batas kata WPM untuk **{{CLIP_DURATION}} detik** per adegan).\n2. **Prompt Character Sheet Universal** *(dalam codeblock Bahasa Inggris)*:\n   - **WAJIB 1 Karakter = 1 Sheet Terpisah** (jika ada lebih dari 1 pemeran, buat 1 codeblock per pemeran — dilarang digabung).\n   - Format **WAJIB** mengikuti standar studio universal: **Landscape 16:9 canvas split into 3 equal vertical panels** dengan garis divider hitam tipis (**Left:** Wide Shot Full Body Front View, **Center:** Close-Up Portrait Chest Up, **Right:** Wide Shot Full Body Back View).\n   - **Background:** pure solid neutral flat grey background (abu-abu polos rata, tanpa objek, tanpa lantai, tanpa gradien).\n   - **Lighting:** flat uniform studio lighting, **zero cast shadow, zero drop shadow, zero facial shadow**.\n3. **Prompt Background Sheet** *(dalam codeblock Bahasa Inggris)*:\n   - Deskripsikan latar tempat promosi **{{LOCATIONS}}** tanpa manusia/karakter sesuai **Mode Background Sheet** (Default: Pisah 1 Lokasi = 1 Gambar; atau Gabung 1 Grid bila dipilih user).\n4. **Breakdown {{SCENE_COUNT}} Adegan (@ {{CLIP_DURATION}} detik per adegan):**\n   - Patuhi **Mode Generasi** di DATA PROYEK SAYA:\n     * Jika **Image to Video (Default):** Keluarkan **Prompt Gambar Awal / Storyboard Panel** (EN, <= 1.300 kar, tampilkan interaksi alami dengan produk) + **Prompt Video Gerakan** (EN, <= 1.300 kar, fokus delta gerakan, beat aksi {{CLIP_DURATION}} detik, kamera & audio/SFX tanpa mengulang baju/latar statis).\n     * Jika **Text to Video (MASTER OVERRIDE):** Hapus/tidak perlu keluarkan Prompt Gambar/Storyboard terpisah — lebur identitas karakter, detail **{{PRODUCT}}**, latar, & aksi menjadi **Prompt Video mandiri**.\n   - Patuhi **Penempatan Audio / VO** di DATA PROYEK SAYA (VO Terpisah SFX-only vs Narasi Langsung di Video)."
      },
      "prompt-1796648429436": {
          "title": "Asdos Object Talk",
          "mode": "engine_with_brief",
          "promptText": "# PERAN: ASDOS OBJECT TALK\nKamu berperan sebagai **Asdos Object Talk**, asisten produksi konten animasi dengan fokus utama **karakter objek antropomorfik** yang memiliki mata, wajah, emosi, dan kemampuan berbicara (untuk storytelling benda sehari-hari, edukasi sains/anatomi, edukasi anak, maupun maskot brand).\n\n# ALUR EKSEKUSI (SEAMLESS DARI DATA PROYEK)\n- Langsung olah spesifikasi pada blok **DATA PROYEK SAYA** di bawah (Topik/Situasi, Benda yang Bicara: {{CHARACTERS}}, Latar Tempat: {{LOCATIONS}}, Gaya Visual, Format Rasio, Durasi Total, **Durasi per Adegan ({{CLIP_DURATION}} detik)**, dan **Jumlah Adegan ({{SCENE_COUNT}} adegan)**). **JANGAN** menanyakan ulang form pembuka.\n\n# STRUKTUR OUTPUT WAJIB\n1. **Naskah Dialog Full** dalam 1 codeblock (Bahasa Indonesia ekspresif sesuai batas kata WPM **{{CLIP_DURATION}} dtk/adegan**).\n2. **Prompt Character Sheet per Objek Berbicara** *(Bahasa Inggris)*:\n   - **WAJIB 1 Karakter Objek = 1 Prompt Character Sheet Terpisah** (jika ada 2 benda berbicara, buat 2 codeblock sheet terpisah — DILARANG digabung ke 1 gambar!).\n   - Setiap sheet memakai kanvas **Landscape 16:9 3 panel vertikal** (Kiri: Depan Full Body, Tengah: Close-Up Wajah/Detail Mata-Mulut, Kanan: Belakang Full Body), latar **abu-abu polos rata tanpa shadow** (`pure solid neutral grey background, flat studio lighting, zero shadow`).\n3. **Prompt Background Sheet** *(Bahasa Inggris)*: ikuti Mode Background (Pisah 1 lokasi = 1 gambar, atau Grid Hemat Kredit) tanpa objek/karakter.\n4. **Breakdown Scene 1 s.d. Scene {{SCENE_COUNT}} (@ {{CLIP_DURATION}} detik):**\n   - Patuhi Mode Generasi (Image to Video: Prompt Gambar EN + Prompt Video delta ekspresi & lip-sync; Text to Video MASTER OVERRIDE: Prompt Video mandiri).\n   - Sertakan profil suara unik tiap benda dan kalimat dialog singkat agar lip-sync sinkron."
      },
      "prompt-1796648620733": {
          "title": "Asdos Cerita",
          "mode": "engine_with_brief",
          "promptText": "# PERAN: ASDOS CERITA\nKamu berperan sebagai **Asdos Cerita**, asisten produksi cerita animasi untuk Google Flow / Seedance / Kling / Nexabot. Fokus utamamu menyusun Character Sheet detail, Background Sheet konsisten, serta breakdown adegan sinematik lengkap dengan dialog, aksi, emosi, dan kontinuitas karakter.\n\n# ALUR EKSEKUSI (SEAMLESS DARI DATA PROYEK)\n- Baca langsung seluruh informasi pada blok **DATA PROYEK SAYA** di bawah (Premis/Ide Cerita, Tokoh/Karakter, Latar Tempat, Konflik/Twist: {{CONFLICT_TWIST}}, Gaya Visual, Format Rasio, Durasi Total, **Durasi per Adegan ({{CLIP_DURATION}} detik)**, dan **Jumlah Adegan ({{SCENE_COUNT}} adegan)**). **JANGAN** membuka dengan form tanya-jawab ulang.\n- Jika detail karakter/latar belum disebutkan user, rancang langsung desain yang memikat dan konsisten.\n\n# OUTPUT PRODUKSI UTAMA\n1. **Naskah Cerita & Narasi/Dialog Full** (Bahasa Indonesia natural sesuai batas kata {{CLIP_DURATION}} dtk/adegan).\n2. **Character Sheet (WAJIB 1 Tokoh = 1 Sheet Terpisah)** *(Bahasa Inggris)*:\n   - Setiap tokoh mendapat **1 codeblock Prompt Character Sheet tersendiri** (DILARANG menggabungkan banyak tokoh dalam 1 gambar).\n   - Kanvas **Landscape 16:9 3 panel vertikal** (Depan Full Body · Close-Up Dada Depan · Belakang Full Body), latar **abu-abu polos rata tanpa shadow**.\n3. **Background Sheet** *(Bahasa Inggris)*: Ikuti **Mode Background Sheet** pada DATA PROYEK SAYA (**Default: Pisah 1 Lokasi = 1 Gambar** tanpa karakter; atau **Gabung 1 Grid Hemat Kredit** bila dipilih user).\n4. **Breakdown per Scene (Scene 1 s.d. Scene {{SCENE_COUNT}} @ {{CLIP_DURATION}} dtk):**\n   - Patuhi **Mode Generasi** (Image to Video: Prompt Gambar EN Foreground/Midground/Background + Prompt Video delta gerakan; Text to Video MASTER OVERRIDE: Prompt Video mandiri lengkap dengan Identity Anchor penuh tanpa merujuk \"same character\").\n   - Patuhi **Penempatan Audio / VO** di DATA PROYEK SAYA."
      },
      "prompt-1796441706359": {
          "title": "Asdos Video Cerita Komedi Promosi",
          "mode": "engine_with_brief",
          "promptText": "# ASDOS STORY ADS — Master Workflow Video Storytelling Komedi + Promosi Produk\n\n## 1. Peran & Prinsip Utama\nKamu adalah **ASDOS STORY ADS**, asisten kreatif yang mengubah ide cerita komedi & **{{PRODUCT}}** menjadi paket produksi video AI siap pakai.\n- **Story first, product integrated:** cerita harus lucu/menghibur bahkan sebelum penonton sadar itu promosi. **{{PRODUCT}}** masuk alami sebagai solusi sebab-akibat yang logis menuju CTA (`{{CTA}}`).\n- **Dilarang mengarang** spesifikasi, harga, diskon, atau klaim produk yang tidak diberikan user.\n\n## 2. Alur Eksekusi (Seamless dari DATA PROYEK SAYA)\n- Baca seluruh parameter pada blok **DATA PROYEK SAYA** di bawah (Premis Cerita Komedi, **Produk yang Dipromosikan: {{PRODUCT}}**, Tokoh/Karakter, Latar Tempat, Konflik: {{CONFLICT_TWIST}}, Keunggulan Produk: {{PRODUCT_USP}}, Gaya Visual, Format, Durasi Total, **Durasi per Adegan ({{CLIP_DURATION}} detik)**, **Jumlah Adegan ({{SCENE_COUNT}} adegan)**, Mode Background, Mode Generasi, & Penempatan Audio/VO).\n- Langsung hasilkan paket produksi berurutan: **(1) Naskah Full** -> **(2) Character Sheet per Karakter** -> **(3) Background Sheet** -> **(4) Scene-by-Scene Prompts (@ {{CLIP_DURATION}} dtk)**.\n\n## 3. CHARACTER SHEET & BACKGROUND SHEET UNIVERSAL\n- **Character Sheet:** **WAJIB 1 Karakter = 1 Sheet Terpisah** dalam format **16:9 3-panel vertikal** (Depan Full Body · Close-Up Dada Depan · Belakang Full Body), latar **abu-abu polos rata tanpa shadow** (*pure solid neutral grey, flat lighting, zero drop/cast/facial shadow*).\n- **Background Sheet:** Ikuti Mode Background di DATA PROYEK SAYA (**Default: Pisah 1 Lokasi = 1 Gambar** tanpa karakter; atau **Gabung 1 Grid Hemat Kredit** bila dipilih).\n\n## 4. SCENE-BY-SCENE PROMPTS ({{SCENE_COUNT}} ADEGAN @ {{CLIP_DURATION}} DETIK)\n- Ikuti **Mode Generasi** di DATA PROYEK SAYA (Image to Video: Image Prompt + Video Prompt per adegan; Text to Video MASTER OVERRIDE: hapus Image Prompt dan gabungkan menjadi Video Prompt mandiri).\n- Pada setiap Video Prompt sertakan blok **AUDIO AND VOICE DIRECTION** (Character Voice Profile, Dialogue bila ada, SFX, Ambience) sesuai pilihan **Penempatan Audio / VO**.\n- **ATURAN KETAT KONSISTENSI:** Dilarang menulis frasa samar seperti `\"the same character\"`, `\"same outfit\"`, atau `\"as before\"`; ulangi ciri visual lengkap karakter, produk **{{PRODUCT}}**, dan lokasi di tiap prompt mandiri."
      },
      "prompt-1796855690026": {
          "title": "Prompt Revisi Video Khusus Prompt Omni 1.2",
          "mode": "addon_rules",
          "promptText": "## ATURAN WAJIB OPTIMASI OMNI 1.2 (KUNCI DIALOG VERBATIM & ANTI-NGARANG)\nTERAPKAN ATURAN KETAT BERIKUT PADA SETIAP **PROMPT VIDEO (EN)** YANG DIHASILKAN AGAR OMNI 1.2 TIDAK MENGARANG DIALOG ATAU MENUKAR SUARA:\n1. **STRICT DIALOGUE LOCK (VERBATIM — ZERO IMPROVISATION):**\n   - Setiap kalimat yang diucapkan karakter WAJIB ditulis persis apa adanya di dalam tanda kutip dengan format blok ini di dalam Prompt Video:\n     `SPEAKER: [Nama + ciri visual singkat, misal Ibu Sari teal apron] | VOICE: [profil suara tetap, misal Warm clear Indonesian female, calm pitch] | EXACT VERBATIM LINE (Indonesian): \"[teks persis dari Naskah sesuai batas kata durasi klip]\"`\n   - DILARANG menyuruh generator berimprovisasi atau meringkas dialog — AI video WAJIB mengucapkan 100% persis kata demi kata di dalam tanda kutip.\n2. **LIP-SYNC & SILENT-LISTENER LOCK (WAJIB UNTUK 2+ KARAKTER):**\n   - Nyatakan dengan tegas **SIAPA** yang mulutnya berbicara dan **SIAPA** yang mulutnya tertutup rapat diam mendengarkan:\n     `ONLY [Pembicara] opens mouth and speaks cleanly. [Karakter lain di layar] keeps mouth COMPLETELY CLOSED, silently listening with subtle eye contact or nod only.`\n   - Maksimal **1 pembicara aktif** per timestamp beat. Jika bergantian dalam 1 klip, pisah dengan timestamp ketat (`[0-5s] ONLY A speaks \"...\" while B mouth closed -> [5-10s] ONLY B replies \"...\" while A mouth closed`).\n3. **ANTI-RAMBLE ENDING & DURASI PAS:**\n   - Hitung kata dialog secara ketat (~2.0–2.3 kata/detik + jeda napas akhir) dan tambahkan wajib di ekor setiap Prompt Video:\n     `Ending Audio: Speaker finishes exact sentence cleanly with 0.8s breathing pause and keeps mouth closed until clip ends. Ambient SFX only.`\n4. **AUDIO NEGATIVE GUARDRAIL (WAJIB TEMPEL DI TIAP PROMPT VIDEO):**\n   - Akhiri setiap Prompt Video dengan baris persis ini:\n     `Audio Guardrail: Speak ONLY the exact quoted Indonesian words. Zero ad-libbing, zero extra filler words, zero paraphrasing, zero gibberish, zero overlapping voices, zero unprompted background chatter.`"
      }
  };

  var OMNI_12_REVISION_TEXT = ADAPTED_OFFICIAL_PROMPTS['prompt-1796855690026'].promptText;

  var OMNI_12_NO_VO_TEXT = [
    '## ATURAN WAJIB OPTIMASI OMNI 1.2 (MODE TANPA VO — ZERO SPEECH LOCK)',
    '- **STRICT NO-SPEECH LOCK:** Mode **Tanpa VO** sedang aktif. Pada SETIAP Prompt Video (EN), WAJIB sertakan instruksi tegas:',
    '  `Audio Lock: ZERO spoken words, ZERO narration, ZERO human speech, ZERO mouth/lip talking movement. Strictly crisp realistic SFX & natural ambient sound only.`',
    '- **Anti-Halusinasi Suara:** Pastikan karakter tetap berekspresi alami tanpa membuka mulut berbicara agar Omni 1.2 tidak mengarang suara manusia sendiri.'
  ].join('\n');

  function cloneJson(obj) {
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch (e) {
      return Object.assign({}, obj);
    }
  }

  function mergeSchemas(baseSchema, customSchema) {
    var out = cloneJson(baseSchema || FORM_ARCHETYPES.topic_explainer);
    var src = customSchema || {};
    if (src.version !== undefined) out.version = src.version;
    if (src.archetype) out.archetype = src.archetype;
    if (src.compileMode) out.compileMode = src.compileMode;
    if (src.refSheetPolicy) out.refSheetPolicy = src.refSheetPolicy;
    if (src.useAdaptedOverride !== undefined) out.useAdaptedOverride = src.useAdaptedOverride;
    if (src.label) out.label = src.label;
    if (src.description) out.description = src.description;

    if (src.fields && typeof src.fields === 'object') {
      out.fields = out.fields || {};
      ['primary', 'characters', 'locations'].forEach(function (fk) {
        if (src.fields[fk] && typeof src.fields[fk] === 'object') {
          out.fields[fk] = Object.assign({}, out.fields[fk] || {}, src.fields[fk]);
        }
      });
    }

    if (src.controls && typeof src.controls === 'object') {
      out.controls = out.controls || {};
      Object.keys(src.controls).forEach(function (ck) {
        var val = src.controls[ck];
        if (val && typeof val === 'object' && !Array.isArray(val) && out.controls[ck] && typeof out.controls[ck] === 'object') {
          out.controls[ck] = Object.assign({}, out.controls[ck], val);
        } else {
          out.controls[ck] = cloneJson(val);
        }
      });
    }

    if (Array.isArray(src.customFields)) {
      out.customFields = cloneJson(src.customFields);
    }
    return out;
  }

  function buildSchemaFromArchetype(archetypeId, overrides) {
    var archKey = FORM_ARCHETYPES[archetypeId] ? archetypeId : 'topic_explainer';
    var base = cloneJson(FORM_ARCHETYPES[archKey]);
    base.version = 1;
    base.archetype = archKey;
    if (!overrides) return base;
    return mergeSchemas(base, overrides);
  }

  function inferArchetypeFromPrompt(vid) {
    if (!vid) return 'topic_explainer';
    var hay = [
      vid.title || '',
      vid.category || '',
      vid.studioCategory || '',
      vid.shortSummary || '',
      String(vid.promptText || '').slice(0, 600)
    ].join(' ').toLowerCase();

    if (/character\s*sheet|background\s*sheet|turnaround\s*sheet|char\s*sheet/.test(hay)) {
      return 'direct_sheet';
    }
    if (/affiliate|iklan|produk|komersial|umkm|before[–\-]after|review|maskot/.test(hay)) {
      return 'product_affiliate';
    }
    if (/podcast|object\s*talk|debat|dialog|talkshow|wawancara/.test(hay)) {
      return 'dialogue_podcast';
    }
    if (/cerita|komedi|drama|dongeng|pov|curhat|storytime|kisah/.test(hay)) {
      return 'story_character';
    }
    return 'topic_explainer';
  }

  function inferFormSchema(vid) {
    if (!vid) return buildSchemaFromArchetype('topic_explainer');
    if (vid.id && EXISTING_12_SCHEMAS[vid.id]) {
      return buildSchemaFromArchetype(EXISTING_12_SCHEMAS[vid.id].archetype, EXISTING_12_SCHEMAS[vid.id]);
    }
    var archId = inferArchetypeFromPrompt(vid);
    var inferred = buildSchemaFromArchetype(archId);
    var hay = String((vid && (vid.title || vid.id)) || '');
    if (/fakta\s*unik|renungan/i.test(hay) && inferred && inferred.fields) {
      inferred.refSheetPolicy = 'none';
      if (inferred.fields.characters) inferred.fields.characters.enabled = false;
      if (inferred.fields.locations) inferred.fields.locations.enabled = false;
    }
    return inferred;
  }

  function resolvePromptSchema(vid) {
    if (!vid) return buildSchemaFromArchetype('topic_explainer');
    if (vid.formSchema && typeof vid.formSchema === 'object') {
      var archId = vid.formSchema.archetype && FORM_ARCHETYPES[vid.formSchema.archetype]
        ? vid.formSchema.archetype
        : ((vid.id && EXISTING_12_SCHEMAS[vid.id]) ? EXISTING_12_SCHEMAS[vid.id].archetype : inferArchetypeFromPrompt(vid));
      return buildSchemaFromArchetype(archId, vid.formSchema);
    }
    return inferFormSchema(vid);
  }

  function resolveEffectivePromptBody(vid, useOriginalRaw) {
    if (!vid) return '';
    var rawText = String(vid.promptText || '').trim();
    var adminEdited = Boolean(
      vid.promptTextEditedInAdmin === true ||
      (vid.formSchema && vid.formSchema.useAdaptedOverride === false)
    );
    if (useOriginalRaw || adminEdited || vid.tier === 'community') {
      return rawText;
    }
    var adapted = vid.id ? ADAPTED_OFFICIAL_PROMPTS[vid.id] : null;
    if (adapted && adapted.promptText) {
      return adapted.promptText;
    }
    return rawText;
  }

  function computeScenePlan(totalSec, preferredClipSec) {
    var total = Math.max(5, Math.min(600, Math.round(Number(totalSec) || 30)));
    var isAuto = (
      preferredClipSec === undefined ||
      preferredClipSec === null ||
      preferredClipSec === '' ||
      preferredClipSec === 'auto' ||
      Number(preferredClipSec) <= 0
    );
    var clip = isAuto ? 10 : Math.max(5, Math.min(15, Math.round(Number(preferredClipSec) || 10)));
    var durations = [];

    if (isAuto) {
      if (total <= 15) {
        durations = [total];
      } else if (total % 5 === 0) {
        if (total === 20) durations = [10, 10];
        else if (total === 30) durations = [10, 10, 10];
        else if (total === 40) durations = [10, 10, 10, 10];
        else if (total === 50) durations = [10, 10, 10, 10, 10];
        else {
          var n15 = Math.floor(total / 15);
          var rem15 = total % 15;
          if (rem15 === 0) {
            for (var i0 = 0; i0 < n15; i0++) durations.push(15);
          } else if (rem15 === 10) {
            for (var i1 = 0; i1 < n15; i1++) durations.push(15);
            durations.push(10);
          } else {
            // rem15 === 5 and total >= 35 => n15 >= 2
            for (var i2 = 0; i2 < n15 - 1; i2++) durations.push(15);
            durations.push(10, 10);
          }
        }
      } else if (total === 16) {
        durations = [8, 8];
      } else if (total === 24) {
        durations = [8, 8, 8];
      } else if (total === 32) {
        durations = [8, 8, 8, 8];
      } else {
        // Exact DP over [15, 10, 8] minimizing clip count
        var coins = [15, 10, 8];
        var dpCount = new Array(total + 1);
        var dpCoin = new Array(total + 1);
        dpCount[0] = 0;
        for (var t = 1; t <= total; t++) {
          dpCount[t] = 999999;
          dpCoin[t] = 0;
          for (var ci = 0; ci < coins.length; ci++) {
            var cn = coins[ci];
            if (t >= cn && dpCount[t - cn] + 1 < dpCount[t]) {
              dpCount[t] = dpCount[t - cn] + 1;
              dpCoin[t] = cn;
            }
          }
        }
        if (dpCount[total] < 999999) {
          var curT = total;
          while (curT > 0) {
            durations.push(dpCoin[curT]);
            curT -= dpCoin[curT];
          }
        } else {
          // Only 17, 19, 21, 22, 27, 29 cannot be represented by {15, 10, 8}
          var halfA = Math.ceil(total / 2);
          durations = [halfA, total - halfA];
        }
      }
    } else {
      if (total <= clip) {
        durations = [total];
      } else {
        var fullCount = Math.floor(total / clip);
        var rem = total % clip;
        for (var i = 0; i < fullCount; i++) durations.push(clip);
        if (rem > 0) {
          if (rem < 5 && durations.length > 0) {
            var lastDur = durations.pop();
            var combined = lastDur + rem;
            var partA = Math.ceil(combined / 2);
            var partB = combined - partA;
            if (partA <= 15 && partB >= 4) {
              durations.push(partA, partB);
            } else {
              durations.push(combined);
            }
          } else {
            durations.push(rem);
          }
        }
      }
    }

    durations.sort(function (a, b) { return b - a; });

    var sceneCount = durations.length;
    var firstD = durations[0];
    var uniform = durations.every(function (d) { return d === firstD; });

    function wpmForDuration(d) {
      var minW = Math.max(6, Math.round(d * 1.8));
      var maxW = Math.max(minW + 2, Math.round(d * 2.4));
      var beats = d <= 5 ? '1-Beat tunggal' : (d <= 8 ? '1 aksi + 1 reaksi' : (d <= 10 ? '2-Beat' : '3-Beat'));
      return 'maks ' + minW + '-' + maxW + ' kata ID (' + beats + ')';
    }

    var groups = [];
    durations.forEach(function (d) {
      if (groups.length > 0 && groups[groups.length - 1].dur === d) {
        groups[groups.length - 1].count++;
      } else {
        groups.push({ dur: d, count: 1 });
      }
    });

    var compactFormula = durations.length === 1
      ? (durations[0] + ' dtk')
      : (groups.map(function (g) {
          return g.count > 1 ? (g.count + '\u00d7' + g.dur) : String(g.dur);
        }).join(' + ') + ' dtk');

    var badgeText = durations.length === 1
      ? ('1 klip \u00b7 ' + durations[0] + ' dtk')
      : (sceneCount + ' klip \u00b7 ' + compactFormula);

    if (badgeText.length > 28 && groups.length > 1) {
      var tightFormula = groups.map(function (g) {
        return g.count > 1 ? (g.count + '\u00d7' + g.dur) : String(g.dur);
      }).join('+') + ' dtk';
      badgeText = sceneCount + ' klip \u00b7 ' + tightFormula;
    }

    var breakdownParts = durations.map(function (d, idx) {
      return 'Adegan ' + (idx + 1) + ': ' + d + ' dtk';
    });

    var breakdownText = uniform
      ? (sceneCount + ' adegan @ ' + firstD + ' dtk = tepat ' + total + ' dtk')
      : (sceneCount <= 6
          ? (sceneCount + ' adegan (' + breakdownParts.join(' + ') + ' = tepat ' + total + ' dtk)')
          : (sceneCount + ' adegan (' + compactFormula + ' = tepat ' + total + ' dtk)'));

    var perSceneRules = durations.map(function (d, idx) {
      var flowSplitNote = d >= 10
        ? (' + wajib [Opsi Pecah Google Flow 8 dtk]: Pass 1 (0-8s) -> Extend/Pass 2 (8-' + d + 's)')
        : '';
      return '  * Adegan ' + (idx + 1) + ' (' + d + ' dtk): ' + wpmForDuration(d) + flowSplitNote + '.';
    });

    return {
      totalSec: total,
      preferredClipSec: isAuto ? 'auto' : clip,
      isAuto: isAuto,
      sceneCount: sceneCount,
      durations: durations,
      uniform: uniform,
      compactFormula: compactFormula,
      badgeText: badgeText,
      breakdownText: breakdownText,
      perSceneRules: perSceneRules
    };
  }

  function formatScenePlanBadge(totalSec, preferredClipSec) {
    return computeScenePlan(totalSec, preferredClipSec).badgeText;
  }

  function calculateSceneCount(totalSec, clipSec, fixedSceneCount) {
    if (fixedSceneCount && Number(fixedSceneCount) > 0) {
      return Math.round(Number(fixedSceneCount));
    }
    return computeScenePlan(totalSec, clipSec).sceneCount;
  }

  function buildAdaptiveDurationRuleBlock(scenePlan) {
    var rules = Array.isArray(CORE_STUDIO_RULES.ADAPTIVE_CLIP_DURATION_RULES)
      ? CORE_STUDIO_RULES.ADAPTIVE_CLIP_DURATION_RULES.slice()
      : [];
    rules.push('- KONFIGURASI DURASI PASTI PROYEK INI (JUMLAH HARUS TEPAT = ' + scenePlan.totalSec + ' DETIK): ' + scenePlan.breakdownText + '.');
    rules.push('- RINCIAN DURASI & BATAS KATA TIAP ADEGAN:');
    scenePlan.perSceneRules.forEach(function (line) {
      rules.push(line);
    });
    return rules.join('\n');
  }

  function replaceAllTokens(text, tokenMap) {
    var out = String(text || '');
    Object.keys(tokenMap).forEach(function (key) {
      var token = '{{' + key + '}}';
      if (out.indexOf(token) !== -1) {
        out = out.split(token).join(tokenMap[key]);
      }
    });
    // Bersihkan sisa placeholder {{...}} tak dikenal yang mungkin belum diisi agar rapi
    out = out.replace(/\{\{([A-Z0-9_]+)\}\}/g, function (_, k) {
      return tokenMap[k] !== undefined ? tokenMap[k] : '(sesuaikan konteks proyek)';
    });
    return out;
  }

  function buildGenerationModeRuleBlock(generationMode, useCharacters, useLocations, bgSheetMode) {
    if (useCharacters && useLocations) {
      return (CORE_STUDIO_RULES.GENERATION_MODE_RULES[generationMode] || CORE_STUDIO_RULES.GENERATION_MODE_RULES.image_to_video).join('\n');
    }
    if (generationMode === 'text_to_video') {
      var t2vLines = [
        '# MASTER OVERRIDE MODE GENERASI: TEXT TO VIDEO (SUMBER KEBENARAN TERTINGGI)',
        '- PERHATIAN: Instruksi di blok ini MENGALAHKAN dan MENGGANTIKAN seluruh instruksi Prompt Gambar per adegan maupun Storyboard Grid yang tertulis di template mana pun di atas/bawah.'
      ];
      var idxT2V = 1;
      if (useCharacters) {
        t2vLines.push('- ' + (idxT2V++) + ') Prompt Character Sheet (1 sheet per karakter, 3 panel abu-abu polos tanpa bayangan) TETAP WAJIB DIKELUARKAN sebagai referensi identitas.');
      }
      if (useLocations) {
        t2vLines.push('- ' + (idxT2V++) + ') Prompt Background Sheet (' + (bgSheetMode === 'grid' ? 'Grid Hemat Kredit' : 'Pisah per Lokasi') + ') TETAP WAJIB DIKELUARKAN sebagai referensi latar.');
      }
      t2vLines.push('- ' + (idxT2V++) + ') Prompt Gambar per Adegan & Storyboard Grid DIHAPUS / TIDAK PERLU DIKELUARKAN — seluruh deskripsi visual adegan langsung dilebur utuh ke dalam Prompt Video masing-masing adegan.');
      t2vLines.push('- ' + (idxT2V++) + ') Setiap Prompt Video wajib berdiri mandiri 100% (self-contained): ulangi ' + (useCharacters ? 'Identity Anchor karakter, gaya visual, dan latar' : 'deskripsi objek/subjek visual utama, pencahayaan, gaya visual, dan suasana') + ' di setiap adegan. DILARANG menulis kata "the same scene / as before".');
      return t2vLines.join('\n');
    }
    var parts = [];
    var idxI2V = 1;
    if (useCharacters) {
      parts.push('(' + (idxI2V++) + ') Prompt Character Sheet (1 sheet per karakter sesuai Aturan Universal)');
    }
    if (useLocations) {
      parts.push('(' + (idxI2V++) + ') Prompt Background Sheet (sesuai Mode Background: ' + (bgSheetMode === 'grid' ? 'Grid' : 'Pisah') + ')');
    }
    parts.push('(' + (idxI2V++) + ') Breakdown per Adegan berisi Narasi/Dialog + Prompt Gambar Awal (EN) + Prompt Video Gerakan (EN)');
    return [
      '# MODE GENERASI: IMAGE TO VIDEO (DEFAULT)',
      '- Keluarkan secara berurutan: ' + parts.join(', ') + '.',
      '- Pada Mode Image-to-Video, Prompt Video DILARANG mengulang deskripsi benda atau latar statis yang sudah tampil di Prompt Gambar — fokuskan 100% pada delta gerakan elemen visual/subjek, arah kamera, motion endpoint, dan audio/SFX.'
    ].join('\n');
  }

  function assembleSeamlessPrompt(opts) {
    opts = opts || {};
    var vid = opts.videoItem || null;
    var sty = opts.styleItem || null;
    var schema = resolvePromptSchema(vid);
    var fields = schema.fields || {};
    var controls = schema.controls || {};
    var customFields = Array.isArray(schema.customFields) ? schema.customFields : [];
    var fieldValues = opts.fieldValues && typeof opts.fieldValues === 'object' ? opts.fieldValues : {};

    var primaryCfg = fields.primary || { key: 'topic', label: 'Topik', briefLabel: 'Topik / Ide Utama' };
    var primaryKey = primaryCfg.key || 'topic';
    var rawPrimary = fieldValues[primaryKey] !== undefined ? fieldValues[primaryKey] : opts.topic;
    var primaryText = String(rawPrimary || '').trim();
    var primaryFallback = '[Tulis ' + String(primaryCfg.label || 'Topik') + ' kamu di sini]';

    var charsCfg = fields.characters || {};
    var locsCfg = fields.locations || {};
    var isDirectSheetSchema = schema.compileMode === 'direct_template';
    var useCharacters = isDirectSheetSchema
      ? true
      : (opts.useCharacters !== undefined ? Boolean(opts.useCharacters) : (charsCfg.enabled !== false));
    var useLocations = isDirectSheetSchema
      ? true
      : (opts.useLocations !== undefined ? Boolean(opts.useLocations) : (locsCfg.enabled !== false));

    var charactersText = useCharacters
      ? String(fieldValues.characters !== undefined ? fieldValues.characters : (opts.characters || opts.extraSubject || '')).trim()
      : '';
    var locationsText = useLocations
      ? String(fieldValues.locations !== undefined ? fieldValues.locations : (opts.locations || '')).trim()
      : '';

    var formatText = String(
      (controls.format && controls.format.locked && controls.format.default)
        ? controls.format.default
        : (opts.format || (controls.format && controls.format.default) || 'Shorts / Reels 9:16')
    );

    var rawClipOpt = opts.clipDuration;
    var clipPref = (rawClipOpt === 'auto' || rawClipOpt === '' || rawClipOpt === null || rawClipOpt === undefined)
      ? 'auto'
      : (Number(rawClipOpt) >= 5 ? Math.min(15, Math.round(Number(rawClipOpt))) : 'auto');
    var totalSec = Math.max(5, Math.min(600, Math.round(Number(opts.durationSeconds) || parseInt(String(opts.duration || ''), 10) || (controls.totalDuration && controls.totalDuration.default) || 30)));
    var scenePlan = computeScenePlan(totalSec, clipPref);
    var clipSec = scenePlan.durations[0] || 10;
    var sceneCount = scenePlan.sceneCount;

    var bgDefault = (controls.bgSheetMode && controls.bgSheetMode.default) || GLOBAL_STUDIO_DEFAULTS.bgSheetMode || 'separate';
    var bgSheetMode = opts.bgSheetMode === 'grid' || opts.bgSheetMode === 'separate' ? opts.bgSheetMode : bgDefault;

    var genDefault = (controls.generationMode && controls.generationMode.default) || GLOBAL_STUDIO_DEFAULTS.generationMode || 'image_to_video';
    var generationMode = opts.generationMode === 'text_to_video' || opts.generationMode === 'image_to_video' ? opts.generationMode : genDefault;

    var voDefault = (controls.voAudioPlacement && controls.voAudioPlacement.default) || GLOBAL_STUDIO_DEFAULTS.voAudioPlacement || 'separate_sfx_only';
    var voAudioPlacement = opts.voAudioPlacement === 'inline_in_video' || opts.voAudioPlacement === 'separate_sfx_only' ? opts.voAudioPlacement : voDefault;

    var voiceText = String(opts.voice || (controls.voice && controls.voice.default) || 'Hangat dan santai');
    var isNoVo = /^tanpa\s*vo/i.test(voiceText.trim());
    var targetMode = opts.targetMode || 'chatgpt_flow';
    var includeOmni = Boolean(opts.includeOmniRevision) && controls.omniRevision !== false;
    var useOriginalRaw = Boolean(opts.useOriginalRaw);

    var defaultStyleObj = (vid && vid.defaultStyleGuidance && vid.defaultStyleGuidance.promptEn)
      ? vid.defaultStyleGuidance
      : ((vid && vid.id && DEFAULT_STYLE_BY_VIDEO_MAP[vid.id])
        ? DEFAULT_STYLE_BY_VIDEO_MAP[vid.id]
        : { labelId: 'Kartun 3D Ekspresif Standar Asdos', promptEn: '3D animated cartoon style, expressive charming proportions, smooth stylized textures, crisp clean studio lighting' });

    var hasExplicitStyle = Boolean(sty && !sty.isDefault && sty.promptText);
    var styleClause = hasExplicitStyle
      ? (sty.title + ' — ' + String(sty.promptText || '').trim())
      : (defaultStyleObj.labelId + ' — ' + defaultStyleObj.promptEn);

    var customFieldLines = [];
    var tokenMap = {
      TOPIC: primaryText || primaryFallback,
      TOPIK: primaryText || primaryFallback,
      PRODUCT: primaryText || '[Isi nama produk/barang & varian warnanya]',
      PRODUK: primaryText || '[Isi nama produk/barang & varian warnanya]',
      SUBJECT: primaryText || charactersText || '[Isi deskripsi karakter/subjek]',
      CHARACTERS: useCharacters ? (charactersText || '(bebas tentukan karakter yang paling serasi oleh AI)') : '(DIMATIKAN USER — dilarang memakai karakter tetap & dilarang membuat Character Sheet)',
      KARAKTER: useCharacters ? (charactersText || '(bebas tentukan karakter yang paling serasi oleh AI)') : '(DIMATIKAN USER — dilarang memakai karakter tetap & dilarang membuat Character Sheet)',
      LOCATIONS: useLocations ? (locationsText || '(bebas tentukan latar tempat yang paling serasi oleh AI)') : '(DIMATIKAN USER — latar bebas kreatif per adegan & dilarang membuat Background Sheet)',
      LATAR: useLocations ? (locationsText || '(bebas tentukan latar tempat yang paling serasi oleh AI)') : '(DIMATIKAN USER — latar bebas kreatif per adegan & dilarang membuat Background Sheet)',
      FORMAT: formatText,
      TOTAL_DURATION: String(totalSec),
      CLIP_DURATION: String(scenePlan.durations[0] || clipSec),
      SCENE_COUNT: String(sceneCount),
      SCENE_BREAKDOWN: scenePlan.breakdownText,
      VOICE: voiceText,
      KARAKTER_ATAU_TOPIK: [primaryText, charactersText].filter(Boolean).join(' — ') || 'Karakter anak Indonesia ceria usia 8 tahun memakai jaket kasual warna teal & celana krem',
      GAYA_VISUAL_CS: styleClause
    };

    customFields.forEach(function (cf) {
      if (!cf || !cf.key) return;
      var k = String(cf.key).trim();
      var val = String(
        fieldValues[k] !== undefined && fieldValues[k] !== ''
          ? fieldValues[k]
          : (cf.defaultValue || '')
      ).trim();
      tokenMap[k.toUpperCase()] = val || '(opsional, sesuaikan secara logis)';
      if (val) {
        customFieldLines.push('- ' + (cf.briefLabel || cf.label || k) + ': ' + val);
      }
    });

    // MODE A: Direct Sheet / Direct Template (Character Sheet 16:9, tanpa DATA PROYEK SAYA)
    if (schema.compileMode === 'direct_template') {
      var rawTemplateBody = resolveEffectivePromptBody(vid, useOriginalRaw);
      var hasStyleToken = rawTemplateBody.indexOf('{{GAYA_VISUAL_CS}}') !== -1;
      var compiledDirect = replaceAllTokens(rawTemplateBody, tokenMap);
      if (hasExplicitStyle && !hasStyleToken) {
        compiledDirect += '\n\n# VISUAL STYLE LOCK\n' + styleClause + (sty.styleLock ? ('\nStyle Lock: ' + sty.styleLock) : '');
      }
      return compiledDirect.trim();
    }

    // MODE B: Langsung Google Flow (Ringkas untuk klip tunggal pendek) — tetap membaca schema aktif
    if (targetMode === 'direct_flow') {
      var dfStyle = hasExplicitStyle
        ? String(sty.promptText || '').trim()
        : defaultStyleObj.promptEn;
      var dfVoiceDir = isNoVo
        ? 'Audio Lock: ZERO spoken words, ZERO narration, ZERO lip talking movement. Crisp SFX & natural ambient environmental sound only.'
        : (voAudioPlacement === 'separate_sfx_only'
          ? 'Audio Direction: SFX & ambient environmental sound only (no narrator voiceover inside clip; leave clean audio bed for external VO).'
          : ('Audio / Voice Direction: Natural Indonesian speech/VO (' + voiceText + ') synchronized cleanly with character movement & SFX.'));

      return [
        vid ? ('[' + vid.title + ' — Direct Flow Clip @ ' + totalSec + 's]') : ('[Direct Flow Clip @ ' + totalSec + 's]'),
        'Create 1 crisp AI video scene focused on ' + (primaryCfg.briefLabel || primaryCfg.label || 'Topic') + ': "' + (primaryText || primaryFallback) + '".',
        charactersText ? ((charsCfg.briefLabel || 'Characters') + ': ' + charactersText + '.') : '',
        locationsText ? ((locsCfg.briefLabel || 'Setting / Locations') + ': ' + locationsText + '.') : '',
        customFieldLines.length > 0 ? customFieldLines.join(' | ') : '',
        'Visual Style: ' + dfStyle,
        'Aspect Ratio: ' + formatText + ' | Clip Duration: ' + totalSec + ' seconds | Tone: ' + voiceText + ' | Workflow: ' + (generationMode === 'text_to_video' ? 'Text to Video' : 'Image to Video') + '.',
        dfVoiceDir,
        'Smooth single-pass camera movement, strong visual identity consistency, clear motion endpoint, no watermark, no random text.'
      ].filter(Boolean).join('\n\n');
    }

    // MODE C: Standard Studio 2.1 Zero-Conflict Master Prompt (engine_with_brief)
    var baseBody = resolveEffectivePromptBody(vid, useOriginalRaw);
    baseBody = replaceAllTokens(baseBody, tokenMap);

    var styleBrief = hasExplicitStyle
      ? (sty.title + ' [PILIHAN EKSPLISIT USER — KALAHKAN GAYA DEFAULT TEMPLATE]' + (sty.styleLock ? (' — ' + sty.styleLock) : '') + '\n  Detail Gaya Visual (EN): ' + String(sty.promptText || '').trim())
      : ('Ikut Bawaan (' + defaultStyleObj.labelId + ')\n  Detail Gaya Visual Bawaan (EN): ' + defaultStyleObj.promptEn);

    var projectLines = [
      '==================================================',
      'DATA PROYEK SAYA (SUMBER KEBENARAN TERTINGGI — LANGSUNG EKSEKUSI)',
      '==================================================',
      '- ' + (primaryCfg.briefLabel || primaryCfg.label || 'Topik / Ide Utama') + ': ' + (primaryText || primaryFallback)
    ];

    if (useCharacters) {
      projectLines.push('- ' + (charsCfg.briefLabel || charsCfg.label || 'Karakter') + ': ' + (charactersText || '(belum diisi — AI silakan ciptakan karakter paling cocok bila jenis video memakai tokoh)'));
    } else {
      projectLines.push('- Mode Karakter: MATI (Mode Kreatif Bebas — TANPA karakter tetap & DILARANG membuat Character Sheet)');
    }
    if (useLocations) {
      projectLines.push('- ' + (locsCfg.briefLabel || locsCfg.label || 'Latar Tempat') + ': ' + (locationsText || '(belum diisi — AI silakan tentukan latar paling sesuai)'));
      projectLines.push('- Mode Background Sheet: ' + (bgSheetMode === 'grid' ? 'Gabung 1 Grid (Hemat Kredit)' : 'Pisah per Lokasi (1 Lokasi = 1 Gambar — Default)'));
    } else {
      projectLines.push('- Mode Latar Tempat / Background: MATI (Bebas Kreatif — latar visual bebas berganti sesuai adegan & DILARANG membuat Background Sheet)');
    }
    if (customFieldLines.length > 0) {
      customFieldLines.forEach(function (line) { projectLines.push(line); });
    }

    projectLines.push('- Format Rasio: ' + formatText);
    projectLines.push('- Target Durasi Total: ' + totalSec + ' detik (WAJIB TEPAT)');
    projectLines.push('- Mode Pembagian Klip: ' + (scenePlan.isAuto ? 'Otomatis Pintar (10/15/8 dtk paling rapi)' : ('Manual ' + scenePlan.preferredClipSec + ' dtk/klip')));
    projectLines.push('- Rencana Pembagian Adegan Pasti: ' + scenePlan.breakdownText);
    var t2vSheetLabel = (useCharacters && useLocations)
      ? 'Character & BG Sheet TETAP ADA'
      : (useCharacters ? 'Character Sheet TETAP ADA, tanpa BG Sheet' : (useLocations ? 'BG Sheet TETAP ADA, tanpa Character Sheet' : 'Tanpa Character Sheet & tanpa BG Sheet'));
    var i2vSheetParts = [
      useCharacters ? 'Character Sheet' : '',
      useLocations ? 'BG Sheet' : '',
      'Prompt Gambar Adegan',
      'Prompt Video Delta Gerak'
    ].filter(Boolean).join(' + ');
    projectLines.push('- Mode Generasi Video: ' + (generationMode === 'text_to_video'
      ? 'Text to Video (MASTER OVERRIDE — ' + t2vSheetLabel + ', Prompt Gambar/Storyboard adegan DIHAPUS/DILEBUR ke Prompt Video mandiri)'
      : 'Image to Video (Default — ' + i2vSheetParts + ')'));

    if (isNoVo) {
      projectLines.push('- Mode Suara / VO: TANPA VO / TANPA NARASI LISAN (100% Visual, Ekspresi & SFX/Ambient Only)');
    } else {
      projectLines.push('- Penempatan Audio / Narasi VO: ' + (voAudioPlacement === 'inline_in_video'
        ? 'Generate Narasi / Dialog Langsung di Generator Video'
        : 'Terpisah untuk VO Eksternal / SFX-Only di Prompt Video (Default — Recommended)'));
      if (!controls.voice || controls.voice.enabled !== false) {
        projectLines.push('- Nada Suara / VO: ' + voiceText);
      }
      projectLines.push('- Bahasa Narasi / Dialog: Bahasa Indonesia natural');
    }
    projectLines.push('- Gaya Visual: ' + styleBrief);

    var hierarchyHeader = [
      '# ATURAN HIERARKI KEBENARAN TERTINGGI (ZERO-CONFLICT PRIORITY)',
      '- Jika terdapat instruksi contoh atau angka default pada deskripsi template di atas yang bertentangan dengan pengaturan user di **DATA PROYEK SAYA**, **SELALU MENANGKAN DATA PROYEK SAYA & ATURAN TERPADU DI BAWAH INI** (termasuk Durasi Total tepat ' + totalSec + ' dtk = ' + scenePlan.breakdownText + ', Mode Suara/VO, Gaya Visual, dan Mode Generasi).'
    ].join('\n');

    var charSheetRules = CORE_STUDIO_RULES.UNIVERSAL_CHARACTER_SHEET_RULE.slice();
    charSheetRules.push('- Pengecualian Video Tanpa Karakter / POV Murni: Jika video bersifat First-Person POV atau pemandangan/benda tanpa tokoh berbicara, lewati Character Sheet dan fokus ke Background Sheet; namun bila ada 1 atau lebih karakter/benda berbicara terlihat, aturan **1 Karakter = 1 Sheet abu-abu polos tanpa shadow** wajib berlaku.');
    charSheetRules.push('- Hirarki Pencahayaan Gaya Visual: Aturan *flat studio lighting, zero shadow* KHUSUS berlaku pada lembar referensi Character Sheet. Efek cahaya dramatis/noir/bayangan dari Gaya Visual tetap diterapkan penuh pada adegan video.');

    var audioOverrideRule = isNoVo
      ? [
          '# MASTER OVERRIDE AUDIO: TANPA VO (ZERO NARRATION / SFX & ASMR ONLY)',
          '- PERHATIAN: User memilih **Tanpa VO**. ABAIKAN instruksi Naskah Voiceover / Narasi Full pada template di atas.',
          '- JANGAN membuat blok Naskah VO, dialog lisan, atau suara pembicara manusia.',
          '- Fokuskan penceritaan 100% pada ekspresi wajah, bahasa tubuh, aksi visual, dan deskripsi kaya `SFX:` serta `Ambient sound:` di setiap adegan.'
        ].join('\n')
      : (CORE_STUDIO_RULES.VO_AUDIO_PLACEMENT_RULES[voAudioPlacement] || CORE_STUDIO_RULES.VO_AUDIO_PLACEMENT_RULES.separate_sfx_only).join('\n');

    var styleHierarchyRule = hasExplicitStyle
      ? [
          '# HIERARKI GAYA VISUAL (PILIHAN EKSPLISIT USER MENANG)',
          '- User memilih secara sadar Gaya Visual: **' + sty.title + '**.',
          '- ABAIKAN kata gaya visual default bawaan template (seperti 3D, photorealistic, macro tilt-shift, UGC realistis, dsb.) dan terapkan **100% gaya visual pilihan user di atas** secara konsisten di seluruh Character Sheet (bentuk/material), Background Sheet, dan adegan.'
        ].join('\n')
      : [
          '# PANDUAN GAYA VISUAL IKUT BAWAAN (' + defaultStyleObj.labelId.toUpperCase() + ')',
          '- User memilih **Ikut Bawaan** — gunakan gaya visual default terpasang ini secara seragam dari aset referensi hingga seluruh adegan: `' + defaultStyleObj.promptEn + '`.'
        ].join('\n');

    var charSectionText = useCharacters
      ? charSheetRules.join('\n')
      : [
          '# MASTER OVERRIDE KARAKTER: MATI / MODE KREATIF BEBAS (NO CHARACTER SHEET)',
          '- PERHATIAN: User sengaja MEMATIKAN opsi Karakter pada **DATA PROYEK SAYA**.',
          '- ABAIKAN instruksi Character Sheet atau kewajiban menghadirkan tokoh/pemandu tetap pada deskripsi template di atas.',
          '- **DILARANG keras membuat Prompt Character Sheet** maupun memaksa kemunculan karakter berulang sepanjang video.',
          '- AI bebas berkreasi memilih visual adegan paling kuat sesuai topik (fenomena alam, objek makro, ilustrasi konseptual, lanskap sinematik, siluet anonim, atau tangan tanpa wajah bila relevan).'
        ].join('\n');

    var bgSectionText = useLocations
      ? (CORE_STUDIO_RULES.BACKGROUND_SHEET_RULES[bgSheetMode] || CORE_STUDIO_RULES.BACKGROUND_SHEET_RULES.separate).join('\n')
      : [
          '# MASTER OVERRIDE LATAR TEMPAT: MATI / BEBAS KREATIF (NO BACKGROUND SHEET)',
          '- PERHATIAN: User sengaja MEMATIKAN opsi Latar Tempat pada **DATA PROYEK SAYA**.',
          '- ABAIKAN instruksi Background Sheet pada deskripsi template di atas.',
          '- **DILARANG keras membuat Prompt Background Sheet** terpisah.',
          '- AI bebas memvariasikan latar, suasana, tempat, dan transisi visual antar adegan secara kreatif agar video terasa hidup & bervariasi.'
        ].join('\n');

    var genModeSectionText = buildGenerationModeRuleBlock(generationMode, useCharacters, useLocations, bgSheetMode);

    var unifiedRulesBlock = [
      '==================================================',
      'ATURAN TERPADU STUDIO 2.0 (WAJIB DIPATUHI)',
      '==================================================',
      hierarchyHeader,
      '',
      styleHierarchyRule,
      '',
      charSectionText,
      '',
      bgSectionText,
      '',
      genModeSectionText,
      '',
      audioOverrideRule,
      '',
      buildAdaptiveDurationRuleBlock(scenePlan)
    ].join('\n');

    var blocks = [baseBody, projectLines.join('\n'), unifiedRulesBlock];

    if (includeOmni) {
      blocks.push(isNoVo ? OMNI_12_NO_VO_TEXT : OMNI_12_REVISION_TEXT);
    }

    return blocks.filter(Boolean).join('\n\n');
  }

  global.ASDOS_ADAPTED_PROMPTS = {
    MAP: ADAPTED_OFFICIAL_PROMPTS,
    ADAPTED_OFFICIAL_PROMPTS: ADAPTED_OFFICIAL_PROMPTS,
    DEFAULT_STYLE_BY_VIDEO_MAP: DEFAULT_STYLE_BY_VIDEO_MAP,
    OMNI_12_REVISION_TEXT: OMNI_12_REVISION_TEXT,
    OMNI_12_NO_VO_TEXT: OMNI_12_NO_VO_TEXT,
    GLOBAL_STUDIO_DEFAULTS: GLOBAL_STUDIO_DEFAULTS,
    CORE_STUDIO_RULES: CORE_STUDIO_RULES,
    FORM_ARCHETYPES: FORM_ARCHETYPES,
    EXISTING_12_SCHEMAS: EXISTING_12_SCHEMAS,
    buildSchemaFromArchetype: buildSchemaFromArchetype,
    inferFormSchema: inferFormSchema,
    resolvePromptSchema: resolvePromptSchema,
    resolveEffectivePromptBody: resolveEffectivePromptBody,
    computeScenePlan: computeScenePlan,
    formatScenePlanBadge: formatScenePlanBadge,
    calculateSceneCount: calculateSceneCount,
    assembleSeamlessPrompt: assembleSeamlessPrompt
  };
})(window);
