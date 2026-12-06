# Laporan kontras

Dibuat oleh `alat/kontras.js`. Batas: **4,5:1 untuk semua teks**, termasuk huruf besar.

## A. Pasangan token

80 pasangan dipakai, **0 gagal**.

| Teks \ Latar | `--bg` | `--s1` | `--s2` | `--s3` | `--s4` | `--accC` | `--negC` | `--warnC` | `--acc` | `--wash-1/--bg` | `--wash-1/--s2` | `--wash-2/--bg` | `--wash-2/--s2` | `--wash-3/--bg` | `--wash-3/--s2` | `--wash-4/--bg` | `--wash-4/--s2` |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `--tx` | 18.1 | 17.9 | 16.88 | 15.62 | 13.69 | 13.32 | 15.59 | 13.54 | <sub>1.21</sub> | 16.9 | 15.4 | 15.77 | 14.18 | 13.65 | 12.1 | 11.92 | 10.52 |
| `--tx2` | 11.71 | 11.58 | 10.92 | 10.1 | 8.86 | <sub>8.62</sub> | <sub>10.09</sub> | <sub>8.76</sub> | <sub>1.28</sub> | 10.94 | 9.97 | 10.2 | 9.17 | 8.83 | 7.83 | 7.71 | 6.81 |
| `--mute` | 7.86 | 7.77 | 7.33 | 6.78 | 5.95 | <sub>5.78</sub> | <sub>6.77</sub> | <sub>5.88</sub> | <sub>1.91</sub> | 7.34 | 6.69 | 6.85 | 6.16 | 5.93 | 5.25 | 5.17 | 4.57 |
| `--acc` | 15.01 | 14.84 | 13.99 | 12.95 | 11.35 | 11.04 | <sub>12.92</sub> | <sub>11.22</sub> | <sub>1</sub> | 14.01 | 12.77 | 13.07 | 11.75 | 11.31 | 10.03 | <sub>9.88</sub> | <sub>8.72</sub> |
| `--neg` | 7.17 | 7.09 | 6.68 | 6.18 | 5.42 | <sub>5.27</sub> | 6.17 | <sub>5.36</sub> | <sub>2.09</sub> | 6.69 | 6.1 | 6.24 | 5.61 | 5.4 | 4.79 | <sub>4.72</sub> | <sub>4.17</sub> |
| `--warn` | 10.92 | 10.8 | 10.18 | 9.42 | 8.26 | <sub>8.03</sub> | <sub>9.4</sub> | 8.17 | <sub>1.37</sub> | 10.2 | 9.29 | 9.51 | 8.55 | 8.23 | 7.3 | <sub>7.19</sub> | <sub>6.35</sub> |
| `--onAccC` | <sub>16.97</sub> | <sub>16.78</sub> | <sub>15.82</sub> | <sub>14.64</sub> | <sub>12.84</sub> | 12.48 | <sub>14.61</sub> | <sub>12.69</sub> | <sub>1.13</sub> | <sub>15.84</sub> | <sub>14.44</sub> | <sub>14.78</sub> | <sub>13.29</sub> | <sub>12.79</sub> | <sub>11.34</sub> | <sub>11.17</sub> | <sub>9.86</sub> |
| `--acc-ink` | <sub>1.06</sub> | <sub>1.04</sub> | <sub>1.02</sub> | <sub>1.1</sub> | <sub>1.25</sub> | <sub>1.29</sub> | <sub>1.1</sub> | <sub>1.27</sub> | 14.22 | <sub>1.01</sub> | <sub>1.11</sub> | <sub>1.09</sub> | <sub>1.21</sub> | <sub>1.26</sub> | <sub>1.42</sub> | <sub>1.44</sub> | <sub>1.63</sub> |

Angka kecil = pasangan yang tidak dipakai (boleh gagal, jangan dipakai untuk teks).

## B. Teks di tampilan nyata

1050 elemen teks diukur di 320, 390, 430, 390-zoom200, 364 kombinasi warna. Rasio terendah: **4.75**. **Gagal: 0**. Latar diambil dari piksel layar dengan teks disembunyikan, jadi gradien, pseudo-elemen dan lapisan di belakang ikut terhitung; rasio = persentil ke-10 piksel latar di kotak teks.

## C. Teks yang diredupkan dengan opacity

1 aturan, **0 gagal**.

| Baris | Selektor | Opacity | Warna | Rasio terburuk (di --s1..--s3) |
|---:|---|---:|---|---:|
| 1784 | `.ach.on em` | 0.8 | `(warisan)` | 6.91 |
