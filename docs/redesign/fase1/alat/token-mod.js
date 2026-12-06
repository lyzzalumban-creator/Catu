/* Fase 1 — pindahkan nilai literal di app.css ke token.
   Menulis app.css baru dan pemetaan.json (setiap nilai lama → token, jumlah, lokasi).
   Bagian ilustrasi (gambar kartu, maskot, tanda tangan, transfer, goo, latar) dan isi @keyframes TIDAK disentuh: itu identitas.
   Aturan pembulatan ke skala:
     huruf  : ke nilai skala terdekat; seri → ke atas (lebih mudah dibaca).
     jarak  : padding seri → ke atas (ruang sentuh), margin/gap seri → ke bawah (lebih rapat). 1px dan >48px tidak diubah.
     sudut  : ke nilai terdekat; seri → ke atas. 50%, 99px, 999px → --r-full.
     gerak  : hanya durasi pertama tiap transisi/animasi; ≥800ms (gerak latar) tidak diubah.
     warna  : nilai yang sama persis dengan token → var(--token); putih/hitam transparan → tangga --wash-N dan --scrim-N.
   Pemakaian: node docs/redesign/fase1/alat/token-mod.js [--dry] */
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../../../..'),CSS=path.join(ROOT,'app.css');
const DRY=process.argv.includes('--dry');
const T={
  fs:[[11,'--fs-1'],[12,'--fs-2'],[13,'--fs-3'],[14,'--fs-4'],[16,'--fs-5'],[20,'--fs-6'],[24,'--fs-7'],[32,'--fs-8'],[42,'--fs-9']],
  sp:[[2,'--sp-05'],[4,'--sp-1'],[8,'--sp-2'],[12,'--sp-3'],[16,'--sp-4'],[20,'--sp-5'],[24,'--sp-6'],[32,'--sp-8'],[40,'--sp-10'],[48,'--sp-12']],
  r:[[4,'--r-xs'],[10,'--r-sm'],[16,'--r-md'],[24,'--r-lg'],[36,'--r-xl']],
  dur:[[120,'--dur-1'],[200,'--dur-2'],[350,'--dur-3'],[600,'--dur-4']],
};
const WASH=[[.04,'--wash-1'],[.07,'--wash-2'],[.12,'--wash-3'],[.16,'--wash-4'],[.26,'--wash-5'],[.45,'--wash-6']];
const SCRIM=[[.3,'--scrim-1'],[.5,'--scrim-2'],[.8,'--scrim-3']];
/* warna token = nilai :root yang sudah ada (identitas, tidak diubah) */
const COLORTOK={'#070A08':'--bg','#0B0B0D':'--s1','#131316':'--s2','#1B1B20':'--s3','#26262C':'--s4','#F4F4F6':'--tx','#C6C6CE':'--tx2','#8B8B95':'--mute',
  '#A8F552':'--acc','#0B1400':'--acc-ink','#1E2D0B':'--accC','#CFFB9A':'--onAccC','#FF6B6B':'--neg','#2E1414':'--negC','#F5B452':'--warn','#33250F':'--warnC'};
