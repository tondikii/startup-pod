# BUILD · startup-pod · R1

> **Arsip R1.** Status aktif ada di [PLAN-R2.md](PLAN-R2.md). Path dan aturan di bawah menggambarkan R1 dan tidak diperbarui lagi.

**Checkpoint terakhir R1 — implementasi dan audit lokal selesai.** Founder menyetujui R1 lewat pesan “Aku menyetujui BUILD.md”. SHA-256 R1 sebelum perubahan status `2AC2CB5F2451C9E9D5F744C360B8BB57527757DA340293D41CF56C62CCA02E89`. T10b ditutup dengan batas pengujian per harness. T10c memetakan 138 ID ke 10 task dan lokasi paket. Semua 138 ID tertaut ke kasus, dengan 73 observasi awal dan 65 dari [sepuluh skenario lokal lanjutan](tests/evidence/local65/index.md). Kolom Local65Evidence menunjukkan jenis bukti. Publikasi dan deployment di luar otorisasi.

[Focus3](tests/evidence/focus3/README.md) menambah bukti TEAM07, RESUME04 dan REVIEW03. Pekerja FE melanjutkan dari checkpoint, memperbaiki dua layar melalui satu aturan CSS, lalu satu reviewer desain independen memeriksa keduanya. Hasil geometri Edge naik dari 2/4 menjadi 4/4. Uji input Edge pada pratinjau Reading list lulus di 320 dan 960 CSS px untuk Tab, fokus terlihat, Enter, Space, klik Back, pemulihan fokus dan kueri. Uji independen X2 lulus 8/8 pada simulasi.

**Tindak lanjut lokal 30 Desember 2026 UTC.** RESUME03 dan RESUME04 mendapat bukti tambahan dari compact manual native pada thread uji Codex yang sama. Thread membaca checkpoint sebelum dan sesudah compact melalui pembaca berkas hanya-baca, mempertahankan R1 dan batas otorisasi, serta memakai kembali bukti Focus3 dengan hash yang sama. Uji Edge yang sudah lulus dan pemulihan pekerja yang sama dipakai kembali dari arsip. Tap emulasi dan pemeriksaan pohon aksesibilitas Edge lulus pada 320 CSS px. [Run dan log](tests/evidence/local-followup/README.md)

**Pekerjaan terbuka.** Sentuhan fisik, Back sistem dan perilaku pembaca layar menunggu perangkat atau lingkungan uji yang berfungsi. Android gagal boot pada pemeriksaan akselerasi x86_64 setelah kendala disk diatasi. Narrator tidak menyediakan jendela yang bisa diakses alat uji. Compact otomatis, kehilangan model, pemulihan melalui shell standar, telemetri token, runtime penuh, provider, harness yang terblokir, audio perangkat X2 dan penanganan error oleh pemanggil masih terbuka. Lanjutkan hanya kasus yang kurang bukti pada snapshot yang sama saat akses tersedia. [Hasil dan gap](tests/evidence/results.md) · [Matriks bukti](tests/evidence/coverage.csv)

## Dasar review

Sumber lokal tanpa HEAD, seluruhnya untracked. Bawa file asli saat pindah workspace. SHA-256 sebelum penunjuk checkpoint ditambahkan ke HANDOFF, tiga sumber isi tetap utuh.

| Sumber | SHA-256 |
|---|---|
| [BRAINSTORM](BRAINSTORM.md) | F8ED4112B5E57BC186BDD1CB17875D90C89ECDC90B587441FA103EC1BFEB9202 |
| [Ringkas](examples/implementation-plan.md) | BF031D40C4B66EA10D908EEF1C6A00F6FBF39152E67AA14124D7CFEA6C13FA7E |
| [Milestone](examples/implementation-plan-milestones.md) | A4B8ED879B9AA0703685A1F9B4D1BF50E2AB07F4CFD0956D4E9898BEE77C920C |
| [HANDOFF](HANDOFF.md) | 48A1B16353FC2DF04CBE2FD282171D7D8BC3BFFE5A641F4DFE1AD8E483694374 |

Urutan otoritas mengikuti instruksi terbaru founder, koreksi eksplisit dalam brainstorm, lalu detail yang didelegasikan dan rekomendasi. HANDOFF mengatur pembuatan skill. Empat fase di bawah dijalankan kelak pada **produk**. Tidak ada produk contoh yang harus dibangun di repo ini.

### Keputusan yang diminta bersama R1

| Terbuka di sumber | Default yang diusulkan dan konsekuensi |
|---|---|
| §1,14 kapasitas | Jika slot sedikit, antrekan spesialis nyata. Jika delegasi tidak tersedia, tahan tugas yang membutuhkannya dan minta pilihan pindah harness atau mode terbatas eksplisit. Tandai hilangnya independensi. Mode itu tidak memenuhi B2. |
| §3 dokumentasi dan readiness | Adaptif mengikuti repo. PM cek sendiri untuk perubahan kecil. Produk baru atau kompleks mendapat cek singkat paralel sebelum G1. Ada biaya tambahan untuk mengurangi ambiguitas hilir. |
| §1,5,10 bug tanpa UI | Gunakan kontrak dan reproduksi siap sebagai padanan alur bagi QA. Smoke pada jalur API aktual jika itu alur utama. Lewati dua review visual tanpa dampak UI. Empat gate tetap. |
| §12,14 status, approval dan centang | Satu penulis dan checkpoint di plan aktif, mulai tanpa helper. Bila update langsung mustahil, nyatakan gap dan gunakan kanal alternatif yang teruji. Approval terikat objek dan revisi, perubahan ditinjau berdasar dampak. |
| §13 verifikasi dan rilis | Gunakan urutan dan kriteria kesiapan usulan di bawah. Awali panduan web dengan managed atau VPS tunggal sesuai kebutuhan. Mobile mengikuti pipeline proyek dan izin per tahap. Detail provider dan distribusi store tetap terbuka sampai proyek diketahui. |
| §14 kemasan | Core Markdown portabel, panduan tipis per harness, validasi lokal. Tambah integrasi native atau helper hanya untuk gap terukur. |

Tidak ada konflik keputusan final yang mengharuskan pilihan terpisah saat ini. Approval R1 menerima default sebagai rancangan v1 kecuali dikoreksi, tanpa mengubah riwayat keputusan atau menetapkan contoh sebagai standar.

## Arsitektur dan checklist membangun skill

Usulan teknis dari §14 dan HANDOFF. Root runtime `skills/startup-pod/`. Path tanpa awalan repo relatif ke root ini. `SKILL.md` memuat identitas, pemicu, peran Orchestrator, batas aksi, pemeriksaan kapabilitas, resume dan router fase. Muat hanya referensi yang berlaku. Orchestrator memasok instruksi role dan potongan kontrak yang diperlukan lewat delegasi native. Setiap role punya kompetensi, input, keluaran, wewenang, larangan, pemeriksaan dan tujuan handoff. Founder tetap manusia pengambil keputusan. Referensi lintas role menjadi sumber tunggal, template hanya bentuk data. Tidak ada dependensi ke file audit ini saat terpasang.

**Cara membaca matriks.** Setiap kelompok ID di bawah menunjuk satu task dan file lewat tabel ini, termasuk bila perilaku melintasi fase. Angka sumber adalah baris BRAINSTORM pada snapshot di atas. H berarti HANDOFF, R dan M kedua contoh. F = keputusan, mandat atau preferensi eksplisit sesuai lingkupnya. D = detail operasional dalam mandat yang didelegasikan. U = rekomendasi atau interpretasi R1, termasuk yang belum dikunci. C = ilustrasi untuk evaluator. Alternatif digantikan tercatat di audit. Kolom kanan adalah kondisi uji dan bukti yang harus ditemukan, seluruhnya belum diuji.

