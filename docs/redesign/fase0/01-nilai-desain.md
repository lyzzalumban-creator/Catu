# Fase 0.1 — Nilai desain yang ditulis langsung di kode

Dibuat otomatis oleh `alat/ekstrak-token.js` + `alat/tulis-nilai.js`. Data lengkap (setiap nilai dengan berkas:baris) ada di `token-mentah.json`.

Berkas: app.css 1479 baris · app.js 3463 baris · index.html 56 baris · bg.js 153 baris

## Ringkasan

Catatan cara baca: angka ini menghitung penulisan di kode, termasuk palet warna pilihan pengguna (warna dompet/kategori) dan grafik kanvas. Palet itu data, bukan gaya UI; di Fase 1 dipisah jadi token `--data-*`.

| Jenis | Nilai unik | Pemakaian |
|---|---|---|
| font-size | 38 | 268 |
| line-height | 12 | 40 |
| margin | 91 | 268 |
| font-family | 3 | 3 |
| z-index | 18 | 43 |
| transition | 88 | 127 |
| height | 70 | 191 |
| padding | 133 | 188 |
| gap | 21 | 164 |
| font-weight | 10 | 155 |
| letter-spacing | 11 | 33 |
| border-radius | 39 | 217 |
| box-shadow | 77 | 115 |
| animation | 47 | 72 |
| durasi (ms) | 38 | 245 |
| warna (semua bentuk) | 376 | 719 |
| style= di app.js | 123 baris | 157 |
| variabel CSS didefinisikan | 57 | 110 |
| atom jarak | 50 | 837 |
| atom sudut | 31 | 232 |
| atom huruf | 38 | 268 |

"Atom" = shorthand dipecah jadi nilai tunggal (`padding:8px 12px` → 8px dan 12px). Itu angka yang dibandingkan dengan skala token nanti.

Warna: 253 hex unik, 118 rgba unik, 5 hsl; 279 warna dasar berbeda jika alfa diabaikan. Pemakaian per berkas: app.css 384, index.html 1, app.js 334.

268 dari 376 nilai warna hanya dipakai sekali. Itu tanda nilai ditulis di tempat, bukan diambil dari palet.

## Ukuran huruf

| Nilai | Pemakaian |
|---|---|
| 12px | 65 |
| 12.5px | 34 |
| 14px | 33 |
| 13px | 24 |
| 11.5px | 19 |
| 13.5px | 11 |
| 17px | 7 |
| 10.5px | 6 |
| 26px | 6 |
| 14.5px | 5 |
| 15px | 5 |
| 24px | 5 |
| 19px | 4 |
| 18px | 4 |
| 16px | 4 |
| 20px | 4 |
| 11px | 4 |
| 10px | 2 |
| 25px | 2 |
| 21px | 2 |
| 9px | 2 |
| 30px | 2 |
| 23px | 2 |
| 34px | 2 |
| calc(var(--sz)*.44) | 1 |
| 42px | 1 |
| clamp(13px,4.2vw,16px) | 1 |
| clamp(12.5px,3.8vw,14px) | 1 |
| 46px | 1 |
| 22px | 1 |
| 32px | 1 |
| 36px | 1 |
| clamp(11.5px,3.2vw,14px) | 1 |
| clamp(14px,4.9vw,20px) | 1 |
| 15.5px | 1 |
| 38px | 1 |
| 8px | 1 |
| clamp(22px,7vw,28px) | 1 |

## Jarak (padding, margin, gap)

| Nilai | Pemakaian |
|---|---|
| 10px | 114 |
| 12px | 109 |
| 8px | 105 |
| 6px | 103 |
| 14px | 68 |
| 2px | 68 |
| 4px | 59 |
| 16px | 38 |
| 5px | 21 |
| 3px | 19 |
| 7px | 17 |
| 18px | 17 |
| 9px | 15 |
| 1px | 11 |
| 11px | 8 |
| 13px | 8 |
| 20px | 5 |
| -16px | 5 |
| 26px | 3 |
| 15px | 3 |
| 50px | 3 |
| -12px | 3 |
| -2px | 3 |
| 40px | 2 |
| -5px | 2 |
| -18px | 2 |
| -3px | 2 |
| -4.5px | 2 |
| max(10px,env(safe-area-inset-top)) | 1 |
| 148px | 1 |
| max(14px,env(safe-area-inset-bottom)) | 1 |
| max(16px,env(safe-area-inset-bottom)) | 1 |
| max(20px,env(safe-area-inset-bottom)) | 1 |
| max(22px,env(safe-area-inset-bottom)) | 1 |
| max(26px,env(safe-area-inset-bottom)) | 1 |
| 24px | 1 |
| calc(50% | 1 |
| - | 1 |
| 44px) | 1 |
| 22px | 1 |
| -22px | 1 |
| -26px | 1 |
| -10px | 1 |
| 38px | 1 |
| -105px | 1 |
| -95px | 1 |
| -165px | 1 |
| -35% | 1 |
| -4px | 1 |
| 3.5px | 1 |

