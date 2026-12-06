/* Fase 1.5 — Lighthouse kunjungan pertama, sebelum (ref git) vs sesudah, bergantian di mesin yang sama, median N kali.
   Pemakaian: LH=<lighthouse> NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/lh-ab.js <keluaran.json> [ref=HEAD] [N=3] */
const fs=require('fs'),os=require('os'),path=require('path'),{execSync,execFileSync,spawn}=require('child_process');const {chromium}=require('playwright');
const ROOT=path.resolve(__dirname,'../../../..');const OUTF=path.resolve(process.argv[2]||'lh-ab.json'),REF=process.argv[3]||'HEAD',N=+(process.argv[4]||3);
const med=a=>{a=[...a].sort((x,y)=>x-y);return a[Math.floor(a.length/2)]};
(async()=>{const old=fs.mkdtempSync(path.join(os.tmpdir(),'ref-'));execSync(`git archive ${REF} | tar -x -C ${old}`,{cwd:ROOT});
  const srv=[[old,8771],[ROOT,8772]].map(([d,p])=>spawn('python3',['-m','http.server',String(p),'--bind','127.0.0.1'],{cwd:d,stdio:'ignore'}));await new Promise(r=>setTimeout(r,800));
  const R={sebelum:[],sesudah:[]};
  try{for(let i=0;i<N;i++)for(const [nm,port] of (i%2?[['sesudah',8772],['sebelum',8771]]:[['sebelum',8771],['sesudah',8772]])){
    const out=path.join(os.tmpdir(),`lhab-${nm}-${i}.json`);
    execFileSync(process.env.LH||'lighthouse',[`http://127.0.0.1:${port}/index.html`,'--quiet','--output=json',`--output-path=${out}`,'--chrome-flags=--headless=new --no-sandbox --disable-gpu','--only-categories=performance,accessibility'],{env:{...process.env,CHROME_PATH:chromium.executablePath()},stdio:'pipe',timeout:180000});
    const j=JSON.parse(fs.readFileSync(out,'utf8')),a=j.audits;R[nm].push({perf:Math.round(j.categories.performance.score*100),a11y:Math.round(j.categories.accessibility.score*100),fcp:Math.round(a['first-contentful-paint'].numericValue),lcp:Math.round(a['largest-contentful-paint'].numericValue),tbt:Math.round(a['total-blocking-time'].numericValue),bytes:a['total-byte-weight'].numericValue})}}
  finally{srv.forEach(s=>s.kill())}
  const o={ref:REF,N,median:Object.fromEntries(Object.entries(R).map(([k,v])=>[k,Object.fromEntries(['perf','a11y','fcp','lcp','tbt','bytes'].map(x=>[x,med(v.map(r=>r[x]))]))])),semua:R};
  fs.writeFileSync(OUTF,JSON.stringify(o,null,1));console.log(JSON.stringify(o.median));process.exit(0)})();
