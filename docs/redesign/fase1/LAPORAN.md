# Fase 1 — Fondasi: token, kontras, komponen dasar

Fase ini **tidak mendesain ulang layar**. Isinya: nilai desain dipindah ke token, kontras dibereskan sampai semua teks ≥4,5:1, target sentuh kecil diperbesar tanpa mengubah tampilan, dan disiapkan komponen dasar untuk Fase 2. Data `kantong.v1` dan semua hitungan tidak disentuh. Tidak ada build step.

Semua angka "sebelum" diambil dari commit Fase 0 dengan skrip yang sama. Angka performa diukur **bergantian di mesin yang sama** (sebelum, sesudah, sebelum, …) karena beban mesin ini berubah-ubah antar-jam.

## 1. Ringkasan angka

| Ukuran | Sebelum (Fase 0) | Sesudah | Target Fase 0 |
|---|---|---|---|
| Pelanggaran axe-core (4 ukuran × 2 data, WCAG 2.2 AA) | 141 node | **0** | 0 |
| Teks di bawah 4,5:1 (semua layar, 4 ukuran, diukur dari piksel) | ≥66 (axe) | **0** dari 1386 teks; terendah 4,81:1 | 0 |
| Pasangan token teks/latar yang dipakai, <4,5:1 | 6 (`--mute` di permukaan naik) | **0** | 0 |
| Teks diredupkan dengan opacity, <4,5:1 | 5 aturan | **0** | 0 |
| Target sentuh <44px, jumlah di 15 layar (320 / 390 / 430 / zoom) | 449 / 369 / 362 / 479 | 376 / 283 / 276 / 410 | 0 (Fase 2) |
| Layar meluap ke samping (dari 120 ukuran) | 13 | 13 (semua di zoom 200%, sama dengan sebelum) | 0 (Fase 2) |
| Galat JS selama pengukuran | 0 | 0 | 0 |
| Tes otomatis | 121 lolos | **121 lolos, 0 gagal** | semua lolos |
| Ketukan tugas (catat kartu / bayar tagihan / cari saldo) | 10 / 4 / 0 + geser 716px | 10 / 4 / 0 + geser 705px (390px); semua berhasil | Fase 2 |

Catatan kontras: di Beranda tanpa data, axe sempat membaca 3,5:1 pada angka saldo besar (42px tebal) yang sedang berputar saat animasi hitung muncul. Begitu animasi selesai, tidak ada teks di bawah 4,5:1. Teks sebesar itu pun hanya butuh 3:1 menurut WCAG, dan axe meloloskannya.

### Sistem desain (hitungan grep app.css, aturan di luar ilustrasi)

Diukur dengan `alat/hitung.js` di commit Fase 0 dan sekarang, cara hitung sama. "Ilustrasi" = kartu kredit, maskot, aurora, goo, stempel, tanda tangan, gelombang anggaran: bagian identitas yang sengaja tidak disentuh.

| Ukuran | Sebelum | Sesudah | Target |
|---|---|---|---|
| Ukuran huruf unik / ditulis langsung | 35 / 209 | **3 / 4** (9 token `--fs-*`) | ≤8 token |
| Jarak unik / ditulis langsung | 25 / 634 | **2 / 4** (10 token `--sp-*`) | ≤10 |
| Sudut unik / ditulis langsung | 18 / 137 | **0 / 0** (6 token `--r-*`) | ≤6 |
| Durasi unik / ditulis langsung | 22 / 163 | **5 / 17** (4 token `--dur-*`) | ≤4 |
| Warna unik / ditulis langsung | 111 / 193 | **69 / 89** | hanya di token |
| Pemakaian token | 461 | **1842** | — |
| `style=""` statis di app.js (yang memakai px) | 79 (58) | **43 (3)** | 0 |
| Warna literal di grafik kanvas | 22 | **1** (dibaca dari token lewat `tok()`) | 0 |

Sisa ukuran huruf/jarak/durasi literal adalah nilai di bawah skala (mis. 1px, 10px untuk hiasan) dan durasi gerak latar ≥800ms. Sisa `style=""` statis berisi nilai yang tidak ada padanan tokennya (tinggi grafik 160/230px, warna legenda yang harus sama dengan kanvas, susunan grid satu kali pakai). Sisa warna terbanyak: `#fff`, warna kaca dock, dan palet kategori. Ketiganya dibereskan per layar di Fase 2 karena menyangkut keputusan tampilan.

### Performa (bergantian, mesin yang sama)