## Sudut (border-radius)

| Nilai | Pemakaian |
|---|---|
| 99px | 65 |
| 50% | 35 |
| 14px | 15 |
| var(--r-2xl) | 12 |
| var(--r-xl) | 11 |
| var(--r-lg) | 9 |
| 12px | 7 |
| 8px | 7 |
| 38px | 6 |
| 16px | 6 |
| 18px | 6 |
| 3px | 6 |
| 22px | 5 |
| 20px | 5 |
| var(--r-md) | 5 |
| 30px | 4 |
| 24px | 4 |
| 6px | 3 |
| 2px | 3 |
| 10px | 3 |
| 34px | 2 |
| 31px | 2 |
| 999px | 2 |
| 15px | 2 |
| 13px | 1 |
| 26px | 1 |
| 27px | 1 |
| var(--r) | 1 |
| var(--inner,10px) | 1 |
| 1px | 1 |
| 7px | 1 |

## Ketebalan, tinggi baris, jarak huruf, z-index

- **font-weight** (10): 650×46, 600×40, 700×36, 750×16, 500×8, 800×5, 550×1, 720×1, 780×1, 900×1
- **line-height** (12): 1×8, 1.35×7, 1.15×5, 1.45×4, 1.2×3, 1.1×3, 1.4×3, 0×2, 1.05×2, 23px×1, 15px×1, 1.3×1
- **letter-spacing** (11): -.02em×15, -.01em×4, -.03em×4, .14em×2, .08em×2, .2em×1, .01em×1, .06em×1, .3px×1, .02em×1, 0em×1
- **z-index** (18): 1×9, 0×5, 3×5, -1×4, 2×3, 20×2, 60×2, 70×2, 80×2, 6×1, 30×1, 35×1, 39×1, 40×1, 95×1, 300×1, calc(var(--i) + 1)×1, -2×1

## Durasi gerak (ms)

| ms | Pemakaian | Contoh lokasi |
|---|---|---|
| 15 | 2 | app.css:246, app.css:246 |
| 80 | 2 | app.css:883, app.css:889 |
| 100 | 1 | app.css:335 |
| 120 | 5 | app.css:292, app.css:881, app.css:881, app.css:905 … +1 |
| 140 | 1 | app.css:274 |
| 150 | 3 | app.css:445, app.css:773, app.css:775 |
| 160 | 10 | app.css:323, app.css:334, app.css:328, app.css:330 … +6 |
| 180 | 1 | app.css:32 |
| 200 | 31 | app.css:41, app.css:65, app.css:406, app.css:460 … +27 |
| 220 | 9 | app.css:335, app.css:836, app.css:841, app.css:849 … +5 |
| 240 | 2 | app.css:704, app.css:722 |
| 250 | 6 | app.css:292, app.css:305, app.css:510, app.css:602 … +2 |
| 260 | 1 | app.css:832 |
| 300 | 26 | app.css:83, app.css:246, app.css:246, app.css:298 … +22 |
| 320 | 4 | app.css:725, app.css:846, app.css:1186, app.css:1194 |
| 350 | 16 | app.css:41, app.css:89, app.css:483, app.css:516 … +12 |
| 400 | 29 | app.css:122, app.css:689, app.css:700, app.css:922 … +25 |
| 420 | 9 | app.css:254, app.css:841, app.css:842, app.css:844 … +5 |
| 450 | 12 | app.css:83, app.css:298, app.css:305, app.css:470 … +8 |
| 460 | 2 | app.css:241, app.css:848 |
| 480 | 2 | app.css:244, app.css:244 |
| 500 | 22 | app.css:223, app.css:318, app.css:318, app.css:318 … +18 |
| 550 | 4 | app.css:332, app.css:1333, app.css:346, app.css:346 |
| 600 | 16 | app.css:47, app.css:198, app.css:582, app.css:222 … +12 |
| 620 | 1 | app.css:1075 |
| 650 | 1 | app.css:201 |
| 700 | 1 | app.css:1114 |
| 750 | 1 | app.css:1109 |
| 800 | 6 | app.css:425, app.css:452, app.css:810, app.css:819 … +2 |
| 900 | 1 | app.css:520 |
| 1000 | 3 | app.css:376, app.css:377, app.css:1070 |
| 1500 | 6 | app.css:671, app.css:1099, app.css:1100, app.css:1101 … +2 |
| 1600 | 2 | app.css:17, app.css:157 |
| 2300 | 1 | app.css:356 |
| 3600 | 1 | app.css:1082 |
| 5000 | 1 | app.css:273 |
| 6000 | 3 | app.css:673, app.css:1018, app.css:1081 |
| 28000 | 1 | app.css:1112 |