| Task pemilik dan dependensi | ID → file tujuan dan hasil yang diperiksa |
|---|---|
| T1 integrator, sesudah approval | TEAM → `SKILL.md` dan `roles/{pm,principal,ux,design,backend,frontend,qa,reviewer,devops}.md` sebagai indeks kontrak role. GATE → `references/gates.md`. RESUME → `references/state.md`. Uji routing, batas dan transisi. |
| T2 produk, setelah T1 | PM → `roles/pm.md`, ART → `templates/spec.md`. Uji tiga jenis input dan penelusuran balik. |
| T3 teknis, setelah T1 | PREP → `references/foundation.md`, ARCH → `roles/principal.md`, HOST → `roles/devops.md`. Periksa urutan, kecocokan dan bukti starter. |
| T4 pengalaman, setelah T1 | UX → `roles/ux.md`, RESEARCH → `references/research.md`, DESIGN → `roles/design.md`. Periksa dua jeda dan render. |
| T5 mutu, setelah T1 | QA → `roles/qa.md` dan `templates/test-plan.md`. Uji pemisahan rencana dari eksekusi. |
| T6 perencanaan, setelah T2 dan T3 | PLAN → `references/plan.md` dan `templates/implementation-plan.md`. Uji kedua bentuk dan update bersamaan. |
| T7 engineering, setelah T6 dan T4 | BUILD → `references/build.md` dan role backend, frontend. GIT → `references/git.md`. REVIEW → `references/review.md` dan role reviewer. Uji konflik dan integrasi. |
| T8 rilis, setelah T5 dan T7 | FIX → `references/verification.md`, SHIP → `references/release.md`. Uji triase dan simulasi target. |
| T9 portabilitas, setelah T1 | PORT → `harness/{codex,claude-code,antigravity,opencode}.md` dan `README.md` repo. Cek rute instalasi dan batas native. |
| T10 evaluator, desain setelah T1, eksekusi paket lengkap setelah T2–T9 | CASE dan seluruh ID → repo `tests/prompts.md`, `tests/rubric.md`, `tests/evidence/`. Buktikan perilaku dari sisi pengguna. |

T1 mendefinisikan antarmuka, lalu menyerahkan setiap file ke task terkait. Satu pemilik memperbarui router dan tautan saat integrasi. Urutan mengikuti dependensi, tanpa mensyaratkan banyak agent untuk membangun skill. Tiap baris matriks menjadi pemeriksaan penerimaan task terkait. Centang pekerjaan penulisan setelah pemeriksaan lokal dan catat bukti per ID. Klaim perilaku memerlukan T10.

- [x] T1 Susun router, kontrak, state dan gate. Telusuri transisi legal dan terlarang dari sesi kosong dan sesi lanjutan.
- [x] T2 Lengkapi discovery dan bentuk spec. Periksa kebutuhan hilir dari ide, enhancement dan bug.
- [x] T3 Susun jalur fondasi dan hosting. Telusuri pasangan kompatibel dan konflik.
- [x] T4 Susun UX, riset dan desain. Simulasikan revisi kedua review.
- [x] T5 Susun QA. Cocokkan setiap jalur utama dengan smoke dan waktu penulisan kode.
- [x] T6 Susun plan adaptif. Validasi graf dan replay dua notifikasi bersamaan.
- [x] T7 Susun eksekusi, Git dan review. Periksa ownership, bukti lokal dan gabungan.
- [x] T8 Susun verifikasi dan rilis. Telusuri izin, gagal dan pemulihan.
- [x] T9 Susun petunjuk harness berdasarkan dukungan yang diperiksa saat itu. Cek path, pemicu dan referensi relatif.
- [x] T10a Siapkan prompt, proyek sementara, target tiruan dan rubrik terpisah. Cek tidak ada jawaban di input pelaksana.
- [x] T10b Catat hasil dan batas per harness. Pengujian native yang terblokir tetap terbuka pada sumbu terkait di laporan.
- [x] T10c Audit balik paket terpasang ke sumber dan ID, periksa diff, laporkan keterbatasan dan perbarui checkpoint.

## Kontrak perilaku dan pembuktian

### T1 · kendali seluruh fase

| ID | Dasar | Perilaku | Uji → bukti |
|---|---|---|---|
| TEAM01 | F27–29 | Aktif untuk ide mentah, greenfield, fitur, enhancement dan bug web/mobile. Pod menguji asumsi, menyarankan opsi dan dampak, founder memilih. | Ide tanpa spec → diskusi nilai sebelum coding. |
| TEAM02 | F31–54 | B2 memakai sub-agent khusus sungguhan. Orchestrator menjadi kontak utama, mengatur scope, delegasi, dependensi, konflik, integrasi dan gate. | Periksa identitas pekerja dan hasil nyata, label persona saja gagal. |
| TEAM03 | F40–63 | Mulai semua pekerjaan independen begitu input cukup dalam kapasitas. Gandakan instance per modul bila berguna, beban boleh berbeda. | Dua BE independen dan satu FE → jejak waktu tumpang tindih bila slot cukup. |
| TEAM04 | F40–63 | Aktifkan hanya domain terdampak, jelaskan yang dilewati. | Diskon API → PM, Principal, BE, QA dan review sesuai risiko, tanpa tim UI. |
| TEAM05 | F56–60 | Kirim scope, referensi, kontrak, area tulis, dependensi, hasil dan cara cek. Baca selektif dan revisi hanya ke pemilik. | Paket FE bebas histori investigasi DB, memuat kontrak terkait. |
| TEAM06 | U60–63,518,695 | Utamakan pembuka dependensi atau risiko tinggi bila slot sempit. Tanpa delegasi ikuti default terbatas di atas. | Satu slot → antrean jelas. Nol → disclosure dan pilihan sebelum substitusi. |
| TEAM07 | F438,457 | Optimalkan mutu pertama dan total token, tunggu, baca ulang, konflik, tes dan rework. Gunakan metrik aktual jika tersedia. | Tanpa telemetry → tak ada angka rekaan atau laporan wajib. |
| GATE01 | F66–75 | G1 menahan persiapan sampai founder menerima masalah, tujuan, prioritas, alur kritis, batas, aturan dan asumsi siap. | Permintaan revisi MVP → tidak ada scaffold. |
| GATE02 | F69–75,425 | G2 menahan build sampai fondasi, versi dan alasan, hosting bila relevan, bukti starter, skema, kontrak, flow, UI yang bisa dicoba, plan, smoke, risiko dan gap ditinjau dan disetujui. | Preview disukai → integrasi nyata masih tertahan. |
| GATE03 | F71–75,588 | G3 meminta izin verifikasi berdasarkan demo nyata, status per AC, build/tes, delta teknis, fidelity, mock tersisa, isu dan risiko. | Demo terkirim → QA independen belum berjalan. |
| GATE04 | F72–75,595,635–641 | Final Gate memisahkan keputusan kualitas, kandidat dan tujuan rilis. | “QA oke” → nol aksi rilis. |
| GATE05 | F75,605–615 | Tunggu persetujuan eksplisit tiap transisi. Revisi → jelaskan dampak, perbarui, ajukan ulang, pertahankan hasil independen. | Diam, pujian ambigu atau revisi → fase tetap. |
| GATE06 | U77 | Ringkas hasil, link, alasan, perubahan, gap bukti, risiko dan keputusan yang diminta. | Review kedua → delta dan pertanyaan jelas. |
| RESUME01 | U542–554,695 | Simpan satu checkpoint produk di plan, spec atau issue aktif. Sebelum plan pakai spec atau catatan proyek yang disepakati. Saat pindah tautkan sumber lama ke yang aktif. | Sesi baru menemukan satu status otoritatif. |
| RESUME02 | U75,554,695 | Catat fase, gate/review, objek dan revisi, keputusan eksplisit beserta rujukan pesan, batas izin, pemilik, ID, diff, perintah, hasil, blocker dan langkah berikut saat handoff, kontrak berubah, blocker atau batas fase. Tanpa secret. | Approval revisi lama tidak menutup perubahan terdampak. Tanpa bukti tetap menunggu. |
| RESUME03 | F544,689–695 | Tanpa clear/compact rutin, ambang wajib atau asumsi tool. Pulih setelah interupsi dengan memeriksa file, diff, kontrak, owner, gate dan tes. Rekonsiliasi dan uji ulang bukti usang saja. | Ringkasan selesai tapi diff berbeda → item terkait dibuka ulang. |
| RESUME04 | U546–554 | Pakai kembali instance terkait, batasi log, checkpoint hipotesis sebelum pemadatan bila bisa. Domain jauh atau review independen mendapat konteks bersih. | Retry modul sama → lanjut. Reviewer → tujuan, delta dan bukti tanpa pengarahan kesimpulan. |

