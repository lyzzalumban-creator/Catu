# Fase 0 — Audit penniq (tanpa mengubah tampilan)

Tampilan tidak diubah di fase ini. Yang berubah di kode hanya penghitung pemakaian lokal (lihat bagian 6). Semua angka di sini dihasilkan oleh skrip di `alat/` dan bisa diulang. Rinciannya ada di tiga berkas:

| Berkas | Isi |
|---|---|
| [01-nilai-desain.md](01-nilai-desain.md) | Fase 0.1: setiap ukuran huruf, sudut, warna, jarak, bayangan, durasi gerak, dan `style=` di kode, lengkap dengan jumlah dan lokasinya (`token-mentah.json`). |
| [02-komponen.md](02-komponen.md) | Fase 0.2: inventaris komponen dari tampilan nyata. Berisi varian tiap kelas, kelas yang kembar tanpa alasan, dan kelas CSS yang tidak muncul (`komponen.json`). |
| [03-ukur.md](03-ukur.md) | Fase 0.3: 5 halaman dan 10 keadaan sheet di 320, 390, 430, dan zoom 200%, dengan data contoh dan data kosong. Berisi axe-core, tugas, dan performa (`sebelum/*.json`, screenshot di `sebelum/layar/`). |
| [UJI-5-MENIT.md](UJI-5-MENIT.md) | Skrip uji tugas 5 menit untuk 3–5 orang. |

## 1. Temuan terpenting

1. **Zoom 200% memotong aplikasi.** Di keempat halaman utama, header melebar 299px di layar 195px. Angka kekayaan bersih terpotong ("Rp 80.84…"), tombol privasi keluar layar, dan tab **Atur tidak terlihat** di bilah bawah. Lihat `sebelum/layar/beranda-contoh-390-zoom200.jpg`.
2. **Saldo dompet ada di bawah grafik dan tumpukan kartu.** Untuk melihat saldo Bank Digital dari Beranda perlu geser 716px di layar 390, 1.021px di layar 320, dan 1.286px di zoom 200%. Baris dompet pertama ada di y=1209. Beranda setinggi 4.220px, hampir 5 layar.
3. **Catat belanja pakai kartu butuh 10 ketukan.** Aplikasi langsung memakai akun terakhir dan melompat ke pemilihan kategori. Akibatnya kartu baru bisa dipilih di langkah akhir lewat tombol akun, dengan 2 ketukan ekstra dan geser 75–484px.
4. **Ganti kartu di sheet Bayar menghapus nominal.** Pengguna harus mengetuk chip "Tagihan" lagi, jadi totalnya 4 ketukan. Chip kartu (31px) dan chip Tagihan (31px) juga di bawah 44px.
5. **axe-core: 141 node melanggar** di 100 pengukuran. Sebelumnya, saat hanya halaman Kelola yang diukur, hasilnya 0.
   - Kontras chip rentang grafik Beranda 3,74:1.
   - Kontras label tahun di pemilih bulan Transaksi 3,37:1.
   - Kontras tombol "Salin" di pemilih warna 3,63:1.
   - Kotak teks Cadangan tanpa label (kritis).
   - Di layar 320, tombol keypad hanya setinggi 32px dan 4 di antaranya gagal aturan target-size (berhimpit dengan elemen lain).
6. **Target ketuk <44px ada di semua layar.** Contohnya Beranda 31 dari 84 dan Transaksi 17 dari 58. Yang paling sering: contoh warna (31px), input tanggal/catatan (30px), tombol + per dompet (38px), chip nominal cepat (31px), dan tombol tutup sheet (36px).
7. **Sheet Form dompet dan Form kartu tidak memperlihatkan tombol Simpan.** Perlu geser 358–466px di layar 390 dan sampai 980px di zoom 200%. Sheet Detail dompet dan Detail kartu setinggi sekitar 3.900px.
8. **Daftar tidak muat di layar pertama.** Di layar 320, Transaksi menampilkan 0 baris utuh (baris pertama di y=443). Di 390 hanya 5 baris. Analitik: baris kategori pertama di y=1175.
9. **Nilai desain tersebar.**
   - 38 ukuran huruf, termasuk 12px, 12,5px, 13px, dan 13,5px sekaligus.
   - 31 nilai sudut dan 50 nilai jarak.
   - 376 nilai warna, 268 di antaranya hanya dipakai sekali.
   - 157 `style="` di JS, 80 di antaranya statis.
   - 14 gugus kelas yang tampilannya kembar, misalnya `.tbtn`, `.xs-coin`, `.pbtn`, dan `.fill` sebagai tombol 34–40px yang sama-sama berbentuk pil.
10. **Ada animasi yang terus berjalan saat aplikasi diam.** Mata maskot menggambar ulang 60 kali per detik, bahkan saat "kurangi gerak" aktif. Akibatnya CPU tetap terpakai 129 ms/detik di kontainer ini. Dengan animasi latar WebGL dan animasi CSS tak berujung (`bwv` ×12), totalnya 325 ms/detik.
11. **Kunjungan pertama lambat, kunjungan ulang cepat.**
    - Kunjungan pertama: skor Lighthouse 71, LCP 6,2 detik.
    - Penyebabnya: app.js (303 KB) dan app.css (123 KB) mengunduh tanpa dikecilkan dan diunduh dua kali. Unduhan kedua dilakukan service worker saat memasang cache. Server uji di sini juga tidak memakai kompresi.
    - Kunjungan ulang dari cache service worker: skor 100, LCP 1,1 detik.

