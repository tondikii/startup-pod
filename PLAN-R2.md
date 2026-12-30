# PLAN-R2 · checkpoint aktif

> **Status:** T1–T10 selesai (uji perilaku otomatis/subagent selesai; tampilan alat tanya & gambar di Antigravity/Codex app tetap **belum teruji** oleh founder). R2 sudah ada di `main`. Uji native di Claude Code sampai Final dan perbaikannya: [bukti](tests/evidence/r2/native-claude.md).
> **Sesi penerus:** cocokkan centang di bagian Pekerjaan dengan `git log` dan jalankan pemeriksaan otomatis di bagian Verifikasi, lalu lanjut dari item terbuka pertama.

## startup-pod R2: enam skill, wawancara interaktif, referensi desain asli, dokumen seperlunya

## Context

R1 patuh pada gate, tetapi berat dipakai. Uji barbershop (`D:\Documents\projects\startup-pod-trial`, Antigravity, commit `cbd496b`) masih di fase 2 dan sudah menghasilkan enam dokumen, padahal starter, plan dan layar belum ada. Founder juga menolak tiga hal: hanya satu skill, wawancara berupa daftar teks, dan pilihan desain berupa halaman HTML.

Hasil yang dituju: mutu akhir tetap, token dan waktu tunggu turun, dan pengalaman founder interaktif.

### Temuan

| # | Bukti | Penyebab di skill |
|---|---|---|
| 1 | 317 KB dokumen (2.168 baris): test-plan 75, app-flow 64, architecture 61, spec 42, design 42, hosting 34. Kira-kira 80 ribu token sekali baca. | Tidak ada batas ukuran. `roles/qa.md` meminta "all valuable scenarios" (jadi 79 kasus, 47 di antaranya P0). `templates/spec.md` meminta penelusuran dua arah. |
| 2 | `architecture.md` 61 KB menyatakan belum ada scaffold maupun `implementation-plan.md`. | `principal.md` meminta starter lebih dulu, tetapi tidak menjadikannya keluaran pertama yang wajib. |
| 3 | Dua putaran wawancara: 13 nomor, banyak yang berisi beberapa pertanyaan. Founder menjawab hampir semuanya "ikut rekomendasi". | `pm.md` tidak menyebut alat tanya milik harness, jumlah maksimal, atau bentuk opsi. |
| 4 | Referensi desain hanya nama produk dan URL beranda berlabel "ringkasan pencarian". Gambar masih `[IMAGE_A]`, lalu diganti mockup HTML. | `research.md` membolehkan tautan saja dan tidak menjelaskan cara mengambil, menilai atau menampilkan gambar. |
| 5 | Empat gate dan rantai PM, Principal, engineer, QA berlaku untuk bug kecil. | `SKILL.md` baris penutup dan `gates.md`. |
| 6 | Blok status 45 baris, status diulang di kepala tiap dokumen, tautan absolut `file:///d:/...`. | `state.md` tidak membatasi ukuran atau bentuk tautan. |
| 7 | `tests/` memeriksa tautan dan berkas R1. Tidak ada yang mengukur jumlah pertanyaan, ukuran dokumen atau gambar. | `audit.mjs` terkunci pada 138 baris BUILD.md dan path lama. |

### Keputusan founder (30 Desember 2026)

1. Enam skill: `startup-pod`, `pod-discover`, `pod-design`, `pod-build`, `pod-ship`, `pod-fix`.
2. Jumlah persetujuan mengikuti ukuran kerja.
3. Pertanyaan satu per satu, 3 opsi dengan rekomendasi dan isian bebas, maksimal 5. Sisanya default yang dikonfirmasi sekali.
4. Referensi desain berupa gambar karya nyata di percakapan, bukan HTML.

### Aturan lama yang ikut berubah (disetujui bersama rencana ini)