| Ukuran | Sebelum | Sesudah | Catatan |
|---|---|---|---|
| CPU diam, normal (ms per detik, median 3) | 430 | 429 | tidak berubah |
| CPU diam, kurangi gerak | 197 | 193 | tidak berubah. Target ≤20 belum: loop mata maskot tetap jalan tiap frame. Itu perilaku maskot, jadi kutunggu jawabanmu soal identitas. |
| Lighthouse kunjungan pertama, performa (median 3) | 74 | 69 | FCP di kedua versi lompat-lompat antara ±2,3 dan ±3,8 dtk antar-jalan; selisih skor ini sebagian besar dari situ. |
| LCP kunjungan pertama | 6,0 dtk | 6,3 dtk | Konsisten +0,3 dtk. Penyebab: app.css tanpa kompresi +17 KB (126 → 143 KB). Dengan gzip (seperti di GitHub Pages) hanya +2,4 KB (28,4 → 30,8 KB). Server uji lokal tidak memakai gzip. |
| Lighthouse aksesibilitas | 96 | **100** | |
| Kunjungan ulang (Lighthouse penuh, bukan A/B) | 100 | 99 | dalam rentang derau |

Angka Fase 0 (325 / 129 ms/dtk, Lighthouse 71) diukur di jam lain. Pengukuran ulang Fase 0 hari ini memberi 430 / 197 / 74. Jadi yang dibandingkan hanya baris di tabel ini.

## 2. Apa yang berubah

### Token (`:root` app.css)

- **Huruf** `--fs-1..9`: 11 12 13 14 16 20 24 32 42 px.
- **Jarak** `--sp-05..12`: 2 4 8 12 16 20 24 32 40 48 px.
- **Sudut** `--r-xs..full`: 4 10 16 24 36 999 px.
- **Gerak** `--dur-1..4`: 120 200 350 600 ms. Pegas `--spring` dan `--emph` tetap.
- **Warna transparan** `--wash-1..6` (putih 4–45%) dan `--scrim-1..3` (hitam 30–80%).
- **`--hit`** 44px.
- **Warna identitas tidak diganti**: latar gelap, aksen lime `--acc`, merah, kuning. Satu-satunya warna yang diubah adalah `--mute` (abu-abu teks redup) dari #8B8B95 ke #A2A2AC, karena di permukaan yang lebih terang kontrasnya hanya 3,4–4,5:1.

Tabel lengkap nilai lama → token, dengan jumlah dan lokasi: [PEMETAAN.md](PEMETAAN.md).

### Kode

1. **CSS**: 1244 nilai literal diganti token oleh `alat/token-mod.js` (huruf 211, jarak 630, sudut 168, gerak 146, warna 89), ditambah 16 warna aksen transparan jadi `color-mix(… var(--acc) …)`.
2. **app.js**: 36 `style=""` statis jadi kelas utilitas `u-*` (47 pemakaian), sisanya memakai token (`alat/gaya-mod.js`). Grafik kanvas membaca warna dan ukuran huruf dari token.
3. **Kontras** (lihat [sesudah/KONTRAS.md](sesudah/KONTRAS.md)):
   - Teks yang diredupkan dengan opacity diganti warna penuh: rentang grafik Beranda, "Salin", chip terpilih, bulan.
   - Teks di atas gelombang anggaran, di kepala detail dompet, dan di baris dompet berwarna dibuat lebih terang.
   - Label sumbu grafik naik dari ±3,8:1.
   - Tinta di atas warna pilihan pengguna dipilih dengan rumus kontras WCAG.
4. **Target sentuh**: tombol kecil yang berdiri sendiri mendapat area sentuh 44px lewat `::before` yang melebar.
   - Yang kena: `+ Kartu`, tombol ikon, mata, sinkron, kalender, `+` di dompet, tombol pil.
   - Tampilannya tidak berubah.
   - Chip, keypad, dan contoh warna belum: di sana area sentuh yang dilebarkan akan menimpa tetangga atau terpotong wadah gulir, jadi perlu ubah tata letak di Fase 2.
5. **Perbaikan kecil yang ketemu saat mengukur**:
   - Label `#bk_text` di sheet cadangan.
   - Form warna di zoom 200%: kotak warna menyempit sampai 23px.
   - Tombol tutup sheet terjepit di zoom.
   - Grid kategori meluap 4px di 320, dan keluar panel di zoom 200%. Sekarang 3 kolom di layar ≥300px seperti sebelumnya, 2 kolom di zoom 200%.
   - Contoh warna di form dompet di zoom 200%: kotak 13px berjarak 17px (gagal target-size). Sekarang 5 kolom berukuran 29px; di layar biasa tetap 10 kolom.