## Bayangan (box-shadow) terbanyak

| Nilai | Pemakaian | Lokasi |
|---|---|---|
| `none` | 9 | app.css:455, app.css:498, app.css:765 … +6 |
| `inset 0 0 0 1px var(--line2)` | 9 | app.css:497, app.css:537, app.css:661 … +6 |
| `inset 0 0 0 2px var(--acc)` | 6 | app.css:697, app.css:714, app.css:749 … +3 |
| `inset 0 0 0 1px var(--line)` | 4 | app.css:571, app.css:962, app.css:1078 … +1 |
| `inset 0 0 0 1px rgba(255,255,255,.08)` | 3 | app.css:306, app.css:905, app.css:928 |
| `inset 0 1px 0 rgba(255,255,255,.09),inset 0 0 0 1px rgba(255,255,255,.06)` | 3 | app.css:1289, app.css:1427, app.css:1442 |
| `0 0 8px var(--acc)` | 2 | app.css:37, app.css:39 |
| `0 12px 28px -10px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.26),inset 0 0 0 1px rgba(` | 2 | app.css:274, app.css:285 |
| `inset 0 1px 0 rgba(255,255,255,.3),inset 0 0 0 1.5px rgba(255,255,255,.2)` | 2 | app.css:277, app.css:288 |
| `0 0 0 2px var(--s2)` | 2 | app.css:355, app.css:935 |
| `0 0 10px color-mix(in srgb,var(--c) 45%,transparent)` | 2 | app.css:475, app.css:480 |
| `0 -1px 0 var(--line2),0 -20px 50px rgba(0,0,0,.5)` | 2 | app.css:703, app.css:866 |
| `0 0 0 2px var(--s1),0 0 0 4px #fff` | 2 | app.css:930, app.css:952 |
| `inset 0 0 0 1.5px var(--acc)` | 2 | app.css:1174, app.css:1407 |
| `inset 0 1px 0 var(--glass-hi),inset 0 0 0 1px var(--glass-ln)` | 2 | app.css:1265, app.css:1280 |

## Warna terbanyak

