# Uji pindah desain HTML ke framework

30 Desember 2026. Pertanyaannya: apakah desain HTML/CSS/JS bisa dipindah ke starter framework tanpa berubah?

- **Sumber:** layar Schedule, slot 11:00 terpilih, dari `tondikii/startup-skills` commit `f58efb1` (`ui/`, `preview/`).
- **Tujuan:** React + Vite 8.4.6, dengan dan tanpa Tailwind 4.3.5. Markup dikonversi ke JSX secara mekanis, CSS disalin.
- **Cara:** tangkapan satu halaman penuh di Chromium, motion dikurangi, dibandingkan dengan pixelmatch, ambang 0,1.

| Pemasangan CSS | 390 px | 1280 px |
|---|---:|---:|
| Tanpa Tailwind | 0,000% | 0,000% |
| Tailwind, CSS desain di luar layer | 0,000% | 0,000% |
| Tailwind, CSS desain di `@layer components` | 0,000% | 3,326% |

Pada baris terakhir, kelas `container` milik desain ditimpa utility `container` Tailwind. Karena itu ada aturan prefix kelas dan pemasangan di luar layer.

Font desain asal adalah Georgia. Mesin uji tidak memilikinya sehingga tampil dengan font lain. Karena itu font harus dibundel.

**Batas:** satu layar statis, satu browser, satu mesin. Konversi markup dilakukan alat, bukan ditulis agen. Interaksi, penerjemahan ke kelas utility, dan React Native belum diuji.