## 2. Angka utama sekarang (data contoh)

| Ukuran | Sekarang |
|---|---|
| Tes otomatis | 121 lolos, 0 gagal (120 lama + 1 tes penghitung baru) |
| Galat JS selama 100 pengukuran | 0 |
| axe-core | 141 node melanggar |
| Lighthouse kunjungan pertama / ulang | performa 71 / 100 · aksesibilitas 96 / 96 · LCP 6,2 dtk / 1,1 dtk |
| Ukuran huruf / sudut / jarak (nilai unik di kode) | 38 / 31 / 50 |
| Warna (nilai unik) | 376 (253 hex, 118 rgba, 5 hsl) |
| `style="` di app.js | 157 (77 dinamis, 80 statis) |
| Variabel CSS | 57 |
| Kelas CSS yang ditulis / yang muncul di 15 layar | 615 / 291 |

## 3. Usulan target per halaman

Target berupa angka yang diukur ulang dengan skrip yang sama sesudah tiap halaman dikerjakan. Angka "sekarang" diambil dari layar 390 kecuali disebut lain. Target ini **usulan**. Beberapa bergantung pada jawabanmu di bagian 5, misalnya halaman mana yang paling sering kamu buka.

### Semua halaman dan sheet

| Ukuran | Sekarang | Target |
|---|---|---|
| Luap horizontal di zoom 200% | 4 halaman + 3 sheet | 0. Semua 5 tab bilah bawah terlihat. Angka besar tidak terpotong (boleh mengecil atau turun baris). |
| Pelanggaran axe-core (4 ukuran × 2 data) | 141 node | 0 |
| Kontras teks terendah | 3,37:1 | ≥4,5:1 untuk semua pasangan teks/latar di token, dicek skrip kontras |
| Target ketuk <44px (selain tautan di dalam kalimat) | 10–59 per layar | 0 |
| Galat JS | 0 | 0 |

### Beranda

| Ukuran | Sekarang | Target |
|---|---|---|
| Geser untuk melihat saldo satu dompet | 716px (320: 1.021px) | 0px, atau 1 ketukan tanpa geser |
| Tinggi halaman | 4.220px | ≤2.600px. Bagian yang jarang dipakai bisa dilipat atau dipindah, tergantung jawabanmu. |
| Kontras chip rentang grafik | 3,74:1 | ≥4,5:1 |

### Transaksi

| Ukuran | Sekarang | Target |
|---|---|---|
| Baris transaksi utuh di layar pertama | 5 (320: 0) | ≥8 (320: ≥4) |
| Posisi baris pertama | y=443 | ≤y=300 |

### Analitik

| Ukuran | Sekarang | Target |
|---|---|---|
| Posisi baris kategori pertama | y=1175 | Di layar pertama (≤y=700) |
| Tinggi halaman | 2.496px | ≤1.800px |

### Kelola

Target dari audit Kelola sebelumnya, ukuran 390:

| Ukuran | Sekarang | Target |
|---|---|---|
| Posisi baris pertama | y=505 | ≤y=230 |
| Baris utuh di layar pertama | 4 (320: 0) | ≥8 (320: ≥4) |
| Geser ke baris ke-8 | 302px | 0px |

### Atur

| Ukuran | Sekarang | Target |
|---|---|---|
| Baris utuh di layar 320 | 4 dari 7 | 7 dari 7 |
| Baris utuh di zoom 200% | 1 | ≥3 |

### Sheet

| Ukuran | Sekarang | Target |
|---|---|---|
| Tombol Simpan terlihat tanpa geser (Catat, Bayar, Transfer, Gestun, Form, Cadangan) | Form dompet/kartu: tidak (geser 358–980px); Cadangan zoom: tidak | Ya, di semua ukuran. Tombol menempel di bawah panel. |
| Tombol keypad di layar 320 | 32px; 4 gagal target-size axe | ≥44px, tanpa berhimpit |
| Detail dompet/kartu: tinggi isi | ±3.900px | Saldo, tagihan, dan aksi utama di layar pertama. Riwayat panjang dipotong dengan "Lihat semua". |

### Tugas (dihitung skrip dari Beranda)

| Tugas | Sekarang | Target |
|---|---|---|
| Catat belanja kartu Rp45.000 | 10 ketukan | ≤7 ketukan (3 di antaranya angka) |
| Cari saldo satu dompet | 0 ketukan, geser 716px | 0 geser, atau 1 ketukan |
| Bayar tagihan kartu | 4 ketukan | ≤3. Nominal tagihan terisi saat kartu diganti. |
| Uji 5 menit dengan 3–5 orang | belum ada | Semua tugas berhasil ≥4/5 orang, median skor kemudahan ≥6/7 |

### Performa

