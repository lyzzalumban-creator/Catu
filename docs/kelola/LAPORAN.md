# Redesign Kelola — langkah 1–4 (sebelum menggambar)

Status: **kondisi sekarang sudah diukur; urutan tugas dan target masih menunggu jawabanmu dan ekspor datamu.**
Semua angka di bawah bisa diulang dengan `docs/kelola/alat/ukur.js` (cara pakai ada di kepala berkas).
Hasil mentah: `docs/kelola/sebelum/ukur.json`. Screenshot: `docs/kelola/sebelum/*.png`.

Ada dua jenis data uji:
- **tiruan punyamu** (`alat/data-tiruan.js`): 14 dompet. Total Rp 44.039.000 dan 5 batang teratas = 83%, sama dengan screenshot-mu. Cash, Gopay, BCA, dan Mandiri persis seperti di screenshot; dompet lain karangan. Data ini hanya untuk tab Dompet.
- **data contoh** aplikasi (16 dompet, 6 kartu, 6 transaksi berulang), untuk keenam tab.

Angka ini diulang dengan ekspormu begitu kamu kirim.

---

## 1. Fungsi halaman

**Kelola adalah tempat membuat, mencari, dan merapikan daftar dasar aplikasi (dompet, kategori, transaksi berulang, kelompok, peruntukan, kartu), supaya mencatat dan membaca di halaman lain cepat dan benar.**

Kalimat ini sengaja tidak menyebut analisis. Analisis sudah punya tempat sendiri di Beranda dan Analitik. Konsekuensinya: setiap dasbor di Kelola harus membuktikan bahwa ia membantu *merapikan daftar*, bukan sekadar menampilkan angka.

### Urutan tugas: dugaan saya, belum dikonfirmasi

Belum ada data pemakaian. Penghitung lokal baru dipasang (lihat bagian akhir). Urutan ini dugaan dari struktur aplikasi, **tolong koreksi**:

| # | Tugas | Dugaan frekuensi | Dasar dugaan |
|---|---|---|---|
| 1 | Cek saldo satu dompet tertentu | mingguan | Beranda juga menampilkan dompet; Kelola dipakai kalau perlu daftar lengkap per kelompok |
| 2 | Ubah dompet (koreksi saldo awal, keterangan, warna, peruntukan, target) | bulanan | koreksi saldo saat tidak cocok dengan bank |
| 3 | Tambah dompet / kategori / transaksi berulang | bulanan–jarang | sekali di awal, lalu sesekali |
| 4 | Ubah anggaran kategori | bulanan | anggaran diatur di form kategori |
| 5 | Ubah / tambah transaksi berulang | jarang | gaji, langganan |
| 6 | Atur kartu & grup limit | jarang | sekali saat menambah kartu |
| 7 | Urutkan dompet / kategori / kelompok | jarang | sekali, lalu stabil |
| 8 | Lihat grafik / dasbor di Kelola | ? | **tidak tahu**: inilah yang paling perlu diukur |

---

## 2. Inventaris elemen

Prioritas: **P1** = harus terlihat tanpa geser, **P2** = perlu tapi boleh di bawah, **P3** = bisa dipindah atau dihapus.

### Bagian yang sama di semua tab

| Elemen | Fungsi | Prio | Masalah |
|---|---|---|---|
| Judul "Kelola" + tombol teks (Urutkan, + Dompet) | nama halaman, aksi tambah/urutkan | P1 (aksi) | Tinggi tombol 34px (<44). "Urutkan" hanya ada di 3 dari 6 tab. Label tambah tidak selalu sama dengan nama tab ("+ Kartu" di tab "Kartu & limit"). Di zoom 200%, "+ Dompet" terdorong keluar layar dan halaman jadi bisa digeser ke samping. |
| 6 chip tab dalam grid 3×2 | pindah tab | P1 | Memakan **78px**. Tinggi chip 35px (<44). Di zoom 200% label terpotong ("Do…", "Kat…"). Grid 3×2 tidak terbaca sebagai satu deret tab, dan pembaca layar tidak tahu chip mana yang aktif (tidak ada `aria-pressed`/`aria-selected`). |
| Bilah navigasi bawah (tetap) | pindah halaman | P1 | Menutup 94px bawah layar. Ruang konten bersih di 390×844 hanya **686px**, di 320×568 hanya **410px**. |

### Tab Dompet

