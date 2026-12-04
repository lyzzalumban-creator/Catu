# penniq

Aplikasi pencatat keuangan pribadi (dompet, kartu kredit, transaksi, laporan) dalam tiga berkas: `index.html` (kerangka), `app.css` (gaya), dan `app.js` (logika). Tema hitam dan hijau neon, bahasa Indonesia, dibuat untuk HP.

**Pratinjau:** https://claude.ai/artifact/VVxPyFVG1LV4UxKHhEoip1 (artifact privat, hanya pemilik yang bisa membuka; dibuat saat aplikasi masih satu file, jadi tidak otomatis mengikuti perubahan terbaru)

## Catatan proyek
- Tanpa build, langsung dibuka: `index.html` memuat `app.css` dan `app.js` dari folder yang sama. Ketiganya harus dipublikasikan bersama.
- Menambah berkas baru yang dibutuhkan saat offline? Daftarkan di `INTI` pada `sw.js` dan naikkan `VERSI`.
- Data tersimpan di HP (localStorage, kunci `kantong.v1`). Jangan ganti nama kunci ini agar data lama tidak hilang.
- Balasan dan teks aplikasi dalam bahasa Indonesia.
- Beberapa komponen (tanda tangan, animasi kartu, maskot) diadaptasi dari komponen berlisensi MIT; catatan kredit ada di komentar kode dan harus dipertahankan.

## Uji otomatis
Folder `tests/` berisi uji yang memuat `index.html` di Chromium (tanggal dikunci ke 17 Nov 2026) dan menjalankan fungsi hitungan aplikasi langsung. Tidak ada yang diubah di `index.html`.

```
NODE_PATH=$(npm root -g) node tests/run.js          # semua uji
NODE_PATH=$(npm root -g) node tests/run.js gestun   # hanya uji yang namanya memuat "gestun"
```

Butuh Node dan paket `playwright` (Chromium). Yang diuji:
- Kalkulator (`evalExpr`, `pressKey`) dan format uang.
- Saldo dan tagihan (`effect`, `recalc`): pengeluaran, pemasukan, transfer, bayar kartu, gestun.
- Gestun skema A/B, limit kartu dan plafon bersama, tagihan berulang, `nextOcc`/`recDate`, ringkasan bulanan, `series`.
- `normalize` (data lama/impor yang rusak) dan data contoh.
- Saham & kripto: `lbPrices`, nilai/untung-rugi, `normalize`, `qtyNum`, form, ambil harga dari Lumbung (dengan `fetch` tiruan), privasi, dompet terhubung (saldo, total, grafik, larangan transaksi).
- Uji asap: semua halaman dan sheet terbuka tanpa galat JavaScript.

Setelah mengubah logika hitungan, jalankan uji ini sebelum menggabungkan. Kalau menambah fungsi hitungan baru, tambahkan ujinya di `tests/cases.js`.

## Pembaruan otomatis
Saat halaman dibuka (atau saat kembali ke aplikasi), aplikasi mengecek versi terbaru di server (gabungan `index.html`, `app.css`, dan `app.js`) dan memuat ulang sendiri kalau ada yang berubah. Berkas CSS/JS diambil dengan `cache: 'reload'` supaya cache browser ikut segar. Sidik jari versi disimpan di kunci `catu.ver`; data keuangan (`kantong.v1`) tidak diubah. Syaratnya, perubahan sudah digabung ke branch yang dipublikasikan GitHub Pages.

## Dompet terhubung ke kartu kredit
Setiap kartu punya satu dompet terhubung (field `wallet` pada kartu). Bayar kartu hanya keluar dari dompet itu, dan dana gestun cair ke dompet itu. Kartu lama yang belum punya dompet terhubung tetap bisa dipakai dengan memilih dompet manual, sampai dompetnya diatur lewat Kelola → Kartu → Ubah.

## Menu Gestun
Menu Gestun bisa dinyalakan atau dimatikan di Atur (`settings.gestun`, bawaan aktif). Saat nonaktif, tombol Gestun di Beranda, kartu, dan filter Transaksi disembunyikan. Riwayat gestun yang sudah ada tetap tersimpan dan terlihat di daftar transaksi.

