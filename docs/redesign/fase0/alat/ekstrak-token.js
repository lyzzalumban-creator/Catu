/* Fase 0.1 — ekstrak semua nilai desain yang ditulis langsung di kode.
   Pemakaian (dari folder repo): node docs/redesign/fase0/alat/ekstrak-token.js > docs/redesign/fase0/token-mentah.json
   Membaca app.css, app.js, index.html, bg.js. Setiap nilai dicatat dengan berkas:baris. */
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../../../..');
const FILES=['app.css','app.js','index.html','bg.js'];
const out={files:{},props:{},colors:{},inlineStyle:[],cssVars:{},canvasFont:[]};
const add=(bucket,key,val,loc)=>{const b=out[bucket][key]=out[bucket][key]||{};(b[val]=b[val]||[]).push(loc)};
const normColor=c=>{c=c.trim();
  if(/^#/.test(c)){let h=c.slice(1).toUpperCase();if(h.length===3||h.length===4)h=h.split('').map(x=>x+x).join('');return'#'+h}
  return c.replace(/\s+/g,'').toLowerCase()};
const PROPS={
  'font-size':/font-size\s*:\s*([^;}"'`]+)/g,
  'font-weight':/font-weight\s*:\s*([^;}"'`]+)/g,
  'line-height':/line-height\s*:\s*([^;}"'`]+)/g,
  'letter-spacing':/letter-spacing\s*:\s*([^;}"'`]+)/g,
  'border-radius':/border-radius\s*:\s*([^;}"'`]+)/g,
  'padding':/(?<![-\w])padding(?:-(?:top|right|bottom|left|inline|block))?\s*:\s*([^;}"'`]+)/g,
  'margin':/(?<![-\w])margin(?:-(?:top|right|bottom|left|inline|block))?\s*:\s*([^;}"'`]+)/g,
  'gap':/(?<![-\w])(?:row-|column-)?gap\s*:\s*([^;}"'`]+)/g,
  'box-shadow':/box-shadow\s*:\s*([^;}"'`]+)/g,
  'transition':/transition\s*:\s*([^;}"'`]+)/g,
  'animation':/animation\s*:\s*([^;}"'`]+)/g,
  'z-index':/z-index\s*:\s*([^;}"'`]+)/g,
  'font-family':/font-family\s*:\s*([^;}"'`]+)/g,
  'height':/(?<![-\w])(?:min-)?height\s*:\s*([^;}"'`]+)/g,
};
const COLOR=/#[0-9a-fA-F]{8}\b|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3,4}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/g;
const DUR=/(?<![\w.])(\d*\.?\d+)(ms|s)\b/g;
for(const f of FILES){
  const src=fs.readFileSync(path.join(ROOT,f),'utf8'),lines=src.split('\n');out.files[f]={lines:lines.length,bytes:src.length};
  lines.forEach((ln,i)=>{const loc=f+':'+(i+1);
    for(const [k,re] of Object.entries(PROPS)){re.lastIndex=0;let m;while((m=re.exec(ln))){const v=m[1].trim().replace(/\s*!important/,'');if(v&&!/^\$\{/.test(v))add('props',k,v,loc)}}
    let m;COLOR.lastIndex=0;while((m=COLOR.exec(ln))){/* lewati id/hash palsu di URL & data */if(/^#[0-9a-fA-F]{3,4}$/.test(m[0])&&/[\w-]#/.test(ln.slice(Math.max(0,m.index-1),m.index+1)))continue;add('colors','all',normColor(m[0]),loc)}
    if(f==='app.js'){const st=ln.match(/style="/g);if(st)out.inlineStyle.push({loc,n:st.length});
      const cf=ln.match(/\.font\s*=\s*['"`]([^'"`]+)/g);if(cf)cf.forEach(x=>out.canvasFont.push({loc,v:x}))}
    if(f==='app.css'){const vm=ln.match(/--[\w-]+\s*:/g);if(vm)vm.forEach(v=>add('cssVars','defined',v.replace(/\s*:$/,''),loc))}
  });
  /* durasi gerak: hanya dari transition/animation + setTimeout kecil tidak dihitung */
}
/* durasi gerak: dipecah per baris dari nilai transition/animation */
for(const k of ['transition','animation'])for(const [v,locs] of Object.entries(out.props[k]||{})){let m;DUR.lastIndex=0;const ds=[];while((m=DUR.exec(v)))ds.push(m[2]==='s'?Math.round(parseFloat(m[1])*1000):Math.round(parseFloat(m[1])));
  for(const loc of locs)for(const ms of ds)add('props','durasi (ms)',String(ms),loc)}
/* atom: pecah shorthand jadi nilai tunggal (mis. "8px 12px" -> 8px, 12px) */
const atoms={};
for(const [grp,keys] of Object.entries({jarak:['padding','margin','gap'],sudut:['border-radius'],huruf:['font-size']})){const a={};
  for(const k of keys)for(const [v,locs] of Object.entries(out.props[k]||{}))for(const t of v.split(/[\s\/]+/)){if(!t||t==='0'||/^(auto|inherit|0px)$/.test(t))continue;a[t]=(a[t]||0)+locs.length}
  atoms[grp]=Object.fromEntries(Object.entries(a).sort((x,y)=>y[1]-x[1]))}
out.atom=atoms;
/* warna per jenis & per berkas, plus "keluarga" (rgb tanpa alfa) */
const toRgb=c=>{if(c[0]==='#'){const h=c.slice(1,7);return parseInt(h.slice(0,2),16)+','+parseInt(h.slice(2,4),16)+','+parseInt(h.slice(4,6),16)}
  const m=c.match(/rgba?\(([\d.]+),([\d.]+),([\d.]+)/);return m?m.slice(1,4).map(Number).join(','):c};
const cs={hex:new Set(),rgba:new Set(),hsl:new Set(),keluarga:new Set(),perBerkas:{}};
for(const [c,locs] of Object.entries(out.colors.all)){cs[c[0]==='#'?'hex':/^hsl/.test(c)?'hsl':'rgba'].add(c);cs.keluarga.add(toRgb(c));
  for(const l of locs){const f=l.split(':')[0];cs.perBerkas[f]=(cs.perBerkas[f]||0)+1}}
out.warnaRingkas={hexUnik:cs.hex.size,rgbaUnik:cs.rgba.size,hslUnik:cs.hsl.size,keluargaRgbUnik:cs.keluarga.size,pemakaianPerBerkas:cs.perBerkas};
/* ringkas */
const sum={};
for(const [k,o] of Object.entries(out.props))sum[k]={unik:Object.keys(o).length,pemakaian:Object.values(o).reduce((a,x)=>a+x.length,0)};
sum['warna (semua bentuk)']={unik:Object.keys(out.colors.all).length,pemakaian:Object.values(out.colors.all).reduce((a,x)=>a+x.length,0)};
sum['style= di app.js']={unik:out.inlineStyle.length+' baris',pemakaian:out.inlineStyle.reduce((a,x)=>a+x.n,0)};
sum['variabel CSS didefinisikan']={unik:Object.keys(out.cssVars.defined||{}).length,pemakaian:Object.values(out.cssVars.defined||{}).reduce((a,x)=>a+x.length,0)};
for(const g in atoms)sum['atom '+g]={unik:Object.keys(atoms[g]).length,pemakaian:Object.values(atoms[g]).reduce((a,b)=>a+b,0)};
out.ringkasan=sum;
console.log(JSON.stringify(out,null,1));