| Ukuran | Sekarang | Target |
|---|---|---|
| Lighthouse performa, kunjungan ulang | 100, LCP 1,1 dtk | Tetap ≥95 |
| Lighthouse performa, kunjungan pertama | 71, LCP 6,2 dtk | ≥85, LCP ≤4 dtk (tanpa build step: tidak ada unduhan ganda, CSS lama yang tak terpakai dibuang) |
| Lighthouse aksesibilitas | 96 (gagal: kontras) | 100 |
| CPU saat diam dengan "kurangi gerak" | 129 ms/detik | ≤20 ms/detik (tidak ada loop yang jalan saat diam) |
| CPU saat diam, normal | 325 ms/detik | Turun ≥50% (latar berhenti saat tidak terlihat atau setelah beberapa detik tanpa interaksi; tergantung jawabanmu soal latar) |
| Ganti halaman (CPU 4× lebih lambat) | 40–129 ms | ≤100 ms untuk semua halaman |

### Sistem desain (hitungan grep, untuk Fase 1)

| Ukuran | Sekarang | Target |
|---|---|---|
| Ukuran huruf unik | 38 | ≤8 (skala bernama) |
| Sudut unik | 31 | ≤6 |
| Jarak unik | 50 | ≤10 (kelipatan 4) |
| Warna UI tertulis langsung di CSS/JS | 376 nilai | Hanya di blok token. Palet pilihan pengguna dipisah jadi `--data-*`. |
| `style="` statis | 80 | 0 (yang dinamis hanya mengisi variabel CSS) |
| Durasi gerak unik | 38 | ≤4 token |

## 4. Batas pengukuran ini

- Diukur di Chromium headless di kontainer, bukan di HP-mu. Ukuran huruf sistem, notch, dan bilah browser HP-mu belum ikut. Karena itu saya butuh model HP, browser, dan setelan ukuran huruf.
- Data contoh dan data tiruan dari screenshot Kelola bukan datamu. Panjang nama, jumlah dompet, dan nominal miliaran baru teruji dengan ekspormu.
- WebGL di sini berjalan di CPU. Angka animasi latar dipakai untuk membandingkan sebelum dan sesudah, bukan sebagai angka mutlak di HP.
- Lighthouse bisa bergeser beberapa poin antar-jalan. Yang dibandingkan selalu median 3 kali di mesin yang sama. Satu jalan uji yang berlangsung saat app.js sedang diubah memberi skor kunjungan ulang 85, karena service worker mengunduh versi baru; angka itu dibuang.
- axe-core tidak memeriksa teks di dalam kanvas grafik. Label sumbu grafik (±3,78:1) saya cek manual dan dicatat di audit Kelola.
- "Baris" di Beranda adalah baris dompet. Beranda tidak punya satu daftar utama, jadi angka "baris terlihat" di sana kurang bermakna dibanding jarak geser ke saldo.

## 5. Yang butuh jawabanmu

Ditanyakan di pesan, bukan di sini. Jawabannya mengunci target bertanda "tergantung jawabanmu" dan arah wireframe di Fase 2.

## 6. Perubahan kode di Fase 0

Penghitung pemakaian lokal (`penniq.kc`, hanya di perangkat, tidak ikut cadangan) diperluas dari Kelola ke seluruh aplikasi:

- Berapa kali aplikasi dibuka.
- Kunjungan per halaman, dan berapa kali halaman digeser lebih dari satu layar.
- Pembukaan tiap sheet, termasuk form per jenis.
- Penyimpanan yang berhasil: catat pengeluaran, catat pakai kartu, catat pemasukan, ubah transaksi, bayar kartu, transfer, gestun. Batal tidak dihitung.

Rinciannya bisa dilihat dan disalin di **Atur → Ekspor & impor → Catatan pemakaian**. Setelah 1–2 minggu pemakaian normal, angka ini menggantikan tebakan saya soal tugas paling sering. Tes baru: "pemakaian semua halaman".

## 7. Mengulang pengukuran

```sh
npm i --no-save --prefix /tmp/axe axe-core@4            # sekali
npm i --no-save --prefix /tmp/lh lighthouse@12          # sekali
G=$(npm root -g)
node docs/redesign/fase0/alat/ekstrak-token.js > docs/redesign/fase0/token-mentah.json
node docs/redesign/fase0/alat/tulis-nilai.js
NODE_PATH=$G node docs/redesign/fase0/alat/komponen.js
NODE_PATH=$G:/tmp/axe/node_modules node docs/redesign/fase0/alat/ukur.js docs/redesign/fase0/sebelum
NODE_PATH=$G node docs/redesign/fase0/alat/tugas.js docs/redesign/fase0/sebelum
LH=/tmp/lh/node_modules/.bin/lighthouse NODE_PATH=$G node docs/redesign/fase0/alat/performa.js docs/redesign/fase0/sebelum
node docs/redesign/fase0/alat/tulis-ukur.js docs/redesign/fase0/sebelum > docs/redesign/fase0/03-ukur.md
```

Sesudah tiap halaman di Fase 2, jalankan ulang dengan folder `sesudah-<halaman>`. Hasilnya dibandingkan dengan folder `sebelum` yang sama.
