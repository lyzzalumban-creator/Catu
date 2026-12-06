/* Fase 0.2 — inventaris komponen dari tampilan nyata (390px, data contoh).
   Untuk setiap elemen yang terlihat: peran (tombol/chip/input/baris/kartu/judul/angka), kelas pertama, dan gaya terhitung.
   Lalu: (a) varian per kelas, (b) kelas berbeda yang tampilannya hampir sama = kandidat digabung.
   Pemakaian: NODE_PATH=$(npm root -g) node docs/redesign/fase0/alat/komponen.js */
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');let out_clusters=[];const L=require('./layar.js');
const OUT=path.resolve(__dirname,'..');
const COLLECT=skipChrome=>`((skipChrome)=>{
  const root=document.getElementById('panel')||document.getElementById('view');
  const scope=[root,document.querySelector('header.top'),document.getElementById('dock')].filter(Boolean);
  const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'};
  const role=e=>{const t=e.tagName,c=e.className&&e.className.baseVal===undefined?e.className:'',rl=e.getAttribute('role');
    if(t==='INPUT'||t==='SELECT'||t==='TEXTAREA')return'input';
    if(rl==='switch')return'switch';
    if(t==='BUTTON'||t==='A'||rl==='button'||rl==='tab'){const r=e.getBoundingClientRect();
      if(/chip|tab|seg|pill|ch\\b/.test(c)||rl==='tab')return'chip/tab';
      if(r.width>220&&r.height>=44&&e.querySelector('b,small,span'))return'baris (tombol)';
      if(r.width<=48&&r.height<=48)return'tombol ikon';return'tombol'}
    if(/^H[1-6]$/.test(t))return'judul';
    const cs=getComputedStyle(e);
    if(/money|amt|bal|sum|total|-v\\b|tot\\b|\\bv\\b/.test(c)&&/\\d/.test(e.textContent)&&e.children.length<=2&&e.textContent.length<24)return'angka uang';
    if(/empty|kosong/.test(c))return'keadaan kosong';
    const r=e.getBoundingClientRect(),bg=cs.backgroundColor!=='rgba(0, 0, 0, 0)'||cs.backgroundImage!=='none',bd=parseFloat(cs.borderTopWidth)>0;
    if((bg||bd)&&parseFloat(cs.borderTopLeftRadius)>=8&&r.width>=200&&r.height>=40)return'kartu/permukaan';
    if(/row|item|\\bli\\b/.test(c)&&r.width>200&&r.height>=36)return'baris';
    return null};
  const out=[];
  for(const s of scope)for(const e of [s,...s.querySelectorAll('*')]){if(!vis(e))continue;if(skipChrome&&s!==root)continue;const k=role(e);if(!k)continue;
    const cs=getComputedStyle(e),r=e.getBoundingClientRect(),cl=(typeof e.className==='string'&&e.className.trim())?e.className.trim().split(/\\s+/)[0]:e.tagName.toLowerCase();
    out.push({role:k,cls:cl,act:e.dataset.action||'',w:Math.round(r.width),h:Math.round(r.height),
      fs:cs.fontSize,fw:cs.fontWeight,rad:cs.borderTopLeftRadius,pad:cs.padding,bg:cs.backgroundColor,bgi:cs.backgroundImage==='none'?'':'grad',col:cs.color,bd:cs.borderTopWidth+' '+cs.borderTopColor,sh:cs.boxShadow==='none'?'':'ada',
      txt:(e.getAttribute('aria-label')||e.textContent||'').trim().replace(/\\s+/g,' ').slice(0,28)})}
  return out})(${skipChrome})`;
