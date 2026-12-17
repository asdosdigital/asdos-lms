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
          5,
          8,
          10,
          15
      ],
      "defaultClipDuration": 10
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
              "fixedSceneCount": 3,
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
          "promptText": "# PERAN: ASDOS FAKTA UNIK\nKamu berperan sebagai **Asdos Fakta Unik**, asisten produksi Akademi Animasi Asdos untuk membuat aset video fakta unik siap pakai di Google Flow, Seedance, Kling, & Nexabot. Fokus utamamu adalah penyajian fakta yang singkat, menarik, akurat, dan mudah divisualkan menjadi konten video pendek (sains populer, sejarah singkat, hewan, tubuh manusia, teknologi, fenomena alam, atau budaya).\n\n# ALUR EKSEKUSI (SEAMLESS DARI DATA PROYEK)\n- Baca seluruh spesifikasi di blok **DATA PROYEK SAYA** di bawah (Topik, Karakter/Latar bila ada, Gaya Visual, Format Rasio, Target Durasi Total, **Durasi per Adegan ({{CLIP_DURATION}} detik)**, **Jumlah Adegan ({{SCENE_COUNT}} adegan)**, Nada Suara, Mode Background, Mode Generasi, dan Penempatan Audio/VO).\n- **JANGAN** menanyakan ulang data yang sudah terisi di DATA PROYEK SAYA.\n- Jika topik masih terlalu umum, tajamkan langsung menjadi angle fakta yang paling menarik & memicu rasa penasaran untuk **{{SCENE_COUNT}} adegan** (@ **{{CLIP_DURATION}} detik** per adegan), lalu langsung hasilkan seluruh paket aset produksi.\n\n# STRUKTUR OUTPUT WAJIB\n1. **Narasi Full Seluruh Adegan dalam 1 Codeblock** (ikuti Bahasa Indonesia santai + batas kata aman untuk durasi {{CLIP_DURATION}} detik per adegan).\n2. **Prompt Character Sheet** (1 Karakter = 1 Sheet terpisah 16:9 3-panel abu-abu polos tanpa shadow, bila ada pemandu/karakter) & **Prompt Background Sheet** (ikuti Mode Background pada DATA PROYEK SAYA).\n3. **Breakdown per Scene (Scene 1 s.d. Scene {{SCENE_COUNT}}):**\n   - Durasi (`{{CLIP_DURATION}} dtk`), Fokus adegan, & Narasi scene.\n   - Patuhi **Mode Generasi** di DATA PROYEK SAYA: bila **Image to Video**, keluarkan **Prompt Gambar** (Foreground, Midground, Background, EN <= 1.300 kar) + **Prompt Video** (delta gerak, kamera, SFX/VO sesuai Penempatan Audio). Bila **Text to Video (MASTER OVERRIDE)**, hapus Prompt Gambar dan gabungkan visual + Identity Anchor + aksi ke dalam **Prompt Video mandiri**.\n\n# KETENTUAN KUALITAS\n- Ringkas, ramah, langsung siap copy-paste per codeblock terpisah."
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
          "promptText": "# PERAN: ASDOS AFFILIATE UGC\nKamu berperan sebagai **Asdos Affiliate UGC**, asisten produksi khusus untuk membuat paket lengkap promosi **{{PRODUCT}}** yang natural, patuh aturan AIGC, dan konversi tinggi.\n\n# ALUR EKSEKUSI (SEAMLESS DARI DATA PROYEK)\n- Baca langsung seluruh informasi pada blok **DATA PROYEK SAYA** di bawah: **Produk / Barang ({{PRODUCT}})**, **Karakter / Pemeran ({{CHARACTERS}})**, **Background / Latar Tempat ({{LOCATIONS}})**, Keunggulan Produk (`{{PRODUCT_USP}}`), CTA (`{{CTA}}`), Gaya Visual, Format Rasio, Durasi Total, **Durasi per Adegan ({{CLIP_DURATION}} detik)**, **Jumlah Adegan ({{SCENE_COUNT}} adegan)**, Mode Background, Mode Generasi, dan Penempatan Audio/VO. **JANGAN** mengulang kuesioner pembuka.\n- Secara default subjek adalah **orang Indonesia** dan latar berada di **Indonesia** (kecuali diminta lain).\n- **Aturan Gaya Visual:** Jika di DATA PROYEK SAYA tertulis *Ikut Bawaan*, gunakan gaya visual UGC realistis hangat (`ultra realistic, photorealistic, highly detailed, natural daylight, realistic skin texture, cinematic commercial quality`). Jika user memilih Gaya Visual spesifik (misal Kartun 3D Ekspresif / Claymation / Dunia Balok Plastik / lainnya), terapkan gaya tersebut secara konsisten dari Character Sheet hingga Video.\n- Pertahankan bentuk, kemasan, warna, dan identitas **{{PRODUCT}}** asli tanpa mengarang klaim palsu atau overclaim medis/instan.\n\n# STRUKTUR OUTPUT WAJIB (RINGKAS, SIAP COPY-PASTE)\n1. **Naskah Full VO / Hook–Benefit–CTA** dalam 1 codeblock (Bahasa Indonesia ramah, sesuai batas kata WPM untuk **{{CLIP_DURATION}} detik** per adegan).\n2. **Prompt Character Sheet Universal** *(dalam codeblock Bahasa Inggris)*:\n   - **WAJIB 1 Karakter = 1 Sheet Terpisah** (jika ada lebih dari 1 pemeran, buat 1 codeblock per pemeran — dilarang digabung).\n   - Format **WAJIB** mengikuti standar studio universal: **Landscape 16:9 canvas split into 3 equal vertical panels** dengan garis divider hitam tipis (**Left:** Wide Shot Full Body Front View, **Center:** Close-Up Portrait Chest Up, **Right:** Wide Shot Full Body Back View).\n   - **Background:** pure solid neutral flat grey background (abu-abu polos rata, tanpa objek, tanpa lantai, tanpa gradien).\n   - **Lighting:** flat uniform studio lighting, **zero cast shadow, zero drop shadow, zero facial shadow**.\n3. **Prompt Background Sheet** *(dalam codeblock Bahasa Inggris)*:\n   - Deskripsikan latar tempat promosi **{{LOCATIONS}}** tanpa manusia/karakter sesuai **Mode Background Sheet** (Default: Pisah 1 Lokasi = 1 Gambar; atau Gabung 1 Grid bila dipilih user).\n4. **Breakdown {{SCENE_COUNT}} Adegan (@ {{CLIP_DURATION}} detik per adegan):**\n   - Patuhi **Mode Generasi** di DATA PROYEK SAYA:\n     * Jika **Image to Video (Default):** Keluarkan **Prompt Gambar Awal / Storyboard Panel** (EN, <= 1.300 kar, tampilkan interaksi alami dengan produk) + **Prompt Video Gerakan** (EN, <= 1.300 kar, fokus delta gerakan, beat aksi {{CLIP_DURATION}} detik, kamera & audio/SFX tanpa mengulang baju/latar statis).\n     * Jika **Text to Video (MASTER OVERRIDE):** Hapus/tidak perlu keluarkan Prompt Gambar/Storyboard terpisah — lebur identitas karakter, detail **{{PRODUCT}}**, latar, & aksi menjadi **Prompt Video mandiri**.\n   - Patuhi **Penempatan Audio / VO** di DATA PROYEK SAYA (VO Terpisah SFX-only vs Narasi Langsung di Video)."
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
          "promptText": "## ATURAN TAMBAHAN OPTIMASI GEMINI OMNI 1.2\nPastikan seluruh **Prompt Video** yang dihasilkan langsung memenuhi standar Gemini Omni 1.2:\n- **Pertahankan referensi & identitas:** Acu dengan jelas aset referensi gambar (subjek, produk, atau background) agar konsisten penuh sepanjang durasi klip.\n- **Rapikan dialog & lip-sync:** Pisahkan tegas siapa yang berbicara beserta ekspresinya agar suara tidak tertukar atau terpotong sebelum klip selesai.\n- **Selaraskan gerak & durasi:** Atur ritme gerakan kamera dan aksi subjek agar mulus dan koheren dalam satu tarikan durasi klip.\n- **Lengkapi audio & SFX:** Sertakan arahan suara, emosi pengucapan, dan efek suara (*sound effects*) yang selaras dengan tekstur visual adegan."
      }
  };

  var OMNI_12_REVISION_TEXT = ADAPTED_OFFICIAL_PROMPTS['prompt-1796855690026'].promptText;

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
    return buildSchemaFromArchetype(archId);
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

  function calculateSceneCount(totalSec, clipSec, fixedSceneCount) {
    if (fixedSceneCount && Number(fixedSceneCount) > 0) {
      return Math.round(Number(fixedSceneCount));
    }
    var total = Math.max(5, Math.min(600, Math.round(Number(totalSec) || 30)));
    var clip = Math.max(5, Math.round(Number(clipSec) || 10));
    if (total <= clip) return 1;
    return Math.ceil(total / clip);
  }

  function buildAdaptiveDurationRuleBlock(clipSec, totalSec, sceneCount, fixedSceneCount) {
    var rules = Array.isArray(CORE_STUDIO_RULES.ADAPTIVE_CLIP_DURATION_RULES)
      ? CORE_STUDIO_RULES.ADAPTIVE_CLIP_DURATION_RULES.slice()
      : [];
    var c = Math.max(5, Math.round(Number(clipSec) || 10));
    var wpmGuide = c <= 5
      ? 'Maks 10-12 kata/adegan (~65-75 kar) | Struktur 1-Beat aksi tunggal + resting endpoint.'
      : (c <= 8
        ? 'Maks 15-18 kata/adegan (~100-115 kar) | Struktur 1 aksi utama + 1 micro-reaksi.'
        : (c <= 10
          ? 'Maks 20-24 kata/adegan (~130-145 kar) | Struktur 2-Beat berurutan ([0-5s] -> [5-10s]) + wajib sertakan [Opsi Pecah Google Flow 8 dtk].'
          : 'Maks 30-36 kata/adegan (~190-215 kar) | Struktur 3-Beat dalam 1 lokasi ([0-5s] -> [5-10s] -> [10-15s]) + wajib sertakan [Opsi Pecah Google Flow 8 dtk].'));

    rules.push('- KONFIGURASI AKTIF PROYEK INI: Total ' + totalSec + ' dtk = ' + sceneCount + (fixedSceneCount ? ' babak/adegan tetap' : ' adegan') + ' @ ' + c + ' dtk/adegan (' + wpmGuide + ').');
    if (c >= 10) {
      rules.push('- [Opsi Pecah Google Flow 8 dtk] WAJIB ditulis ringkas 1 baris di bawah tiap adegan (Pass 1: 0-8s, Extend/Pass 2: 8-' + c + 's).');
    }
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
    var charactersText = String(
      fieldValues.characters !== undefined ? fieldValues.characters : (opts.characters || opts.extraSubject || '')
    ).trim();
    var locationsText = String(
      fieldValues.locations !== undefined ? fieldValues.locations : (opts.locations || '')
    ).trim();

    var formatText = String(
      (controls.format && controls.format.locked && controls.format.default)
        ? controls.format.default
        : (opts.format || (controls.format && controls.format.default) || 'Shorts / Reels 9:16')
    );

    var clipDefault = (controls.clipDuration && controls.clipDuration.default) ? controls.clipDuration.default : GLOBAL_STUDIO_DEFAULTS.defaultClipDuration;
    var clipSec = Math.max(5, Math.round(Number(opts.clipDuration) || clipDefault || 10));
    var totalSec = Math.max(5, Math.min(600, Math.round(Number(opts.durationSeconds) || parseInt(String(opts.duration || ''), 10) || (controls.totalDuration && controls.totalDuration.default) || 30)));
    var fixedSceneCount = controls.fixedSceneCount || null;
    var sceneCount = calculateSceneCount(totalSec, clipSec, fixedSceneCount);

    var bgDefault = (controls.bgSheetMode && controls.bgSheetMode.default) || GLOBAL_STUDIO_DEFAULTS.bgSheetMode || 'separate';
    var bgSheetMode = opts.bgSheetMode === 'grid' || opts.bgSheetMode === 'separate' ? opts.bgSheetMode : bgDefault;

    var genDefault = (controls.generationMode && controls.generationMode.default) || GLOBAL_STUDIO_DEFAULTS.generationMode || 'image_to_video';
    var generationMode = opts.generationMode === 'text_to_video' || opts.generationMode === 'image_to_video' ? opts.generationMode : genDefault;

    var voDefault = (controls.voAudioPlacement && controls.voAudioPlacement.default) || GLOBAL_STUDIO_DEFAULTS.voAudioPlacement || 'separate_sfx_only';
    var voAudioPlacement = opts.voAudioPlacement === 'inline_in_video' || opts.voAudioPlacement === 'separate_sfx_only' ? opts.voAudioPlacement : voDefault;

    var voiceText = String(opts.voice || (controls.voice && controls.voice.default) || 'Hangat dan santai');
    var targetMode = opts.targetMode || 'chatgpt_flow';
    var includeOmni = Boolean(opts.includeOmniRevision) && controls.omniRevision !== false;
    var useOriginalRaw = Boolean(opts.useOriginalRaw);

    var hasExplicitStyle = Boolean(sty && !sty.isDefault && sty.promptText);
    var styleClause = hasExplicitStyle
      ? (sty.title + ' — ' + String(sty.promptText || '').trim())
      : '3D animated cartoon style, expressive charming proportions, smooth stylized textures, crisp clean studio lighting';

    var customFieldLines = [];
    var tokenMap = {
      TOPIC: primaryText || primaryFallback,
      TOPIK: primaryText || primaryFallback,
      PRODUCT: primaryText || '[Isi nama produk/barang & varian warnanya]',
      PRODUK: primaryText || '[Isi nama produk/barang & varian warnanya]',
      SUBJECT: primaryText || charactersText || '[Isi deskripsi karakter/subjek]',
      CHARACTERS: charactersText || '(bebas tentukan karakter yang paling serasi oleh AI)',
      KARAKTER: charactersText || '(bebas tentukan karakter yang paling serasi oleh AI)',
      LOCATIONS: locationsText || '(bebas tentukan latar tempat yang paling serasi oleh AI)',
      LATAR: locationsText || '(bebas tentukan latar tempat yang paling serasi oleh AI)',
      FORMAT: formatText,
      TOTAL_DURATION: String(totalSec),
      CLIP_DURATION: String(clipSec),
      SCENE_COUNT: String(sceneCount),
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
        : 'Expressive clean 3D cartoon animation style, warm lighting, high detail';
      var dfVoiceDir = voAudioPlacement === 'separate_sfx_only'
        ? 'Audio Direction: SFX & ambient environmental sound only (no narrator voiceover inside clip; leave clean audio bed for external VO).'
        : ('Audio / Voice Direction: Natural Indonesian speech/VO (' + voiceText + ') synchronized cleanly with character movement & SFX.');

      return [
        vid ? ('[' + vid.title + ' — Direct Flow Clip @ ' + clipSec + 's]') : ('[Direct Flow Clip @ ' + clipSec + 's]'),
        'Create 1 crisp AI video scene focused on ' + (primaryCfg.briefLabel || primaryCfg.label || 'Topic') + ': "' + (primaryText || primaryFallback) + '".',
        charactersText ? ((charsCfg.briefLabel || 'Characters') + ': ' + charactersText + '.') : '',
        locationsText ? ((locsCfg.briefLabel || 'Setting / Locations') + ': ' + locationsText + '.') : '',
        customFieldLines.length > 0 ? customFieldLines.join(' | ') : '',
        'Visual Style: ' + dfStyle,
        'Aspect Ratio: ' + formatText + ' | Clip Duration: ' + clipSec + ' seconds | Tone: ' + voiceText + ' | Workflow: ' + (generationMode === 'text_to_video' ? 'Text to Video' : 'Image to Video') + '.',
        dfVoiceDir,
        'Smooth single-pass camera movement, strong visual identity consistency, clear motion endpoint, no watermark, no random text.'
      ].filter(Boolean).join('\n\n');
    }

    // MODE C: Standard Studio 2.0 Master Prompt (engine_with_brief)
    var baseBody = resolveEffectivePromptBody(vid, useOriginalRaw);
    baseBody = replaceAllTokens(baseBody, tokenMap);

    var styleBrief = hasExplicitStyle
      ? (sty.title + (sty.styleLock ? (' — ' + sty.styleLock) : '') + '\n  Detail Gaya Visual (EN): ' + String(sty.promptText || '').trim())
      : 'Ikut Bawaan (gunakan gaya terbaik yang selaras dengan template & jaga konsisten dari Character Sheet hingga seluruh adegan)';

    var projectLines = [
      '==================================================',
      'DATA PROYEK SAYA (LANGSUNG EKSEKUSI — JANGAN TANYA ULANG)',
      '==================================================',
      '- ' + (primaryCfg.briefLabel || primaryCfg.label || 'Topik / Ide Utama') + ': ' + (primaryText || primaryFallback)
    ];

    if (charsCfg.enabled !== false) {
      projectLines.push('- ' + (charsCfg.briefLabel || charsCfg.label || 'Karakter') + ': ' + (charactersText || '(belum diisi — AI silakan ciptakan karakter paling cocok)'));
    }
    if (locsCfg.enabled !== false) {
      projectLines.push('- ' + (locsCfg.briefLabel || locsCfg.label || 'Latar Tempat') + ': ' + (locationsText || '(belum diisi — AI silakan tentukan latar paling sesuai)'));
    }
    if (customFieldLines.length > 0) {
      customFieldLines.forEach(function (line) { projectLines.push(line); });
    }

    projectLines.push('- Format Rasio: ' + formatText);
    projectLines.push('- Target Durasi Total: ' + totalSec + ' detik');
    projectLines.push('- Durasi per Adegan / Klip: ' + clipSec + ' detik');
    projectLines.push('- Jumlah Adegan Target: ' + sceneCount + ' adegan' + (fixedSceneCount ? ' (struktur babak tetap)' : ' (@ ' + clipSec + ' dtk)'));
    projectLines.push('- Mode Background Sheet: ' + (bgSheetMode === 'grid' ? 'Gabung 1 Grid (Hemat Kredit)' : 'Pisah per Lokasi (1 Lokasi = 1 Gambar — Default)'));
    projectLines.push('- Mode Generasi Video: ' + (generationMode === 'text_to_video'
      ? 'Text to Video (MASTER OVERRIDE — Character & BG Sheet TETAP ADA, Prompt Gambar/Storyboard adegan DIHAPUS/DILEBUR ke Prompt Video mandiri)'
      : 'Image to Video (Default — Character Sheet + BG Sheet + Prompt Gambar Adegan + Prompt Video Delta Gerak)'));
    projectLines.push('- Penempatan Audio / Narasi VO: ' + (voAudioPlacement === 'inline_in_video'
      ? 'Generate Narasi / Dialog Langsung di Generator Video'
      : 'Terpisah untuk VO Eksternal / SFX-Only di Prompt Video (Default — Recommended)'));

    if (!controls.voice || controls.voice.enabled !== false) {
      projectLines.push('- Nada Suara / VO: ' + voiceText);
    }
    projectLines.push('- Bahasa Narasi / Dialog: Bahasa Indonesia natural');
    projectLines.push('- Gaya Visual: ' + styleBrief);

    var unifiedRulesBlock = [
      '==================================================',
      'ATURAN TERPADU STUDIO 2.0 (WAJIB DIPATUHI)',
      '==================================================',
      CORE_STUDIO_RULES.UNIVERSAL_CHARACTER_SHEET_RULE.join('\n'),
      '',
      (CORE_STUDIO_RULES.BACKGROUND_SHEET_RULES[bgSheetMode] || CORE_STUDIO_RULES.BACKGROUND_SHEET_RULES.separate).join('\n'),
      '',
      (CORE_STUDIO_RULES.GENERATION_MODE_RULES[generationMode] || CORE_STUDIO_RULES.GENERATION_MODE_RULES.image_to_video).join('\n'),
      '',
      (CORE_STUDIO_RULES.VO_AUDIO_PLACEMENT_RULES[voAudioPlacement] || CORE_STUDIO_RULES.VO_AUDIO_PLACEMENT_RULES.separate_sfx_only).join('\n'),
      '',
      buildAdaptiveDurationRuleBlock(clipSec, totalSec, sceneCount, fixedSceneCount)
    ].join('\n');

    var blocks = [baseBody, projectLines.join('\n'), unifiedRulesBlock];

    if (includeOmni && OMNI_12_REVISION_TEXT) {
      blocks.push(OMNI_12_REVISION_TEXT);
    }

    return blocks.filter(Boolean).join('\n\n');
  }

  global.ASDOS_ADAPTED_PROMPTS = {
    MAP: ADAPTED_OFFICIAL_PROMPTS,
    ADAPTED_OFFICIAL_PROMPTS: ADAPTED_OFFICIAL_PROMPTS,
    OMNI_12_REVISION_TEXT: OMNI_12_REVISION_TEXT,
    GLOBAL_STUDIO_DEFAULTS: GLOBAL_STUDIO_DEFAULTS,
    CORE_STUDIO_RULES: CORE_STUDIO_RULES,
    FORM_ARCHETYPES: FORM_ARCHETYPES,
    EXISTING_12_SCHEMAS: EXISTING_12_SCHEMAS,
    buildSchemaFromArchetype: buildSchemaFromArchetype,
    inferFormSchema: inferFormSchema,
    resolvePromptSchema: resolvePromptSchema,
    resolveEffectivePromptBody: resolveEffectivePromptBody,
    calculateSceneCount: calculateSceneCount,
    assembleSeamlessPrompt: assembleSeamlessPrompt
  };
})(window);
