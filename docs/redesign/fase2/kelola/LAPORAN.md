# Fase 2 · putaran 4 · Kelola (arah B)

Arah yang dipilih: **B · Menu** ([wireframe](wireframe.html)). Penyesuaian dari jawabanmu dan dari tinjauan hasil pertama:
- Kartu kredit dan Dompet paling sering dibuka, jadi keduanya di urutan teratas menu.
- Dasbor Dompet, Kategori, dan Kartu dipakai, jadi tetap ada. Ringkasan Berulang dilipat.
- **Kelola dibuka di halaman terakhir** supaya Dompet/Kartu tidak butuh ketukan tambahan.
- **Dasbor kartu dipangkas** jadi total tagihan + simulasi. Batang per kartu dihapus karena daftar di bawahnya sudah memuat angka yang sama.

Data `kantong.v1` dan semua hitungan tidak disentuh. Tanpa build step.

## 1. Angka sebelum → sesudah

"Sebelum" = akhir putaran Analitik (commit 01f0518). Diukur dengan skrip yang sama, data contoh.

Layar Kelola saat pertama dibuka (skrip `ukur.js`; sebelum = tab Dompet, sesudah = menu):

| Ukuran | Sebelum | Sesudah | Target Fase 0 |
|---|---|---|---|
| Baris pertama yang bisa diketuk (390) | y=524 | **y=127** | ≤y=300 ✓ |
| Baris utuh di layar pertama (320 / 390 / 430) | 0 / 3 / 5 | **5 / 6 / 6** (semua daftar) | – |
| Target sentuh <44px (320 / 390 / 430 / zoom) | 8 / 8 / 8 / 12 | **0 / 0 / 0 / 5** | 0 |
| Kelola meluap ke samping di zoom 200% | ya | **tidak** | tidak ✓ |
| Pelanggaran axe (Kelola, 4 ukuran × 2 data) | 0 | 0 | 0 ✓ |
| Teks di bawah 4,5:1 (semua layar) | 0 | **0**, terendah 4,75:1 | 0 ✓ |
| Ketukan tugas (catat kartu / bayar tagihan / cari saldo) | 10 / 4 / 0 | 10 / 4 / 0, semua berhasil | tidak lewat Kelola |

Sisa 5 target kecil di zoom 200% adalah tombol bilah navigasi (33px), sama di semua layar.

Tiap halaman daftar (390, data contoh; skrip tambahan yang membuka tiap daftar):

| Daftar | Baris pertama: sebelum → sesudah | Baris utuh di layar pertama | Target <44px |
|---|---|---|---|
| Kartu & limit | y=800 → **y=482** | 0 → **4** | 3 → 0 |
| Dompet | y=524 → **y=443** | 3 → 4 | 3 → 0 |
| Kategori | y=614 → **y=548** | 2 → 3 | 5 → 0 |
| Berulang | y=831 → **y=210** | 0 → **6** | 2 → 0 |
| Kelompok | y=324 → **y=243** | 5 → 5 | 3 → 0 |
| Peruntukan | y=324 → **y=243** | 4 → 4 | 2 → 0 |
| Kartu, zoom 200% | y=876 → **y=603**, lebar 238 → 195px (tidak meluap) | – | 2 → 0 |
| Dompet, zoom 200% | y=636 → y=601, lebar 240 → 195px (tidak meluap) | – | 2 → 0 |

**Ketukan ke Dompet atau Kartu:** sebelumnya Dompet tampil langsung (0 ketukan) dan Kartu 1 ketukan. Sekarang 1 ketukan dari menu untuk keduanya, atau 0 kalau itu halaman terakhir yang dibuka.

Semua 15 layar:

| Ukuran | Sebelum | Sesudah |
|---|---|---|
| Target sentuh <44px (320 / 390 / 430 / zoom) | 312 / 219 / 219 / 358 | 296 / 203 / 203 / 344 |
| Layar meluap ke samping (dari 120 ukuran) | 5 | **3** (Gestun, Detail kartu, Catat langkah 1, semua di zoom) |
| Pelanggaran axe | 0 | 0 |
| Galat JS | 0 | 0 |

Perbandingan screenshot (kondisi sama: latar dibekukan, tanggal dikunci) terhadap akhir putaran Analitik. Persentase piksel yang berubah:

| Layar | 320 | 390 | 430 | zoom 200% |
|---|---:|---:|---:|---:|
| Kelola | 9,8% | 8,1% (tinggi 1.949 → 844px) | 8,9% | 7,4% |

Layar lain tidak berubah (0%).

Gambar sebelum/sesudah: `sesudah/banding/`.

Rincian: `sesudah/ukur.json`, `sesudah/tugas.json`, `sesudah/KONTRAS.md`, `sesudah/banding/`, `sesudah/layar/kelola-*`. Screenshot tiap halaman daftar: `sesudah/halaman/`.

## 2. Yang berubah

- **Menu 6 daftar**: Kartu & limit, Dompet, Kategori, Berulang, Kelompok, Peruntukan. Tiap baris berisi ringkasan satu baris ("11 keluar · 5 masuk") dan satu angka (tagihan, saldo, pengeluaran bulan ini). Angka ikut mode privasi. Di layar ≤359px angka disembunyikan.
- **Tab chip dihapus.** Tiap daftar punya judul dengan tombol kembali (44px), Urutkan, dan tombol tambah.
- **Kelola ingat halaman terakhir** (`penniq.mg`, hanya di perangkat, tidak masuk `kantong.v1` atau cadangan). Tombol kembali, atau mengetuk Kelola lagi saat sudah di Kelola, membawa ke menu dan menu jadi bawaan berikutnya.
- **Dasbor kartu**: total tagihan + simulasi batas aman. Batang per kartu dihapus; terpakai/limit tetap ada di daftar di bawahnya.
- **Ringkasan Berulang dilipat**: satu baris berisi total per bulan, ketuk "Rincian" untuk membuka.
- **Target sentuh**: "+ Grup limit", pilihan Pengeluaran/Pemasukan di Kategori, dan "Sub-kategori teratas" jadi 44px.
- **Zoom 200%**: baris dasbor, total, judul, dan ringkasan turun baris. Tidak ada lagi yang meluap di halaman Kelola mana pun.
- **Penghitung pemakaian** (hanya di perangkat): buka menu dan buka ringkasan Berulang.

## 3. Yang belum

- **Dompet**: daftar mulai di y=443 karena grafik Pareto di atasnya. Grafik tetap ada karena kamu memakai dasbor Dompet.
- **Kategori**: daftar mulai di y=548 karena dasbor kategori di atasnya.
- **Kelompok** di menu menampilkan total saldo yang sama dengan Dompet.
- **Zoom 200%**: total di dasbor mengecil ke 16px agar muat, dan tombol bilah navigasi tetap 33px.

## 4. Mengulang

```
NODE_PATH=$(npm root -g) node tests/run.js
NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/kontras.js docs/redesign/fase2/kelola/sesudah
NODE_PATH=$(npm root -g):<axe>/node_modules node docs/redesign/fase0/alat/ukur.js docs/redesign/fase2/kelola/sesudah
NODE_PATH=$(npm root -g) node docs/redesign/fase0/alat/tugas.js docs/redesign/fase2/kelola/sesudah
NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/banding.js docs/redesign/fase2/kelola/sesudah/banding 01f0518
node docs/redesign/fase2/alat/banding-ukur.js docs/redesign/fase2/analitik/sesudah/ukur.json docs/redesign/fase2/kelola/sesudah/ukur.json kelola
```