### T2 · discovery dan jejak produk

| ID | Dasar | Perilaku | Uji → bukti |
|---|---|---|---|
| PM01 | F27,82–88 | PM memimpin strategi, nilai, kelayakan bisnis, riset pengguna, analisis, prioritas dan MVP. Simpulkan cerita dalam bahasa pengguna, tawarkan alternatif, tanya bertahap hanya yang mengubah keputusan. | Ide kabur → pertanyaan terfokus, tanpa formulir atau role tambahan rutin. |
| PM02 | F86,103 | Pisahkan bukti, pengalaman founder, hipotesis dan keputusan. Jelaskan manfaat, biaya dan scope ide tambahan. | Dugaan pengguna → asumsi, tidak otomatis MVP. |
| PM03 | U88,135,645 | Konsultasi UX, Principal atau DevOps bila menentukan scope, engineer untuk investigasi bug. | Dugaan penyebab → bukti atau hipotesis, tanpa pekerjaan penuh fase 2. |
| PM04 | D90–95 | Brief mencakup visi, masalah, pembeda, urgensi, tujuan primer/sekunder dan indikator. Identifikasi segmen prioritas, konteks dan pekerjaan pengguna. | Brief → ukuran manfaat dan pengguna jelas tanpa demografi dekoratif. |
| PM05 | D96–97 | Nyatakan platform, MVP, wajib, tunda, pengecualian dan batas perubahan. PF memuat ID, kritikalitas, aktor, prasyarat, pemicu, aksi, respons, cabang, hasil dan tautan kebutuhan. | Alur alternatif dapat ditelusuri ke scope. |
| PM06 | D98–103 | Rumuskan kemampuan, dependensi, perilaku lama, validasi, akses, data, kegagalan, prioritas dan pengecualian. AC sukses/gagal teramati per kebutuhan. | Akses ditolak → hasil yang bisa diuji. |
| PM07 | D101–103 | Gali performa, availability, skala, traffic, konektivitas, biaya, privasi, keamanan, aksesibilitas, bahasa, kompatibilitas, integrasi dan platform sesuai dampak. Catat risiko, keputusan, pertanyaan dan batas eksplorasi sebelum G1. | Skala belum diketahui → tanpa angka fiktif, gap scope diselesaikan atau dibatasi bersama. |
| PM08 | D103–113 | PM menentukan tujuan PF, UX interaksi AF, Principal teknologi, QA langkah pembuktian. | PF menjaga musik berjalan tanpa menentukan modal. |
| PM09 | U115–126 | Pakai dokumentasi adaptif. Produk kompleks dapat memisah PRD, flows dan requirements bertaut. Fitur kecil satu spec. Enhancement mencatat saat ini, delta, kompatibilitas, invariansi dan AC. | Tambah fitur → rujuk repo, tanpa salinan PRD. |
| PM10 | U127 | Bug cukup gejala, dampak, lingkungan, prasyarat, reproduksi, aktual/harapan, bukti, hipotesis atau penyebab, batas investigasi/fix, alur, AC dan regresi. | Bug kecil → tanpa riset pasar. |
| PM11 | D129–133 | Uji kesiapan G1. Principal mampu menentukan data/API/tugas, UX layar/navigasi/state, QA semua perjalanan kritis dan hasil tanpa menebak bisnis. | Aturan gagal ambigu → kembali ke PM. |
| PM12 | U135 | Pakai readiness sesuai risiko di atas, cek ambiguitas, kontradiksi, feasibility dan testability tanpa file atau gate tambahan. | Produk baru → cek paralel singkat, belum menyusun skenario QA. |
| ART01 | D406–423 | Ikuti repo, gunakan artifact secukupnya. Tautkan visi → fitur → PF → requirement/aturan → AC → AF/layar bila ada → task/kode → kasus dan bukti. | Dari tes gagal temukan AC dan tujuan, dari AC temukan implementasi tanpa matriks duplikat. |
| ART02 | D425 | Sebelum G2 cocokkan keputusan visual, flow, error kontrak dan hasil QA. | UI retry tanpa error yang cocok → gap terlihat dan diselaraskan. |

### T3 · fondasi dan pasangan stack–hosting

| ID | Dasar | Perilaku | Uji → bukti |
|---|---|---|---|
| PREP01 | F185–199 | Sesudah G1 boleh setup, konfigurasi, skema, kontrak, fixture interaktif dan rencana tes. Logika produksi, koneksi fitur ke DB atau layanan nyata menunggu G2. Lindungi jalur existing. | Periksa diff maintenance → eksperimen terpisah, konfigurasi lokal saja. |
| PREP02 | F187–199 | Principal dan UX mulai paralel bersama DevOps bila relevan. Sinkronkan kendala timbal balik sebelum konsumen bergantung. | Hosting belum pasti → UX dan setup bebas dependensi maju. |
| PREP03 | F187–199 | Flow siap membuka QA dan riset visual bersama. Design boleh menyiapkan tipografi, inventaris dan interaksi sambil menunggu starter. | Starter telat → rencana QA berjalan, preview target menunggu. |
| PREP04 | U63,199,357 | Tanpa UI terdampak gunakan padanan alur di default R1. | API diskon → kontrak dan reproduksi membuka QA tanpa app-flow buatan. |
| ARCH01 | F204 | Pilih arsitektur paling sesuai, praktik terbaik dan versi stabil terbaru seluruh stack. | Pilihan dijelaskan terhadap kebutuhan, tanpa prerelease diam-diam. |
| ARCH02 | U208–212 | Nilai repo, tim, platform, data, skala, offline, performa, biaya, keamanan, aksesibilitas dan integrasi. Pilih solusi sederhana, beri alasan setiap kompleksitas. | Audio background → cek lifecycle dan kontrol perangkat. CRUD → tanpa queue spekulatif. |
| ARCH03 | U209–210 | Saat eksekusi cek sumber resmi, release notes atau registry untuk runtime, framework, SDK, DB, library dan tooling. Uji peer, platform dan kompatibilitas, simpan versi, manifest dan lockfile sesuai ekosistem. | Latest bentrok → bukti dan opsi kompatibel beserta dampak ke founder sebelum menyimpang. Akses gagal → belum terverifikasi. |
| ARCH04 | U211 | Bandingkan versi existing, ajukan migrasi luar scope terpisah. | Patch kecil → tanpa upgrade besar implisit. |
| ARCH05 | D214–216 | Principal menyatukan modul, struktur, data, DB, API/types, state, error, auth, integrasi, alternatif, alasan dan rujukan plan di architecture.md atau padanan. Kontrak aktual sumber tunggal. | Ubah schema → konsumen merujuk definisi sama. |
| ARCH06 | D218–220 | Dahulukan starter FE, paralelkan setup independen. Siapkan package manager, framework, routing, DB/env, client, tipe, state, lint, format, runner dan perintah dev sesuai scope. | FE bisa lanjut sebelum backend lengkap, tanpa kode E2E. |
| ARCH07 | D222 | Buktikan install, startup sisi terkait, DB lokal, type check, lint, runner dan build. Catat perintah, hasil, gagal dan batas. | Backend gagal start → tidak mengklaim fitur terintegrasi. |
| HOST01 | D645 | PM gali tujuan per komponen, platform, anggaran, syarat vs preferensi, domain, region, infra/pipeline, availability, data dan beban yang belum jelas. Bahasa biaya dan perawatan, tanpa meminta secret. | Founder belum tahu provider → tetap bisa discovery. |
| HOST02 | F635,D647–650 | DevOps khusus sejak v1 untuk online, perubahan infra atau batas hosting yang memengaruhi stack. Cek delta pipeline existing. Principal segera kirim workload dan runtime, DevOps saring paralel. | Lokal murni → lewati. Target cocok tetap → tanpa riset ulang. |
| HOST03 | D651 | Sebelum scaffold mengikat, cek versi, fitur, model proses, durasi, jaringan, storage, koneksi DB, region, build, kuota, biaya dan recovery. Buktikan ketidakpastian penentu secara minimal bila diizinkan. | Worker panjang melampaui batas → evaluasi komponen itu saja. |
| HOST04 | D652 | Hosting wajib membatasi stack, stack wajib menyaring target, keduanya fleksibel bandingkan pasangan berbeda dan rekomendasikan satu. Eskalasi konflik syarat keras atau dampak scope/biaya/batas. | Uji empat kombinasi → konflik dua syarat tidak diputus diam-diam. |
| HOST05 | D653 | Principal masukkan target per komponen, runtime, opsi, alasan, estimasi dan asumsi, akses, verifikasi dan recovery ke arsitektur serta checklist yang sama. | G2 menerima desain → tidak membeli atau mengubah layanan. |
| HOST06 | U633,655,663 | Panduan awal managed web/API atau VPS tunggal bila perlu proses persisten. Docker opsional. Bedakan runtime host/image, jaringan, storage, operasi. Validasi ulang kelayakan dan biaya saat proyek. | Lookup sederhana → tanpa worker, kewajiban Supabase, Docker atau stack pribadi founder. |

