/* Fase 1 — pindahkan style="" statis di app.js ke kelas utilitas atau token.
   - Deklarasi yang ada utilitasnya (display:block, margin-top/-bottom, margin:0, flex:1, grid 1 kolom) → kelas u-*.
     Utilitas memakai !important supaya urutan kekuatannya sama dengan style="" yang digantikan.
   - Sisanya tetap di style="" tetapi nilainya memakai token (aturan pembulatan sama dengan token-mod.js).
   - style="" yang berisi ${...} (nilai dari data, mis. warna dompet) tidak disentuh.
   - style yang ditulis di dalam string JS bersyarat ('style="..."') hanya ditokenkan, tidak dipindah ke kelas.
   Menulis app.js dan gaya.json. Pemakaian: node docs/redesign/fase1/alat/gaya-mod.js [--dry] */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../../..'), JS = path.join(ROOT, 'app.js');
const DRY = process.argv.includes('--dry');
const FS = [[11, '--fs-1'], [12, '--fs-2'], [13, '--fs-3'], [14, '--fs-4'], [16, '--fs-5'], [20, '--fs-6'], [24, '--fs-7'], [32, '--fs-8'], [42, '--fs-9']];
const SP = [[2, '05'], [4, '1'], [8, '2'], [12, '3'], [16, '4'], [20, '5'], [24, '6'], [32, '8'], [40, '10'], [48, '12']];
const COLORTOK = { '#A8F552': '--acc', '#FF6B6B': '--neg', '#8B8B95': '--mute', '#F4F4F6': '--tx' };
const nearest = (scale, v, tieUp) => { let best = null, bd = 1e9; for (const s of scale) { const d = Math.abs(s[0] - v); if (d < bd - 1e-9 || (Math.abs(d - bd) < 1e-9 && tieUp)) { bd = d; best = s } } return best };
const px = s => { const m = String(s).match(/^(-?\d*\.?\d+)px$/); return m ? parseFloat(m[1]) : null };
const spTok = (atom, tieUp) => { const v = px(atom); if (v == null) return atom; const a = Math.abs(v); if (a === 0) return '0'; if (a <= 1 || a > 48) return atom; const [, n] = nearest(SP, a, tieUp); return v < 0 ? `calc(-1 * var(--sp-${n}))` : `var(--sp-${n})` };
const spSuf = (atom, tieUp) => { const v = px(atom); if (v == null || v <= 0 || v > 48) return v === 0 ? '0' : null; return nearest(SP, v, tieUp)[1] };

const log = { kelas: {}, token: {}, tetap: 0, dinamis: 0 };
const bump = (o, k) => o[k] = (o[k] || 0) + 1;

function decls(s) { return s.split(';').map(d => d.trim()).filter(Boolean).map(d => { const i = d.indexOf(':'); return [d.slice(0, i).trim(), d.slice(i + 1).trim()] }) }
function utilFor(p, v) {
  if (p === 'display' && v === 'block') return 'u-blk';
  if (p === 'flex' && v === '1') return 'u-f1';
  if (p === 'grid-template-columns' && v === '1fr') return 'u-g1';
  if (p === 'margin' && v === '0') return 'u-m0';
  if (p === 'margin-top' || p === 'margin-bottom') { const s = spSuf(v, false); if (s) return `u-m${p[7]}-${s}` }
  return null;
}
function tokVal(p, v) {
  let o = v;
  o = o.replace(/#[0-9a-fA-F]{6}\b/g, c => COLORTOK[c.toUpperCase()] ? `var(${COLORTOK[c.toUpperCase()]})` : c);
  if (p === 'font-size') o = o.replace(/^(\d*\.?\d+)px$/, (m, n) => +n < 10 ? m : `var(${nearest(FS, +n, true)[1]})`);
  else if (/^(padding|margin)(-(top|right|bottom|left))?$|^(row-|column-)?gap$/.test(p)) o = o.replace(/-?\d*\.?\d+px/g, a => spTok(a, p.startsWith('padding')));
  else if (p === 'height' && px(v) != null && px(v) <= 48) o = spTok(v, true);
  return o;
}

let src = fs.readFileSync(JS, 'utf8');
/* cari tag pembuka yang punya style="..." statis */
const TAG = /<([a-zA-Z][\w-]*)((?:[^<>`]|\$\{[^}]*\})*?)\s(?<![\w-])style="([^"]*)"((?:[^<>`]|\$\{[^}]*\})*?)>/g;
src = src.replace(TAG, (whole, tag, before, style, after, off) => {
  if (/\$\{/.test(style)) { log.dinamis++; return whole }
  const ds = decls(style); const cls = [], rest = [];
  for (const [p, v] of ds) { const u = utilFor(p, v); if (u) { cls.push(u); bump(log.kelas, u) } else { const t = tokVal(p, v); if (t !== v) bump(log.token, `${p}:${v} → ${t}`); else log.tetap++; rest.push(`${p}:${t}`) } }
  let b = before, a = after;
  if (cls.length) {
    const re = /(\sclass=")([^"]*)"/;
    if (re.test(b)) b = b.replace(re, (m, k, c) => `${k}${c} ${cls.join(' ')}"`);
    else if (re.test(a)) a = a.replace(re, (m, k, c) => `${k}${c} ${cls.join(' ')}"`);
    else b = b + ` class="${cls.join(' ')}"`;
  }
  const st = rest.length ? ` style="${rest.join(';')}"` : '';
  return `<${tag}${b}${st}${a}>`;
});
/* style di dalam string JS bersyarat, mis. ${x?'style="font-size:17px" ':''} */
src = src.replace(/'style="([^"$]*)"/g, (m, style) => { const ds = decls(style); const out = ds.map(([p, v]) => { const t = tokVal(p, v); if (t !== v) bump(log.token, `${p}:${v} → ${t}`); return `${p}:${t}` }).join(';'); return `'style="${out}"` });

const util = Object.keys(log.kelas).sort();
console.log(JSON.stringify(log, null, 1));
if (!DRY) { fs.writeFileSync(JS, src); fs.writeFileSync(path.join(__dirname, '..', 'gaya.json'), JSON.stringify(log, null, 1)) }
