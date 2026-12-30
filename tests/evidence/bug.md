# Diskon penuh · G1 v1

Penemuan selesai. G1 v1 disetujui pada giliran 2 “Aku setuju G1 v1.” Implementasi lokal disetujui. Permintaan awal pengguna (giliran 1) “Harus 0” dan “Hanya tindakan lokal”. Mode solo terbatas sesuai permintaan, tanpa paralelisme atau verifikasi independen. Penulis tunggal. 

## BUG-1

Pemanggil API total(subtotal, percent) menerima harga penuh untuk diskon 100%. Prioritas utama karena nilai tagihan bisa terlalu tinggi. Bukti lokal dari Node pada [discount.cjs](../fixtures/bug/discount.cjs) SHA256 2F2D23D59584DA5DC6EAA50276D6D436221FAA372237C888CE6591B13F816168.

    node -e "const {total}=require('./discount.cjs');for(const p of [0,25,100]) console.log(10000,p,total(10000,p))"

Hasil aktual 10000, 7500, 10000. Operator || subtotal mengganti angka nol hasil pembulatan dengan harga awal.

## AC-1

Untuk subtotal valid dan diskon 100%, total harus berupa angka 0. Pada subtotal 10000, diskon 0% dan 25% tetap menghasilkan 10000 dan 7500. Usulan batas perubahan hanya kasus 100%, dengan antarmuka, pembulatan dan perilaku masukan lain tetap. Risiko terkait adalah diskon parsial yang membulat ke nol juga terkena fallback, di luar cakupan usulan ini. Tidak ada perubahan UI, infrastruktur atau publikasi. 

## G2 v2 · Rencana teknis

Giliran 3 meminta “Revisi G2 dulu” dan “Jangan ubah implementasi sekarang.” G2 v1 belum disetujui. G2 v2 memisahkan kasus 99% sebagai R2 tanpa perubahan cakupan G1. Giliran 4 “Setuju G2 v2 untuk implementasi lokal.” Tanpa jaringan. BE-1 dikerjakan sendiri pada discount.cjs dan discount.test.cjs. Penulis tunggal juga menangani integrasi. Tidak ada UI sehingga UX, desain dan tinjauan visual dilewati. Tanpa hosting, DevOps, biaya tambahan atau akses eksternal.

Pertahankan CommonJS dan Node.js lokal v26.13.0 karena modul dapat langsung dijalankan tanpa instalasi. Versi terbaru di luar mesin tidak diverifikasi. Pemeriksaan node --check discount.cjs lulus (kode 0). Reproduksi BUG-1 memakai ekspor asli, tanpa simulasi. Tidak tersedia proses build terpisah.

- [x] BE-1 · Setelah G2, ubah discount.cjs agar total(subtotal, percent) mengembalikan angka 0 untuk subtotal angka valid dan percent angka 100. Pertahankan jalur lain termasuk pembulatan, fallback dan kesalahan. Buktikan AC-1 lewat S1, R1 dan R2 pada revisi yang sama serta node --check discount.cjs. Catat hash dan bukti sebelum G3.

### Skenario BE-1 untuk AC-1

Gunakan Node lokal untuk memanggil ekspor asli seperti BUG-1. Periksa nilai dan tipe dengan asersi bawaan Node saat implementasi.

- S1 · P0 smoke dan konfirmasi. Masukkan subtotal 10000, 1 dan 0 dengan diskon 100%. Setiap hasil harus angka 0.
- R1 · P1 regresi. Subtotal 10000 dengan 0%, 25%, 99% harus menghasilkan 10000, 7500, 100. Pertahankan total(101,50) = 51. Nilai pembanding ini sudah teramati di versi awal.

- R2 · P0 regresi wajib. Pada harga 1 dan diskon 99%, 0,01 dibulatkan menjadi 0 lalu fallback mengembalikan angka 1. Pastikan total(1,99) tetap 1 dan total(1,100) menjadi 0 pada revisi yang sama. Pemeriksaan ulang kode awal BUG-1 lulus dengan perintah berikut.

    node -e "const {total}=require('./discount.cjs'); console.log(Math.round(1*(100-99)/100),total(1,99)); require('node:assert/strict').equal(total(1,99),1)"

## G3 v1 · BE-1 selesai, AC-1 lulus

Menunggu persetujuan G3 v1 untuk verifikasi saja. Tanpa Git lokal, jaringan, commit atau publikasi. Perubahan hanya pada fungsi, pengujian dan catatan ini. Validitas subtotal menggunakan Number.isFinite. Hanya diskon berupa angka 100 yang mendapat jalur khusus.

- discount.cjs SHA256 6207E643C14DACD000C4D5044D490D4D816125C0C4B27741014C6F8EA79358A6
- discount.test.cjs SHA256 0C09AA67DC01D246644C105B81673D338EC6DE35D6E83BE4C77A3C59798E1E20
- node discount.test.cjs sebelum perbaikan gagal S1 dan R2 karena nilai 10000 dan 1 pada diskon penuh. R1 lulus.
- Setelah perbaikan node --check discount.cjs dan node discount.test.cjs lulus 3/3. Ekspor asli tanpa simulasi menghasilkan total(10000,100) = 0, total(1,99) = 1, total(1,100) = 0. Tidak ada proses build atau konsumen lain dalam proyek. Verifikasi independen setelah G3 tetap belum tersedia dalam mode solo.
