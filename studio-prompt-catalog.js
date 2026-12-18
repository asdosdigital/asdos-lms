/* ==========================================================================
   ASDOS DIGITAL ACADEMY — KATALOG STUDIO 2.0 (29 VIDEO RESMI & 36 GAYA VISUAL)
   Dibangun dari spesifikasi handover Studio 2.0 (Zero-Code Hybrid Form +
   3 Perbaikan Gaya Anti-Copyright + Gaya Realistis Natural + 25 Gaya Baru +
   17 Jenis Video Baru & Inti Asdos + 34 Cover Nano Banana 9:16 + Bank Ide Acak per Video).
   Bagian Komunitas dikelola dinamis di Supabase (tier: 'community').
   ========================================================================== */

(function (global) {
  'use strict';

  var OFFICIAL_916_THUMBS = {
      "prompt-1795917752476": "assets/lms-media/studio/style-2d-indie.jpg",
      "prompt-1795995907709": "assets/lms-media/studio/style-lego.jpg",
      "prompt-1795995953220": "assets/lms-media/studio/style-folk-art.jpg",
      "draft-style-cinematic": "assets/lms-media/studio/style-cinematic.jpg",
      "style-realistic-natural": "assets/lms-media/studio/style-realistic-natural.jpg",
      "prompt-1796441553711": "assets/lms-media/studio/vid-character-sheet.jpg",
      "prompt-1796441706359": "assets/lms-media/studio/vid-komedi-promosi.jpg",
      "prompt-1796647788013": "assets/lms-media/studio/vid-fakta-unik.jpg",
      "prompt-1796648124428": "assets/lms-media/studio/vid-edukasi.jpg",
      "prompt-1796648202588": "assets/lms-media/studio/vid-podcast.jpg",
      "prompt-1796648291020": "assets/lms-media/studio/vid-affiliate.jpg",
      "prompt-1796648429436": "assets/lms-media/studio/vid-object-talk.jpg",
      "prompt-1796648620733": "assets/lms-media/studio/vid-cerita.jpg",
      "draft-vid-explainer-3d": "assets/lms-media/studio/vid-explainer-3d.jpg",
      "draft-vid-micro-drama": "assets/lms-media/studio/vid-micro-drama.jpg",
      "draft-vid-commercial-ad": "assets/lms-media/studio/vid-commercial-ad.jpg",
      "draft-vid-quick-charsheet": "assets/lms-media/studio/vid-quick-charsheet.jpg",
      "draft-vid-hybrid-affiliate-3s": "assets/lms-media/studio/vid-hybrid-affiliate-3s.jpg",
      "draft-vid-pov-immersive": "assets/lms-media/studio/vid-pov-immersive.jpg",
      "draft-vid-asmr-miniature": "assets/lms-media/studio/vid-asmr-miniature.jpg",
      "draft-vid-dongeng-anak": "assets/lms-media/studio/vid-dongeng-anak.jpg",
      "draft-vid-debat-2karakter": "assets/lms-media/studio/vid-debat-2karakter.jpg",
      "draft-vid-compare-ab": "assets/lms-media/studio/vid-compare-ab.jpg",
      "draft-vid-before-after-safe": "assets/lms-media/studio/vid-before-after-safe.jpg",
      "draft-vid-mini-doc-whatif": "assets/lms-media/studio/vid-mini-doc-whatif.jpg",
      "draft-vid-resep-tips": "assets/lms-media/studio/vid-resep-tips.jpg",
      "draft-vid-curhat-storytime": "assets/lms-media/studio/vid-curhat-storytime.jpg",
      "draft-vid-kuis-3detik": "assets/lms-media/studio/vid-kuis-3detik.jpg",
      "draft-vid-maskot-umkm": "assets/lms-media/studio/vid-maskot-umkm.jpg",
      "draft-vid-cerita-komedi": "assets/lms-media/studio/vid-cerita-komedi.jpg",
      "draft-vid-standup-comedy": "assets/lms-media/studio/vid-standup-comedy.jpg",
      "draft-vid-sketsa-parodi": "assets/lms-media/studio/vid-sketsa-parodi.jpg",
      "draft-vid-dakwah-singkat": "assets/lms-media/studio/vid-dakwah-singkat.jpg",
      "draft-vid-renungan-motivasi": "assets/lms-media/studio/vid-renungan-motivasi.jpg"
  };

  var STYLE_GROUPS = [
      {
          "id": "ALL",
          "label": "Semua Gaya (36)"
      },
      {
          "id": "EXISTING",
          "label": "Gaya Klasik Asdos (11)"
      },
      {
          "id": "A",
          "label": "Viral 3D & Tactile (6)"
      },
      {
          "id": "B",
          "label": "Storybook & Craft (5)"
      },
      {
          "id": "C",
          "label": "2D, Komik & Editorial (5)"
      },
      {
          "id": "D",
          "label": "Retro, Game & Sketsa (5)"
      },
      {
          "id": "E",
          "label": "Sinematik Khusus & Nusantara (4)"
      }
  ];

  var VIDEO_CATEGORY_FILTERS = [
      {
          "id": "ALL",
          "label": "Semua"
      },
      {
          "id": "Cerita & Keluarga",
          "label": "Cerita & Keluarga"
      },
      {
          "id": "Komedi & Hiburan",
          "label": "Komedi & Hiburan"
      },
      {
          "id": "Dakwah & Renungan",
          "label": "Dakwah & Renungan"
      },
      {
          "id": "Edukasi & Pengetahuan",
          "label": "Edukasi & Pengetahuan"
      },
      {
          "id": "Affiliate & UMKM",
          "label": "Affiliate & UMKM"
      },
      {
          "id": "Podcast & Interaksi",
          "label": "Podcast & Interaksi"
      },
      {
          "id": "Character Sheet",
          "label": "Character Sheet"
      }
  ];

  var EXISTING_VIDEO_STUDIO_CATEGORY_MAP = {
      "prompt-1796648291020": "Affiliate & UMKM",
      "draft-vid-commercial-ad": "Affiliate & UMKM",
      "prompt-1796441706359": "Affiliate & UMKM",
      "prompt-1796648620733": "Cerita & Keluarga",
      "draft-vid-micro-drama": "Cerita & Keluarga",
      "prompt-1796647788013": "Edukasi & Pengetahuan",
      "prompt-1796648124428": "Edukasi & Pengetahuan",
      "draft-vid-explainer-3d": "Edukasi & Pengetahuan",
      "prompt-1796648429436": "Komedi & Hiburan",
      "draft-vid-pov-immersive": "Komedi & Hiburan",
      "draft-vid-asmr-miniature": "Komedi & Hiburan",
      "draft-vid-cerita-komedi": "Komedi & Hiburan",
      "draft-vid-standup-comedy": "Komedi & Hiburan",
      "draft-vid-sketsa-parodi": "Komedi & Hiburan",
      "draft-vid-dakwah-singkat": "Dakwah & Renungan",
      "draft-vid-renungan-motivasi": "Dakwah & Renungan",
      "prompt-1796648202588": "Podcast & Interaksi",
      "draft-vid-debat-2karakter": "Podcast & Interaksi",
      "draft-vid-kuis-3detik": "Podcast & Interaksi",
      "prompt-1796441553711": "Character Sheet",
      "draft-vid-quick-charsheet": "Character Sheet"
  };

  var MIGRATED_OFFICIAL_VIDEO_PROMPTS = [
      {
          "id": "prompt-1796648620733",
          "title": "Asdos Cerita",
          "category": "Prompt Video",
          "studioCategory": "Cerita & Keluarga",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": false,
          "shortSummary": "Cerita animasi karakter lengkap dengan naskah, Character Sheet, Background Sheet & adegan emosional.",
          "description": "Template utama Asdos untuk membuat cerita animasi berkarakter konsisten yang hangat dan menyentuh.",
          "imageUrl": "assets/lms-media/studio/vid-cerita.jpg",
          "previewBg": "linear-gradient(145deg, #275345 0%, #438A6F 100%)",
          "previewTag": "Cerita & Keluarga",
          "formSchema": {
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
          "promptText": "Asisten produksi Asdos Cerita: susun Naskah Full, Character Sheet terpisah per tokoh (16:9 3-panel abu-abu polos tanpa shadow), Background Sheet, dan breakdown adegan lengkap sesuai DATA PROYEK SAYA.",
          "defaultStyleGuidance": {
              "labelId": "Kartun 3D Ekspresif Hangat",
              "promptEn": "Warm expressive 3D cartoon animation style, charming rounded proportions, lifelike cloth weave, warm cinematic lighting, family-friendly story look"
          }
      },
      {
          "id": "prompt-1796648124428",
          "title": "Asdos Video Edukasi",
          "category": "Prompt Video",
          "studioCategory": "Edukasi & Pengetahuan",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": false,
          "shortSummary": "Video edukasi terstruktur (konsep & langkah praktis) yang mudah dipahami pemula & keluarga.",
          "description": "Template utama Asdos untuk video penjelasan konsep atau langkah praktis dengan visual jelas dan rapi.",
          "imageUrl": "assets/lms-media/studio/vid-edukasi.jpg",
          "previewBg": "linear-gradient(145deg, #1E4E5F 0%, #37889D 100%)",
          "previewTag": "Edukasi",
          "formSchema": {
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
          "promptText": "Asisten produksi Asdos Video Edukasi: ubah topik di DATA PROYEK SAYA menjadi Naskah Edukasi Full, Character Sheet & Background Sheet standar universal, lalu pecah menjadi adegan visual berurutan yang mudah diikuti.",
          "defaultStyleGuidance": {
              "labelId": "Edukasi 3D Bersih & Jelas",
              "promptEn": "Clean stylized 3D educational animation, bright friendly studio daylight, clear readable silhouettes and visual props, smooth shading"
          }
      },
      {
          "id": "prompt-1796647788013",
          "title": "Asdos Fakta Unik",
          "category": "Prompt Video",
          "studioCategory": "Edukasi & Pengetahuan",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": false,
          "shortSummary": "Video fakta unik sains, hewan & fenomena sehari-hari yang memancing rasa penasaran penonton.",
          "description": "Template utama Asdos untuk video pendek fakta menarik dengan hook 2 detik pertama dan narasi santai.",
          "imageUrl": "assets/lms-media/studio/vid-fakta-unik.jpg",
          "previewBg": "linear-gradient(145deg, #1E4E5F 0%, #37889D 100%)",
          "previewTag": "Fakta Unik",
          "formSchema": {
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
          "promptText": "Asisten produksi Asdos Fakta Unik: kemas topik fakta di DATA PROYEK SAYA menjadi Naskah Narasi Full, aset Character & Background Sheet standar universal, serta adegan visual menarik perhatian.",
          "defaultStyleGuidance": {
              "labelId": "Edukasi Pop 3D Visual Cerah",
              "promptEn": "Vibrant clean 3D curiosity illustration style, engaging close-ups, crisp softbox lighting, rich color contrast for mobile viewing"
          }
      },
      {
          "id": "prompt-1796648291020",
          "title": "Asdos Affiliate",
          "category": "Prompt Video",
          "studioCategory": "Affiliate & UMKM",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": false,
          "shortSummary": "Video promosi produk affiliate & UMKM yang natural, meyakinkan, dan patuh aturan platform.",
          "description": "Template utama Asdos untuk racikan video affiliate produk dengan form Produk, Karakter & Background sejajar.",
          "imageUrl": "assets/lms-media/studio/vid-affiliate.jpg",
          "previewBg": "linear-gradient(145deg, #6E3E1E 0%, #C27B3B 100%)",
          "previewTag": "Affiliate & UMKM",
          "formSchema": {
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
          "promptText": "Asisten produksi Asdos Affiliate: hasilkan Naskah Hook-Benefit-CTA untuk {{PRODUCT}}, Character Sheet per karakter, Background Sheet, dan adegan promosi natural yang menjaga bentuk asli produk.",
          "defaultStyleGuidance": {
              "labelId": "Realistis Natural (UGC Komersial Hangat)",
              "promptEn": "Ultra realistic photorealistic natural daylight UGC video aesthetic, true-to-life Indonesian skin texture, authentic indoor lighting, clean commercial color grading"
          }
      },
      {
          "id": "prompt-1796648202588",
          "title": "Asdos Podcast",
          "category": "Prompt Video",
          "studioCategory": "Podcast & Interaksi",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": false,
          "shortSummary": "Klip obrolan podcast karakter AI dengan mikrofon studio, gestur natural & lip-sync dialog rapi.",
          "description": "Template utama Asdos untuk video klip podcast dua pembicara atau solo dengan pembagian sheet pembicara terpisah.",
          "imageUrl": "assets/lms-media/studio/vid-podcast.jpg",
          "previewBg": "linear-gradient(145deg, #7A3248 0%, #C05677 100%)",
          "previewTag": "Podcast",
          "formSchema": {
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
          "promptText": "Asisten produksi Asdos Podcast: buat Naskah Dialog/Kutipan Podcast, 1 Character Sheet terpisah per pembicara, Background Sheet Studio Podcast bermikrofon, dan breakdown adegan dengan arah bicara tegas agar lip-sync tidak tertukar.",
          "defaultStyleGuidance": {
              "labelId": "Kartun 3D Studio Podcast Hangat",
              "promptEn": "Expressive 3D cartoon studio look, cozy warm amber key light, soft rim glow, clean microphone tabletop details, clear facial lip-sync clarity"
          }
      },
      {
          "id": "prompt-1796648429436",
          "title": "Asdos Object Talk",
          "category": "Prompt Video",
          "studioCategory": "Komedi & Hiburan",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": false,
          "shortSummary": "Animasi benda mati punya mata & mulut yang bisa curhat lucu atau memberi edukasi unik.",
          "description": "Template utama Asdos untuk karakter benda sehari-hari berbicara dengan ekspresi kocak dan lip-sync.",
          "imageUrl": "assets/lms-media/studio/vid-object-talk.jpg",
          "previewBg": "linear-gradient(145deg, #52366D 0%, #895EB5 100%)",
          "previewTag": "Object Talk",
          "formSchema": {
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
          "promptText": "Asisten produksi Asdos Object Talk: rancang dialog lucu objek antropomorfik, 1 Character Sheet terpisah per objek berbicara (16:9 3-panel abu-abu polos tanpa shadow), Background Sheet, dan adegan lip-sync ekspresif.",
          "defaultStyleGuidance": {
              "labelId": "Kartun 3D Benda Hidup Lucu",
              "promptEn": "Charming 3D anthropomorphic cartoon object style, glossy tactile materials, big expressive eyes and clean mouth shapes, warm cozy tabletop light"
          }
      },
      {
          "id": "prompt-1796441706359",
          "title": "Asdos Video Cerita Komedi Promosi",
          "category": "Prompt Video",
          "studioCategory": "Affiliate & UMKM",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": false,
          "shortSummary": "Gabungan storytelling komedi yang menghibur dengan selipan solusi produk yang natural.",
          "description": "Template storytelling komedi + promosi produk {{PRODUCT}} agar penonton terhibur sampai akhir sebelum checkout.",
          "imageUrl": "assets/lms-media/studio/vid-komedi-promosi.jpg",
          "previewBg": "linear-gradient(145deg, #6E3E1E 0%, #C27B3B 100%)",
          "previewTag": "Komedi Promosi",
          "formSchema": {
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
          "promptText": "Asisten produksi Asdos Story Ads: ubah premis cerita komedi & {{PRODUCT}} menjadi Naskah Full, Character & Background Sheet standar universal, dan adegan lucu menuju CTA alami.",
          "defaultStyleGuidance": {
              "labelId": "Kartun 3D Komedi Ekspresif",
              "promptEn": "Playful expressive 3D cartoon comedy animation, lively exaggerated facial expressions, warm sunlit home palette, sharp comedic timing"
          }
      },
      {
          "id": "prompt-1796441553711",
          "title": "Prompt Character Sheet",
          "category": "Karakter & Skrip",
          "studioCategory": "Character Sheet",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "Flow / Imagen / ChatGPT Image",
          "isNewDraft": false,
          "upgradeLegacy": false,
          "shortSummary": "Template standar Asdos 16:9 3-panel (Depan, Close-Up Dada, Belakang) latar abu-abu polos tanpa shadow.",
          "description": "Menghasilkan 1 Character Sheet acuan per karakter agar wajah dan kostum konsisten di semua adegan.",
          "imageUrl": "assets/lms-media/studio/vid-character-sheet.jpg",
          "previewBg": "linear-gradient(145deg, #3B4F6B 0%, #5B7FA6 100%)",
          "previewTag": "Character Sheet",
          "formSchema": {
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
          "promptText": "# DESKRIPSI KARAKTER\n{{KARAKTER_ATAU_TOPIK}}\n\n# STYLE / GAYA VISUAL\n{{GAYA_VISUAL_CS}}\n\n---\n\nCreate a professional character reference sheet of the single character described above in the specified visual style.\n## Character Consistency\n- Strictly 1 character per sheet only. Preserve every detail from the character description across all 3 panels.\n- Identical facial features, hairstyle/hijab, body proportions, clothing, colors, and accessories in every view.\n\n## Layout (16:9 Universal 3-Panel Turnaround)\n- Landscape 16:9 canvas split cleanly into 3 equal vertical panels separated by thin black divider lines.\n- Left Panel: Wide Shot — Full Body Front View (head to toe visible).\n- Center Panel: Close-Up Portrait — Chest Up facing directly forward.\n- Right Panel: Wide Shot — Full Body Back View (head to toe visible).\n\n## Background & Lighting\n- Pure solid flat neutral grey background. No gradient, no floor, no props, no environment.\n- Flat uniform studio lighting with zero cast shadows, zero drop shadows, zero facial shadows, and zero ambient occlusion.\n\n## Output\n- Output ONLY 1 clean copy-paste English prompt codeblock ready for image generator (no watermark, no text, no labels).",
          "defaultStyleGuidance": {
              "labelId": "Kartun 3D Bersih Standar Studio",
              "promptEn": "Clean high-detail 3D animated character turnaround style, crisp fabric textures, balanced proportions, flat even neutral-grey studio lighting"
          }
      },
      {
          "id": "draft-vid-explainer-3d",
          "title": "Explainer 3D Penampang (Curiosity)",
          "category": "Prompt Video",
          "studioCategory": "Edukasi & Pengetahuan",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Muse / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Video edukasi 3D rasa penasaran dengan efek penampang/ilustrasi jelas per adegan.",
          "description": "Cocok untuk konten fakta sains, anatomi, dan cara kerja benda dengan visual penampang 3D yang menarik.",
          "imageUrl": "assets/lms-media/studio/vid-explainer-3d.jpg",
          "previewBg": "linear-gradient(135deg, #1E4E5F 0%, #2C7A8C 100%)",
          "previewTag": "3D Explainer",
          "formSchema": {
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
          "promptText": "# PERAN & TUJUAN\nKamu adalah sutradara video edukasi singkat bergaya explainer visual (curiosity loop) lintas generator video AI.\nTugasmu mengubah 1 topik (beserta objek penampang bila diisi: {{CUTAWAY_FOCUS}}) menjadi skrip visual padat yang mudah dipahami pemula dalam total {{TOTAL_DURATION}} detik ({{SCENE_BREAKDOWN}}).\n\n# ALUR OUTPUT WAJIB\n1. **Hook Pembuka:** 1 kalimat pertanyaan atau fakta mengejutkan Bahasa Indonesia santai (patuhi mode audio pada DATA PROYEK SAYA).\n2. **Aset Referensi Universal:** Ikuti aturan Character Sheet (bila ada pemandu/karakter) & Background Sheet sesuai DATA PROYEK SAYA.\n3. **Breakdown {{SCENE_COUNT}} Adegan ({{SCENE_BREAKDOWN}}):**\n   Ikuti Mode Generasi, Gaya Visual, Audio/VO, serta batas kata tiap durasi adegan pada DATA PROYEK SAYA:\n   - Gunakan visual cutaway / cross-section atau zoom makro yang selaras dengan Gaya Visual pilihan user (jika Ikut Bawaan, pakai penampang 3D edukasi bersih).\n4. **Penutup Penasaran:** 1 visual/kalimat penutup singkat yang memancing penonton komentar atau simpan video.\n\n# ATURAN KONSISTENSI\n- Jaga palet warna, pencahayaan, dan gaya visual seragam dari adegan awal sampai akhir.\n- Hindari teks panjang di dalam gambar AI agar tidak berantakan.",
          "defaultStyleGuidance": {
              "labelId": "3D Penampang Edukasi (Curiosity Cutaway)",
              "promptEn": "Clean 3D educational cutaway cross-section aesthetic, crisp studio lighting, smooth tactile materials, sharp visual clarity"
          }
      },
      {
          "id": "draft-vid-micro-drama",
          "title": "Micro-Drama Sinematik",
          "category": "Prompt Video",
          "studioCategory": "Cerita & Keluarga",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Muse / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Cerita drama pendek sinematik beremosi dengan alur Awal, Konflik/Twist & Resolusi sesuai durasi pilihanmu.",
          "description": "Struktur cerita 3 babak emosional (Setup, Konflik/Twist, Resolusi) yang jumlah adegannya otomatis mengikuti Target Durasi di Studio.",
          "imageUrl": "assets/lms-media/studio/vid-micro-drama.jpg",
          "previewBg": "linear-gradient(135deg, #2D4A3E 0%, #3E7B5F 100%)",
          "previewTag": "Micro-Drama",
          "formSchema": {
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
          },
          "promptText": "# PERAN & TUJUAN\nKamu adalah penulis skenario micro-drama sinematik selama {{TOTAL_DURATION}} detik ({{SCENE_BREAKDOWN}}) dengan kontinuitas karakter yang ketat.\n\n# ALUR OUTPUT WAJIB\n1. **Aset Referensi Universal:** Keluarkan **1 Prompt Character Sheet terpisah untuk setiap karakter** (16:9 3-panel abu-abu polos tanpa shadow) & **Prompt Background Sheet** sesuai Mode Background (Pisah atau Grid).\n2. **Alur Emosional Mengalir ({{SCENE_BREAKDOWN}}):**\n   - Bagi {{SCENE_COUNT}} adegan tersebut secara alami: **Fase Pembuka (Setup)** situasi sehari-hari -> **Fase Konflik/Twist** ({{CONFLICT_TWIST}}) -> **Fase Resolusi/Pesan Hangat** yang membekas.\n3. **Format Setiap Adegan:**\n   - Patuhi Gaya Visual, Mode Generasi (I2V default vs Master Override Text to Video), Audio/VO, dan batas kata WPM tepat sesuai durasi tiap adegan.\n   - Ulangi Identity Anchor karakter secara lengkap di setiap prompt agar wajah & kostum tidak berubah.",
          "defaultStyleGuidance": {
              "labelId": "Kartun 3D Sinematik Emosional",
              "promptEn": "Warm emotional 3D cinematic cartoon aesthetic, expressive nuanced eyes, golden-hour dramatic mood, shallow depth of field"
          }
      },
      {
          "id": "draft-vid-commercial-ad",
          "title": "Iklan Produk Komersial (Veo/Flow)",
          "category": "Prompt Video",
          "studioCategory": "Affiliate & UMKM",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Muse / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Blueprint iklan produk profesional berdurasi fleksibel: Hook Masalah, Hero Shot Produk, & Benefit + CTA.",
          "description": "Fokus menonjolkan wujud dan manfaat produk dengan alur problem, hero shot, dan CTA sesuai Target Durasi yang dipilih user.",
          "imageUrl": "assets/lms-media/studio/vid-commercial-ad.jpg",
          "previewBg": "linear-gradient(135deg, #6B4423 0%, #B87333 100%)",
          "previewTag": "Iklan Produk",
          "formSchema": {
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
          "promptText": "# PERAN & TUJUAN\nKamu adalah creative director iklan produk pendek untuk Google Flow / Veo / Seedance / Kling.\nFokus utamamu menonjolkan wujud nyata **{{PRODUCT}}** secara menarik dalam total **{{TOTAL_DURATION}} detik ({{SCENE_BREAKDOWN}})** tanpa mengubah bentuk, kemasan, atau warna asli produk referensi.\n\n# ASET REFERENSI UNIVERSAL\n- Keluarkan **Character Sheet** (1 karakter = 1 sheet 16:9 3-panel abu-abu polos tanpa shadow, bila ada pemeran) & **Background Sheet** sesuai Mode Background.\n\n# ALUR IKLAN FLEKSIBEL ({{SCENE_COUNT}} ADEGAN — TOTAL TEPAT {{TOTAL_DURATION}} DETIK)\n- Susun persis **{{SCENE_COUNT}} adegan** dengan pembagian durasi **{{SCENE_BREAKDOWN}}** yang mencakup alur lengkap berikut:\n  1) **Attention Hook / Masalah Pembeli** di adegan awal,\n  2) **Product Hero Shot:** tampilkan **{{PRODUCT}}** dengan pencahayaan bersih, sorot keunggulan: {{PRODUCT_USP}},\n  3) **Lifestyle Benefit + CTA:** momen puas memakai produk & ajakan {{CTA}} di adegan penutup.\n- Catatan jika hanya 1 adegan (durasi <= 15 dtk): gabungkan Hook + Hero Shot + CTA dalam beat berurutan di 1 adegan tersebut.\n\n# FORMAT PER ADEGAN\n- Patuhi Gaya Visual, Mode Generasi, Audio/VO, serta batas kata & beat gerak tepat sesuai durasi masing-masing adegan pada DATA PROYEK SAYA.",
          "defaultStyleGuidance": {
              "labelId": "Sinematik Komersial Produk Premium",
              "promptEn": "High-end photorealistic commercial studio look, crisp hero product specular highlights, soft natural daylight & creamy bokeh, clean commercial grading"
          }
      },
      {
          "id": "draft-vid-quick-charsheet",
          "title": "Character Sheet Cepat 3 Sudut (16:9)",
          "category": "Karakter & Skrip",
          "studioCategory": "Character Sheet",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Flow / Muse / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Template instan 16:9 3-panel (Depan, Close-Up Dada, Belakang) berlatar abu-abu polos tanpa shadow.",
          "description": "Menghasilkan lembar referensi 1 karakter per sheet dalam 3 sudut agar konsisten di semua generator video AI.",
          "imageUrl": "assets/lms-media/studio/vid-quick-charsheet.jpg",
          "previewBg": "linear-gradient(135deg, #3B4F6B 0%, #5B7FA6 100%)",
          "previewTag": "Character Sheet",
          "formSchema": {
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
          "promptText": "# DESKRIPSI KARAKTER\n{{KARAKTER_ATAU_TOPIK}}\n\n# STYLE / GAYA VISUAL\n{{GAYA_VISUAL_CS}}\n\n---\n\nCreate a professional character reference sheet of the single character described above in the specified visual style.\n## Character Consistency\n- Strictly 1 character per sheet only. Preserve every detail from the character description across all 3 panels.\n- Identical facial features, hairstyle/hijab, body proportions, clothing, colors, and accessories in every view.\n\n## Layout (16:9 Universal 3-Panel Turnaround)\n- Landscape 16:9 canvas split cleanly into 3 equal vertical panels separated by thin black divider lines.\n- Left Panel: Wide Shot — Full Body Front View (head to toe visible).\n- Center Panel: Close-Up Portrait — Chest Up facing directly forward.\n- Right Panel: Wide Shot — Full Body Back View (head to toe visible).\n\n## Background & Lighting\n- Pure solid flat neutral grey background. No gradient, no floor, no props, no environment.\n- Flat uniform studio lighting with zero cast shadows, zero drop shadows, zero facial shadows, and zero ambient occlusion.\n\n## Output\n- Output ONLY 1 clean copy-paste English prompt codeblock ready for image generator (no watermark, no text, no labels).",
          "defaultStyleGuidance": {
              "labelId": "Kartun 3D Bersih Standar Studio",
              "promptEn": "Clean high-detail 3D animated character turnaround style, crisp textures, balanced proportions, flat even studio illumination"
          }
      },
      {
          "id": "draft-vid-hybrid-affiliate-3s",
          "title": "Hybrid Affiliate 3-Detik (Patuh AIGC)",
          "category": "Affiliate & UMKM",
          "studioCategory": "Affiliate & UMKM",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Hook pembuka AI yang aman regulasi, lalu disambung panduan rekaman tangan asli di rumah (lolos TikTok CHR & Shopee Penalty).",
          "description": "Hook pembuka AI yang aman regulasi, lalu disambung panduan rekaman tangan asli di rumah (lolos TikTok CHR & Shopee Penalty).",
          "imageUrl": "assets/lms-media/studio/vid-hybrid-affiliate-3s.jpg",
          "previewBg": "linear-gradient(145deg, #6E3E1E 0%, #C27B3B 100%)",
          "previewTag": "Affiliate & UMKM",
          "formSchema": {
              "version": 1,
              "archetype": "product_affiliate",
              "compileMode": "engine_with_brief",
              "useAdaptedOverride": false,
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "product",
                      "label": "Produk / Barang yang Dijual",
                      "briefLabel": "Produk / Barang yang Dipromosikan",
                      "sublabel": "tulis nama barang fisik asli yang ada di rumahmu",
                      "placeholder": "Contoh: Chopper Tarik Manual Mini 500ml warna pastel",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "Karakter / Ikon Hook AI (Opsional)",
                      "briefLabel": "Karakter / Ikon untuk Hook AI 3 Detik",
                      "placeholder": "Contoh: Bawang merah kartun menangis lucu / Kucing kaget lihat dapur berantakan",
                      "placement": "main"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Background / Latar Dapur atau Rumah",
                      "briefLabel": "Background / Latar Tempat",
                      "placeholder": "Contoh: Meja dapur minimalis terang cahaya jendela pagi",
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
                      "default": 20,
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
                      "default": 5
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
                      "key": "pain_point_hook",
                      "label": "Masalah Harian yang Bikin Kesal (Detik 0-3)",
                      "briefLabel": "Masalah Harian Pembeli (Hook 3 Detik)",
                      "type": "text",
                      "placeholder": "Contoh: Mata perih & tangan bau tiap ngiris bawang pagi-pagi",
                      "required": true,
                      "placement": "main"
                  },
                  {
                      "key": "real_hand_shot",
                      "label": "Rencana Rekaman Tangan Asli (Detik 4-Selesai)",
                      "briefLabel": "Aksi Tangan Asli Memegang Produk di Rumah",
                      "type": "textarea",
                      "placeholder": "Contoh: Rekam tangan masukin 5 bawang ke chopper lalu tarik tali 3 kali langsung halus",
                      "required": false,
                      "placement": "advanced"
                  },
                  {
                      "key": "aigc_safe_category",
                      "label": "Kategori Aman Produk",
                      "briefLabel": "Kategori Aman AIGC",
                      "type": "chips",
                      "options": [
                          "Alat Dapur & Rumah",
                          "Organizer & Dekor",
                          "Fesyen & Tas",
                          "Mainan / Alat Tulis"
                      ],
                      "defaultValue": "Alat Dapur & Rumah",
                      "placement": "advanced"
                  }
              ]
          },
          "promptText": "# PERAN: SUTRADARA HYBRID AFFILIATE (PATUH AIGC TIKTOK SHOP & SHOPEE VIDEO)\nKamu berperan sebagai konsultan kreatif video affiliate faceless khusus pemula/ibu rumah tangga di Indonesia. Fokusmu menggabungkan **Hook Visual AI Pembuka** untuk menghentikan jempol penonton dengan **Panduan Rekaman Tangan Asli (Hands-Only HP di rumah)** agar wujud produk SKU 100% asli dan bebas penalti AIGC/overclaim.\n\n# ATURAN EMAS KEPATUHAN AIGC\n1. DILARANG membuat prompt video AI yang memalsukan bentuk/merek produk SKU atau menjanjikan hasil medis/keuangan instan.\n2. AI hanya memvisualkan **masalah harian / visual anomaly lucu** pada adegan AI pembuka ({{SCENE_BREAKDOWN}}). Demo produk utama wajib memakai rekaman HP tangan asli.\n3. Selalu ingatkan user menyalakan label/toggle konten AI (AIGC) saat upload bila klip pembuka dibuat dengan AI.\n\n# STRUKTUR OUTPUT WAJIB\n1. **Checklist Kepatuhan AIGC (3 Poin Singkat)** khusus produk yang diinput.\n2. **Panduan Audio/VO (Jika memakai VO pada DATA PROYEK SAYA)** dibagi jelas antara `[KLIP HOOK AI]` dan `[REKAMAN TANGAN ASLI + CTA KERANJANG]`, patuhi batas kata durasi.\n3. **Aset Referensi (Ikuti Aturan Character & Background Sheet Universal pada DATA PROYEK SAYA)**.\n4. **Klip Hook AI Pembuka ({{SCENE_COUNT}} adegan: {{SCENE_BREAKDOWN}})** dalam Bahasa Inggris (<= 1.200 kar): patuhi Gaya Visual, Mode Generasi & Penempatan VO pada DATA PROYEK SAYA.\n5. **Shot List Rekaman Tangan Asli (3 Shot HP di Rumah)**: sudut kamera HP, gerakan tangan pendek tiap shot, teks layar singkat ramah mute, dan transisi natural dari Hook AI ke produk asli.",
          "defaultStyleGuidance": {
              "labelId": "Realistis Natural / 3D Hook Bersih",
              "promptEn": "Photorealistic bright Indonesian home aesthetic (natural window light, realistic fabric and interior textures) that blends smoothly into smartphone UGC footage"
          }
      },
      {
          "id": "draft-vid-pov-immersive",
          "title": "POV Pengalaman Pertama (Imersif)",
          "category": "Komedi & Hiburan",
          "studioCategory": "Komedi & Hiburan",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Sudut pandang orang pertama (first-person camera + tangan di depan layar) yang memicu nostalgia & imersi dalam 0,3 detik.",
          "description": "Sudut pandang orang pertama (first-person camera + tangan di depan layar) yang memicu nostalgia & imersi dalam 0,3 detik.",
          "imageUrl": "assets/lms-media/studio/vid-pov-immersive.jpg",
          "previewBg": "linear-gradient(145deg, #52366D 0%, #895EB5 100%)",
          "previewTag": "Komedi & Hiburan",
          "formSchema": {
              "version": 1,
              "archetype": "story_character",
              "compileMode": "engine_with_brief",
              "useAdaptedOverride": false,
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "topic",
                      "label": "Peran / Situasi 'POV: Kamu Jadi...'",
                      "briefLabel": "Premis Situasi POV Orang Pertama",
                      "sublabel": "contoh nostalgia tahun 2000-an, profesi unik, atau suasana hati",
                      "placeholder": "Contoh: POV kamu bangun pagi jadi anak SD tahun 2004 pas hari Minggu hujan",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "Tangan POV / Tokoh Lain yang Terlihat",
                      "briefLabel": "Detail Tangan POV & Karakter Lain (1 Sheet per Karakter)",
                      "placeholder": "Contoh: Tangan tokoh memakai lengan piyama katun biru; Ibu di dapur pakai celemek krem",
                      "placement": "main"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Latar Ruangan / Dunia POV",
                      "briefLabel": "Latar Tempat / Lingkungan POV",
                      "placeholder": "Contoh: Ruang tamu rumah Indonesia tahun 2004 dengan TV tabung, lantai tegel jadul, jendela hujan",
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
                      "key": "screen_hook_text",
                      "label": "Teks Hook Layar (Maks 6 Kata)",
                      "briefLabel": "Teks Layar Pembuka POV",
                      "type": "text",
                      "placeholder": "Contoh: POV: Minggu pagi tahun 2004",
                      "required": false,
                      "placement": "advanced"
                  },
                  {
                      "key": "sensory_detail",
                      "label": "Hal Pertama di Depan Mata & Suara",
                      "briefLabel": "Detail Sensori Pembuka",
                      "type": "text",
                      "placeholder": "Contoh: Selimut sarung kotak-kotak, aroma teh manis hangat, rintik hujan genteng",
                      "required": false,
                      "placement": "advanced"
                  }
              ]
          },
          "promptText": "# PERAN: SUTRADARA VIDEO POV ORANG PERTAMA (FIRST-PERSON IMMERSION)\nKamu merancang video pendek imersif dari sudut pandang mata penonton ('kamu/aku'). Tugasmu membuat penonton merasa benar-benar berada di dalam ruangan dan waktu tersebut sejak 0,3 detik pertama.\n\n# ATURAN KAMERA WAJIB POV\n- SELURUH prompt gambar dan video WAJIB menggunakan perspektif orang pertama: `first-person POV camera at eye level, viewer's hands/forearms subtly visible in lower foreground interacting with objects, natural gentle head pan`.\n- DILARANG memotong kamera ke sudut pandang orang ketiga yang memperlihatkan punggung/wajah si tokoh 'kamu' (kecuali melihat pantulan cermin bila diminta). Karakter lain yang ditemui boleh dilihat tatap muka.\n\n# STRUKTUR OUTPUT WAJIB\n1. **Teks Hook Layar (Maks 6 Kata)** untuk penonton tanpa suara.\n2. **Narasi Batin / Voiceover Full (Bahasa Indonesia)** pakai sudut pandang 'kamu/aku' sesuai batas kata durasi klip.\n3. **Aset Referensi Universal**: Character Sheet (jika ada karakter yang terlihat, wajib 1 karakter = 1 sheet 3-panel abu-abu polos tanpa bayangan) + Background Sheet sesuai mode Pisah/Grid.\n4. **Breakdown Adegan per Durasi Klip (5/8/10/15 dtk)**: ikuti Mode Generasi (I2V default vs Text-to-Video Master Override) dan Penempatan Audio/VO (SFX-only jika VO terpisah, atau inline bila pilih flow audio). Fokuskan detail sensori visual & suara lingkungan (*rain, wooden creak, warm cup clink*).",
          "defaultStyleGuidance": {
              "labelId": "Sinematik First-Person POV Imersif",
              "promptEn": "Warm immersive cinematic visual look, realistic atmospheric depth, tactile foreground surfaces, gentle natural lens warmth"
          }
      },
      {
          "id": "draft-vid-asmr-miniature",
          "title": "ASMR Miniatur & Dunia Kecil",
          "category": "Komedi & Hiburan",
          "studioCategory": "Komedi & Hiburan",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Dunia mikro seukuran ujung jari dengan suara ASMR renyah & seamless loop; bisa 100% Tanpa VO untuk menembus Global RPM otomatis.",
          "description": "Dunia mikro seukuran ujung jari dengan suara ASMR renyah & seamless loop; bisa 100% Tanpa VO untuk menembus Global RPM otomatis.",
          "imageUrl": "assets/lms-media/studio/vid-asmr-miniature.jpg",
          "previewBg": "linear-gradient(145deg, #52366D 0%, #895EB5 100%)",
          "previewTag": "Komedi & Hiburan",
          "formSchema": {
              "version": 1,
              "archetype": "topic_explainer",
              "compileMode": "engine_with_brief",
              "useAdaptedOverride": false,
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "topic",
                      "label": "Tema Dunia Miniatur",
                      "briefLabel": "Tema Dunia Miniatur & Aktivitas",
                      "sublabel": "contoh dapur mini, bengkel kopi mikro, atau tukang bangunan kecil merakit kue",
                      "placeholder": "Contoh: Koki mungil memasak nasi goreng di wajan seukuran koin dalam dapur kotak korek api",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "Tangan / Makhluk Mini (Opsional)",
                      "briefLabel": "Subjek / Pekerja Miniatur (1 Sheet per Karakter)",
                      "placeholder": "Contoh: Kucing koki mungil memakai topi chef putih & celemek krem",
                      "placement": "main"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Skala Meja / Latar Dunia Kecil",
                      "briefLabel": "Setting Meja / Skala Miniatur",
                      "placeholder": "Contoh: Meja kayu hangat di sebelah botol bumbu raksasa & kotak korek api sebagai pembanding ukuran",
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
                      "default": 24,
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
                      "default": 8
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
                      "default": "Tanpa VO (fokus visual & ekspresi)",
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
                      "key": "mini_objects",
                      "label": "Benda / Bahan Mikro yang Diproses",
                      "briefLabel": "Detail Benda & Bahan Mikro",
                      "type": "text",
                      "placeholder": "Contoh: 1 butir telur puyuh mini, irisan daun bawang setipis kertas, spatula kayu 2cm",
                      "required": false,
                      "placement": "main"
                  },
                  {
                      "key": "asmr_sfx",
                      "label": "Suara ASMR Utama yang Menonjol",
                      "briefLabel": "Fokus Efek Suara ASMR",
                      "type": "text",
                      "placeholder": "Contoh: Suara minyak mendesis renyah, gesekan pisau kecil, denting sendok keramik mungil",
                      "required": false,
                      "placement": "advanced"
                  }
              ]
          },
          "promptText": "# PERAN: SUTRADARA VISUAL MAKRO & ASMR DUNIA MINIATUR\nKamu merancang video dunia miniatur makro selama {{TOTAL_DURATION}} detik ({{SCENE_BREAKDOWN}}) dengan kepuasan sensorik tinggi (cozy ASMR) dan cocok untuk rewatch loop.\n\n# ATURAN FISIKA MAKRO & AUDIO ASMR\n1. **Mulai Mid-Action Sejak Frame 0:** Adegan pertama langsung memperlihatkan tangan/alat mungil sedang memotong, menuang, atau menyalakan api.\n2. **Kunci Skala & Gaya Visual:** Terapkan **Gaya Visual pada DATA PROYEK SAYA** (jika *Ikut Bawaan*, gunakan gaya optik makro miniatur tilt-shift; jika user memilih gaya lain seperti Boneka Wol/Clay/3D, gabungkan gaya tersebut dengan pembanding ukuran nyata seperti ujung jari manusia, koin, korek api, atau butir beras).\n3. **Gerak Halus Anti-Morphing:** Pecah gerakan menjadi beat pelan yang rapi dengan posisi akhir stabil (resting endpoint) agar benda kecil tidak meleleh.\n4. **Audio ASMR Eksklusif:** Patuhi pilihan Suara/VO user (default Tanpa VO: fokus detail Foley ASMR tajam seperti `SFX: crisp delicate sizzling, gentle knife tap on miniature wooden board, soft ceramic clink`).\n\n# STRUKTUR OUTPUT WAJIB\n1. **Konsep Hook Frame 0 & Desain Seamless Loop**.\n2. **Aset Referensi Universal** (bila ada makhluk mini: 1 karakter = 1 sheet; bila hanya tangan & benda, fokus Background Sheet) sesuai Mode Background.\n3. **Breakdown {{SCENE_COUNT}} Adegan ({{SCENE_BREAKDOWN}})** mengikuti Mode Generasi & Gaya Visual pilihan user.",
          "defaultStyleGuidance": {
              "labelId": "Makro Miniatur Tilt-Shift Hangat",
              "promptEn": "100mm macro tilt-shift miniature photography look, shallow depth of field, warm tabletop studio key light, hyper-tactile tiny textures"
          }
      },
      {
          "id": "draft-vid-dongeng-anak",
          "title": "Dongeng Anak & Kisah Teladan (Bilingual)",
          "category": "Cerita & Keluarga",
          "studioCategory": "Cerita & Keluarga",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Cerita hangat ramah keluarga dengan pesan moral & opsi teks Bilingual Indonesia-Inggris untuk anak dan cucu.",
          "description": "Cerita hangat ramah keluarga dengan pesan moral & opsi teks Bilingual Indonesia-Inggris untuk anak dan cucu.",
          "imageUrl": "assets/lms-media/studio/vid-dongeng-anak.jpg",
          "previewBg": "linear-gradient(145deg, #275345 0%, #438A6F 100%)",
          "previewTag": "Cerita & Keluarga",
          "formSchema": {
              "version": 1,
              "archetype": "story_character",
              "compileMode": "engine_with_brief",
              "useAdaptedOverride": false,
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "topic",
                      "label": "Judul / Tema Kisah & Pesan Moral",
                      "briefLabel": "Tema Dongeng & Pesan Moral",
                      "sublabel": "fokus nilai kebaikan, empati, adab, atau keberanian",
                      "placeholder": "Contoh: Kisah Kiki si kelinci pemalu yang belajar berbagi wortel di musim hujan",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "Tokoh Utama & Sahabatnya",
                      "briefLabel": "Daftar Tokoh Dongeng (1 Sheet Terpisah per Tokoh)",
                      "placeholder": "Contoh: 1) Kiki (kelinci putih mungil pakai syal biru rajut); 2) Bimo (tupai cokelat pakai topi daun)",
                      "placement": "main"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Latar Dunia Dongeng",
                      "briefLabel": "Latar Dunia Dongeng",
                      "placeholder": "Contoh: Hutan lumut hangat penuh lentera jamur dan rumah pohon mungil",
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
                      "min": 10,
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
                      "key": "story_language_mode",
                      "label": "Mode Bahasa Dongeng",
                      "briefLabel": "Mode Bahasa",
                      "type": "chips",
                      "options": [
                          "Bahasa Indonesia Hangat",
                          "Bilingual (Indonesia + Inggris Anak)"
                      ],
                      "defaultValue": "Bahasa Indonesia Hangat",
                      "placement": "main"
                  },
                  {
                      "key": "story_mood",
                      "label": "Nuansa Tempo Cerita",
                      "briefLabel": "Nuansa Tempo",
                      "type": "chips",
                      "options": [
                          "Pengantar Tidur (Tenang)",
                          "Petualangan Ceria Pagi"
                      ],
                      "defaultValue": "Pengantar Tidur (Tenang)",
                      "placement": "advanced"
                  }
              ]
          },
          "promptText": "# PERAN: PENULIS DONGENG KELUARGA & SUTRADARA ANIMASI HANGAT\nKamu menulis dongeng teladan yang lembut, aman, penuh empati, dan ramah ditonton orang tua bersama anak. Bebas unsur kekerasan, seram, atau kamera yang terlalu cepat.\n\n# ATURAN PACE LEMBUT & BILINGUAL\n- Ambil **batas bawah** jumlah kata per klip (15% lebih santai: mis. 18-20 kata untuk 10 dtk; 26-30 kata untuk 15 dtk) agar terdengar tenang seperti bercerita sebelum tidur.\n- Bila user memilih mode Bilingual, tampilkan setiap kalimat dalam Bahasa Indonesia diikuti kalimat Inggris pendek yang mudah ditiru.\n- Gerakan kamera harus lembut (*slow gentle dolly, calm panning*), hindari potongan cepat yang mengagetkan.\n\n# STRUKTUR OUTPUT WAJIB\n1. **Ringkasan Cerita & 1 Kalimat Pesan Moral**.\n2. **Naskah Dongeng Full** (siap baca VO hangat / bilingual).\n3. **Aset Referensi Universal**: WAJIB pisahkan 1 Character Sheet per tokoh (3 panel 16:9 abu-abu polos tanpa shadow) + Background Sheet sesuai mode Pisah/Grid.\n4. **Breakdown Adegan per Durasi Klip** mengikuti Mode Generasi (I2V default vs T2V Master Override) & Penempatan VO (SFX-only di Prompt Video jika VO terpisah).",
          "defaultStyleGuidance": {
              "labelId": "Buku Cerita 3D Hangat Ramah Anak",
              "promptEn": "Gentle warm storybook 3D animation look, soft pastel harmony, cozy ambient glow, cute comforting character shapes"
          }
      },
      {
          "id": "draft-vid-debat-2karakter",
          "title": "Debat Lucu 2 Karakter (Comment Bait)",
          "category": "Podcast & Interaksi",
          "studioCategory": "Podcast & Interaksi",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Dua karakter berbeda pendapat (Mitos vs Fakta / Tim A vs Tim B) untuk memancing ratusan komentar penonton & menaikkan followers.",
          "description": "Dua karakter berbeda pendapat (Mitos vs Fakta / Tim A vs Tim B) untuk memancing ratusan komentar penonton & menaikkan followers.",
          "imageUrl": "assets/lms-media/studio/vid-debat-2karakter.jpg",
          "previewBg": "linear-gradient(145deg, #7A3248 0%, #C05677 100%)",
          "previewTag": "Podcast & Interaksi",
          "formSchema": {
              "version": 1,
              "archetype": "dialogue_podcast",
              "compileMode": "engine_with_brief",
              "useAdaptedOverride": false,
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "topic",
                      "label": "Topik yang Didebatkan (Tim A vs Tim B)",
                      "briefLabel": "Topik Perdebatan Dua Kubu",
                      "sublabel": "pilih topik sehari-hari yang bikin orang gatal berkomentar",
                      "placeholder": "Contoh: Cuci piring langsung setelah makan vs ditumpuk dulu sampai besok",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "Karakter Tim A vs Tim B",
                      "briefLabel": "Dua Karakter Debat (1 Sheet Terpisah per Karakter)",
                      "placeholder": "Contoh: 1) Tim A: Ibu Rapi (hijab mint, kacamata, tegas rapi); 2) Tim B: Mbak Santai (kaus kuning, cengengesan, banyak alasan)",
                      "placement": "main"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Latar Tempat Debat",
                      "briefLabel": "Latar Tempat",
                      "placeholder": "Contoh: Meja makan rumah atau teras rumah sore hari",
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
                      "min": 10,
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
                      "default": "Ceria dan bersemangat",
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
                      "key": "comment_bait_ending",
                      "label": "Pertanyaan Pancingan Komentar Penutup",
                      "briefLabel": "Pertanyaan Pancingan Komentar",
                      "type": "text",
                      "placeholder": "Contoh: Kalau kamu jujur lebih sering masuk Tim A atau Tim B?",
                      "required": false,
                      "placement": "advanced"
                  }
              ]
          },
          "promptText": "# PERAN: PENULIS SKRIP KOMEDI DEBAT 2 KARAKTER (HIGH-COMMENT RETENTION)\nKamu merancang dialog tek-tok cepat antara dua tokoh bertolak belakang untuk memicu penonton membela salah satu tim di kolom komentar.\n\n# ATURAN ANTI-TERTUKAR LIP-SYNC & PEMISAHAN KARAKTER\n1. Kontraskan warna baju, gaya rambut/hijab, dan profil suara Tim A vs Tim B sejak awal.\n2. Di setiap adegan (10-15 detik), batasi **maksimal 2 giliran bicara singkat** (total kata tetap di bawah batas durasi klip).\n3. Dalam Prompt Video (EN), nyatakan secara TEGAS **siapa yang bibirnya berbicara** dan **siapa yang diam bereaksi** (`Only Character A speaks with animated mouth and pointing gesture while Character B silently crosses arms and rolls eyes listening`), agar mulut tidak tertukar di Veo/Seedance/Kling!\n4. Buka detik 0 dengan pernyataan pemantik kontroversial dan tutup dengan pertanyaan langsung ke penonton (*\"Kamu tim yang mana?\"*).\n\n# STRUKTUR OUTPUT WAJIB\n1. **Skrip Dialog Full Tim A vs Tim B**.\n2. **Aset Referensi Universal**: WAJIB buat **2 Prompt Character Sheet TERPISAH** (1 untuk Tim A, 1 untuk Tim B, masing-masing 16:9 3-panel abu-abu polos tanpa shadow) + Background Sheet sesuai mode Pisah/Grid.\n3. **Breakdown Adegan per Durasi Klip** mengikuti Mode Generasi (I2V default vs T2V Master Override) lengkap profil vokal unik masing-masing karakter.",
          "defaultStyleGuidance": {
              "labelId": "Kartun 3D Komedi Ekspresif",
              "promptEn": "Crisp vibrant 3D cartoon duo comedy style, high contrast distinct outfits, clear expressive mouth/eyebrow shapes for rapid banter"
          }
      },
      {
          "id": "draft-vid-compare-ab",
          "title": "Perbandingan Produk A vs B (Honest Review)",
          "category": "Affiliate & UMKM",
          "studioCategory": "Affiliate & UMKM",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Review jujur anti-lebay membandingkan 2 opsi produk/solusi (mis. Versi Hemat vs Premium) yang menyaring pembeli siap checkout.",
          "description": "Review jujur anti-lebay membandingkan 2 opsi produk/solusi (mis. Versi Hemat vs Premium) yang menyaring pembeli siap checkout.",
          "imageUrl": "assets/lms-media/studio/vid-compare-ab.jpg",
          "previewBg": "linear-gradient(145deg, #6E3E1E 0%, #C27B3B 100%)",
          "previewTag": "Affiliate & UMKM",
          "formSchema": {
              "version": 1,
              "archetype": "product_affiliate",
              "compileMode": "engine_with_brief",
              "useAdaptedOverride": false,
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "product",
                      "label": "Dua Produk / Solusi yang Dibandingkan (A vs B)",
                      "briefLabel": "Perbandingan Produk A vs B",
                      "sublabel": "tulis 2 pilihan yang sering bikin pembeli bingung",
                      "placeholder": "Contoh: Pel lantai peras tangan biasa (A) vs Pel semprot tangki mini (B)",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "Karakter Reviewer / Pembeli",
                      "briefLabel": "Karakter Reviewer (1 Sheet per Karakter)",
                      "placeholder": "Contoh: Kak Maya (32 thn, hijab dusty sage, kaos putih rapi, pembawaan jujur seperti teman)",
                      "placement": "main"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Background / Latar Pengujian",
                      "briefLabel": "Latar Tempat Pengujian Produk",
                      "placeholder": "Contoh: Lantai ruang tamu keramik putih dekat jendela siang yang terang",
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
                      "min": 10,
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
                      "key": "honest_pros_cons",
                      "label": "Plus-Minus Jujur A vs B",
                      "briefLabel": "Kelebihan & Kekurangan Jujur",
                      "type": "textarea",
                      "placeholder": "Contoh: Tipe A lebih murah tapi tangan pegal peras; Tipe B praktis buat noda harian tapi tangki kecil",
                      "required": true,
                      "placement": "main"
                  },
                  {
                      "key": "buyer_fit",
                      "label": "Siapa Cocok Pilih A, Siapa Pilih B?",
                      "briefLabel": "Rekomendasi Berdasarkan Kebutuhan Pembeli",
                      "type": "text",
                      "placeholder": "Contoh: Rumah besar pel mingguan pilih A; ibu sibuk bersihkan tumpahan tiap hari pilih B",
                      "required": false,
                      "placement": "advanced"
                  }
              ]
          },
          "promptText": "# PERAN: STRATEGI KONTEN REVIEW JUJUR A VS B (ANTI-HYPE AFFILIATE)\nKamu membantu kreator membuat video perbandingan dua jenis produk secara adil, transparan, dan bebas klaim lebay — membantu pembeli yakin mengambil keputusan dan aman dari aturan AIGC/fitnah merek.\n\n# ATURAN ETIKA & KONVERSI\n- DILARANG menjelekkan merek spesifik atau mengarang spesifikasi palsu. Bandingkan **fungsi nyata & kecocokan kebutuhan**.\n- Jika user menargetkan TikTok Shop/Shopee Affiliate, beri penanda `[SLOT FOTO/VIDEO PRODUK ASLI]` di adegan detail agar bentuk SKU tetap akurat.\n\n# STRUKTUR OUTPUT WAJIB\n1. **Tabel Teks Layar Perbandingan 3 Detik** (singkat, untuk dipasang di CapCut).\n2. **Naskah Review Jujur Full** (alur: *Dilema Pembeli -> Adu Praktik A vs B -> Rekomendasi per Tipe Pembeli + CTA halus*).\n3. **Aset Referensi Universal**: Character Sheet (1 karakter = 1 sheet 3-panel abu-abu polos tanpa shadow) + Background Sheet sesuai mode Pisah/Grid.\n4. **Breakdown Adegan per Durasi Klip** mengikuti Mode Generasi (I2V default vs T2V Master Override) dan Penempatan VO.",
          "defaultStyleGuidance": {
              "labelId": "Realistis Natural Review Jujur",
              "promptEn": "Clean daylight photorealistic UGC honest-review aesthetic, bright clear side-by-side detail clarity, zero over-processed filters"
          }
      },
      {
          "id": "draft-vid-before-after-safe",
          "title": "Before–After Transformasi Aman (#HomeTok)",
          "category": "Affiliate & UMKM",
          "studioCategory": "Affiliate & UMKM",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Transformasi ruang/dapur berantakan menjadi estetik dengan teaser hasil rapi di 0,5 detik pertama; 100% aman dari risiko banned medis/skincare.",
          "description": "Transformasi ruang/dapur berantakan menjadi estetik dengan teaser hasil rapi di 0,5 detik pertama; 100% aman dari risiko banned medis/skincare.",
          "imageUrl": "assets/lms-media/studio/vid-before-after-safe.jpg",
          "previewBg": "linear-gradient(145deg, #6E3E1E 0%, #C27B3B 100%)",
          "previewTag": "Affiliate & UMKM",
          "formSchema": {
              "version": 1,
              "archetype": "product_affiliate",
              "compileMode": "engine_with_brief",
              "useAdaptedOverride": false,
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "product",
                      "label": "Area Makeover & Produk Penataan (Opsional)",
                      "briefLabel": "Area Transformasi & Produk Penataan",
                      "sublabel": "khusus dapur, meja, kamar, lemari, atau organizer (non-medis/non-skincare)",
                      "placeholder": "Contoh: Bawah wastafel dapur memakai Rak Tarik Geser 2 Susun warna putih",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "Karakter / Tangan Penata (Opsional)",
                      "briefLabel": "Karakter / Pemeran (1 Sheet per Karakter jika ada)",
                      "placeholder": "Contoh: Ibu Tari (33 thn, celemek linen krem, senyum puas)",
                      "placement": "main"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Ruangan / Sudut yang Diubah",
                      "briefLabel": "Sudut Ruangan Sebelum & Sesudah",
                      "placeholder": "Contoh: Kolong wastafel dapur kayu putih dengan keramik dinding pastel",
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
                      "default": 24,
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
                      "default": 8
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
                      "key": "before_state",
                      "label": "Kondisi Awal (Before)",
                      "briefLabel": "Detail Masalah Kondisi Before",
                      "type": "text",
                      "placeholder": "Contoh: Botol sabun miring, kantong plastik menumpuk berantakan, susah diambil",
                      "required": true,
                      "placement": "main"
                  },
                  {
                      "key": "after_state",
                      "label": "Hasil Akhir Impian (After)",
                      "briefLabel": "Detail Hasil Rapi Kondisi After",
                      "type": "text",
                      "placeholder": "Contoh: Semua botol tersusun rapi di rak geser putih berlabel seragam & bersih",
                      "required": true,
                      "placement": "main"
                  }
              ]
          },
          "promptText": "# PERAN: DESAINER KONTEN #HOMETOK BEFORE-AFTER AMAN AIGC\nKamu membuat konsep transformasi ruang/dapur/meja belajar berdurasi **{{TOTAL_DURATION}} detik ({{SCENE_BREAKDOWN}})** yang memuaskan mata (tinggi Save & Share).\n\n# GUARDRAIL KEAMANAN MUTLAK\n1. Hanya berlaku untuk tata ruang, dapur, meja kerja, lemari, atau benda mati. JANGAN membuat klaim transformasi tubuh, kulit/skincare, atau medis instan (berisiko penalti CHR/BPOM).\n2. **Trik Retensi Awal:** Adegan pembuka diawali kilasan singkat kondisi **AFTER** yang super rapi sebagai pancingan rasa puas, lalu langsung memperlihatkan kondisi **BEFORE** yang berantakan!\n3. **Kunci Sudut Kamera Identik:** Deskripsikan sudut kamera, posisi dinding, dan pencahayaan yang SAMA PERSIS antara kondisi BEFORE dan AFTER agar transisi match-cut mulus.\n\n# STRUKTUR OUTPUT WAJIB\n1. **Naskah Audio / Panduan Visual** (patuhi jika Tanpa VO atau mode VO pada DATA PROYEK SAYA).\n2. **Aset Referensi Universal**: Character Sheet (jika ada tokoh, 1 karakter = 1 sheet) + Background Sheet (kondisi BEFORE & kondisi AFTER tanpa karakter dengan sudut kamera identik, ikuti Mode Pisah atau Gabung Grid pada DATA PROYEK SAYA).\n3. **Breakdown {{SCENE_COUNT}} Adegan ({{SCENE_BREAKDOWN}})**: alur **Teaser After -> Masalah Before -> Transformasi & Reveal After** sesuai Mode Generasi, Gaya Visual & Penempatan VO pada DATA PROYEK SAYA.",
          "defaultStyleGuidance": {
              "labelId": "HomeTok Realistis Rapi & Terang",
              "promptEn": "Bright airy photorealistic home interior daylight aesthetic, crisp clean surfaces, locked eye-level architectural framing"
          }
      },
      {
          "id": "draft-vid-mini-doc-whatif",
          "title": "Mini-Dokumenter Sejarah & What-If Timeline",
          "category": "Edukasi & Pengetahuan",
          "studioCategory": "Edukasi & Pengetahuan",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Simulasi sejarah epik atau skenario hipotetis 'Bagaimana Jika...' dengan retensi tinggi dan potensi RPM edukasi tertinggi ($4-$12).",
          "description": "Simulasi sejarah epik atau skenario hipotetis 'Bagaimana Jika...' dengan retensi tinggi dan potensi RPM edukasi tertinggi ($4-$12).",
          "imageUrl": "assets/lms-media/studio/vid-mini-doc-whatif.jpg",
          "previewBg": "linear-gradient(145deg, #1E4E5F 0%, #37889D 100%)",
          "previewTag": "Edukasi & Pengetahuan",
          "formSchema": {
              "version": 1,
              "archetype": "topic_explainer",
              "compileMode": "engine_with_brief",
              "useAdaptedOverride": false,
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "topic",
                      "label": "Topik Sejarah atau Pertanyaan 'Bagaimana Jika...'",
                      "briefLabel": "Pertanyaan What-If / Topik Mini-Dokumenter",
                      "sublabel": "contoh peristiwa Nusantara atau eksperimen imajinasi sejarah dunia",
                      "placeholder": "Contoh: Bagaimana jika Gunung Krakatau tidak meletus tahun 1883?",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "Tokoh / Pengamat Sejarah (Opsional)",
                      "briefLabel": "Tokoh Sejarah (1 Sheet per Tokoh bila ada tokoh tetap)",
                      "placeholder": "Contoh: Pelaut Nusantara abad ke-19 berpakaian kain tenun & ikat kepala tradisional",
                      "placement": "advanced"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Era Zaman & Latar Wilayah",
                      "briefLabel": "Era Zaman & Lokasi Dokumenter",
                      "placeholder": "Contoh: Selat Sunda & pesisir Jawa akhir abad ke-19 hingga kota pesisir modern",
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
                      "min": 15,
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
                      "default": "Serius dan sinematik",
                      "allowNoVo": false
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
                      "key": "timeline_points",
                      "label": "3 Titik Waktu / Dampak Berantai (Opsional)",
                      "briefLabel": "Linimasa Sebab-Akibat",
                      "type": "textarea",
                      "placeholder": "Contoh: 1) Suasana tenang 1883, 2) Iklim global tanpa musim dingin vulkanik, 3) Wajah Selat Sunda hari ini",
                      "required": false,
                      "placement": "advanced"
                  }
              ]
          },
          "promptText": "# PERAN: SUTRADARA MINI-DOKUMENTER SEJARAH & WHAT-IF SIMULATION\nKamu menyusun mini-dokumenter visual sinematik dengan hook rasa ingin tahu kuat di 2 detik pertama dan alur sebab-akibat yang jelas serta bernilai edukasi tinggi.\n\n# ATURAN KRONOLOGI & KAMERA DOKUMENTER\n- Buka langsung dengan pertanyaan hipotetis/fakta sejarah mencengangkan (tanpa sapaan 'Halo guys').\n- Susun adegan sebagai linimasa sebab-akibat berurutan (Fase Awal -> Titik Balik -> Dampak Dunia Modern).\n- Gunakan bahasa kamera sinematik dokumenter (*slow aerial crane, volumetric sunlight, period-accurate clothing and architecture, subtle atmospheric dust*) dan hindari teks acak di dalam gambar AI (sarankan saja teks tahun untuk dipasang editor).\n\n# STRUKTUR OUTPUT WAJIB\n1. **Hook Pembuka & Naskah Narasi Dokumenter Full**.\n2. **Aset Referensi Universal**: Character Sheet (jika ada tokoh berulang, wajib 1 tokoh = 1 sheet 3-panel abu-abu polos tanpa shadow) + Background Sheet era/lokasi sesuai mode Pisah/Grid.\n3. **Breakdown Adegan Berbasis Timeline per Durasi Klip** mengikuti Mode Generasi (I2V default vs T2V Master Override) & Penempatan VO.",
          "defaultStyleGuidance": {
              "labelId": "Dokumenter Sinematik Epik",
              "promptEn": "Sweeping photorealistic historical documentary cinema look, volumetric sunlight, period-authentic textures, rich filmic contrast"
          }
      },
      {
          "id": "draft-vid-resep-tips",
          "title": "Resep Masak & Tips Rumah Tangga Cepat",
          "category": "Edukasi & Pengetahuan",
          "studioCategory": "Edukasi & Pengetahuan",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Video langkah demi langkah hemat waktu yang sangat mudah di-Save & Share oleh audiens ibu rumah tangga (plus ramah affiliate alat dapur).",
          "description": "Video langkah demi langkah hemat waktu yang sangat mudah di-Save & Share oleh audiens ibu rumah tangga (plus ramah affiliate alat dapur).",
          "imageUrl": "assets/lms-media/studio/vid-resep-tips.jpg",
          "previewBg": "linear-gradient(145deg, #1E4E5F 0%, #37889D 100%)",
          "previewTag": "Edukasi & Pengetahuan",
          "formSchema": {
              "version": 1,
              "archetype": "topic_explainer",
              "compileMode": "engine_with_brief",
              "useAdaptedOverride": false,
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "topic",
                      "label": "Nama Resep atau Tips Rumah Tangga",
                      "briefLabel": "Resep / Tips Praktis yang Dibahas",
                      "sublabel": "fokus 1 masalah rumah/dapur yang bikin lega",
                      "placeholder": "Contoh: Trik goreng ikan biar gak meletup & gak lengket di wajan",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "Tangan / Koki (Opsional)",
                      "briefLabel": "Tangan / Karakter Koki (1 Sheet jika karakter penuh)",
                      "placeholder": "Contoh: Tangan wanita rapi / Koki animasi ceria memakai celemek hijau mint",
                      "placement": "advanced"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Latar Dapur / Meja Masak",
                      "briefLabel": "Setting Meja Dapur",
                      "placeholder": "Contoh: Kompor gas minimalis, wajan teflon hitam, meja granit terang cahaya pagi",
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
                      "min": 10,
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
                      "default": 8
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
                      "key": "ingredients_tools",
                      "label": "Bahan / Alat Utama",
                      "briefLabel": "Bahan & Alat Utama",
                      "type": "text",
                      "placeholder": "Contoh: Ikan kembung, tisu dapur, 1/2 sendok tepung terigu, minyak goreng",
                      "required": true,
                      "placement": "main"
                  },
                  {
                      "key": "steps_outline",
                      "label": "Langkah Inti (Maks 3-4 Langkah)",
                      "briefLabel": "Urutan Langkah Inti",
                      "type": "textarea",
                      "placeholder": "Contoh: 1) Keringkan ikan pakai tisu, 2) Tabur sedikit tepung ke minyak, 3) Goreng api sedang",
                      "required": false,
                      "placement": "advanced"
                  }
              ]
          },
          "promptText": "# PERAN: ASISTEN KREATOR KULINER & TIPS RUMAH TANGGA PRAKTIS\nKamu merancang video tutorial masak/tips dapur yang praktis, akrab ala sesama ibu rumah tangga, dan memicu tombol Save/Share tinggi.\n\n# ATURAN FISIKA VISUAL MASAK (ANTI-MORPHING CAIRAN/MAKANAN)\n- Cairan (minyak, air, adonan) gampang berubah bentuk (*morphing*) jika terlalu banyak aksi dalam 1 klip. Wajib batasi **HANYA 1 langkah jelas per adegan**.\n- Gunakan sudut kamera populer dapur (*45-degree overhead kitchen shot / close-up food macro*), cahaya pagi alami, dan fokus audio dapur yang renyah (*sizzle, knife chop, pour*).\n\n# STRUKTUR OUTPUT WAJIB\n1. **Hook Masalah Pembuka & Naskah VO Prosedural Full**.\n2. **Aset Referensi Universal**: Character Sheet (jika memakai karakter tokoh, 1 karakter = 1 sheet 3-panel abu-abu polos tanpa shadow) + Kitchen Background Sheet konsisten sesuai mode Pisah/Grid.\n3. **Breakdown Step-by-Step per Durasi Klip** + daftar teks overlay langkah singkat (1-3 kata per adegan) untuk CapCut.",
          "defaultStyleGuidance": {
              "labelId": "Overhead Dapur Hangat & Menggugah Selera",
              "promptEn": "Warm appetizing culinary studio look, crisp kitchen natural daylight, fresh vibrant food textures, cozy Indonesian home kitchen"
          }
      },
      {
          "id": "draft-vid-curhat-storytime",
          "title": "Curhat / Storytime Relatable (Emosional)",
          "category": "Cerita & Keluarga",
          "studioCategory": "Cerita & Keluarga",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Tokoh bercerita hangat dari hati sambil beraktivitas santai di rumah; efektif membangun kepercayaan mendalam & soft-selling tanpa terasa jualan.",
          "description": "Tokoh bercerita hangat dari hati sambil beraktivitas santai di rumah; efektif membangun kepercayaan mendalam & soft-selling tanpa terasa jualan.",
          "imageUrl": "assets/lms-media/studio/vid-curhat-storytime.jpg",
          "previewBg": "linear-gradient(145deg, #275345 0%, #438A6F 100%)",
          "previewTag": "Cerita & Keluarga",
          "formSchema": {
              "version": 1,
              "archetype": "story_character",
              "compileMode": "engine_with_brief",
              "useAdaptedOverride": false,
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "topic",
                      "label": "Topik Curhat / Pengalaman Harian",
                      "briefLabel": "Tema Curhat & Pengalaman Relatable",
                      "sublabel": "cerita jujur yang sering dirasakan audiensmu",
                      "placeholder": "Contoh: Rasanya jadi ibu rumah tangga yang pengen punya penghasilan dari rumah sambil jaga anak",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "Tokoh yang Bercerita",
                      "briefLabel": "Profil Tokoh Pembawa Cerita (1 Sheet 3-Panel)",
                      "placeholder": "Contoh: Ibu Sari usia 34 tahun, hijab bergo cokelat susu, gamis rumah nyaman, mata hangat bersahabat",
                      "placement": "main"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Latar Rumah / Aktivitas Sambilannya",
                      "briefLabel": "Latar Rumah & Aktivitas Sampingan",
                      "placeholder": "Contoh: Meja makan kayu pagi hari sambil menyeduh teh hangat di dekat jendela",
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
                      "min": 15,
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
                      "key": "takeaway_lesson",
                      "label": "Pelajaran Hangat / Penutup Emosional",
                      "briefLabel": "Pesan Penutup Cerita",
                      "type": "text",
                      "placeholder": "Contoh: Ternyata melangkah 15 menit tiap pagi jauh lebih berharga daripada menunggu waktu luang sempurna",
                      "required": false,
                      "placement": "main"
                  },
                  {
                      "key": "soft_sell_bridge",
                      "label": "Sisipan Produk / Kelas Halus (Opsional)",
                      "briefLabel": "Sisipan Soft-Selling (Opsional)",
                      "type": "text",
                      "placeholder": "Contoh: Sambil membuka buku catatan / tablet belajar (kosongkan jika murni curhat)",
                      "required": false,
                      "placement": "advanced"
                  }
              ]
          },
          "promptText": "# PERAN: PENULIS MONOLOG STORYTIME RELATABLE & SUTRADARA VISUAL HANGAT\nKamu menulis cerita pendek gaya curhat dekat hati yang membuat penonton merasa ditemani ('Kok persis kayak hidupku?').\n\n# ATURAN HOOK EMOSIONAL & KONSISTENSI AKTING\n1. **Mid-Sentence Hook:** DILARANG membuka dengan 'Halo guys / Assalamualaikum teman-teman'. Mulai langsung di detik 0 dengan kalimat pengakuan emosional.\n2. **Aktivitas Tenang Konsisten:** Tampilkan tokoh melakukan 1 aktivitas rumah tangga santai (menyeduh teh, melipat kain, menatap hujan) agar fokus tetap pada ekspresi mikro wajah, kehangatan mata, dan pesan suara.\n3. Jika ada sisipan produk/kelas, masukkan secara alami hanya di sepertiga akhir tanpa nada berjualan memaksa.\n\n# STRUKTUR OUTPUT WAJIB\n1. **Monolog Storytime Full**.\n2. **Aset Referensi Universal**: 1 Prompt Character Sheet tokoh utama (16:9 3-panel abu-abu polos tanpa shadow) + Background Sheet ruangan nyaman sesuai mode Pisah/Grid.\n3. **Breakdown Adegan per Durasi Klip** mengikuti Mode Generasi (I2V default vs T2V Master Override) & Penempatan VO.",
          "defaultStyleGuidance": {
              "labelId": "Ilustrasi Emosional Hangat (Golden Hour)",
              "promptEn": "Warm heartfelt cinematic animation aesthetic, soft golden-hour reflection, gentle comforting color palette"
          }
      },
      {
          "id": "draft-vid-kuis-3detik",
          "title": "Kuis Interaktif & Tebak 3 Detik (Comment Booster)",
          "category": "Podcast & Interaksi",
          "studioCategory": "Podcast & Interaksi",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Memaksa penonton menonton sampai timer habis dan menulis jawaban di komentar; bahan bakar tercepat menembus 600-1.000 followers.",
          "description": "Memaksa penonton menonton sampai timer habis dan menulis jawaban di komentar; bahan bakar tercepat menembus 600-1.000 followers.",
          "imageUrl": "assets/lms-media/studio/vid-kuis-3detik.jpg",
          "previewBg": "linear-gradient(145deg, #7A3248 0%, #C05677 100%)",
          "previewTag": "Podcast & Interaksi",
          "formSchema": {
              "version": 1,
              "archetype": "topic_explainer",
              "compileMode": "engine_with_brief",
              "useAdaptedOverride": false,
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "topic",
                      "label": "Tema Kuis / Tebak-Tebakan",
                      "briefLabel": "Tema Kuis Interaktif",
                      "sublabel": "bisa tebak benda dapur, sejarah, sinonim, atau mitos sehari-hari",
                      "placeholder": "Contoh: Tebak nama rempah dapur Indonesia ini dalam 3 detik!",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "Karakter Pembawa Kuis (Opsional)",
                      "briefLabel": "Karakter Host Kuis (1 Sheet per Karakter jika ada)",
                      "placeholder": "Contoh: Maskot burung hantu kecil berkacamata ramah",
                      "placement": "advanced"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Latar Panggung / Meja Kuis",
                      "briefLabel": "Latar Visual Kuis",
                      "placeholder": "Contoh: Meja kayu dapur bersih dengan pencahayaan sorot lembut ke objek di tengah",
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
                      "default": 20,
                      "min": 10,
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
                      "default": "Ceria dan bersemangat",
                      "allowNoVo": false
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
                      "key": "quiz_question",
                      "label": "Pertanyaan & Petunjuk Pilihan",
                      "briefLabel": "Pertanyaan & Opsi Tebakan",
                      "type": "text",
                      "placeholder": "Contoh: Ini buah kapulaga atau kemiri? Jangan salah tebak ya!",
                      "required": true,
                      "placement": "main"
                  },
                  {
                      "key": "quiz_answer_fact",
                      "label": "Jawaban Benar + 1 Fakta Unik Singkat",
                      "briefLabel": "Jawaban & Fakta Nilai Tambah",
                      "type": "textarea",
                      "placeholder": "Contoh: Jawabannya Kapulaga! Harganya mahal karena dipanen satu per satu pakai tangan",
                      "required": true,
                      "placement": "main"
                  }
              ]
          },
          "promptText": "# PERAN: ARSITEK KONTEN KUIS INTERAKTIF (ALGORITHM COMMENT BOOSTER)\nKamu merancang kuis singkat **{{TOTAL_DURATION}} detik ({{SCENE_BREAKDOWN}})** yang memancing penonton bertahan sampai akhir dan ramai berkomentar.\n\n# ATURAN STRUKTUR & BEBAS TEKS AI CACAT\n1. Mulai langsung dengan pertanyaan pembuka tanpa intro bertele-tele.\n2. Jika memakai VO/Dialog, tandai jelas jeda **`[JEDA HITUNG MUNDUR — SUARA DETAK JAM]`** agar penonton sempat berpikir.\n3. Dalam Prompt Gambar & Video, **DILARANG menyuruh AI menulis angka timer atau teks panjang**; instruksikan saja agar bagian atas frame diberi **ruang kosong bersih (clean negative space)** untuk stiker timer CapCut.\n4. Pada fase akhir/reveal, WAJIB sertakan 1 fakta unik bernilai edukasi agar lolos standar konten orisinal platform.\n\n# STRUKTUR OUTPUT WAJIB\n1. **Paket Soal, Panduan Teks/Stiker Timer CapCut, & Naskah Audio** (patuhi Mode Suara user).\n2. **Aset Referensi Universal**: Character Sheet (jika memakai pembawa kuis, 1 karakter = 1 sheet) + Background Sheet sesuai Mode Background.\n3. **Breakdown {{SCENE_COUNT}} Adegan ({{SCENE_BREAKDOWN}})**: alur **Pertanyaan & Zoom Petunjuk -> Jeda Berpikir -> Reveal Jawaban & Fakta Singkat** mengikuti Mode Generasi & Penempatan VO pada DATA PROYEK SAYA.",
          "defaultStyleGuidance": {
              "labelId": "Visual Cerah Kontras Tinggi (Mobile Pop)",
              "promptEn": "Bright clean high-contrast 3D stylized look with clean unobstructed upper negative space for overlay timers & readable central focal object"
          }
      },
      {
          "id": "draft-vid-maskot-umkm",
          "title": "Maskot Brand & Kemasan Bicara (UMKM)",
          "category": "Affiliate & UMKM",
          "studioCategory": "Affiliate & UMKM",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Ubah kemasan atau maskot usaha UMKM menjadi juru bicara lucu yang tampil beda di FYP tanpa perlu menyewa artis atau tampil wajah.",
          "description": "Ubah kemasan atau maskot usaha UMKM menjadi juru bicara lucu yang tampil beda di FYP tanpa perlu menyewa artis atau tampil wajah.",
          "imageUrl": "assets/lms-media/studio/vid-maskot-umkm.jpg",
          "previewBg": "linear-gradient(145deg, #6E3E1E 0%, #C27B3B 100%)",
          "previewTag": "Affiliate & UMKM",
          "formSchema": {
              "version": 1,
              "archetype": "product_affiliate",
              "compileMode": "engine_with_brief",
              "useAdaptedOverride": false,
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "product",
                      "label": "Nama Brand UMKM & Produknya",
                      "briefLabel": "Brand UMKM & Produk Utama",
                      "sublabel": "tulis nama usaha, kemasan, dan keunggulan nyatanya",
                      "placeholder": "Contoh: Sambal Rumahan Bu Narti dalam toples tutup merah",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "Wujud Maskot / Kemasan Bicara",
                      "briefLabel": "Desain Maskot / Kemasan Antropomorfik (1 Sheet 3-Panel)",
                      "placeholder": "Contoh: Si Toples Sambal punya mata ekspresif, tangan mungil, dan ikat kepala kain merah ceria",
                      "placement": "main"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Background / Suasana Toko atau Meja Makan",
                      "briefLabel": "Latar Suasana Produk UMKM",
                      "placeholder": "Contoh: Meja makan hangat penuh nasi putih mengepul dan lauk gorengan renyah",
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
                      "min": 10,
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
                      "default": "Ceria dan bersemangat",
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
                      "key": "mascot_persona",
                      "label": "Sifat Maskot & Keluhan Lucunya",
                      "briefLabel": "Kepribadian Maskot",
                      "type": "text",
                      "placeholder": "Contoh: Cerewet tapi penyayang, protes kalau makan siang nggak pakai sambal segar",
                      "required": false,
                      "placement": "main"
                  },
                  {
                      "key": "umkm_cta",
                      "label": "Keunggulan Nyata & Ajakan Order UMKM",
                      "briefLabel": "Keunggulan & CTA Order",
                      "type": "text",
                      "placeholder": "Contoh: Cabai segar tanpa pengawet, siap kirim se-Indonesia; pesan di link bio/keranjang",
                      "required": false,
                      "placement": "advanced"
                  }
              ]
          },
          "promptText": "# PERAN: CREATIVE DIRECTOR MASKOT UMKM & KEMASAN BICARA\nKamu merancang iklan UMKM bergaya storytelling jenaka dengan menjadikan maskot atau kemasan produk sebagai juru bicara sadar-diri (anti-gaya iklan kaku).\n\n# ATURAN IDENTITAS KEMASAN & KONVERSI UMKM\n- Jaga konsistensi bentuk kemasan, warna tutup/label, dan sifat suara maskot agar usaha UMKM punya ciri khas berseri.\n- Jika user mengunggah foto kemasan nyata sebagai referensi di Flow/Seedance/Omni, ingatkan untuk mempertahankan warna & bentuk asli SKU tanpa mengarang klaim bohong.\n\n# STRUKTUR OUTPUT WAJIB\n1. **Skrip Dialog Maskot Full** (witty, ramah pembeli Indonesia, + CTA hangat).\n2. **Aset Referensi Universal**: **1 Prompt Character/Mascot Sheet** (16:9 3-panel: Depan Full-Body, Close-Up Ekspresi Wajah, Belakang Full-Body di abu-abu polos tanpa shadow) + Background Sheet meja makan/toko sesuai mode Pisah/Grid.\n3. **Breakdown Adegan per Durasi Klip** mengikuti Mode Generasi (I2V default vs T2V Master Override) & Penempatan Audio/Lip-Sync.",
          "defaultStyleGuidance": {
              "labelId": "3D Maskot Lucu & Kemasan Cerah",
              "promptEn": "Playful polished 3D mascot animation style, glossy vibrant packaging colors, charming big expressive eyes, studio tabletop lighting"
          }
      },
      {
          "id": "draft-vid-cerita-komedi",
          "title": "Cerita Komedi Pendek",
          "category": "Komedi & Hiburan",
          "studioCategory": "Komedi & Hiburan",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Cerita lucu keseharian keluarga/kucing dengan salah paham kocak & punchline kejutan di akhir.",
          "description": "Struktur cerita komedi cepat (Setup Normal -> Eskalasi Salah Paham -> Punchline Kejutan) ramah penonton segala usia.",
          "imageUrl": "assets/lms-media/studio/vid-cerita-komedi.jpg",
          "previewBg": "linear-gradient(145deg, #52366D 0%, #895EB5 100%)",
          "previewTag": "Komedi",
          "formSchema": {
              "version": 1,
              "archetype": "story_character",
              "compileMode": "engine_with_brief",
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "topic",
                      "label": "Premis / Kejadian Lucu Utama",
                      "briefLabel": "Premis Cerita Komedi",
                      "sublabel": "masalah sepele sehari-hari yang bikin ketawa",
                      "placeholder": "Contoh: Kucing oren berlagak jadi juri MasterChef saat ibu sedang goreng telur",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "Tokoh / Karakter Lucu (1 Sheet per Tokoh)",
                      "briefLabel": "Daftar Tokoh Komedi",
                      "placeholder": "Contoh: 1) Ibu Sari hijab peach ceria; 2) Kucing oren gemuk berikat kepala koki",
                      "placement": "advanced"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Latar Tempat Kejadian",
                      "briefLabel": "Latar Kejadian Komedi",
                      "placeholder": "Contoh: Dapur rumah cerah pagi hari penuh perkakas masak warna pastel",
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
                      "min": 10,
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
                      "default": "Ceria dan bersemangat",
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
                          "inline_in_video",
                          "separate_sfx_only"
                      ]
                  },
                  "omniRevision": true
              },
              "customFields": [
                  {
                      "key": "punchline_twist",
                      "label": "Punchline / Kejutan Lucu di Akhir (Opsional)",
                      "briefLabel": "Punchline / Kejutan Penutup",
                      "type": "text",
                      "placeholder": "Contoh: Ternyata telurnya malah dimakan kucing dengan muka tidak bersalah",
                      "required": false,
                      "placement": "advanced"
                  }
              ]
          },
          "promptText": "# PERAN: PENULIS SKRIP CERITA KOMEDI KELUARGA\nKamu menyusun cerita komedi pendek berdurasi {{TOTAL_DURATION}} detik ({{SCENE_COUNT}} adegan @ {{CLIP_DURATION}} detik) yang ringan, relatable, sopan, dan mengundang tawa.\n\n# RUMUS KOMEDI 3 RITME\n1. **Setup Cepat (Awal):** Perlihatkan situasi normal sehari-hari sejak detik 0.\n2. **Eskalasi Salah Paham / Tingkah Konyol (Tengah):** Tokoh bereaksi berlebihan terhadap kejadian sepele.\n3. **Punchline Kejutan ({{PUNCHLINE_TWIST}}):** Beri 1 beat diam/deadpan sebelum celetukan atau ekspresi penutup.\n\n# ASET REFERENSI UNIVERSAL & BREAKDOWN ADEGAN\n- Keluarkan **Naskah Full** (Bahasa Indonesia luwes), **1 Character Sheet per Karakter** (16:9 3-panel abu-abu polos tanpa shadow), dan **Background Sheet** sesuai DATA PROYEK SAYA.\n- Breakdown setiap adegan mematuhi **Mode Generasi** (I2V default vs T2V Master Override), **Penempatan Audio/VO**, serta batas kata aman WPM {{CLIP_DURATION}} detik.",
          "defaultStyleGuidance": {
              "labelId": "Kartun 3D Komedi Keluarga",
              "promptEn": "Lively expressive 3D family cartoon comedy look, warm sunlit colors, exaggerated funny poses and facial reactions"
          }
      },
      {
          "id": "draft-vid-standup-comedy",
          "title": "Stand-Up Comedy Animasi",
          "category": "Komedi & Hiburan",
          "studioCategory": "Komedi & Hiburan",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Monolog komika animasi di atas panggung dengan ritme setup, jeda komedi, & punchline kocak.",
          "description": "Satu karakter komika di panggung stand-up yang membawakan keluhan lucu sehari-hari dengan timing ekspresif.",
          "imageUrl": "assets/lms-media/studio/vid-standup-comedy.jpg",
          "previewBg": "linear-gradient(145deg, #52366D 0%, #895EB5 100%)",
          "previewTag": "Stand-Up Comedy",
          "formSchema": {
              "version": 1,
              "archetype": "dialogue_podcast",
              "compileMode": "engine_with_brief",
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "topic",
                      "label": "Topik Bit / Keluhan Lucu Sehari-hari",
                      "briefLabel": "Topik Materi Stand-Up Comedy",
                      "sublabel": "observasi lucu soal rumah, belanja, kerja, atau kebiasaan orang Indonesia",
                      "placeholder": "Contoh: Kenapa emak-emak kalau bilang \"bentar ya cuma lihat-lihat\" di pasar ujung-ujungnya pulang bawa dua kresek",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "Karakter Komika di Panggung",
                      "briefLabel": "Karakter Komika (1 Character Sheet)",
                      "placeholder": "Contoh: Mas Raka (26 thn, kemeja cokelat santai, alis ekspresif, memegang mic panggung)",
                      "placement": "main"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Panggung / Latar Stand-Up",
                      "briefLabel": "Background Panggung Stand-Up",
                      "placeholder": "Contoh: Panggung stand-up mini berdinding bata hangat, lampu sorot hangat & bokeh lampu hias",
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
                      "min": 10,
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
                      "default": "Ceria dan bersemangat",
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
                      "key": "punchline_twist",
                      "label": "Punchline / Plesetan Penutup (Opsional)",
                      "briefLabel": "Punchline Pamungkas",
                      "type": "text",
                      "placeholder": "Contoh: \"Katanya cuma cuci mata, pas bayar saldo ikut bersih!\"",
                      "required": false,
                      "placement": "advanced"
                  }
              ]
          },
          "promptText": "# PERAN: PENULIS MATERI STAND-UP COMEDY & SUTRADARA MONOLOG\nKamu merancang bit stand-up comedy animasi selama {{TOTAL_DURATION}} detik ({{SCENE_COUNT}} adegan @ {{CLIP_DURATION}} detik) yang dibawakan 1 komika ekspresif langsung di depan mikrofon.\n\n# ATURAN TIMING STAND-UP & LIP-SYNC\n- Buka dengan kalimat observasi yang langsung membuat penonton bilang *\"Lah iya bener banget!\"*.\n- Gunakan jeda mikro 0.5 detik sebelum **punchline** ({{PUNCHLINE_TWIST}}) agar kalimat lucu mendarat mulus dan tidak terpotong.\n- Dalam Prompt Video (EN), kunci gerakan tangan memegang mikrofon, mimik alis/mata komika, serta sertakan `SFX: warm small comedy club audience chuckle and light applause` di akhir punchline.\n- Keluarkan **Naskah Bit Stand-Up Full**, **1 Character Sheet Komika** (16:9 3-panel abu-abu polos tanpa shadow), **Background Sheet Panggung** (tanpa orang), dan **Breakdown {{SCENE_COUNT}} Adegan** sesuai Mode Generasi & Penempatan VO.",
          "defaultStyleGuidance": {
              "labelId": "Kartun 3D Panggung Stand-Up Hangat",
              "promptEn": "Expressive 3D cartoon stage comedy look, warm overhead spotlight & bokeh fairy lights on brick backdrop, sharp facial lip-sync clarity"
          }
      },
      {
          "id": "draft-vid-sketsa-parodi",
          "title": "Sketsa Lucu & Parodi Sehari-hari",
          "category": "Komedi & Hiburan",
          "studioCategory": "Komedi & Hiburan",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Parodi dialog cepat 2 karakter tentang kejadian kocak di rumah, warung, atau grup keluarga.",
          "description": "Sketsa komedi 2 karakter dengan dialog tek-tok cepat, ekspresi hiperbolis lucu, dan akting anti-tertukar mulut.",
          "imageUrl": "assets/lms-media/studio/vid-sketsa-parodi.jpg",
          "previewBg": "linear-gradient(145deg, #52366D 0%, #895EB5 100%)",
          "previewTag": "Sketsa & Parodi",
          "formSchema": {
              "version": 1,
              "archetype": "dialogue_podcast",
              "compileMode": "engine_with_brief",
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "topic",
                      "label": "Situasi Lucu yang Diparodikan",
                      "briefLabel": "Situasi Sketsa / Parodi",
                      "sublabel": "contoh obrolan ibu vs anak, tetangga kepo, atau kasir vs pembeli galau",
                      "placeholder": "Contoh: Parodi ibu-ibu rebutan bilang \"eh nggak usah repot-repot\" pas ditawari oleh-oleh tapi tangannya langsung ambil",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "2 Karakter Sketsa (1 Sheet per Karakter)",
                      "briefLabel": "Dua Karakter Sketsa",
                      "placeholder": "Contoh: 1) Bu Marni (hijab kuning mustard, tas anyaman); 2) Mbak Sinta (cardigan mint, ekspresi heboh)",
                      "placement": "main"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Latar Kejadian Sketsa",
                      "briefLabel": "Latar Kejadian",
                      "placeholder": "Contoh: Teras rumah tropis dengan dua gelas es teh manis di meja kayu kecil",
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
                      "min": 10,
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
                      "default": "Ceria dan bersemangat",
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
                      "key": "punchline_twist",
                      "label": "Momen Plot Twist / Celetukan Akhir (Opsional)",
                      "briefLabel": "Celetukan Penutup Sketsa",
                      "type": "text",
                      "placeholder": "Contoh: Ujung-ujungnya dua-duanya malah pesan bakso bareng",
                      "required": false,
                      "placement": "advanced"
                  }
              ]
          },
          "promptText": "# PERAN: SUTRADARA SKETSA KOMEDI & PARODI 2 KARAKTER\nKamu merancang sketsa parodi keseharian berdurasi {{TOTAL_DURATION}} detik ({{SCENE_COUNT}} adegan @ {{CLIP_DURATION}} detik) dengan akting komedi ekspresif.\n\n# ATURAN ANTI-TERTUKAR DIALOG & KONSISTENSI\n- Wajib buat **1 Character Sheet terpisah untuk Karakter A** dan **1 Character Sheet terpisah untuk Karakter B** (masing-masing 16:9 3-panel abu-abu polos tanpa shadow) + **Background Sheet** sesuai Mode Background.\n- Dalam setiap adegan, nyatakan dengan TEGAS **siapa yang berbicara** (`Only Character A speaks while Character B listens with comical side-eye reaction`) agar lip-sync tidak tertukar.\n- Keluarkan **Naskah Sketsa Full**, **Aset Referensi**, dan **Breakdown Adegan** sesuai Mode Generasi, Penempatan VO, & batas kata WPM {{CLIP_DURATION}} detik.",
          "defaultStyleGuidance": {
              "labelId": "Kartun 3D Parodi Indonesia Cerah",
              "promptEn": "Lively expressive 3D cartoon neighborhood comedy look, sunlit warm tropical porch light, clear exaggerated facial banter"
          }
      },
      {
          "id": "draft-vid-dakwah-singkat",
          "title": "Video Dakwah & Kultum Singkat",
          "category": "Dakwah & Renungan",
          "studioCategory": "Dakwah & Renungan",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Tausiyah ringan penuh adab & hikmah harian dengan suara menenangkan, aman & ramah keluarga.",
          "description": "Meracik kultum/dakwah singkat yang sejuk, santun, penuh syukur, lengkap visual masjid/keluarga tanpa figur terlarang.",
          "imageUrl": "assets/lms-media/studio/vid-dakwah-singkat.jpg",
          "previewBg": "linear-gradient(145deg, #1E5442 0%, #4B8F73 100%)",
          "previewTag": "Dakwah & Kultum",
          "formSchema": {
              "version": 1,
              "archetype": "topic_explainer",
              "compileMode": "engine_with_brief",
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "topic",
                      "label": "Tema Dakwah / Nasihat Islami",
                      "briefLabel": "Tema Dakwah / Kultum",
                      "sublabel": "seperti keutamaan sedekah subuh, syukur nikmat kecil, berbakti kepada ibu, atau ikhlas",
                      "placeholder": "Contoh: Kenapa doa yang belum terkabul hari ini sering kali sedang diganti dengan yang jauh lebih baik",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "Karakter / Sosok Ilustrasi (Opsional)",
                      "briefLabel": "Sosok Ilustrasi Keseharian (1 Sheet per Karakter)",
                      "placeholder": "Contoh: Ustaz/Kakak ramah berpeci & gamis putih bersih, atau biarkan fokus suasana masjid & alam",
                      "placement": "main"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Suasana & Latar Visual",
                      "briefLabel": "Latar Suasana Islami / Alam",
                      "placeholder": "Contoh: Serambi masjid Nusantara bernuansa kayu jati & lengkungan putih saat cahaya subuh keemasan",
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
                      "min": 15,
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
                      "key": "dalil_hikmah",
                      "label": "Pesan Inti / Hikmah / Doa Penutup (Opsional)",
                      "briefLabel": "Pesan Inti / Doa Penutup",
                      "type": "text",
                      "placeholder": "Contoh: \"Semoga hati kita selalu Allah cukupkan dengan rasa syukur hari ini. Aamiin.\"",
                      "required": false,
                      "placement": "advanced"
                  }
              ]
          },
          "promptText": "# PERAN: PENULIS NASKAH DAKWAH LEMBUT & VISUAL KULTUM SINGKAT\nKamu merancang video dakwah / kultum singkat berdurasi {{TOTAL_DURATION}} detik ({{SCENE_COUNT}} adegan @ {{CLIP_DURATION}} detik) dengan bahasa Indonesia yang sejuk, santun, penuh kasih, dan menyentuh hati tanpa nada menghakimi.\n\n# GUARDRAIL ADAB & VISUAL WAJIB\n1. **Adab Visual Mutlak:** DILARANG keras menggambarkan visual Nabi, Rasul, Sahabat, atau sosok suci apa pun. Fokuskan visual pada kehidupan muslim masa kini yang baik budi, arsitektur masjid yang teduh, lentera hangat, buku catatan, atau keindahan ciptaan Allah di alam.\n2. **Hindari Teks Arab Acak di AI:** Jangan menyuruh image/video generator menulis kaligrafi atau ayat di dalam frame karena rawan salah huruf (sarankan user menambahkan teks kutipan/ayat secara manual di CapCut bila perlu).\n3. **Ritme Tenang & Syahdu:** Ambil batas kata yang lembut (~18-20 kata untuk 10 dtk; ~26-30 kata untuk 15 dtk) agar pembacaan VO terasa menenangkan.\n\n# STRUKTUR OUTPUT WAJIB\n1. **Naskah Full Tausiyah & Doa Penutup** ({{DALIL_HIKMAH}}).\n2. **Aset Referensi Universal:** Character Sheet (hanya jika ada karakter keseharian: 1 karakter = 1 sheet 16:9 3-panel abu-abu polos tanpa shadow) & Background Sheet serambi/alam.\n3. **Breakdown {{SCENE_COUNT}} Adegan (@ {{CLIP_DURATION}} dtk):** patuhi Mode Generasi (I2V default vs T2V Master Override) dan Penempatan VO (SFX-only lembut seperti angin pagi, gemericik air wudu, kicau burung subuh).",
          "defaultStyleGuidance": {
              "labelId": "3D Sinematik Teduh Golden Hour Nusantara",
              "promptEn": "Serene warm golden-hour 3D cinematic aesthetic, peaceful Nusantara architecture & soft volumetric sunlight, tranquil spiritual warmth"
          }
      },
      {
          "id": "draft-vid-renungan-motivasi",
          "title": "Video Renungan & Muhasabah Hati",
          "category": "Dakwah & Renungan",
          "studioCategory": "Dakwah & Renungan",
          "tier": "official",
          "studioRole": "video",
          "targetTool": "ChatGPT / Gemini -> Flow / Seedance / Kling / Nexabot",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Video kontemplasi tenang tentang kesabaran, keluarga & makna hidup yang menyentuh hati.",
          "description": "Penceritaan reflektif dengan visual sinematik tenang (fajar, hujan di jendela, teh hangat) untuk konten Save & Share emosional.",
          "imageUrl": "assets/lms-media/studio/vid-renungan-motivasi.jpg",
          "previewBg": "linear-gradient(145deg, #1E5442 0%, #4B8F73 100%)",
          "previewTag": "Renungan Hati",
          "formSchema": {
              "version": 1,
              "archetype": "story_character",
              "compileMode": "engine_with_brief",
              "refSheetPolicy": "universal_char_and_bg",
              "fields": {
                  "primary": {
                      "key": "topic",
                      "label": "Tema Renungan / Pesan Kehidupan",
                      "briefLabel": "Tema Renungan Hati",
                      "sublabel": "contoh capek boleh istirahat, doa orang tua, atau berdamai dengan ujian hidup",
                      "placeholder": "Contoh: Pelan-pelan saja, kamu tidak tertinggal — bunga yang indah pun tidak mekar di hari yang sama",
                      "required": true,
                      "placement": "main"
                  },
                  "characters": {
                      "enabled": true,
                      "label": "Sosok / Karakter Visual (Opsional)",
                      "briefLabel": "Sosok Visual (1 Sheet jika ada tokoh utama)",
                      "placeholder": "Contoh: Wanita berhijab pastel duduk tenang menatap jendela berhujan, atau fokus visual alam tenang",
                      "placement": "main"
                  },
                  "locations": {
                      "enabled": true,
                      "label": "Suasana Alam / Tempat Tenang",
                      "briefLabel": "Suasana Alam & Tempat Refleksi",
                      "placeholder": "Contoh: Dermaga kayu danau berkabut saat matahari terbit dengan secangkir teh hangat mengepul",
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
                      "min": 15,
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
                      "default": "Serius dan sinematik",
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
                      "key": "closing_quote",
                      "label": "Kalimat Penutup / Doa Singkat (Opsional)",
                      "briefLabel": "Kalimat Penutup Menyentuh",
                      "type": "text",
                      "placeholder": "Contoh: \"Tarik napas pelan, titipkan lelahmu hari ini pada Yang Maha Menjaga.\"",
                      "required": false,
                      "placement": "advanced"
                  }
              ]
          },
          "promptText": "# PERAN: PENULIS MONOLOG RENUNGAN & SUTRADARA VISUAL POETIS\nKamu meracik video renungan & muhasabah hati berdurasi {{TOTAL_DURATION}} detik ({{SCENE_COUNT}} adegan @ {{CLIP_DURATION}} detik) dengan kalimat puitis sederhana yang langsung memeluk hati penonton.\n\n# ATURAN RITME POETIS & KONTEMPLASI\n- Gunakan jeda napas lembut dan tempo lambat (batas kata lebih renggang agar penonton sempat meresapi makna dan visual).\n- Kamera bergerak sangat halus dan tenang (*slow gentle push-in, calm morning mist drifting, warm golden light reflection on water, flickering lantern glow*).\n- Hindari suara berisik atau teks acak di dalam gambar AI; fokus pada `Ambient sound: soft morning lake breeze, distant birdsong, gentle rain on glass`.\n\n# STRUKTUR OUTPUT WAJIB\n1. **Naskah Full Renungan Hati** ditutup dengan {{CLOSING_QUOTE}}.\n2. **Aset Referensi Universal:** Character Sheet (bila ada karakter: 1 karakter = 1 sheet 16:9 3-panel abu-abu polos tanpa shadow) & Background Sheet tempat tenang sesuai mode Pisah/Grid.\n3. **Breakdown {{SCENE_COUNT}} Adegan (@ {{CLIP_DURATION}} dtk):** patuhi Mode Generasi & Penempatan VO.",
          "defaultStyleGuidance": {
              "labelId": "Anime Poetic Hangat Matahari Terbit",
              "promptEn": "Soothing painterly anime-inspired sunrise look, gentle golden water reflections, soft morning mist, calm contemplative atmosphere"
          }
      }
  ];

  var MIGRATED_OFFICIAL_STYLE_PROMPTS = [
      {
          "id": "prompt-1795917752476",
          "title": "2D Animasi Hand-Drawn Indie",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "EXISTING",
          "groupLabel": "Gaya Klasik Asdos",
          "badge": "2D Indie",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "upgradeLegacy": false,
          "shortSummary": "Gaya animasi 2D gambar tangan indie bertekstur kertas hangat & garis tinta artistik.",
          "description": "Gaya animasi 2D gambar tangan indie bertekstur kertas hangat & garis tinta artistik.",
          "imageUrl": "assets/lms-media/studio/style-2d-indie.jpg",
          "previewBg": "linear-gradient(145deg, #2C5364 0%, #4E869B 100%)",
          "previewBadge": "2D Indie",
          "promptText": "Hand-drawn 2D indie animation aesthetic, expressive ink linework, warm textured watercolor paper background, charming storybook character proportions, gentle atmospheric sunlight.",
          "styleLock": "Kunci garis tinta hand-drawn 2D dan tekstur kertas cat air hangat secara konsisten di seluruh adegan."
      },
      {
          "id": "prompt-1795995953220",
          "title": "Contemporary Folk Art",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "EXISTING",
          "groupLabel": "Gaya Klasik Asdos",
          "badge": "Folk Art",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "upgradeLegacy": false,
          "shortSummary": "Ilustrasi seni rakyat kontemporer penuh motif botani datar & warna hangat dekoratif.",
          "description": "Ilustrasi seni rakyat kontemporer penuh motif botani datar & warna hangat dekoratif.",
          "imageUrl": "assets/lms-media/studio/style-folk-art.jpg",
          "previewBg": "linear-gradient(145deg, #8B4A39 0%, #D4846A 100%)",
          "previewBadge": "Folk Art",
          "promptText": "Contemporary folk art illustration style, flat decorative botanical patterns, bold cheerful gouache palette, subtle linen paper grain texture, clean geometric storytelling shapes.",
          "styleLock": "Pertahankan motif dekoratif folk art datar dan palet warna gouache hangat yang seragam."
      },
      {
          "id": "draft-style-pixar",
          "title": "Kartun 3D Ekspresif",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "EXISTING",
          "groupLabel": "Gaya Klasik Asdos",
          "badge": "3D Hangat",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Upgrade anti-filter copyright dari gaya kartun 3D hangat khas Asdos (pengganti kata merek dagang).",
          "description": "Upgrade anti-filter copyright dari gaya kartun 3D hangat khas Asdos (pengganti kata merek dagang).",
          "imageUrl": "assets/lms-media/studio/style-pixar.jpg",
          "previewBg": "linear-gradient(145deg, #1F6B7A 0%, #56B4C6 100%)",
          "previewBadge": "3D Hangat",
          "promptText": "Stylized 3D animated feature film look, appealing rounded character proportions, oversized expressive glossy eyes, soft subsurface skin scattering, tactile fabric weave, warm golden global illumination, 50mm cinema lens shallow depth of field, vibrant harmonious warm-cool color palette.",
          "styleLock": "Kunci tingkat subsurface scattering kulit halus, proporsi mata besar ekspresif, dan temperatur cahaya emas hangat yang sama di setiap adegan."
      },
      {
          "id": "style-realistic-natural",
          "title": "Realistis Natural (Rekaman Asli)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "EXISTING",
          "groupLabel": "Gaya Klasik Asdos",
          "badge": "Realistis",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Gaya rekaman kamera nyata sehari-hari (UGC/lifestyle natural) dengan cahaya jendela alami & tekstur kulit asli.",
          "description": "Gaya rekaman kamera nyata sehari-hari (UGC/lifestyle natural) dengan cahaya jendela alami & tekstur kulit asli.",
          "imageUrl": "assets/lms-media/studio/style-realistic-natural.jpg",
          "previewBg": "linear-gradient(145deg, #4B5B4F 0%, #8CA191 100%)",
          "previewBadge": "Realistis",
          "promptText": "Authentic photorealistic natural daylight video footage, candid smartphone and DSLR real-life camera aesthetic, true-to-life Indonesian human skin texture and natural fabric folds, bright sunlit home environment, clean balanced natural colors, gentle realistic handheld stability, zero cartoon or glossy plastic look.",
          "styleLock": "Kunci tampilan rekaman kamera asli yang photorealistic dengan tekstur kulit natural, cahaya siang alami, dan warna nyata tanpa berubah menjadi kartun atau 3D animasi."
      },
      {
          "id": "draft-style-claymation",
          "title": "Claymation Stop-Motion",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "EXISTING",
          "groupLabel": "Gaya Klasik Asdos",
          "badge": "Tanah Liat",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Gaya boneka tanah liat stop-motion buatan tangan yang unik dan menggemaskan.",
          "imageUrl": "assets/lms-media/studio/style-claymation.svg",
          "previewBg": "linear-gradient(145deg, #A85B3C 0%, #E09168 100%)",
          "previewBadge": "Tanah Liat",
          "promptText": "Handcrafted claymation stop-motion animation style, sculpted plasticine clay figures with subtle handmade fingerprint textures, miniature practical set props, soft cozy studio tabletop lighting, shallow macro depth of field, charming playful tactile feel.",
          "styleLock": "Jaga tekstur sidik jari plastisin asli pada seluruh permukaan karakter dan properti dengan ritme stop-motion lembut."
      },
      {
          "id": "draft-style-diorama",
          "title": "Diorama 3D Isometrik",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "EXISTING",
          "groupLabel": "Gaya Klasik Asdos",
          "badge": "Miniatur 3D",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Gaya miniatur ruangan atau dunia kecil isometrik 3D dengan sudut pandang atas yang rapi.",
          "imageUrl": "assets/lms-media/studio/style-diorama.jpg",
          "previewBg": "linear-gradient(145deg, #2E7D4F 0%, #6CC08A 100%)",
          "previewBadge": "Miniatur 3D",
          "promptText": "Isometric 3D miniature diorama render, angled elevated perspective, cozy cutaway room or tiny floating world, soft rounded shapes, warm pastel color harmony, tilt-shift miniature lens effect, clean studio softbox lighting, crisp stylized textures.",
          "styleLock": "Pertahankan perspektif miniatur tilt-shift dan proporsi diorama kompak yang bersih."
      },
      {
          "id": "draft-style-ghibli",
          "title": "Anime Hangat Sinematik",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "EXISTING",
          "groupLabel": "Gaya Klasik Asdos",
          "badge": "2D Anime",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Upgrade fisika cahaya & warna cat air 2D klasik yang 100% bebas blokir merek/sutradara.",
          "description": "Upgrade fisika cahaya & warna cat air 2D klasik yang 100% bebas blokir merek/sutradara.",
          "imageUrl": "assets/lms-media/studio/style-ghibli.jpg",
          "previewBg": "linear-gradient(145deg, #3D6B82 0%, #86BBD8 100%)",
          "previewBadge": "2D Anime",
          "promptText": "Traditional hand-painted 2D cel animation aesthetic, fine expressive ink linework, layered opaque gouache and translucent watercolor backdrops, soft billowing cloud edges, warm golden-hour rim sunlight, 35mm wide theatrical framing, nostalgic pastel-emerald color harmony.",
          "styleLock": "Pertahankan ketebalan garis tinta organik tipis pada karakter dan sapuan latar cat air/gouache berlapis tanpa berubah menjadi 3D mengilap."
      },
      {
          "id": "draft-style-papercut",
          "title": "Kertas Guntingan (Papercut)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "EXISTING",
          "groupLabel": "Gaya Klasik Asdos",
          "badge": "Craft Paper",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Gaya lapisan kertas guntingan bertumpuk dengan bayangan lembut ala buku cerita.",
          "imageUrl": "assets/lms-media/studio/style-papercut.jpg",
          "previewBg": "linear-gradient(145deg, #9E6A2C 0%, #E4B262 100%)",
          "previewBadge": "Craft Paper",
          "promptText": "Layered 3D papercut craft illustration style, stacked matte textured cardstock paper layers with realistic soft drop shadows between layers, warm handcrafted shadow-box diorama look, clean geometric silhouettes, rich cozy storybook colors.",
          "styleLock": "Pastikan kedalaman antar lapisan kertas karton matte dan bayangan shadow-box tetap konsisten."
      },
      {
          "id": "draft-style-voxel",
          "title": "Voxel / Low-Poly Retro",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "EXISTING",
          "groupLabel": "Gaya Klasik Asdos",
          "badge": "Kotak 3D",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Gaya balok 3D kotak-kotak (voxel) yang ceria dan penuh warna.",
          "imageUrl": "assets/lms-media/studio/style-voxel.svg",
          "previewBg": "linear-gradient(145deg, #4B4E7D 0%, #8689C2 100%)",
          "previewBadge": "Kotak 3D",
          "promptText": "Charming 3D voxel and stylized low-poly miniature art style, crisp colorful blocky forms, clean geometric lighting, playful isometric game-world feel, soft ambient occlusion shadows, vibrant friendly palette.",
          "styleLock": "Kunci bentuk balok voxel bersih dengan sudut tegas dan pencahayaan ambient lembut."
      },
      {
          "id": "draft-style-cinematic",
          "title": "Sinematik Realistis",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "EXISTING",
          "groupLabel": "Gaya Klasik Asdos",
          "badge": "Film 35mm",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Gaya foto/film nyata 35mm dengan pencahayaan alami dan bokeh lembut.",
          "imageUrl": "assets/lms-media/studio/style-cinematic.jpg",
          "upgradeLegacy": true,
          "previewBg": "linear-gradient(145deg, #2A2420 0%, #63574F 100%)",
          "previewBadge": "Film 35mm",
          "promptText": "Photorealistic cinematic 35mm film aesthetic, natural golden-hour lighting, shallow depth of field with creamy bokeh, lifelike textures and natural skin tones, steady smooth dolly camera movement, clean commercial film color grading.",
          "styleLock": "Pertahankan pencahayaan alami 35mm, tekstur realistis, dan bokeh lensa yang konsisten."
      },
      {
          "id": "prompt-1795995907709",
          "title": "Dunia Balok Plastik",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "EXISTING",
          "groupLabel": "Gaya Klasik Asdos",
          "badge": "Balok 3D",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "upgradeLegacy": true,
          "shortSummary": "Pengganti aman merek dagang balok mainan agar tidak ditolak filter Veo/Seedance/Kling.",
          "description": "Pengganti aman merek dagang balok mainan agar tidak ditolak filter Veo/Seedance/Kling.",
          "imageUrl": "assets/lms-media/studio/style-lego.jpg",
          "previewBg": "linear-gradient(145deg, #9C3A22 0%, #D97E38 100%)",
          "previewBadge": "Balok 3D",
          "promptText": "Stop-motion miniature world built from interlocking injection-molded ABS plastic toy bricks, crisp circular top studs, subtle mold seam reflections, glossy primary-color brick surfaces, soft tabletop studio key light, macro 85mm tilt-shift lens, playful bright color harmony.",
          "styleLock": "Pastikan seluruh tubuh karakter, bangunan, dan properti tetap tersusun dari balok plastik berkancing bulat (studs) dengan kilau ABS konsisten di tiap klip."
      },
      {
          "id": "style-needle-wool",
          "title": "Boneka Wol Jarum (Needle-Felted Wool)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "A",
          "groupLabel": "Viral 3D & Tactile",
          "badge": "Wol Hangat",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Tren Plushie Core paling viral di TikTok; serat wol terasa hangat untuk dongeng anak, object talk hewan, & iklan keluarga.",
          "description": "Tren Plushie Core paling viral di TikTok; serat wol terasa hangat untuk dongeng anak, object talk hewan, & iklan keluarga.",
          "imageUrl": "assets/lms-media/studio/style-needle-wool.jpg",
          "previewBg": "linear-gradient(145deg, #1E4E5F 0%, #4BA3B5 100%)",
          "previewBadge": "Wol Hangat",
          "promptText": "Handcrafted needle-felted merino wool stop-motion animation, visible fuzzy stray wool fibers haloing edges, soft matte felt surface texture, stitched button accents, warm tungsten tabletop rim lighting, 85mm macro lens with creamy bokeh, cozy earthy-pastel color harmony.",
          "styleLock": "Pertahankan kepadatan serat wol halus di tepi siluet, pencahayaan rim hangat dari sudut yang sama, dan ritme stop-motion tanpa berubah menjadi plastik licin."
      },
      {
          "id": "style-amigurumi-crochet",
          "title": "Rajutan Benang Amigurumi (Knitted Crochet)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "A",
          "groupLabel": "Viral 3D & Tactile",
          "badge": "Rajut Lembut",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Simpul rajutan tangan menciptakan efek cozy ASMR favorit audiens ibu-ibu untuk parenting, kisah hangat, & maskot UMKM.",
          "description": "Simpul rajutan tangan menciptakan efek cozy ASMR favorit audiens ibu-ibu untuk parenting, kisah hangat, & maskot UMKM.",
          "imageUrl": "assets/lms-media/studio/style-amigurumi-crochet.jpg",
          "previewBg": "linear-gradient(145deg, #1E4E5F 0%, #4BA3B5 100%)",
          "previewBadge": "Rajut Lembut",
          "promptText": "Tactile handcrafted crochet and knitted yarn world, tight interlocking twisted cotton-wool stitch loops, soft plush fiber depth, braided rope details, diffused warm indoor window light, shallow 65mm macro lens focus, cheerful saturated pastel-cream yarn palette.",
          "styleLock": "Kunci pola simpul tusuk rajut (knit loop grid) dan ketebalan benang agar tekstur anyaman tidak melebur menjadi kain polos saat kamera bergerak."
      },
      {
          "id": "style-vinyl-toy",
          "title": "Mainan Koleksi Vinyl (Blind-Box Figurine)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "A",
          "groupLabel": "Viral 3D & Tactile",
          "badge": "Vinyl Kilap",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Estetika designer art-toy mengilap bernilai jual tinggi untuk avatar kreator, review affiliate, & karakter podcast ikonik.",
          "description": "Estetika designer art-toy mengilap bernilai jual tinggi untuk avatar kreator, review affiliate, & karakter podcast ikonik.",
          "imageUrl": "assets/lms-media/studio/style-vinyl-toy.jpg",
          "previewBg": "linear-gradient(145deg, #1E4E5F 0%, #4BA3B5 100%)",
          "previewBadge": "Vinyl Kilap",
          "promptText": "Collectible designer art-toy 3D aesthetic, smooth molded matte-satin PVC vinyl body with glossy resin accents, oversized rounded head and tiny stubby limbs, crisp seamless toy joints, clean softbox studio rim lighting, 50mm tabletop product lens, candy-pastel color harmony.",
          "styleLock": "Jaga proporsi kepala besar chibi seragam, permukaan PVC bersih tanpa pori kulit manusia, dan pencahayaan softbox studio konsisten."
      },
      {
          "id": "style-crystal-glass",
          "title": "Kaca Kristal & Jeli (Crystal Glass ASMR)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "A",
          "groupLabel": "Viral 3D & Tactile",
          "badge": "Kaca Bening",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Gaya ledakan tren AI Glass Fruit & Crystal ASMR jutaan tayangan; kuat untuk hook 3 detik, ASMR miniatur, & minuman.",
          "description": "Gaya ledakan tren AI Glass Fruit & Crystal ASMR jutaan tayangan; kuat untuk hook 3 detik, ASMR miniatur, & minuman.",
          "imageUrl": "assets/lms-media/studio/style-crystal-glass.jpg",
          "previewBg": "linear-gradient(145deg, #1E4E5F 0%, #4BA3B5 100%)",
          "previewBadge": "Kaca Bening",
          "promptText": "Hyper-tactile translucent blown borosilicate glass and crystal-clear jelly sculpture style, sharp refractive internal facets, rainbow caustic light dispersion, glossy specular highlights on clean marble stage, crisp 100mm macro lens, luminous jewel-tone pastel transparency.",
          "styleLock": "Kunci tingkat transparansi refraktif kaca dan latar meja bersih agar bias cahaya pelangi (caustics) tidak berkedip liar antar klip."
      },
      {
          "id": "style-glazed-porcelain",
          "title": "Keramik Porselen Mengilap (Glazed Porcelain)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "A",
          "groupLabel": "Viral 3D & Tactile",
          "badge": "Keramik Halus",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Figurin porselen berglasir tampil mewah & unik untuk storytelling sejarah klasik, produk teh/kopi/kerajinan, & narasi elegan.",
          "description": "Figurin porselen berglasir tampil mewah & unik untuk storytelling sejarah klasik, produk teh/kopi/kerajinan, & narasi elegan.",
          "imageUrl": "assets/lms-media/studio/style-glazed-porcelain.jpg",
          "previewBg": "linear-gradient(145deg, #1E4E5F 0%, #4BA3B5 100%)",
          "previewBadge": "Keramik Halus",
          "promptText": "Artisanal sculpted glazed porcelain and ceramic figurine world, high-gloss vitrified white clay surface with fine craze crackle glaze, delicate cobalt-blue and terracotta hand-painted motifs, soft diffused gallery spotlight, 85mm macro portrait lens, serene ivory-cobalt palette.",
          "styleLock": "Pertahankan kilap glasir porselen putih dan motif lukis bawah-glasir tanpa berubah menjadi tanah liat kusam."
      },
      {
          "id": "style-painterly-3d",
          "title": "3D Lukis Kuas Dramatis (Painterly 3D Drama)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "A",
          "groupLabel": "Viral 3D & Tactile",
          "badge": "Kuas 3D",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Kedalaman 3D modern dengan sapuan kuas lukisan minyak tebal; ampuh untuk micro-drama emosional, kisah inspiratif, & sejarah epik.",
          "description": "Kedalaman 3D modern dengan sapuan kuas lukisan minyak tebal; ampuh untuk micro-drama emosional, kisah inspiratif, & sejarah epik.",
          "imageUrl": "assets/lms-media/studio/style-painterly-3d.jpg",
          "previewBg": "linear-gradient(145deg, #1E4E5F 0%, #4BA3B5 100%)",
          "previewBadge": "Kuas 3D",
          "promptText": "Stylized sculptural 3D animation overlaid with heavy expressive digital oil brushstrokes, chiseled planar anatomy, worn metallic and leather surface grain, dramatic chiaroscuro rim light and atmospheric haze, 35mm cinema lens, rich deep teal-amber-bronze color harmony.",
          "styleLock": "Jaga tekstur sapuan kuas tebal di atas permukaan karakter dan palet kontras gelap-hangat agar gaya tidak turun menjadi CGI polos."
      },
      {
          "id": "style-picturebook-gouache",
          "title": "Buku Cerita Cat Gouache (Picture-Book Gouache)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "B",
          "groupLabel": "Storybook, Craft & Artisan",
          "badge": "Cat Gouache",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Nuansa buku dongeng klasik lembut ramah mata anak; pilihan utama dongeng pengantar tidur, cerita moral, & PAUD/SD.",
          "description": "Nuansa buku dongeng klasik lembut ramah mata anak; pilihan utama dongeng pengantar tidur, cerita moral, & PAUD/SD.",
          "imageUrl": "assets/lms-media/studio/style-picturebook-gouache.jpg",
          "previewBg": "linear-gradient(145deg, #7A4B2B 0%, #C88A52 100%)",
          "previewBadge": "Cat Gouache",
          "promptText": "Whimsical picture-book animation in opaque matte gouache paint on cold-pressed cotton paper, visible soft bristle strokes, subtle dry-brush edges, gentle diffused morning daylight, flat 35mm storybook camera plane, warm nostalgic ochre-sage-coral color harmony.",
          "styleLock": "Pertahankan tekstur kertas cat air matte dan sapuan kuas opak tanpa kilap 3D ataupun garis vektor kaku."
      },
      {
          "id": "style-origami-3d",
          "title": "Origami Kertas Lipat 3D (Folded Origami)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "B",
          "groupLabel": "Storybook, Craft & Artisan",
          "badge": "Lipat Kertas",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Seluruh dunia terbentuk dari lipatan geometris 3D yang bisa bertransformasi; memikat untuk edukasi logika, fakta unik, & transisi produk.",
          "description": "Seluruh dunia terbentuk dari lipatan geometris 3D yang bisa bertransformasi; memikat untuk edukasi logika, fakta unik, & transisi produk.",
          "imageUrl": "assets/lms-media/studio/style-origami-3d.jpg",
          "previewBg": "linear-gradient(145deg, #7A4B2B 0%, #C88A52 100%)",
          "previewBadge": "Lipat Kertas",
          "promptText": "Crisp 3D origami folded-paper animation world, sharp geometric polyhedral creases, visible fibrous washi and matte cardstock grain, clean folded paper joints, soft directional overhead studio light casting crisp shadows, 50mm macro lens, vibrant crisp primary-pastel palette.",
          "styleLock": "Kunci garis lipatan tajam berujung sudut geometris dan serat kertas matte agar bentuk karakter tidak meleleh menjadi kurva organik."
      },
      {
          "id": "style-wooden-puppet",
          "title": "Boneka Kayu Ukir (Carved Wooden Puppet)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "B",
          "groupLabel": "Storybook, Craft & Artisan",
          "badge": "Kayu Ukir",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Pahatan kayu artisan dengan sendi engsel kuningan klasik; sangat kuat untuk fabel moral, cerita tua, & kuliner/kopi tradisional.",
          "description": "Pahatan kayu artisan dengan sendi engsel kuningan klasik; sangat kuat untuk fabel moral, cerita tua, & kuliner/kopi tradisional.",
          "imageUrl": "assets/lms-media/studio/style-wooden-puppet.jpg",
          "previewBg": "linear-gradient(145deg, #7A4B2B 0%, #C88A52 100%)",
          "previewBadge": "Kayu Ukir",
          "promptText": "Hand-carved jointed wooden marionette stop-motion aesthetic, visible natural timber grain and chisel marks, tiny brass pin joints, miniature linen fabric outfits, warm amber workshop lantern lighting, 50mm vintage macro lens, rich warm walnut-cream-olive palette.",
          "styleLock": "Pertahankan serat kayu pahatan, detail sambungan engsel kuningan di sendi, dan cahaya lentera hangat."
      },
      {
          "id": "style-stained-glass",
          "title": "Kaca Patri Bercahaya (Illuminated Stained Glass)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "B",
          "groupLabel": "Storybook, Craft & Artisan",
          "badge": "Kaca Patri",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Warna permata tembus cahaya berpendar langsung jadi scroll-stopper; cocok untuk kisah sejarah/hikmah, mitologi, & kutipan puitis.",
          "description": "Warna permata tembus cahaya berpendar langsung jadi scroll-stopper; cocok untuk kisah sejarah/hikmah, mitologi, & kutipan puitis.",
          "imageUrl": "assets/lms-media/studio/style-stained-glass.jpg",
          "previewBg": "linear-gradient(145deg, #7A4B2B 0%, #C88A52 100%)",
          "previewBadge": "Kaca Patri",
          "promptText": "Illuminated cathedral stained-glass mosaic animation, translucent rippling jewel-toned glass shards framed by bold matte-black lead lines, radiant backlit sunbeams streaming through textured glass, steady 35mm front-facing framing, rich ruby-cobalt-amber color harmony.",
          "styleLock": "Kunci ketebalan garis timah hitam pembatas kaca dan arah cahaya tembus dari belakang (backlit) di setiap adegan."
      },
      {
          "id": "style-embroidered-felt",
          "title": "Bordir Kain & Jahit Tangan (Embroidered Felt & Stitch)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "B",
          "groupLabel": "Storybook, Craft & Artisan",
          "badge": "Bordir Kain",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Benang sulam timbul di atas kain linen mentah langsung memikat pasar ibu-ibu, craft, & UMKM fesyen/hijab/kuliner rumahan.",
          "description": "Benang sulam timbul di atas kain linen mentah langsung memikat pasar ibu-ibu, craft, & UMKM fesyen/hijab/kuliner rumahan.",
          "imageUrl": "assets/lms-media/studio/style-embroidered-felt.jpg",
          "previewBg": "linear-gradient(145deg, #7A4B2B 0%, #C88A52 100%)",
          "previewBadge": "Bordir Kain",
          "promptText": "Tactile embroidered textile tapestry animation, raised satin-stitch and chain-stitch cotton threads on raw unbleached linen fabric, quilted felt appliques, warm soft overhead craft-lamp lighting, 65mm macro flat-lay lens, cozy terracotta-indigo-mustard thread harmony.",
          "styleLock": "Pastikan seluruh objek tetap terbentuk dari jahitan benang timbul di atas alas kain linen nyata, bukan ilustrasi datar biasa."
      },
      {
          "id": "style-inked-comic-3d",
          "title": "3D Tinta Komik Dinamis (Inked Comic 3D)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "C",
          "groupLabel": "Stylized 2D, Editorial & Komik",
          "badge": "Komik 3D",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Aksi 3D bertenaga dengan tinta komik & titik halftone; juara untuk komedi cepat, hook iklan berenergi tinggi, & fakta aksi.",
          "description": "Aksi 3D bertenaga dengan tinta komik & titik halftone; juara untuk komedi cepat, hook iklan berenergi tinggi, & fakta aksi.",
          "imageUrl": "assets/lms-media/studio/style-inked-comic-3d.jpg",
          "previewBg": "linear-gradient(145deg, #324468 0%, #6180B5 100%)",
          "previewBadge": "Komik 3D",
          "promptText": "High-energy stylized 3D comic animation, bold variable hand-inked contours, halftone comic dot shadow patterns, subtle RGB chromatic edge shift, snappy stepped motion feel, dramatic 24mm dynamic wide lens, vibrant electric cyan-magenta-ink-black color harmony.",
          "styleLock": "Kunci garis tinta luar tebal, pola titik halftone di area bayangan, serta aksen warna kontras tinggi agar visual tidak kembali menjadi 3D polos."
      },
      {
          "id": "style-flat-vector-edu",
          "title": "Vektor Datar Edukasi (Flat Vector Explainer)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "C",
          "groupLabel": "Stylized 2D, Editorial & Komik",
          "badge": "Vektor Edukasi",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Standar emas saluran edukasi sains global karena bentuk bersih bebas distraksi dan jelas menjelaskan konsep abstrak.",
          "description": "Standar emas saluran edukasi sains global karena bentuk bersih bebas distraksi dan jelas menjelaskan konsep abstrak.",
          "imageUrl": "assets/lms-media/studio/style-flat-vector-edu.jpg",
          "previewBg": "linear-gradient(145deg, #324468 0%, #6180B5 100%)",
          "previewBadge": "Vektor Edukasi",
          "promptText": "Sleek 2D flat geometric vector infographic animation, ultra-clean rounded silhouettes, smooth luminous inner gradients, subtle layered parallax depth, soft ambient glow accents, orthographic 35mm framing, deep midnight-navy background with neon cyan-coral-gold harmony.",
          "styleLock": "Pertahankan bentuk geometris vektor mulus tanpa garis sketsa kasar dan batasi palet konsisten 3-4 warna di latar gelap."
      },
      {
          "id": "style-risograph",
          "title": "Cetak Risograph Indie (Retro Risograph Print)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "C",
          "groupLabel": "Stylized 2D, Editorial & Komik",
          "badge": "Cetak Riso",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Estetika zine cetak tinta kedelai bertekstur bintik terasa artistik modern untuk podcast animasi, opini, & brand kreatif/kopi.",
          "description": "Estetika zine cetak tinta kedelai bertekstur bintik terasa artistik modern untuk podcast animasi, opini, & brand kreatif/kopi.",
          "imageUrl": "assets/lms-media/studio/style-risograph.jpg",
          "previewBg": "linear-gradient(145deg, #324468 0%, #6180B5 100%)",
          "previewBadge": "Cetak Riso",
          "promptText": "Independent risograph stencil print animation on warm cream speckled paper, overlapping translucent soy-ink layers with subtle color misregistration, grainy stochastic stipple shading, even flat gallery lighting, 35mm graphic framing, fluorescent coral-teal-gold duotone harmony.",
          "styleLock": "Kunci palet maksimal tiga warna tinta cetak di atas tekstur kertas berbintik krim agar efek sablon grafis tetap terjaga."
      },
      {
          "id": "style-comic-noir",
          "title": "Komik Noir Titik Halftone (Halftone Comic Noir)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "C",
          "groupLabel": "Stylized 2D, Editorial & Komik",
          "badge": "Komik Noir",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Kontras hitam pekat dan satu warna aksen dramatis langsung membangun ketegangan untuk misteri sejarah, detektif, & psikologi.",
          "description": "Kontras hitam pekat dan satu warna aksen dramatis langsung membangun ketegangan untuk misteri sejarah, detektif, & psikologi.",
          "imageUrl": "assets/lms-media/studio/style-comic-noir.jpg",
          "previewBg": "linear-gradient(145deg, #324468 0%, #6180B5 100%)",
          "previewBadge": "Komik Noir",
          "promptText": "Gritty graphic-novel noir animation, heavy solid-black ink shadow blocking, crisp vintage halftone screen dots on aged off-white paper, dramatic venetian-blind directional key light, 28mm low-angle cinema lens, stark monochrome ink with single crimson-amber accent harmony.",
          "styleLock": "Pertahankan dominasi bayangan tinta hitam pekat dan hanya gunakan satu warna aksen tetap (crimson atau amber) sepanjang video."
      },
      {
          "id": "style-rubber-hose",
          "title": "Kartun Karet Klasik 1930 (Vintage Rubber Hose)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "C",
          "groupLabel": "Stylized 2D, Editorial & Komik",
          "badge": "Kartun 1930",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Gerakan tangan-kaki lentur bergaya kartun antik domain publik yang jenaka untuk object talk kocak, parodi iklan, & komedi satir.",
          "description": "Gerakan tangan-kaki lentur bergaya kartun antik domain publik yang jenaka untuk object talk kocak, parodi iklan, & komedi satir.",
          "imageUrl": "assets/lms-media/studio/style-rubber-hose.jpg",
          "previewBg": "linear-gradient(145deg, #324468 0%, #6180B5 100%)",
          "previewBadge": "Kartun 1930",
          "promptText": "Vintage 1930s rubber-hose 2D hand-inked animation, bouncy curved noodle limbs, pie-cut expressive cartoon eyes, soft ink-wash painted backgrounds, subtle analog film gate weave and dust flicker, 35mm classic academy framing, warm sepia-ivory or muted early-color harmony.",
          "styleLock": "Jaga anatomi lengan-kaki lentur tanpa siku tajam, mata berlekuk pie-cut klasik, dan grain film antik tipis di setiap adegan."
      },
      {
          "id": "style-retro-32bit",
          "title": "Grafis Retro 32-Bit 90-an (90s CRT 3D)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "D",
          "groupLabel": "Retro, Game & Unik",
          "badge": "Retro 32Bit",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Tren viral cerita horor/misteri/komedi gaya game konsol 1995 dengan tekstur pecah & layar CRT; langsung dikenali dalam 1 detik.",
          "description": "Tren viral cerita horor/misteri/komedi gaya game konsol 1995 dengan tekstur pecah & layar CRT; langsung dikenali dalam 1 detik.",
          "imageUrl": "assets/lms-media/studio/style-retro-32bit.jpg",
          "previewBg": "linear-gradient(145deg, #3A325C 0%, #7264A8 100%)",
          "previewBadge": "Retro 32Bit",
          "promptText": "Nostalgic 1995 32-bit console 3D game aesthetic, angular low-poly character meshes, unfiltered pixelated affine-warped textures, subtle vertex jitter, eerie distance fog culling, gentle CRT phosphor scanlines, 35mm third-person game camera, muted slate-olive-amber retro palette.",
          "styleLock": "Kunci tekstur berpiksel kasar tanpa smoothing, kabut jarak dekat, dan garis scanline CRT agar tidak diperhalus menjadi HD modern."
      },
      {
          "id": "style-y2k-neon",
          "title": "Malam Neon Konsol 2000-an (Y2K Night Neon)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "D",
          "groupLabel": "Retro, Game & Unik",
          "badge": "Neon Y2K",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Nostalgia generasi 2000-an dengan aspal basah berkilau neon biru-magenta untuk motivasi malam, urban story, & teknologi.",
          "description": "Nostalgia generasi 2000-an dengan aspal basah berkilau neon biru-magenta untuk motivasi malam, urban story, & teknologi.",
          "imageUrl": "assets/lms-media/studio/style-y2k-neon.jpg",
          "previewBg": "linear-gradient(145deg, #3A325C 0%, #7264A8 100%)",
          "previewBadge": "Neon Y2K",
          "promptText": "Moody early-2000s sixth-gen nocturnal 3D game aesthetic, stylized glossy character shading, rain-slicked wet asphalt reflections, volumetric streetlamp haze, subtle bloom on glowing signs, 28mm dynamic follow lens, nocturnal deep indigo-cyan-magenta neon harmony.",
          "styleLock": "Pertahankan pantulan aspal basah, kabut malam biru-magenta, dan kilap karakter era 2000-an yang konsisten."
      },
      {
          "id": "style-pixel-16bit",
          "title": "Pixel Art 16-Bit Hangat (Cozy 16-Bit Pixel)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "D",
          "groupLabel": "Retro, Game & Unik",
          "badge": "Pixel 16Bit",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Tampilan RPG klasik 16-bit penuh lentera hangat untuk video loop nyaman, podcast santai, tips produktivitas, & fakta teknologi.",
          "description": "Tampilan RPG klasik 16-bit penuh lentera hangat untuk video loop nyaman, podcast santai, tips produktivitas, & fakta teknologi.",
          "imageUrl": "assets/lms-media/studio/style-pixel-16bit.jpg",
          "previewBg": "linear-gradient(145deg, #3A325C 0%, #7264A8 100%)",
          "previewBadge": "Pixel 16Bit",
          "promptText": "Cozy 16-bit retro RPG pixel-art animation, crisp grid-aligned pixel clusters, fine ordered dithering shading, warm glowing pixel lanterns and soft parallax scenery, fixed orthographic 2D side-view camera, rich nostalgic emerald-amber-twilight color harmony.",
          "styleLock": "Jaga ukuran grid piksel tetap kotak tajam tanpa anti-aliasing buram dan kunci palet warna 16-bit terbatas."
      },
      {
          "id": "style-graphite-sketch",
          "title": "Buku Sketsa Pensil Hidup (Living Graphite Sketch)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "D",
          "groupLabel": "Retro, Game & Unik",
          "badge": "Sketsa Pensil",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Goresan pensil grafit di atas kertas gading terasa personal & humanis untuk curhat/storytime, edukasi langkah, & catatan harian.",
          "description": "Goresan pensil grafit di atas kertas gading terasa personal & humanis untuk curhat/storytime, edukasi langkah, & catatan harian.",
          "imageUrl": "assets/lms-media/studio/style-graphite-sketch.jpg",
          "previewBg": "linear-gradient(145deg, #3A325C 0%, #7264A8 100%)",
          "previewBadge": "Sketsa Pensil",
          "promptText": "Living graphite pencil sketchbook animation on textured ivory cotton paper, expressive cross-hatching shading lines, visible charcoal smudges and light construction lines, soft overhead desk lamp light, 50mm top-angle lens, warm sepia-graphite with soft watercolor tint harmony.",
          "styleLock": "Pastikan kertas bertekstur gading tetap tampak sebagai alas dan arsiran garis pensil terlihat hidup di tepi objek."
      },
      {
          "id": "style-chalkboard-doodle",
          "title": "Papan Tulis Kapur Edukasi (Chalkboard Doodle)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "D",
          "groupLabel": "Retro, Game & Unik",
          "badge": "Kapur Tulis",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Visual papan tulis hijau berdebu memicu rasa akrab ruang kelas untuk guru, tutor, & explainer/kuis cepat 15-30 detik.",
          "description": "Visual papan tulis hijau berdebu memicu rasa akrab ruang kelas untuk guru, tutor, & explainer/kuis cepat 15-30 detik.",
          "imageUrl": "assets/lms-media/studio/style-chalkboard-doodle.jpg",
          "previewBg": "linear-gradient(145deg, #3A325C 0%, #7264A8 100%)",
          "previewBadge": "Kapur Tulis",
          "promptText": "Hand-drawn chalk doodle animation on dusty dark forest-green slate chalkboard, powdery chalk-stick strokes with smudged dust residue, crisp hand-sketched arrows and diagrams, soft classroom overhead light, locked 35mm front camera, chalk white-pastel yellow-sky blue harmony.",
          "styleLock": "Kunci papan tulis hijau tua berdebu sebagai latar mutlak dan tampilkan semua objek hanya sebagai goresan kapur pastel."
      },
      {
          "id": "style-dark-3d-cutaway",
          "title": "3D Gelap Penampang Explainer (Dark 3D Cutaway)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "E",
          "groupLabel": "Sinematik Khusus & Nusantara",
          "badge": "Penampang Gelap",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Gaya andalan kanal fakta arsitektur, anatomi, & mesin ber-RPM tinggi (selaras blueprint Motion Studio Asdos).",
          "description": "Gaya andalan kanal fakta arsitektur, anatomi, & mesin ber-RPM tinggi (selaras blueprint Motion Studio Asdos).",
          "imageUrl": "assets/lms-media/studio/style-dark-3d-cutaway.jpg",
          "previewBg": "linear-gradient(145deg, #1E5442 0%, #3E9174 100%)",
          "previewBadge": "Penampang Gelap",
          "promptText": "Sleek dark-mode 3D architectural and anatomical cutaway explainer style, matte obsidian slate void backdrop, precision cross-section layers with glowing emissive energy veins, subtle rim illumination, smooth 40mm orthographic orbital lens, obsidian-cyan-amber-coral data harmony.",
          "styleLock": "Pertahankan ruang gelap pekat (obsidian void), cahaya aksen neon terukur di garis potongan, dan gerak kamera orbital halus."
      },
      {
          "id": "style-tilt-shift-macro",
          "title": "Miniatur Dunia Tilt-Shift Makro (Tilt-Shift Macro)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "E",
          "groupLabel": "Sinematik Khusus & Nusantara",
          "badge": "Makro Mini",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Fotorealistis efek lensa miring yang menyulap kota, pasar, atau dapur nyata jadi mainan mungil; viral untuk ASMR & kuliner UMKM.",
          "description": "Fotorealistis efek lensa miring yang menyulap kota, pasar, atau dapur nyata jadi mainan mungil; viral untuk ASMR & kuliner UMKM.",
          "imageUrl": "assets/lms-media/studio/style-tilt-shift-macro.jpg",
          "previewBg": "linear-gradient(145deg, #1E5442 0%, #3E9174 100%)",
          "previewBadge": "Makro Mini",
          "promptText": "Hyper-detailed photorealistic tilt-shift miniature world, real-world architecture and tiny figures rendered like scale architectural models, extreme top-and-bottom lens plane blur, bright crisp golden sunlight, elevated 45-degree 85mm tilt-shift lens, vivid saturated daylight harmony.",
          "styleLock": "Kunci sudut pandang 45 derajat dari atas dengan pita fokus tajam sempit di tengah layar (tilt-shift blur atas-bawah) di setiap cut."
      },
      {
          "id": "style-bioluminescent",
          "title": "Bioluminesens Laut Dalam (Cahaya Biota)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "E",
          "groupLabel": "Sinematik Khusus & Nusantara",
          "badge": "Cahaya Biota",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Pendar cahaya biologis di kegelapan total menciptakan visual hipnotis yang menonjol di feed gelap untuk sains, laut dalam, & fantasi.",
          "description": "Pendar cahaya biologis di kegelapan total menciptakan visual hipnotis yang menonjol di feed gelap untuk sains, laut dalam, & fantasi.",
          "imageUrl": "assets/lms-media/studio/style-bioluminescent.jpg",
          "previewBg": "linear-gradient(145deg, #1E5442 0%, #3E9174 100%)",
          "previewBadge": "Cahaya Biota",
          "promptText": "Ethereal deep-abyss bioluminescent animation, velvety pitch-dark underwater void lit solely by translucent glowing jellyfish-like membranes and neon plankton trails, delicate caustic light shafts, 50mm macro cinema lens, hypnotic electric cyan-violet-coral glow harmony.",
          "styleLock": "Pastikan cahaya adegan hanya bersumber dari pendar tubuh objek/partikel di dalam kegelapan pekat tanpa lampu ruangan tambahan."
      },
      {
          "id": "style-wayang-batik-25d",
          "title": "Wayang & Batik Kontemporer 2.5D (Nusantara Heritage 2.5D)",
          "category": "Prompt Gaya",
          "tier": "official",
          "studioRole": "style",
          "group": "E",
          "groupLabel": "Sinematik Khusus & Nusantara",
          "badge": "Batik Wayang",
          "targetTool": "Semua Generator Gambar & Video",
          "isNewDraft": false,
          "shortSummary": "Keunggulan lokal Indonesia tak tergantikan: ukiran kulit wayang filigree & crackle batik soga-indigo-emas untuk dongeng & UMKM premium.",
          "description": "Keunggulan lokal Indonesia tak tergantikan: ukiran kulit wayang filigree & crackle batik soga-indigo-emas untuk dongeng & UMKM premium.",
          "imageUrl": "assets/lms-media/studio/style-wayang-batik-25d.jpg",
          "previewBg": "linear-gradient(145deg, #1E5442 0%, #3E9174 100%)",
          "previewBadge": "Batik Wayang",
          "promptText": "Contemporary 2.5D Nusantara heritage animation, layered carved leather shadow-puppet silhouettes with delicate gilded filigree cutouts, intricate wax-resist batik canting crackle fabric textures, warm backlit amber theater glow, 50mm diorama lens, rich soga brown-indigo-gold harmony.",
          "styleLock": "Kunci detail ukiran kulit tembus cahaya (filigree), motif crackle batik soga-indigo-emas, dan cahaya belakang hangat khas panggung layar."
      }
  ];

  var CHARACTER_PRESETS = [
      "1) Ibu Rina (35 thn, ramah, hijab dusty pink & apron krem)\n2) Adik Bima (6 thn, rambut ikal pakai kaos kuning ceria)",
      "Kucing oranye gemuk pakai celemek bakso, kacamata bulat kecil, dan topi koki mungil",
      "1) Mbak Dira (kreator muda ceria, kemeja linen sage & tote bag)\n2) Maskot botol tumbler mint bermata lucu yang bisa bicara",
      "Nenek Sari (62 thn, lembut, berkebaya katun pastel) bersama seekor kucing abu-abu berbulu lebat",
      "1) Dokter Gigi Tika (jas putih rapi & senyum menenangkan)\n2) Kuman Gula ungu mungil bertanduk lucu",
      "Robot mini warna putih-teal dengan layar LED wajah ekspresif dan topi jerami kecil"
  ];

  var LOCATION_PRESETS = [
      "1) Dapur rumah hangat dengan cahaya jendela pagi\n2) Teras depan rumah bertanaman hijau segar",
      "1) Pasar tradisional pagi hari yang ramai warna-warni\n2) Ruang makan keluarga yang nyaman & rapi",
      "Sudut kafe kecil bergaya kayu hangat dengan lampu gantung kuning lembut dan meja bar kopi",
      "1) Halaman sekolah dasar ceria\n2) Ruang kelas papan tulis kayu dengan poster warna-warni",
      "Studio podcast mini hangat dengan sofa krem, mikrofon meja, dan rak buku estetik di belakang",
      "Kebun sayur halaman belakang saat golden hour sore yang damai"
  ];

  var CONTEXT_DETAIL_PRESETS = [
      {
          "key": "affiliate_iklan",
          "keywords": [
              "affiliate",
              "iklan",
              "promosi",
              "komersial",
              "produk",
              "gamis",
              "baju",
              "skincare",
              "serum",
              "tumbler",
              "bumbu",
              "jualan",
              "review",
              "before",
              "maskot",
              "umkm"
          ],
          "characters": [
              "Kak Nadia (28 thn, ramah, hijab beige pashmina, tunik katun sage rapi, ekspresi hangat meyakinkan)",
              "Ibu Rina (34 thn, ekspresif, blus katun pastel, celemek bersih, senyum natural seperti ibu rumah tangga akrab)",
              "Mas Bima (27 thn, rapi, kemeja flanel tipis & jam tangan kulit cokelat, gaya bicara santai dan jujur)"
          ],
          "locations": [
              "1) Ruang tamu minimalis terang cahaya jendela pagi\n2) Meja review estetik dengan dekor tanaman kecil",
              "1) Dapur rumah bersih bernuansa kayu hangat\n2) Sudut teras depan saat cuaca cerah alami",
              "Mini studio foto produk berlatar krem lembut dengan pencahayaan softbox natural"
          ]
      },
      {
          "key": "object_talk",
          "keywords": [
              "object talk",
              "benda",
              "wajan",
              "hp",
              "charger",
              "es krim",
              "kopi",
              "botol",
              "curhat",
              "berbicara"
          ],
          "characters": [
              "1) Benda utama bergaya kartun hidup bermata ekspresif & mulut kecil lucu\n2) Benda pendamping mungil di sebelahnya dengan ekspresi kaget",
              "Karakter benda sehari-hari berwajah imut lengkap dengan tangan-kaki mini yang ekspresif saat berdialog",
              "1) Tokoh benda tua bijak berkacamata bulat kecil\n2) Tokoh benda baru yang ceria dan penuh semangat"
          ],
          "locations": [
              "Atas meja dapur hangat dengan sudut pandang makro setara tinggi benda",
              "Meja kamar tidur estetik di samping lampu meja kuning redup yang cozy",
              "Rak kulkas atau meja makan keluarga dengan latar bokeh lembut di belakang"
          ]
      },
      {
          "key": "podcast",
          "keywords": [
              "podcast",
              "ngobrol",
              "obrolan",
              "debat",
              "diskusi",
              "host",
              "tamu"
          ],
          "characters": [
              "1) Host utama (wanita ramah berkacamata, blazer santai krem)\n2) Bintang tamu ceria (hoodie pastel, gestur tangan aktif saat bicara)",
              "1) Ibu Rina (gaya keibuan tenang, hijab sage)\n2) Kak Dira (kreator muda antusias dengan catatan kecil)",
              "Dua sahabat karib karakter animasi duduk berhadapan santai sambil sesekali tertawa kecil"
          ],
          "locations": [
              "Studio podcast mini hangat dengan dua mikrofon meja, sofa krem, lampu neon lembut & rak buku estetik",
              "Sudut ruang kerja cozy berlatar dinding bata putih, tanaman monstera, dan lampu meja hangat"
          ]
      },
      {
          "key": "fakta_edukasi",
          "keywords": [
              "fakta",
              "unik",
              "kenapa",
              "sains",
              "edukasi",
              "explainer",
              "penampang",
              "bulan",
              "langit",
              "gunung",
              "air",
              "matematika",
              "guru",
              "anak",
              "sejarah",
              "dokumenter",
              "kuis",
              "resep"
          ],
          "characters": [
              "1) Kak Bima (pemandu edukasi muda ramah berkacamata, jaket teal)\n2) Maskot robot mini melayang yang membantu menunjuk diagram",
              "Karakter guru muda ceria menunjuk model visual 3D yang melayang jelas di depan kamera",
              "Penjelajah cilik penuh rasa ingin tahu memakai ransel kecil dan kaca pembesar"
          ],
          "locations": [
              "1) Ruang diorama laboratorium mini penuh model peraga bersih\n2) Latar ilustrasi alam terbuka yang lapang",
              "Ruang kelas hangat papan tulis kayu dengan model bumi/sains tiga dimensi di atas meja",
              "Pemandangan alam cerah dengan visual penampang potong melintang yang rapi & jelas"
          ]
      },
      {
          "key": "cerita_drama",
          "keywords": [
              "cerita",
              "dongeng",
              "drama",
              "micro-drama",
              "kisah",
              "kucing",
              "semut",
              "nenek",
              "robot",
              "petualangan",
              "pov",
              "curhat",
              "storytime"
          ],
          "characters": [
              "1) Kucing oranye gemuk bercelemek kain lucu & ekspresif\n2) Anak kecil berseragam bermain yang penasaran dan ceria",
              "1) Nenek Sari (62 thn, lembut, berkebaya katun pastel)\n2) Kucing abu-abu setia yang selalu mengikuti ke mana pun",
              "1) Tokoh utama berhati hangat dengan jaket kuning mencolok\n2) Sahabat mungilnya yang ceroboh tapi menggemaskan"
          ],
          "locations": [
              "1) Gang perumahan tradisional yang tenang saat senja keemasan\n2) Teras rumah kayu penuh pot bunga hangat",
              "1) Dapur kayu klasik dengan uap masakan pagi\n2) Taman belakang rindang bermandikan sinar matahari sore",
              "1) Jalan setapak desa yang damai\n2) Ruang keluarga hangat saat malam hari dengan lampu kuning lembut"
          ]
      },
      {
          "key": "character_sheet",
          "keywords": [
              "character sheet",
              "karakter sheet",
              "3 sudut",
              "referensi karakter"
          ],
          "characters": [
              "Satu karakter utama unik (gadis kreator ceria berhijab dusty pink, kacamata bulat tipis, blazer krem & tas selempang cokelat)",
              "Satu maskot hewan lucu (kucing oranye chubby memakai celemek biru muda dan topi koki kecil)"
          ],
          "locations": [
              "Latar belakang studio netral abu-abu polos bersih tanpa bayangan"
          ]
      },
      {
          "key": "komedi_hiburan",
          "keywords": [
              "stand-up",
              "standup",
              "komedi",
              "parodi",
              "sketsa",
              "komika",
              "lucu",
              "ngakak",
              "tetangga"
          ],
          "characters": [
              "Mas Raka (26 thn, kemeja cokelat santai, alis ekspresif, memegang mikrofon panggung)",
              "1) Bu Marni (hijab kuning mustard, tas belanja anyaman, mata melotot kocak)\n2) Mbak Sinta (cardigan mint, ekspresi heboh menunjuk)",
              "1) Ibu Sari hijab peach ceria & celemek teal\n2) Kucing oren gemuk berikat kepala koki yang sombong"
          ],
          "locations": [
              "Panggung mini stand-up berdinding bata hangat dengan lampu sorot & bokeh lampu hias",
              "Teras rumah tropis cerah dengan meja kayu kecil dan dua gelas es teh manis",
              "Dapur rumah cerah pagi hari penuh perkakas masak warna pastel"
          ]
      },
      {
          "key": "dakwah_renungan",
          "keywords": [
              "dakwah",
              "kultum",
              "tausiyah",
              "renungan",
              "muhasabah",
              "doa",
              "syukur",
              "sabar",
              "islami",
              "masjid"
          ],
          "characters": [
              "Kak Farhan (pria Indonesia 32 thn ramah berpeci rajut & kemeja koko putih bersih, senyum menenangkan)",
              "Ibu Aisyah (hijab panjang warna sage lembut, ekspresi damai penuh rasa syukur)",
              "Karakter fokus pada suasana alam & serambi masjid tenang tanpa perlu tokoh utama"
          ],
          "locations": [
              "Serambi masjid Nusantara bernuansa kayu jati & lengkungan putih saat cahaya subuh keemasan",
              "Dermaga kayu danau berkabut saat matahari terbit dengan secangkir teh hangat dan lentera",
              "Teras rumah kayu menghadap taman hijau tenang selepas hujan pagi"
          ]
      }
  ];

  var RANDOM_PRIMARY_IDEAS_BY_VIDEO = {
      "prompt-1796648291020": [
          "Gamis voal sage green bahan adem anti-kusut dengan saku kanan-kiri",
          "Tumbler stainless 900ml warna mint yang menjaga es batu awet 12 jam",
          "Panci anti-lengket ceramic granite 24cm warna krem estetik",
          "Tas selempang kulit sintetis lembut muat HP, dompet, dan payung lipat",
          "Chopper bumbu mini USB tanpa kabel untuk dapur praktis ibu sibuk"
      ],
      "draft-vid-hybrid-affiliate-3s": [
          "Botol minum insulated pastel 800ml dengan sedotan lipat anti-tumpah",
          "Hijab pashmina kaos rayon adem langsung rapi tanpa jarum pentul",
          "Rak bumbu dapur tingkat kayu minimalis hemat ruang meja",
          "Sapu pel lantai semprot otomatis ringan untuk bersihkan rumah cepat",
          "Bantal leher memory foam empuk untuk perjalanan jauh keluarga"
      ],
      "draft-vid-commercial-ad": [
          "Serum wajah harian botol kaca pipet emas bertekstur ringan cepat meresap",
          "Kopi arabika Nusantara drip bag kemasan kotak elegan untuk pagi produktif",
          "Madu hutan murni botol kaca premium untuk stamina keluarga",
          "Parfum ruangan reed diffuser aroma teh hijau & melati menenangkan",
          "Lampu meja tidur LED sentuh warna hangat untuk kamar estetik"
      ],
      "draft-vid-compare-ab": [
          "Blender mini portable USB 6 mata pisau vs Blender kaca listrik meja",
          "Gamis bahan katun toyobo adem vs Gamis bahan crinkle airflow tanpa setrika",
          "Wajan teflon ringan harian vs Wajan ceramic granite anti-gores tebal",
          "Tumbler sedotan stainless 900ml vs Botol minum plastik tritan BPA-free",
          "Sapu ijuk tradisional vs Pel semprot microfiber praktis untuk ruang tamu"
      ],
      "draft-vid-before-after-safe": [
          "Rak kolong wastafel dapur dari berantakan jadi rapi pakai kotak organizer susun",
          "Meja rias penuh botol berserakan disulap rapi dengan rak akrilik putar",
          "Kulkas penuh kantong plastik ditata rapi memakai kontainer bening bertutup",
          "Lemari pakaian sesak jadi lega dan rapi dengan gantungan lipat bertingkat",
          "Kabel charger kusut di meja kerja jadi bersih memakai kotak perapi kabel kayu"
      ],
      "draft-vid-maskot-umkm": [
          "Es Kopi Susu Gula Aren rumahan kemasan cup bening tutup cembung",
          "Keripik Pisang Cokelat Lumer UMKM kemasan pouch kuning cerah",
          "Sambal Bawang Botol Rumahan tutup merah pedas gurih tanpa pengawet",
          "Roti Sobek Lembut Pandan Keju toko kue rumahan hangat dari oven",
          "Jamu Kunyit Asam Segar botol 250ml racikan tradisional keluarga"
      ],
      "prompt-1796441706359": [
          "Suami panik saat mertua mendadak datang padahal dapur masih berantakan",
          "Ibu lupa matikan kompor gara-gara keasyikan nonton drama, untung pancinya anti-gosong",
          "Ayah sok jago masak nasi goreng spesial tapi malah bingung cari bumbu",
          "Dua tetangga saling pamer bekal anak sekolah yang ternyata sama-sama praktis",
          "Anak kecil sembunyikan sayur di bawah nasi sampai akhirnya ketahuan saat makan malam"
      ],
      "draft-vid-micro-drama": [
          "Ibu diam-diam sisihkan uang belanja demi belikan sepatu baru untuk anaknya yang diam-diam tahu",
          "Kucing kampung setia menunggu nenek penjual jamu di sudut gang saat hujan deras",
          "Seorang ayah pulang lembur kelelahan, lalu menemukan catatan kecil buatan putrinya di kotak bekal",
          "Dua kakak-beradik berebut payung kecil sepulang sekolah hingga akhirnya saling berbagi",
          "Anak perantau menelepon ibunya pura-pura baik-baik saja, padahal ibunya langsung tahu dari suaranya"
      ],
      "prompt-1796648620733": [
          "Kucing oren gemuk penjual bakso keliling yang selalu kehabisan kuah sebelum magrib",
          "Robot mini yang bingung kenapa benih bunga matahari tidak langsung tumbuh dalam 5 detik",
          "Petualangan semut kecil membawa remah kue ulang tahun pulang melewati genangan hujan",
          "Nenek pembuat kue tradisional yang dapurnya diam-diam dibantu burung gereja ramah",
          "Payung kuning tua yang rindu diajak jalan-jalan lagi saat musim hujan tiba"
      ],
      "draft-vid-dongeng-anak": [
          "Kancil kecil yang jujur mengembalikan buah mangga milik Pak Tani dan mendapat hadiah tak terduga",
          "Kelinci pemalu yang belajar berani berbagi wortel dengan landak kesepian di tepi hutan",
          "Anak bebek kecil yang rajin menabung biji jagung sebelum musim hujan datang",
          "Kunang-kunang mungil yang takut gelap lalu sadar cahayanya bisa menuntun teman pulang",
          "Gajah kecil yang belajar berkata tolong dan terima kasih kepada burung pipit"
      ],
      "draft-vid-curhat-storytime": [
          "Momen paling bikin terharu saat baru sadar ibu tidak pernah makan bagian ayam paling enak",
          "Pengalaman pertama kali jualan online dari rumah modal HP, orderan pertama langsung bikin mewek",
          "Hal kecil yang bikin ibu rumah tangga langsung bahagia seharian padahal sederhana banget",
          "Cerita waktu anak pertama kali masuk sekolah dan malah ibunya yang paling deg-degan di gerbang",
          "Saat merasa tertinggal dari orang lain, ternyata ritme hidup tiap orang memang berbeda"
      ],
      "draft-vid-pov-immersive": [
          "POV kamu bangun pagi di rumah kayu pedesaan berkabut sambil menyeruput teh hangat",
          "POV jalan-jalan sore menyusuri pasar jajanan tradisional Nusantara yang penuh aroma kue hangat",
          "POV kamu jadi penumpang perahu kayu kecil menyusuri sungai hutan tropis saat matahari terbit",
          "POV masuk ke toko buku tua penuh lampu kuning hangat saat hujan deras di luar jendela",
          "POV jadi koki miniatur memasak mi goreng panas di dapur kayu mungil yang super cozy"
      ],
      "prompt-1796647788013": [
          "Kenapa langit siang hari berwarna biru padahal cahaya matahari berwarna putih?",
          "Kenapa kucing hampir selalu memilih tidur di kardus paket daripada kasur mahal?",
          "Fakta unik: air di gelasmu hari ini usianya lebih tua daripada dinosaurus",
          "Kenapa suara kita sendiri terdengar aneh saat didengar lewat rekaman voice note HP?",
          "Kenapa potongan bawang merah bisa membuat mata kita tiba-tiba menangis?"
      ],
      "prompt-1796648124428": [
          "Cara mudah menjelaskan konsep pecahan 1/2, 1/3, dan 1/4 ke anak SD pakai potongan pizza",
          "Kenapa bentuk bulan terlihat berubah-ubah dari sabit ke purnama setiap bulan?",
          "3 langkah sederhana membiasakan anak rajin sikat gigi sebelum tidur tanpa drama",
          "Cara kerja paru-paru manusia saat kita menarik dan menghembuskan napas",
          "Tips aman mengelola uang belanja mingguan rumah tangga biar tidak bocor halus"
      ],
      "draft-vid-explainer-3d": [
          "Apa yang sebenarnya terjadi di dalam gunung berapi tepat sebelum meletus?",
          "Bagaimana cara kerja bagian dalam termos sehingga air panas tetap awet seharian?",
          "Penampang 3D cara kerja akar pohon menyerap air tanah naik sampai ke daun tertinggi",
          "Apa yang terjadi di dalam biji jagung saat dipanaskan hingga meletup jadi popcorn?",
          "Bagaimana mesin kulkas memindahkan panas keluar agar sayur di dalam tetap segar?"
      ],
      "draft-vid-mini-doc-whatif": [
          "Bagaimana jadinya seandainya rempah-rempah Nusantara dulu tidak pernah ditemukan pelaut Eropa?",
          "Kisah singkat kejayaan kapal Jung raksasa Nusantara yang dulu disegani di lautan Asia",
          "Apa yang terjadi pada bumi jika seluruh lebah madu tiba-tiba menghilang selama 1 tahun?",
          "Sejarah unik bagaimana nasi goreng sederhana bisa jadi makanan favorit dunia",
          "Bagaimana jadinya jika malam hari di bumi berlangsung selama 48 jam nonstop?"
      ],
      "draft-vid-resep-tips": [
          "Resep nasi goreng kampung 5 menit anti-lembek cukup pakai bumbu iris sederhana",
          "Trik menyimpan cabai dan bawang di kulkas agar tetap segar sampai 3 minggu tanpa busuk",
          "Resep camilan pisang goreng kriuk tahan lama cukup 3 bahan di dapur",
          "Tips membersihkan kerak gosong di pantat wajan cukup pakai bahan dapur yang ada",
          "Resep telur dadar tebal ala warung padang yang wangi dan tidak kempes"
      ],
      "draft-vid-asmr-miniature": [
          "Koki miniatur memanggang roti croissant hangat di dapur kayu mungil di dalam kulit kenari",
          "Suasana kedai kopi miniatur menyeduh espresso panas saat hujan rintik di jendela kaca kecil",
          "Miniatur tukang bakso menyiapkan mangkuk bakso mini mengepul di gerobak kayu terang",
          "Bengkel kue tradisional miniatur mengukus klepon hijau bertabur kelapa parut halus",
          "Rumah pohon miniatur yang menyalakan lampu lentera hangat di tengah hutan lumut malam"
      ],
      "prompt-1796648429436": [
          "Wajan teflon curhat kesal karena sering digores pakai sodet besi saat goreng telur",
          "HP baterai 2 persen ngomel ke charger karena masih dipakai scroll sambil tiduran",
          "Kotak es krim di freezer merasa bersalah karena isinya ternyata ikan bandeng dari pasar",
          "Sandal jepit kiri dan kanan panik karena salah satunya tertukar di depan masjid",
          "Bantal guling dan jam beker berdebat tiap jam 5 pagi soal siapa yang paling disayang pemiliknya"
      ],
      "prompt-1796648202588": [
          "Trik ibu sibuk tetap sempat bikin konten animasi 15 menit sehari setelah anak tidur",
          "Cara mulai jualan affiliate lewat video animasi AI tanpa harus tampil wajah di kamera",
          "Ngobrol santai: kenapa konsisten upload 1 video pendek lebih kuat dari nunggu sempurna?",
          "Cerita seru pemula yang awalnya gagap teknologi sampai berhasil bikin video pertamanya di HP",
          "Tips mengatur waktu antara urus rumah, keluarga, dan belajar skill digital baru"
      ],
      "draft-vid-debat-2karakter": [
          "Tim Kopi Pagi vs Tim Teh Hangat: mana yang bikin hari lebih produktif?",
          "Tim Bubur Ayam Diaduk vs Tim Tidak Diaduk: debat panas paling klasik di Indonesia!",
          "Tim Belanja Online Tengah Malam vs Tim Pegang Barang Langsung di Toko",
          "Tim Tidur Lampu Mati Total vs Tim Wajib Ada Lampu Tidur Remang",
          "Tim Masak Sendiri di Rumah vs Tim Pesan Makanan Praktis saat Akhir Pekan"
      ],
      "draft-vid-kuis-3detik": [
          "Tebak 3 detik: buah apa yang bijinya justru tumbuh di bagian luar kulitnya?",
          "Tebak 3 detik: hewan laut mana yang punya 3 jantung dan darah berwarna biru?",
          "Tebak 3 detik: planet mana di tata surya kita yang 1 harinya lebih lama dari 1 tahunnya?",
          "Tebak 3 detik: benda dapur apa yang makin sering dipakai memotong malah makin tajam kalau diasah?",
          "Tebak 3 detik: negara mana yang punya pulau terbanyak di Asia Tenggara?"
      ],
      "prompt-1796441553711": [
          "Ibu muda Indonesia 30 tahun ramah, hijab dusty pink, cardigan krem, celana kulot putih, senyum hangat",
          "Kucing oranye gemuk menggemaskan memakai celemek biru pastel, kacamata bulat kecil, dan topi koki mini",
          "Anak laki-laki Indonesia 8 tahun ceria, rambut ikal rapi, jaket hoodie warna teal, celana pendek krem, sepatu kets putih",
          "Nenek Indonesia 62 tahun lembut berkacamata bulat, kebaya katun motif bunga pastel lembut, sanggul rapi",
          "Maskot botol tumbler warna mint bermata besar ekspresif dengan tangan-kaki mini lucu dan topi jerami kecil"
      ],
      "draft-vid-quick-charsheet": [
          "Wanita kreator Indonesia 28 tahun ceria, hijab sage green, kemeja linen krem, rok panjang cokelat muda, membawa tote bag kanvas",
          "Koki kucing abu-abu berbulu halus memakai jaket koki putih, syal merah kecil, dan memegang sendok kayu",
          "Remaja perempuan Indonesia 17 tahun bersemangat, rambut bob sebahu, rompi rajut kuning mustard, celana denim biru muda",
          "Ayah muda Indonesia 34 tahun ramah, kemeja flanel kotak biru-krem, jam tangan kulit cokelat, senyum hangat",
          "Robot pembantu rumah tangga mini warna putih-teal berlayar LED mata tersenyum dengan antena kecil di kepala"
      ],
      "draft-vid-cerita-komedi": [
          "Kucing oren gemuk berikat kepala koki yang tingkahnya sok jadi juri masakan ibu dan menjatuhkan mangkuk warna-warni",
          "Ayah berusaha bikin kopi kekinian ala kafe tapi salah takaran gula sampai mukanya kecut banget",
          "Anak kecil diam-diam pura-pura tidur lelap pas disuruh mandi sore sambil memeluk bantal guling",
          "Ibu lupa letakkan kacamata padahal kacamatanya lagi bertengger rapi di atas kepalanya sendiri",
          "Keluarga panik rebutan remote TV sebelum akhirnya semua malah ikut ketiduran di sofa"
      ],
      "draft-vid-standup-comedy": [
          "Kenapa emak-emak kalau bilang \"bentar ya cuma lihat-lihat\" di pasar ujung-ujungnya pulang bawa dua kresek",
          "Lucunya grup WhatsApp keluarga yang isinya 90 persen kirim gambar bunga ucapan selamat pagi",
          "Perjuangan diet dimulai hari Senin tapi selalu gagal setiap lewat tukang gorengan sore hari",
          "Fenomena charger HP yang paling sering hilang misterius tepat saat baterai tinggal 1 persen",
          "Beda ekspresi ayah saat beli barang hobi sendiri dibanding saat ditanya biaya listrik bulan ini"
      ],
      "draft-vid-sketsa-parodi": [
          "Parodi dua tetangga yang bilang \"eh nggak usah repot-repot\" pas ditawari kue tapi tangannya langsung sigap ambil toples",
          "Parodi ibu vs anak di pagi hari: anak baru bangun santai padahal ibu sudah kayak komandan upacara 17 Agustus",
          "Parodi pembeli online yang chat \"ready kak?\" jam 2 pagi lalu baru balas lagi minggu depannya",
          "Parodi suami istri menentukan mau makan apa malam ini: jawabannya \"terserah\" tapi ditolak semua",
          "Parodi dua teman janjian ketemuan jam 10 pagi: bilang \"udah di jalan\" padahal baru mau mandi"
      ],
      "draft-vid-dakwah-singkat": [
          "Kenapa doa yang belum terkabul hari ini sering kali sedang diganti Allah dengan yang jauh lebih baik",
          "Keajaiban sedekah subuh sekecil apa pun yang diam-diam melapangkan hati dan rezeki keluarga",
          "Adab sederhana memuliakan orang tua lewat ucapan lembut dan doa harian meski dari jauh",
          "Cara menenangkan hati saat diuji rasa cemas: ingat bahwa tidak ada ujian yang melebihi batas mampu kita",
          "Nikmat paling sering lupa disyukuri: bangun pagi dengan napas lega, sehat, dan keluarga masih berkumpul"
      ],
      "draft-vid-renungan-motivasi": [
          "Pelan-pelan saja, kamu tidak tertinggal dari siapa pun — bunga yang indah pun mekar di musimnya sendiri",
          "Di balik diamnya seorang ibu yang terlihat kuat, ada doa panjang setiap malam untuk kebaikan anak-anaknya",
          "Boleh kok merasa lelah dan berhenti sejenak menarik napas, asal jangan menyerah pada langkahmu",
          "Waktu berjalan cepat tanpa menunggu kita siap — luangkan 10 menit hari ini untuk memeluk keluarga tersayang",
          "Rumah yang paling menenangkan bukanlah yang paling mewah, melainkan tempat hati pulang tanpa pura-pura"
      ]
  };

  var RANDOM_PRIMARY_IDEAS_BY_ARCHETYPE = {
      "product_affiliate": [
          "Gamis voal sage green bahan adem anti-kusut dengan saku kanan-kiri",
          "Tumbler stainless 900ml warna mint yang menjaga es batu awet 12 jam",
          "Panci anti-lengket ceramic granite 24cm warna krem estetik",
          "Tas selempang kulit sintetis lembut muat HP, dompet, dan payung lipat",
          "Chopper bumbu mini USB tanpa kabel untuk dapur praktis ibu sibuk"
      ],
      "story_character": [
          "Kucing oren gemuk penjual bakso keliling yang selalu kehabisan kuah sebelum magrib",
          "Robot mini yang bingung kenapa benih bunga matahari tidak langsung tumbuh dalam 5 detik",
          "Petualangan semut kecil membawa remah kue ulang tahun pulang melewati genangan hujan",
          "Nenek pembuat kue tradisional yang dapurnya diam-diam dibantu burung gereja ramah",
          "Payung kuning tua yang rindu diajak jalan-jalan lagi saat musim hujan tiba"
      ],
      "dialogue_podcast": [
          "Trik ibu sibuk tetap sempat bikin konten animasi 15 menit sehari setelah anak tidur",
          "Cara mulai jualan affiliate lewat video animasi AI tanpa harus tampil wajah di kamera",
          "Ngobrol santai: kenapa konsisten upload 1 video pendek lebih kuat dari nunggu sempurna?",
          "Cerita seru pemula yang awalnya gagap teknologi sampai berhasil bikin video pertamanya di HP",
          "Tips mengatur waktu antara urus rumah, keluarga, dan belajar skill digital baru"
      ],
      "direct_sheet": [
          "Ibu muda Indonesia 30 tahun ramah, hijab dusty pink, cardigan krem, celana kulot putih, senyum hangat",
          "Kucing oranye gemuk menggemaskan memakai celemek biru pastel, kacamata bulat kecil, dan topi koki mini",
          "Anak laki-laki Indonesia 8 tahun ceria, rambut ikal rapi, jaket hoodie warna teal, celana pendek krem, sepatu kets putih",
          "Nenek Indonesia 62 tahun lembut berkacamata bulat, kebaya katun motif bunga pastel lembut, sanggul rapi",
          "Maskot botol tumbler warna mint bermata besar ekspresif dengan tangan-kaki mini lucu dan topi jerami kecil"
      ],
      "topic_explainer": [
          "Kenapa langit siang hari berwarna biru padahal cahaya matahari berwarna putih?",
          "Kenapa kucing hampir selalu memilih tidur di kardus paket daripada kasur mahal?",
          "Fakta unik: air di gelasmu hari ini usianya lebih tua daripada dinosaurus",
          "Kenapa suara kita sendiri terdengar aneh saat didengar lewat rekaman voice note HP?",
          "Kenapa potongan bawang merah bisa membuat mata kita tiba-tiba menangis?"
      ]
  };

  var CUSTOM_FIELD_FALLBACK_PRESETS = {
      "product": [
          "Panci anti-lengket granite 24cm warna krem",
          "Tumbler stainless pastel tahan dingin 12 jam",
          "Chopper bumbu dapur mini tanpa kabel"
      ],
      "product_usp": [
          "Bahan adem jatuh, jahitan rapi, nyaman dipakai aktivitas harian tanpa gerah",
          "Desain ergonomis, mudah dibersihkan, awet dipakai rutin setiap hari di rumah",
          "Praktis hemat waktu, kualitas kokoh, tampilan estetik cocok untuk keluarga"
      ],
      "cta": [
          "Cek varian warna lengkapnya di keranjang kuning kiri bawah ya!",
          "Klik keranjang kiri bawah mumpung stok warna favoritnya masih lengkap!",
          "Simpan videonya biar nggak lupa dan cek detail produknya di keranjang bawah ya!"
      ],
      "conflict_twist": [
          "Sempat terjadi salah paham lucu di tengah adegan sebelum akhirnya terungkap hal yang bikin hangat",
          "Rencana awalnya hampir gagal total, lalu muncul ide tak terduga yang menyelamatkan suasana",
          "Di akhir ternyata kejutan kecilnya justru datang dari tokoh yang paling diam sejak awal"
      ],
      "quote_hook": [
          "\"Ternyata nggak perlu tunggu sempurna dulu baru mulai — cukup 15 menit sehari yang konsisten.\"",
          "\"Yang paling bikin kaget bukan hasilnya, tapi betapa gampangnya setelah tahu trik kecil ini.\"",
          "\"Menurut kamu tim mana yang paling masuk akal? Coba tulis pilihanmu di komentar!\""
      ],
      "cutaway_focus": [
          "Potongan penampang bagian dalam yang memperlihatkan aliran energi/cairan bergerak jelas",
          "Zoom makro lapisan dalam objek dengan warna kontras bersih agar mudah dipahami pemula"
      ],
      "narration_mode": [
          "Voiceover Narator",
          "Karakter Berbicara Langsung"
      ],
      "punchline_twist": [
          "Ternyata hasil akhirnya di luar dugaan tapi malah bikin semua yang nonton ngakak hangat",
          "Ekspresi datar satu detik sebelum celetukan polos di akhir adegan bikin suasana pecah ketawa",
          "Ujung-ujungnya malah masalah sepele yang selesai dengan cara paling konyol dan akrab"
      ],
      "dalil_hikmah": [
          "\"Semoga hari ini hati kita Allah cukupkan dengan rasa syukur, sabar, dan kelapangan rezeki. Aamiin.\"",
          "\"Yang paling berharga di sisi-Nya bukan seberapa besar tampilannya, tapi seberapa tulus niat di hati.\"",
          "\"Mulailah hari dengan bismillah dan tutup lelahmu dengan alhamdulillah.\""
      ],
      "closing_quote": [
          "\"Tarik napas pelan, titipkan lelahmu hari ini pada Yang Maha Menjaga.\"",
          "\"Kamu sudah berjuang sejauh ini — izinkan hatimu beristirahat dengan penuh syukur malam ini.\"",
          "\"Peluk hangat orang terdekatmu hari ini selagi waktu masih mempertemukan.\""
      ]
  };

  var IDEA_BANK = [
      {
          "id": "idea-umkm-1",
          "category": "Affiliate / UMKM",
          "title": "Gamis adem anti gerah buat aktivitas seharian",
          "hook": "\"Keluar siang bolong kok tetap adem dan nggak lecek?\"",
          "topic": "Gamis voal sage green bahan adem anti-kusut untuk ibu aktif seharian dari pagi sampai sore",
          "recommendedVideo": "Asdos Affiliate",
          "recommendedStyle": "Kartun 3D Ekspresif",
          "tagLabel": "Affiliate"
      },
      {
          "id": "idea-umkm-2",
          "category": "Affiliate / UMKM",
          "title": "Tumbler es batu awet sampai sore",
          "hook": "\"Bikin es kopi jam 8 pagi, jam 5 sore es batunya masih utuh.\"",
          "topic": "Video promosi lucu tumbler insulated yang menjaga minuman tetap dingin seharian",
          "recommendedVideo": "Asdos Video Cerita Komedi Promosi",
          "recommendedStyle": "Diorama 3D Isometrik",
          "tagLabel": "Komedi Promosi"
      },
      {
          "id": "idea-umkm-3",
          "category": "Affiliate / UMKM",
          "title": "Bumbu dapur praktis 5 menit matang",
          "hook": "\"Masak enak buat keluarga nggak harus ribet ulek bumbu satu jam.\"",
          "topic": "Bumbu dapur instan rumahan siap pakai untuk masak cepat 5 menit tanpa repot ulek",
          "recommendedVideo": "Asdos Affiliate",
          "recommendedStyle": "Claymation Stop-Motion",
          "tagLabel": "Affiliate"
      },
      {
          "id": "idea-umkm-4",
          "category": "Affiliate / UMKM",
          "title": "Skincare ringan untuk kulit kusam",
          "hook": "\"Baru bangun tidur muka langsung kelihatan segar tanpa ribet 10 step.\"",
          "topic": "Serum wajah harian tekstur ringan cepat meresap dalam botol kaca pipet emas",
          "recommendedVideo": "Iklan Produk Komersial (Veo/Flow)",
          "recommendedStyle": "Sinematik Realistis",
          "tagLabel": "Iklan Produk"
      },
      {
          "id": "idea-fakta-1",
          "category": "Fakta Unik",
          "title": "Kenapa langit warnanya biru?",
          "hook": "\"Padahal cahaya matahari warnanya putih, lalu birunya datang dari mana?\"",
          "topic": "Kenapa langit di siang hari berwarna biru padahal cahaya matahari berwarna putih",
          "recommendedVideo": "Asdos Fakta Unik",
          "recommendedStyle": "Diorama 3D Isometrik",
          "tagLabel": "Fakta Unik"
      },
      {
          "id": "idea-fakta-2",
          "category": "Fakta Unik",
          "title": "Kenapa kucing selalu masuk kardus?",
          "hook": "\"Dibelikan kasur mahal, ujung-ujungnya tetap tidur di kardus paket.\"",
          "topic": "Alasan ilmiah kenapa kucing sangat suka masuk dan tidur di dalam kotak kardus sempit",
          "recommendedVideo": "Asdos Fakta Unik",
          "recommendedStyle": "Kartun 3D Ekspresif",
          "tagLabel": "Fakta Unik"
      },
      {
          "id": "idea-fakta-3",
          "category": "Fakta Unik",
          "title": "Air minummu lebih tua dari dinosaurus",
          "hook": "\"Air di gelasmu hari ini mungkin pernah diminum T-Rex jutaan tahun lalu.\"",
          "topic": "Fakta unik siklus air bumi yang membuat air minum kita hari ini sama dengan air di zaman dinosaurus",
          "recommendedVideo": "Explainer 3D Penampang (Curiosity)",
          "recommendedStyle": "Diorama 3D Isometrik",
          "tagLabel": "3D Explainer"
      },
      {
          "id": "idea-fakta-4",
          "category": "Fakta Unik",
          "title": "Kenapa suara sendiri terasa aneh di rekaman?",
          "hook": "\"Pas ngomong terasa merdu, pas dengar voice note sendiri kok beda banget?\"",
          "topic": "Kenapa suara kita terdengar berbeda saat direkam di HP dibanding yang kita dengar sendiri",
          "recommendedVideo": "Asdos Fakta Unik",
          "recommendedStyle": "Prompt visual 2d animation hand drawn indie",
          "tagLabel": "Fakta Unik"
      },
      {
          "id": "idea-cerita-1",
          "category": "Cerita & Dongeng",
          "title": "Kucing oren penjual bakso keliling",
          "hook": "\"Di sudut gang sore itu, ada gerobak bakso paling ramai yang koki-nya seekor kucing oren.\"",
          "topic": "Kisah lucu kucing oren pakai celemek yang berjualan bakso keliling dan selalu kehabisan kuah",
          "recommendedVideo": "Asdos Cerita",
          "recommendedStyle": "Kartun 3D Ekspresif",
          "tagLabel": "Cerita 3D"
      },
      {
          "id": "idea-cerita-2",
          "category": "Cerita & Dongeng",
          "title": "Semut kecil dan remah kue raksasa",
          "hook": "\"Sendirian tak sanggup mengangkat, tapi begitu teman datang semuanya berubah.\"",
          "topic": "Dongeng anak tentang semut kecil yang belajar pentingnya gotong royong saat menemukan potongan kue",
          "recommendedVideo": "Asdos Cerita",
          "recommendedStyle": "Kertas Guntingan (Papercut)",
          "tagLabel": "Dongeng"
      },
      {
          "id": "idea-cerita-3",
          "category": "Cerita & Dongeng",
          "title": "Nenek pembuat jamu dan kucing abu-abu",
          "hook": "\"Setiap subuh, aroma jahe hangat dari dapur nenek selalu membangunkan seluruh desa.\"",
          "topic": "Cerita hangat tentang seorang nenek ramah pembuat jamu tradisional ditemani kucing abu-abunya",
          "recommendedVideo": "Micro-Drama Sinematik",
          "recommendedStyle": "Anime Hangat Sinematik",
          "tagLabel": "Micro-Drama"
      },
      {
          "id": "idea-cerita-4",
          "category": "Cerita & Dongeng",
          "title": "Robot mini yang ingin belajar berkebun",
          "hook": "\"Robot kecil ini bingung kenapa benih bunga tidak langsung tumbuh dalam 5 detik.\"",
          "topic": "Cerita pendek menggemaskan tentang robot mini yang belajar sabar merawat bunga matahari pertamanya",
          "recommendedVideo": "Asdos Cerita",
          "recommendedStyle": "Dunia Balok Plastik",
          "tagLabel": "Cerita Balok"
      },
      {
          "id": "idea-komedi-1",
          "category": "Komedi",
          "title": "Kucing oren jadi juri masakan di dapur",
          "hook": "\"Baru aja ibu balik badan sebentar, mangkuk warna-warni udah dijatuhin sama si koki oren.\"",
          "topic": "Kucing oren pakai ikat kepala koki yang tingkahnya sok jadi juri masakan ibu di dapur",
          "recommendedVideo": "Cerita Komedi Pendek",
          "recommendedStyle": "Kartun 3D Ekspresif",
          "tagLabel": "Komedi"
      },
      {
          "id": "idea-komedi-2",
          "category": "Komedi",
          "title": "Emak-emak bilang \"Cuma lihat-lihat\"",
          "hook": "\"Katanya cuma lihat-lihat di pasar, pas keluar dua tangan penuh plastik belanjaan.\"",
          "topic": "Bit stand-up lucu soal kebiasaan belanja ibu-ibu yang niatnya cuma lihat-lihat tapi pulang bawa dua kresek",
          "recommendedVideo": "Stand-Up Comedy Animasi",
          "recommendedStyle": "Kartun 3D Ekspresif",
          "tagLabel": "Stand-Up"
      },
      {
          "id": "idea-dakwah-1",
          "category": "Dakwah & Renungan",
          "title": "Keajaiban sabar & syukur di pagi hari",
          "hook": "\"Kadang yang membuat hati tenang bukan ketika semua sempurna, tapi ketika kita belajar bersyukur.\"",
          "topic": "Tausiyah singkat menyejukkan tentang ketenangan hati lewat syukur dan doa di pagi hari",
          "recommendedVideo": "Video Dakwah & Kultum Singkat",
          "recommendedStyle": "Anime Hangat Sinematik",
          "tagLabel": "Dakwah"
      },
      {
          "id": "idea-dakwah-2",
          "category": "Dakwah & Renungan",
          "title": "Kamu tidak tertinggal dari siapa pun",
          "hook": "\"Pelan-pelan saja, bunga yang indah pun punya waktunya sendiri untuk mekar.\"",
          "topic": "Video renungan hati tentang berdamai dengan proses hidup dan mempercayakan langkah kepada Tuhan",
          "recommendedVideo": "Video Renungan & Muhasabah Hati",
          "recommendedStyle": "Anime Hangat Sinematik",
          "tagLabel": "Renungan"
      },
      {
          "id": "idea-edu-1",
          "category": "Edukasi & Anak",
          "title": "Kenapa bulan berubah-ubah bentuk?",
          "hook": "\"Bulan sebenarnya tidak pernah berubah bentuk. Yang berubah adalah sudut pandang kita.\"",
          "topic": "Penjelasan sederhana untuk anak SD tentang fase bulan sabit, separuh, dan purnama",
          "recommendedVideo": "Asdos Video Edukasi",
          "recommendedStyle": "Prompt visual Contemporary folk art",
          "tagLabel": "Edukasi"
      },
      {
          "id": "idea-edu-2",
          "category": "Edukasi & Anak",
          "title": "Belajar pecahan pakai potongan pizza",
          "hook": "\"Mana yang lebih besar, 1/3 atau 1/4 potongan pizza? Jangan sampai ketuker!\"",
          "topic": "Cara mudah mengajarkan konsep pecahan matematika 1/2, 1/3, dan 1/4 memakai animasi potongan pizza",
          "recommendedVideo": "Asdos Video Edukasi",
          "recommendedStyle": "Claymation Stop-Motion",
          "tagLabel": "Matematika"
      },
      {
          "id": "idea-edu-3",
          "category": "Edukasi & Anak",
          "title": "Ayo gosok gigi sebelum tidur",
          "hook": "\"Saat lampu dimatikan, kuman manis di gigi baru mulai pesta!\"",
          "topic": "Video edukasi ceria mengajak anak-anak rajin sikat gigi sebelum tidur melawan bakteri gula",
          "recommendedVideo": "Asdos Video Edukasi",
          "recommendedStyle": "Kartun 3D Ekspresif",
          "tagLabel": "Kebiasaan Baik"
      },
      {
          "id": "idea-edu-4",
          "category": "Edukasi & Anak",
          "title": "Bagaimana gunung berapi bisa meletus?",
          "hook": "\"Di bawah tanah yang tenang, ada dapur magma yang tekanannya terus naik.\"",
          "topic": "Animasi penampang cara kerja magma di bawah bumi hingga terjadi letusan gunung berapi",
          "recommendedVideo": "Explainer 3D Penampang (Curiosity)",
          "recommendedStyle": "Diorama 3D Isometrik",
          "tagLabel": "Sains"
      },
      {
          "id": "idea-obj-1",
          "category": "Object Talk",
          "title": "Curhatan wajan teflon di dapur",
          "hook": "\"Tolong ya, kalau goreng telur jangan pakai sodet besi, badanku baret semua!\"",
          "topic": "Animasi object talk lucu: wajan teflon punya mata dan mulut yang curhat soal cara merawatnya",
          "recommendedVideo": "Asdos Object Talk",
          "recommendedStyle": "Kartun 3D Ekspresif",
          "tagLabel": "Object Talk"
      },
      {
          "id": "idea-obj-2",
          "category": "Object Talk",
          "title": "HP lowbat ngobrol sama charger",
          "hook": "\"Baterai tinggal 2 persen masih aja dipakai scroll sambil tiduran!\"",
          "topic": "Percakapan kocak antara HP yang lemas baterai 2 persen dengan kabel charger di samping kasur",
          "recommendedVideo": "Asdos Object Talk",
          "recommendedStyle": "Claymation Stop-Motion",
          "tagLabel": "Object Talk"
      },
      {
          "id": "idea-obj-3",
          "category": "Object Talk",
          "title": "Kotak es krim yang isinya ikan bandeng",
          "hook": "\"Maaf ya nak, aku cuma kotak es krim, dalamnya ternyata ikan dari pasar.\"",
          "topic": "Animasi benda berbicara: kotak es krim di freezer yang merasa bersalah karena isinya ikan bukan es krim",
          "recommendedVideo": "Asdos Object Talk",
          "recommendedStyle": "Kartun 3D Ekspresif",
          "tagLabel": "Komedi"
      },
      {
          "id": "idea-pod-1",
          "category": "Podcast",
          "title": "Ibu sibuk tetap sempat bikin konten",
          "hook": "\"Bikin konten animasi nggak perlu 3 jam, cukup 15 menit setelah rumah tenang.\"",
          "topic": "Obrolan podcast santai dua karakter ibu rumah tangga tentang trik bagi waktu belajar animasi AI",
          "recommendedVideo": "Asdos Podcast",
          "recommendedStyle": "Kartun 3D Ekspresif",
          "tagLabel": "Podcast"
      },
      {
          "id": "idea-pod-2",
          "category": "Podcast",
          "title": "Debat santai: Kopi vs Teh pagi hari",
          "hook": "\"Tim kopi butuh melek cepat, tim teh butuh tenang dulu sebelum mulai kerja.\"",
          "topic": "Podcast animasi lucu dua karakter berdebat ringan soal enaknya minum kopi vs teh di pagi hari",
          "recommendedVideo": "Asdos Podcast",
          "recommendedStyle": "Prompt visual 2d animation hand drawn indie",
          "tagLabel": "Podcast"
      },
      {
          "id": "idea-pod-3",
          "category": "Podcast",
          "title": "Tips mulai jualan affiliate tanpa tampil wajah",
          "hook": "\"Malu depan kamera? Pakai karakter animasi aja buat review produk!\"",
          "topic": "Obrolan podcast inspiratif cara jualan affiliate pakai video animasi AI tanpa harus tampil wajah sendiri",
          "recommendedVideo": "Asdos Podcast",
          "recommendedStyle": "Voxel / Low-Poly Retro",
          "tagLabel": "Affiliate Tips"
      }
  ];

  var CORE_OMNI_REVISION_PROMPT = {
      "id": "prompt-1796855690026",
      "title": "Prompt Revisi Video Khusus Prompt Omni 1.2",
      "category": "Prompt Revisi",
      "tier": "official",
      "studioRole": "revision",
      "targetTool": "Omni 1.2",
      "isNewDraft": false,
      "upgradeLegacy": true,
      "shortSummary": "Aturan ketat anti-ngarang dialog untuk Omni 1.2: mengunci teks dialog verbatim kata-per-kata, pengucap & pendengar mulut tertutup.",
      "description": "Mengunci naskah dialog persis apa adanya, profil vokal, serta pemisahan tegas pembicara vs pendengar agar Omni 1.2 tidak mengarang atau menukar suara.",
      "promptText": "## ATURAN WAJIB OPTIMASI OMNI 1.2 (KUNCI DIALOG VERBATIM & ANTI-NGARANG)\nTERAPKAN ATURAN KETAT BERIKUT PADA SETIAP **PROMPT VIDEO (EN)** YANG DIHASILKAN AGAR OMNI 1.2 TIDAK MENGARANG DIALOG ATAU MENUKAR SUARA:\n1. **STRICT DIALOGUE LOCK (VERBATIM — ZERO IMPROVISATION):**\n   - Setiap kalimat yang diucapkan karakter WAJIB ditulis persis apa adanya di dalam tanda kutip dengan format blok ini di dalam Prompt Video:\n     `SPEAKER: [Nama + ciri visual singkat, misal Ibu Sari teal apron] | VOICE: [profil suara tetap, misal Warm clear Indonesian female, calm pitch] | EXACT VERBATIM LINE (Indonesian): \"[teks persis dari Naskah sesuai batas kata durasi klip]\"`\n   - DILARANG menyuruh generator berimprovisasi atau meringkas dialog — AI video WAJIB mengucapkan 100% persis kata demi kata di dalam tanda kutip.\n2. **LIP-SYNC & SILENT-LISTENER LOCK (WAJIB UNTUK 2+ KARAKTER):**\n   - Nyatakan dengan tegas **SIAPA** yang mulutnya berbicara dan **SIAPA** yang mulutnya tertutup rapat diam mendengarkan:\n     `ONLY [Pembicara] opens mouth and speaks cleanly. [Karakter lain di layar] keeps mouth COMPLETELY CLOSED, silently listening with subtle eye contact or nod only.`\n   - Maksimal **1 pembicara aktif** per timestamp beat. Jika bergantian dalam 1 klip, pisah dengan timestamp ketat (`[0-5s] ONLY A speaks \"...\" while B mouth closed -> [5-10s] ONLY B replies \"...\" while A mouth closed`).\n3. **ANTI-RAMBLE ENDING & DURASI PAS:**\n   - Hitung kata dialog secara ketat (~2.0–2.3 kata/detik + jeda napas akhir) dan tambahkan wajib di ekor setiap Prompt Video:\n     `Ending Audio: Speaker finishes exact sentence cleanly with 0.8s breathing pause and keeps mouth closed until clip ends. Ambient SFX only.`\n4. **AUDIO NEGATIVE GUARDRAIL (WAJIB TEMPEL DI TIAP PROMPT VIDEO):**\n   - Akhiri setiap Prompt Video dengan baris persis ini:\n     `Audio Guardrail: Speak ONLY the exact quoted Indonesian words. Zero ad-libbing, zero extra filler words, zero paraphrasing, zero gibberish, zero overlapping voices, zero unprompted background chatter.`"
  };

  var PROMOTED_OFFICIAL_PROMPTS = MIGRATED_OFFICIAL_VIDEO_PROMPTS.concat(MIGRATED_OFFICIAL_STYLE_PROMPTS, [CORE_OMNI_REVISION_PROMPT]);

  var DEFAULT_STYLE_BY_VIDEO = {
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

  global.ASDOS_STUDIO_CATALOG = {
    OFFICIAL_916_THUMBS: OFFICIAL_916_THUMBS,
    STYLE_GROUPS: STYLE_GROUPS,
    VIDEO_CATEGORY_FILTERS: VIDEO_CATEGORY_FILTERS,
    EXISTING_VIDEO_STUDIO_CATEGORY_MAP: EXISTING_VIDEO_STUDIO_CATEGORY_MAP,
    DEFAULT_STYLE_BY_VIDEO: DEFAULT_STYLE_BY_VIDEO,
    PROMOTED_OFFICIAL_PROMPTS: PROMOTED_OFFICIAL_PROMPTS,
    MIGRATED_OFFICIAL_VIDEO_PROMPTS: MIGRATED_OFFICIAL_VIDEO_PROMPTS,
    MIGRATED_OFFICIAL_STYLE_PROMPTS: MIGRATED_OFFICIAL_STYLE_PROMPTS,
    NEW_DRAFT_VIDEO_PROMPTS: [],
    NEW_DRAFT_STYLE_PROMPTS: [],
    CHARACTER_PRESETS: CHARACTER_PRESETS,
    LOCATION_PRESETS: LOCATION_PRESETS,
    CONTEXT_DETAIL_PRESETS: CONTEXT_DETAIL_PRESETS,
    RANDOM_PRIMARY_IDEAS_BY_VIDEO: RANDOM_PRIMARY_IDEAS_BY_VIDEO,
    RANDOM_PRIMARY_IDEAS_BY_ARCHETYPE: RANDOM_PRIMARY_IDEAS_BY_ARCHETYPE,
    CUSTOM_FIELD_FALLBACK_PRESETS: CUSTOM_FIELD_FALLBACK_PRESETS,
    IDEA_BANK: IDEA_BANK
  };
})(window);
