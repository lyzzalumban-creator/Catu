/* Fase 0.3 — ukur semua halaman dan sheet di 320/390/430 dan zoom 200% (195×422 @2x), data contoh dan kosong.
   Halaman: baris terlihat di layar pertama, posisi baris pertama, jarak geser total, area ketuk <44px, luap horizontal, axe-core.
   Sheet:   tinggi panel, isi yang harus digeser, apakah tombol simpan terlihat tanpa geser, area ketuk, axe-core.
   Pemakaian: NODE_PATH=$(npm root -g):<folder axe>/node_modules node docs/redesign/fase0/alat/ukur.js docs/redesign/fase0/sebelum */
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');const L=require('./layar.js');
const OUT=path.resolve(process.argv[2]||path.join(__dirname,'../sebelum'));fs.mkdirSync(path.join(OUT,'layar'),{recursive:true});
const AXE=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
const ROWSEL='.lrow,.wg-m,.wg-h,.sm-r,.cat-h,.dh3,[data-action=fedit]:not(.kg-h),.setrow,.kd-r,.opt,.pk';
const MEASURE=`((ROWSEL,SAVE)=>{
  const hb=document.querySelector('header.top').getBoundingClientRect().bottom,tb=document.querySelector('#dock .tbar'),
    pn=document.getElementById('panel'),dock=tb&&!pn?tb.getBoundingClientRect().top:innerHeight;
  const root=pn||document.getElementById('view');
  const top=pn?pn.getBoundingClientRect().top:hb,bot=pn?Math.min(innerHeight,pn.getBoundingClientRect().bottom):dock;
  const rows=[...root.querySelectorAll(ROWSEL)].filter(e=>e.offsetParent!==null&&e.getBoundingClientRect().height>0).map(e=>e.getBoundingClientRect());
  const vis=rows.filter(r=>r.top>=top-1&&r.bottom<=bot+1).length;
  const sel='button,a[href],input,select,textarea,[role=switch],[role=tab],[data-action]';
  const pool=[...root.querySelectorAll(sel)].concat(pn?[]:[...document.querySelectorAll('header.top '+sel+',#dock '+sel)]);
  const small={};let nT=0;
  const live=e=>{if(getComputedStyle(e).pointerEvents==='none')return false;for(let x=e;x&&x!==document.body;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||+c.opacity===0||x.hidden||x.getAttribute('aria-hidden')==='true')return false}return true};
  for(const e of new Set(pool)){if(e.offsetParent===null&&getComputedStyle(e).position!=='fixed')continue;if(!live(e))continue;const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;if(e.closest('.ov'))continue;nT++;
    /* area sentuh lewat ::before yang melebar (Fase 1): pakai yang lebih besar */
    const hb=getComputedStyle(e,'::before');let hw=r.width,hh=r.height;if(hb.content!=='none'&&hb.position==='absolute'){const f=v=>parseFloat(v)||0;hw=Math.max(hw,r.width-f(hb.left)-f(hb.right));hh=Math.max(hh,r.height-f(hb.top)-f(hb.bottom))}
    if(hw<44||hh<44){const k=((typeof e.className==='string'&&e.className.split(' ')[0])||e.tagName.toLowerCase())+(e.dataset.action?'['+e.dataset.action+']':'');small[k]=small[k]||{n:0,min:99};small[k].n++;small[k].min=Math.min(small[k].min,Math.round(Math.min(hw,hh)))}}
  const o={vw:innerWidth,vh:innerHeight,targets:nT,smallN:Object.values(small).reduce((a,b)=>a+b.n,0),small,hOverflow:pn?pn.scrollWidth>pn.clientWidth+1:document.documentElement.scrollWidth>innerWidth+1};
  if(pn){const sv=pn.querySelector(SAVE),sr=sv&&sv.getBoundingClientRect();
    Object.assign(o,{kind:'sheet',panelTop:Math.round(pn.getBoundingClientRect().top),panelVisH:Math.round(bot-top),contentH:pn.scrollHeight,scrollNeeded:Math.max(0,pn.scrollHeight-pn.clientHeight),
      saveVisible:sr?(sr.top>=top-1&&sr.bottom<=bot+1):null,saveY:sr?Math.round(sr.top):null,saveScroll:sr?Math.max(0,Math.round(sr.bottom-bot+pn.scrollTop)):null,rows:rows.length,rowsVisible:vis})}
  else Object.assign(o,{kind:'view',headerBottom:Math.round(hb),dockTop:Math.round(dock),contentArea:Math.round(dock-hb),pageH:document.documentElement.scrollHeight,
      scrollTotal:Math.max(0,document.documentElement.scrollHeight-innerHeight),rows:rows.length,firstRowY:rows[0]?Math.round(rows[0].top+scrollY):null,rowsVisible:vis,
      scrollToRow8:rows[7]?Math.max(0,Math.round(rows[7].bottom+scrollY-dock)):null});
  return o})(${JSON.stringify(ROWSEL)},${JSON.stringify(L.SAVE)})`;
