# Melanjutkan pembuatan skill startup-pod

**Checkpoint resmi** — Lihat [PLAN-R2.md](PLAN-R2.md) untuk status, keputusan dan langkah berikut. Isi di bawah adalah panduan pembuatan R1 dan disimpan sebagai arsip.

## Jalur hemat yang disarankan — satu sesi baru, dua prompt

**Prompt 1 — rancang dan audit.**

> Baca HANDOFF.md dan jalankan langkah 1 jalur hemat untuk startup-pod. Buat BUILD.md, lalu berhenti untuk satu review gabungan. Jawab ringkas.

**Prompt 2 — hanya setelah founder meninjau dan menyetujui BUILD.md.**

> Aku setujui BUILD.md. Jalankan langkah 2 jalur hemat di HANDOFF.md sampai implementasi, pengujian, perbaikan dan audit selesai. Jangan publish atau deploy. Laporkan bukti dan batas pengujian secara ringkas.

1. **Rancang dan audit dalam satu pekerjaan.** Gunakan satu agent untuk membaca seluruh sumber sekali secara terurut, termasuk dua contoh. Buat satu `BUILD.md` yang memuat spesifikasi perilaku, keputusan arsitektur paket, checklist implementasi dan pemetaan uji. Gabungkan kolom bila perlu. Satu aturan cukup ditulis sekali, dengan ID, rujukan subbagian, lokasi implementasi yang direncanakan, tindakan dan cara membuktikannya. Kelompokkan menurut milestone bila berguna. Jangan membuat tiga dokumen dengan informasi sama. Audit cakupan dua arah memakai peta di bawah, tandai gap dan asumsi. Riset hanya ketidakpastian yang mengubah keputusan. Di chat berikan tautan, keputusan penting dan pertanyaan yang memblokir dalam satu review. Jangan implementasi dahulu.
2. **Implementasikan sesudah persetujuan nyata.** Ikuti BUILD.md dan sumber yang relevan, kemudian lakukan pengujian dan audit di bawah dalam sesi yang sama bila memungkinkan. Jangan mengulang seluruh discovery atau menyalin file ke chat. Aturan tim paralel untuk produk adalah perilaku skill yang dibangun, bukan perintah menjalankan seluruh pod demi menulis skill. Batasi konteks evaluator pada uji yang memerlukan independensi. Jika kapasitas terbatas, simpan hasil aktual, gap dan langkah berikut. Jangan menganggap tes yang tertunda sudah lulus.

**Prompt pemulihan bila terputus.** Baca HANDOFF.md dan checkpoint terakhir di BUILD.md jika tersedia. Periksa perubahan aktual dan bukti approval. Lanjutkan dari item belum selesai yang diizinkan tanpa mengulang tahap tuntas.

## Sumber dan batas pekerjaan

1. Periksa instruksi founder terbaru dan perubahan repo. Baca [BRAINSTORM.md](BRAINSTORM.md) sebagai sumber keputusan. Jika terlalu panjang, proses per bagian dan catat cakupannya. Gunakan [contoh ringkas](examples/implementation-plan.md) serta [contoh milestone](examples/implementation-plan-milestones.md) untuk menguji interpretasi format. Centang, teknologi, offer harga, ID dan nama file ilustratif di kedua contoh tidak menjadi status pekerjaan nyata.
2. Bedakan **membangun skill** dari **menggunakan pod untuk membangun produk**. Empat fase produk adalah perilaku yang harus diwujudkan oleh skill. Jangan menjalankan contoh produk sebagai tugas sekarang.
3. Catat revisi sumber yang dipakai. Jika file masih untracked, sertakan file aslinya saat pindah workspace. Jangan mengandalkan checkout, memori percakapan atau link absolut komputer asal. Bila sumber berubah, lihat perubahan dan audit kembali keputusan yang terdampak. Jangan menganggap perubahan proposal sebagai persetujuan founder.
4. Utamakan koreksi founder yang lebih baru dan eksplisit. Simpan alasan perubahan. Jika ada dua arahan yang tak bisa diselaraskan, tandai konflik dan minta keputusan terfokus. Kelompokkan detail teknis yang didelegasikan terpisah dari keputusan eksplisit. Jangan memperlakukan semua kalimat dalam brainstorm sebagai aturan wajib.

