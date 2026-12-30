# Song Meaning · Implementation plan

> **Simulasi di tengah Phase 3.** Path, kontrak, perintah, hasil tes dan centang di bawah ini ilustratif. Aplikasi belum dibangun.

**Tujuan** — Pendengar bisa membaca makna dalam bahasa pilihannya tanpa menghentikan musik. Respons lagu lama tidak boleh menggantikan konten lagu aktif.

**Acuan** — [PF-04 dan AC-501–503](../BRAINSTORM.md#musik) · [AF-04 dan SCR-07](../BRAINSTORM.md#ux). Asumsikan UI, player, API client dan data uji tersedia. Stack contoh memakai TypeScript, React Native dan Vitest.

**Kontrak Gate 2** — `GET /tracks/:id/meaning?lang=id` mengembalikan `200 { trackId, language, text }`, `404` bila konten kosong, atau `503` bila layanan terganggu. BE dan FE mulai paralel. Hanya integrasi akhir memerlukan keduanya.

## API makna lagu · BE-2

Edit `api/meaning/route.ts` dan `api/meaning/route.test.ts`. Jalankan `pnpm exec vitest run api/meaning/route.test.ts` dari root.

- [x] **B2.1** Kembalikan makna sesuai ID lagu dan bahasa. Uji dua bahasa untuk lagu yang sama. · Tes lookup lulus
- [x] **B2.2** Bedakan konten kosong dari gangguan layanan. Uji status 404 dan 503 sesuai kontrak. · Tes kontrak lulus

## Tampilan Makna · FE-2

Edit `mobile/meaning/Screen.tsx`, `mobile/meaning/useMeaning.ts` dan `mobile/meaning/meaning.test.tsx`. Baca `activeTrackId` dari player tanpa mengubah store. Jalankan `pnpm exec vitest run mobile/meaning/meaning.test.tsx` dengan respons terkontrol.

- [x] **F2.1** Hubungkan SCR-07 ke API client. Tampilkan loading lalu makna sesuai lagu dan bahasa. · Tes komponen lulus
- [x] **F2.2** Tampilkan status kosong untuk 404 dan tombol coba lagi untuk 503. Uji retry hingga sukses. · Tes pemulihan lulus
- [ ] **F2.3** Abaikan respons usang, termasuk dari retry. Tahan respons A, pindah ke B, tampilkan B, lalu selesaikan A. Pastikan hanya B terlihat. · Sedang dikerjakan, tes reproduksi gagal sesuai dugaan

## Integrasi · FE-2

- [ ] **I2.1** Setelah B2.1–2 dan F2.1–3 lulus, coba SCR-07 dengan API dan player aktual tanpa mock. Buka Makna, ganti lagu saat memuat, kembali ke lirik. Pastikan konten mengikuti lagu aktif dan membuka atau menutup Makna tidak menjeda atau mengulang audio. · Menunggu F2.3
