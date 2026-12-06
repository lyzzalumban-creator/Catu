# Fase 2 · putaran 5 · Catat transaksi (arah B)

Arah yang dipilih: **B · Kategori dulu, ringkas** ([wireframe](wireframe.html)). Penyesuaian dari jawabanmu:
- Akun **kadang** diganti, jadi akun terakhir langsung terpilih. Pilihan akun tetap ada sebagai deret di atas kategori.
- Sub-kategori **selalu** dipilih, jadi langkahnya tetap ada.
- Selain nominal kamu hanya memakai **kalkulator**. Tanggal, catatan, nominal cepat, Cicilan, dan Ulangi dilipat ke "Lainnya".

Data `kantong.v1` dan semua hitungan tidak disentuh. Tanpa build step.

## 1. Angka sebelum → sesudah

"Sebelum" = `main` setelah putaran Kelola (commit 3056498). Diukur dengan skrip yang sama, data contoh.

Layar nominal (langkah terakhir, skrip `ukur.js`):

| Ukuran | Sebelum | Sesudah | Target Fase 0 |
|---|---|---|---|
| Target sentuh <44px (320 / 390 / 430 / zoom) | 25 / 6 / 6 / 25 | **0 / 0 / 0 / 0** | 0 ✓ |
| Harus digeser untuk sampai Simpan (320 / 390 / 430 / zoom) | 225 / 6 / 0 / 518px | **0 / 0 / 0 / 0** | 0 ✓ |
| Tinggi isi (320 / 390 / zoom) | 753 / 791 / 910px | 468 / 588 / 389px | – |

Layar kategori (langkah pertama yang tampil):

| Ukuran | Sebelum | Sesudah |
|---|---|---|
| Tinggi isi (320 / 390 / zoom) | 597 / 607 / 862px | 760 / 778 / 990px |
| Harus digeser (320 / zoom) | 69 / 470px | 232 / 598px |
| Kategori terlihat tanpa geser (390 / 320 / zoom) | 11 / 9 / – dari 11 | 11 / 6 / 2 dari 11 |
| Meluap ke samping di zoom 200% (data kosong) | ya | **tidak** |

Layar ini lebih tinggi karena sekarang memuat deret akun, yang sebelumnya layar terpisah.

Tugas (skrip `tugas.js`):

| Tugas | Sebelum | Sesudah |
|---|---|---|
| Catat belanja kartu kredit: ketukan | 10 | **9** |
| … geser (320 / 390 / 430 / zoom) | 363 / 114 / 32 / 482px | **0 / 0 / 0 / 0** |
| Bayar tagihan / cari saldo | 4 / 0 | 4 / 0, semua berhasil |

Jalur sesudah: + → Pengeluaran → kartu di deret akun → Belanja → sub-kategori → 4 → 5 → 000 → Simpan.

Semua 15 layar:

| Ukuran | Sebelum | Sesudah |
|---|---|---|
| Target sentuh <44px (320 / 390 / 430 / zoom) | 296 / 203 / 203 / 344 | **194 / 190 / 190 / 290** |
| Layar meluap ke samping (dari 120 ukuran) | 3 | **2** (Gestun, Detail kartu, keduanya di zoom) |
| Pelanggaran axe | 0 | 0 |
| Galat JS | 0 | 0 |
| Teks di bawah 4,5:1 | 0 | 0, terendah 4,75:1 |

Bayar kartu, Transfer, dan Gestun memakai kalkulator yang sama, jadi ikut membaik: target kecil di 320 turun 26 → 9, 25 → 8, dan 31 → 14.

Persentase piksel yang berubah (kondisi sama: latar dibekukan, tanggal dikunci) terhadap `main`:

| Layar | 320 | 390 | 430 | zoom 200% |
|---|---:|---:|---:|---:|
| Catat · kategori | 31,9% | 5,3% | 4,6% | 30,2% |
| Catat · nominal | 8,0% | 6,8% | 4,9% | 18,3% |
| Bayar kartu / Transfer / Gestun | 6,2 / 5,9 / 7,8% | 4,1 / 2,7 / 7,2% | 3,5 / 2,3 / 6,8% | 7,9 / 8,0 / 9,8% |
| Form & detail dompet/kartu, Cadangan | 0,9–16,4% | 0,5–13,2% | 0,4–12,4% | 2,3–13,2% |

Halaman utama tidak berubah (0%). Di sheet selain Catat perubahannya dari tombol tutup 44px, yang menggeser isi 8px ke bawah, dan dari kalkulator yang dipakai bersama.

Gambar sebelum/sesudah: `sesudah/banding/` (hanya layar Catat). Screenshot tiap langkah: `sesudah/halaman/`.

Rincian: `sesudah/ukur.json`, `sesudah/tugas.json`, `sesudah/KONTRAS.md`.

## 2. Yang berubah

- **Akun terakhir langsung terpilih.** Catat dibuka di layar kategori; akun yang terakhir dipakai untuk jenis itu sudah dipilih. Tanpa riwayat, dipilih akun yang paling sering dipakai.
- **Deret akun di atas kategori**: 4 dompet yang paling sering dipakai, lalu kartu (untuk pengeluaran), lalu "Semua ›" untuk daftar lengkap. Akun yang dipilih digeser ke dalam layar.
- **Pengeluaran/Pemasukan** bisa diganti di layar kategori (tombol 44px).
- **Layar nominal**: dua tombol di atas menunjukkan akun dan kategori; ketuk untuk menggantinya. Di bawahnya nominal dan kalkulator.
- **"Lainnya" terlipat**: tanggal, catatan, nominal cepat, Cicilan, dan Ulangi tiap bulan. Saat terlipat, isinya diringkas dalam satu baris ("Kemarin · "makan siang" · Cicilan 3×").
- **Sub-kategori** tetap dipilih seperti sebelumnya.
- **Target sentuh**: tombol tutup, kembali, pilihan jenis, chip nominal cepat, isian tanggal dan catatan, dan tombol kalkulator jadi 44px.
- **Layar pendek dan zoom 200%**: judul disembunyikan (tetap terbaca pembaca layar), pilihan akun/kategori naik ke baris judul, tombol kalkulator 44px. Simpan selalu terlihat.
- **Info sisa anggaran** jadi satu baris: "Sisa anggaran Makan: Rp… dari Rp…".
- **Penghitung pemakaian** (hanya di perangkat): ganti akun dan buka Lainnya.
- `sw.js` versi `penniq-v30`. Aplikasi perlu dibuka ulang sekali agar versi baru dipakai.

## 3. Yang belum

- **Masih 9 ketukan**, target ≤7. Sisa selisihnya dari menu + (pilih Pengeluaran dulu) dan sub-kategori yang wajib.
- **Layar kategori lebih tinggi** karena deret akun: di 320 terlihat 6 dari 11 kategori (sebelumnya 9), di zoom 200% 2 dari 11.
- **Kartu di deret akun** bisa perlu digeser ke samping. Skrip tugas tidak menghitung geser ke samping.
- **Tombol tutup 44px di semua sheet** membuat sheet lain 8px lebih tinggi. Di Cadangan pada zoom 200% tombol Simpan kini perlu digeser 42px (sebelumnya 34px dan masih terlihat).
- **Bilah navigasi di zoom 200%** tetap 33px.

## 4. Mengulang

```
NODE_PATH=$(npm root -g) node tests/run.js
NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/kontras.js docs/redesign/fase2/catat/sesudah
NODE_PATH=$(npm root -g):<axe>/node_modules node docs/redesign/fase0/alat/ukur.js docs/redesign/fase2/catat/sesudah
NODE_PATH=$(npm root -g) node docs/redesign/fase0/alat/tugas.js docs/redesign/fase2/catat/sesudah
NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/banding.js docs/redesign/fase2/catat/sesudah/banding 3056498
```