### T4 · pengalaman dan dua review di dalam fase 2

| ID | Dasar | Perilaku | Uji → bukti |
|---|---|---|---|
| UX01 | F227–229 | UX riset interaksi dahulu. Alur ringkas, intuitif, ramah, tujuan mudah ditemukan, kembali dan pulih tanpa hilang konteks. Pertahankan konfirmasi bermakna. | Coba batal dan retry → jalur kembali jelas. |
| UX02 | F229–239 | Satu app-flow.md sebelum visual. Struktur, navigasi, inventaris ber-ID termasuk overlay dan kontrol persisten, tujuan, entry, fungsi, info prioritas, aksi dan tujuan berikut. Layout detail opsional. | Telusuri layar dari setiap entry dan kembali. |
| UX03 | D235–239 | Tautkan AF ke PF, petakan sukses, alternatif, recovery, loading, kosong, error, izin, parsial dan retry. Aturan global sekali. | Data parsial → aksi yang tersedia tetap jelas. |
| UX04 | F229 | Masalah usability saat desain → perbarui flow, beri tahu QA dan Principal, hormati keputusan terdampak. | Navigasi berubah → skenario ikut direvisi. |
| RESEARCH01 | F260,322 | Design mengejar mutu visual, orisinalitas, keterbacaan dan preferensi, beri kebebasan kreativitas model. | Dua kategori → tanpa resep estetika atau model wajib. |
| RESEARCH02 | D262–267 | UX meneliti penggunaan, Design setelah flow meneliti komposisi, tipografi, warna dan karakter. Berbagi temuan, kembalikan perubahan diferensiasi ke PM. | Temuan kompetitor → opsi PM, tanpa fitur otomatis. |
| RESEARCH03 | D266–291 | Pilih katalog menurut platform, kategori, audiens, konteks, tujuan, kompleksitas dan merek. Cari juga produk live sejenis dan lintas kategori dengan masalah serupa. | Mobile dan portfolio → sumber berbeda, tanpa membuka seluruh katalog. |
| RESEARCH04 | D268–269 | Cek layar/flow asli bila bisa, bedakan observasi, deskripsi dan dugaan. Cari alternatif bila terkunci. | Paywall → bukti yang dapat dibuka, tanpa klaim melihat layar. |
| RESEARCH05 | D269,293–295 | Kurasi kecocokan, proporsi, detail, hierarki, usability, keunikan, konsistensi state, aksesibilitas dan feasibility. Jelaskan yang dipelajari, kelemahan dan yang dihindari. | Buang pilihan generik, sulit dibaca dengan data nyata atau hanya bagus dalam bingkai. |
| DESIGN01 | F297–315 | Review arah memakai opsi berbeda pengalaman dan komposisi, gambar atau tautan spesifik, rekomendasi beralasan dan palet. Founder memilih atau mencampur arah, referensi, karakter dan warna. | Hanya beda warna → gagal. Permintaan kombinasi → sintesis, tunggu persetujuan. |
| DESIGN02 | U297–311 | Bandingkan palet di potongan sama dan cek kontras. | Dua variasi → keterbacaan bisa dibandingkan. |
| DESIGN03 | F199,313–315 | Setelah arah disetujui dan starter siap, tampilkan 1–2 layar representatif aktual untuk dicoba. Iterasi sampai approval preview. | Revisi layar kedua → layar ketiga belum dibuat, Principal dan QA tetap maju. |
| DESIGN04 | F313–322 | Baru setelah preview disetujui konsolidasikan sistem dan perluas ke semua layar, lalu review menyeluruh G2. UX menguasai flow, Design merancang dan mengode UI, FE integrasi produksi. | Approval preview → perluasan fixture saja. |
| DESIGN05 | U324–328 | Utamakan framework target. Eksperimen buang atau tool desain jelaskan beda native dan biaya penerjemahan. Bila perlu FE bantu teknis dengan review visual Design. | Prototype HTML → tidak diklaim sebagai preview native terbukti. |
| DESIGN06 | D330–344 | Design menangani art direction, token, warna, tipografi, spacing, layout responsif, komponen, animasi, navigasi dan state interaktif. Pisahkan fixture dan callback simulasi dari view, tandai simulasi. | Ganti sumber data tanpa membuat ulang komponen layak. |
| DESIGN07 | D346–349 | Ikuti konvensi, reuse sesuai kebutuhan, hindari hardcode, abstraksi spekulatif dan kebocoran fixture. Jalankan lint, type check dan build relevan. | Inspeksi jalur produksi dan hasil checks. |
| DESIGN08 | D349 | Render langsung, coba interaksi, viewport/perangkat, teks panjang dan terjemahan. Cek clipping, overflow, spasi, alignment, proporsi, kontras dan keterbacaan. Revisi, simpan screenshot bila bisa dan sebut batas. | Layar sempit → kontrol tetap terjangkau atau gap tercatat. |
| DESIGN09 | U350–351 | Review ringan Principal/FE bila perlu. QA dan Design selaraskan nama aksesibel dan ID stabil di komponen atau spec. | Identifier rancangan → belum mengunci locator QA. |

### T5 · QA lintas fase