| Elemen | Fungsi | Prio | Masalah |
|---|---|---|---|
| Judul grafik "5 dari 8 dompet menyimpan 83% uangmu" | ringkasan konsentrasi uang | P2? | **Salah hitung**: grafik maksimal 7 batang + "Lainnya". Yang dihitung batang, bukan dompet. Di data tiruan (14 dompet) tetap tertulis "8 dompet". |
| Grafik Pareto (kanvas, 239px) | dompet mana menyimpan sebagian besar uang | P3 (belum terbukti dipakai) | 1) Memakan 239px sebelum daftar. 2) Legenda: kotak "Dalam 80%" dan "Kumulatif" sama-sama putih, padahal batang tidak berwarna putih. 3) Batang dua warna (bagian atas = warna peruntukan) tidak dijelaskan legenda. 4) Label sumbu kontras **3,78:1** (<4,5). axe tidak bisa membacanya karena digambar di kanvas. 5) Hanya bisa dipakai dengan sentuh/mouse, tanpa keyboard, dan nilai per batang tidak terbaca pembaca layar. 6) Di 320px legenda pecah ke 2 baris. |
| Judul kelompok ("Cash", "Big Bank") | pemisah daftar | P2 | Tidak ada total per kelompok. Nama kelompok bisa sama dengan nama dompet ("Cash › Cash"). |
| Baris dompet (garis warna, nama, keterangan, saldo) | lihat saldo, buka form ubah | **P1** | 1) Keterangan ditampilkan mentah ("-", "dompet"). 2) Tinggi baris tidak rata (57/75/91px) karena keterangan + chip peruntukan + target membungkus. 3) Baris pertama baru mulai di y=505 (390px) dan y=560 (320px); header berakhir di y=74. |

### Tab Kategori

| Elemen | Fungsi | Prio | Masalah |
|---|---|---|---|
| Pilihan Pengeluaran/Pemasukan (48px) | ganti jenis | P1 | baik; tinggi 40px |
| Dasbor bulan ini (299px): total, batang, 3 kategori teratas, sub-kategori teratas (lipat) | analisis bulan ini | P3 | Mengulang Analitik. Jumlah per kategori **juga** ada di setiap baris daftar di bawahnya. Tombol lipat tingginya 30px. |
| Baris kategori (ikon, nama, daftar sub sebagai teks, jumlah bulan ini) | buka form kategori/anggaran | **P1** | Daftar sub sebagai teks koma membungkus 2 baris. Anggaran tidak terlihat di baris, padahal mengatur anggaran mungkin alasan utama membuka tab ini. |

### Tab Berulang

| Elemen | Fungsi | Prio | Masalah |
|---|---|---|---|
| Dasbor (**589px**): total/bulan, batang masuk/keluar, pemasukan, selisih, "masih akan terpotong", 3 jatuh tempo terdekat, rincian per kategori | ringkasan beban rutin | P2 (total) / P3 (rincian) | Paling tinggi dari semua tab: **0 baris** daftar terlihat di 320, 390, dan 430px. Baris pertama mulai y=817 (390px). Rincian per kategori mengulang daftar. |
| Baris berulang | buka form | **P1** | tidak terlihat tanpa geser di ukuran mana pun |

### Tab Kelompok dan Peruntukan

| Elemen | Fungsi | Prio | Masalah |
|---|---|---|---|
| Dasbor = daftar (total, batang bertumpuk, baris dengan batang + "n dompet") | saldo per kelompok/peruntukan + buka form | P1 | Gaya baris berbeda dari tab lain (batang progres, bukan baris daftar). "Ketuk baris untuk mengubah" diperlukan karena baris tidak terlihat bisa diketuk. Di Peruntukan, baris "Tanpa peruntukan" terlihat sama tapi tidak bisa diketuk. Di mode Urutkan, Kelompok tiba-tiba berganti tampilan ke daftar biasa. |

### Tab Kartu & limit

| Elemen | Fungsi | Prio | Masalah |
|---|---|---|---|
| Dasbor (513px): total tagihan, **slider simulasi** pemakaian, baris per grup/kartu | pantau limit | P2 (pemakaian per kartu) / P3 (simulasi) | Slider bisa digeser tapi tidak menyimpan apa-apa. Fungsinya di halaman "kelola" tidak jelas. 0 baris daftar terlihat di semua ukuran. |
| Judul kedua "Kartu per grup" + "+ Grup limit" | aksi grup | P2 | Ada dua tombol tambah di satu halaman. |
| Daftar per grup (kepala grup bisa diketuk + baris kartu) | buka form kartu/grup | **P1** | Baris kartu pertama baru mulai di y=851 (390px) |