6. **Komponen dasar `c-*`**:
   - Isi: tombol (primer, biasa, tonal, teks, bahaya, penuh, kecil, ikon), chip dan tab, baris daftar, kartu, sheet, angka uang, kosong, galat.
   - Hanya dari token, area sentuh ≥44px, tidak meluap di zoom 200%.
   - Belum dipakai di layar mana pun. Fase 2 memindahkan layar ke komponen ini satu per satu.
   - Galeri: [galeri.html](galeri.html). Hasil cek di 4 ukuran: 24 kontrol per ukuran, 0 target <44px, 0 luap, 0 pelanggaran axe, 0 galat.
7. `sw.js`: versi cache naik ke v24 supaya salinan offline ikut diperbarui.

### Yang terlihat berbeda

Selisih piksel per layar (persen piksel yang berubah, screenshot sebelum/sesudah di `sesudah/banding/`): 320: median 7,5%, terbesar form-dompet 15,8%; 390: median 6,3%, terbesar beranda 15,5%; 430: median 6,1%, terbesar form-dompet 11,8%; zoom 200%: median 8,9%, terbesar catat-1 28,0%.

Yang bisa kamu lihat:
- **Jarak**: banyak jarak bergeser 1–4px ke nilai skala terdekat. Halaman Transaksi +21px dan Kelola +47px lebih tinggi karena padding yang tepat di tengah dibulatkan ke atas. Akibatnya di 390 baris yang terlihat tanpa geser turun satu (Transaksi 5→4, Kelola 4→3). Ini kubereskan saat layar itu dikerjakan di Fase 2.
- **Teks redup** sedikit lebih terang di seluruh aplikasi (`--mute`).
- **Teks lebih terang di latar berwarna**: "sisa dari Rp…" di kartu anggaran dan subjudul di kepala detail dompet sekarang putih.
- **Judul sheet** 19→20px di layar biasa. Di zoom 200% judul mengecil ke 16px supaya "Pilih kategori" patah di antara kata, bukan di tengah kata, dan tombol tutup tidak terdorong.
- **Pilih kategori di zoom 200%**: 2 kolom, label terbaca. Sebelumnya 3 kolom yang keluar panel ke kanan.
- **Form warna** di zoom 200% sekarang membungkus. Sebelumnya kotak warna terjepit dan "Salin" keluar kotak.
- **Ilustrasi tidak berubah**: kartu kredit, maskot, latar, goo, dan animasi.

## 3. Yang belum (pindah ke Fase 2, per layar)

- **Target <44px yang tersisa**: kebanyakan chip, contoh warna, input tanggal/teks (30px), dan tombol rentang grafik.
- **Keypad tertutup tombol Simpan**: di Bayar kartu 320px, 8 tombol keypad sebagian tertutup tombol Simpan yang menempel di bawah saat sheet baru dibuka. Di Catat 320 ada 1 tombol. Di Gestun 430 ada 1 input, di Transfer dan Catat pada zoom 200% masing-masing 2 input (14 node total). axe mencatatnya di posisi awal. Setelah digulir ke tengah, axe meloloskan semuanya, jadi tidak dihitung sebagai pelanggaran tetapi dicatat di `ukur.json` (`geser`).
- **Luap samping di zoom 200%**: halaman utama dan beberapa sheet (bilah bawah, angka besar).
- **Sisa warna literal** (69 nilai unik).
- **Mata maskot di mode "kurangi gerak"**: loop tetap berjalan tiap frame.
- **LCP kunjungan pertama**: target ≤4 dtk.

## 4. Mengulang

```
NODE_PATH=$(npm root -g) node tests/run.js
NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/kontras.js docs/redesign/fase1/sesudah
NODE_PATH=$(npm root -g):<axe>/node_modules node docs/redesign/fase0/alat/ukur.js docs/redesign/fase1/sesudah
NODE_PATH=$(npm root -g) node docs/redesign/fase0/alat/tugas.js docs/redesign/fase1/sesudah
NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/banding.js docs/redesign/fase1/sesudah/banding <commit Fase 0>
NODE_PATH=$(npm root -g):<axe>/node_modules node docs/redesign/fase1/alat/galeri-cek.js docs/redesign/fase1/sesudah
NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/diam-ab.js docs/redesign/fase1/sesudah/diam-ab.json <commit Fase 0> 3
LH=<lighthouse> NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/lh-ab.js docs/redesign/fase1/sesudah/lh-ab.json <commit Fase 0> 3
node docs/redesign/fase1/alat/hitung.js <commit Fase 0> > docs/redesign/fase1/sesudah/hitung.json
```

Uji tugas 5 menit: naskahnya tetap [../fase0/UJI-5-MENIT.md](../fase0/UJI-5-MENIT.md). Fase 1 tidak mengubah alur, jumlah ketukan, atau isi layar, jadi uji dengan orang lebih berguna sesudah layar pertama Fase 2.
