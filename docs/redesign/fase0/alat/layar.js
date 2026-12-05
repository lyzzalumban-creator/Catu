/* Bersama untuk semua alat Fase 0: buka aplikasi dengan tanggal terkunci, isi data, lalu buka satu layar.
   Halaman dibuka dengan mengetuk bilah bawah (seperti jari). Sheet dibuka lewat fungsi aplikasi,
   karena yang diukur di sini isi sheet-nya; jumlah ketukan menuju sheet diukur terpisah di tugas.js. */
const path=require('path');
const ROOT=path.resolve(__dirname,'../../../..');
/* Disajikan lewat http lokal, bukan file://, supaya cek versi (fetch app.css/app.js) jalan seperti di HP. Service worker diblokir agar tiap ukur memakai berkas terbaru. */
const BASES={};
function serve(root){root=root||ROOT;if(BASES[root])return Promise.resolve(BASES[root]);const http=require('http'),fs=require('fs');
  const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json','.ico':'image/x-icon'};
  const srv=http.createServer((q,r)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';const fp=path.join(root,f);
    if(!fp.startsWith(root)||!fs.existsSync(fp)||fs.statSync(fp).isDirectory()){r.writeHead(404);return r.end()}
    r.writeHead(200,{'Content-Type':T[path.extname(fp)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(fp).pipe(r)});
  return new Promise(ok=>srv.listen(0,'127.0.0.1',()=>{srv.unref();BASES[root]=`http://127.0.0.1:${srv.address().port}/`;ok(BASES[root])}))}
const FIXDATE=`(()=>{const R=Date,f=new R(2026,11,5,10,0,0).getTime();class FD extends R{constructor(...a){if(a.length===0)super(f);else super(...a)}static now(){return f}}window.Date=FD})();`;
const SIZES=[['320',320,568,1],['390',390,844,1],['430',430,932,1],['390-zoom200',195,422,2]];
const SAVE='[data-action=fsave],[data-action=p-save],[data-action=x-save],[data-action=g-save],[data-action=fsaveform],[data-action=bk-copy],[data-action=bk-apply]';
/* data: contoh = makeSample(); kosong = sama dengan hasil tombol "Mulai dari nol" (1 kelompok, tanpa dompet/transaksi) */
const MIRIP=JSON.stringify(require('../../../kelola/alat/data-tiruan.js').mine());
const DATA={
  /* mirip = tiruan screenshot pengguna (14 dompet, BCA dkk., total 44.039.000); tanpa transaksi */
  mirip:`(()=>{const o=${MIRIP};o.cats=defaultCats();S=normalize(o);S.settings.onboarded=true;S.settings.demo=false;S.settings.demoHide=true;S.settings.sigOn=false;recalc();ui.view='home';render();scrollTo(0,0)})()`,
  contoh:`(()=>{S=normalize(makeSample());S.settings.onboarded=true;S.settings.demo=false;S.settings.demoHide=true;S.settings.sigOn=false;recalc();ui.view='home';render();scrollTo(0,0)})()`,
  kosong:`(()=>{const s=normalize({groups:[{id:'g0',name:'Kas & Bank'}],wallets:[],pools:[],cards:[],cats:defaultCats(),tx:[]});s.settings.onboarded=true;s.settings.sigOn=false;S=s;recalc();ui.view='home';render();scrollTo(0,0)})()`,
};
const card=`(S.cards[0]||{}).id`, wal=`(S.wallets[0]||{}).id`;
const SCREENS=[
  {id:'beranda',label:'Beranda',nav:'home'},
  {id:'transaksi',label:'Transaksi',nav:'mut'},
  {id:'analitik',label:'Analitik',nav:'an'},
  {id:'kelola',label:'Kelola',nav:'manage'},
  {id:'atur',label:'Atur',nav:'set'},
  {id:'catat-1',label:'Catat (langkah 1)',sheet:`openNew()`},
  {id:'catat-3',label:'Catat (langkah akhir)',sheet:`openNew({type:'exp'});ui.flow.cat=(S.cats.find(c=>c.type!=='inc')||S.cats[0]).id;ui.flow.step=3;ui.amt.expr='45000';renderSheet();updateAmt()`},
  {id:'bayar-kartu',label:'Bayar kartu',sheet:`openPay(${card})`,need:'card'},
  {id:'transfer',label:'Transfer',sheet:`openXfer()`,need:'wallets2'},
  {id:'gestun',label:'Gestun',sheet:`openGest(${card})`,need:'card'},
  {id:'detail-dompet',label:'Detail dompet',sheet:`ui.accd={id:${wal}};ui.sheet='accd';renderSheet()`,need:'wallet'},
  {id:'detail-kartu',label:'Detail kartu',sheet:`ui.accd={id:${card}};ui.sheet='accd';renderSheet()`,need:'card'},
  {id:'form-dompet',label:'Form kelola (dompet)',sheet:`openForm('wallet')`},
  {id:'form-kartu',label:'Form kelola (kartu)',sheet:`openForm('card')`},
  {id:'cadangan',label:'Cadangan (ekspor)',sheet:`ui.backup={mode:'export'};ui.sheet='backup';renderSheet()`},
];
async function open(browser,{w,h,dpr,data='contoh',screen,init,root,motion}){
  const base=await serve(root);const ctx=await browser.newContext({viewport:{width:w,height:h},deviceScaleFactor:dpr,serviceWorkers:'block',reducedMotion:motion||'no-preference'});const p=await ctx.newPage();const _c=p.close.bind(p);p.close=async()=>{await _c();await ctx.close()};
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
  await p.addInitScript(FIXDATE);if(init)await p.addInitScript(init);
  await p.goto(base+'index.html');await p.waitForTimeout(400);
  await p.evaluate(DATA[data]);await p.waitForTimeout(250);
  let ok=true;
  if(screen){
    if(screen.nav){if(screen.nav!=='home'){const sel=`#dock [data-action=nav][data-arg=${screen.nav}]`;/* di zoom 200% tab bisa terdorong keluar layar: klik lewat DOM */try{await p.click(sel,{timeout:3000})}catch(e){await p.evaluate(s=>document.querySelector(s).click(),sel)}await p.waitForTimeout(700)}}
    else{
      const need={card:'S.cards.length>0',wallet:'S.wallets.length>0',wallets2:'S.wallets.length>1'}[screen.need]||'true';
      ok=await p.evaluate(`${need}`);
      if(ok){await p.evaluate(`(()=>{${screen.sheet}})()`);await p.waitForTimeout(700)}
    }
    await p.evaluate(()=>{scrollTo(0,0);const pn=document.getElementById('panel');if(pn)pn.scrollTop=0});await p.waitForTimeout(120);
  }
  return{p,errs,ok};
}
module.exports={serve,ROOT,FIXDATE,SIZES,SCREENS,DATA,SAVE,open};
