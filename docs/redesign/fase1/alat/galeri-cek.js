/* Fase 1.4 — cek galeri komponen: screenshot di 320/390/430/zoom 200%, axe-core (WCAG 2.2 AA), luap horizontal,
   dan semua kontrol dengan area sentuh <44px (menghitung ::before yang melebar).
   Pemakaian: NODE_PATH=$(npm root -g):<folder axe>/node_modules node docs/redesign/fase1/alat/galeri-cek.js <folder keluaran> */
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright'); const L = require('../../fase0/alat/layar.js');
const OUT = path.resolve(process.argv[2] || path.join(__dirname, '..', 'sesudah')); fs.mkdirSync(path.join(OUT, 'galeri'), { recursive: true });
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
(async () => {
  const base = await L.serve(); const b = await chromium.launch(); const res = [];
  for (const [size, w, h, dpr] of L.SIZES) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, reducedMotion: 'reduce' }); const p = await ctx.newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()) });
    await p.goto(base + 'docs/redesign/fase1/galeri.html'); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, 'galeri', `galeri-${size}.jpg`), type: 'jpeg', quality: 80, fullPage: true });
    const m = await p.evaluate(() => {
      const small = []; let n = 0;
      for (const e of document.querySelectorAll('button,a[href],input,select,textarea,[role=tab]')) {
        const r = e.getBoundingClientRect(); if (!r.width) continue; n++;
        const hb = getComputedStyle(e, '::before'); let hw = r.width, hh = r.height;
        if (hb.content !== 'none' && hb.position === 'absolute') { const f = v => parseFloat(v) || 0; hw = Math.max(hw, r.width - f(hb.left) - f(hb.right)); hh = Math.max(hh, r.height - f(hb.top) - f(hb.bottom)) }
        if (hw < 44 || hh < 44) small.push({ k: e.className, t: (e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 20), w: Math.round(hw), h: Math.round(hh) })
      }
      return { targets: n, small, hOverflow: document.documentElement.scrollWidth > innerWidth + 1 }
    });
    await p.addScriptTag({ content: AXE });
    const ax = await p.evaluate(async () => { const r = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } }); return r.violations.map(v => ({ id: v.id, n: v.nodes.length, ex: v.nodes.slice(0, 3).map(n => n.target.join(' ')) })) });
    res.push({ size, ...m, axe: ax, errs }); await ctx.close();
  }
  await b.close();
  fs.writeFileSync(path.join(OUT, 'galeri.json'), JSON.stringify(res, null, 1));
  for (const r of res) console.log(r.size, 'kontrol', r.targets, 'kecil', r.small.length, JSON.stringify(r.small), 'luap', r.hOverflow, 'axe', JSON.stringify(r.axe), 'galat', r.errs.length);
  process.exit(0);
})();