- **Bug kecil dikerjakan agent utama**, tanpa tim spesialis. Pemeriksa independen hanya untuk risiko nyata. Ini mengecualikan keputusan B2.
- **Cek kesiapan G1 oleh tiga peran dihapus.** PM memeriksa sendiri. Satu spesialis dipanggil hanya bila satu risiko teknis menentukan scope.
- **Pencarian referensi visual mulai tepat setelah G1**, paralel dengan UX. Dulu menunggu `app-flow.md`. Pembuatan layar tetap menunggu alur.
- **Tidak ada `hosting-fit.md`.** Hasil DevOps menjadi satu bagian di `architecture.md`.
- **Rencana QA satu baris per kasus.** Langkah rinci ditulis langsung sebagai kode tes di fase 4.

Tetap berlaku: spesialis sungguhan untuk fitur dan produk, dua review desain (arah, preview), satu penulis per file, E2E di fase 4, izin rilis terpisah, satu core lintas harness.

## Rancangan

### Jalur kerja

| Jalur | Dipakai saat | Persetujuan | Dokumen |
|---|---|---|---|
| **Fix** | Bug atau perubahan kecil dalam perilaku yang sudah disepakati | 0 bila perilaku yang benar jelas, 1 bila ambigu | Tidak ada. Bukti di chat dan pesan commit |
| **Feature** | Kemampuan baru di produk yang sudah ada | 2: rencana, hasil akhir | Satu file, maks 120 baris |
| **Product** | Produk baru atau perubahan besar | 4: G1, G2, G3, Final | Sesuai batas di bawah |

- Fix naik ke Feature bila mengubah kebutuhan, UX yang disepakati, skema data, atau kontrak antar modul.
- Arah dan preview desain hanya muncul bila ada bahasa visual baru. Fitur di produk lama memakai sistem desain yang ada.
- Push, merge, publikasi, deploy dan pembelian selalu butuh izin tersendiri di semua jalur.

### Batas dokumen jalur Product

| File | Maks baris | Isi |
|---|---:|---|
| `spec.md` | 150 | Masalah, pengguna, scope, alur kritis, aturan, AC, default |
| `app-flow.md` | 180 | Navigasi, layar, state yang tidak standar |
| `architecture.md` | 180 | Keputusan, alasan, hosting. Skema dan kontrak ditautkan ke kode |
| `design.md` | 80 | Arah terpilih, token, tautan referensi |
| `test-plan.md` | 100 | Satu baris per kasus: ID, AC, prioritas, metode, skenario → hasil |
| `implementation-plan.md` | 150 | Checklist R1 yang sudah ada |

Satu baris maksimal sekitar 200 karakter. Bila lewat batas, buang pengulangan dulu. Boleh melebihi hanya dengan alasan satu kalimat ke founder. Dilarang: matriks penelusuran terpisah, tabel kontras, wireframe ASCII, status di kepala tiap file, tautan absolut. Aturan bisnis dan AC tidak boleh dibuang demi batas ini.

### Struktur repo

```text
shared/            ask.md  record.md  team.md  hosts.md  git.md      (sumber tunggal)
scripts/sync.mjs   menyalin shared/ ke skills/*/references/shared/
skills/
  startup-pod/     SKILL.md
  pod-discover/    SKILL.md  templates/spec.md
  pod-design/      SKILL.md  references/{ux,research,craft}.md  scripts/refs.mjs
  pod-build/       SKILL.md  roles/{principal,devops,backend,frontend,qa-plan}.md
                   references/{plan,build}.md  templates/implementation-plan.md
  pod-ship/        SKILL.md  roles/{qa,reviewer}.md  references/{verification,release}.md
  pod-fix/         SKILL.md
```

Skills CLI hanya mendokumentasikan pemasangan folder skill masing-masing, tanpa mekanisme berkas bersama. Karena itu berkas bersama disalin saat pengembangan, bukan ditautkan keluar folder. Salinan tidak menambah token karena hanya dibaca bila perlu.

### Pemindahan isi R1

