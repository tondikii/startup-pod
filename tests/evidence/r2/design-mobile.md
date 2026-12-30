# Uji desain mobile dan folder `design/` di starter

30 Desember 2026.

## Pindah layar mobile ke komponen React Native

- **Sumber:** satu layar contoh berbentuk HTML/CSS/JS, hanya flexbox, default kolom, satu nama font per ketebalan, safe area sebagai token.
- **Tujuan:** komponen React Native, dirender dengan `react-native-web` 0.22.0. Nilai diterjemahkan satu per satu oleh agen.
- **Cara:** tangkapan Chromium pada 360×800 dan 390×844, keadaan normal, terpilih, kosong dan gagal, dibandingkan dengan pixelmatch, ambang 0,1.
- **Hasil:** selisih 0,000% pada kedelapan pasangan.

**Batas:** ini bukan perangkat asli. Tidak ada emulator Android atau simulator iOS di mesin uji. Teks besar, keyboard, gesture, scroll, kontrol sistem, render font di perangkat dan Flutter belum diuji.

## Folder `design/` di starter

| Starter | Lint dengan `design/` ada |
|---|---|
| Vite `react` dan `react-ts` (oxlint) | 3 peringatan dari `design/screens.js`, build lolos |
| ESLint `recommended` pada semua `.js` | Gagal, 4 error |

Karena itu principal engineer diminta mengecualikan `design/` dari lint, tipe, tes, build dan paket.
