# startup-pod — catatan lengkap brainstorming

**Posisi diskusi** — Founder memilih opsi E untuk lintas harness. Bagian 14 mencatat prioritas dan sasaran instalasi. [HANDOFF.md](HANDOFF.md) memandu sesi baru saat menyusun dan mengaudit spesifikasi terhadap keputusan di sini. Rancangan paket, rencana implementasi dan perilaku aktual belum divalidasi. Persetujuan rancangan workflow tidak sama dengan izin deploy suatu proyek.

Dokumen ini menyatukan percakapan yang berulang. **Keputusan** berasal dari arahan founder. **Usulan** adalah rekomendasi kerja yang masih dapat berubah. **Contoh** memperjelas cara kerja pod. Contoh fitur, prioritas, palet, struktur folder dan pilihan teknologi tidak otomatis menjadi requirement produk atau aturan semua proyek.

## Peta pembahasan

1. [Tujuan dan tim](#tim)
2. [Alur dan persetujuan](#gate)
3. [Phase 1 — Product Discovery](#discovery)
4. [Studi kasus pemutar lagu](#musik)
5. [Phase 2 — Foundation & Design](#prep)
6. [Principal Engineer](#principal)
7. [UX Designer dan app-flow.md](#ux)
8. [Riset dan pemilihan desain](#riset)
9. [Design Engineer dan mutu implementasi UI](#design)
10. [QA dan rencana pengujian](#qa)
11. [Artifact dan hubungan antarhasil kerja](#files)
12. [Phase 3 — Parallel Build](#build)
13. [Phase 4 — Verification & Ship](#ship)
14. [Lintas harness, instalasi dan kesinambungan lintas sesi](#resume)
15. [Revisi R2 — hasil uji pertama](#r2)

<a id="tim"></a>
## 1. Tujuan dan tim

**Keputusan founder.** Skill bernama `startup-pod` untuk agentic engineering aplikasi web dan mobile, mulai dari ide mentah, pembangunan dari nol, penambahan atau peningkatan fitur, sampai investigasi dan perbaikan bug. Pengguna berperan sebagai founder yang memimpin startup sendiri. Ia boleh datang tanpa spesifikasi. Pod ikut memikirkan produknya, menguji asumsi, memberi rekomendasi, menjelaskan konsekuensi, lalu mengeksekusi keputusan yang disetujui.

Tujuan utamanya kualitas hasil setiap spesialis, kecepatan lewat kerja paralel, fokus konteks, dan efisiensi. Beban antarperan boleh berbeda. Hindari aktivitas seremonial, dokumentasi ganda, atau pembagian kerja yang justru memperbanyak koordinasi. Catatan brainstorming sengaja lengkap. Artifact yang dihasilkan pod untuk setiap proyek tetap proporsional.

### Keputusan B2 — multi-agent sungguhan dengan tim dinamis

| Alternatif yang dibahas | Kekuatan | Konsekuensi dan keputusan |
|---|---|---|
| A. Satu agent berganti persona | Hemat konteks dan mudah dikoordinasikan | Tidak memberi paralelisme antar-agent dan independensi review yang diinginkan |
| C. Hybrid | Fleksibel di lingkungan tanpa sub-agent, lebih ringan untuk tugas kecil | Orchestrator bisa mengambil alih spesialisasi. Awalnya direkomendasikan sebelum founder menegaskan pentingnya dedicated agent |
| B1. Satu instance per role | Ownership mudah dipahami | Dua modul independen dalam domain yang sama tetap mengantre |
| **B2. Role khusus, jumlah instance dinamis** | Paralel lintas peran dan lintas modul, fokus tinggi | **Dipilih**. Membutuhkan pengaturan dependensi, konteks, kepemilikan file dan integrasi |

Setiap role punya definisi instruksi, kompetensi, tanggung jawab, batas wewenang dan hasil kerja. Jalankan sub-agent terpisah untuk pekerjaan spesialis yang relevan. Setiap pekerjaan independen dimulai segera setelah inputnya cukup, dalam kapasitas environment. Jangan mengaktifkan semua role demi kelengkapan organisasi. Jelaskan singkat jika suatu domain tidak terdampak.

| Peran | Tanggung jawab inti |
|---|---|
| Founder / Product Owner | Menetapkan visi, prioritas, keputusan produk, preferensi desain dan persetujuan setiap fase |
| Pod Orchestrator | Titik komunikasi utama, menerjemahkan scope menjadi delegasi, menjaga konteks dan dependensi, menyatukan hasil, mengangkat konflik dan mengelola gate |
| Product Manager | Memimpin discovery, menantang asumsi, merumuskan kebutuhan, alur produk, batas rilis dan kriteria penerimaan |
| Principal Engineer | Sebelumnya disebut Lead Engineer. Memilih arsitektur dan stack, menyiapkan fondasi, kontrak, tugas dan integrasi teknis |
| UX Designer | Riset pola penggunaan, struktur informasi, navigasi, fungsi dan alur aplikasi |
| Design Engineer | Riset visual, art direction, sistem desain dan UI interaktif berkualitas dengan kemampuan frontend |
| Backend Engineer | Logika domain, penyimpanan, API, integrasi server dan perilaku kegagalan |
| Frontend Engineer | Menghubungkan UI ke sistem nyata, state, platform, performa dan kesiapan produksi |
| QA Engineer | Merencanakan coverage di Phase 2, menulis dan menjalankan tes E2E serta melaporkan hasil di Phase 4 |
| Code Reviewer | Review independen atas perubahan backend, frontend, integrasi, kualitas dan kemudahan pemeliharaan |
| DevOps Engineer | Menilai opsi hosting bersama Principal, menyiapkan jalur rilis, mengeksekusi deployment yang diizinkan, memverifikasi hasil dan menyerahkan informasi operasional |

### Cara mengendalikan biaya tanpa memangkas spesialisasi

- Kirim konteks yang diperlukan untuk tugas, referensi sumber, kontrak, scope file, dependensi, hasil yang diharapkan dan cara memeriksanya. Frontend umumnya cukup membaca alur, UI dan kontrak API terkait tanpa riwayat investigasi DB.
- Baca referensi sesuai kebutuhan. Pertukarkan hasil yang dapat dirujuk alih-alih menggandakan riwayat percakapan ke semua agent. Revisi diarahkan hanya ke pemilik bagian terdampak.
- Principal merancang pembagian modul. Orchestrator mengatur jadwal, membatasi penulis file bersama, mendeteksi benturan dan mengintegrasikan hasil. Routing model sesuai kompleksitas pernah diusulkan jika platform mendukung. Belum ada model wajib.
- Contoh e-commerce besar dapat membagi Auth, Catalog, Order masing-masing ke BE-1/2/3 dan FE-1/2/3 bila batas modul memungkinkan. Hindari enam instance bila pekerjaannya kecil atau semuanya perlu menyunting fondasi yang sama.
- Untuk bug kalkulasi diskon API murni, PM merumuskan masalah, Principal dan QA memakai kontrak serta reproduksi yang ada, Backend memperbaiki, Reviewer dan QA memverifikasi. UX, Design dan Frontend dapat dilewati jika tak ada dampak. Empat gate tetap berlaku.
- Jika sub-agent tidak tersedia, usulan awal adalah menjelaskan keterbatasan dan meminta keputusan founder sebelum mengganti cara kerja. Kebijakan fallback belum dikunci.

<a id="gate"></a>
## 2. Alur dan persetujuan

| Fase | Kerja dan bahan keputusan | Batas setelah hasil disampaikan |
|---|---|---|
| 1. Product Discovery | PM menyampaikan masalah, tujuan, prioritas, alur kritis, scope, aturan dan asumsi | Gate 1 menunggu persetujuan founder sebelum persiapan teknis dan desain |
| 2. Foundation & Design | Principal dan UX mulai paralel bersama DevOps jika relevan. Setelah alur siap, Design dan QA lanjut paralel. Founder memilih arah dan menilai contoh UI | Gate 2 meninjau fondasi, pasangan stack dan target hosting, UI yang bisa dicoba, kontrak, rencana build dan skenario tes |
| 3. Parallel Build | Backend dan Frontend mengimplementasikan, mengintegrasikan dan menunjukkan hasil nyata | Gate 3 menunggu review implementasi sebelum verifikasi independen |
| 4. Verification & Ship | Reviewer menilai kode, QA menjalankan verifikasi dan DevOps memeriksa kesiapan target secara paralel | Final Gate menentukan kandidat dan tujuan yang diizinkan. Jika deploy disetujui, DevOps merilis, memverifikasi bersama QA dan melaporkan hasil |

**Aturan gate.** Hentikan transisi fase dan minta persetujuan eksplisit. Bila diminta revisi, perbarui hasil terkait, jelaskan dampaknya dan ajukan kembali. Dua review desain di dalam Phase 2 hanya menahan pekerjaan yang bergantung pada pilihan visual. Principal dan QA dapat melanjutkan tugas independen dalam fase tersebut. Persetujuan contoh layar belum menggantikan Gate 2.

Usulan isi laporan gate adalah ringkasan hasil, tautan atau preview, keputusan dan alasan, perubahan sejak review sebelumnya, yang belum terbukti, risiko serta keputusan yang diminta. Lihat bagian 13 untuk revisi lintas gate dan kewenangan deployment. Penyimpanan status lintas sesi dibahas saat realisasi.

<a id="discovery"></a>
## 3. Phase 1 — Product Discovery

### Cara PM bekerja

PM berperan sebagai partner produk yang proaktif dan kritis. Kompetensi yang dibahas meliputi product strategy, discovery, business analysis, riset pengguna, requirements engineering, prioritisasi dan penentuan MVP. Belum ada kebutuhan tetap untuk Business Analyst, Product Strategist atau UX Researcher tambahan.

PM mendengar cerita founder, menyimpulkan masalah dalam bahasa pengguna, mencari alternatif solusi, dan mengajukan pertanyaan bertahap yang jawabannya mengubah produk. Hindari formulir panjang. Gunakan konteks proyek saat maintenance. Pisahkan fakta terverifikasi, pengalaman founder, dugaan kebutuhan pengguna dan keputusan produk. Bila menawarkan ide tambahan, jelaskan manfaat, biaya dan dampak scope. Jangan menjadikan setiap ide sebagai fitur MVP.

Usulan kolaborasi ringan mengikuti [Product Trio](https://www.producttalk.org/roles-in-a-product-trio/). PM memimpin nilai dan kelayakan bisnis. UX dapat dimintai masukan tentang kebutuhan dan usability. Principal dapat mengecek kelayakan teknis bila jawabannya menentukan scope. Konsultasi ini tidak memulai pekerjaan penuh Phase 2. Pada bug, engineer dapat membantu investigasi agar PM tidak menetapkan penyebab tanpa bukti.

### Delapan kelompok informasi hasil PM

| Hasil | Hal yang perlu tersedia bila relevan |
|---|---|
| Product brief | Visi, masalah, nilai pembeda, alasan membangun sekarang, tujuan primer dan sekunder, indikator keberhasilan |
| User definition | Siapa, konteks penggunaan, pekerjaan yang ingin diselesaikan, segmen prioritas. Hindari demografi persona yang tidak memengaruhi keputusan |
| Scope dan prioritas | Platform, MVP, fitur wajib, yang dapat ditunda, batas perubahan dan yang dikecualikan |
| Product flows | ID, kritikalitas, aktor, kondisi awal, pemicu, tindakan pengguna, respons sistem, cabang penting, hasil dan requirement terkait |
| Functional requirements | Kemampuan yang harus tersedia, termasuk hubungan antarfitur dan perilaku yang harus tetap berfungsi |
| Business rules | Validasi, hak akses, aturan data, kondisi gagal, prioritas dan pengecualian yang berlaku lintas layar |
| Acceptance criteria | Hasil yang dapat diamati per requirement, misalnya Given/When/Then untuk kondisi sukses dan gagal |
| Non-functional requirements & constraints | Target performa, availability, skala, traffic, konektivitas, biaya, privasi, keamanan, aksesibilitas, lokalisasi, kompatibilitas, integrasi dan batasan platform |

Catat pula asumsi, risiko, keputusan dan pertanyaan terbuka. Hindari mengarang angka yang belum diketahui. Selesaikan ketidakpastian yang mengubah scope atau sepakati batas eksplorasinya sebelum Gate 1. PM menyatakan kebutuhan. Principal memilih teknologi. UX memilih cara berinteraksi. QA menentukan cara pembuktian.

### Tiga tingkat alur

| Tingkat | Pemilik | Contoh pada satu tujuan |
|---|---|---|
| Product flow | PM | Pendengar memahami pesan lagu sambil musik tetap berjalan |
| Application flow | UX Designer | Dari player buka Makna, tangani loading, gagal atau sukses, kemudian kembali ke lirik |
| Test flow | QA | Siapkan lagu dengan penjelasan terverifikasi, buka Makna, cek identitas lagu, bahasa dan kelanjutan pemutaran |

PM tidak perlu menentukan tab, modal atau bottom sheet. UX tidak perlu menebak apakah musik boleh berhenti. QA bisa membaca tujuan dari PRD, lalu menyusun langkah konkret berdasarkan app-flow.md.

### Berapa file yang diperlukan?

**Belum dikunci.** Founder sementara mengikuti rekomendasi dokumentasi adaptif. Kelengkapan informasi dinilai terpisah dari jumlah file. [Panduan PRD Atlassian](https://www.atlassian.com/agile/product-management/requirements/) dan [user stories GOV.UK](https://www.gov.uk/service-manual/agile-delivery/writing-user-stories) menjadi referensi awal.

| Pendekatan | Keuntungan | Risiko |
|---|---|---|
| Satu `product.md` untuk semua | Mudah direview dan satu sumber | Panjang, mahal dibaca berulang dan sulit dirawat saat scope berkembang |
| File terpisah per kelompok informasi | Pembacaan selektif | Berlebihan untuk pekerjaan kecil, duplikasi dan konsistensi sulit dijaga |
| Adaptif | Memisahkan informasi yang tumbuh atau dipakai secara berbeda | Membutuhkan rujukan yang jelas antardokumen |

- Produk kompleks dapat memakai `prd.md` untuk visi, pengguna, tujuan, scope, prioritas, batas dan keputusan, `flows.md` untuk perjalanan kritis dan alternatif, `requirements.md` untuk perilaku, aturan dan acceptance criteria. Principal terutama memakai PRD dan requirement. UX memakai ketiganya. QA terutama memakai flow dan requirement.
- Fitur kecil cukup `feature-spec.md`. Enhancement menjelaskan perilaku sekarang, perubahan, kompatibilitas, yang tetap berlaku dan kriteria penerimaan. Tautkan referensi proyek yang sudah ada.
- `bug-spec.md` memuat gejala, dampak, lingkungan dan prasyarat, reproduksi, aktual vs harapan, bukti, penyebab terkonfirmasi atau hipotesis, batas investigasi dan perbaikan, alur terdampak, kriteria penerimaan serta regresi. Hindari memaksa visi dan target pasar untuk perbaikan sederhana.

### Definition of Ready untuk Gate 1

1. Principal dapat merancang arsitektur, data, API dan tugas tanpa menebak kebutuhan bisnis.
2. UX dapat menentukan layar, fungsi, navigasi dan state tanpa mengambil keputusan produk yang seharusnya milik founder.
3. QA dapat mengidentifikasi hasil yang harus diuji dan semua perjalanan kritis. Detail interaksi akan dipenuhi oleh UX.

Pemeriksaan mandiri oleh PM lebih ringan. Alternatif yang disarankan untuk produk baru atau fitur kompleks adalah review kesiapan singkat secara paralel oleh Principal, UX dan QA, lalu PM menyelesaikan gap sebelum menghadap founder. Reviewer hanya mencari ambiguitas, kontradiksi, kelayakan dan testability. Tidak perlu file tambahan. Keputusan ini sengaja ditunda dan berbeda dari dimulainya tugas QA Phase 2.


<a id="musik"></a>
## 4. Studi kasus utama — pemutar lagu

**Ide founder.** Aplikasi mobile, dengan kemungkinan web, untuk memutar lagu, menonton video klip, membaca lirik dan terjemahan ke bahasa pengguna. Pusat nilainya adalah memahami makna, tujuan, cerita dan emosi lagu agar orang semakin menyukai dan menghayati lagu favorit saat bernyanyi. Belajar bahasa menjadi manfaat penting. Ini contoh untuk menguji desain skill. Scope rilis dan teknologi aplikasi belum disepakati.

**Hipotesis PM.** Ada pendengar yang bernyanyi tanpa memahami kata-katanya, terjemahan literal dapat kehilangan konteks, orang mungkin berpindah aplikasi untuk mencari penjelasan, dan lagu favorit mungkin memudahkan belajar. Kandidat segmen adalah pecinta musik yang mengejar cerita, pendengar lagu asing, pembelajar bahasa dan penyanyi kasual. Validasi siapa yang diprioritaskan. Untuk membuktikan manfaat, tanyakan apakah pendengar mampu menceritakan kembali pesan lagu. Keberhasilan menampilkan teks belum membuktikan hal itu.

### Pertanyaan discovery yang pernah dibahas

| Topik | Pilihan yang dapat mengubah produk |
|---|---|
| Playback | Katalog sendiri, layanan streaming, file lokal, background, playlist, antrean dan offline |
| Lirik | Statis atau tersinkron, tekan baris untuk seek, romanisasi Jepang/Korea, dukungan aksara lain |
| Terjemahan | Berdampingan atau bergantian, bahasa perangkat atau pilihan pengguna, literal atau kontekstual |
| Song Meaning | Keseluruhan lagu atau per verse/chorus, metafora, idiom, emosi dan cerita penciptaan. Bedakan pernyataan pencipta, interpretasi editorial dan hasil AI |
| Belajar bahasa | Terjemahan per kata, penjelasan idiom, penyimpanan kosakata, fitur belajar terpisah atau manfaat saat mendengar |
| Bisnis dan konten | Sumber dan izin audio, video, lirik dan terjemahan, biaya streaming dan AI, model bisnis, bahasa, cakupan konten, privasi riwayat |
| Kualitas layanan | Waktu mulai playback, jaringan buruk, layanan terjemahan gagal, skala awal, perilaku ketika konten tidak lengkap |

### Contoh prioritas dan alur untuk menguji handoff

Contoh prioritas diskusi adalah Must untuk FEAT-01 pencarian, 02 playback, 03 lirik sinkron, 04 terjemahan, 05 makna. FEAT-06 video sempat dicontohkan sebagai Should, 07 favorit sebagai Could, 08 koleksi kosakata dan 09 pembelajaran personal sebagai Later. Ini simulasi prioritas. Video tetap bagian ide founder dan belum diputuskan untuk ditunda.

| ID | Tujuan | Klasifikasi ilustratif |
|---|---|---|
| PF-01 | Mencari dan memutar lagu | Kritis |
| PF-02 | Bernyanyi mengikuti lirik | Kritis |
| PF-03 | Memahami terjemahan | Kritis |
| PF-04 | Memahami makna | Kritis |
| PF-05 | Berpindah dari audio ke video | Sekunder |
| PF-06 | Mengubah bahasa | Sekunder |

**PF-04.** Saat musik berjalan, pengguna meminta penjelasan, membaca interpretasi lalu kembali mengikuti lirik. Tangani ketiadaan penjelasan, bahasa yang belum tersedia, kegagalan pengambilan dan pergantian lagu. Contoh requirement FR-501 sampai FR-506 meliputi penjelasan sesuai lagu aktif, tema, konteks emosional, bahasa pilihan jika tersedia, pemutaran berkelanjutan dan pembaruan ketika lagu berganti.

Aturan contoh BR-01 sampai BR-05 mencakup playback tetap tersedia tanpa makna, kesesuaian lagu aktif, pembedaan sumber interpretasi, pergantian bahasa tanpa restart, dan status jelas untuk konten yang belum tersedia.

| Contoh AC | Given | When | Then |
|---|---|---|---|
| AC-501 | Lagu aktif memiliki penjelasan | Buka Makna | Penjelasan sesuai lagu muncul dan audio terus berjalan |
| AC-502 | Penjelasan tidak tersedia | Buka Makna | Status jelas, musik tetap berjalan dan lirik yang tersedia tetap dapat diakses |
| AC-503 | Penjelasan lagu A terbuka | Lagu berganti ke B | Makna A tidak tampil sebagai makna B, termasuk bila respons A terlambat |

**Riwayat studi kasus.** Founder mengganti contoh awal fashion karena pemutar lagu lebih konkret. Pelajaran dari contoh foto tetap berguna untuk PM. Gali apakah klasifikasi bentuk tubuh benar-benar diperlukan untuk saran gaya, apakah foto boleh disimpan, apakah alternatif input manual bernilai sepadan dengan tambahan scope, dan apakah satu foto cukup untuk target kualitas. Contoh alur mencakup izin, pilih foto, validasi, analisis dan saran beserta alasan. Tangani foto tidak valid, tubuh tidak terdeteksi, kegagalan dan pembatalan. UX sempat mencontohkan panduan, picker, preview, retake, confirm, loading, retry dan detail. QA memeriksa saran dan alasan untuk foto valid serta petunjuk mencoba kembali tanpa klasifikasi menyesatkan saat gagal.

<a id="prep"></a>
## 5. Phase 2 — Foundation & Design

**Keputusan B.** Awalnya seluruh coding ditahan sampai Gate 2. Alternatif itu membuat founder sulit mencoba UI sebelum build. Sekarang Gate 1 mengizinkan persiapan proyek, konfigurasi, definisi skema dan kontrak, UI interaktif dengan data contoh serta perencanaan tes. Implementasi fitur produksi, integrasi DB dan layanan nyata menunggu Gate 2. Kode E2E QA menunggu Phase 4. Untuk maintenance, lindungi perilaku existing dan pisahkan eksperimen dari jalur produksi.

~~~text
Gate 1 disetujui
├── Principal → kandidat stack dan kebutuhan runtime ─┐
├── DevOps bila relevan → batas dan opsi hosting ─────┴→ selaraskan → starter dan kontrak
└── UX → riset interaksi → app-flow.md siap
    ├── QA → seluruh skenario dan rencana otomasi
    └── Design → riset visual → review arah dan palet oleh founder
        └── setelah starter siap → 1–2 layar → review preview oleh founder
            └── revisi → konsolidasi sistem desain → seluruh layar → inspeksi visual
Semua hasil terkait diselaraskan → Gate 2
~~~

Urutan mengikuti dependensi. Usulan awal memulai Principal, UI/UX dan QA secara bersamaan diganti oleh pilihan founder untuk menunggu alur aplikasi sebelum menyusun skenario. QA tidak perlu menunggu visual final. Designer dapat menyiapkan arah, tipografi, inventaris komponen dan pola interaksi sambil menunggu starter. Principal tidak perlu menyelesaikan backend sebelum menyerahkan starter frontend. Jika UX dan teknis menemukan batasan yang saling memengaruhi, sinkronkan perubahan sebelum pekerjaan hilir bergantung padanya.

<a id="principal"></a>
## 6. Principal Engineer

**Standar founder.** Pilih arsitektur dan tech stack yang paling sesuai kebutuhan aplikasi, gunakan praktik terbaik dan versi stabil terbaru untuk seluruh stack. Optimalkan mutu setiap keputusan, bukan jumlah teknologi yang digunakan.

### Cara menerapkan standar tersebut (usulan)

1. Baca target platform, skala, pola data, performance, biaya, kebutuhan offline, keamanan, aksesibilitas, integrasi, pengalaman tim dan kondisi repo. Jelaskan konsekuensi pilihan yang benar-benar relevan. Untuk pemutar musik, uji dukungan background audio, lifecycle, sinkronisasi, kontrol perangkat, dan kebutuhan web sebelum memilih framework.
2. Saat eksekusi, cek rilis stabil terbaru dari dokumentasi resmi, release notes atau registry penerbit untuk runtime, framework, SDK, database, library dan tooling yang dipilih. Bedakan rilis stabil dari beta, RC, canary atau nightly. Periksa matriks kompatibilitas, peer dependency dan dukungan platform. Jangan menebak versi dari ingatan.
3. Catat versi aktual dan alasan pilihan utama pada artifact yang sudah ada. Gunakan manifest dan lockfile sesuai ekosistem untuk reproduksi. Verifikasi instalasi, build dan runtime. Jika versi terbaru saling bertentangan, tampilkan bukti, pilihan versi kompatibel dan dampaknya kepada founder sebelum penyimpangan. Tandai bila verifikasi belum tersedia.
4. Untuk maintenance, periksa selisih dengan versi stabil terkini. Jika upgrade memerlukan migrasi di luar scope, ajukan sebagai keputusan terpisah. Hindari menjadikan bug kecil sebagai upgrade seluruh stack secara diam-diam.
5. Utamakan arsitektur sederhana yang memenuhi kebutuhan dan memberi ruang perkembangan wajar. Redis, queue, microservices, Kubernetes, event-driven architecture atau state manager perlu alasan konkret. Contoh Zustand dapat dipertimbangkan untuk state player lintas layar, tetapi logika antrean tetap masuk build.

### Tiga tanggung jawab

**Desain teknis.** Tentukan batas modul, struktur repo, aliran data, skema DB, API dan shared types, strategi state, error handling, autentikasi dan integrasi yang relevan. Pecah tugas berdasarkan dependensi dan ownership. Tulis keputusan, alasan, alternatif signifikan serta rencana implementasi di `architecture.md`. Pakai kontrak aktual seperti OpenAPI, shared schema atau schema ORM bila sesuai. Hindari penyalinan definisi ke Markdown kedua.

**Fondasi yang dapat dilanjutkan.** Siapkan package manager, framework frontend dan backend, routing, konfigurasi DB dan environment, API client dasar, tipe bersama, state management terpilih, lint, formatter, infrastruktur tes dan perintah development sesuai kebutuhan. Setup tool tes tidak berarti menulis skenario E2E dalam kode. Prioritaskan starter frontend minimal. Delegasikan setup frontend, backend dan kontrak secara paralel bila masing-masing bisa bekerja mandiri. Principal tetap bertanggung jawab atas konsistensi.

Contoh struktur React Native dan TypeScript yang pernah dibahas adalah `apps/mobile/app`, `src/components`, `features`, `services`, `stores`, `theme`, `types`, lalu `apps/api/src` dengan modules, database, config, middleware, serta `packages/contracts`. Ini ilustrasi, bukan kewajiban monorepo atau semua folder sejak awal.

**Verifikasi fondasi.** Periksa instalasi dependency, startup frontend dan backend, konfigurasi DB lokal yang relevan, type check, lint, test runner dan build. Berikan perintah yang benar-benar dipakai, hasil, kegagalan dan batas environment. Starter harus bisa dilanjutkan tanpa tiap agent mengulang arsitektur. Kelulusan starter belum membuktikan fitur terintegrasi.

<a id="ux"></a>
## 7. UX Designer dan app-flow.md

**Preferensi founder.** Alur ringkas, intuitif, ramah dan mudah dipahami. Orang harus tahu apa yang bisa dilakukan dan bagaimana kembali. Hindari langkah yang tidak membantu, namun pertahankan penjelasan dan konfirmasi yang memang dibutuhkan. Tinjau apakah tujuan utama mudah ditemukan, pengguna dapat pulih dari kesalahan dan konteksnya tetap terjaga.

**Keputusan.** Sebelum visual design, UX meriset pola interaksi dan menghasilkan satu `app-flow.md` yang cukup matang agar Design Engineer fokus pada desain. Susun alur sukses dan variasinya, daftar layar, fungsi dan perilaku per layar. Layout detail opsional. Jika saat desain ditemukan masalah usability, perbarui sumber alur dan beri tahu QA serta Principal.

| Isi dokumen | Pertanyaan yang dijawab |
|---|---|
| Struktur aplikasi | Apa bagian utama dan hubungan antarbagiannya? |
| Navigasi | Bagaimana masuk, berpindah, kembali, membatalkan dan mempertahankan konteks? |
| Screen inventory | Apa saja page, screen, view, overlay, modal, bottom sheet dan elemen persisten? Beri ID dan tujuan |
| Screen specification | Apa titik masuk, fungsi, informasi wajib, prioritas konten, aksi dan tujuan selanjutnya? |
| Application flows | Bagaimana urutan interaksi, keputusan, cabang alternatif dan pemulihan? Rujuk PF terkait |
| UI states | Bagaimana loading, sukses, kosong, error, izin, data parsial dan retry ditangani? |
| Global interactions | Aturan lintas layar apa yang cukup dijelaskan satu kali? |

### Contoh alur aplikasi musik

Contoh struktur mencakup Home dengan riwayat dan rekomendasi, Search dengan hasil dan detail artis, Library dengan favorit dan playlist, Player dengan Now Playing, Lyrics, Translation, Song Meaning, Video dan Queue, serta Settings untuk bahasa dan playback. Tiga tujuan navigasi utama dapat berupa Home, Search dan Library. Mini player persisten saat ada lagu aktif dapat diperluas dan diminimalkan tanpa interupsi.

| Screen | Fungsi contoh |
|---|---|
| SCR-01 Home, SCR-02 Search, SCR-03 Results | Menjelajahi, mencari dan memilih lagu |
| SCR-04 Mini Player, SCR-05 Full Player | Kontrol persisten dan pengalaman pemutar penuh |
| SCR-06 Lyrics, SCR-07 Song Meaning, SCR-08 Music Video | Tampilan player untuk bernyanyi, memahami dan menonton |
| SCR-09 Language Selection | Pilihan bahasa dalam bottom sheet |

**SCR-06 Lyrics.** Masuk dari Full Player atau Makna. Tampilkan judul, artis, lirik asli, baris aktif, terjemahan yang tersedia dan status playback. Sediakan auto-scroll, seek dari baris, toggle terjemahan, pilihan bahasa, buka Makna, play/pause dan kembali ke player bila disepakati dalam scope. Saat loading beri indikasi. Jika terjemahan kosong, lirik asli tetap tampil. Bila tanpa sinkronisasi, tampilkan teks statis. Bedakan lirik tidak tersedia dari error yang bisa dicoba ulang. Rujuk PF-02, PF-03, PF-04.

**AF-04 dari PF-04.** Buka Makna dari Full Player, tunggu pemuatan, tampilkan penjelasan atau status tidak tersedia atau tawarkan retry saat gagal. Pengguna dapat membaca, beralih ke lirik atau kembali. Saat lagu berganti, semua informasi mengikuti lagu aktif. Abaikan respons lama. Bahasa terpilih berlaku konsisten lintas tampilan. UX menentukan kebutuhan informasi dan prioritas. Design menentukan posisi komponen, tata letak rinci, typography, warna, spasi, animasi dan hierarki visual.


<a id="riset"></a>
## 8. Riset dan pemilihan desain

**Standar founder.** Kualitas visual tinggi. Model yang berbeda dapat memiliki karakter desain yang berbeda. Founder melihat karakter GPT cukup kuat dan unik, tetapi tidak menetapkan model wajib. Pertahankan ruang bagi kreativitas model yang sedang bekerja. Tetapkan tujuan, batas produk, preferensi pengguna, keterbacaan dan standar hasil. Hindari template estetika universal yang memaksa semua produk memakai gaya, komponen, layout, efek atau warna seragam. Contoh di bawah dapat diganti bila ada gagasan yang lebih tepat.

### Dua tahap riset dan tiga jalur sumber

UX Designer mempelajari navigasi dan interaksi sebelum alur selesai. Design Engineer mengeksplorasi komposisi, estetika, tipografi, warna, karakter dan detail setelah alur siap. Manfaatkan temuan satu sama lain. Jika riset menunjukkan perubahan diferensiasi produk, sampaikan kepada PM. Jangan diam-diam memperluas scope.

1. Tentukan platform, kategori, audiens, konteks pemakaian, tujuan utama, kompleksitas interaksi dan karakter merek. Pilih katalog yang sesuai dahulu. Tidak wajib membuka semua situs.
2. Telusuri katalog desain, produk sejenis yang sudah live, dan produk kategori lain yang menyelesaikan masalah serupa. Jalur independen bisa ditelusuri paralel.
3. Periksa layar dan alur asli sejauh akses memungkinkan. Bedakan apa yang dilihat, apa yang hanya tertulis di deskripsi dan apa yang masih dugaan. Jika login atau langganan menghalangi, cari alternatif yang dapat diperiksa. Popularitas dan status rilis tidak menjamin mutu.
4. Kurasi referensi yang lolos. Berikan screenshot bila tersedia atau tautan spesifik untuk melihat lebih banyak layar. Tunjukkan bagian yang layak dipelajari, alasan cocok, hal yang dihindari, kelemahan dan rekomendasi. Gunakan prinsip desain untuk menyusun karya orisinal.

### Peta kandidat sumber

| Kebutuhan | Sumber yang dapat dipilih |
|---|---|
| Layar dan perjalanan produk mobile atau web | [Mobbin](https://mobbin.com/), [Page Flows](https://pageflows.com/) |
| Studi aplikasi mobile dan pola kontrol | [ScreensDesign](https://screensdesign.com/), Mobbin |
| Elemen web dan iOS, dashboard dan SaaS | [Refero](https://refero.design/how-it-works), [SaaSFrame](https://www.saasframe.io/), Mobbin |
| Konsep kreatif, branding, case study dan moodboard | [Dribbble](https://dribbble.com/), [Behance](https://www.behance.net/), [Pinterest](https://www.pinterest.com/) |
| Website kreatif, portfolio dan landing page | [Awwwards](https://www.awwwards.com/), [Godly](https://godly.website/), [Land-book](https://land-book.com/) |

Untuk mobile consumer seperti pemutar musik, mulai dari Mobbin atau ScreensDesign dan lengkapi dengan Dribbble atau Behance. Untuk enterprise, pertimbangkan Refero, Page Flows dan kompetitor. Untuk e-commerce, gabungkan pola transaksi di Mobbin atau Page Flows dengan eksplorasi visual. Website pemasaran dan portofolio lebih cocok dimulai dari katalog website kreatif. Cek relevansi dan akses saat eksekusi.

### Kandidat riset pemutar musik

- [Apple Music](https://www.apple.com/uk/newsroom/2025/06/apple-services-deliver-powerful-features-and-intelligent-updates-to-users-this-fall/) untuk hierarki lirik, terjemahan dan pelafalan saat bernyanyi.
- [Spotify About the Song](https://newsroom.spotify.com/2026-02-06/about-the-song-beta/) untuk cerita dalam kartu singkat dari Now Playing. Temuan ini juga relevan bagi PM saat menilai pembeda produk.
- [LingoClip](https://lingoclip.com/) untuk belajar melalui video, lirik, aktivitas melengkapi kata dan karaoke.
- [Deezer di ScreensDesign](https://screensdesign.com/showcase/deezer-music-player-podcast) untuk pemutar dengan banyak fungsi. [Contoh konsep Dribbble](https://dribbble.com/shots/19189744-Music-player) untuk hubungan antara player dan lirik.
- Sumber lintas kategori dapat berupa karaoke untuk pelacakan lirik, publikasi editorial untuk membaca penjelasan, aplikasi bahasa atau kamus untuk idiom dan kosakata, serta content discovery untuk penemuan musik.

Kandidat di atas ditemukan karena relevansi fitur. Belum ada penilaian final kualitas visual atau desain produk yang dipilih.

### Kurasi dan dua review wajib untuk pekerjaan desain

Nilai kesesuaian produk, kualitas komposisi, proporsi, detail, tipografi, hierarki, usability, karakter khas, konsistensi lintas layar dan state, aksesibilitas serta kelayakan implementasi. Singkirkan pilihan yang hanya menarik akibat bingkai perangkat, sulit dibaca, tidak tahan data realistis, generik, tidak sesuai kebutuhan atau nyaris identik. Usulkan opsi berbeda dalam pengalaman dan komposisi, bukan tiga warna untuk layout yang sama.

**Review 1 — Design Direction.** Sajikan pilihan beserta gambar atau link, rekomendasi profesional dan alasannya. Founder memilih arah, referensi, karakter visual dan palet. Ia dapat menggabungkan layout satu opsi dengan tipografi opsi lain, meminta warna lebih hangat atau tampilan Makna lebih editorial. Design Engineer menyatukan pilihan secara konsisten. Usulan terbaik adalah menampilkan variasi warna pada contoh layar atau potongan yang sama agar dapat dibandingkan langsung.

| Arah ilustratif | Ciri dan tujuan |
|---|---|
| A. Immersive & Emotional | Fokus artwork, warna atmosferik adaptif, tipografi ekspresif, kontrol minimal dan transisi lembut untuk penghayatan. Rekomendasi awal ilustratif |
| B. Editorial & Storytelling | Komposisi tenang, ruang baca dan tipografi utama untuk cerita dan interpretasi |
| C. Playful & Educational | Highlight kosakata, warna energik, interaksi kata dan microinteraction untuk belajar |

Contoh palet untuk arah A. Uji kontras dan penerapan pada layar sebelum dipilih.

| Palet | Background | Surface | Primary | Secondary | Text | Nuansa |
|---|---|---|---|---|---|---|
| Midnight Violet | #0D0B14 | #1B1727 | #B69AFF | #F0A6CA | #F8F6FF | Intim dan emosional |
| Deep Amber | #12100E | #211D19 | #FFB86B | #E88462 | #FFF7EE | Hangat dan nostalgic |
| Ocean Glass | #081316 | #102429 | #62E6D3 | #86BDF8 | #F2FFFC | Modern dan tenang |

**Review 2 — Design Preview.** Setelah arah disetujui, wujudkan satu atau dua layar representatif, misalnya Full Player dan tampilan Lyrics/Makna. Founder melihat atau mencoba hasil aktual dan memberi revisi. Tunggu persetujuannya sebelum memperluas desain. Konsolidasikan komponen dan sistem desain setelah arah terbukti cocok. Ini menghindari pengulangan puluhan layar jika sintesis dari referensi ternyata meleset.

**Keputusan C.** Opsi A menyerahkan palet ke agent setelah founder memilih arah. B menambah pilihan palet oleh founder. C yang dipilih menambahkan review contoh nyata dan iterasi sebelum seluruh UI dibuat. Semua opsi berakhir dengan review menyeluruh di Gate 2.

<a id="design"></a>
## 9. Design Engineer dan mutu implementasi UI

### Mengapa dipisah menjadi tiga role

**Keputusan C.** UX Designer menuntaskan alur, Design Engineer menangani desain visual dan component engineering, Frontend Engineer menangani integrasi produksi. Satu UI/UX Engineer dari riset hingga kode sempat dipertimbangkan karena handoff minimal, tetapi konteks terlalu luas dan kompetensi frontend perlu dijamin. Alternatif desainer menyerahkan spesifikasi ke Frontend berisiko kehilangan detail visual dan membuat Frontend menjadi bottleneck. Pemisahan menjaga fokus tanpa perlu menyamakan workload.

### Media implementasi

- Framework target merupakan pilihan utama agar tampilan, interaksi dan komponen bisa dilanjutkan. Contoh Next.js, React atau Vue untuk web, React Native, Flutter, SwiftUI atau Jetpack Compose sesuai stack aplikasi. Ini tidak menentukan stack lebih dulu.
- HTML/CSS/JS mandiri berguna untuk eksperimen cepat yang memang akan dibuang, saat stack belum tersedia atau jika kemampuan implementasi target terbatas. Untuk native, perhitungkan perbedaan perilaku dan biaya pengerjaan ulang. Design tool dapat memudahkan eksplorasi visual tetapi tetap perlu penerjemahan ke kode.
- Jika Design Engineer kesulitan dengan framework, usulan fallback adalah bantuan Frontend untuk komponen teknis dengan review visual Design Engineer. Jangan menyamakan kualitas kode dengan nama role. Evaluasi hasilnya.

### Batas kerja dan contoh handoff

Design Engineer mengerjakan art direction, warna, typography, spacing, design tokens, komponen, layout responsif, animasi, interaksi, navigasi prototype, fixture, serta tampilan loading, sukses, kosong dan error. Contoh pemutar dapat dicoba dengan katalog contoh, player, kontrol simulasi, lirik, terjemahan dan Makna. Tandai apa yang simulasi. Pisahkan sumber data dari tampilan dan ikuti konvensi Principal.

~~~tsx
<SongMeaning
  title={song.title}
  artist={song.artist}
  meaning={song.meaning}
  isLoading={isLoading}
  onRetry={handleRetry}
/>
~~~

Pada Phase 2 nilai berasal dari fixture dan callback simulasi. Phase 3 mengganti pemasok data dan callback dengan integrasi aktual sambil mempertahankan komponen yang layak. Frontend menangani API, state aplikasi, auth, data persistence, pemutaran audio nyata dan background, antrean, sinkronisasi lirik/audio/video, permission, kontrol media native, caching, offline, network recovery, lifecycle, performa, memori dan perilaku khusus platform sesuai scope. Aksesibilitas serta kualitas interaksi dijaga bersama.

### Pemeriksaan sebelum Gate 2

- Ikuti struktur, tooling dan standar kode proyek. Gunakan kembali komponen jika ada kebutuhan nyata. Hindari hardcode data, abstraksi spekulatif dan fixture yang bocor ke jalur produksi. Verifikasi lint, type check dan build yang relevan.
- Render dan inspeksi langsung, ambil screenshot untuk memeriksa hasil bila tersedia. Uji variasi viewport atau perangkat, teks panjang, terjemahan, overflow, clipping, spacing, alignment, proporsi, kontras dan keterbacaan. Coba interaksi utama dan revisi bila belum baik. Nyatakan kondisi yang belum dapat diperiksa.
- Usulan review ringan Principal atau Frontend memeriksa kontrak komponen, pemisahan mock dan kesiapan handoff. Review menyeluruh tetap di Phase 4.
- QA dan Design dapat menyelaraskan nama aksesibel serta identitas stabil untuk kontrol penting, misalnya `player-play`, `player-lyrics`, `player-meaning` dan `translation-toggle`. Gunakan spesifikasi layar atau kode komponen tanpa file tambahan. Locator final dipilih pada aplikasi aktual di Phase 4.


<a id="qa"></a>
## 10. QA Engineer dan rencana pengujian

**Keputusan.** Setelah `app-flow.md` tersedia, QA langsung merancang seluruh skenario yang bernilai, paralel dengan visual design. Seluruh alur utama minimal punya satu smoke E2E. Pada Phase 2 susun spesifikasi otomasi, kebutuhan data dan kondisi lulus. Setelah backend dan frontend selesai, QA memilih locator aktual, menulis, menjalankan dan memelihara automation code di Phase 4. Sebelumnya sempat diusulkan menulis draft kode lebih awal berdasarkan test ID. Ditunda agar tes mengikuti UI aktual, lebih andal dan tidak banyak dikerjakan ulang. Temuan baru tetap dapat memperkaya rencana.

### Enam kelompok cakupan yang dipertimbangkan

| Kelompok | Contoh skenario pemutar lagu |
|---|---|
| Fungsi dan alternatif | Cari dan putar, dari playlist, lirik berjalan, terjemahan, pilihan bahasa, Makna dan video |
| Negatif dan recovery | Audio gagal, lirik atau makna tidak ada, layanan terjemahan gagal, jaringan putus, pulih dan retry |
| Boundary dan variasi data | Judul panjang, artwork hilang, instrumental, aksara Jepang, Korea atau Arab, terjemahan dan penjelasan panjang, detik terakhir |
| Transisi state dan integrasi | Ganti lagu ketika Makna dimuat, seek sambil lirik berjalan, audio ke video, ganti bahasa saat loading, respons terlambat, next cepat berulang |
| Platform dan lifecycle | Mobile background, lock, foreground, headphone terlepas, panggilan, Wi-Fi ke seluler. Web refresh, back/forward, resize, pindah tab, kompatibilitas browser |
| Aksesibilitas dan pengalaman | Screen reader, ukuran teks besar, tombol mudah dijangkau, kontras, layout stabil saat loading, lirik dan terjemahan dapat dibedakan |

### Pengelompokan eksekusi tanpa duplikasi kasus

Satu skenario dapat berupa happy path fungsional, dijalankan secara E2E dan menjadi anggota smoke sekaligus regression. Simpan satu entri dengan beberapa tag. Kategori coverage, suite, prioritas dan metode verifikasi menjawab pertanyaan berbeda.

| Suite atau kegiatan | Tujuan dan waktu |
|---|---|
| Smoke | Pemeriksaan cepat perjalanan utama pada build yang siap diuji |
| Feature | Memeriksa perubahan terhadap requirement fitur |
| Regression | Mencari dampak samping pada perilaku existing sesuai risiko perubahan dan sebelum rilis |
| Confirmation | Mengulang kondisi reproduksi asli setelah bug diperbaiki |
| Exploratory | Menelusuri risiko atau interaksi yang luput dari skenario tertulis saat verifikasi |

Prioritas usulan P0 untuk kegagalan jalur utama atau penghambat rilis, P1 untuk dampak signifikan, P2 untuk dampak terbatas. Pertimbangkan dampak, frekuensi, kompleksitas perilaku, kemungkinan gagal, luas perubahan, riwayat defect dan nilai terhadap visi. Tidak ada target jumlah kasus. Satu AC kompleks dapat membutuhkan banyak skenario. Satu perjalanan dapat menguji beberapa AC.

### Isi test-plan.md dan contoh

Scope, strategi, perjalanan kritis, daftar skenario, data uji, platform, referensi ID suite smoke dan regression, rencana otomasi, risiko dan gap coverage. Per entri tulis ID, requirement dan alur sumber, prioritas, jenis, suite, metode, prasyarat, fixture, langkah dan hasil teramati. Sebelum Gate 2 cocokkan langkah dengan UX dan kasus data serta error dengan kontrak Principal.

| ID | Skenario | Prioritas dan penggunaan | Metode contoh |
|---|---|---|---|
| TC-001 | Cari dan putar | P0 smoke, regresi | E2E |
| TC-002 | Lirik tersinkron | P0 smoke, regresi | E2E |
| TC-003 | Aktifkan terjemahan | P0 smoke, regresi | E2E |
| TC-004 | Buka Makna | P0 smoke, regresi | E2E |
| TC-005 | Makna tidak tersedia | P1 fitur, regresi | E2E |
| TC-006 | Ganti lagu saat memuat | P1 regresi | Integrasi |
| TC-007 | Judul sangat panjang | P2 fitur | Visual |
| TC-008 | Interupsi audio | P1 regresi | Perangkat |
| TC-009 | Navigasi screen reader | P1 regresi | Pemeriksaan manual dan otomatis yang sesuai |
| TC-010 | Ketepatan interpretasi | P1 fitur | Evaluasi konten |

**Detail TC-004.** Sumber AF-04 dan FR-501/505. Putar track A dengan isi Makna terverifikasi. Buka Full Player, pilih Makna dan tunggu informasi tampil. Pastikan isi milik A, bahasa sesuai dan audio berjalan tanpa restart. Teks yang sekadar muncul belum cukup. Siapkan data uji yang dapat dipakai untuk pengujian. Pemeriksaan mutu penjelasan dan pemahaman manusia membutuhkan evaluasi terpisah.

Default E2E yang dibahas adalah [Playwright untuk web](https://playwright.dev/docs/locators) dan [Maestro untuk mobile](https://docs.maestro.dev/reference/selectors/core-selectors). Utamakan locator semantik yang stabil dan unik bila tersedia. Periksa accessibility tree atau identifier aktual. Hindari mengunci locator pada draf desain. Cek logika lokal dengan metode terfokus dan manfaatkan pengujian perangkat serta penilaian manusia bila E2E tidak memberi bukti cukup. Rujukan [praktik Playwright](https://playwright.dev/docs/best-practices) dan [ISTQB CTFL](https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf).

<a id="files"></a>
## 11. Artifact dan hubungan antarhasil kerja

Contoh susunan project aplikasi besar. Ikuti struktur repo yang tersedia. Daftar ini tidak mengharuskan pembuatan semua folder atau berkas kosong dan berbeda dari struktur paket skill yang akan dibahas kemudian.

~~~text
docs/
  product/      prd.md, flows.md, requirements.md atau satu spec sesuai scope
  engineering/  architecture.md, app-flow.md, test-plan.md
apps/
  frontend/     atau mobile, berisi starter, sistem desain dan UI interaktif
  backend/      starter, konfigurasi dan skema sesuai stack
packages/
  contracts/    bila digunakan untuk schema atau shared types
tests/
  e2e/          kode QA setelah implementasi selesai
~~~

**Traceability ringan.** Hubungkan tujuan founder untuk lebih menghayati lagu → FEAT-05 Song Meaning → PF-04 → FR-505 audio tidak berhenti → AC-501 → AF-04 dan SCR-07 → komponen dan integrasi → TC-004. Tidak perlu matriks terpisah jika ID dan rujukan sudah memadai. Tujuannya membantu verifikasi coverage, melacak revisi dan menunjukkan hubungan visi dengan hasil.

**Bahan Gate 2.** Founder dapat mencoba preview dan membedakan simulasi dari integrasi, menilai alur dan kualitas visual, melihat alasan stack serta versi, bukti starter berjalan, skema dan kontrak, pembagian tugas, cakupan smoke dan risiko. Bila relevan sajikan target deployment, alasan, biaya, batas platform dan konsekuensi operasional. Pastikan keputusan desain tercermin pada alur, state error dapat dipenuhi kontrak dan QA memahami expected result. Tampilkan gap yang tersisa secara eksplisit.

<a id="build"></a>
## 12. Phase 3 — Parallel Build

**Mandat awal founder.** Sesudah Gate 2, Backend dan Frontend bekerja paralel berdasarkan persiapan yang disetujui. Wujudkan logic, DB, API, UI dan integrasi sebenarnya. Berhenti untuk review hasil implementasi sebelum Phase 4. Gunakan kembali fondasi dan komponen yang sudah bagus.

### Keputusan founder — B untuk paralelisasi dan C untuk pengujian

- **A. Bagi per domain.** Backend dan Frontend masing-masing menyelesaikan kumpulan tugas, lalu integrasi bersama. Koordinasi sederhana untuk perubahan kecil. Bila integrasi ditunda sampai akhir, ketidakcocokan baru terlihat terlambat.
- **B. Dipilih — bagi per fitur, pertahankan spesialisasi.** Hubungkan tugas backend dan frontend lewat kontrak yang sama. Integrasikan segera begitu kedua sisi siap. Alur independen lain tetap berjalan. Lebih banyak titik koordinasi, tetapi risiko integrasi dapat ditemukan lebih awal. Tidak perlu satu pasangan agent untuk setiap fitur.
- **C. Adaptive TDD.** Bandingkan dengan menulis tes setelah semua implementasi (umpan balik lebih lambat) dan strict TDD untuk semua perubahan (biaya tambahan pada styling, konfigurasi dan wiring). Untuk bug, tulis tes reproduksi yang gagal karena bug tersebut, perbaiki, pastikan lulus dan periksa regresi terkait. Untuk aturan bisnis, algoritma, transisi state dan kasus batas, tulis tes perilaku dahulu, implementasikan hingga lulus, lalu rapikan sambil menjaga tes tetap lulus. Untuk pekerjaan sederhana pilih pemeriksaan yang paling bermakna. Jelaskan keterbatasan jika perilaku tidak dapat direproduksi.

**Arahan founder.** Maksimalkan mutu sejak pekerjaan pertama. Principal, Backend dan Frontend harus menguasai praktik stack, standar kode dan aturan proyek. Minimalkan biaya token, waktu tunggu, review berulang dan revisi yang melebar. Design Engineer hanya dilibatkan ketika hasil cukup matang untuk dinilai. Jika ada temuan, arahkan ke engineer pemilik agar tepat sasaran. Founder meminta rekomendasi mengenai self-review dibanding reviewer terpisah.

### Keputusan — satu rencana kerja yang digunakan dari Phase 2 sampai Gate 3

Principal merancang pekerjaan lintas fitur ketika menyiapkan arsitektur dan breakdown Phase 2. Untuk project kompleks gunakan satu `implementation-plan.md`. Untuk perubahan kecil checklist bisa langsung di spec, `architecture.md` atau issue tracker yang sudah dipakai. Hindari membuat plan baru di setiap agent atau meminta persetujuan ulang atas scope yang sudah disetujui.

| Siapa | Kapan dan apa yang dilakukan |
|---|---|
| Principal | Sebelum Gate 2, petakan dependensi, urutan integrasi, kontrak dan bagian bersama. Tetapkan standar dan cara memeriksa hasil. Setelah Gate 2, kembali hanya untuk keputusan teknis lintas modul yang belum jelas |
| Orchestrator | Saat Gate 2 lolos, cocokkan plan dengan repo dan perubahan pengguna. Tentukan instance, area tulis dan pemilik integrasi. Mulai semua tugas yang siap sesuai kapasitas. Perbarui status, hambatan dan bukti tanpa menyalin setiap log |
| Backend dan Frontend | Saat menerima tugas, cek kontrak, batas edit dan kelayakan. Uraikan langkah lokal sendiri. Diskusikan hanya konflik, ketergantungan atau keputusan yang memengaruhi pihak lain. Serahkan perubahan, hasil verifikasi dan risiko tersisa |
| Founder | Menilai rencana sebagai bagian Gate 2 dan hasil integrasi di Gate 3. Libatkan di tengah fase jika keputusan mengubah scope, UX yang disetujui atau batas kewenangan |

Nyatakan ID, tujuan terukur, referensi flow/AC, pemilik, dependensi, area tulis dan cara membuktikan selesai pada tingkat yang relevan. Setiap task dicentang saat memenuhi bukti yang ditulis untuk task itu. Jika bukti lokal memakai fixture, itu cukup untuk task lokal yang eksplisit. Integrasi aktual tetap terbuka sebagai item tersendiri. Fitur selesai sesudah konsumen yang relevan teruji bersama.

Menyerahkan seluruh perencanaan kepada Principal berisiko mengabaikan kondisi lokal. Menyerahkannya sepenuhnya ke setiap engineer menduplikasi pekerjaan dan melewatkan area bersama. Rapat seluruh tim tidak perlu menjadi default. Gunakan klarifikasi pendek antarpemilik ketika ada ketidakcocokan.

### Audit ukuran task — rekomendasi operasional

**Prioritas founder.** Raih hasil terbaik yang dapat diverifikasi dengan pemakaian token dan waktu sesedikit mungkin. Ukur juga waktu tunggu, pembacaan ulang, konflik, tes berulang dan pengerjaan ulang. Mengurangi biaya satu panggilan agent tidak membantu jika total pekerjaan bertambah atau bukti kualitas berkurang. Bila tersedia, gunakan data aktual tentang durasi, token, blocker, tugas yang dibuka ulang dan cacat yang lolos untuk memperbaiki pembagian berikutnya. Jangan mengarang angka atau membuat laporan metrik wajib.

Bedakan fitur yang mudah dikenali founder, task yang bisa dimiliki seorang spesialis, dan langkah implementasi internal. Satu **penugasan** sebaiknya berakhir pada satu hasil yang bisa didemokan atau diuji, mempunyai pemilik yang jelas, memakai konteks yang saling terkait dan memiliki titik serah terima alami. Satu agent bisa menerima beberapa penugasan terkait secara berurutan. Satu task dapat memerlukan beberapa langkah dan panggilan alat. Jangan menjanjikan selesai dalam satu respons, menetapkan kuota baris kode atau memecah berdasarkan jumlah file.

| Contoh dari plan awal | Hasil audit | Batas yang lebih tepat |
|---|---|---|
| Music catalog API | Terlalu luas jika mencakup pencarian, metadata, akses stream dan library | Pisahkan pencarian bila dapat diuji mandiri. B1 hanya kontrak identitas dan sumber untuk memulai playback. Isolasi pemberian hak akses stream bila menyangkut aturan berbeda |
| Playback engine | Terlalu besar untuk sekali delegasi bila mencakup semua kemampuan perangkat | F1 fokus play/pause, perubahan track dan publikasi state. Buat task lanjutan untuk sinkronisasi lirik, interupsi audio atau background bila masuk scope |
| Meaning service | Cukup bila data tersedia dan tanggung jawabnya pembacaan | B2 menangani lookup lagu dan bahasa beserta hasil kosong atau gagal. Pengadaan konten atau pipeline generasi terpisah hanya jika disetujui |
| Song Meaning integration | Cukup bila SCR-07 dan kontrak sudah tersedia | F2 menyatukan data, loading, retry, respons terlambat dan tesnya. Membuat satu task per state akan mengulang konteks dan berebut file |
| Menambah tipe, satu callback, satu assertion | Terlalu kecil jika tidak ada konsumen independen | Gabungkan ke perilaku yang dilayani. Kontrak bersama yang membuka banyak task dapat menjadi pengecualian |
| Integrasi endpoint dan UI | Wajib dibuktikan tetapi belum tentu perlu agent atau task tersendiri | Tunjuk satu pemilik cek pada pasangan tugas. Buat pekerjaan integrasi terpisah bila lintas beberapa modul atau membutuhkan persiapan khusus |

**Sebelum delegasi**, Principal dan Orchestrator memeriksa apakah hasil, input, batas edit, pemilik dan cara lulus jelas. Pecah bila ada dua keluaran mandiri, dua risiko yang memerlukan konteks berbeda atau bagian yang bisa membuka pekerjaan lain lebih awal. Gabungkan bila sebagian besar input, file dan bukti sama. Bila hambatan baru ditemukan saat bekerja, selesaikan bagian yang dapat diverifikasi, laporkan sisa dan dependensinya, lalu atur ulang tugas terkait saja.

### Satu checklist teknis untuk founder dan engineer

**Koreksi founder.** Founder umumnya developer atau agentic engineer. Format sebelumnya mengusulkan dua tingkat informasi, termasuk progress bar, persentase dan tabel overview nonteknis di atas rincian. Itu berlebihan untuk kebutuhan ini. Gunakan satu daftar task teknis yang mudah dipindai seperti Superpowers. Setiap task kecil punya checkbox Markdown. Begitu Backend atau Frontend menyelesaikan task, langsung centang. Jangan menunggu seluruh penugasan, milestone, integrasi fitur lain atau akhir fase. Simpan ID stabil walau agent berganti.

**Contoh yang dapat dibuka langsung** — [implementation-plan.md untuk Song Meaning](examples/implementation-plan.md). Centang hanya simulasi. Rincian F2 di bawah menjelaskan pertimbangan sizing. Dalam rencana aktual cukup checklist seperti contoh, tanpa menyalin penjelasan brainstorming.

**Hasil analisis format.** Skill lokal `superpowers:writing-plans` versi 7.1.0 membedakan task yang memiliki siklus uji mandiri dari langkah kecil yang hasilnya dapat diperiksa. Skill itu meminta file, interface, batasan, tes, perintah dan hasil yang jelas, kemudian mengecek coverage, konsistensi tipe, risiko dan panjang plan. Adopsi prinsip tersebut secara selektif. Format checkbox mengikuti [GitHub Flavored Markdown](https://github.github.com/gfm/#task-list-items-extension-).

- **Satu judul per penugasan** untuk modul dan owner. Cantumkan tujuan, acuan, batasan serta kontrak bersama sekali saja. Tulis path, dependensi khusus dan perintah tes sekali per kelompok bila sama. Jangan menyalin source code, PRD atau menambah narasi progres.
- **Satu checkbox per hasil kecil yang dapat diperiksa.** Gunakan kata kerja, ID unik, perilaku dan bukti lulus. Pisahkan jika hasil pertama bisa diterima ketika hasil kedua masih gagal. Gabungkan langkah mekanis yang selalu terjadi bersama. Tulis langkah red/green terpisah hanya bila bukti reproduksinya perlu dilacak tersendiri. Tetap jalankan adaptive TDD meskipun langkah internal tidak ditulis satu per satu.
- **Satu agent dapat menyelesaikan beberapa checkbox terkait.** Centang tidak memicu spawn, review, commit, clear atau compact per baris. Jangan menunggu satu blok selesai baru mengirim progres. Bila perlu, tambahkan catatan pendek di baris aktif atau tertahan. Hapus catatan usang saat status berubah. Tidak ada gate baru.
- **Sebelum Gate 2**, Principal memeriksa bahwa AC dan risiko punya pemilik dan pemeriksaan, ID unik, nama interface konsisten, dependensi bisa dipenuhi, path dan perintah sesuai repo dan tidak ada ownership bertabrakan. Kosongkan semua checkbox baru kecuali ada bukti hasil yang sudah tersedia.

### Keputusan founder — milestone adaptif

Gunakan milestone berdasarkan hasil yang bisa diverifikasi secara terpisah untuk proyek besar atau fitur kompleks. Untuk bug sederhana atau satu hasil terfokus, langsung gunakan task dan checklist. Dependensi aktual mengatur urutan eksekusi. Centang setiap langkah begitu terverifikasi tanpa menunggu milestone selesai.

Founder menjadikan pengalaman dengan Superpowers sebagai acuan karena format plan tersebut selama ini terasa paling efektif. Tujuannya menguji ulang pilihan, tanpa kewajiban meniru atau mengubah bagian yang sudah berfungsi. Pada versi 7.1.0 yang diperiksa, README menyebut milestone sebagai salah satu kesempatan review. Template [Writing Plans](https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md) menekankan task mandiri dan langkah yang bisa dicentang. Tidak ditemukan keharusan memberi heading milestone di setiap plan. Perbandingan lain adalah pemisahan [milestone di Linear](https://linear.app/docs/project-milestones) sebagai kelompok pekerjaan dan [relasi antar-issue](https://linear.app/docs/issue-relations) sebagai penanda blocker.

| Pilihan | Cocok ketika | Konsekuensi |
|---|---|---|
| [Langsung ke penugasan dan checklist](examples/implementation-plan.md) | Bug atau fitur terfokus dengan satu hasil akhir | Ringkas. Saat banyak fitur, pembaca perlu menelusuri beberapa kelompok untuk mengetahui hasil yang sudah terintegrasi |
| Milestone wajib per lapisan seperti seluruh backend lalu seluruh frontend | Ada urutan teknis yang sungguh tidak dapat dipisahkan | Pengelompokan lapisan saja tidak menjelaskan kapan sebuah perjalanan bisa dicoba dan berisiko menunda pekerjaan independen |
| [Milestone per hasil yang dapat dibuktikan](examples/implementation-plan-milestones.md) | Ada beberapa hasil yang dapat diuji secara terpisah atau satu fitur besar memiliki beberapa bagian yang berguna sendiri | Rekomendasi untuk scope besar. Judul milestone menggantikan judul fitur bila artinya sama. Tidak ada overview terpisah |

Principal memilih batas berdasarkan pertanyaan apakah satu hasil dapat dinyatakan berfungsi ketika hasil lain belum selesai. Jika satu judul hanya mengulang nama plan, hilangkan. Plan besar memakai milestone → penugasan role → checkbox teknis. Hasil akhir milestone dibuktikan oleh pemeriksaan konkret pada checklist, misalnya I2. Tidak ada status induk kedua yang perlu dicentang. Jika ada beberapa pemeriksaan wajib, semuanya harus terbukti. Tidak ada progres persentase, review tambahan, approval founder, branch, commit, reset konteks atau spawn otomatis per milestone.

Orchestrator menjadwalkan berdasarkan dependensi ID dan kapasitas pemilik, bukan nomor milestone. Milestone yang berbeda dapat memakai komponen sama. Definisikan sekali lalu rujuk ID penghasilnya. Contoh I2 menguji lirik melalui akses langsung ke player menggunakan F1.1 tanpa menunggu F1.2 yang menghubungkan pencarian. Jika akses langsung tidak tersedia, tambahkan dependensi nyata dan tahan centang integrasi. Pemeriksaan gabungan sebelum Gate 3 tetap menilai jalur lintas fitur pada versi yang sama. Kedua file contoh merupakan alternatif untuk scope berbeda, bukan dua plan yang perlu dipelihara untuk satu pekerjaan. ID berlaku dalam masing-masing contoh.

Sebelum diserahkan, cek setiap milestone memiliki bukti selesai, tidak ada task yatim atau ketergantungan melingkar, semua rujukan ID dapat ditemukan, pemilik tulis tidak tumpang tindih dan checklist yang sudah selesai konsisten dengan prasyaratnya.

### Usulan mekanisme centang segera dalam eksekusi paralel

1. Begitu satu item memenuhi kriterianya, engineer langsung mengirim ID dan bukti pendek kepada Orchestrator, misalnya `B2.2 selesai | route.test.ts | 404 dan 503 lulus`. Tidak perlu menunggu laporan akhir atau menyalin log. Bila pemeriksaan gagal atau belum bisa dijalankan, biarkan terbuka dan tulis penyebab jika menghalangi pekerjaan lain.
2. Dalam ruang bersama, Orchestrator sebagai penulis tunggal segera mengubah checkbox berdasarkan ID pada plan utama dan memeriksa hasil edit. Proses pemberitahuan satu per satu saat diterima. Pekerjaan teknis tetap paralel. Untuk eksekusi tunggal pemegang hak tulis plan dapat mencentang langsung. Jangan meminta setiap worktree mengubah salinan plan sendiri.
3. Bila ada helper pembaruan bersama, engineer dapat memanggilnya langsung tanpa percakapan tambahan. Satu penulis terkoordinasi harus membaca versi terkini, memeriksa ID tunggal dan revisi yang relevan lalu menetapkan status yang dimaksud. Pemberitahuan ganda tidak boleh membalik centang. Jangan menimpa perubahan lain. Jika environment hanya menyampaikan hasil saat agent selesai, nyatakan keterbatasan dan gunakan kanal progres atau helper yang didukung untuk memenuhi pembaruan per item. Belum ada helper di repo.
4. Jika verifikasi kemudian membuktikan kriteria sebuah item gagal, buka kembali item itu beserta verifikasi yang bergantung padanya dan beri alasan. Kegagalan integrasi saja tidak membatalkan tes lokal lain yang tetap sah. Saat melanjutkan sesi, cocokkan checklist dengan bukti terakhir tanpa mereset seluruh daftar.

**Contoh rincian F2 — Makna selalu mengikuti lagu aktif**

- Rujukan AF-04, SCR-07, FR-501/505/506, AC-501–503 dan kontrak Meaning API. Tautkan sumber yang tepat di repo. Desain SCR-07 sudah disetujui.
- FE-2 menulis modul Makna dan tesnya. Baca interface player dan API client. FE-1 memegang store. Di luar scope adalah mengubah desain navigasi, playback engine dan sumber konten.
- Dapat mulai dengan fixture sesuai kontrak. B2 diperlukan untuk cek layanan, F1 untuk bukti lintas fitur. FE-2 memiliki cek integrasinya.
- Bukti lokal mencakup muat, kosong, gagal dan retry. Untuk respons A yang datang setelah B, buat tes gagal dahulu. Bukti akhir memperlihatkan penjelasan B, audio tetap berjalan, dan tidak ada fallback diam-diam ke mock.
- Laporkan lokasi perubahan, hasil pemeriksaan, revisi yang diuji, blocker dan satu langkah berikut. Gunakan perintah tes dari repo yang benar-benar ditemukan. Jika hanya fixture berhasil, jangan tutup sebagai terverifikasi.

### Simulasi pemutar musik setelah Gate 2

Contoh kapasitas empat pekerja yang dapat berjalan bersamaan. Asumsikan UI dengan data contoh dan interface PlaybackState sudah tersedia dengan trackId, positionMs, durationMs dan isPlaying. Jalankan jumlah yang benar-benar bisa maju. Jumlah Backend dan Frontend boleh berbeda dan berubah. Jika slot terbatas, prioritaskan tugas yang membuka dependensi paling banyak atau berisiko tinggi.

| Tugas | Pemilik contoh | Area tulis ilustratif | Bukti hasil |
|---|---|---|---|
| B1 Metadata dan sumber pemutaran PF-01 | BE-1 | api/tracks dan tesnya | Identitas dan data pemutaran sesuai kontrak, termasuk saat tidak ditemukan |
| B2 Makna per lagu dan bahasa PF-04 | BE-2 | api/meaning dan tesnya | Hasil sesuai lagu dan bahasa, status data kosong berbeda dari kegagalan layanan |
| F1 Playback dan state bersama PF-01 | FE-1 | mobile/player termasuk player-store dan tesnya | Play, pause dan perpindahan lagu memberi state benar melalui interface yang disepakati |
| F2 Integrasi Makna AF-04 | FE-2 | mobile/meaning dan tesnya | AC-501–503 terpenuhi, respons A yang terlambat tidak menimpa B |

1. B1 dan B2 mulai dari kontrak identitas yang sama. F1 dan F2 menggunakan fixture yang sesuai kontrak sambil endpoint dibangun. F2 dapat menguji pergantian track lewat simulasi state. Akses ke engine aktual belum diperlukan untuk tes lokal tersebut.
2. B2 dan F2 memeriksa integrasi endpoint nyata segera ketika siap. Ketika F1 tersedia, ulangi dengan playback sebenarnya. F1 dan B1 memeriksa data dan playback. Jangan tahan pekerjaan lain yang sudah siap.
3. Tugas berikut seperti lirik sinkron membutuhkan posisi playback. Kembangkan pemilihan baris dengan jam simulasi, lalu verifikasi seek, pause, pergantian lagu dan teks tanpa timestamp bersama player aktual. Terjemahan dapat memakai identitas lagu dan pilihan bahasa. Library dapat menghubungkan persistence playlist dan favorit bila termasuk scope.
4. Setelah tiap integrasi, pemilik melaporkan bukti dan gap. Sebelum Gate 3 jalankan pemeriksaan gabungan pada revisi yang sama termasuk lintas fitur. Demo utama menampilkan pemutaran, membuka Makna, berganti lagu sebelum respons pertama tiba dan kembali ke lirik tanpa restart. Tunjukkan mana yang teruji, disimulasikan atau terblokir.

### Cara satu engineer menjalankan penugasan

1. **Ambil konteks yang diperlukan.** Baca tugas, aturan repo dan stack, keputusan gate, potongan kontrak dan AC, implementasi terdekat serta tes yang sudah ada. Periksa revisi kerja, perubahan pengguna dan batas penulisan. Jangan meminta agent menyalin ulang seluruh PRD atau riwayat rapat. Tambah konteks jika ditemukan dependensi nyata.
2. **Periksa kesiapan.** Pisahkan dependensi yang wajib untuk mulai dari yang hanya wajib untuk integrasi. Klarifikasi konflik kontrak atau file sebelum menyunting bagian itu. Langkah teknis kecil cukup dikelola lokal.
3. **Bangun dan uji secara bertahap.** Terapkan adaptive TDD. Backend memeriksa bentuk respons sukses, data kosong dan kegagalan dengan kontrak yang sama seperti Frontend. Frontend melanjutkan komponen yang disetujui, menghubungkan data dan menangani transisi state. Ulangi tes terfokus saat iterasi, bukan seluruh suite berulang kali untuk setiap edit. Jika perubahan menyentuh fondasi bersama, perluas tes sesuai dampak.
4. **Periksa hasil sendiri.** Inspeksi diff termasuk file yang tidak sengaja berubah. Jalankan quality checks relevan dan periksa perilaku nyata jika input tersedia. Laporkan tes yang gagal, tidak berjalan atau diblokir secara terpisah. Kirim pemberitahuan singkat saat dependensi siap agar konsumen bisa langsung bergerak.
5. **Serah terima dan lanjutkan.** Sampaikan ID, revisi atau lokasi diff, hasil dan bukti, kontrak berubah bila ada, blocker serta tindakan berikutnya. Hindari mengirim semua kode dan log. Orchestrator memperbarui status serta melepas atau memindahkan ownership. Pemilik integrasi memastikan bukti gabungan sebelum menutup tugas.

### Kontinuitas konteks sub-agent

**Tidak ada clear atau compact rutin setelah task.** Compact dapat menghilangkan detail, sementara sesi baru membutuhkan pemuatan ulang. Ketersediaan kontrol konteks tergantung environment. Jangan mensyaratkan tool atau ambang persentase tertentu. Rencanakan agar pemulihan tetap mungkin bila sesi terputus tanpa peringatan.

| Kondisi | Tindakan yang diusulkan |
|---|---|
| Pekerjaan berikut memakai modul, kontrak atau investigasi yang sama | Lanjutkan instance yang sama bila tersedia. Contoh FE-2 menyambungkan B2 atau memperbaiki respons usang sesudah tes integrasi |
| Banyak keluaran yang tidak relevan | Mulai dengan membatasi log, mencari bagian yang gagal, dan merujuk file. Simpan bukti lengkap yang diperlukan tanpa menempelkan ulang seluruhnya |
| Konteks padat atau akan pindah sesi | Di batas perilaku yang sudah diuji, perbarui checkpoint. Gunakan pemadatan bila dibutuhkan dan tersedia. Hindari memutus investigasi di tengah tanpa mencatat hipotesis dan bukti |
| Domain berikutnya berbeda jauh atau butuh penilaian independen | Lepas tugas lama dengan checkpoint dan gunakan konteks bersih yang berisi rujukan relevan. Agent reviewer menerima tujuan, perubahan dan bukti, tanpa diarahkan untuk membenarkan penulis |
| Sesudah compact, kehilangan agent atau resume | Cocokkan checkpoint dengan file, diff, kontrak dan tes aktual. Pastikan gate dan pemilik terakhir. Jika berbeda, rekonsiliasi dahulu dan uji ulang bagian yang buktinya usang. Jangan mengulang seluruh fase atau menganggap task selesai dari ringkasan saja |

**Contoh checkpoint pendek di sumber status yang sama.** F2 siap integrasi. SCR-07 sudah memakai adapter dan tes respons terlambat lulus dengan fixture. Store milik FE-1 tetap tidak berubah. Belum ada bukti playback nyata. Langkah berikutnya hubungkan B2 dan ulangi AC-503 setelah F1 tersedia. Dalam pekerjaan nyata tambahkan revisi, lokasi perubahan, perintah dan hasil yang dapat ditemukan kembali. Catat keputusan penting dan hambatan, tanpa transkrip atau data rahasia. Perbarui pada serah terima, blocker, perubahan kontrak dan batas fase.

### Pencegahan bentrok file dan konflik perilaku

- **Satu pemilik tulis aktif per file.** Semua boleh membaca. Orchestrator memeriksa tumpang tindih sebelum delegasi, termasuk source, tes, routes, registry, lockfile, migration, shared types dan output generator. Pertahankan perubahan pengguna. Daftar kepemilikan merupakan aturan koordinasi, bukan penguncian otomatis oleh filesystem.
- Jika FE-2 membutuhkan event dari `player-store.ts` milik FE-1, cek dulu apakah cukup menggunakan `trackId` yang tersedia. Jika kurang, kirim kebutuhan dan contoh perilaku ke FE-1. FE-1 menyunting dan menguji file itu. FE-2 melanjutkan modul Makna dengan adapter uji. Untuk kebutuhan menulis yang benar-benar bergantian, tunggu pemilik pertama menyerahkan perubahan dan melepas file, baca ulang versi terbaru, baru alihkan ownership.
- Bila dua tugas berbagi banyak file, gabungkan atau urutkan bagian yang tumpang tindih. Bila hanya menyentuh titik registrasi, setiap agent membuat modul sendiri dan satu pemilik mendaftarkan semuanya. Koordinasikan migrasi dan pembaruan dependency pada satu pemilik. Gunakan workspace terisolasi seperti Git worktree bila dukungan dan besarnya perubahan sepadan. Isolasi mencegah penimpaan langsung, tetapi konflik saat merge atau perbedaan perilaku tetap harus diuji.
- Jika bentrok sudah terjadi, hentikan penulisan pada area itu, bandingkan perubahan, pertahankan pekerjaan tiap pihak dan pengguna, tunjuk satu penyelesai lalu jalankan pemeriksaan kedua konsumen. Hindari menimpa perubahan dengan versi terakhir. Perubahan kontrak lintas modul memerlukan penyelarasan pemakai oleh Principal dan pembaruan rencana QA jika perilaku berubah.

### Alur Git yang didelegasikan founder — rekomendasi default

1. Ikuti aturan branch, CI, PR dan konvensi repo. Cek branch dasar, perubahan lokal dan acuan hasil Gate 2. Branch topik yang sudah menampung fondasi Phase 2 dapat langsung diteruskan. Jangan mengasumsikan nama branch utama atau membuat ulang fondasi. Bila hasil Gate 2 belum di-commit, worktree dari HEAD tidak menyertakan edit lokal tersebut. Pastikan baseline yang diizinkan benar-benar tersedia sebelum memisah workspace.
2. Untuk perubahan kecil, gunakan satu branch kerja singkat jika alur repo mengizinkan. Untuk pekerjaan besar, satu branch integrasi per inisiatif dan branch pendek per bagian independen hanya bila isolasi sepadan. Jangan membuat branch per fungsi atau branch permanen per role. Dalam satu working tree jangan berganti branch ketika agent lain sedang mengedit. Gunakan satu koordinator Git atau worktree terpisah. Isolasi juga port, data tes dan proses yang dapat saling mengganggu.
3. Jika commit termasuk workflow yang diizinkan, kelompokkan perubahan koheren bersama tes terkait, stage path milik tugas saja dan cek diff staged. Satu integrator menyatukan perubahan secara bertahap sesuai konvensi repo. Periksa konflik semantik, jalankan tes konsumen setelah integrasi dan validasi gabungan akhir. Sertakan revisi aplikasi yang diuji di Gate 3 dan Phase 4.
4. Pertahankan pekerjaan pengguna. Jangan mereset, menimpa riwayat bersama, membersihkan worktree yang masih berisi pekerjaan atau melakukan push, merge ke branch utama, publikasi PR atau deployment di luar otorisasi. Jika Git atau isolasi tidak tersedia, gunakan satu ruang kerja dengan aturan pemilik tulis dan identifikasi snapshot aktual secara jujur.

Rujukan mekanisme Git untuk [topic branches](https://git-scm.com/docs/gitworkflows) dan [worktrees](https://git-scm.com/docs/git-worktree). Pilihan di atas adalah default pod yang dapat menyesuaikan repo.

### Mencegah feedback sebelum review

Principal merangkum standar yang relevan dari aturan repo, praktik resmi stack yang dipakai, konvensi dan tooling. Gunakan konfigurasi lint, formatter, type check, build serta tes untuk aturan mekanis. Tiap agent menerima aturan yang berlaku untuk area kerjanya, tanpa menyalin seluruh dokumentasi. Semua penulis termasuk Principal memeriksa diff sendiri terhadap scope, AC, batas modul, tes, penanganan kegagalan dan regresi sebelum serah terima.

- Backend memeriksa kontrak, validasi input, hak akses, konsistensi data dan transaksi, migration, retry dan error sesuai dampak.
- Frontend memeriksa state, respons usang, lifecycle, loading/empty/error, aksesibilitas, layout dengan data nyata, performa dan pemisahan fixture dari produksi.
- Engineer menulis unit, component, API integration dan contract test sesuai risiko. Kode smoke/regression E2E oleh QA tetap menunggu Phase 4.

### Keputusan — review hemat dan terarah

**Desain.** Frontend membandingkan hasil render dengan preview yang disetujui setelah integrasi. Jika ada risiko visual nyata, misalnya teks panjang, perubahan layout bersama atau animasi player, kumpulkan layar terdampak dalam satu review Design Engineer menjelang Gate 3 setelah data dan state stabil. Jika tidak ada perubahan visual berisiko, cukup bukti Frontend. Hindari memanggil designer per commit. Verifikasi ulang hanya bagian yang belum terbukti selesai.

**Kode.** Founder memilih review independen berbasis risiko. Self-review dan pemeriksaan otomatis untuk setiap tugas. Self-review saja lebih murah tetapi dapat mengulang asumsi yang salah. Review penuh oleh agent lain per task menduplikasi pemeriksaan. Untuk produk kompleks lakukan satu review independen gabungan di Phase 4 atas perubahan BE, FE dan interaksi relevan. Perluas konteks bila menemukan risiko seperti akses data, migrasi, kontrak bersama atau race condition. Penyesuaian copy, spacing atau komponen lokal sederhana yang tidak berisiko cukup dengan self-review dan checks yang sesuai. Jangan membuat reviewer terpisah untuk setiap edit.

**Feedback.** Gabungkan temuan unik per pemilik. Sebut lokasi, kondisi reproduksi, perilaku aktual, hasil yang diharapkan, tingkat dampak dan bukti penutupan. Pisahkan blocker dari saran opsional. Contoh SCR-07 pada layar sempit dengan terjemahan panjang menutupi tombol kembali. FE-2 memperbaiki komponen terkait, mengirim render ukuran yang gagal dan ukuran normal. Jangan sertakan refactor kosmetik yang tidak terkait. Jika perbaikan menyentuh modul bersama, perluas cek ke konsumen terdampak. Jika masih gagal, buka kembali hanya temuan yang belum selesai.

**Bahan Gate 3.** Demo nyata dan status fitur per acceptance criteria, hasil tes engineer dan build, perubahan terhadap arsitektur atau kontrak, fidelity UI jika relevan, daftar mock tersisa, known issues dan risiko. Founder memutuskan apakah hasil siap memasuki verifikasi independen. Gate 3 belum menyatakan produk siap rilis.

Untuk maintenance kecil, gunakan unit kerja terkecil yang menyelesaikan perubahan. Hindari membuat pasangan frontend/backend buatan jika satu sisi tidak terdampak.

<a id="ship"></a>
## 13. Phase 4 — Verification & Ship

**Mandat founder.** Setelah Gate 3 disetujui, jalankan verifikasi independen sesuai risiko yang disepakati. QA mengeksekusi skenario Phase 2, menulis dan menjalankan E2E pada implementasi yang sudah tersedia, memeriksa regresi dan melaporkan defect. Founder memegang keputusan rilis. Persetujuan kualitas saja tidak memicu deployment.

### Keputusan founder — opsi B untuk autonomous fixes

| Pilihan | Batas kewenangan | Konsekuensi |
|---|---|---|
| A. Review setiap perbaikan produk | QA boleh memperbaiki skrip tes sendiri. Perbaikan kode produk atau visual menunggu founder | Kontrol rinci, lebih banyak interupsi |
| **B. Dipilih. Otomatis dalam scope yang disetujui** | Pemilik boleh memulihkan perilaku dan desain yang disetujui. Perubahan requirement, UX yang disepakati atau arsitektur signifikan kembali ke founder | Jaga efisiensi dan kontrol keputusan |
| C. Otonomi teknis lebih luas | Tim boleh mengubah arsitektur dan UX selama requirement tetap | Lebih sedikit interupsi, tetapi hasil dapat menyimpang dari keputusan Gate 2 |

Dalam opsi B, ukur otonomi dari dampak solusi. Bug berat dengan solusi lokal yang jelas dapat langsung diperbaiki dan diuji ulang. Perubahan kecil yang mengubah janji produk tetap perlu persetujuan. Contoh AC-502 mengizinkan lagu terus berjalan tanpa penjelasan. Memperbaiki pemutar yang berhenti memenuhi AC tersebut. Menambahkan generasi AI otomatis ketika makna kosong adalah keputusan produk baru. Saat perlu eskalasi, tahan bagian terdampak dan teruskan verifikasi independen yang masih valid.

### Usulan alur verifikasi yang masih dibahas

1. **Tetapkan kandidat.** Orchestrator mengidentifikasi build, revisi, konfigurasi, platform, scope perubahan, AC, hasil Gate 3 dan skenario yang berlaku. Pakai data uji terkendali. Catat kebutuhan perangkat, service atau akses yang tidak tersedia. Bedakan hasil tes aplikasi dari status penulisan script.
2. **Mulai dua jalur independen.** Reviewer menelusuri diff dan konsumen yang relevan dengan risiko, fokus pada correctness, kontrak, batas akses, konsistensi data, lifecycle dan efek samping. QA meninjau ulang coverage berdasarkan implementasi, memakai kembali tes valid, menambah yang kurang dan memilih locator pada UI aktual. Keduanya memeriksa kandidat yang sama. Reviewer melaporkan temuan tanpa mengubah kode produk diam-diam ketika QA sedang menguji.
3. **Uji jalur kritis dahulu.** Siapkan smoke E2E untuk setiap alur utama dalam scope pada platform target. Lanjutkan feature, negative, recovery, regression, exploratory dan pemeriksaan manual yang relevan. Jika smoke gagal, tahan hanya tes yang bergantung pada jalur rusak. Kasus independen dapat lanjut. Gunakan kembali bukti tes developer bila perilaku dan revisinya sesuai, tanpa menggantikan kewajiban E2E kritis. Jangan membuat sepuluh E2E untuk sepuluh variasi data jika pemeriksaan terfokus memberi bukti lebih baik.
4. **Satukan temuan.** Orchestrator menggabungkan kegagalan dengan penyebab yang sama. Bedakan bug produk, masalah skrip atau fixture, environment tidak tersedia, hasil tidak konsisten, dan requirement ambigu. QA menangani skrip dan fixture. Engineer pemilik menangani produk. Principal membantu bila akar masalah lintas domain. Founder memutuskan perubahan kebutuhan. Jangan mengendurkan assertion agar laporan hijau.
5. **Perbaiki dan verifikasi ulang.** Untuk bug dalam scope, pemilik melakukan perbaikan terarah tanpa gate tambahan. Catat reproduksi, buat regression test yang gagal bila memungkinkan, perbaiki dan jalankan checks. QA mengulang kasus asli dan regresi terdampak pada revisi baru. Reviewer memeriksa delta relevan sesuai risiko. Jalankan kembali smoke kritis pada kandidat akhir. Jika masalah berulang tanpa bukti baru, hentikan percobaan identik dan eskalasikan penyebab atau keputusan yang dibutuhkan.
6. **Kelola perubahan keputusan.** Jika expected behavior perlu berubah, jangan mengubah kriteria sepihak. Kembali ke keputusan terdampak, misalnya scope ke Gate 1, flow, desain atau perubahan arsitektur signifikan ke Gate 2, perubahan besar implementasi ke Gate 3. Pertahankan hasil independen yang masih valid. Perbaikan rutin dalam scope tidak perlu mengulang Gate 3. Kewenangan ini tidak otomatis mengizinkan perubahan pada production.
7. **Sampaikan laporan final.** Cantumkan revisi yang benar-benar diuji, platform dan coverage, hasil pass/fail/blocked/belum dijalankan, temuan terbuka serta tertutup, risiko residual, lokasi bukti, langkah rilis dan pemulihan bila relevan. Gunakan laporan ringkas dengan tautan ke bukti yang sudah ada. Jika ada perubahan, tandai bukti lama yang perlu diperbarui. Hindari klaim semua lulus ketika satu platform hanya tersimulasi.

### Contoh siklus PF-04

Pada kandidat R1, QA menguji pergantian lagu cepat dengan respons A tertunda dan menemukan Makna A di lagu B. Reviewer melihat pengecekan identitas respons hilang saat retry. Jika keduanya berakar sama, buat satu temuan terkait AC-503, sertakan langkah dan bukti. FE-2 memperbaiki jalur retry, menambahkan tes reproduksi dan memeriksa pergantian bahasa. QA mengonfirmasi kasus asli, retry, perpindahan lagu dan smoke pada R2. Catat hasil R2 terpisah dari R1. Jika tes perangkat target terblokir, tandai apa yang masih belum terbukti. Ini simulasi, tidak ada aplikasi yang sudah diuji.

### Usulan Definition of Done dan Final Gate

| Rekomendasi | Kondisi dan tindakan |
|---|---|
| Siap rilis | AC wajib terbukti, build dan checks relevan lulus, smoke kritis lulus pada platform target, review sesuai risiko selesai, tidak ada masalah penghambat, bukti cocok dengan kandidat akhir |
| Perlu keputusan founder | Bukti wajib lengkap, ada risiko nonkritis atau pengecualian opsional yang jelas. Jelaskan dampak, pilihan menunda atau menerima, serta rekomendasi |
| Belum siap | Jalur kritis gagal, temuan berat belum selesai, persyaratan wajib belum terpenuhi, atau bukti kritis terblokir. Nyatakan apa yang perlu diperbaiki atau diverifikasi |

Bedakan prioritas tes P0/P1/P2 dari severity temuan. Blocker menghentikan kelayakan rilis. High berdampak signifikan dan disarankan selesai sebelum rilis. Medium dinilai menurut dampak dan scope. Low merupakan perbaikan kecil. Suggestion tidak otomatis membuat task baru. Jangan menyamarkan tes gagal sebagai risiko opsional.

### Keputusan founder — opsi B, Full Deployment Support

**Konteks founder.** Terbiasa dengan TypeScript, Next.js, NestJS dan Express. Pernah memakai Vercel untuk hosting, Vercel atau Cloudflare untuk frontend dan PostgreSQL di Supabase. Memprioritaskan biaya rendah atau gratis bila cocok. Mulai mencoba VPS dengan bantuan AI. Ingin pod dapat membantu mengambil keputusan operasional meski pengalaman DevOps masih terbatas. Preferensi ini bukan batasan stack bagi semua pengguna skill.

**Keputusan.** Sertakan dedicated DevOps Engineer sejak versi pertama. Opsi A berhenti pada persiapan dan menyerahkan eksekusi ke founder. Opsi B yang dipilih mencakup perencanaan, persiapan, deployment yang diizinkan, verifikasi pascarilis dan serah terima. Opsi C menambah operasi berkelanjutan, pemantauan berkala, pemeliharaan server dan incident response. Opsi C di luar cakupan default. Pilih hasil akhir per proyek sesuai kebutuhan dan kewenangan. Tetap empat fase.

| Tingkat hasil | Tanggung jawab pod | Bukti akhir |
|---|---|---|
| Siap rilis | Siapkan kandidat terverifikasi, konfigurasi contoh tanpa secret, instruksi rilis dan pemulihan. Siapkan paket atau PR bila diminta dan diizinkan | Revisi, hasil QA, sisa risiko dan langkah rilis. Tidak ada klaim sudah live |
| Preview atau staging | Deploy ke lingkungan uji yang diizinkan dengan data terpisah dan batas akses yang jelas | URL atau build uji, revisi, hasil smoke, biaya dan cara menonaktifkan bila relevan |
| Production terverifikasi | Setelah persetujuan eksplisit untuk kandidat dan target, jalankan rollout, verifikasi dan laporkan status | Target, versi yang benar-benar berjalan, hasil cek layanan dan alur kritis, log relevan tanpa secret, tindakan pemulihan bila perlu |

### Pembagian kerja yang didelegasikan kepada pod

**Phase 1 — konteks sebelum memilih provider.** PM mencatat tujuan akhir per komponen, platform, anggaran, preferensi wajib atau fleksibel, domain, wilayah, infrastruktur dan jalur rilis yang sudah ada, kebutuhan ketersediaan, data dan beban. Gali yang belum diketahui saja. Founder boleh menjawab belum tahu. Gunakan bahasa biaya, kemudahan perawatan dan dampak pada pengguna. Jika kelayakan hosting menentukan scope MVP, panggil DevOps untuk konsultasi singkat sebelum Gate 1. Hindari meminta nilai credential saat discovery.

**Phase 2 — keputusan bersama setelah Gate 1.** Aktifkan DevOps bersamaan dengan Principal dan UX bila targetnya online, ada infrastruktur yang perlu diubah atau batas hosting dapat mengubah teknologi. Untuk pekerjaan lokal murni tanpa dampak deploy, tidak perlu spawn. Untuk maintenance, periksa pipeline dan target yang sudah berjalan, fokus pada perubahan saja.

1. Principal memetakan bentuk beban dan kandidat stack berdasarkan requirement. Contohnya web statis atau server-rendered, API, worker berdurasi panjang, koneksi persisten, database, penyimpanan dan versi runtime yang diperlukan. Sampaikan kebutuhan ini begitu cukup jelas, sebelum seluruh arsitektur selesai.
2. Secara paralel DevOps membaca preferensi founder, keterbatasan biaya, target perangkat, konfigurasi repo dan platform yang tersedia. Ia bisa menyaring pilihan awal tanpa nama framework final. Bedakan syarat keras dari preferensi. Jangan mengulang riset provider jika target sudah ditetapkan dan kompatibel.
3. Cocokkan kandidat bersama sebelum scaffold yang sulit diubah. DevOps memverifikasi dukungan versi dan fitur aktual, model proses, durasi eksekusi, kebutuhan jaringan, penyimpanan, koneksi DB, lokasi, cara build, batas kuota, biaya dan cara pemulihan. Principal menguji apakah pilihan tersebut masih memenuhi tujuan aplikasi. Gunakan pembuktian minimal di lingkungan yang diizinkan bila satu ketidakpastian menentukan pilihan. Jangan menghambat UX atau setup independen.
4. Jika hosting wajib, gunakan batasnya sebagai masukan awal Principal. Jika stack existing wajib, DevOps memilih target yang cocok. Jika keduanya fleksibel, bandingkan pasangan yang benar-benar berbeda dan pilih satu rekomendasi. Jika keduanya wajib tetapi bertentangan, jelaskan konflik, opsi dan dampaknya ke founder sebelum mengunci pilihan. Hanya keputusan yang mengubah scope, biaya atau batas founder yang perlu dieskalasikan. Tidak ada rapat rutin antar-agent atau gate baru.
5. Principal menyatukan kesepakatan dalam bagian deployment di `architecture.md`. DevOps memasok target per komponen, batas runtime, pilihan dan alasan, estimasi biaya beserta asumsi, akses yang dibutuhkan, langkah verifikasi dan strategi pulih. Principal memetakan pekerjaan ke checklist yang sama. Approval Gate 2 menyetujui rancangan. Pembelian, publikasi dan perubahan layanan nyata memerlukan kewenangan sesuai target.

**Contoh musik.** Jika penjelasan sudah tersedia di database, API cukup mengambil teks untuk lagu dan bahasa tertentu. Jangan menyediakan worker hanya karena ada fitur Makna. Jika scope yang disetujui kemudian membutuhkan pemrosesan asinkron lama, evaluasi batas platform dan biaya worker terkelola atau VPS. Frontend dan PostgreSQL dapat tetap di lokasi semula. Jangan memindahkan seluruh aplikasi jika hanya satu proses yang tidak cocok.

**Phase 3 — gunakan keputusan untuk build.** DevOps memeriksa pemicu push, merge dan auto-deploy sejak sebelum perubahan pertama yang bisa memublikasikan kode. Orchestrator menjaga branch dan ownership. DevOps mengelola konfigurasi pipeline, packaging, cara start, environment, health check, domain dan TLS bila perlu. Backend menyiapkan perilaku health endpoint dan migration. Frontend menggunakan URL serta konfigurasi publik sesuai target. QA mendapat cara mengakses build uji dan fixture terisolasi. DevOps menguji build dari kondisi bersih dan startup pada runtime target yang tersedia. Preview eksternal hanya jika diizinkan. Catat bagian yang belum bisa diuji. Gunakan mekanisme checkbox segera yang sama dengan engineer lain.

**Phase 4A — sebelum Final Gate.** DevOps memeriksa akses, target, versi build, kapasitas, konfigurasi, migration, recovery dan risiko biaya secara paralel dengan QA serta reviewer. Kaitkan hasil mereka ke kandidat yang sama. Bedakan aplikasi lulus QA dari target deployment siap. Jika akses belum ada, laporkan bagian terblokir beserta langkah konkret yang memerlukan founder. Jangan mengulang verifikasi yang masih berlaku.

**Phase 4B — setelah founder memilih target.** Jika founder berhenti pada siap rilis, serahkan paket dan instruksi. Untuk target yang diizinkan, pakai kandidat yang diuji, lakukan preflight, jalankan urutan migration dan rollout sesuai kompatibilitas, lalu verifikasi versi aktif, konektivitas dan indikator kesehatan. QA menjalankan smoke aman di target dengan data yang diizinkan. DevOps melaporkan tautan atau build, revisi, bukti aktual, keterbatasan, biaya, lokasi log dan cara redeploy atau pulih. Tandai status sehat, dipulihkan, gagal atau belum terverifikasi secara jujur. Tidak ada fase kelima atau komitmen operasi terus-menerus.

**Cakupan awal yang diusulkan.** Managed hosting untuk web/API yang kompatibel dengan runtime platform, serta VPS tunggal dengan Docker Compose untuk layanan yang membutuhkan proses berjalan terus. Database PostgreSQL dapat tetap di Supabase pada kedua jalur. Verifikasi kuota, kelayakan penggunaan, biaya, region, durasi eksekusi, background worker dan koneksi database pada saat proyek berjalan. Docker opsional. Server Node langsung memerlukan runtime pada host. Image berbasis Node membawa runtime dan dependency aplikasi, sedangkan VPS tetap membutuhkan container runtime, konfigurasi jaringan, penyimpanan persisten dan perawatan. Jangan menambah Kubernetes atau pipeline kompleks tanpa kebutuhan.

**Batas rilis.** Sajikan kandidat, environment, potensi biaya, target publik, migrasi, downtime, syarat akses dan langkah pemulihan sebelum keputusan founder. Gunakan secret store dari platform, simpan hanya nama variabel di dokumen. Pastikan cadangan dan jalur pemulihan data bila ada migrasi berisiko. Rollback kode belum tentu mengembalikan skema atau data. Jika smoke produksi gagal, hentikan perluasan rollout, lakukan pemulihan yang disetujui bila aman, cek ulang dan laporkan keadaan aktual. Bedakan rilis pertama yang belum punya versi lama. Jika akses belum tersedia, selesaikan bagian lokal dan laporkan blocker. Untuk mobile, bedakan build, distribusi internal, pengajuan ke store dan ketersediaan publik. Backend mobile bisa dirilis terpisah. Rincian jalur mobile masih terbuka.

Referensi teknis diskusi meliputi [opsi deployment Next.js](https://nextjs.org/docs/app/getting-started/deploying), [Compose pada satu server](https://docs.docker.com/compose/how-tos/production/), [batas Vercel](https://vercel.com/docs/limits), [Cloudflare Workers dan OpenNext](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/) serta [checklist production Supabase](https://supabase.com/docs/guides/deployment/going-into-prod).

<a id="resume"></a>
## 14. Lintas harness, instalasi dan kesinambungan lintas sesi

### Keputusan founder — opsi E, portable core dengan optimasi per harness

Target seluas mungkin untuk harness yang dapat memuat skill. Prioritas utama adalah **Codex, Claude Code, Antigravity dan OpenCode**, termasuk pengalaman memakai OpenCode dengan model atau konfigurasi gratis yang tersedia bagi pengguna. Usahakan instalasi sederhana, idealnya lewat satu perintah seperti `npx skills`. Hindari ketergantungan wajib pada model berbayar atau plugin khusus hanya untuk memuat inti workflow. Kemampuan aktual bergantung pada versi, model, tools dan izin yang tersedia. Jangan menjanjikan dukungan identik atau akses model gratis yang belum diuji.

Alternatif yang dibahas adalah mengunci hanya Codex atau Claude Code, mendukung keduanya, atau membuat satu implementasi generik untuk semua. Opsi E menjaga satu sumber perilaku lintas platform sekaligus memberi ruang mengoptimalkan delegasi, persistensi, kontrol akses, interaksi dan tool invocation pada masing-masing harness.

### Hasil studi dan arah distribusi yang diusulkan

- [Superpowers](https://github.com/obra/superpowers#installation) mendokumentasikan integrasi berbeda per harness. Ambil pelajaran tentang penyesuaian native dan dokumentasi per platform, tanpa menjadikannya dependency.
- [mattpocock/skills](https://github.com/mattpocock/skills#installation-30-second-setup) menawarkan distribusi melalui plugin dan skills CLI. Jelaskan satu jalur utama per harness dan cegah instalasi ganda. Pelajari struktur dan pola penggunaan, tanpa mewajibkan pengguna memasang paket tersebut.
- [Skills CLI](https://github.com/vercel-labs/skills) mencantumkan [target installer](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) `codex`, `claude-code`, `antigravity`, `antigravity-cli` dan `opencode`. Bedakan Antigravity dengan varian CLI saat menguji. Dukungan instalasi tidak membuktikan dukungan sub-agent paralel.
- Usulan satu entry point `skills/startup-pod/SKILL.md` dan seluruh resource runtime di dalam folder skill. Muat role, referensi, template dan panduan harness sesuai kebutuhan. Hindari salinan empat versi aturan bisnis. Integrasi native opsional jika memberi kemampuan yang memang dibutuhkan. Uji resource relatif setelah instalasi di luar repo agar tidak bergantung pada file brainstorming atau path lokal pembuat.
- Target UX sesudah publikasi adalah `npx skills add <owner>/startup-pod --skill startup-pod` dengan pilihan harness interaktif. Uji juga sumber lokal di project sementara sebelum publikasi. Placeholder belum menunjuk rilis. Jangan publikasikan, mendaftar marketplace atau mengubah instalasi pengguna hanya untuk merancang distribusi.
- Uji terpisah untuk instalasi dan penemuan skill, pemuatan resource, delegasi nyata, penghentian gate, pemulihan sesi dan kinerja dengan batas model. Catat versi dan bukti per harness. Tandai belum diuji atau terbatas bila environment tidak tersedia. Sasaran efisiensi tetap berlaku pada model hemat konteks.

### Mencegah penyimpangan saat realisasi

**Alasan founder meminta catatan lengkap.** Pada percobaan sebelumnya, brainstorming sudah sesuai visi, tetapi rencana dan implementasi oleh sesi baru menyimpang. Jaga semua informasi yang mengubah keputusan, preferensi, batas kewenangan, pengecualian, contoh, alasan dan alternatif. Gabungkan pengulangan dan rapikan urutan sesuai fase. Jangan memangkas keputusan demi mengecilkan file. Kehematan konteks dicapai dengan membaca bagian relevan.

**Pisahkan dua kebutuhan.** Checkpoint Phase 3 di atas menjaga kesinambungan pekerjaan pod pada aplikasi. Di sini yang perlu dijaga adalah kesetiaan proses membangun skill startup-pod itu sendiri. Sesudah brainstorming selesai, founder ingin membahas cara mewujudkannya. Belum ada izin untuk mulai membuat skill atau menganggap seluruh usulan sebagai keputusan.

**Usulan alur realisasi hemat.** Founder ingin mengurangi konsumsi kuota, sesi dan prompt tanpa kehilangan keputusan ketika konteks dipadatkan atau berpindah sesi. Usulan awal memisahkan spesifikasi, arsitektur dan plan ke dokumen serta review tersendiri. Rekomendasi terbaru menggabungkannya di satu BUILD.md dengan satu review sebelum implementasi. Lihat [panduan sesi baru](HANDOFF.md). Audit seluruh sumber dengan ID stabil, bedakan keputusan, usulan, contoh dan pertanyaan terbuka. Periksa dua arah dari keputusan ke task, file dan skenario uji. Setelah approval, implementasi dan pengujian dapat dilanjutkan di sesi yang sama. Saat berpindah sesi, cocokkan revisi, keputusan terakhir dan bukti. Evaluasi skill yang dipasang pada proyek bersih dengan prompt tanpa bocoran hasil yang diharapkan. Jangan menganggap tes sintaks atau keberadaan file sebagai bukti perilaku.

Hal berikut bisa dituntaskan saat desain skill. Tentukan sumber status, bukti approval per revisi dan cara resume sebelum agent melanjutkan. Tetapkan respons bila sub-agent tidak tersedia tanpa berpura-pura menjalankan tim paralel. Konfirmasikan default dokumentasi PM adaptif dan readiness review sesuai risiko. Pilih struktur role, references, templates dan helper checklist sesuai kebutuhan. Tentukan skenario uji lintas sesi, termasuk kasus rilis yang belum diizinkan, mekanisme auto-deploy yang sudah aktif serta kegagalan pascarilis. Gunakan hasil uji untuk mengecek kesetiaan implementasi terhadap keputusan founder.

<a id="r2"></a>
## 15. Revisi R2 — hasil uji pertama (30 Desember 2026)

**Asal.** Founder memakai startup-pod di Antigravity untuk aplikasi reservasi barbershop. Fase 2 belum selesai, tetapi sudah ada enam dokumen berukuran 317 KB, tanpa starter, plan atau layar. Bagian ini mengalahkan bagian sebelumnya bila bertentangan.

**Feedback founder.**

1. Jangan hanya satu skill.
2. Wawancara harus interaktif di level harness, satu pertanyaan setiap kali, tiga opsi dengan rekomendasi dan isian bebas. Konfirmasi memakai Ya atau Tidak, dan Tidak bisa disertai alasan.
3. Referensi UI/UX ditampilkan sebagai gambar karya nyata yang bagus di percakapan, seperti contoh Codex. Bukan halaman HTML.
4. Utamakan token dan waktu sesedikit mungkin tanpa menurunkan hasil. Bug kecil jangan terbebani boilerplate.

**Keputusan founder.**

| Hal | Keputusan |
|---|---|
| Jumlah skill | Enam: startup-pod, pod-discover, pod-design, pod-build, pod-ship, pod-fix |
| Persetujuan | Ikuti ukuran kerja. Bug jelas 0, bug ambigu 1, fitur di produk yang ada 2, produk baru 4. Izin rilis selalu terpisah |
| Wawancara | Maksimal 5 pertanyaan, sisanya default yang dikonfirmasi sekali |

**Aturan lama yang berubah.**

| Sebelumnya | Sekarang |
|---|---|
| §1 B2, spesialis terpisah untuk semua pekerjaan | Tetap untuk fitur dan produk. Bug kecil dikerjakan agent utama, dengan pemeriksa independen hanya untuk risiko nyata |
| §2 empat gate berlaku untuk bug kecil | Mengikuti ukuran kerja di atas |
| §3 cek kesiapan paralel oleh Principal, UX dan QA | PM memeriksa sendiri. Satu spesialis dipanggil hanya bila satu risiko menentukan scope |
| §8 riset visual menunggu app-flow | Pencarian referensi mulai setelah G1. Pembuatan layar tetap menunggu alur |
| §10 langkah rinci tiap kasus di fase 2 | Satu baris per kasus. Langkah rinci ditulis sebagai kode tes di fase 4 |
| §13 dokumen hosting tersendiri | Satu bagian di architecture.md |

**Tetap berlaku.** Dua review desain, satu penulis per file, E2E di fase 4, izin rilis terpisah, checklist teknis langsung dicentang, dan satu core lintas harness. Rancangan rinci dan status ada di [PLAN-R2.md](PLAN-R2.md).
