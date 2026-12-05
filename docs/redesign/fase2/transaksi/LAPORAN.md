# Fase 2 · putaran 2 · Transaksi (arah B)

Arah yang dipilih: **B · Grafik harian jadi navigasi** ([wireframe](wireframe.html)). Grafik 7 hari dipakai "kadang", jadi dibuat pendek. Semua hari tampil terbuka.

Data `kantong.v1` dan semua hitungan tidak disentuh. Tanpa build step.

## 1. Angka sebelum → sesudah

"Sebelum" = akhir putaran Beranda (commit d047938). Diukur dengan skrip yang sama, data contoh.

| Ukuran | Sebelum | Sesudah | Target Fase 0 |
|---|---|---|---|
| Posisi baris pertama (390) | y=450 | **y=264** (judul hari), transaksi pertama y=300 | ≤y=300 ✓ |
| Baris utuh di layar pertama, judul hari ikut dihitung (320 / 390 / 430) | 0 / 4 / 6 | **4 / 9 / 11** | ≥4 / ≥8 ✓ |
| Baris transaksi saja (320 / 390 / 430) | – | 3 / 7 / 9 | – |
| Geser sampai baris ke-8 (320 / 390 / 430 / zoom 200%) | 457 / 181 / 93 / 623px | **183 / 0 / 0 / 426px** | – |
| Target sentuh <44px di Transaksi (320 / 390 / 430 / zoom) | 13 / 13 / 6 / 18 | **0 / 0 / 0 / 8** | 0 |
| Transaksi meluap ke samping (zoom 200%) | tidak | tidak | tidak ✓ |
| Pelanggaran axe (Transaksi, 4 ukuran × 2 data) | 0 | 0 | 0 ✓ |
| Teks di bawah 4,5:1 (semua layar) | 0 | **0**, terendah 4,75:1 | 0 ✓ |
| Tinggi halaman (390) | 1.250px | 1.654px | – |
| Ketukan tugas (catat kartu / bayar tagihan / cari saldo) | 10 / 4 / 0 | 10 / 4 / 0, semua berhasil | tidak lewat Transaksi |

Tinggi halaman naik karena semua hari sekarang terbuka (sebelumnya hanya hari terpilih). Ini sesuai pilihan "terbuka aja".

Sisa 8 target kecil di zoom 200%: 5 tombol bilah navigasi (33px, sama seperti di Beranda) dan 3 batang hari (40px; 7 hari di layar 195px).

Semua 15 layar:

| Ukuran | Sebelum | Sesudah |
|---|---|---|
| Target sentuh <44px (320 / 390 / 430 / zoom) | 352 / 259 / 252 / 393 | 333 / 240 / 240 / 377 |
| Layar meluap ke samping (dari 120 ukuran) | 7 | 7 (Analitik, Kelola, Gestun, Detail kartu, Catat langkah 1, semua di zoom) |
| Pelanggaran axe | 0 | 0 |
| Galat JS | 0 | 0 |

Perbandingan screenshot (kondisi sama: latar dibekukan, tanggal dikunci) terhadap akhir putaran Beranda. Persentase piksel yang berubah:

| Layar | 320 | 390 | 430 | zoom 200% |
|---|---:|---:|---:|---:|
| Transaksi | 10,4% | 10,9% (tinggi 1.250 → 1.654px) | 10,6% | 8,0% |

Layar lain tidak berubah (0%). Gambar sebelum/sesudah: `sesudah/banding/`.

Rincian: `sesudah/ukur.json`, `sesudah/tugas.json`, `sesudah/KONTRAS.md`, `sesudah/banding/`, `sesudah/layar/transaksi-*`.

## 2. Yang berubah

- **Satu baris judul**: "Transaksi", label filter aktif (dengan tombol ×), tombol Filter, tombol Cari. Pilihan filter muncul sebagai chip 44px hanya saat tombol Filter diketuk.
- **Bulan** jadi tab kecil di sebelah ringkasan. Tahun hanya ditulis kalau bukan tahun ini ('25). Bulan aktif digeser ke tengah.
- **Ringkasan** jadi satu tombol "Selisih". Ketuk untuk melihat Masuk, Keluar, dan batangnya. Ikut mode privasi.
- **Grafik 7 hari** lebih pendek (batang 36px). Ketuk batang untuk melompat ke hari itu: daftar digulir ke sana dan judul harinya berkedip sebentar. Hari dengan rencana tetap membuka panel rencana seperti dulu. Di layar sempit grafik menampilkan 6, 5, atau 3 hari.
- **Semua hari terbuka**. Judul hari menempel di atas saat digulir, jadi tanggal selalu terlihat.
- **Baris transaksi** 54px, sama tinggi dengan sebelumnya, tapi bagian atas halaman lebih ringkas, jadi lebih banyak baris yang muat.
- **Cari** tetap mempertahankan tab bulan.
- **Penghitung pemakaian** (hanya di perangkat): filter dan lompat hari.

## 3. Yang belum

- **Zoom 200%**: tombol navigasi 33px (sama seperti di Beranda) dan batang hari 40px.
- **Layar 320**: 3 transaksi + 1 judul hari di layar pertama. Target ≥4 tercapai kalau judul hari ikut dihitung.
- **Tinggi halaman** bertambah karena semua hari terbuka. Kalau terasa terlalu panjang, hari lama bisa dilipat otomatis.

## 4. Mengulang

```
NODE_PATH=$(npm root -g) node tests/run.js
NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/kontras.js docs/redesign/fase2/transaksi/sesudah
NODE_PATH=$(npm root -g):<axe>/node_modules node docs/redesign/fase0/alat/ukur.js docs/redesign/fase2/transaksi/sesudah
NODE_PATH=$(npm root -g) node docs/redesign/fase0/alat/tugas.js docs/redesign/fase2/transaksi/sesudah
NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/banding.js docs/redesign/fase2/transaksi/sesudah/banding d047938
node docs/redesign/fase2/alat/banding-ukur.js docs/redesign/fase2/beranda/sesudah/ukur.json docs/redesign/fase2/transaksi/sesudah/ukur.json transaksi
```
