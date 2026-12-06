/* Fase 0.3 — hitung ketukan dan jarak geser untuk tugas nyata, dengan klik sungguhan dari Beranda.
   Tiap ketukan: jika target di luar area terlihat (di bawah header/di atas bilah bawah, atau di luar panel sheet), dicatat jarak geser yang dibutuhkan.
   Juga dicatat: target <44px yang harus diketuk, dan bukti tugas berhasil (data berubah).
   Pemakaian: NODE_PATH=$(npm root -g) node docs/redesign/fase0/alat/tugas.js docs/redesign/fase0/sebelum */
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');const L=require('./layar.js');
const OUT=path.resolve(process.argv[2]||path.join(__dirname,'../sebelum'));fs.mkdirSync(OUT,{recursive:true});
async function tap(p,sel,st,why){
  const loc=p.locator(sel).first();
  if(!(await loc.count())){st.fail=`tidak ketemu: ${why} (${sel})`;return false}
  const d=await loc.evaluate(e=>{const pn=document.getElementById('panel');const sc=pn&&pn.contains(e)?pn:null;const r=e.getBoundingClientRect();
    const fixed=e.closest('#dock,header.top,.fabm');const hb=document.querySelector('header.top').getBoundingClientRect().bottom,tb=document.querySelector('#dock .tbar');
    const top=sc?sc.getBoundingClientRect().top:hb,bot=sc?Math.min(innerHeight,sc.getBoundingClientRect().bottom):(tb?tb.getBoundingClientRect().top:innerHeight);
    let dy=0;if(!fixed){if(r.bottom>bot)dy=r.bottom-bot+8;else if(r.top<top)dy=r.top-top-8}
    if(dy){if(sc)sc.scrollTop+=dy;else scrollBy(0,dy)}
    return{dy:Math.round(dy),w:Math.round(r.width),h:Math.round(r.height)}});
  await p.waitForTimeout(120);
  st.taps++;st.scroll+=Math.abs(d.dy);if(d.dy)st.scrolls++;if(Math.min(d.w,d.h)<44)st.small++;
  st.steps.push(`${why}${d.dy?` (geser ${Math.abs(d.dy)}px)`:''}${Math.min(d.w,d.h)<44?` [${d.w}×${d.h}]`:''}`);
  await loc.click();await p.waitForTimeout(700);return true}
const cariSaldo=(SFX,NAME,DATA)=>(
  {id:'cari-saldo'+SFX,label:'Cari saldo '+NAME+' dari Beranda',data:DATA,run:async(p,st)=>{
    const id=await p.evaluate(n=>S.wallets.find(w=>w.name===n).id,NAME);
    /* jika baris dompet tersembunyi dalam kelompok tertutup, ketuk kelompoknya */
    const g=await p.evaluate(id=>{const w=S.wallets.find(x=>x.id===id);return w.g},id);
    let row=p.locator(`#view .wg-m[data-id=${id}], #view [data-id=${id}]`).first();
    if(!(await row.count())||!(await row.isVisible()))await tap(p,`#view [data-action=tg][data-id=${g}]`,st,'buka kelompok');
    row=p.locator(`#view .wg-m[data-id=${id}], #view [data-id=${id}]`).first();
    await p.waitForTimeout(1500); /* tunggu animasi angka selesai */
    const d=await row.evaluate(e=>{const hb=document.querySelector('header.top').getBoundingClientRect().bottom,bot=document.querySelector('#dock .tbar').getBoundingClientRect().top,r=e.getBoundingClientRect();return{y:Math.round(r.top+scrollY),dy:r.bottom>bot?Math.round(r.bottom-bot+8):0,txt:e.textContent.replace(/\s+/g,' ').trim().slice(0,60)}}).catch(()=>null);
    if(!d){st.fail='baris dompet tidak ketemu di Beranda';return}
    st.scroll+=d.dy;if(d.dy)st.scrolls++;st.steps.push(`baca baris "${d.txt}" di y=${d.y}${d.dy?` (geser ${d.dy}px)`:''}`);st.ok=/Rp|\d/.test(d.txt);st.bukti=d}});
