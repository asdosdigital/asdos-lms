# Papan Draf Revisi Sementara (revisi.md)

_Status: Kode & Aset Siap Commit/Push — Tinggal sinkronisasi payload akhir ke Supabase setelah GitHub Pages aktif._

## Checklist Rollout Aman Tahap 2 (Zero-Downtime)
1. Commit & push kode (`lms-db.js`, `admin.html`, `builder.html`, `prd.md`, `revisi.md`) + 29 file gambar di `assets/lms-media/` ke `origin/main`.
2. Verifikasi file `https://akademianimasi.my.id/assets/lms-media/courses-01-299ce14d07.jpg` sudah merespons `200 OK` di GitHub Pages.
3. Update 5 baris `lms_global_settings` di Supabase dari backup termigrasi (`migrated_rows_ready_for_supabase.json`) agar ukuran DB turun dari **3.505 MB → ~79 KB**.
4. Bersihkan `revisi.md` ini kembali ke Standby setelah langkah 1–3 selesai.
