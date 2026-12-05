/* Fase 0.3 — performa.
   1) Lighthouse (seluler bawaan: layar Moto G Power, CPU 4× lebih lambat, jaringan 4G lambat), 3× per skenario, ambil median:
      - "pertama": profil kosong (onboarding),
      - "ulang": profil berisi data contoh dan service worker sudah terpasang (seperti pemakaian harian).
   2) CPU saat diam 10 detik di Beranda: animasi latar normal vs "kurangi gerak".
   3) Waktu ganti halaman lewat bilah bawah, CPU diperlambat 4×.
   Pemakaian: LH=<folder>/node_modules/.bin/lighthouse NODE_PATH=$(npm root -g) node docs/redesign/fase0/alat/performa.js docs/redesign/fase0/sebelum
   Catatan: di kontainer ini WebGL berjalan di CPU (SwiftShader), jadi angka animasi latar lebih berat daripada di HP yang punya GPU. Pakai untuk membandingkan sebelum/sesudah, bukan angka mutlak. */
const fs=require('fs'),path=require('path'),os=require('os'),{execFileSync,spawn}=require('child_process');const {chromium}=require('playwright');
const L=require('./layar.js');const OUT=path.resolve(process.argv[2]||path.join(__dirname,'../sebelum'));fs.mkdirSync(OUT,{recursive:true});
const CHROME=chromium.executablePath(),LH=process.env.LH||'lighthouse',PORT=8765,URL=`http://127.0.0.1:${PORT}/index.html`;
const med=a=>{a=a.filter(x=>x!=null).sort((x,y)=>x-y);return a.length?a[Math.floor(a.length/2)]:null};
function lh(profile,tag,i){const out=path.join(os.tmpdir(),`lh-${tag}-${i}.json`);
  const flags=['--headless=new','--no-sandbox','--disable-gpu',profile?`--user-data-dir=${profile}`:''].filter(Boolean).join(' ');
  try{execFileSync(LH,[URL,'--quiet','--output=json',`--output-path=${out}`,`--chrome-flags=${flags}`,'--only-categories=performance,accessibility,best-practices',...(profile?['--disable-storage-reset']:[])],{env:{...process.env,CHROME_PATH:CHROME},stdio:'pipe',timeout:180000})}catch(e){return{err:String(e.stderr||e.message).slice(0,300)}}
  const j=JSON.parse(fs.readFileSync(out,'utf8')),a=j.audits,c=j.categories;
  return{perf:Math.round(c.performance.score*100),a11y:Math.round(c.accessibility.score*100),bp:Math.round(c['best-practices'].score*100),
    fcp:Math.round(a['first-contentful-paint'].numericValue),lcp:Math.round(a['largest-contentful-paint'].numericValue),tbt:Math.round(a['total-blocking-time'].numericValue),
    cls:+a['cumulative-layout-shift'].numericValue.toFixed(3),si:Math.round(a['speed-index'].numericValue),bytes:a['total-byte-weight'].numericValue,
    a11yFail:Object.values(a).filter(x=>x.score===0&&j.categories.accessibility.auditRefs.some(r=>r.id===x.id&&r.weight>0)).map(x=>x.id)}}
(async()=>{
  const srv=spawn('python3',['-m','http.server',String(PORT),'--bind','127.0.0.1'],{cwd:L.ROOT,stdio:'ignore'});await new Promise(r=>setTimeout(r,800));
  const R={lighthouse:{},idle:{},nav:{}};
  try{
    /* profil berisi data contoh + service worker */
    const prof=fs.mkdtempSync(path.join(os.tmpdir(),'lhprof-'));
    {const ctx=await chromium.launchPersistentContext(prof,{headless:true});const p=await ctx.newPage();await p.goto(URL);await p.waitForTimeout(800);
     await p.evaluate(()=>{S=normalize(makeSample());S.settings.onboarded=true;S.settings.demo=false;S.settings.demoHide=true;recalc();persist();render()});
     await p.reload();await p.waitForTimeout(2500);await ctx.close()}
    for(const [tag,profile] of [['pertama',null],['ulang',prof]]){const runs=[];for(let i=0;i<3;i++)runs.push(lh(profile,tag,i));
      const ok=runs.filter(r=>!r.err);R.lighthouse[tag]={runs,median:ok.length?Object.fromEntries(['perf','a11y','bp','fcp','lcp','tbt','cls','si','bytes'].map(k=>[k,med(ok.map(r=>r[k]))])):null,a11yFail:ok[0]&&ok[0].a11yFail,err:runs.find(r=>r.err)}}
    /* CPU saat diam */
    const b=await chromium.launch();
    for(const motion of ['no-preference','reduce']){
      const ctx=await b.newContext({viewport:{width:390,height:844},reducedMotion:motion,serviceWorkers:'block'});const p=await ctx.newPage();await p.addInitScript(L.FIXDATE);
      await p.goto(URL);await p.waitForTimeout(500);await p.evaluate(L.DATA.contoh);await p.waitForTimeout(2500);
      const cdp=await ctx.newCDPSession(p);await cdp.send('Performance.enable');
      const m0=Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));
      const f0=await p.evaluate(()=>new Promise(r=>{let n=0;const t=performance.now();(function f(){n++;if(performance.now()-t<10000)requestAnimationFrame(f);else r(n)})()}));
      const m1=Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));
      R.idle[motion]={detik:10,cpuMsPerDetik:Math.round((m1.TaskDuration-m0.TaskDuration)*100),scriptMsPerDetik:Math.round((m1.ScriptDuration-m0.ScriptDuration)*100),
        layoutMsPerDetik:Math.round((m1.LayoutDuration-m0.LayoutDuration)*100),styleMsPerDetik:Math.round((m1.RecalcStyleDuration-m0.RecalcStyleDuration)*100),frames:f0,
        bgAktif:await p.evaluate(()=>{const c=document.getElementById('bg');return !!(c&&c.classList.contains('on'))})};
      await ctx.close()}
    /* waktu ganti halaman, CPU 4× lebih lambat */
    {const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage();await p.addInitScript(L.FIXDATE);
     await p.goto(URL);await p.waitForTimeout(500);await p.evaluate(L.DATA.contoh);await p.waitForTimeout(1500);
     const cdp=await ctx.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
     for(const v of ['mut','an','manage','set','home']){const t=[];for(let i=0;i<3;i++){
        if(i){await p.click('#dock [data-action=nav][data-arg='+(v==='home'?'set':'home')+']');await p.waitForTimeout(900)}
        t.push(await p.evaluate(v=>new Promise(r=>{const b=document.querySelector('#dock [data-action=nav][data-arg='+v+']'),t0=performance.now();b.click();requestAnimationFrame(()=>requestAnimationFrame(()=>r(Math.round(performance.now()-t0))))}),v));await p.waitForTimeout(900)}
       R.nav[v]=med(t)}
     await ctx.close()}
    await b.close();
  }finally{srv.kill()}
  fs.writeFileSync(path.join(OUT,'performa.json'),JSON.stringify(R,null,1));
  console.log(JSON.stringify({lh:Object.fromEntries(Object.entries(R.lighthouse).map(([k,v])=>[k,v.median||v.err])),a11yFail:R.lighthouse.ulang&&R.lighthouse.ulang.a11yFail,idle:R.idle,nav:R.nav},null,1));
})();
