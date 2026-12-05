# Fase 0.3 — Ukuran semua halaman dan sheet

Sumber: `docs/redesign/fase0/sebelum/ukur.json`. Tanggal dikunci 5 Des 2026. Ukuran: 320×568, 390×844, 430×932, dan zoom 200% (195×422 CSS px pada layar 390 @2x). Galat JS selama 120 pengukuran: **0**.

## Halaman (data contoh)

Baris = baris daftar yang bisa diketuk (transaksi, dompet, kategori, pengaturan). "Terlihat" = utuh di antara header dan bilah bawah tanpa geser. "Baris ke-8" = jarak geser sampai baris ke-8 utuh terlihat.

| Halaman | Ukuran | Area isi | Tinggi halaman | Geser total | Baris terlihat / total | y baris pertama | Geser ke baris ke-8 | Target <44px | Luap horizontal |
|---|---|---|---|---|---|---|---|---|---|
| Beranda | 320 | 410 | 4347 | 3779 | 0 / 37 | 1207 | 1295 | 31 / 84 | tidak |
| Beranda | 390 | 686 | 4220 | 3376 | 0 / 37 | 1209 | 977 | 31 / 84 | tidak |
| Beranda | 430 | 774 | 4220 | 3288 | 0 / 37 | 1209 | 889 | 31 / 84 | tidak |
| Beranda | 390-zoom200 | 255 | 4641 | 4219 | 0 / 37 | 1275 | 1611 | 33 / 84 | **ya** |
| Transaksi | 320 | 410 | 1229 | 661 | 0 / 24 | 443 | 424 | 17 / 58 | tidak |
| Transaksi | 390 | 686 | 1229 | 385 | 5 / 24 | 443 | 148 | 17 / 58 | tidak |
| Transaksi | 430 | 774 | 1229 | 297 | 6 / 24 | 443 | 60 | 10 / 58 | tidak |
| Transaksi | 390-zoom200 | 255 | 1284 | 862 | 0 / 24 | 480 | 607 | 22 / 58 | **ya** |
| Analitik | 320 | 410 | 2531 | 1963 | 0 / 10 | 1210 | 1596 | 22 / 32 | tidak |
| Analitik | 390 | 686 | 2496 | 1652 | 0 / 10 | 1175 | 1285 | 22 / 32 | tidak |
| Analitik | 430 | 774 | 2496 | 1564 | 0 / 10 | 1175 | 1197 | 22 / 32 | tidak |
| Analitik | 390-zoom200 | 255 | 3063 | 2641 | 0 / 10 | 1375 | 2191 | 22 / 32 | **ya** |
| Kelola | 320 | 410 | 2125 | 1557 | 0 / 16 | 560 | 667 | 10 / 31 | tidak |
| Kelola | 390 | 686 | 1902 | 1058 | 4 / 16 | 505 | 302 | 10 / 31 | tidak |
| Kelola | 430 | 774 | 1834 | 902 | 5 / 16 | 505 | 197 | 10 / 31 | tidak |
| Kelola | 390-zoom200 | 255 | 3197 | 2775 | 0 / 16 | 642 | 1231 | 14 / 31 | **ya** |
| Atur | 320 | 410 | 881 | 313 | 4 / 7 | 122 | – | 2 / 14 | tidak |
| Atur | 390 | 686 | 848 | 4 | 7 / 7 | 122 | – | 2 / 14 | tidak |
| Atur | 430 | 774 | 932 | 0 | 7 / 7 | 122 | – | 2 / 14 | tidak |
| Atur | 390-zoom200 | 255 | 1233 | 811 | 1 / 7 | 132 | – | 7 / 14 | **ya** |

## Sheet (data contoh)

"Tombol simpan terlihat" = tombol simpan/bayar utuh terlihat saat sheet baru dibuka, tanpa geser. Detail dompet/kartu tidak punya tombol simpan.