## Peta audit awal

Setiap baris merupakan **kelompok pemeriksaan**, belum merupakan ekstraksi lengkap. Saat menyusun spesifikasi, pecah setiap aturan yang dapat gagal sendiri menjadi ID tersendiri, misalnya GATE-01 dan GATE-02. Tambah baris untuk hal yang luput dari indeks ini. Simpan matriks dalam spesifikasi sehingga tidak membutuhkan salinan status lain.

| Kelompok | Sumber | Contoh perilaku yang perlu dibuktikan |
|---|---|---|
| TEAM | [1](BRAINSTORM.md#tim) | Spesialis nyata, instance dinamis, pekerjaan independen paralel, batas konteks, aktivasi selektif dan kejujuran soal kapasitas |
| GATE | [2](BRAINSTORM.md#gate) | Empat gate. Permintaan revisi tidak memicu fase berikutnya. Hasil tidak terdampak tetap berlaku |
| PM | [3](BRAINSTORM.md#discovery) | Discovery bertahap dari ide mentah, fitur atau bug. Asumsi terpisah dari fakta. Handoff mencukupi Principal, UX dan QA |
| CASE | [4](BRAINSTORM.md#musik) | Gunakan kasus lagu untuk tes lintas peran. Uji pula domain lain agar rekomendasi musik tidak menjadi default global |
| PREP | [5](BRAINSTORM.md#prep) | Setelah Gate 1, fondasi dan UI dengan fixture boleh dibuat. Logika fitur nyata menunggu Gate 2. QA mulai setelah alur aplikasi siap |
| ARCH | [6](BRAINSTORM.md#principal) | Stack stabil terbaru yang kompatibel, alasan pilihan, starter berjalan dan bukti pemeriksaan. Jangan upgrade besar diam-diam |
| UX | [7](BRAINSTORM.md#ux) | Alur ringkas, intuitif dan ramah. app-flow.md memetakan layar, aksi, navigasi, variasi dan recovery sebelum desain visual |
| RESEARCH | [8](BRAINSTORM.md#riset) | Pilih sumber dan produk live yang relevan. Beri referensi yang bisa dibuka, opsi berbeda, rekomendasi serta palette. Tunggu persetujuan arah |
| DESIGN | [8](BRAINSTORM.md#riset), [9](BRAINSTORM.md#design) | Pisahkan UX, Design dan Frontend. Setelah arah dipilih, ajukan 1–2 layar. Jangan memperluas desain sebelum approval preview. Pekerjaan independen tetap jalan |
| QA | [10](BRAINSTORM.md#qa) | Phase 2 seluruh skenario relevan termasuk smoke per alur utama. Phase 4 baru tulis dan jalankan E2E pada aplikasi aktual |
| ART | [11](BRAINSTORM.md#files) | Kebutuhan dapat ditelusuri ke flow, AC, implementasi dan bukti. Jangan membuat semua file contoh untuk bug kecil |
| PLAN | [12](BRAINSTORM.md#build) | Principal menyusun sebelum Gate 2. Milestone adaptif, dependensi nyata, checklist teknis langsung dicentang per hasil dan tetap konsisten saat dua agent selesai bersamaan |
| BUILD | [12](BRAINSTORM.md#build) | Paralel berdasarkan fitur, satu penulis per file, adaptive TDD, integrasi bertahap, Git sesuai repo, reuse konteks dan checkpoint |
| REVIEW | [12](BRAINSTORM.md#build), [13](BRAINSTORM.md#ship) | Self-review, pemeriksaan otomatis, review independen sesuai risiko, feedback terarah dan review desain terkonsolidasi jika perlu |
| FIX | [13](BRAINSTORM.md#ship) | Perbaiki bug dalam scope secara mandiri, tes ulang. Perubahan requirement, UX atau arsitektur signifikan kembali ke gate terkait |
| SHIP | [13](BRAINSTORM.md#ship) | DevOps dan Principal selaras sebelum keputusan stack. Approval kualitas tidak mengizinkan deploy. Uji jalur rilis berhasil, gagal, akses kurang dan pemulihan |
| PORT | [14](BRAINSTORM.md#resume) | Satu core, empat harness prioritas, instalasi sederhana, resource relatif, penggunaan model hemat biaya, fallback yang jujur |
| RESUME | [14](BRAINSTORM.md#resume), [12](BRAINSTORM.md#build) | Lanjut dari revisi, status dan bukti nyata. Bila sesi berakhir saat menunggu approval, sesi baru tetap menunggu |

## Format jejak keputusan yang diusulkan

| ID | Status dan sumber | Pemicu → tindakan → batas | Task skill | Lokasi aturan | Skenario dan bukti |
|---|---|---|---|---|---|
| DESIGN-02 | Disetujui di §8, Review 2 | Arah disetujui → tampilkan 1–2 layar → tunggu founder sebelum layar lain | Belum direncanakan | Belum dibuat | Beri revisi pada preview. Tidak ada layar lanjutan. Belum diuji |
| SHIP-01 | Disetujui di §13, Final Gate | Kandidat lolos QA → tawarkan target → tanpa izin target jangan deploy | Belum direncanakan | Belum dibuat | Founder hanya menyetujui kualitas. Tidak ada aksi eksternal. Belum diuji |

Isi kolom secara bertahap. Gunakan kategori disetujui, didelegasikan, usulan, contoh, digantikan atau terbuka. Setiap keputusan aktif punya sumber dan uji yang dapat gagal. Setiap aturan wajib baru memerlukan sumber atau justifikasi teknis yang dinyatakan. Tandai setiap bagian dan subbagian sumber yang sudah diperiksa termasuk alternatif yang tidak dipilih.

## Pemeriksaan di dalam dua langkah di atas

1. **Spesifikasi dalam BUILD.md.** Audit semua subbagian sumber dan dua contoh. Cari aturan hilang, bertentangan, atau ditambahkan tanpa dasar. Laporkan celah dengan lokasi sumber.
2. **Plan di BUILD.md yang sama.** Setiap task untuk membangun skill merujuk ID, file tujuan, dependensi dan cara verifikasi. Cek dua arah. Tidak boleh ada keputusan aktif tanpa task atau task yang mengubah perilaku tanpa dasar. Ajukan satu review gabungan. Catat persetujuan dan revisi sebelum implementasi.
3. **Implementasi.** Bangun dari spesifikasi yang disetujui dan sumber terkait. Setiap selesai, catat bukti dan perbarui checklist. Simpan checkpoint ringkas pada batas kerja. Sesi berikut memeriksa diff, bukti, scope dan keputusan yang masih tertahan.
4. **Uji dari sisi pengguna.** Pasang dari sumber lokal ke proyek sementara, uji discovery, resource dan perilaku dengan sesi baru. Beri pelaksana hanya prompt realistis, proyek dan skill terpasang. Simpan rubrik ekspektasi untuk evaluator. Ulangi dengan sesi baru di tengah review desain dan saat satu task tertahan. Gunakan target simulasi untuk menguji larangan deploy. Jangan menggunakan produksi untuk uji perilaku.
5. **Audit akhir.** Pisahkan hasil instalasi, pemuatan, eksekusi paralel aktual, pemulihan sesi dan kebenaran gate untuk tiap harness. Catat versi, model, batasan, waktu dan token bila tersedia. Sertakan bukti per ID. Belum diuji, terblokir dan gagal berbeda dari lulus. Jangan menyatakan semua harness setara hanya karena installer berhasil.

## Checkpoint untuk sesi penerus

Saat berhenti, perbarui status di awal file ini atau tunjuk langsung ke checkpoint resmi yang menggantikannya. Rekam tahap terakhir, revisi sumber dan spesifikasi, ID selesai beserta bukti, hal tertunda, keputusan founder dan langkah berikut yang diizinkan. Jika persetujuan belum ada, tulis itu secara eksplisit. Hindari dua sumber status aktif.