| Warna | Pemakaian | Contoh lokasi |
|---|---|---|
| `#FFFFFF` | 29 | app.css:135, app.css:189, app.css:190, app.css:191 … +25 |
| `#A8F552` | 22 | app.css:5, app.css:50, app.css:188, app.css:934 … +18 |
| `#FF6B6B` | 11 | app.css:6, app.css:170, app.css:808, app.css:882 … +7 |
| `rgba(255,255,255,.06)` | 11 | app.css:1289, app.css:1301, app.css:1303, app.css:1304 … +7 |
| `#000000` | 10 | app.css:134, app.css:283, app.css:283, app.css:283 … +6 |
| `rgba(255,255,255,.08)` | 9 | app.css:247, app.css:256, app.css:306, app.css:905 … +5 |
| `#FB923C` | 9 | app.css:882, app.css:884, app.css:892, app.js:96 … +5 |
| `#FBBF24` | 9 | app.css:934, app.js:96, app.js:104, app.js:104 … +5 |
| `#38BDF8` | 9 | app.css:934, app.js:96, app.js:104, app.js:104 … +5 |
| `#A78BFA` | 8 | app.css:934, app.js:96, app.js:104, app.js:104 … +4 |
| `#0B0B0D` | 7 | app.css:3, app.css:48, app.css:364, app.css:1022 … +3 |
| `rgba(0,0,0,.35)` | 7 | app.css:202, app.css:207, app.css:243, app.css:256 … +3 |
| `rgba(255,255,255,.05)` | 7 | app.css:622, app.css:1270, app.css:1364, app.css:1369 … +3 |
| `rgba(255,255,255,.09)` | 7 | app.css:1289, app.css:1290, app.css:1306, app.css:1307 … +3 |
| `rgba(255,255,255,.26)` | 6 | app.css:124, app.css:202, app.css:243, app.css:274 … +2 |
| `rgba(255,255,255,.15)` | 6 | app.css:124, app.css:202, app.css:243, app.css:274 … +2 |
| `rgba(255,255,255,.14)` | 6 | app.css:125, app.css:889, app.css:952, app.css:1256 … +2 |
| `rgba(0,0,0,.6)` | 6 | app.css:247, app.css:256, app.css:274, app.css:285 … +2 |
| `rgba(255,255,255,.12)` | 6 | app.css:364, app.css:1266, app.css:1281, app.css:1286 … +2 |
| `rgba(255,255,255,.45)` | 6 | app.css:888, app.css:1282, app.js:264, app.js:265 … +2 |
| `#F472B6` | 6 | app.css:934, app.js:96, app.js:104, app.js:104 … +2 |
| `rgba(255,255,255,.07)` | 5 | app.css:3, app.css:1295, app.css:1306, app.css:1307 … +1 |
| `rgba(0,0,0,.5)` | 5 | app.css:124, app.css:243, app.css:703, app.css:734 … +1 |
| `rgba(255,255,255,.16)` | 5 | app.css:125, app.css:190, app.css:374, app.css:1260 … +1 |
| `rgba(255,255,255,.2)` | 5 | app.css:207, app.css:277, app.css:288, app.css:1286 … +1 |
| `rgba(0,0,0,.4)` | 5 | app.css:247, app.css:386, app.css:915, app.css:1273 … +1 |
| `rgba(255,255,255,.03)` | 5 | app.css:407, app.css:461, app.css:474, app.css:1259 … +1 |
| `hsl(var(--hh)` | 5 | app.css:913, app.css:913, app.css:914, app.css:914 … +1 |
| `#F87171` | 5 | app.css:934, app.css:934, app.js:96, app.js:416 … +1 |
| `#2DD4BF` | 5 | app.css:934, app.js:96, app.js:104, app.js:104 … +1 |
| `#3B82F6` | 5 | app.js:96, app.js:104, app.js:104, app.js:266 … +1 |
| `#71717A` | 5 | app.js:104, app.js:104, app.js:104, app.js:104 … +1 |
| `#0B1400` | 4 | app.css:5, app.js:259, app.js:334, app.js:334 |
| `rgba(168,245,82,.12)` | 4 | app.css:169, app.css:347, app.css:515, app.css:577 |
| `rgba(255,255,255,.3)` | 4 | app.css:190, app.css:191, app.css:277, app.css:288 |
| `rgba(0,0,0,.55)` | 4 | app.css:341, app.css:347, app.css:446, app.css:702 |
| `rgba(0,0,0,.45)` | 4 | app.css:735, app.css:1050, app.css:1259, app.css:1311 |
| `#1B1030` | 4 | app.css:1092, app.js:264, app.js:265, app.js:282 |
| `#FDA4AF` | 4 | app.css:1092, app.css:1125, app.css:1125, app.js:257 |
| `#86EFAC` | 4 | app.css:1092, app.css:1125, app.js:257, app.js:287 |

## `style="` di app.js per fungsi

