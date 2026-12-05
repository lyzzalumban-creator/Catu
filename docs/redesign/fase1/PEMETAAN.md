# Fase 1 — pemetaan nilai lama → token

Dibuat oleh `alat/token-mod.js` (mengubah `app.css`) lalu `alat/tulis-pemetaan.js` (menulis berkas ini). Nomor baris merujuk ke `app.css` **sebelum** Fase 1 (commit Fase 0).

## Aturan pembulatan

- **Huruf**: ke nilai skala terdekat; kalau tepat di tengah, naik. Di bawah 10px tidak diubah (hanya dipakai hiasan).
- **Jarak**: ke nilai skala terdekat. Padding yang tepat di tengah naik, margin/gap turun. 1px dan di atas 48px tidak diubah. Nilai negatif jadi `calc(-1 * var(--sp-x))`.
- **Sudut**: ke terdekat, tengah naik. `50%` dan ≥50px jadi `--r-full`.
- **Durasi**: hanya durasi pertama di tiap bagian `transition`/`animation`. Yang ≥800ms (animasi latar dan maskot), di bawah 20ms, dan di dalam blok `prefers-reduced-motion` tidak diubah.
- **Warna**: hex yang persis sama dengan token warna lama diganti `var(--…)`. Putih/hitam transparan dibulatkan ke tangga `--wash-*` / `--scrim-*`.
- **Tidak disentuh**: `:root`, `@keyframes` (118 deklarasi), dan aturan ilustrasi/identitas: kartu kredit, maskot, aurora, goo, stempel, kilau (1179 deklarasi). Di aturan itu, `var(--r-*)` lama diganti nilai px lamanya supaya bentuknya tidak berubah saat token sudut didefinisikan ulang.

## Token baru

**Ukuran huruf**: `--fs-1` 11px · `--fs-2` 12px · `--fs-3` 13px · `--fs-4` 14px · `--fs-5` 16px · `--fs-6` 20px · `--fs-7` 24px · `--fs-8` 32px · `--fs-9` 42px

**Jarak (padding, margin, gap)**: `--sp-05` 2px · `--sp-1` 4px · `--sp-2` 8px · `--sp-3` 12px · `--sp-4` 16px · `--sp-5` 20px · `--sp-6` 24px · `--sp-8` 32px · `--sp-10` 40px · `--sp-12` 48px

**Sudut (radius)**: `--r-xs` 4px · `--r-sm` 10px · `--r-md` 16px · `--r-lg` 24px · `--r-xl` 36px · `--r-full` 999px

**Durasi gerak**: `--dur-1` 120ms · `--dur-2` 200ms · `--dur-3` 350ms · `--dur-4` 600ms

**Warna**: `--wash-1` rgba(255,255,255,.04) · `--wash-2` rgba(255,255,255,.07) · `--wash-3` rgba(255,255,255,.12) · `--wash-4` rgba(255,255,255,.16) · `--wash-5` rgba(255,255,255,.26) · `--wash-6` rgba(255,255,255,.45) · `--scrim-1` rgba(0,0,0,.3) · `--scrim-2` rgba(0,0,0,.5) · `--scrim-3` rgba(0,0,0,.8)

**Target sentuh**: `--hit` 44px.

**Warna identitas (tidak diubah, tetap dipakai)**: `--bg` #070A08 · `--s1` #0B0B0D · `--s2` #131316 · `--s3` #1B1B20 · `--s4` #26262C · `--line` rgba(255,255,255,.07) · `--line2` rgba(255,255,255,.13) · `--tx` #F4F4F6 · `--tx2` #C6C6CE · `--mute` #A2A2AC · `--acc` #A8F552 · `--acc-ink` #0B1400 · `--accC` #1E2D0B · `--onAccC` #CFFB9A · `--neg` #FF6B6B · `--negC` #2E1414 · `--warn` #F5B452 · `--warnC` #33250F · `--spring` cubic-bezier(.34,1.5,.64,1) · `--emph` cubic-bezier(.2,0,0,1) · `--sans` "Plus Jakarta Sans","Roboto Flex",Roboto,ui-sans-serif,system-ui,-apple-system,"Segoe UI","Helvetica Neue",Arial,sans-serif

## Ringkasan penggantian

