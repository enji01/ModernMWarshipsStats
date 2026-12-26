# MW Stats Localhost

Website kalkulator *loadout* dan katalog **Modern Warships** yang berjalan 100% secara lokal (`localhost`) di komputermu sendiri — tanpa internet saat dipakai dan tanpa login/akun.

---

## Fitur Utama

- **Katalog Lengkap (Sesuai `mwstats.info`):**
  - `Ships` (257 kapal), `Modules` (6 subkategori: *Missile batteries, Cannons, Grenade launchers, Torpedo launchers, Autocannons, Air defense*), `Aircraft` (5 subkategori: *Helicopter, Fighter, Strike fighter, Drone, Bomber*), dan `Unmanned Vessels`.
  - Urutan rilis, deskripsi resmi tiap unit, serta daftar item publik di `Modules`, `Aircraft`, dan `Unmanned Vessels` sudah disesuaikan dengan `mwstats.info` (item `locked` bawaan kapal tidak mengotori halaman katalog).
- **Pencarian & Filter Lengkap:** Kotak `Cari` global di sidebar, laci `Filter` (*Tier, Rarity, Type, Country*), dan tombol `Load All` untuk memuat seluruh item sekaligus.
- **Tombol Upgrade Dinamis (`UP ON / OFF`):** Hitung dan lihat perubahan stats unit, *Maximum potential DPM*, serta *Burst damage* sebelum & sesudah upgrade secara langsung.
- **Kustomisasi Senjata Kapal:** Ganti senjata pada slot terbuka (`available`) dengan preview gambar `1:1` dan validasi otomatis agar senjata `LOCKED` tidak bisa dipilih atau diubah.
- **Simpan & Kelola Preset:** Simpan racikan kapal lengkap dengan *Nama Preset* dan *Catatan opsional*, lalu buka kembali, edit, atau hapus dari menu sidebar **Preset**.
- **Compare Hingga 3 Unit / Preset:** Bandingkan hingga 3 item sejenis (*Ships/Presets, Modules, Aircraft, Unmanned Vessels*) lengkap di semua aspek statistik, termasuk kotak `+ Tambah Unit` untuk mengisi slot yang masih kosong.

---

## Panduan Step-by-Step: Dari Awal Sampai Website Bisa Dipakai

Ikuti langkah berurutan di bawah ini.