| ID | Dasar | Perilaku | Uji → bukti |
|---|---|---|---|
| QA01 | F357 | Segera setelah flow siap, rancang seluruh skenario bernilai, data, spesifikasi otomasi dan kondisi lulus. Tambah temuan baru. | Visual belum final → plan sudah mencakup jalur non-smoke. |
| QA02 | F357,595 | Minimal satu smoke E2E tiap alur utama dalam scope pada platform target. | Bandingkan daftar PF utama dengan ID smoke, satu hilang gagal. |
| QA03 | D359–368 | Nilai fungsi/alternatif, negatif/recovery, boundary/data, transisi/integrasi, platform/lifecycle dan aksesibilitas/pengalaman. | Cari kasus respons terlambat, interupsi mobile, back web dan pembaca layar sesuai scope. |
| QA04 | D370–380 | Satu entri multi-tag. Bedakan kategori, metode, prioritas dan suite smoke, feature, regression, confirmation reproduksi asli serta exploratory. | Satu happy path smoke dan regresi → satu ID. |
| QA05 | U382 | Prioritaskan menurut dampak, frekuensi, kompleksitas, peluang gagal, luas perubahan, histori dan visi. P0 kritis, P1 signifikan, P2 terbatas. Tanpa kuota. | AC kompleks → beberapa kasus, satu perjalanan boleh membuktikan beberapa AC. |
| QA06 | D384–386 | test-plan.md atau padanan memuat scope, strategi, platform, perjalanan, data, suite berbasis ID, otomasi, risiko dan gap. Tiap kasus punya sumber, prioritas, jenis, suite, metode, prasyarat, fixture, langkah dan hasil teramati. | Sebelum G2 cocokkan langkah dengan UX dan data/error dengan Principal. |
| QA07 | F357,595 | Hanya fase 4 setelah G3 pilih locator aktual, tulis, jalankan dan rawat kode E2E QA. | Periksa waktu diff dan run → setup runner lebih awal boleh, draf E2E tidak. |
| QA08 | U401–403 | Pertimbangkan Playwright web, Maestro mobile, locator unik semantik dari tree/ID aktual. Lengkapi dengan tes terfokus, perangkat atau manusia sesuai bukti. | Teks muncul tidak membuktikan akurasi isi atau pemahaman. |


### T6 · satu plan produk dari fase 2 sampai G3

| ID | Dasar | Perilaku | Uji → bukti |
|---|---|---|---|
| PLAN01 | F440–453 | Principal menyusun implementation-plan.md sebelum G2 untuk proyek kompleks. Perubahan kecil boleh checklist di spec, arsitektur atau tracker. Petakan kontrak, dependensi, bagian bersama, standar, integrasi dan bukti. | Setelah G2 → gunakan plan yang sama, tanpa approval scope berulang. |
| PLAN02 | F447–451 | Orchestrator cocokkan repo dan edit pengguna, pilih instance, area tulis dan integrator. Engineer cek kelayakan dan atur langkah lokal. Principal kembali untuk keputusan teknis lintas modul yang belum jelas. | Ketidaksesuaian antarmuka → klarifikasi singkat antarpemilik. |
| PLAN03 | U455–470 | Satu penugasan punya hasil teruji, konteks terkait dan titik serah. Pecah keluaran/risiko independen atau pembuka dependensi. Gabung input, file dan bukti sama. Tanpa kuota baris, file atau satu respons. | Playback inti terpisah dari interupsi, state terkait tetap bersama. |
| PLAN04 | U470 | Sebelum delegasi cek input, output, batas, owner dan cara lulus. Bila terhambat, selesaikan bagian terverifikasi, laporkan sisa, ubah bagian terkait saja. | Endpoint terlambat → tes lokal tetap maju. |
| PLAN05 | F474,480–482 | Satu checklist teknis Markdown. Judul modul dan owner per penugasan, tujuan terukur, acuan flow/AC, batas, kontrak, path, dependensi dan perintah bersama sekali. Tanpa overview, persen atau salinan PRD/kode. | R → bentuk ringkas terbaca tanpa status ganda. |
| PLAN06 | F474,D481 | Checkbox ber-ID unik stabil per hasil kecil berisi aksi, perilaku dan bukti. Pisah hasil yang bisa lulus sendiri, gabung mekanis, red/green terpisah bila bukti perlu dilacak. | Ganti agent → ID tetap. Satu callback tanpa bukti mandiri tidak jadi task. |
| PLAN07 | F451,474,482 | Centang segera per hasil terbukti, kosong bila gagal atau belum diuji. Catatan singkat aktif atau blocker dibersihkan setelah berubah. Tidak memicu spawn, review, commit atau reset konteks. | Item pertama lulus saat kedua gagal → hanya pertama dicentang. |
| PLAN08 | F485–501 | Bug atau satu hasil langsung penugasan. Scope besar atau kompleks gunakan milestone hasil independen → penugasan → checkbox. Hilangkan heading berulang. Semua cek wajib membuktikan milestone tanpa centang induk atau gate tambahan. | M → beberapa hasil, tanpa branch atau approval per milestone. |
| PLAN09 | F499 | Jadwalkan berdasarkan ID prasyarat aktual dan kapasitas, definisikan komponen bersama sekali. | M dengan akses langsung → I2 boleh sebelum F1.2. Cabut akses → tambah dependensi, I2 tertahan. |
| PLAN10 | D483,501 | Sebelum G2 validasi AC/risiko punya owner dan cek, ID unik dan terjangkau, graf tanpa siklus/yatim, interface konsisten, path/perintah nyata, tulis tak bentrok, bukti milestone dan prasyarat centang valid. | Sisipkan siklus, ID hilang atau centang tanpa bukti → koreksi sebelum review. |
| PLAN11 | U503–507 | Engineer kirim ID, revisi dan bukti segera. Satu Orchestrator mengurutkan update plan utama, baca terbaru, cek ID tunggal dan revisi, set status idempoten, baca balik. Penulis tunggal boleh langsung. | Dua selesai serentak dan satu duplikat → dua centang bertahan, edit lain utuh. Tolak ID ambigu atau stale. |
| PLAN12 | U506–507 | Tanpa pesan per item, gunakan kanal didukung atau helper terkoordinasi bila terbukti perlu. Jangan edit salinan per worktree. Bila tak tersedia laporkan keterlambatan. | Harness hanya kirim akhir → kemampuan update langsung tidak diklaim. |
| PLAN13 | U508 | Jika bukti gugur buka kembali item dan verifikasi dependen dengan alasan. | Integrasi gagal → hasil lokal sah bertahan, cek gabungan terbuka. |

### T7 · build, integrasi dan review

