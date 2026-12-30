# Music Player · Implementation plan

> Simulasi Phase 3. Centang, path, perintah dan bukti hanya contoh. Belum ada aplikasi yang dijalankan.

**Scope** — [PF-01, PF-02 dan PF-04](../BRAINSTORM.md#musik) untuk mobile. Pencarian, lirik dan Makna memakai UI [Gate 2](../BRAINSTORM.md#ux). Terjemahan dan video di luar potongan rencana ini.

**Kontrak** — Starter TypeScript menyediakan API client, audio adapter, jalur langsung untuk membuka A dan B dengan sumber audio uji, serta interface player `{ activeTrackId, positionMs, isPlaying }`. Hanya FE-1 menulis player. FE-2 dan FE-3 memakai state simulasi sampai player siap.

**Eksekusi** — Mulai semua tugas yang inputnya tersedia. Nomor milestone tidak menentukan urutan. Setiap kelompok menjalankan `pnpm exec vitest run <file tes>` dari root untuk tes lokalnya. Centang setiap item segera setelah pemeriksaan terkait lulus. Item integrasi memakai build dan layanan uji aktual tanpa mock.

## M1 · Pendengar bisa menemukan dan memutar lagu

### B1 · Pencarian lagu · BE-1

Ubah `api/tracks/search.ts`. Tes di `api/tracks/search.test.ts`.

- [x] **B1.1** Sajikan `GET /tracks?q=...` berisi ID, judul dan sumber audio. Uji pencarian lagu A serta hasil kosong. · Tes kontrak lulus

### F1 · Player · FE-1

Ubah `mobile/player/store.ts` dan `mobile/search/Results.tsx`. Tes di `mobile/player/store.test.ts`.

- [x] **F1.1** Publikasikan ID, posisi dan status playback. Uji play, pause dan perpindahan dari A ke B. · Tes state lulus
- [ ] **F1.2** Hubungkan hasil pencarian ke player. Pastikan ketukan pada B memutar B dan hasil kosong tidak memulai playback.
- [ ] **I1** Setelah B1.1, F1.1 dan F1.2, cari A lewat API, putar, jeda lalu lanjutkan dari posisi yang sama. · Bukti selesai M1

## M2 · Lirik mengikuti posisi lagu

### B2 · Lirik per lagu · BE-2

Ubah `api/lyrics/route.ts`. Tes di `api/lyrics/route.test.ts`.

- [x] **B2.1** Kembalikan `GET /tracks/:id/lyrics` sebagai baris `{ startMs, text }` terurut. Uji urutan input acak dan lagu tanpa lirik. · Tes kontrak lulus

### F2 · Lirik sinkron · FE-2

Ubah `mobile/lyrics/Lyrics.tsx`. Tes di `mobile/lyrics/Lyrics.test.tsx`.

- [x] **F2.1** Sorot baris terakhir dengan `startMs <= positionMs`. Uji tepat sebelum dan saat batas baris serta seek mundur. · Tes komponen lulus
- [x] **F2.2** Tampilkan status kosong saat berpindah ke lagu tanpa lirik. Pastikan baris lama hilang. · Tes komponen lulus
- [x] **I2** Setelah B2.1, F1.1 dan F2.1–2, buka pemutar langsung pada lagu uji. Verifikasi sinkronisasi saat seek dan pause. · Bukti selesai M2, lulus melalui jalur langsung tanpa pencarian

## M3 · Makna tetap sesuai lagu aktif tanpa mengganggu audio

### B3 · Makna per bahasa · BE-2

Ubah `api/meaning/route.ts`. Tes di `api/meaning/route.test.ts`.

- [x] **B3.1** Layani `GET /tracks/:id/meaning?lang=id`. Uji kecocokan lagu dan bahasa, 404 untuk konten kosong dan 503 untuk gangguan layanan. · Tes kontrak lulus

### F3 · Tampilan Makna · FE-3

Ubah `mobile/meaning/Screen.tsx` dan `mobile/meaning/useMeaning.ts`. Tes di `mobile/meaning/meaning.test.tsx`. Acuan AC-501–503.

- [x] **F3.1** Tampilkan penjelasan, status kosong atau aksi retry sesuai respons. Uji pemulihan 503 ke sukses. · Tes komponen lulus
- [ ] **F3.2** Abaikan respons lama termasuk dari retry. Selesaikan respons B lalu A dan pastikan hanya B terlihat. · Tes reproduksi masih gagal
- [ ] **I3** Setelah B3.1, F1.1 dan F3.1–2, buka Makna di player aktual. Ganti lagu saat memuat, cek penjelasan yang tampil dan pastikan membuka atau menutup Makna tidak mengulang audio. · Bukti selesai M3

## Pemeriksaan gabungan sebelum Gate 3 · FE-1

- [ ] **G3.1** Setelah I1, I2 dan I3, cek perjalanan pencarian → player → lirik → Makna → kembali ke lirik pada build yang sama. Catat revisi dan hasil untuk demo founder. Otomasi E2E independen tetap di Phase 4.