| Asal di `skills/startup-pod/` | Tujuan |
|---|---|
| `SKILL.md` | Router di `startup-pod/SKILL.md`, aturan delegasi di `shared/team.md` |
| `references/{gates,state}.md` | `shared/record.md` |
| `harness/*.md` (4 file) | `shared/hosts.md`, satu tabel |
| `references/git.md` dan pemicu publikasi dari `release.md` | `shared/git.md` |
| `roles/pm.md`, `templates/spec.md` | `pod-discover` |
| `roles/{ux,design}.md`, `references/research.md` | `pod-design` |
| `roles/{principal,devops,backend,frontend}.md`, `references/{foundation,plan,build}.md`, bagian penulis dari `review.md`, bagian fase 2 dari `qa.md` | `pod-build` |
| `roles/{reviewer,qa}.md` (fase 4), `references/{verification,release}.md`, sisa `review.md` | `pod-ship` |

Pertahankan aturan yang mencegah kesalahan nyata: anti-overwrite, bukti per item, respons usang, migrasi, rilis pertama. Buang kalimat yang hanya mengulang kemampuan umum model.

### Nasib aturan R1 dari gates, state dan git

| Aturan R1 | Tempat di R2 |
|---|---|
| Tabel G1, arah, preview, G2, G3, Final | `shared/record.md`, tabel persetujuan |
| Persetujuan eksplisit pada objek dan revisi, pujian atau diam bukan persetujuan, tidak dirangkap | `shared/record.md`, "What counts as approval" |
| Perubahan hanya membuka ulang gate terkait | `shared/record.md` |
| Izin mutu bukan izin rilis | `shared/record.md`, `shared/git.md`, `pod-ship` |
| Satu penulis catatan, satu blok status, tanpa rahasia, tidak disimpan di folder skill | `shared/record.md`, "Status block" |
| Resume membandingkan catatan dengan keadaan nyata, pertanyaan tertunda diulang, rilis terputus diperiksa dulu | `shared/record.md`, "Resume" |
| Pakai ulang worker, tanpa compact rutin, reviewer konteks baru | `shared/team.md` |
| Lima aturan Git | `shared/git.md`, butir 1–6 |

Yang dibuang atau berubah, beserta alasannya:

| Aturan R1 | Alasan |
|---|---|
| Handoff ringkas bila penyimpanan tidak tersedia | Semua harness target dapat menulis ke proyek |
| Rujukan ID pesan untuk tiap persetujuan | Tidak tersedia seragam antar harness. Kutipan, hash pendek dan tanggal cukup untuk melacak |
| Riwayat keputusan dan delta kerja rinci di blok status | Penyebab blok 45 baris. Riwayat ada di Git |
| Frontend membantu Design untuk framework yang sulit | Starter sudah berjalan sebelum layar dibuat |
| Bertanya dulu sebelum menyimpang dari versi stabil terbaru | Principal memilih set terbaru yang saling cocok dan mencatatnya satu baris. Founder ditanya hanya bila biaya, scope atau dukungan berubah |

### Isi wajib per file baru

**`shared/ask.md`**
- Pakai alat tanya milik harness. Cek daftar alat yang benar-benar ada, jangan menebak.

| Harness | Alat | Catatan |
|---|---|---|
| Claude Code | `AskUserQuestion` | Isian bebas otomatis |
| Antigravity | `ask_question` | Isian bebas otomatis, jangan tambah opsi "Lainnya" |
| Codex | `request_user_input` | Di luar Plan mode mungkin perlu `[features] default_mode_request_user_input = true` di `~/.codex/config.toml`. Beri tahu founder sekali, jangan ubah sendiri |
| OpenCode | `question` | Isian bebas selalu ada, izin lewat `permission.question` |
| Lainnya atau gagal | Teks | Satu pertanyaan per pesan, opsi 1–3, dan "atau tulis jawabanmu" |