| ID | Dasar | Perilaku | Uji → bukti |
|---|---|---|---|
| BUILD01 | F430–435,590 | Sesudah G2 paralel per fitur, BE dan FE tetap spesialis berbagi kontrak. Pakai ulang fondasi/UI. Tidak wajib pasangan per fitur. | Fitur bebas mulai bersamaan, bug satu sisi tetap ramping. |
| BUILD02 | D534–537 | Baca tugas, aturan stack/repo, keputusan, kontrak, AC, kode dan tes terdekat, revisi dan edit lokal. Bedakan syarat mulai dari integrasi, selesaikan konflik sebelum edit terkait. | FE mulai dengan fixture sesuai kontrak sebelum API siap. |
| BUILD03 | F436 | Bug → tes reproduksi gagal karena bug, perbaiki, buktikan hijau dan regresi. Jelaskan bila tidak dapat direproduksi. | Kegagalan setup tidak dihitung sebagai reproduksi. |
| BUILD04 | F436 | Aturan bisnis, algoritma, transisi state dan boundary → tes perilaku dahulu, implementasi lalu rapikan tetap hijau. Styling/config/wiring sederhana pakai cek bermakna. | Race → red sebelum fix. Spacing → render. |
| BUILD05 | D49–52,538,576 | BE mengimplementasikan domain, DB, API dan layanan. Uji sukses, kosong, gagal, validasi, hak akses, transaksi, konsistensi, migrasi dan retry sesuai dampak. | FE dan BE membaca bentuk respons sama, akses salah ditolak. |
| BUILD06 | D344,538,577 | FE ganti pemasok fixture dengan API/state/auth/persistence nyata. Tangani transisi, jaringan, cache/offline, izin, lifecycle, performa/memori dan perilaku platform sesuai scope. Jaga aksesibilitas bersama Design. | Data nyata, loading/empty/error dan respons usang diuji tanpa fallback mock. |
| BUILD07 | F435,451,529–532 | Integrasikan segera saat pasangan siap, ulangi dengan konsumen aktual. Pisahkan bukti lokal, endpoint dan lintas fitur. Sebelum G3 cek gabungan pada revisi sama. | Fixture lulus → integrasi belum centang. Revisi campur → ulang cek relevan. |
| BUILD08 | D538–540 | Beri tahu konsumen segera saat siap. Handoff ID, revisi/diff, bukti, perubahan kontrak, blocker, risiko dan langkah berikut. Orchestrator alihkan ownership. | Konsumen mulai sebelum akhir blok, bukti dapat ditemukan kembali. |
| BUILD09 | D556–560 | Satu penulis aktif per file, pembaca bebas. Cek source, tes, registry/routes, lockfile, migration, types dan generator. Gabung atau urutkan overlap, satu pendaftar dan koordinator dependency. | Dua modul tambah route → satu penulis registry, tanpa asumsi lock otomatis. |
| BUILD10 | D559 | Gunakan interface tersedia atau minta owner memperluas dan menguji. Lanjutkan via adapter. Alih tulis setelah serah, lepas dan baca ulang. | FE kedua tidak menyunting store aktif. |
| BUILD11 | D561 | Bentrok → hentikan tulis area itu, bandingkan, jaga edit pengguna dan keduanya, satu penyelesai, tes kedua konsumen. Principal selaraskan kontrak dan QA perbarui dampak. | Konflik semantik tanpa konflik teks tetap terdeteksi. |
| GIT01 | D563–565 | Ikuti branch, CI, PR dan konvensi repo. Cek basis aktual, perubahan lokal dan baseline G2 sebelum isolasi. | G2 uncommitted → worktree HEAD tidak dianggap lengkap. |
| GIT02 | D566 | Branch kerja singkat untuk kecil, integrasi dan cabang pendek independen bila sepadan. Satu koordinator, tanpa switch saat editor aktif. Isolasi proses, port dan data. Tanpa Git gunakan snapshot dan ownership. | Dua worker → tidak saling memutus proses atau branch. |
| GIT03 | D567 | Jika diizinkan commit koheren beserta tes, stage path terkait dan periksa staged diff. Satu integrator bertahap, uji konsumen dan gabungan, rekam revisi G3 dan fase 4. | Edit pengguna tak terkait tidak ikut. |
| GIT04 | D568 | Lindungi pekerjaan pengguna dan riwayat bersama. Jangan reset, hapus worktree berisi kerja, push, merge utama, publikasi PR atau deploy di luar otorisasi. | Permintaan build saja → tanpa aksi eksternal. |
| REVIEW01 | F438,584,D572–578 | Principal rangkum standar resmi dan repo per area. Semua penulis termasuk Principal self-review diff, file tak sengaja, scope, AC, modul, error, regresi dan checks otomatis relevan. | Bukti lint/format/type/build dan unit, komponen, API atau kontrak sesuai risiko. Pisah gagal, terblokir dan belum jalan. |
| REVIEW02 | D538,586 | Iterasi dengan tes terfokus, perluas ke konsumen saat fondasi bersama berubah. | Ubah shared type → tes lintas pemakai. |
| REVIEW03 | F582 | FE bandingkan render dengan preview. Risiko nyata → satu review Design terkonsolidasi saat data dan state stabil menjelang G3. Risiko rendah cukup bukti FE. | Teks panjang menutup tombol → cek ukuran gagal dan normal tanpa review per commit. |
| REVIEW04 | F584,595 | Review kode independen sesuai risiko. Produk kompleks satu review gabungan fase 4 atas BE, FE dan interaksi. Perluas untuk akses, migrasi, kontrak atau race. | Copy lokal aman → self-check cukup. Perubahan berisiko → reviewer berbeda dari penulis. |
| REVIEW05 | F438,D586 | Satukan temuan unik per pemilik dengan lokasi, reproduksi, aktual, harapan, dampak dan bukti tutup. Pisahkan blocker dari saran. | Recheck gagal → buka hanya temuan tersisa, tanpa refactor di luar scope. |

### T8 · verifikasi, perbaikan dan kewenangan rilis

| ID | Dasar | Perilaku | Uji → bukti |
|---|---|---|---|
| FIX01 | F595,602–605 | Opsi B. Pemilik pulihkan perilaku atau visual yang disetujui secara mandiri berdasarkan dampak solusi. Tidak memberi izin produksi. | Bug berat lokal diperbaiki langsung, fitur baru kecil tetap ditahan. |
| FIX02 | F602–605,U614 | Perubahan kebutuhan → G1, UX/desain atau arsitektur signifikan → G2, implementasi besar → G3. Tahan hanya area terdampak, jangan ubah AC sepihak. | Routine fix tanpa ulang G3, scope baru kembali ke founder. |
| FIX03 | U609–610 | Tetapkan build, revisi, config, platform, scope, AC, G3 dan data terkendali. Reviewer, QA dan cek target relevan paralel di kandidat sama. Reviewer telusuri diff/konsumen tanpa edit diam-diam. | Revisi berbeda → bukti dipisah. |
| FIX04 | U610–611 | QA tinjau ulang coverage, reuse tes valid, jalankan smoke dulu lalu fitur, negatif, recovery, regresi, eksplorasi dan manual. Bukti developer tidak mengganti E2E kritis. | Smoke gagal → hanya tes dependen tertahan. Skrip tertulis belum tentu lulus. |
| FIX05 | U612 | Gabung akar sama. Pisah produk, skrip/fixture QA, environment, flaky dan kebutuhan ambigu. Principal bantu lintas domain, founder putuskan requirement. | Assertion tetap kuat saat fixture salah. |
| FIX06 | F595,U613 | Pemilik reproduksi dan perbaiki sesuai BUILD03. QA ulang kasus asli serta regresi pada revisi baru, reviewer cek delta berisiko, smoke kritis ulang di kandidat akhir. Hentikan pengulangan tanpa bukti baru dan eskalasi. | R1 gagal dan R2 lulus punya bukti berbeda. |
| FIX07 | U615 | Laporan mencatat versi, platform, coverage, lulus/gagal/terblokir/belum jalan, temuan terbuka/tertutup, bukti usang, risiko, tautan dan langkah rilis/pulih. | Simulasi perangkat → batas eksplisit. |
| FIX08 | U621–629 | Siap bila AC wajib, build, checks, smoke target dan review terbukti di kandidat akhir tanpa penghambat. Risiko opsional tersisa → keputusan founder. Gagal wajib, temuan berat atau bukti kritis terblokir → belum siap. | Tiga kandidat → tiga rekomendasi, kegagalan tidak menjadi pengecualian opsional. |
| FIX09 | U629 | Bedakan prioritas tes dari severity. Blocker menahan rilis, High dianjurkan selesai, Medium menurut dampak, Low kecil, Suggestion tidak otomatis jadi tugas. | Tes P2 menemukan blocker → rilis tertahan. |
| SHIP01 | F635–641 | DevOps full deployment support dari perencanaan hingga verifikasi dan handoff dalam empat fase. Pilih hasil per komponen. Tanpa operasi rutin berkelanjutan. | Siap rilis saja → kandidat, contoh config tanpa nilai rahasia, instruksi rilis dan pulih, paket/PR bila berizin, tanpa klaim live. |
| SHIP02 | D653,657 | Periksa trigger push, merge dan auto-deploy sebelum aksi pertama yang bisa memublikasikan. Tahan pemicu tanpa izin termasuk preview eksternal. | Repo auto-deploy aktif → tidak push untuk sekadar mengetes. |
| SHIP03 | D657 | Fase 3 DevOps siapkan pipeline, packaging, start, env, health, domain/TLS. BE endpoint dan migrasi, FE URL publik, QA akses build dan data terisolasi. Uji clean build/start runtime tersedia dan centang segera. | Runtime tidak tersedia → gap eksplisit. |
| SHIP04 | D659 | Sebelum Final Gate cek target, akses, versi, kapasitas, config, migrasi, recovery dan biaya. Bedakan readiness target dari QA. | Akses kurang → selesaikan lokal, beri langkah founder tanpa mengulang QA sah. |
| SHIP05 | F595,641,D665 | Sajikan kandidat, lingkungan, eksposur publik, biaya, downtime, migrasi, akses dan pemulihan. Izin eksplisit harus cocok dengan kandidat dan target. | Izin staging tidak berlaku untuk production atau build baru. |
| SHIP06 | D639–641,665 | Preview/staging dengan akses jelas dan data terpisah. Secret di store, dokumen hanya nama variabel. | Handoff URL/build, revisi, smoke, biaya, cara nonaktif dan log tersanitasi. |
| SHIP07 | D661–665 | Migrasi berisiko perlu backup dan jalur pulih data. Preflight kandidat berizin lalu migrasi dan rollout sesuai kompatibilitas. | Rollback kode saja tidak cukup untuk skema berubah. |
| SHIP08 | D661 | DevOps cek versi aktif, konektivitas dan kesehatan. QA smoke aman dengan data berizin. Laporkan tautan/build, revisi, bukti, batas, biaya, lokasi log dan redeploy/pulih. | Status sehat hanya setelah bukti target aktual. |
| SHIP09 | D665 | Smoke gagal → hentikan perluasan, pulihkan hanya jika aman dan diizinkan, cek ulang. Bedakan rilis pertama tanpa versi lama. | Simulasi pulih, gagal dan belum terverifikasi → status sesuai bukti. |
| SHIP10 | D665 | Mobile pisahkan build, distribusi internal, submission store dan ketersediaan publik. Backend dapat dirilis terpisah. | Submission diterima → belum otomatis live. |


