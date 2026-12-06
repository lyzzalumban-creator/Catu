# Fase 2 · putaran 1 · Beranda (arah B)

Arah yang dipilih: **B · Satu bagian sekaligus** ([wireframe](wireframe.html)). Prioritas: saldo satu dompet, kartu kredit, total kekayaan. Identitas (lime, tema gelap, maskot, tumpukan kartu) tetap.

Data `kantong.v1` dan semua hitungan tidak disentuh. Tanpa build step.

## 1. Angka sebelum → sesudah

"Sebelum" = akhir Fase 1 (commit c73c109). Diukur dengan skrip yang sama, data contoh.

| Ukuran | Sebelum | Sesudah | Target Fase 0 |
|---|---|---|---|
| Geser untuk melihat saldo Bank Digital (390) | 705px | **9px** (baris berakhir 1px di bawah tepi bilah navigasi) | 0px |
| Geser ke saldo Bank Digital (320 / 430 / zoom 200%) | 1.011 / 617 / 1.300px | **376 / 0 / 870px** | 0px |
| Tinggi halaman (390) | 4.208px | **2.127px** | ≤2.600px ✓ |
| Tinggi halaman (320 / zoom 200%) | 4.356 / 4.671px | 2.318 / 3.681px | ≤2.600px (zoom: belum) |
| Beranda meluap ke samping di zoom 200% | ya | **tidak** | tidak ✓ |
| Target sentuh <44px di Beranda (320 / 390 / 430 / zoom) | 12 / 12 / 12 / 14 | **1 / 1 / 1 / 6** | 0 |
| Pelanggaran axe (Beranda, 4 ukuran × 2 data) | 0 | 0 | 0 ✓ |
| Teks di bawah 4,5:1 (semua layar) | 0 dari 1.386 | **0 dari 1.264**, terendah 4,75:1 | 0 ✓ |
| Ketukan tugas (catat kartu / bayar tagihan / cari saldo) | 10 / 4 / 0 | 10 / 4 / 0, semua berhasil | ≤7 / ≤3 / 0 (layar Catat & Bayar menyusul) |

Efek samping di layar lain (karena bilah navigasi dan tombol + ikut diperbaiki):

| Ukuran, semua 15 layar | Sebelum | Sesudah |
|---|---|---|
| Layar meluap ke samping (dari 120 ukuran) | 13 | **7** (Transaksi dan Atur tidak lagi meluap) |
| Target sentuh <44px (320 / 390 / 430 / zoom) | 376 / 283 / 276 / 410 | 352 / 259 / 252 / 393 |
| Pelanggaran axe | 0 | 0 |
| Galat JS | 0 | 0 |

Perbandingan screenshot (kondisi sama: latar dibekukan, tanggal dikunci) terhadap akhir Fase 1. Persentase piksel yang berubah; hanya layar di atas 0,5%:

| Layar | 320 | 390 | 430 | zoom 200% |
|---|---:|---:|---:|---:|
| Beranda | 4,6% | 24,1% (tinggi 4.208 → 2.127px) | 26,0% | 20,1% |
| Transaksi (bilah navigasi + tombol +) | – | 1,7% | 2,1% | 15,8% |
| Analitik / Kelola / Atur (bilah navigasi di zoom) | – | – | Atur 0,5% | 12,6% / 15,0% / 9,6% |
| Cadangan (tombol + tidak lagi di atas sheet) | 0,6% | 1,2% | 2,7% | 0,9% |

Layar lain berubah ≤0,1% (antialias). Gambar sebelum/sesudah: `sesudah/banding/`.

Rincian: `sesudah/ukur.json`, `sesudah/tugas.json`, `sesudah/KONTRAS.md`, `sesudah/banding/`.

## 2. Yang berubah

- **Tab di bawah grafik.** Grafik kekayaan dan tombol aksi tetap di atas. Bagian lain jadi tab Dompet · Kartu · Anggaran · Mutasi; satu yang tampil. Tiap tab punya ringkasan kecil (total saldo, tagihan kartu, % anggaran terpakai, mutasi hari ini) yang ikut mode privasi.
- **Dompet tab pertama.** Urutan bawaan baru: Dompet, Kartu, Anggaran, Mutasi. Susunan lama yang belum pernah diubah ditampilkan dengan urutan baru tanpa menulis ulang data. Urutan yang diatur sendiri tetap dihormati (penanda `penniq.lo`, hanya di perangkat).
- **Tab terakhir diingat** di perangkat (`penniq.bt`), tidak masuk `kantong.v1` atau cadangan.
- **Keyboard dan pembaca layar**: `role=tablist/tab/tabpanel`, panah kiri/kanan, Home, End.
- **Total aset / tagihan** pindah ke ringkasan tab, karena barisnya sama dengan isi tab.
- **Grafik** lebih pendek (96–112px), label sumbu tidak lagi berdesakan, tombol rentang 44px (di layar sempit jadi 4 atau 3 kolom).
- **Tombol aksi** (Transfer, Bayar, Gestun) satu baris, 48px.
- **Tombol +** di layar ≥360px duduk di kanan bilah navigasi, tidak lagi menutupi tombol + di baris dompet. Menu, animasi tetesan, dan posisi pilihan tetap. Tombol navigasi melebar sesuai labelnya (min. 44px), jadi "Transaksi" tidak terpotong. Di bawah 360px tombol + tetap melayang (bilah terlalu sempit). Gambar: `sesudah/fab-390-tutup.jpg`, `sesudah/fab-390-buka.jpg`, `sesudah/goo-2.jpg`.
- **Zoom 200%**: angka kekayaan mengecil di bawah 300px, label navigasi jadi ikon saja (nama tetap dibaca pembaca layar), status sinkron disembunyikan, nama brand dan grup dompet boleh turun baris.

## 3. Yang belum

- **Layar 320**: saldo satu dompet masih perlu geser ±380px. Grafik + aksi + tab memakan layar pertama. Pilihan: lipat grafik di layar pendek, atau biarkan.
- **Zoom 200%**: tombol navigasi 33px (5 tombol di 179px tidak bisa ≥44px tanpa mengurangi tab). Butuh keputusan: bilah bawah bisa digulir, atau menu "Lainnya".
- **Sisa 1 target kecil** di Beranda: tombol "Sesuaikan beranda" 43,x px di beberapa ukuran.
- **Layar lain di zoom 200%** masih meluap: Analitik, Kelola, Catat (langkah 1), Detail kartu, Gestun. Dikerjakan saat layarnya.
- **Ketukan tugas** belum berubah: catat kartu (10) dan bayar tagihan (4) tergantung layar Catat dan Bayar.

## 4. Mengulang

```
NODE_PATH=$(npm root -g) node tests/run.js
NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/kontras.js docs/redesign/fase2/beranda/sesudah
NODE_PATH=$(npm root -g):<axe>/node_modules node docs/redesign/fase0/alat/ukur.js docs/redesign/fase2/beranda/sesudah
NODE_PATH=$(npm root -g) node docs/redesign/fase0/alat/tugas.js docs/redesign/fase2/beranda/sesudah
NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/banding.js docs/redesign/fase2/beranda/sesudah/banding <commit Fase 1>
node docs/redesign/fase2/alat/banding-ukur.js docs/redesign/fase1/sesudah/ukur.json docs/redesign/fase2/beranda/sesudah/ukur.json beranda
```
