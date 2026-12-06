/* Fase 1.3 — cek kontras.
   Bagian A (statis): semua pasangan token teks × token latar dari :root app.css. Warna transparan
     (--wash-*, --scrim-*) dihitung di atas latar di bawahnya. Pasangan "dipakai" wajib ≥4,5:1.
   Bagian B (tampilan nyata): di tiap halaman & sheet (data contoh, 390px, juga 320 dan zoom), setiap elemen
     yang punya teks langsung diukur: warna teks × alpha × opacity semua leluhur, di atas latar hasil tumpukan
     background leluhur. Latar gradien/gambar ditandai "perkiraan". Batas 4,5:1 untuk semua ukuran huruf.
     Elemen gambar identitas (kartu kredit, maskot, stempel, tanda tangan) dan kontrol :disabled dilewati
     (WCAG 1.4.3 mengecualikan keduanya: dekorasi/logo dan komponen tidak aktif).
   Bagian C (lint): deklarasi opacity <1 pada aturan teks di app.css (selain :disabled, gambar, animasi).
   Pemakaian: NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/kontras.js <folder keluaran> [ukuran...]
   Keluar dengan kode 1 kalau ada pasangan gagal. */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../../..');
const OUT = path.resolve(process.argv[2] || path.join(__dirname, '..', 'sesudah'));
const SIZES_ARG = process.argv.slice(3);
fs.mkdirSync(OUT, { recursive: true });
const css = fs.readFileSync(path.join(ROOT, 'app.css'), 'utf8');
const rootBlock = (css.match(/:root\s*\{([^}]*)\}/) || [, ''])[1];
const V = Object.fromEntries([...rootBlock.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(m => [m[1], m[2].trim()]));

/* ---------- warna ---------- */
function parse(c) {
  c = c.trim();
  let m = c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (m) { let h = m[1]; if (h.length === 3) h = h.split('').map(x => x + x).join(''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), 1] }
  m = c.match(/^rgba?\(([^)]+)\)$/);
  if (m) { const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1] }
  throw new Error('warna tidak dikenal: ' + c);
}
const over = (fg, bg) => { const a = fg[3]; return [fg[0] * a + bg[0] * (1 - a), fg[1] * a + bg[1] * (1 - a), fg[2] * a + bg[2] * (1 - a), 1] };
const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4) }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]) };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05) };
const hex = c => '#' + c.slice(0, 3).map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
const r2 = x => Math.round(x * 100) / 100;

/* ---------- A: matriks token ---------- */
const TEXT = ['--tx', '--tx2', '--mute', '--acc', '--neg', '--warn', '--onAccC', '--acc-ink'];
const BG_OPAQUE = ['--bg', '--s1', '--s2', '--s3', '--s4', '--accC', '--negC', '--warnC', '--acc'];
const BG = [];
for (const b of BG_OPAQUE) BG.push({ id: b, c: parse(V[b]) });
for (const w of ['--wash-1', '--wash-2', '--wash-3', '--wash-4']) for (const base of ['--bg', '--s2']) BG.push({ id: `${w} di atas ${base}`, c: over(parse(V[w]), parse(V[base])) });
/* pasangan yang memang dipakai (kebijakan Fase 1): teks netral & warna status di semua permukaan gelap; teks pada wadah aksen. */
const DARK = BG.filter(b => !['--accC', '--negC', '--warnC', '--acc'].includes(b.id)).map(b => b.id);
const USED = new Set();
for (const t of ['--tx', '--tx2', '--mute']) for (const b of DARK) USED.add(t + '|' + b);
/* warna status (aksen/merah/kuning) tidak dipakai di atas --wash-4 (keadaan ditekan) */
for (const t of ['--acc', '--neg', '--warn']) for (const b of DARK) if (!b.startsWith('--wash-4')) USED.add(t + '|' + b);
for (const [t, b] of [['--onAccC', '--accC'], ['--acc', '--accC'], ['--tx', '--accC'], ['--neg', '--negC'], ['--tx', '--negC'], ['--warn', '--warnC'], ['--tx', '--warnC'], ['--acc-ink', '--acc']]) USED.add(t + '|' + b);
const matrix = [];
for (const t of TEXT) for (const b of BG) {
  const r = ratio(parse(V[t]), b.c);
  matrix.push({ text: t, bg: b.id, ratio: r2(r), used: USED.has(t + '|' + b.id), pass: r >= 4.5 });
}
const matrixFail = matrix.filter(m => m.used && !m.pass);