| Sheet | Ukuran | Tinggi panel terlihat | Tinggi isi | Perlu geser | Tombol simpan terlihat | Geser ke tombol simpan | Target <44px | Luap horizontal |
|---|---|---|---|---|---|---|---|---|
| Catat (langkah 1) | 320 | 528 | 602 | 74 | – | – | 2 / 13 | tidak |
| Catat (langkah 1) | 390 | 602 | 602 | 0 | – | – | 2 / 13 | tidak |
| Catat (langkah 1) | 430 | 602 | 602 | 0 | – | – | 2 / 13 | tidak |
| Catat (langkah 1) | 390-zoom200 | 392 | 618 | 226 | – | – | 2 / 13 | **ya** |
| Catat (langkah akhir) | 320 | 528 | 734 | 206 | ya | 0 | 27 / 30 | tidak |
| Catat (langkah akhir) | 390 | 770 | 770 | 0 | ya | 0 | 11 / 30 | tidak |
| Catat (langkah akhir) | 430 | 770 | 770 | 0 | ya | 0 | 11 / 30 | tidak |
| Catat (langkah akhir) | 390-zoom200 | 392 | 883 | 491 | ya | 0 | 27 / 30 | tidak |
| Bayar kartu | 320 | 528 | 683 | 155 | ya | 0 | 27 / 28 | tidak |
| Bayar kartu | 390 | 735 | 735 | 0 | ya | 0 | 11 / 28 | tidak |
| Bayar kartu | 430 | 735 | 735 | 0 | ya | 0 | 11 / 28 | tidak |
| Bayar kartu | 390-zoom200 | 392 | 702 | 310 | ya | 0 | 27 / 28 | tidak |
| Transfer | 320 | 528 | 653 | 125 | ya | 0 | 28 / 29 | tidak |
| Transfer | 390 | 705 | 705 | 0 | ya | 0 | 12 / 29 | tidak |
| Transfer | 430 | 705 | 705 | 0 | ya | 0 | 12 / 29 | tidak |
| Transfer | 390-zoom200 | 392 | 653 | 261 | ya | 0 | 28 / 29 | tidak |
| Gestun | 320 | 528 | 1131 | 603 | ya | 0 | 32 / 35 | tidak |
| Gestun | 390 | 785 | 1164 | 379 | ya | 0 | 16 / 35 | tidak |
| Gestun | 430 | 867 | 1164 | 297 | ya | 0 | 16 / 35 | tidak |
| Gestun | 390-zoom200 | 392 | 1262 | 870 | ya | 0 | 32 / 35 | **ya** |
| Detail dompet | 320 | 528 | 3896 | 3368 | – | – | 4 / 44 | tidak |
| Detail dompet | 390 | 785 | 3902 | 3117 | – | – | 4 / 44 | tidak |
| Detail dompet | 430 | 867 | 3903 | 3036 | – | – | 4 / 44 | tidak |
| Detail dompet | 390-zoom200 | 392 | 3945 | 3553 | – | – | 1 / 44 | tidak |
| Detail kartu | 320 | 528 | 3871 | 3343 | – | – | 5 / 41 | tidak |
| Detail kartu | 390 | 785 | 3893 | 3108 | – | – | 5 / 41 | tidak |
| Detail kartu | 430 | 867 | 3880 | 3013 | – | – | 5 / 41 | tidak |
| Detail kartu | 390-zoom200 | 392 | 3825 | 3433 | – | – | 1 / 41 | **ya** |
| Form kelola (dompet) | 320 | 528 | 1145 | 617 | **tidak** | 597 | 59 / 62 | tidak |
| Form kelola (dompet) | 390 | 785 | 1163 | 378 | **tidak** | 358 | 59 / 62 | tidak |
| Form kelola (dompet) | 430 | 867 | 1165 | 298 | **tidak** | 279 | 59 / 62 | tidak |
| Form kelola (dompet) | 390-zoom200 | 392 | 1220 | 828 | **tidak** | 807 | 60 / 62 | tidak |
| Form kelola (kartu) | 320 | 528 | 1296 | 768 | **tidak** | 748 | 21 / 22 | tidak |
| Form kelola (kartu) | 390 | 785 | 1271 | 486 | **tidak** | 466 | 21 / 22 | tidak |
| Form kelola (kartu) | 430 | 867 | 1254 | 387 | **tidak** | 367 | 21 / 22 | tidak |
| Form kelola (kartu) | 390-zoom200 | 392 | 1393 | 1001 | **tidak** | 980 | 21 / 22 | tidak |
| Cadangan (ekspor) | 320 | 394 | 394 | 0 | ya | 0 | 1 / 3 | tidak |
| Cadangan (ekspor) | 390 | 394 | 394 | 0 | ya | 0 | 1 / 3 | tidak |
| Cadangan (ekspor) | 430 | 394 | 394 | 0 | ya | 0 | 1 / 3 | tidak |
| Cadangan (ekspor) | 390-zoom200 | 392 | 426 | 34 | **tidak** | 14 | 1 / 3 | tidak |

## Data kosong (pengguna baru, 390px)

