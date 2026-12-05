// Membandingkan ukur.json dua fase untuk satu layar (bawaan: beranda).
// Pakai: node docs/redesign/fase2/alat/banding-ukur.js <ukur.json sebelum> <ukur.json sesudah> [layar]
const fs = require('fs');
const [a, b, scr = 'beranda'] = process.argv.slice(2);
const rd = (f) => JSON.parse(fs.readFileSync(f, 'utf8')).res.filter((r) => r.screen === scr);
const A = rd(a), B = rd(b);
const F = ['pageH', 'targets', 'smallN', 'hOverflow', 'rows', 'firstRowY', 'rowsVisible', 'scrollToRow8'];
const out = [];
for (const x of B) {
  const y = A.find((r) => r.size === x.size && r.data === x.data) || {};
  const row = { size: x.size, data: x.data };
  for (const k of F) row[k] = [y[k], x[k]];
  row.axe = [(y.axe && y.axe.violations || []).length, (x.axe && x.axe.violations || []).length];
  row.small = x.small;
  out.push(row);
}
console.log(JSON.stringify(out, null, 1));