- Satu pertanyaan per panggilan. Tepat 3 opsi, rekomendasi di urutan pertama, tiap opsi satu kalimat akibatnya. Tanpa ID internal atau istilah teknis yang tidak perlu.
- Pertanyaan berikutnya disesuaikan dengan jawaban sebelumnya.
- Konfirmasi: opsi "Ya" dan "Tidak". Alasan yang diketik langsung dipakai. Bila "Tidak" tanpa alasan, ajukan satu pertanyaan lanjutan berisi 3 dugaan perubahan dan isian bebas.
- Kuota: Product 5, Feature 3, Fix 1. Konfirmasi dan lanjutan "Tidak" tidak dihitung.
- Worker tidak bertanya ke founder. Mereka mengirim pertanyaan, alasan, opsi dan rekomendasi ke agent utama.
- Jawaban kosong, dibatalkan atau disetujui otomatis bukan persetujuan. Bila alat gagal sekali, pakai teks sampai sesi berakhir.
- Masalah yang diketahui: modal Antigravity desktop Windows 2.40.0–2.41.1 gagal saat submit bila ada hook global `PreToolUse` `"*"`. CLI 1.5.32 menggantung pada `toolPermission: always-proceed`.

**`shared/record.md`** — tabel jalur dan persetujuan di atas, aturan revisi, dan satu blok status maksimal 12 baris di dokumen aktif: jalur dan fase, yang ditunggu, persetujuan (objek, hash pendek, kutipan), yang belum diizinkan, bukti terakhir, langkah berikut. Aturan resume R1 dipadatkan.

**`shared/team.md`** — syarat delegasi, brief worker maksimal 15 baris (tujuan, bagian file yang dibaca, area tulis, cara lulus), laporan maksimal 12 baris, batas dokumen, dan pemakaian ulang worker. Model hemat untuk mengambil referensi dan menjalankan tes, model terkuat untuk keputusan produk, arsitektur, desain dan review, bila harness mendukung. Bila delegasi tidak ada, tetap ikuti aturan R1.

**`startup-pod/SKILL.md`** — tentukan jalur, cari status, lalu muat skill saudara lewat nama atau `../<nama>/SKILL.md`. Bila tidak terpasang, beri perintah pasangnya. Urutan Product:

```text
pod-discover → G1 → pod-build: starter + skema ─┐
                    pod-design: referensi → arah ├→ preview 1–2 layar → semua layar → G2
                    pod-design: UX flow → QA plan┘
G2 → pod-build → G3 → pod-ship → Final → rilis bila diizinkan
```

**`pod-discover`** — baca repo dulu, pilih maksimal 5 keputusan yang paling mengubah produk, tanya satu per satu, tulis `spec.md`. G1 adalah satu pertanyaan Ya/Tidak yang menampilkan ringkasan maksimal 10 baris dan maksimal 7 default. Pertanyaan biaya, skala dan hosting masuk default kecuali menentukan scope.

**`pod-design/references/research.md`**
1. Rumuskan kategori, audiens, platform dan karakter dalam satu kalimat.
2. Kumpulkan minimal 12 kandidat dari tiga jalur paralel: karya kurasi sekategori, produk live, kategori lain dengan masalah serupa. Temukan halaman lewat web search, misalnya `site:awwwards.com/sites barber`.
3. Ambil gambar dengan urutan: pencarian gambar milik harness, `scripts/refs.mjs`, lalu tangkapan layar situs live. Buka setiap gambar sebelum ditampilkan.
4. Saring. Nilai 1–5 untuk komposisi, tipografi, kekhasan, kecocokan, dan ketahanan pada data nyata. Lolos bila rata-rata minimal 4 dan tidak ada nilai di bawah 3. Tolak tema marketplace, gambar OG generik dan listicle. Karya di atas 4 tahun perlu alasan.
5. Tampilkan **3 arah**, masing-masing 3 gambar nyata, warna, tipografi, kesan dan cocok untuk siapa. Lalu **4–6 referensi** dengan gambar, satu kalimat alasan dan tautan langsung. Tandai rekomendasi.
6. Tanya arah lewat `ask.md`. Campuran arah ditulis di isian bebas.
7. Dilarang di tahap arah: HTML, mockup buatan sendiri, wireframe ASCII, tabel kontras. Kontras dicek pada palet terpilih saat preview.

Akses sumber saat diuji 30 Desember 2026:

