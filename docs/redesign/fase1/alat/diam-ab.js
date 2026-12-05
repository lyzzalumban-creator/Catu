/* Fase 1.5 — CPU saat diam, sebelum (ref git) vs sesudah (berkas sekarang), diukur bergantian di mesin yang sama
   supaya beban mesin yang berubah-ubah tidak dikira akibat perubahan kode. 10 detik di Beranda, 390px, data contoh.
   Pemakaian: NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/diam-ab.js <keluaran.json> [ref=HEAD] [ulang=4] */
const fs = require('fs'), os = require('os'), path = require('path'), { execSync } = require('child_process');
const { chromium } = require('playwright'); const L = require('../../fase0/alat/layar.js');
const OUTF = path.resolve(process.argv[2] || 'diam-ab.json'), REF = process.argv[3] || 'HEAD', N = +(process.argv[4] || 4);
const med = a => { a = [...a].sort((x, y) => x - y); return a[Math.floor(a.length / 2)] };
(async () => {
  const old = fs.mkdtempSync(path.join(os.tmpdir(), 'ref-')); execSync(`git archive ${REF} | tar -x -C ${old}`, { cwd: L.ROOT });
  const roots = { sebelum: old, sesudah: L.ROOT };
  const b = await chromium.launch(); const R = {};
  for (let i = 0; i < N; i++) for (const [nm, root] of (i % 2 ? Object.entries(roots).reverse() : Object.entries(roots))) for (const motion of ['no-preference', 'reduce']) {
    const base = await L.serve(root);
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: motion, serviceWorkers: 'block' }); const p = await ctx.newPage(); await p.addInitScript(L.FIXDATE);
    await p.goto(base + 'index.html'); await p.waitForTimeout(500); await p.evaluate(L.DATA.contoh); await p.waitForTimeout(2500);
    const cdp = await ctx.newCDPSession(p); await cdp.send('Performance.enable');
    const g = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value]));
    const m0 = await g(); await p.waitForTimeout(10000); const m1 = await g();
    const k = nm + '|' + motion; (R[k] = R[k] || []).push({ cpu: Math.round((m1.TaskDuration - m0.TaskDuration) * 100), skrip: Math.round((m1.ScriptDuration - m0.ScriptDuration) * 100), gaya: Math.round((m1.RecalcStyleDuration - m0.RecalcStyleDuration) * 100), layout: Math.round((m1.LayoutDuration - m0.LayoutDuration) * 100) });
    await ctx.close();
  }
  await b.close();
  const out = { ref: REF, ulang: N, satuan: 'ms CPU per detik', hasil: Object.fromEntries(Object.entries(R).map(([k, v]) => [k, { median: Object.fromEntries(['cpu', 'skrip', 'gaya', 'layout'].map(x => [x, med(v.map(r => r[x]))])), semua: v.map(r => r.cpu) }])) };
  fs.writeFileSync(OUTF, JSON.stringify(out, null, 1)); console.log(JSON.stringify(out.hasil));
  process.exit(0);
})();