const TASKS=[
  {id:'catat-kartu',label:'Catat belanja pakai kartu kredit Rp45.000',data:'contoh',run:async(p,st)=>{
    const before=await p.evaluate(()=>S.tx.length),card=await p.evaluate(()=>S.cards[0].id);
    await tap(p,'#fabBtn',st,'tombol +')&&await tap(p,'[data-action=fab-go][data-arg=exp]',st,'Pengeluaran');
    /* aplikasi mengingat akun terakhir dan langsung ke langkah kategori; kartu dipilih lewat tombol akun di langkah akhir */
    if(!st.fail&&await p.evaluate(()=>ui.flow.step===1))await tap(p,`#panel [data-action=facc][data-id=${card}]`,st,'pilih kartu');
    /* sejak Fase 2 Catat: deret akun di layar kategori; pakai kalau kartunya ada di sana */
    if(!st.fail&&await p.evaluate(c=>ui.flow.acc!==c,card)&&await p.locator(`#panel [data-action=facc2][data-id=${card}]`).count())await tap(p,`#panel [data-action=facc2][data-id=${card}]`,st,'pilih kartu di deret akun');
    if(!st.fail)await tap(p,'#panel [data-action=fcat][data-id=c_belanja]',st,'kategori Belanja');
    if(!st.fail&&await p.locator('[data-action=fsub]').count())await tap(p,'[data-action=fsub]',st,'sub-kategori (pertama)');
    if(!st.fail&&await p.evaluate(c=>ui.flow.acc!==c,card)){await tap(p,'#panel [data-action=fjump][data-arg="1"]',st,'ganti akun (akun terakhir terpilih otomatis)');if(!st.fail)await tap(p,`#panel [data-action=facc][data-id=${card}]`,st,'pilih kartu')}
    for(const k of ['4','5','000'])if(!st.fail)await tap(p,`#panel [data-action=key][data-arg="${k}"]`,st,'angka '+k);
    if(!st.fail)await tap(p,'#panel [data-action=fsave]',st,'Simpan');
    const t=await p.evaluate(b=>{const x=S.tx[S.tx.length-1];return S.tx.length>b?{amt:x.amt,acc:x.acc,cat:x.cat}:null},before);
    st.ok=!!(t&&t.amt===45000&&t.acc===card);st.bukti=t}},
  cariSaldo('','Bank Digital','contoh'),
  cariSaldo('-mirip','BCA','mirip'),
  {id:'bayar-tagihan',label:'Bayar tagihan kartu yang jatuh tempo',data:'contoh',run:async(p,st)=>{
    const tgt=await p.evaluate(()=>{const c=S.cards.map(c=>({id:c.id,n:c.name,d:cardDueAmt(c)})).sort((a,b)=>b.d-a.d)[0];return c});
    const before=await p.evaluate(()=>S.tx.length);
    await tap(p,'#view [data-action=qpay]',st,'tombol Bayar di Beranda');
    if(!st.fail){const cur=await p.evaluate(()=>ui.pay&&ui.pay.card);if(cur!==tgt.id)await tap(p,`#panel [data-action=p-card][data-id=${tgt.id}]`,st,'pilih kartu '+tgt.n)}
    /* ganti kartu mengosongkan nominal: pengguna harus mengetuk chip Tagihan (atau Lunas) */
    if(!st.fail&&!(await p.evaluate(()=>ui.amt.expr)))await tap(p,(await p.locator('#panel [data-action=p-bill]').count())?'#panel [data-action=p-bill]':'#panel [data-action=p-full]',st,'chip Tagihan (nominal kosong setelah ganti kartu)');
    if(!st.fail)await tap(p,'#panel [data-action=p-save]',st,'Bayar');
    const t=await p.evaluate(b=>S.tx.length>b?S.tx[S.tx.length-1]:null,before);
    st.ok=!!(t&&Math.round(t.amt)===Math.round(tgt.d));st.bukti={kartu:tgt.n,tagihan:tgt.d,tx:t&&{amt:t.amt,type:t.type}}}},
];
(async()=>{
  const b=await chromium.launch(),res=[];
  for(const [size,w,h,dpr] of L.SIZES)for(const t of TASKS){
    const {p,errs}=await L.open(b,{w,h,dpr,data:t.data,screen:L.SCREENS[0]});
    const st={task:t.id,label:t.label,size,taps:0,scroll:0,scrolls:0,small:0,steps:[],ok:false};
    try{await t.run(p,st)}catch(e){st.fail=String(e.message).split('\n')[0]}
    st.errs=errs;res.push(st);
    if(size==='390')await p.screenshot({path:path.join(OUT,'layar',`tugas-${t.id}-akhir-390.jpg`),type:'jpeg',quality:72});
    await p.close()}
  await b.close();fs.mkdirSync(path.join(OUT,'layar'),{recursive:true});
  fs.writeFileSync(path.join(OUT,'tugas.json'),JSON.stringify(res,null,1));
  for(const r of res)console.log([r.size,r.task,'ketuk',r.taps,'geser',r.scroll+'px/'+r.scrolls+'x','kecil',r.small,'berhasil',r.ok,r.fail||'',r.errs.length?'GALAT '+r.errs[0]:''].join(' | ')+'\n   '+r.steps.join(' → '));
})();