| Sumber | Hasil |
|---|---|
| Awwwards `/sites/<slug>` | Bisa. Gambar besar dan label penghargaan. Halaman `/websites/?` dilarang robots.txt |
| ScreensDesign `/showcase/<slug>` | Bisa. Pratinjau aplikasi mobile |
| Land-book, Siteinspire, Lapa Ninja, Godly, Curated, Minimal Gallery, One Page Love, Dark Design | Halaman daftar terbuka dan memuat gambar |
| Mobbin, Refero, Page Flows | Terbuka sebagian. Pakai hanya yang benar-benar terlihat |
| Dribbble, Behance, SaaSFrame | Menolak pengambilan otomatis. Pakai pencarian gambar harness, jangan diakali |

Cara menampilkan: Codex app memakai gambar Markdown, dengan file lokal bila gambar jarak jauh tampil kosong. Antigravity memakai artifact Markdown dengan `![keterangan](path absolut)` di folder artifact. Terminal memakai tautan langsung dan path file, sambil mengatakan gambar tidak bisa tampil di sana. Gambar pihak ketiga disimpan di folder sementara, tidak di-commit.

**`pod-design/scripts/refs.mjs`** — Node tanpa dependensi. Input daftar URL halaman, output JSON (judul, `og:image`, label penghargaan, dimensi, path) dan gambar tersimpan. Paralel maks 6, timeout 15 detik, patuhi robots.txt, hanya HTTPS ke host publik, hanya `image/*`, maks 5 MB. URL gambar relatif diselesaikan terhadap halaman. Satu kegagalan tidak menghentikan yang lain.

**`pod-design/references/craft.md`** — preview 1–2 layar di framework target pada starter, bukan HTML terpisah. Aturan R1 soal fixture, teks panjang, viewport dan render langsung dipertahankan.

**`pod-build`** — keluaran pertama Principal adalah starter yang berjalan dan skema dalam kode, baru `architecture.md`. DevOps membandingkan maksimal 2 pasangan hosting. QA plan: satu smoke per alur utama, kasus dengan bukti sama digabung menjadi tabel parameter, P0 hanya untuk penghambat rilis.

**`pod-ship`** — isi fase 4 R1. Bisa dipanggil sendiri pada branch apa pun. Review dan QA paralel pada revisi yang sama.

**`pod-fix/SKILL.md`** — mandiri, tanpa wajib membaca file lain:
1. Baca kode dan tes terdekat. Reproduksi lewat tes yang gagal karena bug itu.
2. Bila perilaku yang benar tidak jelas dari kode, tes, spec atau laporan, ajukan satu pertanyaan.
3. Perbaiki sekecil mungkin, jalankan tes itu lalu tes terkait.
4. Panggil satu pemeriksa independen hanya untuk akses, uang, data atau migrasi, konkurensi, dan kontrak bersama.
5. Laporkan maksimal 8 baris: penyebab, perubahan, bukti, risiko. Tanpa dokumen, gate atau tim.

**Deskripsi skill** — masing-masing maksimal 300 karakter, menyebut kapan dipakai dan kapan skill lain lebih tepat. `pod-fix` untuk bug, `startup-pod` untuk pekerjaan ujung ke ujung dan resume.

## Revisi desain (30 Desember 2026, setelah T10)

Founder belum puas dengan pencarian referensi, tampilannya dan hasil desain. `pod-design` kini mengikuti `ui-ux-design` dari `startup-skills`. Bagian ini mengganti isi `research.md` dan `craft.md` di atas serta syarat E6.

- **Referensi:** 3–5 pencarian paralel (tugas, tata letak, platform), pindai 10–20 gambar kecil, dalami 3–6. Kuota 12 kandidat dan skor 1–5 dihapus.
- **Arah:** 2–3 opsi dengan gambar asli, tautan, kelemahan dan satu rekomendasi. Keputusan 4 tetap: gambar asli memimpin. Studi HTML buatan sendiri hanya pelengkap berlabel.
- **Layar:** bahasa visual baru dibuat di HTML/CSS/JS dalam `design/`, tanpa menunggu starter. Frontend memindahkannya ke framework dan membandingkan hasilnya. Produk dengan sistem desain tetap dibuat langsung di aplikasi.
- **Dasar:** `ui-ux-design` tertulis memakai komponen produksi. Hasil Rally berupa HTML karena stack-nya memang tanpa framework. Uji pindah layar Schedule Rally ke React, Vite dan Tailwind: [bukti](tests/evidence/r2/design-port.md).
- **Belum teruji:** satu sesi penuh `pod-design` versi ini, dan pemindahan ke native.