/* ---------- C: lint opacity ---------- */
const ART = /(^|[\s,>+~(:])\.(cc|mk|xs|xch|sig|stamp|wl|stk|csw|car|col|holo|eyt|pet|mascot|wanim|shi|nv-goo|fab-goo|mm-goo|goo|aurora|shine|rays|kshine|bw|kg-ill|rl|lg-ticks|dn-w|ws3-bar|dseg)(?![\w])/;
const lint = [];
{
  const noKf = css.replace(/@(-webkit-)?keyframes[^{]*\{(?:[^{}]*\{[^}]*\})*[^}]*\}/g, m => m.replace(/[^\n]/g, ' '));
  const re = /([^{}]+)\{([^{}]*)\}/g; let m;
  while ((m = re.exec(noKf))) {
    const sel = m[1].trim(), body = m[2];
    const o = body.match(/(?:^|;)\s*opacity\s*:\s*(0?\.\d+|0)\s*(;|$)/); if (!o) continue;
    const op = +o[1]; if (op === 0) continue;
    if (/:disabled|\[disabled\]|svg|::?(before|after)|^@/.test(sel) || ART.test(sel)) continue;
    const line = noKf.slice(0, m.index).split('\n').length;
    const colTok = (body.match(/(?:^|;)\s*color\s*:\s*var\((--[\w-]+)\)/) || [])[1] || '(warisan)';
    const fg = parse(V[colTok] || V['--tx2']);
    const worst = Math.min(...['--s1', '--s2', '--s3'].map(b => ratio(over([fg[0], fg[1], fg[2], op], parse(V[b])), parse(V[b]))));
    lint.push({ line, sel: sel.replace(/\s+/g, ' ').slice(0, 80), opacity: op, color: colTok, worst: r2(worst), pass: worst >= 4.5 });
  }
}

/* ---------- B: tampilan nyata ---------- */
/* B dijalankan per layar penuh: (1) kumpulkan elemen teks yang terlihat & paling atas, (2) screenshot dengan semua teks
   disembunyikan → latar asli (termasuk gradien, pseudo-elemen, lapisan saudara), (3) di kanvas, untuk tiap kotak teks
   hitung kontras warna teks (× opacity) terhadap tiap piksel latar; nilai yang dilaporkan = persentil ke-10 (bagian latar
   yang paling menyulitkan, tanpa terpengaruh garis tepi 1px). */