## Riwayat transaksi per hari
Di tab Transaksi, hari ini terbuka dan hari sebelumnya tertutup. Header tiap hari tetap menampilkan jumlah transaksi, total masuk, total keluar, dan selisih. Ketuk header untuk membuka atau menutup. Saat mencari atau memakai filter, semua hari terbuka. Status buka-tutup tidak disimpan, jadi kembali ke bawaan setiap halaman dimuat ulang.

## Kalender di Riwayat
Di bawah ringkasan Keluar/Masuk/Selisih, tab Transaksi menampilkan kalender bulan. Tiap tanggal menampilkan selisih harian (masuk dikurangi keluar) dalam bentuk ringkas (misalnya `+10jt`, `−192rb`), hijau untuk plus dan merah untuk minus. Tanggal yang hanya berisi transfer atau bayar kartu bertanda titik. Ketuk tanggal untuk menampilkan riwayat transaksi tanggal itu tepat di bawah kalender; ketuk lagi atau tekan tombol tutup untuk menyembunyikannya. Kalender ikut filter dan pencarian, dan memakai titik saat mode privasi aktif.

Kalender awalnya ringkas: satu baris berisi 7 hari terakhir (sampai hari ini) dengan selisih tiap hari dan total selisih minggu itu di header. Ketuk bar kalender untuk membuka seluruh bulan, ketuk lagi untuk meringkas. Di bulan lain, baris ringkas menampilkan minggu terakhir (bulan lalu) atau minggu pertama (bulan depan). Status ringkas atau penuh tidak disimpan. Baris 7 hari ikut maju saat hari berganti: hari paling lama hilang dan hari baru muncul di kanan, termasuk saat halaman dibiarkan terbuka melewati tengah malam.

Kalender bisa dinyalakan atau dimatikan di Atur → Tampilan → Kalender di Riwayat (`settings.calendar`, bawaan aktif). Saat nonaktif, kalender dan panel riwayat tanggal disembunyikan, dan daftar per hari tetap tampil.

## Gerak (animasi)
Gerak di kalender dan riwayat mengikuti bahasa gerak bagian kartu kredit: easing pegas `--spring` dengan durasi .5 detik dan buka-tutup lewat `grid-template-rows` (sama seperti grup dompet). Panel tanggal membuka dan menutup dengan gerak itu, ganti ringkas/penuh pada kalender menganimasikan tinggi, dan ketuk tanggal tidak lagi menggambar ulang kalender. Pengguna yang mengaktifkan `prefers-reduced-motion` mendapat perpindahan tanpa animasi.

## Analitik (donat)
Donat memakai cincin tipis bertepi bulat. Kategori di bawah 3% (atau di luar 6 teratas) digabung menjadi satu segmen "Lainnya" di donat dan legenda, sedangkan daftar Per kategori tetap menampilkan semuanya. Ketuk segmen donat atau chip legenda untuk menyorot satu kategori: segmen lain meredup, tengah donat berganti ke kategori itu, dan barisnya di bawah ikut menyala; ketuk lagi untuk batal. Pilihan Pengeluaran/Pemasukan memakai tuas geser. Donat dan bar kategori tergambar sekali saat masuk tab atau ganti bulan/jenis, tidak berulang saat baris dilipat atau dibuka. Warna bar tiap kategori sama dengan warna segmennya. Gerak mengikuti bahasa gerak kartu (pegas saat membuka, mulus tanpa bounce saat menutup) dan menghormati `prefers-reduced-motion`.

## Kalkulator nominal
Papan angka berupa grid 4×4 yang sejajar: angka dan tombol = di kiri, operator ÷ × − + di satu kolom di kanan dengan tinggi baris yang sama. Tombol hapus (⌫) ada di sebelah kanan tampilan nominal; ketuk menghapus satu karakter, tahan untuk mengosongkan. Tinggi tombol menyesuaikan tinggi layar (52/46/42 px) supaya tombol Simpan tidak menutup baris bawah.