| Jenis | Nilai lama berbeda | Deklarasi diganti |
|---|---:|---:|
| Ukuran huruf | 29 | 211 |
| Jarak (padding, margin, gap) | 43 | 630 |
| Sudut (radius) | 22 | 168 |
| Durasi gerak | 18 | 146 |
| Warna | 32 | 89 |
| **Total** | | **1244** |

## Ukuran huruf

| Nilai lama | Token baru | Jumlah | Contoh lokasi |
|---|---|---:|---|
| `12px` | `--fs-2 (12px)` | 54 | baris 46, 48, 113, 117, … |
| `12.5px` | `--fs-3 (13px)` | 28 | baris 37, 65, 89, 124, … |
| `14px` | `--fs-4 (14px)` | 23 | baris 26, 124, 180, 476, … |
| `13px` | `--fs-3 (13px)` | 22 | baris 65, 77, 78, 96, … |
| `11.5px` | `--fs-2 (12px)` | 18 | baris 123, 512, 545, 561, … |
| `13.5px` | `--fs-4 (14px)` | 11 | baris 81, 499, 680, 806, … |
| `20px` | `--fs-6 (20px)` | 5 | baris 436, 447, 496, 681, … |
| `14.5px` | `--fs-4 (14px)` | 4 | baris 101, 422, 425, 808 |
| `16px` | `--fs-5 (16px)` | 4 | baris 114, 165, 793, 820 |
| `17px` | `--fs-5 (16px)` | 4 | baris 318, 461, 519, 977 |
| `15px` | `--fs-5 (16px)` | 4 | baris 587, 722, 1163, 1258 |
| `11px` | `--fs-1 (11px)` | 4 | baris 661, 1206, 1436, 1452 |
| `24px` | `--fs-7 (24px)` | 4 | baris 784, 958, 1165, 1403 |
| `19px` | `--fs-6 (20px)` | 3 | baris 44, 449, 752 |
| `18px` | `--fs-6 (20px)` | 3 | baris 76, 429, 767 |
| `10.5px` | `--fs-1 (11px)` | 3 | baris 447, 634, 1164 |
| `22px` | `--fs-7 (24px)` | 2 | baris 177, 1394 |
| `26px` | `--fs-7 (24px)` | 2 | baris 455, 881 |
| `21px` | `--fs-6 (20px)` | 2 | baris 540, 581 |
| `34px` | `--fs-8 (32px)` | 2 | baris 984, 1159 |
| `42px` | `--fs-9 (42px)` | 1 | baris 87 |
| `46px` | `--fs-9 (42px)` | 1 | baris 176 |
| `15.5px` | `--fs-5 (16px)` | 1 | baris 760 |
| `38px` | `--fs-9 (42px)` | 1 | baris 768 |
| `23px` | `--fs-7 (24px)` | 1 | baris 788 |
| `25px` | `--fs-7 (24px)` | 1 | baris 790 |
| `30px` | `--fs-8 (32px)` | 1 | baris 1160 |
| `10px` | `--fs-1 (11px)` | 1 | baris 1190 |
| `28px` | `--fs-8 (32px)` | 1 | baris 1394 |

## Jarak (padding, margin, gap)