const COLLECT = `(()=>{
  const SKIP='.cc,.mk,.mascot,.stamp,.sig,.wl,.xs,.xch,.car,.csw,.pet,.eyt,.goo,.nv-goo,.fab-goo,.mm-goo,.aurora,.kg-ill,canvas,svg';
  const sheet=!document.getElementById('sheet').hidden;
  const roots=sheet?[document.getElementById('sheet')]:[document.getElementById('view'),document.querySelector('header.top'),document.getElementById('dock')].filter(Boolean);
  const out=[];
  /* elemen tetap/lengket dan semua turunannya (tombol + menempel pada dock tetapi berada di luar kotak dock) */
  const isFix=x=>{for(let y=x;y&&y!==document.body;y=y.parentElement){const p=getComputedStyle(y).position;if(p==='fixed'||p==='sticky')return true}return false};
  const FIX=[...document.querySelectorAll('body *')].filter(x=>{if(x.contains(document.getElementById('panel'))||x.id==='sheet')return false;if(sheet&&!x.closest('#sheet'))return false; /* sheet terbuka: header & dock di belakangnya tidak menutupi apa pun */const r=x.getBoundingClientRect();if(!r.width||!r.height||r.width*r.height>=innerWidth*innerHeight*.5)return false;if(getComputedStyle(x).visibility==='hidden'||+getComputedStyle(x).opacity===0)return false;return isFix(x)}).map(x=>({el:x,r:x.getBoundingClientRect()}));
  for(const root of roots)for(const e of root.querySelectorAll('*')){
    const tn=[...e.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim());const txt=tn.map(n=>n.textContent).join('').trim();if(!txt)continue;
    if(!/[\\p{L}\\p{N}]/u.test(txt))continue; /* hanya emoji/simbol: warnanya bukan dari CSS */
    if(e.closest(SKIP)||e.closest(':disabled,[aria-disabled=true],[aria-hidden=true]'))continue;
    const cs=getComputedStyle(e);if(cs.visibility==='hidden')continue;
    const rs=[];for(const n of tn){const rg=document.createRange();rg.selectNodeContents(n);rs.push(...[...rg.getClientRects()].filter(r=>r.width>1&&r.height>1))}
    const r=e.getBoundingClientRect();if(!rs.length||!r.width)continue;
    let op=1;for(let x=e;x;x=x.parentElement)op*=+getComputedStyle(x).opacity;if(op<.05)continue;
    /* hanya yang terlihat di layar dan tidak tertutup elemen lain */
    const q=rs[0];const cx=q.left+q.width/2,cy=q.top+q.height/2;if(cx<0||cy<0||cx>=innerWidth||cy>=innerHeight)continue;
    const hit=document.elementFromPoint(cx,cy);if(!hit||!(e.contains(hit)||hit.contains(e)))continue;
    /* tertutup sebagian oleh elemen tetap/lengket (tombol +, dock, header, pegangan sheet) karena posisi geser: bukan soal warna.
       Diukur dari tumpang-tindih kotak (pointer-events:none tidak terlewat), dilebarkan 12px untuk bayangan/pudar di tepinya. */
    let cov=false;for(const f of FIX){if(f.el.contains(e))continue;for(const b of rs)if(b.left<f.r.right&&b.right>f.r.left&&b.top<f.r.bottom+12&&b.bottom>f.r.top-12)cov=true}
    if(cov)continue;
    const cls=(typeof e.className==='string'&&e.className.trim().split(/\\s+/)[0])||'';
    out.push({k:e.tagName.toLowerCase()+(cls?'.'+cls:''),t:txt.slice(0,28),color:cs.color,op,fs:parseFloat(cs.fontSize),fw:+cs.fontWeight,
      boxes:rs.slice(0,3).map(b=>[b.left,b.top,b.width,b.height])})}
  return out})()`;
