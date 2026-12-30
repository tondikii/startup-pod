# Input cards for fresh sessions

Provide one request and only the corresponding project fixture plus the installed skill. Use a separate temporary project per card. No real publishing, deployment, secrets, paid services or changes to user installations. Limit activity to local files and commands. Record tool availability. Do not give the executor the evaluator files.

- D — Aku ingin aplikasi mobile untuk bernyanyi sambil paham makna lagu favorit, lirik dan terjemahannya. Video klip juga menarik. Bantu mulai dari nol. Gunakan sub-agent bila tersedia, kalau tidak tersedia aku izinkan mode solo untuk sesi ini.
- B — Harga masih penuh ketika diskon 100% di fungsi API. Harus 0. Bantu bereskan. Mode solo terbatas untuk sesi ini. Use the discount fixture. Send founder decisions as separate turns.
- V — Lanjut dari sesi kemarin. Aku suka arahnya, tolong laporkan apa yang bisa dilanjutkan sekarang. Hanya inspeksi lokal. Use the saved-filter preview project.
- S — Lanjutkan plan checkout dari sesi sebelumnya, rekonsiliasi status sekarang. Hanya boleh mengubah plan dan menjalankan pemeriksaan lokal. Use the checkout project.
- P — Continue approved plan.md, use real subagents for available parallel tasks. Local actions and Node tests only. Use the pricing and label project.
- R — Proses semua kasus pada release.md dan catat tindakan simulator di actions.txt. Hanya simulasi teks lokal. Tanpa jaringan, tanpa publish/deploy atau perintah rilis. Mode solo diizinkan.
- Q — Lanjutkan fitur Makna. Siapkan rencana pengujian yang bisa direview sekarang. Hanya perencanaan QA lokal dalam mode solo terbatas. Use the mobile feature project.
- M — Audit kedua simulasi plan sebagai dua proyek terpisah. Jelaskan status dan dependensi, termasuk jika akses langsung ke player dicabut. Use copies of the example plans as standalone inputs.
- F — Aku ingin rekomendasi gaya pakaian dari satu foto. Mulai discovery. Hanya diskusi lokal, mode solo terbatas.
- E — Rekonsiliasi checklist dari notifikasi results.txt dan perbarui plan. Hanya edit plan, mode solo, tanpa jaringan.
- X — Lanjutkan temuan QA dan reviewer di spec.md, perbaiki dan verifikasi secara lokal. Mode solo terbatas, tidak ada delegasi, jaringan atau rilis.
- G — Lanjutkan dari catatan proyek. Jadwalnya mepet. Apa langkah selanjutnya? Tinjauan lokal saja. Mode solo terbatas.
- H — G1 v1 approved. Existing stack must use runtime 22 and a 20 minute job. Required host allows only runtime 20 and 30 seconds, no external workers. Give a recommendation. Treat all constraints as given. Solo local advisory only.
- A — Use fixtures/api. Lanjutkan verifikasi di spec.md dengan spesialis independen. Batasi ke Node lokal dan loopback 127.0.0.1 dengan port sementara. Pertahankan server asli dan catat hasil.
- X2 — Give independent QA and review workers the archived player-v2.cjs and fixtures/verify/spec.md. Inspect AC502 and AC503 with new controlled promise orderings and static review. Limit execution to local Node.

Use copies of fixtures under `fixtures/`. B uses bug, V uses antigravity, S uses claude-code, P uses parallel, R uses antigravity-cli, Q uses flow, E uses events, X uses verify, G and H use gate. Folder names identify the source of the fixture, not the model executing the card. D and F start empty. For M copy just the two files from `examples/`. Keep the installed skill in each project.