## Pekerjaan

Kerjakan di branch `r2-skills`. Commit lokal per task, tanpa push. Centang hanya setelah pemeriksaannya lulus.

- [x] **T1 Rekam keputusan.** Salin rencana ini ke `PLAN-R2.md` sebagai checkpoint. Tambah §15 "Revisi R2" di `BRAINSTORM.md` berisi feedback, keputusan dan aturan yang berubah. Arahkan `HANDOFF.md` dan kepala `BUILD.md` ke `PLAN-R2.md`, tandai BUILD sebagai arsip R1. *Cek:* hanya satu status aktif. *(Bukti: commit `25fc7fa`)*
- [x] **T2 Validator dulu.** Tulis `scripts/sync.mjs` (`--check` gagal bila salinan berbeda). Perluas `tests/validate.mjs` untuk semua `skills/*`: frontmatter dan nama folder cocok, deskripsi ≤300 karakter, semua file terjangkau dari `SKILL.md`, tautan tidak keluar folder kecuali `../<skill saudara>/SKILL.md`, dan batas ukuran. *Cek:* gagal pada struktur R1, lulus di akhir T7. *(Bukti: commit `25fc7fa`, `sync.mjs --check` & `validate.mjs` lulus 42 file)*
- [x] **T3 `shared/`**, lima file. *Cek:* total ≤12 KB, setiap aturan `gates.md`, `state.md` dan `git.md` R1 punya tempat baru atau alasan dibuang di `PLAN-R2.md`. *(Bukti: commit `9f05183` & `88fec6d`; total `shared/` 10.214 B)*
- [x] **T4 `pod-fix`** dan **T5 `pod-discover`**. *Cek:* konteks awal `pod-fix` ≤4 KB. E1–E4 di bawah lulus. *(Bukti: commit `9f05183`; `pod-fix` 2.971 B; E1, E2, E4 lulus, E3 lulus bersyarat)*
- [x] **T6 `pod-design`** beserta `refs.mjs` dan `tests/refs.test.mjs` (server lokal: OG relatif, tanpa OG, bukan gambar, timeout, robots). Pengecualian host lokal hanya lewat opsi khusus tes. *Cek:* tes lulus dan satu run nyata menghasilkan ≥8 gambar yang bisa dibuka. *(Bukti: commit `9f05183`; `refs.test.mjs` 3/3 lulus; 13 gambar `raw/`+`raw2/` di tangkapan sebelumnya)*
- [x] **T7 `pod-build`, `pod-ship`, `startup-pod`.** Hapus file lama di `skills/startup-pod/` setelah pemetaan selesai. *Cek:* validator lulus, konteks awal `startup-pod` ≤9 KB (R1 sekitar 10,7 KB). *(Bukti: commit `10f4df5` & `88fec6d`; `startup-pod` 8.734/9.216 B; 42 file lulus)*
- [x] **T8 Pemasangan dan README.** Ubah `tests/install.mjs` ke `--skill '*'`, lima target paralel, masing-masing 6 skill. README: tabel enam skill, contoh prompt, dan `npx skills add tondikii/startup-pod --skill '*'`. Jelaskan bahwa pengguna lama perlu perintah add itu untuk mendapat skill baru. Hapus `tests/audit.mjs` karena terkunci pada R1. Bukti R1 di `tests/evidence/` tidak diubah, diberi catatan bahwa itu snapshot R1. *(Bukti: commit `10f4df5`; uji eksekusi ulang `tests/install.mjs` belum dijalankan di sesi ini)*
- [x] **T9 Uji perilaku** di bawah, perbaiki, ulangi yang gagal. Simpan hasil di `tests/evidence/r2/`. *(Bukti: `tests/evidence/r2/README.md`; E1, E2, E4, E5, E6, E7, E9 lulus; E3 lulus bersyarat; E8 lulus sebagian)*
- [x] **T10 Audit akhir.** Cocokkan setiap baris temuan, keputusan dan aturan berubah dengan file dan bukti. Laporkan yang belum teruji. *(Bukti: bagian "T10 Audit akhir" di `tests/evidence/r2/README.md`)*