(async()=>{
  const b=await chromium.launch(),res=[];let errAll=[];
  for(const [size,w,h,dpr] of L.SIZES)for(const data of ['contoh','kosong'])for(const s of L.SCREENS){
    const {p,errs,ok}=await L.open(b,{w,h,dpr,data,screen:s});
    if(!ok){res.push({size,data,screen:s.id,skip:'tidak tersedia tanpa '+s.need});await p.close();continue}
    const m=await p.evaluate(MEASURE);
    await p.addScriptTag({content:AXE});
    const ax=await p.evaluate(async()=>{const tgt=document.getElementById('sheet').hidden?document.querySelector('#app')||document.body:document.getElementById('sheet');
      const r=await axe.run(tgt,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}});
      const cn=r.passes.find(v=>v.id==='color-contrast');let lo=null;if(cn)for(const n of cn.nodes){const c=n.any[0]&&n.any[0].data&&n.any[0].data.contrastRatio;if(c&&(lo===null||c<lo))lo=c}
      /* target-size yang gagal karena "partially obscured" oleh tombol menempel (sticky/fixed): geser target ke tengah, cek ulang node itu.
         Lolos setelah digeser → dicatat terpisah (geser), bukan dihapus. */
      const geser=[];
      for(const v of r.violations.filter(v=>v.id==='target-size')){
        for(const n of [...v.nodes]){if(!/obscured/.test(n.failureSummary||''))continue;const el=document.querySelector(n.target.join(' '));if(!el)continue;
          el.scrollIntoView({block:'center'});await new Promise(q=>setTimeout(q,60));
          const r2=await axe.run(el,{runOnly:{type:'rule',values:['target-size']}});
          if(!r2.violations.length){geser.push(n.target.join(' '));v.nodes.splice(v.nodes.indexOf(n),1)}}
        const pn=document.getElementById('panel');if(pn)pn.scrollTop=0;scrollTo(0,0)}
      const vs=r.violations.filter(v=>v.nodes.length);
      return{geser,violations:vs.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,ex:v.nodes.slice(0,3).map(n=>n.target.join(' '))})),incomplete:r.incomplete.map(v=>({id:v.id,n:v.nodes.length})),contrastPassNodes:cn?cn.nodes.length:0,contrastMin:lo}});
    res.push({size,data,screen:s.id,label:s.label,...m,axe:ax,errs});errAll.push(...errs.map(e=>size+' '+data+' '+s.id+': '+e));
    const f=`${s.id}-${data}-${size}`;
    if(data==='contoh'||size==='390')await p.screenshot({path:path.join(OUT,'layar',f+'.jpg'),type:'jpeg',quality:72});
    if(data==='contoh'&&size==='390'&&!s.sheet)await p.screenshot({path:path.join(OUT,'layar',f+'-penuh.jpg'),type:'jpeg',quality:60,fullPage:true});
    await p.close();
  }
  await b.close();
  fs.writeFileSync(path.join(OUT,'ukur.json'),JSON.stringify({errs:errAll,res},null,1));
  console.log('galat JS',errAll.length,errAll.slice(0,5));
  for(const r of res){if(r.skip){continue}
    console.log([r.size,r.data,r.screen,r.kind==='view'?`baris ${r.rowsVisible}/${r.rows} y1 ${r.firstRowY} geser ${r.scrollTotal} r8 ${r.scrollToRow8}`:`panel ${r.panelVisH} isi ${r.contentH} geser ${r.scrollNeeded} simpan ${r.saveVisible} (${r.saveScroll})`,'kecil',r.smallN+'/'+r.targets,'axe',r.axe.violations.map(v=>v.id+'×'+v.n).join(',')||'-','min',r.axe.contrastMin,'luap',r.hOverflow].join(' | '))}
})();