(async()=>{
  const b=await chromium.launch(),all=[],errs=[],seen=new Set();
  for(const s of L.SCREENS){const {p,errs:e,ok}=await L.open(b,{w:390,h:844,dpr:1,screen:s});if(!ok){await p.close();continue}
    const els=await p.evaluate(COLLECT(s.id!=='beranda'));(await p.evaluate(()=>[...document.querySelectorAll('[class]')].flatMap(e=>typeof e.className==='string'?e.className.split(/\s+/):[]))).forEach(c=>c&&seen.add(c));els.forEach(x=>x.screen=s.id);all.push(...els);errs.push(...e.map(m=>s.id+': '+m));await p.close()}
  await b.close();
  /* varian per (peran, kelas): tanda gaya tanpa ukuran lebar */
  const sig=x=>[x.fs,x.fw,x.rad,x.bg+x.bgi,x.col,x.bd,x.sh,x.role==='kartu/permukaan'?'':x.h,x.role==='kartu/permukaan'?x.pad:''].join(' | ');
  const by={};for(const x of all){const k=x.role+' · '+x.cls;(by[k]=by[k]||{role:x.role,cls:x.cls,n:0,screens:new Set(),sigs:{},acts:new Set(),ex:x.txt});by[k].n++;by[k].screens.add(x.screen);by[k].sigs[sig(x)]=(by[k].sigs[sig(x)]||0)+1;if(x.act)by[k].acts.add(x.act)}
  const groups=Object.values(by).map(g=>({...g,screens:[...g.screens],acts:[...g.acts].slice(0,6),varian:Object.keys(g.sigs).length,sigs:Object.entries(g.sigs).sort((a,b)=>b[1]-a[1])}));
  /* mirip tanpa alasan: kelas berbeda, peran sama, tinggi beda ≤4px, sudut & ukuran huruf sama atau selisih kecil */
  const main=groups.map(g=>{const s=g.sigs[0][0].split(' | ');return{...g,fs:parseFloat(s[0]),fw:+s[1],rad:parseFloat(s[2]),bg:s[3],h:parseFloat(s[7])||null,pad:s[8]}});
  const pairs=[];for(let i=0;i<main.length;i++)for(let j=i+1;j<main.length;j++){const a=main[i],c=main[j];if(a.role!==c.role)continue;
    const dh=a.h&&c.h?Math.abs(a.h-c.h):0,dfs=Math.abs(a.fs-c.fs),drad=Math.abs(a.rad-c.rad);
    if(dh<=4&&dfs<=1&&drad<=4&&Math.abs(a.fw-c.fw)<=100&&(a.role!=='kartu/permukaan'||a.pad===c.pad||a.bg===c.bg))pairs.push({role:a.role,a:a.cls,b:c.cls,dh,dfs,drad,dfw:Math.abs(a.fw-c.fw),sameBg:a.bg===c.bg})}
  fs.writeFileSync(path.join(OUT,'komponen.json'),JSON.stringify({errs,count:all.length,groups,pairs,raw:all},null,1));
  /* laporan */
  const P=[],p=s=>P.push(s);
  const roles=[...new Set(groups.map(g=>g.role))];
  p('# Fase 0.2 — Inventaris komponen (tampilan nyata)');p('');
  p('Bilah atas dan bilah bawah dihitung sekali saja (dari Beranda). Kelas yang variannya banyak karena data pengguna (warna dompet, tema kartu, contoh warna) ditandai *data*.');p('');
  p(`Diambil dari ${L.SCREENS.length} layar di 390px dengan data contoh: ${all.length} elemen terlihat, dikelompokkan per peran dan kelas. Galat JS selama pengambilan: ${errs.length}.`);p('');
  p('"Varian" = jumlah kombinasi gaya berbeda (ukuran huruf, ketebalan, sudut, latar, warna teks, garis, bayangan, dan tinggi untuk tombol) yang dipakai kelas itu.');p('');
  p('## Ringkasan per peran');p('');p('| Peran | Kelas berbeda | Elemen | Kombinasi gaya | Tinggi (min–maks) | Sudut berbeda | Ukuran huruf berbeda |');p('|---|---|---|---|---|---|---|');
  for(const r of roles){const gs=groups.filter(g=>g.role===r),els=all.filter(x=>x.role===r),hs=els.map(x=>x.h);
    p(`| ${r} | ${gs.length} | ${els.length} | ${new Set(els.map(sig)).size} | ${Math.min(...hs)}–${Math.max(...hs)}px | ${new Set(els.map(x=>x.rad)).size} | ${new Set(els.map(x=>x.fs)).size} |`)}
  p('');
  for(const r of roles){p('## '+r);p('');p('| Kelas | Elemen | Varian | Layar | Gaya utama (huruf · tebal · sudut · tinggi) | Contoh |');p('|---|---|---|---|---|---|');
    for(const g of groups.filter(g=>g.role===r).sort((a,b)=>b.n-a.n)){const s=g.sigs[0][0].split(' | ');
      p(`| \`.${g.cls}\` | ${g.n} | ${g.varian}${['hp-s','cc','wg','wc','lrow','wg-m'].includes(g.cls)&&g.varian>1?' *data*':''} | ${g.screens.length} | ${s[0]} · ${s[1]} · ${s[2]}${s[7]?' · '+s[7]+'px':''} | ${g.ex.replace(/\|/g,'/')} |`)}p('')}
  p('## Mirip tanpa alasan yang jelas');p('');
  p('Kelas berbeda, peran sama, dan tampilannya hampir kembar: tinggi beda ≤4px, ukuran huruf beda ≤1px, sudut beda ≤4px, ketebalan beda ≤100 (untuk kartu: padding atau latar juga sama). Dikelompokkan; tiap kelompok = kandidat satu komponen dengan varian bernama.');p('');
  const par={};const f=x=>par[x]===x?x:(par[x]=f(par[x]));for(const x of pairs){const a=x.role+'|'+x.a,c=x.role+'|'+x.b;par[a]=par[a]||a;par[c]=par[c]||c;par[f(a)]=f(c)}
  const cl={};for(const k in par){const r=f(k);(cl[r]=cl[r]||[]).push(k)}
  p('| Peran | Kelas dalam kelompok | Tinggi | Huruf | Sudut | Tebal |');p('|---|---|---|---|---|---|');
  const rng=a=>{a=a.filter(v=>v!=null&&!isNaN(v));if(!a.length)return'–';const lo=Math.min(...a),hi=Math.max(...a);return lo===hi?String(lo):lo+'–'+hi};
  for(const ks of Object.values(cl).sort((a,b)=>b.length-a.length)){const ms=ks.map(k=>main.find(m=>m.role+'|'+m.cls===k));
    p(`| ${ms[0].role} | ${ms.map(m=>'`.'+m.cls+'`').join(' ')} | ${rng(ms.map(m=>m.h))} | ${rng(ms.map(m=>m.fs))} | ${rng(ms.map(m=>m.rad))} | ${rng(ms.map(m=>m.fw))} |`)}
  out_clusters=Object.values(cl);
  const css=fs.readFileSync(path.resolve(__dirname,'../../../../app.css'),'utf8').replace(/\/\*[\s\S]*?\*\//g,'');
  const defd=new Set((css.match(/\.[a-zA-Z][\w-]*/g)||[]).map(x=>x.slice(1)).filter(x=>!/^\d/.test(x)));
  const unseen=[...defd].filter(c=>!seen.has(c)).sort();
  p('');p('## Kelas CSS yang tidak muncul di 15 layar ini');p('');
  p(`${defd.size} nama kelas ditulis di app.css; ${defd.size-unseen.length} muncul di DOM 15 layar (data contoh, 390px); ${unseen.length} tidak muncul. Yang tidak muncul belum tentu mati: banyak yang hanya tampil saat kondisi tertentu (galat, onboarding, maskot, tab lain, popup). Daftar ini jadi bahan cek di Fase 1, bukan daftar hapus.`);p('');
  p(unseen.map(c=>'`'+c+'`').join(' '));
  fs.writeFileSync(path.join(OUT,'02-komponen.md'),P.join('\n'));
  console.log('elemen',all.length,'kelompok',groups.length,'pasangan mirip',pairs.length,'gugus',out_clusters.length,'galat',errs.length);
  for(const r of roles){const gs=groups.filter(g=>g.role===r);console.log(r,gs.length,'kelas:',gs.sort((a,b)=>b.n-a.n).map(g=>g.cls+'×'+g.n+'/v'+g.varian).join(' '))}
})();
