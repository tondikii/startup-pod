# Makna · Rencana QA v1

Draf lokal untuk ditinjau. [PF04 dan AF04, AC501–503, kontrak](../fixtures/flow/feature.md) berlaku untuk semua kasus. Arah desain masih terbuka. Belum ada hasil uji, layanan nyata, atau bukti independen. Mode solo terbatas tanpa kerja paralel. Otomasi E2E baru boleh dibuat dan dijalankan setelah G3 disetujui.

## Cakupan dan data usulan

PF04 pada setiap platform seluler yang didukung memakai smoke M01–M03. Matriks sementara mencakup Android dan iOS, menunggu konfirmasi target. Prioritas mengatur urutan tes, terpisah dari tingkat keparahan cacat. P0 melindungi alur utama, kontinuitas audio dan identitas lagu. P1 mencakup pemulihan, akses dan regresi. P2 mencakup variasi tambahan.

Siapkan data sintetis terisolasi untuk GET /meaning?trackId&language. A/id berisi text “Pulang ke rumah”, source “Editor A”, theme “Rumah”, emotion “Rindu”. A/en memakai “Returning home”, “Editor A”, “Home”, “Longing”. B/id memakai “Mulai lagi”, “Editor B”, “Awal”, “Harapan”. C/id mengembalikan 404 dan memiliki lirik asli tanpa terjemahan. Sediakan 503, kegagalan koneksi dan respons tertunda yang bisa dilepas berurutan. Simpan acuan video dan terjemahan A dari versi awal.

Awali setiap kasus dengan cache bersih, antrean respons diatur ulang dan lagu aktif diputar pada detik 30 jauh dari akhir. Untuk semua kasus, cocokkan trackId dan language permintaan serta hasil dengan pilihan terkini. Pantau kejadian pemutar, posisi dan suara. Selama navigasi atau pemuatan, audio terus maju tanpa jeda atau mulai ulang. Pindah lagu hanya mengikuti tindakan pengguna. Metode E2E dan integrasi di bawah direncanakan otomatis pada tiap target. Evaluasi manusia melengkapi pemeriksaan perangkat.

| ID | Acuan | Prioritas | Jenis dan suite | Metode | Data dan tindakan | Syarat lulus |
|---|---|---|---|---|---|---|
| M01 | AC501 | P0 | Fungsi · smoke, regresi | E2E | A/id ditunda. Dari pemutar buka Makna SCR07, lepaskan hasil, buka Lirik SCR06 lalu kembali. | Terlihat memuat lalu semua isi cocok dengan acuan A/id. Lirik statis tanpa sinkronisasi. Kembali tidak mengubah lagu. |
| M02 | AC502 | P0 | Kosong · smoke, regresi | E2E | Setelah melihat A, pilih C/id, buka Makna lalu Lirik. | 404 menampilkan keterangan Makna tidak tersedia, tanpa isi A. Lirik asli C dapat dibaca. |
| M03 | AC503 | P0 | Konflik respons · smoke, regresi | E2E | A/id mendapat 503. Coba lagi, tahan hasil A, pilih B, buka Makna B lalu lepaskan A. | Ada aksi coba lagi saat 503. Setelah berpindah hanya B aktif. Isi B tetap tampil dan A tidak mengambil alih audio. |
| M04 | AC501 | P0 | Bahasa · fitur, regresi | E2E | Tahan A/id saat memuat, pilih en. Kirim A/en lalu A/id. | Seluruh teks, tema, emosi serta sumber sesuai A/en. Pilihan en bertahan. |
| M05 | AF04 | P1 | Pemulihan · fitur | E2E | A/id mendapat 503 dua kali lalu sukses. Ketuk coba lagi cepat dan ulangi setelah galat kedua. | Galat sementara berbeda dari kosong. Percobaan berikut tetap tersedia. Hanya satu hasil benar tampil tanpa indikator tertinggal. |
| M06 | AC503 | P1 | Galat terlambat · regresi | Integrasi | Tahan retry A, selesaikan B, lalu lepaskan 404 atau 503 A secara bergantian. | Status kosong atau galat A tidak menimpa B. |
| M07 | AF04 | P1 | Koneksi · eksplorasi | Perangkat | Simulasikan koneksi putus saat memuat A, pulihkan dan ulangi. | Usulan untuk ditinjau — pengguna dapat memulihkan A tanpa status kosong palsu atau pemuatan tanpa akhir. |
| M08 | AF04 | P1 | Siklus aplikasi · regresi | Perangkat | Saat A masih memuat, kembali ke pemutar, pindah ke latar dan buka lagi. Lepaskan respons lalu buka Makna. | Respons tidak membuka layar sendiri. Tampilan sesuai lagu aktif. Kebijakan audio latar sama dengan versi awal. |
| M09 | AC501–502 | P1 | Aksesibilitas · fitur | Manusia | Gunakan pembaca layar dan ukuran teks maksimum untuk kondisi memuat, sukses, kosong dan gagal. | Status terbaca, fokus berurutan dan kontrol bahasa, coba lagi, Lirik serta kembali terjangkau tanpa tumpang tindih. |
| M10 | AC501 | P2 | Variasi teks · eksplorasi | Perangkat | Gunakan teks panjang, aksen, aksara non-Latin dan sumber panjang pada layar sempit. Gulir sampai akhir. | Semua karakter dan sumber terbaca, tata letak stabil dan navigasi tetap terjangkau. |
| M11 | PF04 | P1 | Video dan terjemahan · regresi | E2E | Bandingkan video dan lirik terjemahan A sebelum dan sesudah membuka Makna dengan acuan awal. | Isi dan kontrol video serta perilaku terjemahan tetap sesuai acuan. |
| M12 | AC501 | P1 | Akurasi · fitur | Manusia | Bandingkan isi A dalam kedua bahasa dengan materi acuan yang disetujui editor. | Peninjau mengonfirmasi makna, nuansa emosi dan atribusi benar dalam tiap bahasa. |

## Sebelum G2

Cocokkan navigasi kembali, status saat ganti lagu dan pemulihan tanpa koneksi dengan UX. Konfirmasikan dukungan bahasa, data tidak lengkap, izin dan perilaku batas waktu dengan pemilik kontrak. Pastikan perangkat sasaran, data acuan editorial dan versi pembanding tersedia. Layanan nyata dan kesesuaian desain belum diperiksa. Pada fase verifikasi, simpan revisi, platform, ID kasus, jenis data nyata atau simulasi, hasil dan bukti pemutar untuk setiap pengujian.