| Nilai lama | Token baru | Jumlah | Contoh lokasi |
|---|---|---:|---|
| `10px [margin/gap]` | `--sp-2 (8px)` | 53 | baris 42, 75, 91, 174, … |
| `8px [margin/gap]` | `--sp-2 (8px)` | 53 | baris 47, 87, 88, 110, … |
| `6px [margin/gap]` | `--sp-1 (4px)` | 49 | baris 41, 48, 77, 84, … |
| `2px [margin/gap]` | `--sp-05 (2px)` | 42 | baris 121, 175, 179, 430, … |
| `12px [margin/gap]` | `--sp-3 (12px)` | 38 | baris 75, 95, 110, 132, … |
| `10px [padding]` | `--sp-3 (12px)` | 37 | baris 38, 89, 125, 193, … |
| `12px [padding]` | `--sp-3 (12px)` | 37 | baris 41, 78, 111, 125, … |
| `8px [padding]` | `--sp-2 (8px)` | 29 | baris 41, 78, 101, 122, … |
| `4px [margin/gap]` | `--sp-1 (4px)` | 29 | baris 75, 81, 87, 166, … |
| `6px [padding]` | `--sp-2 (8px)` | 29 | baris 80, 96, 163, 305, … |
| `14px [padding]` | `--sp-4 (16px)` | 29 | baris 111, 413, 428, 434, … |
| `14px [margin/gap]` | `--sp-3 (12px)` | 23 | baris 81, 304, 430, 440, … |
| `4px [padding]` | `--sp-1 (4px)` | 21 | baris 129, 132, 179, 520, … |
| `16px [padding]` | `--sp-4 (16px)` | 20 | baris 38, 41, 80, 132, … |
| `3px [margin/gap]` | `--sp-05 (2px)` | 14 | baris 95, 114, 437, 456, … |
| `9px [padding]` | `--sp-2 (8px)` | 13 | baris 117, 182, 509, 510, … |
| `2px [padding]` | `--sp-05 (2px)` | 12 | baris 122, 132, 503, 565, … |
| `18px [padding]` | `--sp-5 (20px)` | 12 | baris 434, 444, 473, 486, … |
| `5px [margin/gap]` | `--sp-1 (4px)` | 10 | baris 450, 488, 558, 587, … |
| `7px [padding]` | `--sp-2 (8px)` | 8 | baris 48, 117, 588, 694, … |
| `7px [margin/gap]` | `--sp-2 (8px)` | 8 | baris 488, 539, 589, 784, … |
| `16px [margin/gap]` | `--sp-4 (16px)` | 7 | baris 121, 185, 317, 444, … |
| `11px [padding]` | `--sp-3 (12px)` | 6 | baris 48, 96, 101, 584, … |
| `5px [padding]` | `--sp-1 (4px)` | 6 | baris 89, 117, 193, 806, … |
| `13px [padding]` | `--sp-3 (12px)` | 6 | baris 101, 305, 486, 674, … |
| `-16px [margin/gap]` | `--sp-4 (16px)` | 5 | baris 41, 91, 132, 572, … |
| `3px [padding]` | `--sp-1 (4px)` | 4 | baris 182, 1190, 1214 |
| `20px [padding]` | `--sp-5 (20px)` | 4 | baris 454, 742, 975 |
| `15px [padding]` | `--sp-4 (16px)` | 3 | baris 473, 808 |
| `-5px [margin/gap]` | `--sp-1 (4px)` | 2 | baris 191, 1423 |
| `40px [padding]` | `--sp-10 (40px)` | 2 | baris 503, 892 |
| `-2px [margin/gap]` | `--sp-05 (2px)` | 2 | baris 505, 881 |
| `18px [margin/gap]` | `--sp-4 (16px)` | 2 | baris 569, 1410 |
| `11px [margin/gap]` | `--sp-3 (12px)` | 2 | baris 705, 923 |
| `22px [padding]` | `--sp-6 (24px)` | 2 | baris 748, 1392 |
| `26px [padding]` | `--sp-6 (24px)` | 2 | baris 879, 1392 |
| `-3px [margin/gap]` | `--sp-05 (2px)` | 2 | baris 1426 |
| `-4.5px [margin/gap]` | `--sp-1 (4px)` | 2 | baris 1427 |
| `26px [margin/gap]` | `--sp-6 (24px)` | 1 | baris 74 |
| `38px [margin/gap]` | `--sp-10 (40px)` | 1 | baris 562 |
| `9px [margin/gap]` | `--sp-2 (8px)` | 1 | baris 711 |
| `-12px [margin/gap]` | `--sp-3 (12px)` | 1 | baris 938 |
| `44px [padding]` | `--sp-12 (48px)` | 1 | baris 1161 |

## Sudut (radius)