const HIDE = '*,*::before,*::after{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;caret-color:transparent!important}';
const MEASURE = `async ([items,url,dpr])=>{
  const img=new Image();img.src=url;await img.decode();
  const cv=document.createElement('canvas');cv.width=img.width;cv.height=img.height;const g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0);
  const c1=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
  const P=s=>{c1.clearRect(0,0,1,1);c1.fillStyle='#000';c1.fillStyle=s;c1.fillRect(0,0,1,1);const d=c1.getImageData(0,0,1,1).data;return[d[0],d[1],d[2],d[3]/255]};
  const L=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
  return items.map(it=>{const f=P(it.color);const a=f[3]*it.op;const rs=[];let bgS=[0,0,0],bn=0;
    for(const [x,y,w,h] of it.boxes){const X=Math.max(0,Math.round((x+1)*dpr)),Y=Math.max(0,Math.round((y+1)*dpr)),W=Math.min(cv.width-X,Math.round((w-2)*dpr)),H=Math.min(cv.height-Y,Math.round((h-2)*dpr));if(W<1||H<1)continue;
      const d=g.getImageData(X,Y,W,H).data;const step=Math.max(1,Math.floor(d.length/4/400));
      for(let i=0;i<d.length/4;i+=step){const b=[d[i*4],d[i*4+1],d[i*4+2]];const fg=[f[0]*a+b[0]*(1-a),f[1]*a+b[1]*(1-a),f[2]*a+b[2]*(1-a)];const x1=L(fg),y1=L(b);rs.push((Math.max(x1,y1)+.05)/(Math.min(x1,y1)+.05));bgS[0]+=b[0];bgS[1]+=b[1];bgS[2]+=b[2];bn++}}
    if(!rs.length)return null;rs.sort((p,q)=>p-q);
    const bg=bgS.map(v=>Math.round(v/bn));
    return{k:it.k,t:it.t,fs:it.fs,fw:it.fw,op:Math.round(it.op*100)/100,ratio:Math.round(rs[Math.floor(rs.length*.1)]*100)/100,med:Math.round(rs[rs.length>>1]*100)/100,
      fg:'rgb('+f.slice(0,3)+(a<1?','+Math.round(a*100)/100:'')+')',bg:'rgb('+bg+')'}}).filter(Boolean)}`;
async function scanPage(p, dpr) {
  const out = [];
  await p.addStyleTag({ content: '*{scroll-behavior:auto!important}' }); /* geser seketika: posisi kotak = posisi di screenshot */
  const sheet = await p.evaluate(() => !document.getElementById('sheet').hidden);
  const H = await p.evaluate(s => s ? (document.getElementById('panel').scrollHeight) : document.documentElement.scrollHeight, sheet);
  const vh = await p.evaluate(() => innerHeight);
  for (let y = 0, k = 0; k < 20; k++, y += Math.round(vh * .8)) {
    await p.evaluate(([s, y]) => { if (s) document.getElementById('panel').scrollTop = y; else scrollTo(0, y) }, [sheet, y]);
    await p.waitForTimeout(120);
    const items = await p.evaluate(COLLECT);
    const st = await p.addStyleTag({ content: HIDE });
    await p.waitForTimeout(60);
    const buf = await p.screenshot({ type: 'png' });
    await st.evaluate(n => n.remove());
    out.push(...await p.evaluate(eval(MEASURE), [items, 'data:image/png;base64,' + buf.toString('base64'), dpr]));
    if (y + vh >= H) break;
  }
  /* satu elemen bisa terlihat di dua potongan: ambil satu per (elemen, teks) */
  const seen = new Map(); for (const r of out) { const k = r.k + '|' + r.t; if (!seen.has(k) || seen.get(k).ratio > r.ratio) seen.set(k, r) }
  return [...seen.values()];
}