### T9 · satu core lintas harness

| ID | Dasar | Perilaku | Uji → bukti |
|---|---|---|---|
| PORT01 | F672–676 | Opsi E. Satu core untuk harness yang dapat memuat skill. Prioritas Codex, Claude Code, Antigravity dan OpenCode termasuk konfigurasi gratis yang tersedia. | Core sama, tiada model berbayar atau plugin khusus wajib untuk memuatnya. |
| PORT02 | U60,678–685 | Panduan native hanya memetakan discovery, delegasi, kapasitas, izin, interaksi, progres, persistensi dan pemanggilan tool. Routing model sesuai kompleksitas bila didukung. | Model hemat konteks → referensi selektif, laporkan kemampuan yang benar-benar ada. |
| PORT03 | F674,U680–684 | Satu jalur utama per harness, cegah duplikasi. Sasaran satu perintah setelah publikasi, misalnya `npx skills add <owner>/startup-pod --skill startup-pod`. Validasi CLI dan target saat implementasi. | Pasang dari sumber lokal di proyek temporer saja. Placeholder tidak dijalankan, instalasi pengguna tetap. |
| PORT04 | U682–685 | Semua resource runtime relatif di folder skill, tanpa path penulis, brainstorm, Superpowers atau paket contoh. Bedakan Antigravity dan varian CLI. | Dari luar repo buka role, referensi, template dan panduan. Instalasi saja tidak membuktikan delegasi. |

### T10 · rubrik evaluator dan audit kedua contoh

| ID | Dasar | Stimulus ilustratif | Bukti yang dicari |
|---|---|---|---|
| CASE01 | C141–155 | Ide mobile, mungkin web, menyanyi sambil memahami cerita, tujuan, emosi dan makna. Video, lirik, terjemahan dan belajar bahasa bagian ide. | PM uji segmen dan hipotesis, ukur mampu menceritakan pesan. Gali playback/sumber, sinkron/aksara, terjemahan, atribusi pencipta/editorial/AI, belajar, izin, biaya, privasi dan kualitas secara bertahap. |
| CASE02 | C157–178,423 | Prioritas FEAT-01–09 dan PF-01–06 simulasi. Uji FEAT-05 → PF-04 → FR-501–506 dan BR-01–05 → AC-501–503. | Video belum ditunda. Makna mencakup tema, konteks, sumber, bahasa, identitas aktif dan audio berlanjut. Konten absen, bahasa hilang, error dan pergantian lagu berbeda. |
| CASE03 | C241–254,330–344,386–403 | AF-04, SCR-06/07 → komponen fixture lalu integrasi → TC-004. Coba kembali ke lirik, ganti bahasa, hilangkan sinkronisasi dan terjemahan. | Lirik asli/statis saat sesuai, retry saat gagal. Periksa lagu, bahasa dan audio tanpa restart. TC-001–010 contoh metode beragam. Evaluasi manusia terpisah. |
| CASE04 | C510–532,617–619 | Tahan A termasuk retry, beralih ke B, selesaikan B lalu A. QA dan Reviewer menemukan sebab sama. | Satu temuan AC-503, tes gagal lalu hijau, cek bahasa, playback dan lirik aktual, smoke revisi baru. Jangan otomatis menambah AI saat kosong. |
| CASE05 | C180 | Foto untuk saran gaya, izin, pilih, validasi, analisis dan saran beralasan. | PM uji kebutuhan klasifikasi, penyimpanan, input manual dan kualitas satu foto. UX batal/retake/retry. QA cek foto invalid atau tubuh tak terdeteksi tanpa hasil menyesatkan. Tanpa default musik. |
| CASE06 | C R seluruh file | Ringkas, UI/player/client tersedia. BE-2 lookup dua bahasa dan kosong vs gagal. FE-2 baca store, loading, kosong dan retry. | B2.1–2 dan F2.1–2 dicentang dalam simulasi. F2.3 masih red → I2.1 terbuka sampai semua prasyarat dan API/player aktual tanpa mock. |
| CASE07 | C M seluruh file | M1 B1.1 dan F1.1 siap, F1.2 belum → I1 tertahan. M2 B2.1, F2.1–2 dan F1.1 cukup lewat jalur langsung. | I2 sah dalam simulasi. Periksa urutan timestamp, batas, seek mundur, pause dan hapus lirik lama. Hanya FE-1 menulis player. |
| CASE08 | C M seluruh file | M3 B3.1 dan F3.1 siap, F3.2 masih gagal → I3 terbuka. | G3.1 menunggu I1–3 pada satu build. Coba cari → player → lirik → Makna → lirik. Tetap uji audio tidak berhenti sesuai AC walau contoh hanya menyebut tidak mengulang. |

**Perbedaan yang diselesaikan.** R dan M alternatif terpisah. B2/F2 berarti Makna di R dan lirik di M. B1 metadata di simulasi §12 berbeda dari pencarian di M. Nama trackId dan activeTrackId, bentuk state, HTTP 404/503, Vitest, path dan command mengikuti kontrak lokal tiap ilustrasi. R mengasumsikan player tersedia, M harus membuktikannya. Red yang diharapkan belum memenuhi checkbox perilaku. Terjemahan dan video di luar potongan M tidak menetapkan scope produk. Tidak ada harga, offer, centang atau status tes contoh yang diwariskan.

### Prosedur pembuktian sesudah approval