---

## 3. Pengukuran kondisi sekarang

Cara ukur:
- Chromium lewat Playwright, navigasi diketuk seperti jari.
- "Ruang konten" = dari bawah header (menempel) sampai atas bilah navigasi.
- "Terlihat" = baris yang bisa diketuk dan utuh di layar pertama.
- "Geser ke baris ke-8" = jarak gulir sampai baris ke-8 utuh terlihat.
- **Zoom 200%** = halaman 390px diperbesar 2× (viewport 195×422 CSS px), sesuai uji WCAG 1.4.4/1.4.10.
- Untuk Kelompok dan Peruntukan, "baris" = baris dasbor, karena dasbor itulah daftarnya.

| Tab (data) | Layar | Ruang konten | Baris | Terlihat tanpa geser | Baris pertama mulai di | Geser ke baris ke-8 | Tinggi halaman |
|---|---|---|---|---|---|---|---|
| Dompet (data contoh) | 320 | 410 | 16 | 0 | y=560 | 667 px | 2125 |
| Kategori (data contoh) | 320 | 410 | 16 | 0 | y=636 | 605 px | 1691 |
| Berulang (data contoh) | 320 | 410 | 6 | 0 | y=817 | – | 1459 |
| Kelompok (data contoh) | 320 | 410 | 5 | 1 | y=330 | – | 937 |
| Peruntukan (data contoh) | 320 | 410 | 4 | 1 | y=330 | – | 954 |
| Kartu & limit (data contoh) | 320 | 410 | 6 | 0 | y=874 | – | 1556 |
| Dompet (tiruan punyamu) | 320 | 410 | 14 | 0 | y=560 | 614 px | 1646 |
| Dompet (data contoh) | 390 | 686 | 16 | 4 | y=505 | 302 px | 1902 |
| Kategori (data contoh) | 390 | 686 | 16 | 2 | y=619 | 264 px | 1626 |
| Berulang (data contoh) | 390 | 686 | 6 | 0 | y=817 | – | 1371 |
| Kelompok (data contoh) | 390 | 686 | 5 | 5 | y=330 | – | 937 |
| Peruntukan (data contoh) | 390 | 686 | 4 | 4 | y=330 | – | 937 |
| Kartu & limit (data contoh) | 390 | 686 | 6 | 0 | y=851 | – | 1500 |
| Dompet (tiruan punyamu) | 390 | 686 | 14 | 3 | y=505 | 266 px | 1574 |
| Dompet (data contoh) | 430 | 774 | 16 | 5 | y=505 | 197 px | 1834 |
| Kategori (data contoh) | 430 | 774 | 16 | 4 | y=619 | 176 px | 1626 |
| Berulang (data contoh) | 430 | 774 | 6 | 0 | y=817 | – | 1357 |
| Kelompok (data contoh) | 430 | 774 | 5 | 5 | y=330 | – | 937 |
| Peruntukan (data contoh) | 430 | 774 | 4 | 4 | y=330 | – | 937 |
| Kartu & limit (data contoh) | 430 | 774 | 6 | 0 | y=851 | – | 1500 |
| Dompet (tiruan punyamu) | 430 | 774 | 14 | 5 | y=505 | 178 px | 1574 |
| Dompet (data contoh) | 390-zoom200 | 255 | 16 | 0 | y=642 | 1231 px | 3197 |
| Kategori (data contoh) | 390-zoom200 | 255 | 16 | 0 | y=697 | 1038 px | 2106 |
| Berulang (data contoh) | 390-zoom200 | 255 | 6 | 0 | y=885 | – | 1880 |
| Kelompok (data contoh) | 390-zoom200 | 255 | 5 | 0 | y=374 | – | 997 |
| Peruntukan (data contoh) | 390-zoom200 | 255 | 4 | 0 | y=357 | – | 1064 |
| Kartu & limit (data contoh) | 390-zoom200 | 255 | 6 | 0 | y=1002 | – | 1996 |
| Dompet (tiruan punyamu) | 390-zoom200 | 255 | 14 | 0 | y=642 | 898 px | 1800 |

Zoom 200%: ruang konten tinggal **255px**, **0 baris** terlihat di semua tab, dan halaman **bisa digeser ke samping** di semua tab.

"–" di kolom geser = tab itu punya kurang dari 8 baris.

