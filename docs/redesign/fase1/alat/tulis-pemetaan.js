// Menulis PEMETAAN.md dari pemetaan.json (hasil token-mod.js) dan blok :root app.css.
// Pakai: node docs/redesign/fase1/alat/tulis-pemetaan.js
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../../..');
const OUT = path.resolve(__dirname, '..');
const p = JSON.parse(fs.readFileSync(path.join(OUT, 'pemetaan.json'), 'utf8'));
const css = fs.readFileSync(path.join(ROOT, 'app.css'), 'utf8');
const rootBlock = (css.match(/:root\s*\{([^}]*)\}/) || [, ''])[1];
const vars = [...rootBlock.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(m => [m[1], m[2].trim()]);

const GRUP = [
  ['huruf', 'Ukuran huruf', /^--fs-/],
  ['jarak', 'Jarak (padding, margin, gap)', /^--sp-/],
  ['sudut', 'Sudut (radius)', /^--r-/],
  ['gerak', 'Durasi gerak', /^--dur-/],
  ['warna', 'Warna', /^--(wash|scrim)-/],
];
const ident = vars.filter(([k]) => !GRUP.some(g => g[2].test(k)) && k !== '--hit');

let md = '# Fase 1 — pemetaan nilai lama → token\n\n';
md += 'Dibuat oleh `alat/token-mod.js` (mengubah `app.css`) lalu `alat/tulis-pemetaan.js` (menulis berkas ini). ';
md += 'Nomor baris merujuk ke `app.css` **sebelum** Fase 1 (commit Fase 0).\n\n';
md += '## Aturan pembulatan\n\n';
md += '- **Huruf**: ke nilai skala terdekat; kalau tepat di tengah, naik. Di bawah 10px tidak diubah (hanya dipakai hiasan).\n';
md += '- **Jarak**: ke nilai skala terdekat. Padding yang tepat di tengah naik, margin/gap turun. 1px dan di atas 48px tidak diubah. Nilai negatif jadi `calc(-1 * var(--sp-x))`.\n';
md += '- **Sudut**: ke terdekat, tengah naik. `50%` dan ≥50px jadi `--r-full`.\n';
md += '- **Durasi**: hanya durasi pertama di tiap bagian `transition`/`animation`. Yang ≥800ms (animasi latar dan maskot), di bawah 20ms, dan di dalam blok `prefers-reduced-motion` tidak diubah.\n';
md += '- **Warna**: hex yang persis sama dengan token warna lama diganti `var(--…)`. Putih/hitam transparan dibulatkan ke tangga `--wash-*` / `--scrim-*`.\n';
md += `- **Tidak disentuh**: \`:root\`, \`@keyframes\` (${p.skipped.kf} deklarasi), dan aturan ilustrasi/identitas: kartu kredit, maskot, aurora, goo, stempel, kilau (${p.skipped.art} deklarasi). Di aturan itu, \`var(--r-*)\` lama diganti nilai px lamanya supaya bentuknya tidak berubah saat token sudut didefinisikan ulang.\n\n`;

md += '## Token baru\n\n';
for (const [kind, judul, re] of GRUP) {
  const vs = vars.filter(([k]) => re.test(k));
  md += `**${judul}**: ` + vs.map(([k, v]) => `\`${k}\` ${v}`).join(' · ') + '\n\n';
}
md += '**Target sentuh**: `--hit` 44px.\n\n';
md += '**Warna identitas (tidak diubah, tetap dipakai)**: ' + ident.map(([k, v]) => `\`${k}\` ${v}`).join(' · ') + '\n\n';

md += '## Ringkasan penggantian\n\n| Jenis | Nilai lama berbeda | Deklarasi diganti |\n|---|---:|---:|\n';
let tot = 0;
for (const [kind, judul] of GRUP) {
  const rs = p.rows.filter(r => r.kind === kind);
  const n = rs.reduce((a, r) => a + r.n, 0); tot += n;
  md += `| ${judul} | ${rs.length} | ${n} |\n`;
}
md += `| **Total** | | **${tot}** |\n\n`;

for (const [kind, judul] of GRUP) {
  const rs = p.rows.filter(r => r.kind === kind).sort((a, b) => b.n - a.n);
  if (!rs.length) continue;
  md += `## ${judul}\n\n| Nilai lama | Token baru | Jumlah | Contoh lokasi |\n|---|---|---:|---|\n`;
  for (const r of rs) {
    const loc = [...new Set(r.loc)].slice(0, 4).map(l => l.replace('app.css:', '')).join(', ');
    md += `| \`${r.from}\` | \`${r.to}\` | ${r.n} | baris ${loc}${r.n > 4 ? ', …' : ''} |\n`;
  }
  md += '\n';
}
/* app.js: style="" statis → utilitas/token (gaya-mod.js) */
const gp = path.join(OUT, 'gaya.json');
if (fs.existsSync(gp)) {
  const g = JSON.parse(fs.readFileSync(gp, 'utf8'));
  md += '## app.js: `style=""` statis\n\nDibuat oleh `alat/gaya-mod.js`. `style=""` yang berisi nilai dari data (warna dompet, lebar bar) tidak disentuh.\n\n';
  md += '| Kelas utilitas | Dipakai |\n|---|---:|\n' + Object.entries(g.kelas).sort((a, b) => b[1] - a[1]).map(([k, n]) => `| \`.${k}\` | ${n} |`).join('\n') + '\n\n';
  md += '| Nilai lama → token (tetap di `style=""`) | Jumlah |\n|---|---:|\n' + Object.entries(g.token).sort((a, b) => b[1] - a[1]).map(([k, n]) => `| \`${k.replace(/\|/g, '/')}\` | ${n} |`).join('\n') + '\n\n';
}
md += `## Perubahan dengan tangan

Selain codemod di atas:

| Di mana | Sebelum | Sesudah | Alasan |
|---|---|---|---|
| \`:root\` | \`--mute\` #8B8B95 | \`--mute\` #A2A2AC | Kontras 3,4–4,5:1 di permukaan naik dan baris berwarna; sekarang ≥4,5:1 di semua permukaan yang dipakai. Tetap jelas lebih redup dari \`--tx2\`. |
| app.css (di luar ilustrasi) | \`rgba(168,245,82,a)\` dll. (16 tempat) | \`color-mix(in srgb,var(--acc) a%,transparent)\` (juga \`--neg\`, \`--warn\`) | Warna aksen transparan ikut token. |
| Grafik kanvas (app.js) | 22 warna literal, huruf 10,5px | \`tok('--…')\` dibaca dari CSS, huruf \`--fs-1\` | Label sumbu \`rgba(255,255,255,.42)\` → \`--mute\` (kontras naik). |
| \`.bgroup.rng.sub>button\`, \`.hp-cp\`, \`.chip.on small\`, \`.opt.on small\`, \`.mm small\` | teks diredupkan dengan opacity .6–.8 | tanpa opacity | Teks redup lewat opacity turun ke 3,4–3,7:1. |
| \`.bt small\` (sisa anggaran) | \`--mute\` | \`--tx\` | Teks berada di atas gelombang isi anggaran. |
| \`.accd-h .accd-t small\` (detail dompet) | \`--mute\` | \`--tx\` | Latar ikut warna dompet; dompet berwarna terang membuatnya 2,1:1. |
| \`.wg-m .lm small\` (baris dompet) | \`--mute\` | \`--tx2\` | Latar baris diwarnai warna dompet. |
| \`hexInk()\` | pilih tinta dari kecerahan kasar | pilih tinta dengan rasio kontras WCAG lebih tinggi | Teks di atas warna pilihan pengguna. |
| \`.hp-top\` (form warna) | kotak warna menyempit ke ±23px di zoom 200%, label "Salin" keluar kotak | baris boleh membungkus | Luap di zoom. |
| \`#bk_text\` (cadangan) | tanpa label | \`aria-label\` | axe: label. |
| \`.cat\` (pilih kategori) | huruf 15,5px | \`clamp(--fs-4, 4.2vw, --fs-5)\` dan \`min-width:0\` | Setelah dibulatkan ke 16px, grid kategori meluap 4px di layar 320. |
| \`.ibtn\` | bisa menyusut | \`flex:none\` | Di zoom 200% tombol tutup sheet terjepit jadi 18px. |
| \`.sh-h h3\` (judul sheet) | 19px, tidak bisa menyusut | \`clamp(--fs-5, 6.5vw, --fs-6)\` (20px di layar biasa, 16px di zoom 200%), \`min-width:0\` | Judul panjang mendorong tombol keluar panel di zoom 200%. |
| \`.grid4\` (pilih kategori) | selalu 3 kolom | 3 kolom di layar ≥300px; di bawahnya kolom menyesuaikan (2 kolom di zoom 200%) | Di zoom 200% grid 3 kolom keluar panel. |
| \`.hp-pre\` (contoh warna) | selalu 10 kolom | 10 kolom di layar ≥300px; di bawahnya kotak ≥24px (5 kolom di zoom 200%) | Di zoom 200% kotak warna 13px, jarak antar-pusat 17px: gagal target-size. |
| Tombol kecil yang berdiri sendiri (\`.tbtn\`, \`.ibtn\`, \`.eye-s\`, \`.sync\`, \`.cbx\`, \`.wg-add\`, \`.pbtn\`, \`.xs-coin\`) | area sentuh 30–40px | ≥44px lewat \`::before\` yang melebar; tampilan tidak berubah | Target sentuh. |
`;
fs.writeFileSync(path.join(OUT, 'PEMETAAN.md'), md);
console.log('PEMETAAN.md ditulis,', tot, 'penggantian');
