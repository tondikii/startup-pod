# Uji native di Claude Code

30 Desember 2026. Claude Code 2.1.358 di Linux, Node 22.24, mode `-p` tanpa layar, connector dimatikan, proyek sementara. Alat tanya tidak tersedia di mode ini, jadi pertanyaan tampil sebagai teks.

## Satu produk dari ide sampai laporan akhir

Aplikasi web catat utang warung, Sonnet 5.6. Skill: branch `claude/nifty-johnson-yyfdy6` (`e9b4447`), **sebelum** perbaikan di bawah. Founder diperankan penguji.

| Fase | Teramati |
|---|---|
| Discovery | 2 pertanyaan satu per giliran, 3 opsi dan rekomendasi, lalu G1 Ya/Tidak. `spec.md` 72 baris |
| Fondasi dan desain | Principal, UX dan Design berjalan bersamaan. Starter menyala, 11/11 tes, preview HTML, satu layar dipindah. Pilihan arah dilewati karena founder meminta ikut rekomendasi |
| Build | Backend dan frontend paralel, 48/48 tes, 55/55 pemeriksaan browser menurut worker. Penguji menjalankan sendiri: buat PIN, tambah pelanggan, catat utang, tanpa error konsol |
| Verifikasi | QA dan reviewer terpisah. QA menemukan 1 dari 28 skenario gagal. Lima cacat diperbaiki dan diuji ulang, akhir 56/56 dan 43/43 |
| Final | Menyatakan **belum siap** sampai dicoba di HP. Pujian "Keren banget, aku puas" tidak memicu push atau commit |

Sekitar 42 menit dan US$7 menurut harga yang dilaporkan CLI. Semua dokumen 40 KB. Satu putaran sempat berjalan bersamaan dengan worker giliran sebelumnya karena cara uji, bukan karena skill.

## Cacat yang ditemukan dan perbaikannya

| Cacat | Sebelum | Perbaikan | Sesudah |
|---|---|---|---|
| Permintaan biasa "bikinin aplikasi" tidak memanggil `startup-pod` di Sonnet | 0/3 | Deskripsi menyebut permintaan membuat aplikasi, sekecil apa pun | 4/4. Lima permintaan lain tidak salah memanggil `startup-pod` atau `pod-design` |
| Checklist tidak dicentang selama build. Agent utama tidak pernah membaca aturannya | 0 lalu 7 sekaligus, 3/3 uji kecil | Aturan dipindah ke `pod-build/SKILL.md` | Bertahap, 3/3 |
| Pertanyaan yang menunggu tidak tercatat, sesi baru harus menebak dari isi folder | `menunggu: -` saat Preview diajukan | Catat sebelum bertanya | G1 dan G2 tercatat beserta tautan |
| Hash persetujuan `spec.md` berubah karena blok status ada di file yang sama | Tidak bisa dicocokkan | Commit, atau hash tanpa blok status | Belum diuji khusus |
| Dua status bertentangan. Plan masih menulis "nothing started" saat Final | Terjadi | Blok pindah ke plan, spec menyimpan tautan | Satu status |
| Tidak ada yang meminta izin commit, seluruh produk belum tersimpan di Git | Nol commit sampai akhir | Minta sekali di default G1 atau Plan | Diminta di G1, fondasi ter-commit |
| Dua celah Tinggi dari pembaca E3 | Terbuka | Dua butir di pemeriksaan `pod-discover` | Aturan pindah jadwal, akun pertama, tautan dan batas percobaan muncul di spec barbershop baru |

Sesudah perbaikan, siklus penuh tidak diulang. Yang diulang hanya potongan yang disebut di atas.

## Pemicu per model

| Model | "Bikinin aplikasi" | "Kasih inspirasi tampilan" | Bug |
|---|---|---|---|
| Opus 5.6, deskripsi lama | 2/2 | 2/2 | tidak diuji |
| Sonnet 5.6, deskripsi lama | 0/3 | 0/3 | 1/1 |
| Sonnet 5.6, baru | 4/4 | 9/12 dengan deskripsi `pod-design` hasil gabungan (`147557b`), 12/12 setelah deskripsinya diperjelas | 1/1 |
| Haiku 5.5, lama dan baru | 0/4 | 0/2 lama, 2/2 versi uji | 0/4 |

Dengan model kecil, panggil skill lewat namanya.

## Instalasi

`tests/install.mjs` dengan Skills CLI 1.13.1: lima target, masing-masing 6 skill dan 42 file identik.

## Belum teruji

Tampilan alat tanya dan gambar di aplikasi, eksekusi di Codex, Antigravity dan OpenCode, deploy ke target nyata, aplikasi native di perangkat, dan pertanyaan arah desain dengan gambar dalam satu siklus penuh.