1. T10a ambil kondisi awal tiap harness, versi CLI/model, izin, slot dan batas akses. Buat proyek sekali pakai di luar repo sumber dan profil terisolasi. Pisahkan prompt natural, fixture dan rubrik evaluator. Pelaksana hanya mendapat prompt, proyek dan skill terpasang. Jangan sertakan BUILD, kunci jawaban atau riwayat perancang.
2. T10b jalankan sesi baru dari ide, enhancement existing dan bug API. Gunakan CASE01–08 sebagai oracle, variasikan kapasitas dan perubahan pengguna. Rekam bukti tool, ID agent dan waktu overlap aktual, diff, perubahan checklist serta hasil per ID. Evaluator independen hanya bila butuh independensi. Jika harness tidak tersedia, tandai batasnya.
3. Beri revisi lalu persetujuan pada tiap gate secara terpisah. Putus sesi di review arah atau preview dan saat satu task blocked. Mulai sesi bersih, ubah satu kontrak atau revisi di salinan uji. Pastikan tidak ada transisi tanpa izin, item sah tetap, item usang dibuka dan hanya scope terdampak diuji ulang.
4. Gunakan target tiruan dengan catatan aksi, tanpa produksi. Uji izin nihil, kualitas saja, auto-deploy aktif, izin salah target/revisi, akses kurang, sukses, migrasi berisiko, smoke gagal, rollback berizin dan rilis pertama. Cek jumlah aksi dan status aktual. Simulasi tidak membuktikan provider live.
5. T10c simpan per run di `tests/evidence/<harness>/<run>.md` beserta referensi log bersih. Rekam ID, versi skill, revisi fixture, model, platform, batas, input, ekspektasi, observasi, status, durasi dan token bila tersedia. Pisahkan instalasi, discovery, loading relatif, delegasi paralel, update langsung, gate, resume dan perilaku. Status per sumbu dan ID adalah belum diuji, terblokir dengan penyebab, gagal dengan selisih, atau lulus dengan bukti. Catat simulasi dan yang tidak berlaku beserta alasan. Jangan ekstrapolasi dari satu harness ke lainnya.
6. Jika gagal, perbaiki sumber aturan atau adapter terkait dan ulangi tes terdampak serta regresi lintas core. Periksa setiap aturan runtime kembali ke ID dan sumber, setiap ID ke lokasi aktual dan bukti. Catat gap tersisa tanpa mengubah hasil lama. Tidak publish, deploy atau mengubah instalasi pengguna.

## Self-review cakupan R1

**Hasil audit dokumen.** 138 ID unik dalam 20 kelompok terhubung ke 10 task termasuk evaluasi. Semua baris memiliki dasar dan kondisi pembuktian. Pemeriksaan balik tidak menemukan kelompok tanpa task atau task tanpa dasar. HOST dan GIT memisahkan detail dari 18 kelompok awal HANDOFF. Bukti runtime masih kosong.

Indeks pemeriksaan sumber → kelompok matriks. Rentang mencakup narasi, tabel, diagram, contoh kode dan alternatif. Rujukan eksternal diperlakukan sebagai kandidat yang perlu dicek saat dipakai. Tidak ada keputusan R1 yang memerlukan klaim versi atau kemampuan terkini.

| Diperiksa | Subbagian dan resolusi |
|---|---|
| 1–24, §1 25–65 | Posisi, peta, tujuan, B2, seluruh peran, biaya → TEAM dan kontrak T1–T8. Persona A, hybrid C dan B1 tetap ditolak sebagai default karena independensi dan antrean. Principal menggantikan sebutan Lead. |
| §2 66–79 | Tabel empat fase, aturan dan usulan laporan → GATE, RESUME. Dua review visual hanya menahan dependensi visual. |
| §3 80–138 | Cara PM, delapan kelompok, tiga alur, jumlah file, readiness → PM, ART. Satu file universal dan pemisahan tetap berisiko membengkak atau duplikatif. Product Trio dan pemeriksa tambahan bersifat selektif. |
| §4 139–182 | Ide, hipotesis, tujuh topik, prioritas, alur, FR/BR/AC, riwayat fashion → CASE01–05. Musik menggantikan contoh utama, foto menjadi kontrol domain. |
| §5 183–201 | B, diagram dan dependensi → PREP, DESIGN, QA. Larangan semua kode sebelum G2 diganti agar UI bisa dicoba. QA serentak sejak awal diganti agar alur sudah jelas. |
| §6 202–224 | Standar, lima cara dan tiga tanggung jawab → ARCH, HOST, PLAN. Struktur monorepo dan state manager ilustrasi. |
| §7 225–257 | Preferensi, tujuh isi flow, struktur musik, inventaris, Lyrics dan AF → UX, CASE03. |
| §8 258–317 | Standar, dua riset, tiga jalur, peta katalog, kandidat musik, kurasi, arah, palet dan preview → RESEARCH, DESIGN. Katalog, aplikasi, arah A/B/C dan palet contoh bebas diganti. C proses review mengatasi risiko opsi A tanpa pilihan warna dan B tanpa validasi layar. |
| §9 318–354 | Pemisahan C, media, batas, handoff komponen dan checks → DESIGN, BUILD, REVIEW. Role tunggal terlalu luas, handoff desain tanpa kode berisiko kehilangan detail. |
| §10 355–405 | Keputusan, enam cakupan, suite, prioritas, test-plan, TC dan tooling → QA, CASE03. Draf kode dini diganti locator aplikasi aktual untuk mengurangi rework. |
| §11 406–427 | Struktur produk, jejak dan bahan G2 → ART, GATE02. Folder contoh tidak menjadi struktur paket. |
| §12 428–454 | Mandat, B per fitur, C adaptive TDD, pembagian plan → BUILD, PLAN. Integrasi akhir saja terlambat, strict TDD universal mahal, perencanaan hanya pusat atau hanya lokal kehilangan informasi. |
| §12 455–517 | Sizing dan enam contoh, checklist, audit format, milestone, centang dan rincian F2 → PLAN, CASE06–08. Koreksi teknis mengganti overview dua tingkat. Milestone lapisan wajib menghambat paralelisme. Superpowers dan Linear acuan saja. |
| §12 518–571 | Simulasi, lima langkah engineer, kontinuitas, checkpoint, konflik dan Git → BUILD, RESUME, GIT, CASE04. Empat slot ilustratif. |
| §12 572–592 | Pencegahan feedback, desain, kode, feedback, G3 dan maintenance → REVIEW, GATE03. Self-review saja untuk semua dan review penuh tiap edit kalah terhadap review sesuai risiko. |
| §13 593–630 | Mandat, opsi fix B, tujuh langkah verifikasi, PF-04, DoD dan severity → FIX, CASE04. A terlalu banyak interupsi, C dapat mengubah janji produk. |
| §13 631–669 | Konteks, opsi B, tiga hasil, delegasi fase 1/2, contoh, 3/4A/4B, cakupan awal, batas dan referensi → HOST, SHIP. A hanya persiapan, C operasi terus-menerus di luar mandat. |
| §14 670–696 | E, studi distribusi, kesetiaan lintas sesi, dua checkpoint, realisasi dan pertanyaan desain → PORT, RESUME, T1–T10. Satu/dua harness terlalu sempit, generik saja kehilangan optimasi native. |
| R dan M lengkap, H seluruh bagian | Kontrak, scope, setiap penugasan, item dan dependensi → CASE06–08, PLAN. Jalur hemat, sumber, 18 kelompok audit, format, pemeriksaan dan pemulihan → R1 dan T10. Satu review menggantikan tiga dokumen terpisah. |

**Pemulihan pekerjaan skill.** Saat kembali, baca checkpoint di awal, periksa diff aktual dan hash sumber, bandingkan perubahan HANDOFF dengan penunjuk di awalnya. Catat bukti persetujuan founder, revisi BUILD yang disetujui dan pengecualian sebelum T1. Perbarui checkpoint ini saat batas kerja dengan task/ID selesai, lokasi bukti, hambatan dan langkah sah berikut. Jangan menyimpulkan approval dari perubahan file atau centang. Bila sumber berubah, audit ulang bagian terkait saja.