| Nilai lama | Token baru | Jumlah | Contoh lokasi |
|---|---|---:|---|
| `99px` | `--r-full` | 55 | baris 48, 78, 89, 97, … |
| `50%` | `--r-full` | 25 | baris 49, 54, 85, 416, … |
| `var(--r-2xl) = 36px` | `--r-xl (36px)` | 10 | baris 716, 742, 748, … |
| `var(--r-xl) = 28px` | `--r-lg (24px)` | 9 | baris 80, 434, 472, 569, … |
| `14px` | `--r-md (16px)` | 9 | baris 419, 486, 656, 722, … |
| `8px` | `--r-sm (10px)` | 7 | baris 96, 97, 98, 923, … |
| `var(--r-lg) = 20px` | `--r-lg (24px)` | 7 | baris 111, 755, 760, 800, … |
| `12px` | `--r-sm (10px)` | 6 | baris 55, 624, 770, 946, … |
| `3px` | `--r-xs (4px)` | 6 | baris 442, 452, 600, 894, … |
| `18px` | `--r-md (16px)` | 5 | baris 319, 584, 783, 1176, … |
| `16px` | `--r-md (16px)` | 5 | baris 459, 788, 809, 819, … |
| `var(--r-md) = 16px` | `--r-md (16px)` | 5 | baris 709, 764, 776, 985, … |
| `2px` | `--r-xs (4px)` | 3 | baris 187, 898, 1482 |
| `10px` | `--r-sm (10px)` | 3 | baris 510, 613, 1460 |
| `20px` | `--r-lg (24px)` | 3 | baris 572, 632, 639 |
| `6px` | `--r-xs (4px)` | 2 | baris 155, 1190 |
| `30px` | `--r-xl (36px)` | 2 | baris 640, 676 |
| `24px` | `--r-lg (24px)` | 2 | baris 674, 781 |
| `27px` | `--r-lg (24px)` | 1 | baris 793 |
| `15px` | `--r-md (16px)` | 1 | baris 918 |
| `7px` | `--r-sm (10px)` | 1 | baris 1234 |
| `999px` | `--r-full` | 1 | baris 1475 |

## Durasi gerak

| Nilai lama | Token baru | Jumlah | Contoh lokasi |
|---|---|---:|---|
| `200ms` | `--dur-2 (200ms)` | 28 | baris 54, 78, 96, 101, … |
| `400ms` | `--dur-3 (350ms)` | 26 | baris 197, 311, 416, 479, … |
| `300ms` | `--dur-3 (350ms)` | 19 | baris 96, 311, 315, 483, … |
| `350ms` | `--dur-3 (350ms)` | 16 | baris 54, 102, 496, 529, … |
| `500ms` | `--dur-4 (600ms)` | 16 | baris 188, 418, 472, 480, … |
| `450ms` | `--dur-3 (350ms)` | 10 | baris 96, 311, 318, 483, … |
| `250ms` | `--dur-2 (200ms)` | 6 | baris 305, 318, 523, 615, … |
| `600ms` | `--dur-4 (600ms)` | 5 | baris 558, 595, 980, 988, … |
| `150ms` | `--dur-1 (120ms)` | 3 | baris 458, 786, 788 |
| `320ms` | `--dur-3 (350ms)` | 3 | baris 738, 1199, 1207 |
| `120ms` | `--dur-1 (120ms)` | 3 | baris 894, 918 |
| `220ms` | `--dur-2 (200ms)` | 2 | baris 717, 734 |
| `240ms` | `--dur-2 (200ms)` | 2 | baris 717, 735 |
| `80ms` | `--dur-1 (120ms)` | 2 | baris 896, 902 |
| `420ms` | `--dur-3 (350ms)` | 2 | baris 1172, 1173 |
| `180ms` | `--dur-2 (200ms)` | 1 | baris 45 |
| `650ms` | `--dur-4 (600ms)` | 1 | baris 214 |
| `160ms` | `--dur-2 (200ms)` | 1 | baris 459 |

## Warna