const OLDR={'--r-sm':12,'--r-md':16,'--r-lg':20,'--r-xl':28,'--r-2xl':36};
const ART=/(^|[\s,>+~(:])\.(cc|mk|xs|xch|sig|stamp|wl|stk|csw|car|col|holo|eyt|pet|mascot|wanim|shi|nv-goo|fab-goo|mm-goo|goo|aurora|shine|rays|kshine|bw|kg-ill)(?![\w])/;
const nearest=(scale,v,tieUp)=>{let best=null,bd=1e9;for(const [n,name] of scale){const d=Math.abs(n-v);if(d<bd-1e-9||(Math.abs(d-bd)<1e-9&&tieUp)){bd=d;best=[n,name]}}return best};
const log={};const L=(kind,from,to,loc)=>{const k=kind+'|'+from+'|'+to;(log[k]=log[k]||{kind,from,to,n:0,loc:[]}).n++;if(log[k].loc.length<6)log[k].loc.push(loc)};
const src=fs.readFileSync(CSS,'utf8');
/* telusuri blok: simpan prelude tiap blok supaya tahu selektor & @keyframes */
let out='',i=0,stack=[],line=1,preludeStart=0;
const lineAt=(pos)=>src.slice(0,pos).split('\n').length;
function ctx(){const rm=stack.some(s=>/reduced-motion/.test(s));const kf=stack.some(s=>/^@(-webkit-)?keyframes/.test(s));const sel=stack.length?stack[stack.length-1]:'';return{rm,kf,sel,root:/^:root$/.test(sel.trim())||/:root\s*$/.test(sel.trim())}}
function px(v){const m=String(v).match(/^(-?\d*\.?\d+)px$/);return m?parseFloat(m[1]):null}
function mapLen(kind,prop,atom,loc){
  const v=px(atom);if(v==null)return atom;const neg=v<0,a=Math.abs(v);
  if(kind==='fs'){if(a<10)return atom;const [n,name]=nearest(T.fs,a,true);L('huruf',atom,name+' ('+n+'px)',loc);return`var(${name})`}
  if(kind==='sp'){if(a<=1||a>48)return atom;const tieUp=/^padding/.test(prop);const [n,name]=nearest(T.sp,a,tieUp);L('jarak',atom+(neg?'':'')+' ['+(tieUp?'padding':'margin/gap')+']',name+' ('+n+'px)',loc);return neg?`calc(-1 * var(${name}))`:`var(${name})`}
  if(kind==='r'){if(a===0)return atom;if(a>=50){L('sudut',atom,'--r-full',loc);return'var(--r-full)'}const [n,name]=nearest(T.r,a,true);L('sudut',atom,name+' ('+n+'px)',loc);return`var(${name})`}
  return atom}
function mapValue(prop,val,loc){
  let v=val;
  /* warna */
  v=v.replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|rgba?\([^)]*\)/g,c=>{
    let hex=null;if(c[0]==='#'){let h=c.slice(1).toUpperCase();if(h.length===3)h=h.split('').map(x=>x+x).join('');hex='#'+h}
    if(hex&&COLORTOK[hex]){L('warna',c,COLORTOK[hex],loc);return`var(${COLORTOK[hex]})`}
    const m=c.match(/^rgba\(\s*(255|0)\s*,\s*\1\s*,\s*\1\s*,\s*([\d.]+)\s*\)$/);
    if(m){const a=parseFloat(m[2]);const [n,name]=m[1]==='255'?nearest(WASH,a,true):nearest(SCRIM,a,true);L('warna',c,name+' ('+(m[1]==='255'?'putih':'hitam')+' '+n+')',loc);return`var(${name})`}
    return c});
  /* sudut dari variabel lama */
  if(/^border(-[a-z]+)*-radius$/.test(prop))v=v.replace(/var\((--r-(?:sm|md|lg|xl|2xl))\)/g,(m0,n)=>{const [x,name]=nearest(T.r,OLDR[n],true);L('sudut','var('+n+') = '+OLDR[n]+'px',name+' ('+x+'px)',loc);return`var(${name}~)`}).replace(/~\)/g,')');
  const parts=s=>s.replace(/(-?\d*\.?\d+px)/g,a=>a);
  if(prop==='font-size')v=v.replace(/-?\d*\.?\d+px/g,a=>mapLen('fs',prop,a,loc));
  else if(/^(padding|margin)(-(top|right|bottom|left|inline|block)(-(start|end))?)?$|^(row-|column-)?gap$/.test(prop))v=v.replace(/-?\d*\.?\d+px/g,a=>mapLen('sp',prop,a,loc));
  else if(/^border(-[a-z]+)*-radius$/.test(prop))v=v.replace(/-?\d*\.?\d+px|\b50%/g,a=>a==='50%'?(L('sudut','50%','--r-full',loc),'var(--r-full)'):mapLen('r',prop,a,loc));
  else if(prop==='transition'||prop==='animation'){
    v=v.split(/,(?![^(]*\))/).map(seg=>{let done=false;return seg.replace(/(^|\s)(\d*\.?\d+)(ms|s)\b/,(m0,sp,n,u)=>{const ms=u==='s'?Math.round(parseFloat(n)*1000):Math.round(parseFloat(n));if(ms>=800||ms<20)return m0;const [x,name]=nearest(T.dur,ms,true);L('gerak',ms+'ms',name+' ('+x+'ms)',loc);return sp+`var(${name})`})}).join(',')}
  else if(prop==='transition-duration'||prop==='animation-duration'){v=v.replace(/(\d*\.?\d+)(ms|s)\b/g,(m0,n,u)=>{const ms=u==='s'?Math.round(parseFloat(n)*1000):Math.round(parseFloat(n));if(ms>=800||ms<20)return m0;const [x,name]=nearest(T.dur,ms,true);L('gerak',ms+'ms',name+' ('+x+'ms)',loc);return`var(${name})`})}
  return v}
const skipped={art:0,kf:0};
while(i<src.length){
  const ch=src[i];
  if(src.startsWith('/*',i)){const e=src.indexOf('*/',i+2)+2;out+=src.slice(i,e);i=e;continue}
  if(ch==='{'){const pre=src.slice(preludeStart,i).replace(/\/\*[\s\S]*?\*\//g,'').trim();stack.push(pre);out+=ch;i++;preludeStart=i;continue}
  if(ch==='}'){stack.pop();out+=ch;i++;preludeStart=i;continue}
  /* deklarasi: baca sampai ; atau } di level ini */
  if(stack.length&&/[a-z-]/.test(ch)){
    const rest=src.slice(i);const m=rest.match(/^([a-z-]+)\s*:([^;{}]*)(?=[;}])/);
    if(m&&!/[{]/.test(m[0])){const c=ctx(),prop=m[1],val=m[2],loc='app.css:'+lineAt(i);
      if(c.kf||c.root||prop.startsWith('--')){if(c.kf)skipped.kf++;out+=m[0];i+=m[0].length;continue}
      if(ART.test(' '+c.sel)){skipped.art++;/* ilustrasi tetap persis: variabel sudut lama diganti nilai lamanya */const v2=val.replace(/var\((--r-(?:sm|md|lg|xl|2xl))\)/g,(m0,n)=>OLDR[n]+'px');out+=prop+':'+v2;i+=m[0].length;continue}
      const nv=(c.rm&&/^(transition|animation)/.test(prop))?val:mapValue(prop,val,loc);out+=prop+':'+nv;i+=m[0].length;continue}
  }
  out+=ch;i++;
}
const rows=Object.values(log).sort((a,b)=>a.kind.localeCompare(b.kind)||b.n-a.n);
fs.writeFileSync(path.join(__dirname,'..','pemetaan.json'),JSON.stringify({skipped,rows},null,1));
if(!DRY)fs.writeFileSync(CSS,out);
const by={};rows.forEach(r=>{by[r.kind]=(by[r.kind]||0)+r.n});
console.log(DRY?'(uji)':'(ditulis)','diganti',by,'dilewati',skipped);