## Saham & kripto (harga dari Lumbung)
Kelola → Saham (dan blok *Saham & kripto* di Beranda) mencatat jenis (`idx`/`us`/`crypto`, sama dengan Lumbung), kode, jumlah, dan total modal rupiah di `S.stocks`. Harga per unit dalam rupiah diambil dari **Lumbung** (dasbor portofolio di situs yang sama, robotnya memperbarui harga dari Yahoo/CoinGecko tiap jam): Catu memanggil aksi `list` Apps Script Lumbung dan memakai `px` dari snapshot bertanggal terbaru (`lbPrices`). Catu tidak bisa mengambil harga Yahoo sendiri karena Yahoo menolak permintaan dari halaman web.
- Sambungan memakai kunci localStorage yang sama dengan Lumbung (`pf-api`: URL + kata sandi), jadi bila Lumbung sudah masuk di browser yang sama, tidak perlu diisi lagi; bila belum (mis. Catu dipasang sebagai aplikasi di iPhone, yang penyimpanannya terpisah dari Safari), isi di Kelola → Saham. Kata sandi hanya dikirim ke `https://script.google.com/` dan tidak ikut cadangan Drive.
- Harga terakhir disimpan di `catu.px` (tetap tampil saat offline). Diambil saat aplikasi dibuka/kembali (paling sering 15 menit sekali), lewat tombol Perbarui, dan setelah menambah kode yang belum berharga.
- Kode yang tidak ada di Lumbung tampil "Menunggu harga" dan tidak masuk nilai pasar maupun modal. Nilai pasar **tidak** masuk Total saldo dompet.
- **Dompet terhubung:** tiap saham bisa dihubungkan ke satu dompet (`stocks[].w`). Saldo dompet itu = nilai pasar saham yang terhubung (`stkWalVal`, harga dari Lumbung), jadi ikut Total saldo, kelompok, dan titik terakhir grafik kekayaan (titik lama tetap hasil transaksi, karena riwayat harga saham tidak disimpan). Dompet terhubung tidak bisa dipakai catat, transfer, atau kartu, dan tidak bisa dihapus selagi terhubung. Yang boleh dihubungkan hanya dompet **kosong** (tanpa transaksi, saldo awal, atau kartu), supaya tidak ada uang yang hilang dari hitungan. Saham yang masih menunggu harga tidak dihitung di saldo.
- Jumlah: koma = desimal; untuk saham IDX (lembar) titik dibaca sebagai pemisah ribuan. Mode privasi menyamarkan jumlah dan nominal.

## Cadangan, ekspor, pengingat
- Atur → Data: **Cadangkan sekarang** (unduh file `.json`, mencatat `settings.lastBackup`) dan **Ekspor CSV** (pemisah `;`, BOM UTF-8, terbuka benar di Excel Indonesia). Beranda menampilkan pengingat kalau data belum dicadangkan 7 hari (tombol Nanti menunda 3 hari).
- **Jatuh tempo kartu**: kartu dengan tagihan dan tanggal jatuh tempo ≤5 hari lagi muncul di atas Beranda dengan tombol Bayar. Tanggal jatuh tempo berikutnya juga tampil sebagai "Tempo" di kalender Riwayat.
- **Anggaran per kategori** (`cat.budget`): atur di Kelola → Kategori (atau tombol "Atur anggaran bulanan" di Analitik). Meter di Analitik hijau di bawah 80%, kuning 80–99%, merah mulai 100%.
- **Transaksi berulang** (`S.recur`): nyalakan "Ulangi tiap bulan" saat mencatat, atau kelola di Kelola → Berulang. Transaksi dibuat otomatis saat aplikasi dibuka pada atau setelah tanggalnya (`runRecur`), dan rencana berikutnya tampil di kalender dengan garis kuning.

## Cadangan Google Drive
Atur → Data → Cadangan Google Drive. Perlu OAuth Client ID tipe Web (Google Cloud Console, Drive API aktif, Authorized JavaScript origin = alamat situs). Cadangan disimpan di `appDataFolder` (folder tersembunyi milik aplikasi, izin `drive.appdata`) dengan nama `penniq-cadangan.json`. Client ID bawaan diisi otomatis (konstanta `GD_CID`) dan bisa diganti di Atur. Pengaturan di `settings.gd` (`cid`, `on`, `ok`, `last`, `fileId`).
- Token Google hanya di memori (berlaku ±1 jam) dan tidak pernah masuk ke data atau cadangan. Saat dibuka, aplikasi mencoba masuk diam-diam; kalau gagal, pil di kanan atas menjadi "Masuk Drive" dan mengetuknya membuka login.
- Perubahan data dikirim otomatis 6 detik setelah perubahan terakhir. Pil menampilkan Drive / Drive… / Masuk Drive / Gagal Drive.
- Data di HP selalu menang: tidak ada pemulihan otomatis. Kalau cadangan di Drive lebih baru saat aplikasi dibuka, muncul pengingat; **Pulihkan** meminta ketukan kedua sebagai konfirmasi, dan pengaturan Drive di perangkat tetap dipertahankan.