**Tinggi bagian di 390×844 (px):**

| Tab | Sebelum daftar | Rincian |
|---|---|---|
| Dompet (tiruan) | 351 | judul+tombol 34 · tab 78 · grafik Pareto 239 · daftar 934 |
| Kategori | 459 | judul+tombol 34 · tab 78 · pilih jenis 48 · dasbor 299 · daftar 871 |
| Berulang | 701 | judul+tombol 34 · tab 78 · dasbor 589 · daftar 386 |
| Kelompok | 112 | judul+tombol 34 · tab 78 · dasbor (= daftar) 548 |
| Peruntukan | 112 | judul+tombol 34 · tab 78 · dasbor (= daftar) 548 |
| Kartu & limit | 659 | judul+tombol 34 · tab 78 · dasbor 513 · judul 34 · daftar 534 |

**Jumlah ketukan** untuk membuka form dompet ke-8 dari Beranda: **2 ketukan** (Kelola → baris) **+ geser 266px** (390) atau **614px** (320).

**Aksesibilitas (axe-core 4.14, aturan WCAG 2.0/2.1/2.2 A+AA):**
- 0 pelanggaran di 6 tab × 4 ukuran. 53 elemen teks lolos uji kontras, terendah 5,28:1.
- Yang **tidak terlihat axe**, ditemukan manual:
  - **Teks di kanvas:** label sumbu Pareto **3,78:1**, di bawah 4,5:1.
  - **Area ketuk di bawah 44px:** axe hanya mewajibkan 24px (WCAG 2.2 AA). Target kita 44px (2.5.5 AAA):
    - chip tab 35px (×6)
    - Urutkan / + Tambah 34px
    - tombol mata privasi 40px
    - pilihan jenis kategori 40px
    - "Sub-kategori teratas" 30px
    - menu tombol + 35px
  - **Zoom 200%:** halaman lebih lebar dari layar (WCAG 1.4.10 Reflow gagal). "+ Dompet" di luar layar, label tab dan navigasi terpotong.
  - **Status tab aktif** tidak diumumkan ke pembaca layar.

---

## 4. Target angka (diusulkan, tunggu persetujuanmu)

Diukur dengan alat yang sama, data tiruan punyamu, **dan ekspormu** begitu masuk.

| Ukuran | Sekarang | Target |
|---|---|---|
| Baris pertama tab Dompet mulai di, 390px (header berakhir y=74) | y=505 | **≤ y=230** |
| Baris dompet terlihat tanpa geser, 390px | 3 | **≥ 8** |
| Baris dompet terlihat tanpa geser, 320px | 0 | **≥ 4** |
| Baris terlihat tanpa geser di **setiap** tab, 390px | 0 (Berulang, Kartu) | **≥ 4** |
| Geser ke baris ke-8, 390px | 266px | **0px** |
| Geser ke baris ke-8, 320px | 614px | **≤ 250px** |
| Ketukan ke form dompet ke-8 dari Beranda | 2 + geser | **2, tanpa geser di 390px** |
| Geser ke samping di zoom 200% | ya, semua tab | **tidak ada** |
| Baris terlihat di zoom 200% | 0 | **≥ 1** |
| Area ketuk di bawah 44px di Kelola | 6 jenis | **0** |
| Pelanggaran axe | 0 | **tetap 0** |
| Teks di grafik (kalau grafik tetap ada) | 3,78:1 | **≥ 4,5:1** |
| Tes otomatis | 120 lolos | **semua lolos, 0 galat JS** |

---

## Penghitung pemakaian (sudah dipasang di kode, belum di-push)

- **Kunci:** `penniq.kc` di perangkat ini saja, tidak ikut cadangan, ekspor, atau Drive.
- **Yang dicatat:**
  - berapa kali Kelola dibuka
  - tab yang dibuka
  - baris yang dibuka untuk diubah, per tab
  - tombol tambah, per tab
  - Urutkan
  - ketukan grafik Pareto
  - ganti jenis kategori, buka sub-kategori, geser simulasi limit
- **Lihat di:** Atur → Ekspor & impor → Catatan pemakaian Kelola (ada tombol Salin dan Mulai ulang).
- **Diuji:** 1 tes baru, total 120 lolos.
- **Penghitung hanya bekerja di aplikasi yang terpasang di HP-mu.** Jadi supaya bisa mengukur seminggu, penghitung ini perlu digabung lebih dulu, terpisah dari redesign.
