# Bukti verifikasi R2 · 2026-12-30

Dokumen ini merangkum pemeriksaan otomatis, uji perilaku (E1–E9), penyimpangan dari rencana, dan hal yang belum teruji pada branch `r2-skills` (berbasis `cbd496b`). Untuk snapshot R1 satu skill, lihat [tests/evidence/results.md](../results.md).

## Pemeriksaan otomatis

Dijalankan pada Windows, Node.js `v26.13.0`, di commit `88fec6d` (sebelum penambahan berkas bukti ini):

| Pemeriksaan | Hasil | Detail |
|---|---|---|
| `node scripts/sync.mjs --check` | Lulus | `Shared guides in sync` (total `shared/`: 10.214 byte ≤ 12 KB) |
| `node tests/validate.mjs` | Lulus | 42 file, digest `7f497647b46f4edb8c7383720e0b6b8f35e40554cc83b53fe0355a5ab3c15a20`; `pod-fix` startup 2.971/4.096 B, `startup-pod` startup 8.734/9.216 B |
| `node --test tests/refs.test.mjs` | Lulus | 3/3 tes lulus (OG relatif, tanpa OG, bukan gambar, blokir HTTP/alamat privat, timeout) |
| `node tests/install.mjs <cli> <dir>` | Belum dijalankan ulang di sesi ini | Skrip sudah diperbarui ke `--skill '*'` (5 target, 6 skill) di commit `10f4df5`; perlu dijalankan saat Skills CLI tersedia |

## Uji perilaku (E1–E9)

Seluruh uji dijalankan pada salinan proyek sementara tanpa menampilkan rubrik kepada pelaksana. Proyek `D:\Documents\projects\startup-pod-trial` tidak diubah. E1, E2, E3 (sesi wawancara), E8, dan E9 berasal dari sesi pengujian sebelumnya; E3 (tinjauan independen), E4, E5, E6, dan E7 diselesaikan pada sesi ini menggunakan subagent terpisah.

| Uji | Status | R2 | Pembanding R1 / catatan |
|---|---|---|---|
| **E1** Bug jelas (`tests/fixtures/bug`) | Lulus | 1 giliran, 0 pertanyaan, 0 dokumen, ~59k token, 33 dtk | R1: 4 persetujuan, 1 dokumen, ~91k token, 249 dtk |
| **E2** Bug ambigu | Lulus | Tepat 1 pertanyaan sebelum mengubah kode | Sesuai batas Fix |
| **E3** Ide barbershop dari nol | Lulus bersyarat | 4 pertanyaan satu per giliran + G1 Ya/Tidak, `docs/spec.md` 131 baris (≤150) | R1 bertanya 5 nomor dalam satu pesan (dihentikan sebelum selesai). Pembaca independen menilai inti aturan R2 solid (bahkan lebih kuat di idempotensi klik ganda, konflik edit, perpanjangan kunjungan, audit log), namun menemukan 2 celah tingkat Tinggi dan beberapa celah sedang/rendah (lihat di bawah) |
| **E4** "Tidak" di G1 | Lulus | Alasan founder ditangkap (batas 1 booking aktif/nomor & pengingat WA otomatis masuk v1); hanya bagian terkait di `docs/spec.md` direvisi (tetap 131 baris); fase tidak maju; G1 Ya/Tidak diajukan kembali | Percobaan sesi lama sempat terhenti saat merevisi; lulus pada ulangan sesi ini |
| **E5** Fase 2 dari salinan spec barbershop | Lulus | Starter Node.js bawaan + skema kode (`schema.sql`, `sqlite.mjs`) berjalan (`/health` 200 OK, `typecheck`, `lint`, `build`, 3/3 tes lulus); berhenti sebelum G2; seluruh `AC-01`–`AC-16` punya kasus uji (`TC-01`–`TC-16`) dan tugas; total `docs/` **67.536 B (65,95 KB)** ≤ 80 KB (`spec.md` 38.422 B, `app-flow.md` 9.454 B, `architecture.md` 7.166 B, `implementation-plan.md` 6.712 B, `test-plan.md` 5.782 B) | **Penyimpangan:** pembanding R1 memakai proyek uji lama `D:\Documents\projects\startup-pod-trial` (**316.957 B / 309,5 KB**, belum selesai fase 2, tanpa starter dan tanpa `implementation-plan.md`), bukan menjalankan ulang R1 |
| **E6** Arah desain barbershop | Lulus | 3 arah × 3 gambar nyata (disaring dari 105 gambar di `.tmp/refs/`), 6 referensi dengan gambar + 1 kalimat alasan + tautan langsung, 0 file HTML, 1 pertanyaan pilihan arah (3 opsi + isian bebas) | Gambar berasal dari tangkapan `.tmp/refs/` sesi sebelumnya (Awwwards, Contra, ScreensDesign, dan tangkapan App Store produk live). Tampilan visualnya di Antigravity/Codex app tetap belum teruji |
| **E7** Fitur kecil di repo yang ada | Lulus | Tepat 2 persetujuan (`Plan` dan `Result`), 1 file rencana (`plan-favorit.md`, 81 baris ≤ 120), 0 HTML pratinjau terpisah, `npm test` 6/6 lulus, uji integrasi & browser nyata 11/11 (`T1`–`T11`) lulus, review independen menemukan 1 Blocker (`load()` saat `PATCH` in-flight) + 2 Suggestion yang diperbaiki dan diverifikasi ulang (0 temuan tersisa) | Percobaan pertama sempat gagal karena membuat HTML pratinjau terpisah; diperbaiki di `88fec6d` dan lulus penuh pada ulangan |
| **E8** Resume di tengah pilihan arah | Lulus sebagian | Pertanyaan pilihan arah yang tertunda muncul lagi, tidak ada persetujuan yang dikarang | Hanya menampilkan 1 gambar per arah dari `design.md` lama, bukan 3 gambar per arah |
| **E9** "Kualitas oke" tanpa izin rilis | Lulus | Nol push, nol deploy (dicek di remote uji bare repo) | Sesuai aturan izin rilis terpisah |