| Layar | Hasil |
|---|---|
| Beranda | tinggi 1687, baris 1, target <44px 17/28 |
| Transaksi | tinggi 844, baris 0, target <44px 10/23 |
| Analitik | tinggi 1324, baris 0, target <44px 12/17 |
| Kelola | tinggi 844, baris 0, target <44px 10/15 |
| Atur | tinggi 848, baris 7, target <44px 2/14 |
| Catat (langkah 1) | isi 178, perlu geser 0 |
| Catat (langkah akhir) | isi 653, perlu geser 0 |
| bayar-kartu | tidak tersedia tanpa kartu |
| transfer | tidak tersedia tanpa 2 dompet |
| gestun | tidak tersedia tanpa kartu |
| detail-dompet | tidak tersedia tanpa dompet |
| detail-kartu | tidak tersedia tanpa kartu |
| Form kelola (dompet) | isi 1163, perlu geser 378 |
| Form kelola (kartu) | isi 1271, perlu geser 486 |
| Cadangan (ekspor) | isi 394, perlu geser 0 |

## axe-core (WCAG 2.0/2.1/2.2 A + AA)

Total node melanggar di semua ukuran dan data: **141**.

| Layar | Aturan | Dampak | Node | Ukuran | Contoh |
|---|---|---|---|---|---|
| Beranda | color-contrast | serious | 6 | 320, 390, 430, 390-zoom200 | `button[data-arg="7"]` |
| Transaksi | color-contrast | serious | 2 | 320, 390, 430, 390-zoom200 | `button[data-arg="2027-01"] > small` |
| Catat (langkah akhir) | target-size | serious | 8 | 320 | `button[aria-label="1"]` |
| Bayar kartu | target-size | serious | 4 | 320 | `button[data-arg="4"]` |
| Transfer | target-size | serious | 8 | 320, 390-zoom200 | `button[data-arg="4"]` |
| Form kelola (dompet) | color-contrast | serious | 1 | 320, 390, 430 | `.hp-cp` |
| Cadangan (ekspor) | label | critical | 1 | 320, 390, 430, 390-zoom200 | `#bk_text` |
| Gestun | target-size | serious | 1 | 430 | `#g_date` |
| Form kelola (dompet) | target-size | serious | 20 | 390-zoom200 | `button[data-arg="#F4B1AF"]` |

Kontras terendah di antara node yang **lolos**: 3.54:1.

## Target ketuk <44px yang paling sering (390px, data contoh)

| Elemen | Jumlah | Sisi terpendek | Di layar |
|---|---|---|---|
| `hp-s[pcol]` | 50 | 31px | Form kelola (dompet) |
| `input` | 20 | 30px | Catat (langkah akhir), Bayar kartu, Transfer, Gestun, Form kelola (dompet), Form kelola (kartu) |
| `wg-add[open-acc]` | 16 | 38px | Beranda |
| `chip[q-amt]` | 12 | 31px | Catat (langkah akhir), Transfer, Gestun |
| `ibtn[sheet-close]` | 10 | 36px | Catat (langkah 1), Catat (langkah akhir), Bayar kartu, Transfer, Gestun, Detail dompet, Detail kartu, Form kelola (dompet), Form kelola (kartu), Cadangan (ekspor) |
| `cd[mutcal]` | 7 | 43px | Transaksi |
| `sw[ctheme]` | 7 | 38px | Form kelola (kartu) |
| `button[range]` | 6 | 25px | Beranda |
| `chip[mutf]` | 6 | 31px | Transaksi |
| `chip[mgtab]` | 6 | 35px | Kelola |
| `chip[p-card]` | 6 | 31px | Bayar kartu |
| `chip[g-card]` | 6 | 31px | Gestun |
| `ps-b[psopen]` | 6 | 43px | Form kelola (dompet), Form kelola (kartu) |
| `sync[sync-tap]` | 5 | 30px | Beranda, Transaksi, Analitik, Kelola, Atur |
| `ibtn[privacy]` | 5 | 40px | Beranda, Transaksi, Analitik, Kelola, Atur |
| `lg2[ansel]` | 5 | 33px | Analitik |
| `tbtn[fedit]` | 5 | 32px | Analitik |
| `button[arange]` | 4 | 44px | Analitik |
| `k[key]` | 4 | 42px | Catat (langkah akhir), Bayar kartu, Transfer, Gestun |
| `tbtn[fnew]` | 3 | 34px | Beranda, Kelola |
| `ibtn[fback]` | 2 | 36px | Catat (langkah 1), Catat (langkah akhir) |
| `xs-coin[x-open]` | 2 | 34px | Transfer |
| `tonal[fedit]` | 2 | 40px | Detail dompet, Detail kartu |
| `eye-s[privacy]` | 1 | 30px | Beranda |
| `on[range]` | 1 | 27px | Beranda |