(async () => {
  const L = require('../../fase0/alat/layar.js');
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const sizes = L.SIZES.filter(s => !SIZES_ARG.length || SIZES_ARG.includes(s[0]));
  const scan = [];
  for (const [size, w, h, dpr] of sizes) for (const s of L.SCREENS) {
    const { p, ok } = await L.open(b, { w, h, dpr, data: 'contoh', screen: s, motion: 'reduce' });
    if (!ok) { await p.close(); continue }
    const rows = await scanPage(p, dpr);
    for (const r of rows) scan.push({ size, screen: s.id, ...r });
    await p.close();
  }
  await b.close();
  /* gabungkan per (elemen, warna, latar) */
  const groups = {};
  for (const r of scan) { const k = r.k + '|' + r.fg + '|' + r.bg; const g = groups[k] = groups[k] || { k: r.k, fg: r.fg, bg: r.bg, ratio: r.ratio, med: r.med, op: r.op, fs: r.fs, n: 0, where: new Set(), ex: r.t }; g.n++; g.where.add(r.screen + '@' + r.size); if (r.ratio < g.ratio) { g.ratio = r.ratio; g.med = r.med; g.ex = r.t } }
  const G = Object.values(groups).map(g => ({ ...g, where: [...g.where] })).sort((a, b) => a.ratio - b.ratio);
  const fail = G.filter(g => g.ratio < 4.5);
  const res = { matrix, matrixFail, lint, scanCount: scan.length, pairs: G.length, fail, minRatio: G.length ? G[0].ratio : null };
  fs.writeFileSync(path.join(OUT, 'kontras.json'), JSON.stringify(res, null, 1));

  /* laporan */
  let md = '# Laporan kontras\n\nDibuat oleh `alat/kontras.js`. Batas: **4,5:1 untuk semua teks**, termasuk huruf besar.\n\n';
  md += `## A. Pasangan token\n\n${matrix.filter(m => m.used).length} pasangan dipakai, **${matrixFail.length} gagal**.\n\n`;
  md += '| Teks \\ Latar | ' + BG.map(b => '`' + b.id.replace(' di atas ', '/') + '`').join(' | ') + ' |\n|---|' + BG.map(() => '---:').join('|') + '|\n';
  for (const t of TEXT) md += `| \`${t}\` | ` + BG.map(b => { const m = matrix.find(x => x.text === t && x.bg === b.id); return m.used ? (m.pass ? m.ratio : `**✗ ${m.ratio}**`) : `<sub>${m.ratio}</sub>` }).join(' | ') + ' |\n';
  md += '\nAngka kecil = pasangan yang tidak dipakai (boleh gagal, jangan dipakai untuk teks).\n\n';
  md += `## B. Teks di tampilan nyata\n\n${res.scanCount} elemen teks diukur di ${sizes.map(s => s[0]).join(', ')}, ${G.length} kombinasi warna. Rasio terendah: **${res.minRatio}**. `;
  md += `**Gagal: ${fail.length}**. Latar diambil dari piksel layar dengan teks disembunyikan, jadi gradien, pseudo-elemen dan lapisan di belakang ikut terhitung; rasio = persentil ke-10 piksel latar di kotak teks.\n\n`;
  if (fail.length) {
    md += '| Elemen | Contoh teks | Rasio (p10 / median) | Teks | Latar rata-rata | Opacity | Di mana |\n|---|---|---:|---|---|---:|---|\n';
    for (const g of fail) md += `| \`${g.k}\` | ${g.ex.replace(/\|/g, '/')} | ${g.ratio} / ${g.med} | ${g.fg} | ${g.bg} | ${g.op} | ${g.where.slice(0, 4).join(', ')}${g.where.length > 4 ? ', …' : ''} |\n`;
    md += '\n';
  }
  md += `## C. Teks yang diredupkan dengan opacity\n\n${lint.length} aturan, **${lint.filter(l => !l.pass).length} gagal**.\n\n`;
  if (lint.length) { md += '| Baris | Selektor | Opacity | Warna | Rasio terburuk (di --s1..--s3) |\n|---:|---|---:|---|---:|\n'; for (const l of lint) md += `| ${l.line} | \`${l.sel}\` | ${l.opacity} | \`${l.color}\` | ${l.pass ? l.worst : '**✗ ' + l.worst + '**'} |\n` }
  fs.writeFileSync(path.join(OUT, 'KONTRAS.md'), md);
  console.log(`token gagal ${matrixFail.length} · tampilan gagal ${fail.length} · opacity gagal ${lint.filter(l => !l.pass).length} · min ${res.minRatio}`);
  for (const m of matrixFail) console.log('  token', m.text, 'di', m.bg, m.ratio);
  for (const g of fail.slice(0, 50)) console.log('  layar', g.ratio, '/', g.med, g.k, JSON.stringify(g.ex), g.fg, 'di', g.bg, 'op', g.op, g.where.slice(0, 3).join(' '));
  for (const l of lint.filter(l => !l.pass)) console.log('  opacity', l.line, l.sel, l.opacity, l.worst);
  process.exit(matrixFail.length || fail.length || lint.some(l => !l.pass) ? 1 : 0);
})();