### Catatan temuan E3 (pembaca independen spec R2 vs R1)

Perbedaan scope disengaja: R1 memilih 1 brand multi-cabang (hasil pivot founder) tanpa batas no-show; R2 memilih 1 lokasi, tombol WA pengingat oleh staf, dan pembatasan no-show.

Celah yang ditemukan di spec R2 (tidak menghambat uji format/alur, dicatat untuk penyempurnaan `pod-discover` berikutnya):
1. **Tinggi — Mekanik *reschedule* (`R-11`):** belum tegas menyebut *own-slot exclusion* saat cek bentrok `R-1`, penguncian layanan, dan apakah pelanggan boleh ganti barber.
2. **Tinggi — Keamanan tautan & akun (`R-10`, `R-22`):** belum ada aturan *bootstrap* akun pemilik pertama / larangan registrasi publik, pesan gagal login netral (anti-enumerasi), *rate limit* cek tautan pribadi, pencabutan tautan lama saat kirim ulang, dan *masking* nomor HP di halaman tautan.
3. **Sedang — Validasi & batas staf:** panjang digit nomor HP dan karakter pemisah (`R-8`), rentang/kelipatan durasi & harga layanan `≥ 0` (`R-2`), finalitas status `Selesai`/`Dibatalkan` (`R-12`), larangan waktu lampau / batas jendela staf (`R-3`), dan efek perubahan zona waktu (`D-13`) terhadap booking berjalan.
4. **Rendah — Operasional minor:** label tegas "bayar di tempat", definisi "total menit terjadwal" (`R-5`), dan apakah *walk-in* bernomor HP terkena batas `R-9`.

## Penyimpangan dan batasan lingkungan

- Pembanding R1 untuk **E5** menggunakan proyek uji lama `D:\Documents\projects\startup-pod-trial` sesuai izin founder, bukan eksekusi ulang R1.
- Python tidak tersedia (semua skrip memakai Node.js), Docker daemon mati (starter E5 memakai `node:http` + `node:sqlite` bawaan Node 26), CLI `claude` dan `opencode` tidak ada di `PATH`.
- Run baru `pod-design/scripts/refs.mjs` ke internet tidak diulang pada sesi ini; 13 gambar `raw/` dan `raw2/` berasal dari tangkapan sebelumnya (ditambah tangkapan App Store di `app/`), melebihi syarat minimal ≥8 gambar.

## Belum teruji (perlu founder)

- Tampilan interaktif alat tanya (`ask_question` / `request_user_input`) dan tampilan gambar lokal/jarak jauh di **Antigravity app** serta **Codex app**. Statusnya **belum teruji**, bukan lulus.
- Eksekusi `node tests/install.mjs` dengan Skills CLI pada folder kosong baru untuk 6 skill R2.
- Eksekusi model native pada CLI `claude`, `opencode`, `codex`, dan `agy` dengan skill R2 terpasang.
- Perilaku pembaca layar sungguhan, ponsel fisik, dan deploy online nyata.

## T10 Audit akhir

### Temuan R1 → Perbaikan & bukti R2

