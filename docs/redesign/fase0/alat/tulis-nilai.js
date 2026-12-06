/* Ubah token-mentah.json jadi 01-nilai-desain.md. Jalankan setelah ekstrak-token.js. */
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../../../..'),D=path.join(ROOT,'docs/redesign/fase0');
const d=JSON.parse(fs.readFileSync(path.join(D,'token-mentah.json'),'utf8'));
const js=fs.readFileSync(path.join(ROOT,'app.js'),'utf8').split('\n');
const owner=n=>{for(let i=n-1;i>=0;i--){const m=js[i].match(/^(?:async\s+)?function\s+([\w$]+)|^(?:const|let)\s+([\w$]+)\s*=|^(VIEWS\.\w+|A\[['"][\w-]+['"]\]|A\.\w+)\s*=/);if(m)return m[1]||m[2]||m[3]}return'(atas)'};
const L=[],p=s=>L.push(s);
const tbl=(rows,h)=>{p('| '+h.join(' | ')+' |');p('|'+h.map(()=>'---').join('|')+'|');rows.forEach(r=>p('| '+r.join(' | ')+' |'))};
const top=(o,n=12)=>Object.entries(o).map(([k,v])=>[k,Array.isArray(v)?v.length:v]).sort((a,b)=>b[1]-a[1]).slice(0,n);
const locs=(o,k,n=6)=>{const l=o[k]||[];return l.slice(0,n).join(', ')+(l.length>n?` … +${l.length-n}`:'')};
p('# Fase 0.1 — Nilai desain yang ditulis langsung di kode');p('');
p('Dibuat otomatis oleh `alat/ekstrak-token.js` + `alat/tulis-nilai.js`. Data lengkap (setiap nilai dengan berkas:baris) ada di `token-mentah.json`.');p('');
p('Berkas: '+Object.entries(d.files).map(([f,x])=>`${f} ${x.lines} baris`).join(' · '));p('');
p('## Ringkasan');p('');
tbl(Object.entries(d.ringkasan).map(([k,v])=>[k,v.unik,v.pemakaian]),['Jenis','Nilai unik','Pemakaian']);p('');
p('"Atom" = shorthand dipecah jadi nilai tunggal (`padding:8px 12px` → 8px dan 12px). Itu angka yang dibandingkan dengan skala token nanti.');p('');
p(`Warna: ${d.warnaRingkas.hexUnik} hex unik, ${d.warnaRingkas.rgbaUnik} rgba unik, ${d.warnaRingkas.hslUnik} hsl; ${d.warnaRingkas.keluargaRgbUnik} warna dasar berbeda jika alfa diabaikan. Pemakaian per berkas: `+Object.entries(d.warnaRingkas.pemakaianPerBerkas).map(([f,n])=>f+' '+n).join(', ')+'.');p('');
const once=Object.values(d.colors.all).filter(l=>l.length===1).length;
p(`${once} dari ${Object.keys(d.colors.all).length} nilai warna hanya dipakai sekali. Itu tanda nilai ditulis di tempat, bukan diambil dari palet.`);p('');
for(const [g,judul] of [['huruf','Ukuran huruf'],['jarak','Jarak (padding, margin, gap)'],['sudut','Sudut (border-radius)']]){
  p('## '+judul);p('');tbl(Object.entries(d.atom[g]).map(([k,v])=>[k,v]),['Nilai','Pemakaian']);p('')}
p('## Ketebalan, tinggi baris, jarak huruf, z-index');p('');
for(const k of ['font-weight','line-height','letter-spacing','z-index'])p(`- **${k}** (${Object.keys(d.props[k]).length}): `+top(d.props[k],40).map(([v,n])=>`${v}×${n}`).join(', '));p('');
p('## Durasi gerak (ms)');p('');tbl(Object.entries(d.props['durasi (ms)']).sort((a,b)=>+a[0]-+b[0]).map(([k,v])=>[k,v.length,locs(d.props['durasi (ms)'],k,4)]),['ms','Pemakaian','Contoh lokasi']);p('');
p('## Bayangan (box-shadow) terbanyak');p('');tbl(top(d.props['box-shadow'],15).map(([k,n])=>['`'+k.slice(0,90)+'`',n,locs(d.props['box-shadow'],k,3)]),['Nilai','Pemakaian','Lokasi']);p('');
p('## Warna terbanyak');p('');tbl(top(d.colors.all,40).map(([k,n])=>['`'+k+'`',n,locs(d.colors.all,k,4)]),['Warna','Pemakaian','Contoh lokasi']);p('');
p('## `style="` di app.js per fungsi');p('');
const by={};for(const s of d.inlineStyle){const n=+s.loc.split(':')[1],o=owner(n);by[o]=by[o]||{n:0,l:[]};by[o].n+=s.n;by[o].l.push(n)}
tbl(Object.entries(by).sort((a,b)=>b[1].n-a[1].n).map(([o,x])=>['`'+o+'`',x.n,x.l.slice(0,8).join(', ')+(x.l.length>8?' …':'')]),['Fungsi','Jumlah','Baris']);p('');
p('## Variabel CSS yang sudah ada');p('');p(Object.entries(d.cssVars.defined).map(([k,l])=>`\`${k}\`×${l.length}`).join(' · '));p('');
fs.writeFileSync(path.join(D,'01-nilai-desain.md'),L.join('\n'));console.log('ok',L.length,'baris');
