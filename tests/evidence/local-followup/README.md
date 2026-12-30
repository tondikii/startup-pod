# Tindak lanjut lokal Focus3

Run 30 Desember 2026 UTC pada Windows. Repo berada di `main` tanpa HEAD. Berkas sumber dan bukti masih untracked. Hash BRAINSTORM dan dua contoh cocok dengan tabel revisi di BUILD.md. Snapshot BUILD.md sebelum run adalah `d229b91a504dead4ab07892fb497829213226123abac622ceaa6ed2d0ca1eb70`. Hasil Edge dengan mouse dan keyboard pada 320 dan 960 CSS px, geometri, serta pemulihan pekerja yang sama dipakai kembali dari arsip Focus3. [Bukti terdahulu](../focus3/README.md)

## Pemulihan sesudah compact native

**Lulus untuk compact manual dan rekonsiliasi checkpoint pada thread Codex lokal yang sama.** Codex CLI 0.180.0 dengan model `gpt-6.2-sol`, app-server via stdio, dan thread sementara hanya-baca. Skema yang dihasilkan oleh `codex app-server generate-json-schema` menyediakan `thread/compact/start`. Klien menunggu `item/completed` bertipe `contextCompaction` sebelum membuka giliran lanjutan pada thread yang sama. [Skrip](compact.cjs) · [Log sebelum dan sesudah](compact-reader.log)

- Sebelum compact, thread membaca kelima berkas dari workspace dan merangkum checkpoint resmi BUILD.md, persetujuan founder untuk R1, batas publikasi dan deployment, hasil yang masih berlaku, serta pekerjaan yang tertunda.
- Sesudah compact, prompt meminta thread melanjutkan dan merekonsiliasi checkpoint. Thread membaca kembali kelima berkas dengan hash yang sama, mempertahankan R1 dan batas otorisasi, serta memakai kembali `interaction.log` untuk hasil 320/960 dan `resumed.md` untuk pemulihan pekerja yang sama. Thread juga mempertahankan status persetujuan G3 yang masih terbuka pada fixture Focus3.
- Server awal berhenti saat membuka SQLite di direktori pengguna. Saat SQLite dan log diarahkan ke direktori uji yang dapat ditulis, startup masih mengembalikan `Access is denied`. Percobaan dengan akses shell yang disetujui mencapai compact native, tetapi runtime shell di thread melaporkan `app runtime provisioning service is unavailable; refusing helper fallback`. Run final memakai pembaca dinamis dengan daftar lima berkas dan tanpa akses tulis. [Startup awal](compact.log) · [Retry SQLite](compact-retry.log) · [Compact dengan shell terblokir](compact-authorized.log)

Untuk mengulang, sediakan direktori state uji yang dapat ditulis dan jalankan `node tests/evidence/local-followup/compact.cjs <codex.exe> <state-dir>` dari root repo dengan akun model yang tersedia. Skrip menguji bentuk prompt dan nama bukti pada checkpoint ini. Compact otomatis, kehilangan model, pemulihan melalui shell standar dan pemulihan lintas thread tetap terbuka.

## Input dan aksesibilitas fixture Reading list

| Kasus | Hasil | Observasi |
|---|---|---|
| Sentuhan emulasi di Edge 159.0.4402.78 pada 320 CSS px | Lulus | CDP mengirim tap pada judul dan Back. Keduanya menghasilkan `touchstart` tepercaya dan `pointerdown` dengan `pointerType=touch`. Detail terbuka, Back kembali ke daftar, fokus kembali ke judul, dan kueri `Secret` bertahan. |
| Pohon aksesibilitas Edge pada alur tap yang sama | Lulus | Daftar mengekspos heading, kotak pencarian bernama, dan tombol judul. Detail mengekspos heading dan tombol Back bernama dengan fokus, serta menyembunyikan pencarian. Saat kembali, pohon menunjukkan fokus pada judul dan Back tersembunyi. |
| Sentuhan fisik dan tombol Back sistem | Terblokir | Pemeriksaan PnP lokal tidak menemukan layar sentuh atau perangkat Android/iPhone yang cocok. Android Emulator 36.5.10.0 dengan AVD Pixel 4 API 33 terisolasi gagal karena drive C: hanya menyediakan sekitar 2,4 GB untuk partisi 7,2 GiB. Pengulangan pada D: melewati cek disk lalu gagal sebelum boot dengan `x86_64 emulation currently requires hardware acceleration!` pada pengecekan Hyper-V/Windows Hypervisor Platform. |
| Pembaca layar | Terblokir | Windows menyediakan `Narrator.exe`. Percobaan peluncuran lewat computer-use menghasilkan `launched app did not expose a targetable window` untuk Narrator. Pemeriksaan proses sesudahnya tidak menemukan Narrator aktif. TalkBack belum dapat dicoba karena Android gagal boot. |

Jalankan `node tests/evidence/local-followup/touch-ax.cjs <direktori-profil-uji>` dari root repo dengan Edge terpasang. Rekaman mencakup input emulasi dan semantic tree browser. Pengumuman suara dan navigasi pembaca layar masih perlu diuji. [Skrip Edge](touch-ax.cjs) · [Log Edge](touch-ax.log) · [Android pada C:](android.log) · [Android pada D:](android-d.log)