| Nilai lama | Token baru | Jumlah | Contoh lokasi |
|---|---|---:|---|
| `rgba(255,255,255,.06)` | `--wash-2 (putih 0.07)` | 11 | baris 1302, 1314, 1316, 1317, … |
| `rgba(255,255,255,.08)` | `--wash-2 (putih 0.07)` | 6 | baris 319, 918, 941, 1309, … |
| `rgba(255,255,255,.09)` | `--wash-2 (putih 0.07)` | 6 | baris 1302, 1303, 1319, 1320, … |
| `#FF6B6B` | `--neg` | 5 | baris 183, 821, 895, 897, … |
| `rgba(255,255,255,.03)` | `--wash-1 (putih 0.04)` | 5 | baris 420, 474, 487, 1272, … |
| `rgba(255,255,255,.05)` | `--wash-1 (putih 0.04)` | 5 | baris 635, 1377, 1382, 1419, … |
| `rgba(255,255,255,.12)` | `--wash-3 (putih 0.12)` | 5 | baris 1279, 1294, 1299, 1308, … |
| `rgba(255,255,255,.14)` | `--wash-4 (putih 0.16)` | 4 | baris 902, 965, 1291, 1292 |
| `rgba(255,255,255,.1)` | `--wash-3 (putih 0.12)` | 4 | baris 1314, 1317, 1372, 1378 |
| `rgba(0,0,0,.5)` | `--scrim-2 (hitam 0.5)` | 3 | baris 716, 747, 879 |
| `rgba(0,0,0,.45)` | `--scrim-2 (hitam 0.5)` | 3 | baris 748, 1272, 1324 |
| `rgba(0,0,0,.4)` | `--scrim-2 (hitam 0.5)` | 3 | baris 928, 1286, 1372 |
| `rgba(255,255,255,.07)` | `--wash-2 (putih 0.07)` | 3 | baris 1308, 1319, 1320 |
| `rgba(0,0,0,.25)` | `--scrim-1 (hitam 0.3)` | 2 | baris 155, 156 |
| `rgba(0,0,0,.55)` | `--scrim-2 (hitam 0.5)` | 2 | baris 459, 715 |
| `rgba(0,0,0,.6)` | `--scrim-2 (hitam 0.5)` | 2 | baris 631, 878 |
| `rgba(255,255,255,.45)` | `--wash-6 (putih 0.45)` | 2 | baris 901, 1295 |
| `rgba(255,255,255,.16)` | `--wash-4 (putih 0.16)` | 2 | baris 1273, 1294 |
| `rgba(255,255,255,.22)` | `--wash-5 (putih 0.26)` | 2 | baris 1276, 1288 |
| `rgba(0,0,0,.28)` | `--scrim-1 (hitam 0.3)` | 2 | baris 1308, 1314 |
| `#070A08` | `--bg` | 1 | baris 41 |
| `rgba(0,0,0,.72)` | `--scrim-3 (hitam 0.8)` | 1 | baris 315 |
| `rgba(255,255,255,.04)` | `--wash-1 (putih 0.04)` | 1 | baris 472 |
| `rgba(0,0,0,.9)` | `--scrim-3 (hitam 0.8)` | 1 | baris 629 |
| `rgba(0,0,0,.66)` | `--scrim-3 (hitam 0.8)` | 1 | baris 732 |
| `rgba(255,255,255,.15)` | `--wash-4 (putih 0.16)` | 1 | baris 945 |
| `#a8f552` | `--acc` | 1 | baris 947 |
| `rgba(255,255,255,.025)` | `--wash-1 (putih 0.04)` | 1 | baris 1183 |
| `rgba(255,255,255,.55)` | `--wash-6 (putih 0.45)` | 1 | baris 1276 |
| `rgba(255,255,255,.2)` | `--wash-4 (putih 0.16)` | 1 | baris 1299 |
| `rgba(255,255,255,.18)` | `--wash-4 (putih 0.16)` | 1 | baris 1318 |
| `rgba(255,255,255,.4)` | `--wash-6 (putih 0.45)` | 1 | baris 1321 |

## app.js: `style=""` statis

Dibuat oleh `alat/gaya-mod.js`. `style=""` yang berisi nilai dari data (warna dompet, lebar bar) tidak disentuh.

| Kelas utilitas | Dipakai |
|---|---:|
| `.u-blk` | 9 |
| `.u-mt-1` | 8 |
| `.u-mt-2` | 5 |
| `.u-mt-3` | 5 |
| `.u-mb-3` | 4 |
| `.u-f1` | 3 |
| `.u-m0` | 3 |
| `.u-mt-05` | 2 |
| `.u-mb-2` | 2 |
| `.u-g1` | 2 |
| `.u-mt-5` | 2 |
| `.u-mt-4` | 1 |
| `.u-mb-1` | 1 |

| Nilai lama → token (tetap di `style=""`) | Jumlah |
|---|---:|
| `font-size:26px → var(--fs-7)` | 4 |
| `padding:0 16px → 0 var(--sp-4)` | 3 |
| `font-size:14px → var(--fs-4)` | 3 |
| `padding:16px 0 14px → var(--sp-4) 0 var(--sp-4)` | 2 |
| `gap:8px → var(--sp-2)` | 2 |
| `gap:12px → var(--sp-3)` | 2 |
| `margin:2px 0 12px → var(--sp-05) 0 var(--sp-3)` | 1 |
| `margin:12px 0 0 → var(--sp-3) 0 0` | 1 |
| `margin:6px 16px 0 → var(--sp-1) var(--sp-4) 0` | 1 |
| `height:8px → var(--sp-2)` | 1 |
| `font-size:15px → var(--fs-5)` | 1 |
| `margin:8px 0 0 → var(--sp-2) 0 0` | 1 |
| `margin:6px 0 10px → var(--sp-1) 0 var(--sp-2)` | 1 |
| `font-size:24px → var(--fs-7)` | 1 |
| `margin:12px 0 4px → var(--sp-3) 0 var(--sp-1)` | 1 |
| `margin:0 2px 10px → 0 var(--sp-05) var(--sp-2)` | 1 |
| `font-size:16px → var(--fs-5)` | 1 |
| `font-size:18px → var(--fs-6)` | 1 |
| `font-size:12.5px → var(--fs-3)` | 1 |
| `margin:-4px 0 14px → calc(-1 * var(--sp-1)) 0 var(--sp-3)` | 1 |
| `font-size:17px → var(--fs-5)` | 1 |