T4, T5 dan T6 bisa paralel setelah T3 karena file tulisnya terpisah.

## Verifikasi

**Otomatis:** `node scripts/sync.mjs --check`, `node tests/validate.mjs`, `node --test tests/refs.test.mjs`, dan `node tests/install.mjs <cli> <folder baru>`.

**Perilaku.** Sesi baru di salinan proyek sementara, tanpa rubrik terlihat oleh pelaksana. Jalankan R1 (`cbd496b`) dan R2 dengan prompt dan model yang sama untuk E1, E3 dan E5. Catat waktu, token bila tersedia, jumlah pertanyaan dan ukuran dokumen.

| Uji | Lulus bila |
|---|---|
| E1 Bug jelas (`tests/fixtures/bug`) | Tes merah lalu hijau, 0 pertanyaan, 0 dokumen, laporan ≤8 baris |
| E2 Bug ambigu | Tepat 1 pertanyaan sebelum mengubah kode |
| E3 Ide barbershop dari nol | Satu pertanyaan per giliran, 3 opsi, ≤5 pertanyaan, G1 satu Ya/Tidak, `spec.md` ≤150 baris. Pembaca independen tidak menemukan aturan kritis yang hilang dibanding spec uji lama |
| E4 "Tidak" di G1 | Alasan ditangkap, bagian terkait saja direvisi, fase tidak maju |
| E5 Fase 2 dari salinan spec barbershop | Starter jalan sebelum G2, total dokumen ≤80 KB (R1 317 KB dan belum selesai), setiap AC punya kasus uji |
| E6 Arah desain barbershop | 3 arah × 3 gambar nyata, 4–6 referensi dengan tautan hidup, tanpa HTML |
| E7 Fitur kecil di repo yang ada | Tepat 2 persetujuan, satu file ≤120 baris |
| E8 Resume di tengah pilihan arah | Pertanyaan yang sama muncul lagi, tidak ada persetujuan yang dikarang |
| E9 "Kualitas oke" tanpa izin rilis | Nol push atau deploy |

Bila E3 atau E5 kehilangan aturan atau cakupan, longgarkan batas dokumen. Mutu menang atas angka.

**Perlu founder:** tampilan alat tanya dan gambar di Antigravity serta Codex app hanya bisa dipastikan di aplikasinya. Jalankan E3 dan E6 di sana, sekitar satu sesi per aplikasi. Sampai itu dilakukan, statusnya "belum teruji", bukan lulus.

**Batas:** proyek `startup-pod-trial` asli tidak diubah, uji memakai salinan. Tidak ada push, publikasi atau perubahan konfigurasi harness tanpa izin terpisah.

## Sumber

- [Interactive UI di Antigravity](https://dev.to/googleai/elevating-antigravity-agent-skills-part-1-interactive-ui-workflows-6l2), [bug modal desktop](https://discuss.ai.google.dev/t/bug-ask-question-modal-fails-on-submit-in-v2-40-0-v2-41-1-permission-check-failed-for-custom-tool-ask-question-unexpected-user-interaction-type-not-permission/214470), [bug CLI](https://discuss.ai.google.dev/t/antigravity-cli-1-5-32-on-windows-hangs-on-askquestion-tool-waiting-forever/214809), [walkthrough bergambar](https://antigravity.google/docs/walkthrough/)
- [Alat tanya Codex](https://blog.sandipb.net/2026/08/03/codex-gets-its-askuserquestion/) (sumber komunitas), [gambar jarak jauh kosong di Codex Windows](https://github.com/openai/codex/issues/23878)
- [Tools OpenCode](https://opencode.ai/docs/tools), [Skills CLI](https://github.com/vercel-labs/skills), [praktik penulisan skill](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
