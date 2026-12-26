# Folder Aset Render Lokal (`MW Stats Localhost`)

Sesuai kesepakatan desain (`RULE-06` di `PRD.md`), proyek ini **tidak menggunakan file aset ikon atau bendera terpisah**.
Taruh file gambar render unit (`.avif`, `.webp`, `.png`, atau `.jpg`) ke folder kategori masing-masing:

- `public/assets/ships/` — Gambar render kapal (*Ships*)
- `public/assets/modules/` — Dipisah ke subfolder kategori:
  - `missile-battery/`
  - `cannon/`
  - `grenade-launcher/`
  - `torpedo/`
  - `autocannon/`
  - `air-defence/`
  - `locked/<Nama Kapal>/` — Folder khusus senjata *locked* bawaan kapal *(lihat `note.txt` di dalam masing-masing folder kapal untuk daftar item yang perlu dicari)*
- `public/assets/aircraft/` — Dipisah ke subfolder kategori:
  - `helicopter/`
  - `fighter/`
  - `strike-fighter/`
  - `drone/`
  - `bomber/`
- `public/assets/uuvs/` — Gambar render *Unmanned Vessels*

Setelah menambah atau memindahkan gambar, jalankan `npm.cmd run sync:assets` (di Windows) atau `npm run sync:assets` agar path gambar di katalog terhubung otomatis. Jika gambar suatu item belum tersedia, aplikasi tetap tampil rapi menggunakan *placeholder* gelap.
