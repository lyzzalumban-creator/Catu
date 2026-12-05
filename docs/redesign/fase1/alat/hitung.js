/* Fase 1.5 — hitungan grep sebelum (commit Fase 0) dan sesudah (berkas sekarang).
   Dihitung di app.css (semua aturan, dan di luar aturan ilustrasi/@keyframes) serta app.js.
   Pemakaian: node docs/redesign/fase1/alat/hitung.js [ref, bawaan HEAD] > docs/redesign/fase1/sesudah/hitung.json */
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const ROOT = path.resolve(__dirname, '../../../..'); const REF = process.argv[2] || 'HEAD';
const before = f => execSync(`git show ${REF}:${f}`, { cwd: ROOT, maxBuffer: 1 << 26 }).toString();
const after = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ART = /(^|[\s,>+~(:])\.(cc|mk|xs|xch|sig|stamp|wl|stk|csw|car|col|holo|eyt|pet|mascot|wanim|shi|nv-goo|fab-goo|mm-goo|goo|aurora|shine|rays|kshine|bw|kg-ill)(?![\w])/;
function rules(css) { /* [selektor, isi] tanpa :root dan @keyframes */
  const noKf = css.replace(/@(-webkit-)?keyframes[^{]*\{(?:[^{}]*\{[^}]*\})*[^}]*\}/g, '');
  const out = []; const re = /([^{}]+)\{([^{}]*)\}/g; let m;
  while ((m = re.exec(noKf))) { const sel = m[1].trim().replace(/^.*\}/s, '').trim(); if (/^:root$/.test(sel)) continue; out.push([sel, m[2]]) }
  return out;
}
const decl = (body, re) => [...body.matchAll(re)].map(m => m[1].trim());
function css(src) {
  const all = rules(src), ui = all.filter(([s]) => !ART.test(s));
  const res = {};
  for (const [nm, set] of [['semua', all], ['di luar ilustrasi', ui]]) {
    const fsz = new Set(), sp = new Set(), rad = new Set(), col = new Set(), dur = new Set(); let lit = { huruf: 0, jarak: 0, sudut: 0, warna: 0, durasi: 0 }, tok = 0;
    for (const [, b] of set) {
      for (const v of decl(b, /(?:^|;)\s*font-size\s*:\s*([^;]+)/g)) if (/\d(px|rem|em)/.test(v)) { fsz.add(v); lit.huruf++ }
      for (const v of decl(b, /(?:^|;)\s*(?:padding|margin|gap|row-gap|column-gap)(?:-[a-z-]+)?\s*:\s*([^;]+)/g)) for (const x of v.match(/-?\d*\.?\d+px/g) || []) if (!/^-?[01]px$/.test(x)) { sp.add(x.replace('-', '')); lit.jarak++ }
      for (const v of decl(b, /(?:^|;)\s*border(?:-[a-z]+)*-radius\s*:\s*([^;]+)/g)) for (const x of v.match(/\d*\.?\d+(px|%)/g) || []) if (x !== '0px') { rad.add(x); lit.sudut++ }
      /* definisi token (--x: …, mis. tema lain) bukan literal */
      const bNoVar = b.replace(/(^|;)\s*--[\w-]+\s*:[^;]*/g, '$1');
      for (const x of bNoVar.match(/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/g) || []) { col.add(x.toLowerCase().replace(/\s/g, '')); lit.warna++ }
      for (const v of decl(b, /(?:^|;)\s*(?:transition|animation)(?:-duration)?\s*:\s*([^;]+)/g)) for (const x of v.match(/(^|[\s,])\d*\.?\d+m?s\b/g) || []) { dur.add(x.trim()); lit.durasi++ }
      tok += (b.match(/var\(--(fs|sp|r|dur|wash|scrim|hit|bg|s\d|line2?|tx2?|mute|acc|acc-ink|accC|onAccC|neg|negC|warn|warnC)\b/g) || []).length;
    }
    res[nm] = { aturan: set.length, unik: { huruf: fsz.size, jarak: sp.size, sudut: rad.size, warna: col.size, durasi: dur.size }, literal: lit, pemakaianToken: tok };
  }
  return res;
}
function js(src) {
  const st = src.match(/(?<![\w-])style="[^"]*"/g) || [];
  const stat = st.filter(s => !s.includes('${'));
  return {
    'style=""': st.length, 'style="" statis': stat.length, 'style="" statis dengan px': stat.filter(s => /\d+px/.test(s)).length,
    'kelas utilitas u-*': (src.match(/\bu-(blk|f1|g1|m0|m[tb]-\w+)\b/g) || []).length,
    'warna literal di kanvas': (src.match(/(fillStyle|strokeStyle)\s*=\s*'(#|rgba?\()/g) || []).length,
    'tok() di kanvas': (src.match(/\btok\('--/g) || []).length,
  };
}
const out = { ref: REF, sebelum: { 'app.css': css(before('app.css')), 'app.js': js(before('app.js')) }, sesudah: { 'app.css': css(after('app.css')), 'app.js': js(after('app.js')) } };
console.log(JSON.stringify(out, null, 1));