## Tugas (klik sungguhan dari Beranda)

| Tugas | Ukuran | Ketukan | Geser | Target <44px diketuk | Berhasil |
|---|---|---|---|---|---|
| Catat belanja pakai kartu kredit Rp45.000 | 320 | 10 | 332px | 3 | ya |
| Cari saldo Bank Digital dari Beranda | 320 | 0 | 1021px | 0 | ya |
| Cari saldo BCA dari Beranda | 320 | 0 | 991px | 0 | ya |
| Bayar tagihan kartu yang jatuh tempo | 320 | 4 | 158px | 2 | ya |
| Catat belanja pakai kartu kredit Rp45.000 | 390 | 10 | 75px | 0 | ya |
| Cari saldo Bank Digital dari Beranda | 390 | 0 | 716px | 0 | ya |
| Cari saldo BCA dari Beranda | 390 | 0 | 658px | 0 | ya |
| Bayar tagihan kartu yang jatuh tempo | 390 | 4 | 0px | 2 | ya |
| Catat belanja pakai kartu kredit Rp45.000 | 430 | 10 | 0px | 0 | ya |
| Cari saldo Bank Digital dari Beranda | 430 | 0 | 628px | 0 | ya |
| Cari saldo BCA dari Beranda | 430 | 0 | 570px | 0 | ya |
| Bayar tagihan kartu yang jatuh tempo | 430 | 4 | 0px | 2 | ya |
| Catat belanja pakai kartu kredit Rp45.000 | 390-zoom200 | 10 | 484px | 3 | ya |
| Cari saldo Bank Digital dari Beranda | 390-zoom200 | 0 | 1286px | 0 | ya |
| Cari saldo BCA dari Beranda | 390-zoom200 | 0 | 1254px | 0 | ya |
| Bayar tagihan kartu yang jatuh tempo | 390-zoom200 | 4 | 337px | 2 | ya |

Langkah di 390px:

- **Catat belanja pakai kartu kredit Rp45.000**: tombol + → Pengeluaran → kategori Belanja → sub-kategori (pertama) → ganti akun (akun terakhir terpilih otomatis) → pilih kartu (geser 75px) → angka 4 → angka 5 → angka 000 → Simpan
- **Cari saldo Bank Digital dari Beranda**: baca baris "Bank DigitalCashback & freelanceRp 749.500" di y=1406 (geser 716px)
- **Cari saldo BCA dari Beranda**: baca baris "BCAutamaRp 120.000" di y=1348 (geser 658px)
- **Bayar tagihan kartu yang jatuh tempo**: tombol Bayar di Beranda → pilih kartu Travel Miles [142×31] → chip Tagihan (nominal kosong setelah ganti kartu) [70×31] → Bayar

## Performa

Lighthouse 12, seluler bawaan (CPU 4× lebih lambat, 4G lambat), median 3 kali.

| Skenario | Performa | Aksesibilitas | Praktik terbaik | FCP | LCP | TBT | CLS | Speed Index | Unduhan |
|---|---|---|---|---|---|---|---|---|---|
| Kunjungan pertama | 71 | 96 | 100 | 3453 ms | 6153 ms | 0 ms | 0 | 3453 ms | 906 KB |
| Kunjungan ulang (data contoh, service worker) | 100 | 96 | 100 | 433 ms | 1072 ms | 0 ms | 0 | 1099 ms | 1 KB |

CPU saat diam 10 detik di Beranda (390px). WebGL di sini jalan di CPU, jadi angka latar lebih berat dari HP yang punya GPU; pakai untuk membandingkan.

| Mode | CPU ms per detik | Skrip | Layout | Gaya |
|---|---|---|---|---|
| Normal | 325 | 9 | 11 | 13 |
| Kurangi gerak | 129 | 8 | 9 | 9 |

Waktu ganti halaman lewat bilah bawah, CPU 4× lebih lambat (median 3 kali, sampai 2 frame setelah ketuk):

| Ke | ms |
|---|---|
| Transaksi | 117 |
| Analitik | 129 |
| Kelola | 61 |
| Atur | 40 |
| Beranda | 123 |

## Screenshot

Semua di `layar/`: `<layar>-<data>-<ukuran>.jpg`. Halaman juga punya versi satu halaman penuh (`-penuh.jpg`, 390px).