Catatan status Drive: pil **Masuk Drive** (kuning) berarti sesi Google habis atau login diam-diam gagal; ketuk pil untuk masuk lagi. **Gagal Drive** (merah) berarti pengiriman gagal setelah login, dan alasan lengkapnya tampil di Atur → Data → Cadangan Google Drive (`settings.gd.err`), misalnya Drive API belum aktif (403).

### Login Drive lewat pengalihan halaman penuh
Login interaktif memakai pengalihan halaman penuh (OAuth implicit, `response_type=token`), karena jendela pop-up tidak andal di browser HP. Aplikasi mengarahkan ke Google, dan Google mengembalikan izin ke alamat halaman (`#access_token=...`). Parameter `state` acak dicek supaya hanya balasan dari permintaan sendiri yang diterima, alamat dibersihkan segera, dan token hanya disimpan di memori. Tindakan yang tertunda (masuk, cadangkan sekarang, pulihkan) diingat lewat `sessionStorage` dan dilanjutkan setelah kembali; untuk pulihkan, pengguna tetap diminta mengetuk konfirmasi sekali lagi. Jendela pop-up hanya dipakai untuk percobaan masuk diam-diam saat aplikasi dibuka (`prompt=none`).

Syarat di Google Cloud: **Authorized redirect URIs** harus berisi alamat halaman persis, mis. `https://lyzzalumban-creator.github.io/Catu/` (dengan garis miring di akhir), selain Authorized JavaScript origin `https://lyzzalumban-creator.github.io`.

Diagnosa Drive: di Atur → Data → Cadangan Google Drive ada **Riwayat Drive untuk diagnosa** (25 langkah terakhir, disimpan di `penniq.gdlog`, tanpa token) dan nomor versi `GD_BUILD`. Status permintaan login disimpan di `localStorage` (`pq.gds`, berlaku 15 menit) supaya tetap ada walau halaman dibuka di tab lain setelah kembali dari Google. Balasan Google yang tidak bisa dicocokkan (catatan hilang, `state` berbeda, terlalu lama) sekarang menampilkan pesan, tidak diabaikan diam-diam.

Tampilan Drive di Atur dibuat ringkas: judul, status (Aktif · Terakhir: hari ini 14.32, atau galat), dan satu tombol/saklar. Setelah tersambung muncul tombol Cadangkan dan Pulihkan, serta Masuk lagi bila izin habis. Kolom Client ID dan teks petunjuk dihapus dari layar; Client ID bawaan ditanam di kode (`GD_CID`). Riwayat langkah tetap dicatat diam-diam di `penniq.gdlog` (tidak ditampilkan) untuk keperluan diagnosa.

## Kebijakan privasi
`privasi.html` (bahasa Indonesia dengan ringkasan bahasa Inggris) dilayani GitHub Pages di `/Catu/privasi.html` dan tidak ditautkan dari dalam aplikasi (disembunyikan untuk pemakaian pribadi; tambahkan lagi barisnya di Atur → Data bila akan dipublikasikan). Halaman ini tidak memuat sumber daya dari luar. Isinya harus selalu sesuai dengan perilaku aplikasi (data lokal, cadangan Drive opsional dengan scope `drive.appdata`, token hanya di memori, Google Fonts dan GitHub Pages sebagai pihak ketiga); perbarui bila fitur berubah. Kontak lewat GitHub Issues, bukan email.

`syarat.html` (Syarat Layanan, bahasa Indonesia dengan ringkasan bahasa Inggris) dilayani di `/Catu/syarat.html`, saling ditautkan dengan `privasi.html` dan tidak ditautkan dari dalam aplikasi. Isinya templat sederhana (bukan nasihat hukum); sesuaikan bila pengembang ingin klausul yang berbeda, misalnya hukum yang berlaku.
