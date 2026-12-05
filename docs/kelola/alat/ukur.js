/* Ukur halaman Kelola: tinggi tiap bagian, baris terlihat di layar pertama, jarak geser ke baris ke-8, area ketuk kecil, axe-core.
   Pemakaian (dari folder repo):
     npm i --no-save --prefix /tmp/axe axe-core@4
     NODE_PATH=$(npm root -g):/tmp/axe/node_modules node docs/kelola/alat/ukur.js docs/kelola/sebelum
   Navigasi meniru jari: ketuk Kelola di bilah bawah, lalu ketuk tab. Tanggal dikunci ke 5 Des 2026. */
const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
const OUT=process.argv[2];fs.mkdirSync(OUT,{recursive:true});
const AXE=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
const FIX=require('./data-tiruan.js');
const FIXDATE=`(()=>{const R=Date,f=new R(2026,11,5,10,0,0).getTime();class FD extends R{constructor(...a){if(a.length===0)super(f);else super(...a)}static now(){return f}}window.Date=FD})();`;
const SIZES=[['320',320,568,1],['390',390,844,1],['430',430,932,1],['390-zoom200',195,422,2]];
const TABS=['wallet','cat','rec','group','pur','card'];
const MEASURE=`(()=>{
  const sec=document.querySelector('#view>section.blk'),hb=document.querySelector('header.top').getBoundingClientRect().bottom,
    tb=document.querySelector('#dock .tbar'),dock=tb?tb.getBoundingClientRect().top:innerHeight;
  const lbl=c=>c.classList.contains('blk-h')?'judul+tombol':c.classList.contains('chips')?'tab (chip)':c.classList.contains('seg2')?'pilih jenis':c.querySelector('#pchart')?'grafik Pareto':c.classList.contains('dsh')||c.classList.contains('kd')?'dasbor':c.querySelector('[data-action=fedit]')||c.querySelector('.empty')?'daftar':(c.className||c.tagName);
  const blocks=[...sec.children].map(c=>{const r=c.getBoundingClientRect();return{k:lbl(c),y:Math.round(r.top+scrollY),h:Math.round(r.height)}}).filter(b=>b.h>0);
  const rows=[...document.querySelectorAll('#view [data-action=fedit]')].filter(e=>e.offsetParent!==null&&!e.classList.contains('kg-h')).map(e=>{const r=e.getBoundingClientRect();return{t:r.top+scrollY,b:r.bottom+scrollY}});
  const vis=rows.filter(r=>r.t>=hb-1&&r.b<=dock+1).length;
  const r8=rows[7],scroll8=r8?Math.max(0,Math.round(r8.b-dock)):null;
  const tg=[...document.querySelectorAll('#view button,#view a,#view input,#view [role=switch],#view canvas,header button,#dock button')].filter(e=>e.offsetParent!==null).map(e=>{const r=e.getBoundingClientRect();return{w:r.width,h:r.height,k:(e.className||e.tagName).toString().split(' ')[0]+(e.dataset.action?'['+e.dataset.action+']':'')}}).filter(x=>x.w<44||x.h<44);
  const small={};tg.forEach(x=>{const k=x.k;small[k]=small[k]||{n:0,min:Math.round(Math.min(x.w,x.h))};small[k].n++;small[k].min=Math.min(small[k].min,Math.round(Math.min(x.w,x.h)))});
  return{vw:innerWidth,vh:innerHeight,headerBottom:Math.round(hb),dockTop:Math.round(dock),contentArea:Math.round(dock-hb),pageH:document.documentElement.scrollHeight,
    blocks,rows:rows.length,firstRowY:rows[0]?Math.round(rows[0].t):null,rowsVisible:vis,scrollToRow8:scroll8,tapsToEditRow8:r8?2:null,smallTargets:small,
    hOverflow:document.documentElement.scrollWidth>innerWidth+1}})()`;
(async()=>{
  const b=await chromium.launch(),res=[],errs=[];
  for(const [name,w,h,dpr] of SIZES)for(const data of ['contoh','mirip'])for(const tab of TABS){
    if(data==='mirip'&&tab!=='wallet')continue;
    const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:dpr});await p.addInitScript(FIXDATE);
    p.on('pageerror',e=>errs.push(name+' '+tab+': '+e.message));
    await p.goto('file://'+path.resolve(__dirname,'../../../index.html'));await p.waitForTimeout(400);
    await p.evaluate(([data,tab,fx])=>{const s=data==='contoh'?makeSample():Object.assign(fx,{cats:defaultCats()});S=normalize(s);S.settings.onboarded=true;S.settings.demo=false;S.settings.demoHide=true;recalc();ui.view='home';ui.mg='wallet';ui.mgSort=false;render();scrollTo(0,0)},[data,tab,data==='mirip'?FIX.mine():null]);
    await p.waitForTimeout(300);
    /* navigasi seperti jari: ketuk Kelola di bilah bawah, lalu ketuk tab */
    await p.click('#dock [data-arg=manage]');await p.waitForTimeout(400);
    if(tab!=='wallet')await p.click('#view [data-action=mgtab][data-arg='+tab+']');
    await p.waitForTimeout(900);await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(100);
    const m=await p.evaluate(MEASURE);
    await p.addScriptTag({content:AXE});
    const ax=await p.evaluate(async()=>{const r=await axe.run(document.querySelector('#view'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}});
      return{violations:r.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,ex:v.nodes.slice(0,3).map(n=>n.target.join(' ')+(n.any[0]&&n.any[0].data&&n.any[0].data.contrastRatio?' (kontras '+n.any[0].data.contrastRatio+')':''))})),incomplete:r.incomplete.map(v=>({id:v.id,n:v.nodes.length}))}});
    res.push({size:name,data,tab,...m,axe:ax});
    if(dpr===1&&(name==='390'||tab==='wallet'))await p.screenshot({path:path.join(OUT,`${tab}-${data}-${name}.png`)});
    if(name==='390-zoom200'&&tab==='wallet')await p.screenshot({path:path.join(OUT,`${tab}-${data}-${name}.png`)});
    await p.close();
  }
  fs.writeFileSync(path.join(OUT,'ukur.json'),JSON.stringify({errs,res},null,1));
  console.log('errs',errs.length,errs.slice(0,3));
  for(const r of res)console.log([r.size,r.data,r.tab,'area',r.contentArea,'baris',r.rows,'terlihat',r.rowsVisible,'geser8',r.scrollToRow8,'pageH',r.pageH,'axe',r.axe.violations.map(v=>v.id+'×'+v.n).join(',')||'-','overflowX',r.hOverflow].join(' | '));
  await b.close()})();