## Perubahan dengan tangan

Selain codemod di atas:

| Di mana | Sebelum | Sesudah | Alasan |
|---|---|---|---|
| `:root` | `--mute` #8B8B95 | `--mute` #A2A2AC | Kontras 3,4–4,5:1 di permukaan naik dan baris berwarna; sekarang ≥4,5:1 di semua permukaan yang dipakai. Tetap jelas lebih redup dari `--tx2`. |
| app.css (di luar ilustrasi) | `rgba(168,245,82,a)` dll. (16 tempat) | `color-mix(in srgb,var(--acc) a%,transparent)` (juga `--neg`, `--warn`) | Warna aksen transparan ikut token. |
| Grafik kanvas (app.js) | 22 warna literal, huruf 10,5px | `tok('--…')` dibaca dari CSS, huruf `--fs-1` | Label sumbu `rgba(255,255,255,.42)` → `--mute` (kontras naik). |
| `.bgroup.rng.sub>button`, `.hp-cp`, `.chip.on small`, `.opt.on small`, `.mm small` | teks diredupkan dengan opacity .6–.8 | tanpa opacity | Teks redup lewat opacity turun ke 3,4–3,7:1. |
| `.bt small` (sisa anggaran) | `--mute` | `--tx` | Teks berada di atas gelombang isi anggaran. |
| `.accd-h .accd-t small` (detail dompet) | `--mute` | `--tx` | Latar ikut warna dompet; dompet berwarna terang membuatnya 2,1:1. |
| `.wg-m .lm small` (baris dompet) | `--mute` | `--tx2` | Latar baris diwarnai warna dompet. |
| `hexInk()` | pilih tinta dari kecerahan kasar | pilih tinta dengan rasio kontras WCAG lebih tinggi | Teks di atas warna pilihan pengguna. |
| `.hp-top` (form warna) | kotak warna menyempit ke ±23px di zoom 200%, label "Salin" keluar kotak | baris boleh membungkus | Luap di zoom. |
| `#bk_text` (cadangan) | tanpa label | `aria-label` | axe: label. |
| `.cat` (pilih kategori) | huruf 15,5px | `clamp(--fs-4, 4.2vw, --fs-5)` dan `min-width:0` | Setelah dibulatkan ke 16px, grid kategori meluap 4px di layar 320. |
| `.ibtn` | bisa menyusut | `flex:none` | Di zoom 200% tombol tutup sheet terjepit jadi 18px. |
| `.sh-h h3` (judul sheet) | 19px, tidak bisa menyusut | `clamp(--fs-5, 6.5vw, --fs-6)` (20px di layar biasa, 16px di zoom 200%), `min-width:0` | Judul panjang mendorong tombol keluar panel di zoom 200%. |
| `.grid4` (pilih kategori) | selalu 3 kolom | 3 kolom di layar ≥300px; di bawahnya kolom menyesuaikan (2 kolom di zoom 200%) | Di zoom 200% grid 3 kolom keluar panel. |
| `.hp-pre` (contoh warna) | selalu 10 kolom | 10 kolom di layar ≥300px; di bawahnya kotak ≥24px (5 kolom di zoom 200%) | Di zoom 200% kotak warna 13px, jarak antar-pusat 17px: gagal target-size. |
| Tombol kecil yang berdiri sendiri (`.tbtn`, `.ibtn`, `.eye-s`, `.sync`, `.cbx`, `.wg-add`, `.pbtn`, `.xs-coin`) | area sentuh 30–40px | ≥44px lewat `::before` yang melebar; tampilan tidak berubah | Target sentuh. |