| Fungsi | Jumlah | Baris |
|---|---|---|
| `anFlowBlk` | 11 | 1927, 1928, 1929, 1930, 1931, 1932 |
| `paretoBlk` | 8 | 2067, 2068, 2069, 2070 |
| `VIEWS.set` | 8 | 2275, 2285, 2287, 2288, 2295, 2296 |
| `catDash` | 6 | 2215, 2218, 2219, 2220, 2223 |
| `purDash` | 6 | 2240, 2241, 2243, 2244 |
| `colorField` | 5 | 124, 125, 126, 128 |
| `VIEWS.an` | 5 | 2016, 2018, 2023, 2024 |
| `recDash` | 5 | 2186, 2187, 2189, 2191 |
| `groupDash` | 5 | 2200, 2201, 2202 |
| `VIEWS.manage` | 5 | 2251, 2262, 2263 |
| `koleksiHTML` | 4 | 346, 347, 353, 355 |
| `cswFront` | 4 | 1230, 1232 |
| `usageSlider` | 4 | 2126, 2129, 2131 |
| `accdHTML` | 4 | 2657, 2658, 2661, 2664 |
| `formHTML` | 4 | 2744, 2758, 2763, 2765 |
| `blkCards` | 3 | 1328, 1331, 1333 |
| `mutBody` | 3 | 1713, 1737 |
| `subPop` | 3 | 2355 |
| `payHTML` | 3 | 2580, 2581, 2583 |
| `backupHTML` | 3 | 2829, 2830 |
| `mountSig` | 3 | 2915, 2916 |
| `pwaRow` | 3 | 3457, 3460 |
| `catIconX` | 2 | 87, 88 |
| `cardHTML` | 2 | 969 |
| `limitBlock` | 2 | 1019, 1025 |
| `wgRow` | 2 | 1349 |
| `blkWallets` | 2 | 1357, 1359 |
| `VIEWS.mut` | 2 | 1784, 1787 |
| `donut` | 2 | 1882, 1887 |
| `cardDash` | 2 | 2162, 2163 |
| `xferHTML` | 2 | 2602, 2604 |
| `gestHTML` | 2 | 2630, 2638 |
| `insList` | 2 | 2670, 2671 |
| `subRow` | 2 | 2726 |
| `rescue` | 2 | 3379 |
| `shapeIconC` | 1 | 72 |
| `accIcon` | 1 | 155 |
| `IC` | 1 | 170 |
| `mkChip` | 1 | 288 |
| `mascotArt` | 1 | 299 |
| `mountWatcher` | 1 | 703 |
| `blkActions` | 1 | 1006 |
| `wlDetailHTML` | 1 | 1049 |
| `blkStack` | 1 | 1059 |
| `blkBudget` | 1 | 1398 |
| `budMeter` | 1 | 1635 |
| `kcRow` | 1 | 1653 |
| `accChip` | 1 | 1682 |
| `anCenterB` | 1 | 1894 |
| `cardList` | 1 | 2171 |
| `renderSheet` | 1 | 2366 |
| `goalBar` | 1 | 2472 |
| `cardChips` | 1 | 2566 |
| `linkedRow` | 1 | 2571 |
| `psel` | 1 | 2694 |
| `psOpen` | 1 | 2708 |
| `psPick` | 1 | 2717 |
| `subPal` | 1 | 2727 |
| `subEditor` | 1 | 2728 |
| `stampSVG` | 1 | 3006 |
| `xCheer` | 1 | 3038 |

## Variabel CSS yang sudah ada

`--bg`×1 · `--s1`×1 · `--s2`×1 · `--s3`×1 · `--s4`×1 · `--line`×1 · `--line2`×1 · `--tx`×1 · `--tx2`×1 · `--mute`×1 · `--acc`×1 · `--acc-ink`×1 · `--accC`×1 · `--onAccC`×1 · `--neg`×1 · `--negC`×1 · `--warn`×1 · `--warnC`×1 · `--r-sm`×1 · `--r-md`×1 · `--r-lg`×1 · `--r-xl`×1 · `--r-2xl`×1 · `--spring`×1 · `--emph`×1 · `--sans`×1 · `--cb`×7 · `--cf`×8 · `--lip`×1 · `--st`×1 · `--ch`×1 · `--p1`×5 · `--p2`×5 · `--bk`×5 · `--ln`×5 · `--ink`×6 · `--nc`×5 · `--dot`×5 · `--c`×2 · `--g`×1 · `--h`×2 · `--wc`×3 · `--kh`×3 · `--fill-slab`×2 · `--fill-on`×2 · `--pane-edge`×1 · `--signal`×1 · `--sig-c`×1 · `--hh`×1 · `--ss`×1 · `--ll`×1 · `--card`×1 · `--font-ui`×1 · `--glass`×1 · `--glass-hi`×1 · `--glass-ln`×1 · `--tint`×4

### Jenis `style="`

- Dinamis (memuat `${…}`, mis. warna dompet, lebar bar): 77
- Statis (bisa langsung jadi kelas/token): 80

Statis yang paling sering:

- `style="display:block"` ×6
- `style="margin-top:12px"` ×5
- `style="font-size:26px"` ×4
- `style="margin-top:8px"` ×3
- `style="margin-top:6px"` ×3
- `style="margin-top:10px"` ×3
- `style="margin-bottom:12px"` ×3
- `style="padding:0 16px"` ×2
- `style="margin-top:20px"` ×2
- `style="margin-bottom:10px"` ×2
- `style="grid-template-columns:1fr"` ×2
- `style="display:block;margin-top:6px"` ×2

Sebagian besar statis adalah margin satu-kali (margin-top 2/4/6/8/10/12/18/20px). Itu jarak antarblok yang seharusnya diatur oleh wadahnya (gap), bukan oleh tiap anak.
