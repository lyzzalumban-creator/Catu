# Fase 0.2 — Inventaris komponen (tampilan nyata)

Bilah atas dan bilah bawah dihitung sekali saja (dari Beranda). Kelas yang variannya banyak karena data pengguna (warna dompet, tema kartu, contoh warna) ditandai *data*.

Diambil dari 15 layar di 390px dengan data contoh: 604 elemen terlihat, dikelompokkan per peran dan kelas. Galat JS selama pengambilan: 0.

"Varian" = jumlah kombinasi gaya berbeda (ukuran huruf, ketebalan, sudut, latar, warna teks, garis, bayangan, dan tinggi untuk tombol) yang dipakai kelas itu.

## Ringkasan per peran

| Peran | Kelas berbeda | Elemen | Kombinasi gaya | Tinggi (min–maks) | Sudut berbeda | Ukuran huruf berbeda |
|---|---|---|---|---|---|---|
| tombol ikon | 9 | 102 | 61 | 30–46px | 5 | 4 |
| tombol | 23 | 165 | 35 | 26–158px | 9 | 12 |
| judul | 2 | 19 | 2 | 24–26px | 1 | 2 |
| kartu/permukaan | 15 | 50 | 24 | 43–1261px | 8 | 2 |
| baris (tombol) | 10 | 169 | 16 | 46–181px | 5 | 1 |
| angka uang | 5 | 25 | 5 | 16–35px | 1 | 5 |
| chip/tab | 1 | 39 | 4 | 31–35px | 2 | 1 |
| baris | 5 | 11 | 6 | 38–80px | 1 | 1 |
| input | 3 | 22 | 7 | 30–200px | 1 | 2 |
| switch | 1 | 2 | 1 | 32–32px | 1 | 1 |

## tombol ikon