### Langkah 1 — Pastikan Alat Dasar Sudah Terpasang
Kamu hanya perlu 2 program gratis ini di komputermu:
1. **Git** → unduh di [git-scm.com](https://git-scm.com/)
2. **Node.js (versi 22 atau terbaru)** → unduh versi LTS di [nodejs.org](https://nodejs.org/)

Untuk memastikan keduanya sudah siap, buka terminal (**PowerShell** di Windows, atau **Terminal** di Mac/Linux), lalu ketik:

```powershell
git --version
node -v
```
*(Pastikan `node -v` menampilkan `v22.x.x` atau lebih tinggi, misalnya `v22.14.0` / `v24.x` / `v26.x`.)*

---

### Langkah 2 — Download (Clone) Repo Ini ke Komputermu
Pilih folder tempat kamu mau menyimpan proyek (misalnya `Documents`), lalu jalankan:

```powershell
git clone https://github.com/enji01/ModernMWarshipsStats.git
cd ModernMWarshipsStats
```

---

### Langkah 3 — Install Paket yang Dibutuhkan
Di dalam folder proyek (`ModernMWarshipsStats`), jalankan perintah berikut:

**Jika memakai Windows PowerShell:**
```powershell
npm.cmd install
```

**Jika memakai Mac / Linux / Command Prompt:**
```bash
npm install
```
> **Kenapa pakai `npm.cmd` di Windows?** Karena PowerShell Windows sering memblokir `npm.ps1` dengan error *ExecutionPolicy*. Mengetik `npm.cmd` langsung menghindarinya tanpa perlu ubah setting Windows.

Tunggu sampai proses download paket selesai (`node_modules` terbentuk). Kamu cukup melakukan langkah ini sekali saja di awal (atau saat ada library baru ditambahkan).

---

### Langkah 4 — Build & Jalankan Website
Sekarang build aplikasi dan nyalakan server lokalnya:

```powershell
npm.cmd run build ; npm.cmd run start
```
*(Di Mac/Linux/bash: `npm run build && npm run start`)*

> **Catatan Database:** Kamu **tidak perlu** setting database manual. Saat website pertama kali dijalankan, SQLite lokal (`./data/mwstats.db`) otomatis dibuat dan diisi seluruh data unit dari `src/db/seed/catalog.json`.

Setelah muncul tulisan **`Ready`** di terminal:
1. Buka browser (Chrome, Edge, Firefox, dll.).
2. Kunjungi alamat: **`http://localhost:3000`**
3. Website sudah siap kamu pakai 100% offline!

*(Jangan tutup jendela terminal selama website sedang dipakai. Untuk menghentikannya, tekan `Ctrl + C` di terminal.)*

---

### Langkah 5 — Cara Menyalakan Ulang di Hari Berikutnya & Cara Update

- **Menyalakan lagi tanpa ada perubahan kode:**
  Buka terminal di folder proyek, cukup jalankan:
  ```powershell
  npm.cmd run start
  ```
- **Mengambil update terbaru dari GitHub (`git pull`):**
  1. Jika server masih jalan, matikan dulu dengan `Ctrl + C`.
  2. Jika kamu dulu `clone` sebelum nama repo diganti, pastikan URL remote sudah diperbarui sekali saja:
     ```powershell
     git remote set-url origin https://github.com/enji01/ModernMWarshipsStats.git
     ```
  3. Tarik update terbaru lalu build ulang & jalankan:
     ```powershell
     git pull origin main
     npm.cmd run build ; npm.cmd run start
     ```
  4. **Preset aman:** Preset kustomisasi yang sudah kamu simpan di `./data/mwstats.db` **tidak akan terhapus** saat kamu update atau restart server.

---

## Panduan Cara Memakai Website

1. **Menjelajah Katalog & Memfilter Unit:**
   - Gunakan menu sidebar di kiri: **Ships**, **Modules** *(klik panah atau subkategori)*, **Aircraft**, **Unmanned Vessels**, dan **Preset**.
   - Pakai kotak **Cari** di kiri atas untuk mencari kapal/senjata/pesawat apa pun.
   - Klik **Filter** di pojok kanan atas daftar untuk menyaring berdasarkan *Tier*, *Rarity*, *Type*, atau *Country*.
   - Klik **Load All** di bagian bawah untuk langsung menampilkan seluruh daftar unit.

2. **Membaca Statistik & Tombol `UP ON / OFF`:**
   - Buka halaman detail unit mana saja (klik kartu unit atau tombol **View**).
   - Aktifkan atau matikan switch **`UP ON / OFF`** di bagian *Statistics* untuk langsung melihat perbandingan *Maximum potential DPM*, *Burst damage*, dan statistik dasar sebelum vs sesudah upgrade penuh.

3. **Mengkustomisasi Persenjataan Kapal & Menyimpan Preset:**
   - Buka halaman kapal di **Ships**, lalu klik tombol **Kustomisasi** (di sebelah kiri tombol `Compare`).
   - Slot bertanda **LOCKED** tidak bisa diubah (persenjataan tetap bawaan kapal).
   - Slot terbuka bisa diganti dengan mengklik **Ganti Senjata** lalu memilih modul/pesawat/UUV yang sesuai *(hanya senjata unlocked yang tampil di pilihan)*.
   - Kamu bisa menyalakan **`Filter sesuai Tier kapal`** atau switch **`UP ON / OFF`** pada *Preview Damage Kalkulasi*.
   - Klik **Selesai** untuk melihat halaman statistik racikan barumu, lalu klik **Simpan Kustomisasi** untuk menyimpannya (isi *Nama Preset* + *Catatan* opsional).
   - Buka menu sidebar **Preset** kapan saja untuk melihat, mengedit (**Edit Kustomisasi**), atau menghapus (**Hapus Kustomisasi**) racikanmu.

4. **Membandingkan Hingga 3 Unit / Preset (`Compare`):**
   - Klik tombol **Compare** pada kartu katalog, halaman kapal, atau halaman Preset untuk memasukkannya ke *Compare Tray* di bagian bawah layar (maksimal 3 unit sejenis).
   - Klik **Bandingkan Sekarang** di tray untuk membuka halaman `/compare` 3 kolom yang menampilkan perbandingan lengkap seluruh statistik unit.
   - Jika baru memilih 1 atau 2 unit, klik kotak **`+ Tambah Unit`** di kolom kosong untuk langsung menambahkan pembanding dari modal.

---

## Menambahkan Gambar Aset Baru (Untuk Pengelola Katalog)

Struktur folder aset berada di `public/assets/`:
- `public/assets/ships/`
- `public/assets/modules/<kategori>/` (`missile-battery`, `cannon`, `grenade-launcher`, `torpedo`, `autocannon`, `air-defence`)
- `public/assets/modules/locked/<Nama Kapal>/` *(berisi `note.txt` daftar senjata locked yang masih belum punya gambar di kapal tersebut)*
- `public/assets/aircraft/<kategori>/` (`helicopter`, `fighter`, `strike-fighter`, `drone`, `bomber`)
- `public/assets/uuvs/`

Setelah menaruh file gambar (`.avif`, `.webp`, `.png`, `.jpg`) ke folder yang sesuai:
```powershell
npm.cmd run sync:assets
npm.cmd run build ; npm.cmd run start
```

---

## Skrip Tambahan (Pengembang)

```powershell
npm.cmd run typecheck   # Cek tipe TypeScript (tsc --noEmit)
npm.cmd run lint        # Cek aturan ESLint
npm.cmd run test        # Jalankan unit test Vitest
npm.cmd run build       # Build produksi Next.js
```