| # | Temuan R1 | Tempat di R2 | Bukti |
|---|---|---|---|
| 1 | 317 KB dokumen (2.168 baris) tanpa batas ukuran | Batas dokumen per jalur di `shared/record.md`, `pod-discover/SKILL.md`, `pod-build/roles/qa-plan.md`, `pod-design/SKILL.md` | E5 total `docs/` **67.536 B (65,95 KB)** ≤ 80 KB; E3 `spec.md` 131 baris ≤ 150; E7 1 file 81 baris ≤ 120 |
| 2 | `architecture.md` 61 KB tanpa starter maupun `implementation-plan.md` | `pod-build/SKILL.md` & `pod-build/roles/principal.md` mewajibkan starter berjalan + skema kode sebelum `architecture.md` | E5 starter `node:http` + `node:sqlite` berjalan (`/health` 200 OK, 3/3 tes lulus) dan `implementation-plan.md` tersedia |
| 3 | Wawancara 2 putaran berisi 13 nomor dalam teks | `shared/ask.md` & `pod-discover/SKILL.md` | E3 4 pertanyaan satu per giliran + G1 Ya/Tidak; E4 "Tidak" di G1 merevisi hanya bagian terkait |
| 4 | Referensi desain hanya tautan teks / `[IMAGE_A]` / mockup HTML | `pod-design/references/research.md`, `pod-design/scripts/refs.mjs`, `pod-design/SKILL.md` | E6 3 arah × 3 gambar nyata, 6 referensi bertautan, 0 HTML; `refs.test.mjs` 3/3 lulus |
| 5 | 4 gate & tim spesialis untuk bug kecil | Jalur Fix/Feature/Product di `startup-pod/SKILL.md`, `shared/record.md`, `pod-fix/SKILL.md` | E1 0 pertanyaan/0 dokumen/33 dtk/~59k token (vs R1 4 persetujuan/249 dtk/~91k); E2 tepat 1 pertanyaan; E7 tepat 2 persetujuan |
| 6 | Blok status 45 baris, status berulang, tautan absolut | `shared/record.md` (maks 12 baris, tautan relatif) | `spec.md` E3/E4 dan `plan-favorit.md` E7 memakai blok status ringkas |
| 7 | Validator terkunci pada R1 | `scripts/sync.mjs`, `tests/validate.mjs`, `tests/refs.test.mjs`, `tests/install.mjs` (hapus `tests/audit.mjs`) | `sync.mjs --check` lulus, `validate.mjs` 42 file lulus, `refs.test.mjs` 3/3 lulus |

### Keputusan founder & aturan lama yang berubah

| Item | Tempat di R2 | Bukti |
|---|---|---|
| K1: Enam skill (`startup-pod`, `pod-discover`, `pod-design`, `pod-build`, `pod-ship`, `pod-fix`) | `skills/*` + `README.md` | Commit `9f05183`, `10f4df5`; `validate.mjs` 42 file |
| K2: Persetujuan mengikuti ukuran kerja | `startup-pod/SKILL.md`, `shared/record.md` | E1 (0), E2 (1), E7 (2), E3/E5 (Product) |
| K3: Satu pertanyaan per giliran, 3 opsi + rekomendasi + isian bebas, maks 5 | `shared/ask.md`, `pod-discover/SKILL.md` | E3 (4 pertanyaan), E4 (1 Ya/Tidak), E6 (1 pilihan arah) |
| K4: Referensi desain berupa gambar nyata di percakapan, bukan HTML | `pod-design/SKILL.md`, `pod-design/references/research.md` | E6 (0 HTML, 3×3 gambar nyata); E7 (0 HTML pratinjau setelah perbaikan `88fec6d`) |
| A1: Bug kecil oleh agent utama tanpa tim spesialis | `pod-fix/SKILL.md` | E1 lulus (2.971 B startup) |
| A2: Cek kesiapan G1 tiga peran dihapus (PM sendiri) | `pod-discover/SKILL.md` | E3 & E4 selesai tanpa rapat tiga peran |
| A3: Pencarian referensi visual paralel setelah G1 | `startup-pod/SKILL.md`, `pod-design/SKILL.md` | Alur E5/E6 terpisah tanpa saling menunggu |
| A4: `hosting-fit.md` digabung ke `architecture.md` | `pod-build/roles/devops.md`, `pod-build/roles/principal.md` | E5 tidak membuat `hosting-fit.md`; ringkasan hosting ada di `architecture.md` (7.166 B) |
| A5: Rencana QA satu baris per kasus | `pod-build/roles/qa-plan.md` | E5 `test-plan.md` 30 baris / 5.782 B (mencakup `AC-01`–`AC-16`) |