| Kelas | Elemen | Varian | Layar | Gaya utama (huruf · tebal · sudut · tinggi) | Contoh |
|---|---|---|---|---|---|
| `.hp-s` | 50 | 50 *data* | 1 | 14px · 400 · 8px · 31px | Warna #F4B1AF |
| `.wg-add` | 16 | 1 | 1 | 20px · 600 · 50% · 38px | Catat di Tunai |
| `.ibtn` | 16 | 2 | 13 | 14px · 400 · 50% · 36px | Mode privasi |
| `.sw` | 7 | 2 | 1 | 14px · 400 · 50% · 38px | Tema Obsidian |
| `.button` | 6 | 2 | 2 | 12px · 600 · 0px · 30px | 7H |
| `.bsb` | 4 | 1 | 4 | 14px · 400 · 50% · 46px | Hapus (tahan untuk kosongkan |
| `.eye-s` | 1 | 1 | 1 | 14px · 400 · 50% · 30px | Sembunyikan nominal |
| `.on` | 1 | 1 | 1 | 12px · 700 · 0px · 30px | 1B |
| `.xs-flip` | 1 | 1 | 1 | 14px · 400 · 13px · 36px | Balik arah transfer |

## tombol

| Kelas | Elemen | Varian | Layar | Gaya utama (huruf · tebal · sudut · tinggi) | Contoh |
|---|---|---|---|---|---|
| `.k` | 64 | 3 | 4 | 23px · 600 · 16px · 52px | 1 |
| `.tbtn` | 13 | 3 | 3 | 13px · 600 · 99px · 34px | + Kartu |
| `.cat` | 11 | 1 | 1 | 15.5px · 650 · 20px · 123px | 🍜Makan |
| `.mm` | 10 | 2 | 1 | 15px · 650 · 0px · 59px | Jun |
| `.button` | 8 | 5 | 4 | 14.5px · 600 · 0px · 44px | Semua |
| `.cd` | 7 | 1 | 1 | 14px · 400 · 12px · 79px | 29 November, selisih Rp 52.5 |
| `.bt` | 6 | 1 | 1 | 14px · 400 · 24px · 158px | Belanja: terpakai 48 persen, |
| `.ps-b` | 6 | 1 | 2 | 14px · 400 · 16px · 43px | Kas & Bank |
| `.nv` | 5 | 2 | 1 | 14px · 400 · 20px · 58px | Beranda |
| `.lg2` | 5 | 1 | 1 | 12.5px · 400 · 99px · 33px | Rumah53% |
| `.tonal` | 5 | 2 | 2 | 13px · 650 · 8px · 40px | Transfer |
| `.svb` | 4 | 1 | 4 | 16px · 700 · 27px · 54px | Simpan · Rp 45.000 |
| `.act` | 3 | 1 | 1 | 12.5px · 600 · 0px · 93px | Transfer |
| `.fm` | 3 | 1 | 1 | 17px · 700 · 0px · 35px | Pengeluaran |
| `.on` | 3 | 3 | 2 | 14.5px · 750 · 0px · 44px | 3 Bln |
| `.btn` | 3 | 1 | 3 | 14.5px · 700 · 99px · 50px | Simpan |
| `.xs-coin` | 2 | 1 | 1 | 13px · 650 · 99px · 34px | Ganti dompet Bank Utama |
| `.fill` | 2 | 1 | 2 | 13px · 650 · 99px · 40px | + Catat |
| `.fab` | 1 | 1 | 1 | 14px · 400 · 20px · 58px | Tambah |
| `.cbx` | 1 | 1 | 1 | 14px · 400 · 12px · 79px | Buka kalender sebulan |
| `.hp-pv` | 1 | 1 | 1 | 14px · 400 · 15px · 46px | Salin kode warna |
| `.hp-tg` | 1 | 1 | 1 | 13px · 650 · 0px · 26px | Atur manual |
| `.pbtn` | 1 | 1 | 1 | 13px · 650 · 99px · 38px | Hapus foto latar |

## judul

| Kelas | Elemen | Varian | Layar | Gaya utama (huruf · tebal · sudut · tinggi) | Contoh |
|---|---|---|---|---|---|
| `.h3` | 10 | 1 | 10 | 19px · 700 · 0px · 26px | Pilih kategori |
| `.h2` | 9 | 1 | 5 | 18px · 700 · 0px · 24px | Kartu kredit6 |

## kartu/permukaan

| Kelas | Elemen | Varian | Layar | Gaya utama (huruf · tebal · sudut · tinggi) | Contoh |
|---|---|---|---|---|---|
| `.panel` | 10 | 2 | 10 | 14px · 400 · 36px | Pilih kategori🍜Makan🛒Belan |
| `.surface` | 9 | 4 | 5 | 14px · 400 · 28px | Hari ini🚌Transport · Ojek o |
| `.cc` | 8 | 6 *data* | 3 | 14px · 400 · 22px | EverydayBank UtamaVISA VISA4 |
| `.wg` | 5 | 1 | 1 | 14px · 400 · 28px | Kas & Bank4 dompet · 4%Rp 3. |
| `.pad` | 4 | 1 | 4 | 14px · 400 · 24px | 123456789=0000÷×−+ |
| `.mini` | 4 | 1 | 2 | 14px · 400 · 20px | Everyday ••4821Rp 0 |
| `.xs-c` | 2 | 1 | 1 | 14px · 400 · 22px | DariBank UtamaSaldo Rp 1.328 |
| `.wl-back` | 1 | 1 | 1 | 14px · 400 · 34px |  |
| `.wsum` | 1 | 1 | 1 | 14px · 400 · 28px | Total saldoRp 88.328.000 |
| `.tbar` | 1 | 1 | 1 | 14px · 400 · 99px | Navigasi |
| `.mhero` | 1 | 1 | 1 | 14px · 400 · 28px | Selisih−Rp 1.945.000Masuk Rp |
| `.seg2` | 1 | 1 | 1 | 14px · 400 · 99px | Jenis |
| `.warn` | 1 | 1 | 1 | 12.5px · 400 · 12px | Sisa anggaran Makan setelah  |
| `.prev` | 1 | 1 | 1 | 14px · 400 · 20px | Tagihan EverydayRp 0Saldo Ba |
| `.accd-h` | 1 | 1 | 1 | 14px · 400 · 28px | TunaiKas & Bank · Dompet har |

## baris (tombol)

| Kelas | Elemen | Varian | Layar | Gaya utama (huruf · tebal · sudut · tinggi) | Contoh |
|---|---|---|---|---|---|
| `.lrow` | 121 | 6 *data* | 5 | 14px · 400 · 14px · 62px | 🚌Transport · Ojek onlineCas |
| `.wg-m` | 16 | 1 | 1 | 14px · 400 · 14px · 62px | TunaiDompet harianRp 405.500 |
| `.sm-r` | 7 | 2 | 1 | 14px · 400 · 20px · 68px | UmumPrivasi, teman, layar pe |
| `.wc` | 6 | 1 | 1 | 14px · 400 · 0px · 181px | Tarik kartu Everyday |
| `.wg-h` | 5 | 1 | 1 | 14px · 400 · 0px · 70px | Kas & Bank4 dompet · 4%Rp 3. |
| `.dh3` | 5 | 1 | 1 | 14px · 400 · 0px · 46px | Hari ini, 6 transaksi, selis |
| `.cat-h` | 5 | 1 | 1 | 14px · 400 · 0px · 78px | 🏠Rumah53%Rp 1.500.000 |
| `.opt` | 2 | 2 | 1 | 14px · 400 · 36px · 62px | A · Potong cairTagihan naik  |
| `.wl-pocket` | 1 | 1 | 1 | 14px · 400 · 30px · 104px | Ganti ringkasan dompet |
| `.msum2` | 1 | 1 | 1 | 14px · 400 · 0px · 80px | Selisih−Rp 1.945.000Masuk Rp |

## angka uang

| Kelas | Elemen | Varian | Layar | Gaya utama (huruf · tebal · sudut · tinggi) | Contoh |
|---|---|---|---|---|---|
| `.wg-amt` | 16 | 1 | 1 | 14px · 700 · 0px · 19px | Rp 405.500 |
| `.bt-v` | 6 | 1 | 1 | 19.11px · 800 · 0px · 26px | Rp 620.000 |
| `.num` | 1 | 1 | 1 | 26px · 750 · 0px · 35px | Rp 88.328.000 |
| `.ms-v` | 1 | 1 | 1 | 24px · 750 · 0px · 28px | −Rp 1.945.000 |
| `.lg-amt` | 1 | 1 | 1 | 12px · 400 · 0px · 16px | dari Rp 30.000.000 |

## chip/tab

| Kelas | Elemen | Varian | Layar | Gaya utama (huruf · tebal · sudut · tinggi) | Contoh |
|---|---|---|---|---|---|
| `.chip` | 39 | 4 | 6 | 12.5px · 600 · 10px · 31px | Semua |

## baris

| Kelas | Elemen | Varian | Layar | Gaya utama (huruf · tebal · sudut · tinggi) | Contoh |
|---|---|---|---|---|---|
| `.row2` | 6 | 3 | 5 | 14px · 400 · 0px · 41px |  |
| `.rep-row` | 2 | 1 | 1 | 14px · 400 · 0px · 53px | CicilanBagi ke beberapa tagi |
| `.ins-row` | 1 | 1 | 1 | 14px · 400 · 0px · 53px | CicilanBagi ke beberapa tagi |
| `.fee-row` | 1 | 1 | 1 | 14px · 400 · 0px · 43px | %Rp |
| `.sw-row` | 1 | 1 | 1 | 14px · 400 · 0px · 38px |  |

## input

| Kelas | Elemen | Varian | Layar | Gaya utama (huruf · tebal · sudut · tinggi) | Contoh |
|---|---|---|---|---|---|
| `.input` | 20 | 5 | 6 | 14px · 400 · 16px · 43px | Tanggal |
| `.hp-hx` | 1 | 1 | 1 | 14px · 400 · 16px · 46px | Kode atau nama warna |
| `.textarea` | 1 | 1 | 1 | 12px · 400 · 16px · 200px | {"v":1,"updated":0,"settings |

## switch

| Kelas | Elemen | Varian | Layar | Gaya utama (huruf · tebal · sudut · tinggi) | Contoh |
|---|---|---|---|---|---|
| `.sw-t` | 2 | 1 | 1 | 14px · 400 · 99px · 32px | Cicilan |

## Mirip tanpa alasan yang jelas

Kelas berbeda, peran sama, dan tampilannya hampir kembar: tinggi beda ≤4px, ukuran huruf beda ≤1px, sudut beda ≤4px, ketebalan beda ≤100 (untuk kartu: padding atau latar juga sama). Dikelompokkan; tiap kelompok = kandidat satu komponen dengan varian bernama.

| Peran | Kelas dalam kelompok | Tinggi | Huruf | Sudut | Tebal |
|---|---|---|---|---|---|
| tombol | `.tbtn` `.xs-coin` `.pbtn` `.fill` | 34–40 | 13 | 99 | 600–650 |
| kartu/permukaan | `.wsum` `.wg` `.mhero` `.surface` | – | 14 | 28 | 400 |
| kartu/permukaan | `.pad` `.mini` `.xs-c` `.prev` | – | 14 | 20–24 | 400 |
| baris | `.row2` `.fee-row` `.sw-row` | 38–43 | 14 | 0 | 400 |
| tombol ikon | `.button` `.on` | 30 | 12 | 0 | 600–700 |
| judul | `.h2` `.h3` | 24–26 | 18–19 | 0 | 700 |
| baris (tombol) | `.wg-m` `.lrow` | 62 | 14 | 14 | 400 |
| tombol ikon | `.ibtn` `.sw` | 36–38 | 14 | 50 | 400 |
| tombol | `.nv` `.fab` | 58 | 14 | 20 | 400 |
| baris (tombol) | `.msum2` `.cat-h` | 78–80 | 14 | 0 | 400 |
| tombol | `.cd` `.cbx` | 79 | 14 | 12 | 400 |
| input | `.input` `.hp-hx` | 43–46 | 14 | 16 | 400 |
| baris | `.ins-row` `.rep-row` | 53 | 14 | 0 | 400 |
| tombol | `.hp-pv` `.ps-b` | 43–46 | 14 | 15–16 | 400 |

## Kelas CSS yang tidak muncul di 15 layar ini

615 nama kelas ditulis di app.css; 291 muncul di DOM 15 layar (data contoh, 390px); 324 tidak muncul. Yang tidak muncul belum tentu mati: banyak yang hanya tampil saat kondisi tertentu (galat, onboarding, maskot, tab lain, popup). Daftar ini jadi bahan cek di Fase 1, bukan daftar hapus.

`add` `apz` `armed` `bad` `bars` `be` `bi` `bl` `blink` `br` `bs` `bt-empty` `c` `ca` `car` `car-card` `car-float` `car-slot` `car-track` `car-wrap` `cards` `catprev` `cc-btn` `cc-fl` `cc-img` `cc-item` `cc-ov` `cf-r1` `cf-r2` `cg` `chd` `cl` `cm-f` `cm-swap` `col` `col-card` `col-face` `col-wrap` `cp` `cpanel` `cph` `csw` `csw-card` `csw-hint` `csw-stage` `cut` `cw` `cwd` `dcb-n` `demo` `dh2` `dhit` `dn` `donut` `donut-w` `dots` `draw` `dseg` `dsh` `dsh-ic` `dsh-n` `dsh-next` `dsh-s` `dsh-split` `dsp` `due` `e` `empty` `eyt-ball` `eyt-body` `eyt-brow` `eyt-eye` `eyt-hap` `fab-away` `fab-open` `g` `gd-btns` `gd-err` `goal` `goal-b` `grp-b` `grp-h` `has-b` `has-img` `has-sel` `hd` `hi` `hid` `holo` `hop` `hot` `ins-b` `ins-bar` `ins-ch` `ins-in` `ins-it` `ins-prev` `k-exp` `kc-b` `kc-d` `kc-t` `kc-x` `kd` `kd-b` `kd-bar` `kd-hint` `kd-leg` `kd-r` `kd-rb` `kd-rh` `kd-rows` `kg` `kg-e` `kg-h` `ku` `ku-ax` `ku-bars` `ku-base` `ku-cap` `ku-dot` `ku-pill` `ku-rs` `ku-safe` `ku-tr` `lay` `lg-ds` `lg-ins` `lim-h` `lp` `mb` `mbars` `mini-b` `mk` `mk-art` `mk-bar` `mk-btns` `mk-c` `mk-cta` `mk-entry` `mk-float` `mk-gh` `mk-grid` `mk-hero` `mk-name` `mk-pack` `mk-packw` `mk-pop` `mk-prog` `mk-prog-t` `mk-r` `mk-rays` `mk-sub` `mk-tag` `mk-th` `mkv` `msum` `mutq` `nd-b` `nd-r` `nd-t` `new` `nudge` `off` `org` `ov2` `over` `pal10` `panel2` `pk` `pk-all` `pk-body` `pk-light` `pk-sheen` `pk-top` `pl` `pl-h` `plan` `pld` `plr` `pp` `pp-g` `pp-grab` `pp-list` `pp-ov` `pp-p` `pp-r` `pp-t` `pp-x` `privacy` `pu-dot` `pwa-h` `pwa-ok` `rd` `rise` `rl` `s-err` `s-gderr` `s-gdneed` `s-gdok` `s-gdsave` `s-online` `s-saving` `seg-tip` `sel` `set` `set-hint` `setrow` `setrow-h` `sgb` `sgtag` `show` `shp` `sig` `sig-check` `sig-clear` `sig-face` `sig-frame` `sig-hint` `sig-ink` `sig-line` `sig-pill` `sig-said` `sigamt` `sigcard` `sigdim` `sigmin` `sigmount` `sigov` `sigp` `sigpre` `sl-in-l` `sl-in-r` `snack-b` `soon` `sp-c` `sp-f` `sq` `srt` `srt-b` `stamp` `stamp-row` `stk` `stk-card` `stk-face` `stk-hit` `stk-in` `stk-prev` `stk-view` `stk-view-face` `stk-view-tilt` `stk-wrap` `sub-add` `sub-cb` `sub-hint` `sub-ic` `sub-nm` `sub-pal` `sub-row` `sub-x` `subed` `sw-blue` `sw-graphite` `sw-leather` `sw-neon` `sw-pick` `sw-rose` `swp` `tall` `tchip` `tear` `tins` `tins-w` `tot` `trec` `tx` `up` `vin` `vt-i` `vtab` `w1` `w2` `w3` `wanim` `warnc` `wbar` `wdot` `wg-dot` `wg-empty` `wk-blue` `wk-graphite` `wk-leather` `wk-rose` `wl-dh` `ws2` `ws2-c` `ws2-d` `ws2-l` `ws2-ls` `ws2-r` `wsum-bar` `wsum-l` `wsum-t` `wt` `xch` `xch-a` `xch-ar` `xch-c` `xch-h` `xch-in` `xch-k` `xch-t` `xp` `xp-in` `xp-tg` `xs-g` `xs-gs` `xs-list` `xs-ok` `xs-ph` `xs-rb` `xs-rn` `xs-row` `xs-x` `z`