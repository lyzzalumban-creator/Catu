# Fase 2 · putaran 3 · Analitik (arah A)

Arah yang dipilih: **A · Bulan dulu** ([wireframe](wireframe.html)), dengan dua penyesuaian dari jawabanmu:
- Arus kas lebih sering dilihat, jadi grafik arus kas **tetap di atas** (di wireframe A ada di bawah).
- Kategori **terlipat** bawaan.

Data `kantong.v1` dan semua hitungan tidak disentuh. Tanpa build step.

## 1. Angka sebelum → sesudah

"Sebelum" = akhir putaran Transaksi (commit 829733c). Diukur dengan skrip yang sama, data contoh.

| Ukuran | Sebelum | Sesudah | Target Fase 0 |
|---|---|---|---|
| Baris kategori pertama (390) | y=1.176 | **y=665** | ≤y=700 ✓ |
| Baris kategori pertama (320 / 430 / zoom 200%) | y=1.229 / 1.176 / 1.372 | y=723 / 665 / 948 | – |
| Tinggi halaman (390) | 2.539px | **1.239px** | ≤1.800px ✓ |
| Tinggi halaman (320 / zoom 200%) | 2.592 / 3.100px | 1.297 / 1.550px | ≤1.800px ✓ |
| Analitik meluap ke samping di zoom 200% | ya | **tidak** | tidak ✓ |
| Target sentuh <44px di Analitik (320 / 390 / 430 / zoom) | 13 / 13 / 13 / 17 | **0 / 0 / 0 / 5** | 0 |
| Pelanggaran axe (Analitik, 4 ukuran × 2 data) | 0 | 0 | 0 ✓ |
| Teks di bawah 4,5:1 (semua layar) | 0 | **0**, terendah 4,75:1 | 0 ✓ |
| Ketukan tugas (catat kartu / bayar tagihan / cari saldo) | 10 / 4 / 0 | 10 / 4 / 0, semua berhasil | tidak lewat Analitik |

Sisa 5 target kecil di zoom 200% adalah tombol bilah navigasi (33px), sama di semua layar.

Semua 15 layar:

| Ukuran | Sebelum | Sesudah |
|---|---|---|
| Target sentuh <44px (320 / 390 / 430 / zoom) | 333 / 240 / 240 / 377 | 312 / 219 / 219 / 358 |
| Layar meluap ke samping (dari 120 ukuran) | 7 | **5** (Kelola, Gestun, Detail kartu, Catat langkah 1, semua di zoom) |
| Pelanggaran axe | 0 | 0 |
| Galat JS | 0 | 0 |

Perbandingan screenshot (kondisi sama: latar dibekukan, tanggal dikunci) terhadap akhir putaran Transaksi. Persentase piksel yang berubah:

| Layar | 320 | 390 | 430 | zoom 200% |
|---|---:|---:|---:|---:|
| Analitik | 9,1% | 8,2% (tinggi 2.539 → 1.239px) | 11,0% | 8,2% |

Layar lain tidak berubah (0%). Gambar sebelum/sesudah: `sesudah/banding/`.

Rincian: `sesudah/ukur.json`, `sesudah/tugas.json`, `sesudah/KONTRAS.md`, `sesudah/banding/`, `sesudah/layar/analitik-*`.

## 2. Yang berubah

- **Arus kas di atas, lebih pendek**: grafik 230 → 124px. Tombol rentang 44px, di layar sempit tetap satu baris (zoom 200%: 3 kolom). Di zoom 200% legenda disembunyikan; warna Masuk/Keluar tetap terbaca dari angka di atas grafik.
- **Bulan dan jenis satu baris**: ‹ Desember 2026 › dan Keluar | Masuk. Di layar sempit pilihan jenis turun ke baris kedua.
- **Donat kecil (112px) di samping total**: total, jumlah kategori, rata-rata per hari, dan perbandingan dengan periode yang sama bulan lalu. Ketuk potongan donat: angka di samping berganti ke kategori itu, potongan lain meredup.
- **Dihapus**: baris Masuk / Keluar / Rata-rata (Masuk dan Keluar sudah ada di arus kas) dan legenda di bawah donat (daftar kategori sudah jadi legenda).
- **Kategori terlipat**: satu baris berisi nama, persen, nominal, dan batang. Ketuk untuk anggaran dan sub-kategori. Tombol di bagian yang terlipat tidak bisa difokus.
- **Kategori yang dibuka diingat** di perangkat (`penniq.ao`), tidak masuk `kantong.v1` atau cadangan. "Tutup semua" membersihkannya. Pengaturan lama `anCollapsed` di data dibiarkan, tidak dibaca lagi.
- **Target sentuh**: tombol bulan, pilihan jenis, "Buka semua", dan tombol anggaran jadi 44px.
- **Zoom 200%**: baris kategori turun jadi dua baris (nama · persen, lalu nominal), ikon kategori disembunyikan, tidak ada lagi yang meluap.
- **Penghitung pemakaian** (hanya di perangkat): buka kategori.

## 3. Yang belum

- **Dua pengatur waktu**: rentang arus kas (3 Bln) dan bulan (Desember 2026) tidak saling terkait. Belum diberi label tambahan.
- **Layar 320**: layar pertama hampir habis untuk arus kas dan baris bulan.
- **Donat 112px**: potongan tipis; daftar kategori jadi jalan utama untuk memilih.
- **Bilah navigasi di zoom 200%**: tetap 33px, sama seperti layar lain.

## 4. Mengulang

```
NODE_PATH=$(npm root -g) node tests/run.js
NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/kontras.js docs/redesign/fase2/analitik/sesudah
NODE_PATH=$(npm root -g):<axe>/node_modules node docs/redesign/fase0/alat/ukur.js docs/redesign/fase2/analitik/sesudah
NODE_PATH=$(npm root -g) node docs/redesign/fase0/alat/tugas.js docs/redesign/fase2/analitik/sesudah
NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/banding.js docs/redesign/fase2/analitik/sesudah/banding 829733c
node docs/redesign/fase2/alat/banding-ukur.js docs/redesign/fase2/transaksi/sesudah/ukur.json docs/redesign/fase2/analitik/sesudah/ukur.json analitik
```
