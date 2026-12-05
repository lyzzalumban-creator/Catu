/* Ubah sebelum/{ukur,tugas,performa}.json jadi 03-ukur.md. Bisa juga membandingkan dua folder:
   node docs/redesign/fase0/alat/tulis-ukur.js <folder> [folder-pembanding] > hasil.md */
const fs=require('fs'),path=require('path');
const A=path.resolve(process.argv[2]||path.join(__dirname,'../sebelum'));
const rd=f=>{try{return JSON.parse(fs.readFileSync(path.join(A,f),'utf8'))}catch(e){return null}};
const U=rd('ukur.json'),T=rd('tugas.json'),P=rd('performa.json');const L=[],p=s=>L.push(s);
const SZ=['320','390','430','390-zoom200'];
const get=(data,screen,size)=>U.res.find(r=>r.data===data&&r.screen===screen&&r.size===size);
const screens=[...new Set(U.res.map(r=>r.screen))];
p('# Fase 0.3 — Ukuran semua halaman dan sheet');p('');
p(`Sumber: \`${path.relative(path.resolve(__dirname,'../../../..'),A)}/ukur.json\`. Tanggal dikunci 5 Des 2026. Ukuran: 320×568, 390×844, 430×932, dan zoom 200% (195×422 CSS px pada layar 390 @2x). Galat JS selama ${U.res.length} pengukuran: **${U.errs.length}**.`);p('');
p('## Halaman (data contoh)');p('');
p('Baris = baris daftar yang bisa diketuk (transaksi, dompet, kategori, pengaturan). "Terlihat" = utuh di antara header dan bilah bawah tanpa geser. "Baris ke-8" = jarak geser sampai baris ke-8 utuh terlihat.');p('');
p('| Halaman | Ukuran | Area isi | Tinggi halaman | Geser total | Baris terlihat / total | y baris pertama | Geser ke baris ke-8 | Target <44px | Luap horizontal |');p('|---|---|---|---|---|---|---|---|---|---|');
for(const s of screens){for(const z of SZ){const r=get('contoh',s,z);if(!r||r.kind!=='view')continue;
  p(`| ${r.label} | ${z} | ${r.contentArea} | ${r.pageH} | ${r.scrollTotal} | ${r.rowsVisible} / ${r.rows} | ${r.firstRowY??'–'} | ${r.scrollToRow8??'–'} | ${r.smallN} / ${r.targets} | ${r.hOverflow?'**ya**':'tidak'} |`)}}
p('');p('## Sheet (data contoh)');p('');
p('"Tombol simpan terlihat" = tombol simpan/bayar utuh terlihat saat sheet baru dibuka, tanpa geser. Detail dompet/kartu tidak punya tombol simpan.');p('');
p('| Sheet | Ukuran | Tinggi panel terlihat | Tinggi isi | Perlu geser | Tombol simpan terlihat | Geser ke tombol simpan | Target <44px | Luap horizontal |');p('|---|---|---|---|---|---|---|---|---|');
for(const s of screens){for(const z of SZ){const r=get('contoh',s,z);if(!r||r.kind!=='sheet')continue;
  p(`| ${r.label} | ${z} | ${r.panelVisH} | ${r.contentH} | ${r.scrollNeeded} | ${r.saveVisible==null?'–':r.saveVisible?'ya':'**tidak**'} | ${r.saveScroll??'–'} | ${r.smallN} / ${r.targets} | ${r.hOverflow?'**ya**':'tidak'} |`)}}
p('');p('## Data kosong (pengguna baru, 390px)');p('');
p('| Layar | Hasil |');p('|---|---|');
for(const s of screens){const r=get('kosong',s,'390');if(!r)continue;p(`| ${r.label||s} | ${r.skip?r.skip.replace('wallets2','2 dompet').replace('wallet','dompet').replace('card','kartu'):r.kind==='view'?`tinggi ${r.pageH}, baris ${r.rows}, target <44px ${r.smallN}/${r.targets}`:`isi ${r.contentH}, perlu geser ${r.scrollNeeded}`} |`)}
p('');p('## axe-core (WCAG 2.0/2.1/2.2 A + AA)');p('');
const ag={};for(const r of U.res){if(r.skip)continue;for(const v of r.axe.violations){const k=r.label+'|'+v.id;(ag[k]=ag[k]||{label:r.label,id:v.id,impact:v.impact,n:0,sz:new Set(),ex:v.ex});ag[k].n=Math.max(ag[k].n,v.n);ag[k].sz.add(r.size)}}
const tot=U.res.filter(r=>!r.skip).reduce((a,r)=>a+r.axe.violations.reduce((x,v)=>x+v.n,0),0);
p(`Total node melanggar di semua ukuran dan data: **${tot}**.`);p('');
p('| Layar | Aturan | Dampak | Node | Ukuran | Contoh |');p('|---|---|---|---|---|---|');
for(const v of Object.values(ag))p(`| ${v.label} | ${v.id} | ${v.impact} | ${v.n} | ${[...v.sz].join(', ')} | \`${v.ex[0]}\` |`);
const mins=U.res.filter(r=>!r.skip&&r.axe.contrastMin).map(r=>r.axe.contrastMin);p('');p(`Kontras terendah di antara node yang **lolos**: ${Math.min(...mins)}:1.`);p('');
p('## Target ketuk <44px yang paling sering (390px, data contoh)');p('');
const sm={};for(const r of U.res.filter(r=>r.size==='390'&&r.data==='contoh'&&!r.skip))for(const [k,v] of Object.entries(r.small)){sm[k]=sm[k]||{n:0,min:99,where:new Set()};sm[k].n+=v.n;sm[k].min=Math.min(sm[k].min,v.min);sm[k].where.add(r.label)}
p('| Elemen | Jumlah | Sisi terpendek | Di layar |');p('|---|---|---|---|');
for(const [k,v] of Object.entries(sm).sort((a,b)=>b[1].n-a[1].n).slice(0,25))p(`| \`${k}\` | ${v.n} | ${v.min}px | ${[...v.where].join(', ')} |`);
if(T){p('');p('## Tugas (klik sungguhan dari Beranda)');p('');
  p('| Tugas | Ukuran | Ketukan | Geser | Target <44px diketuk | Berhasil |');p('|---|---|---|---|---|---|');
  for(const r of T)p(`| ${r.label} | ${r.size} | ${r.taps} | ${r.scroll}px | ${r.small} | ${r.ok?'ya':'**tidak** '+(r.fail||'')} |`);
  p('');p('Langkah di 390px:');p('');for(const r of T.filter(r=>r.size==='390'))p(`- **${r.label}**: ${r.steps.join(' → ')}`)}
if(P){p('');p('## Performa');p('');
  p('Lighthouse 12, seluler bawaan (CPU 4× lebih lambat, 4G lambat), median 3 kali.');p('');
  p('| Skenario | Performa | Aksesibilitas | Praktik terbaik | FCP | LCP | TBT | CLS | Speed Index | Unduhan |');p('|---|---|---|---|---|---|---|---|---|---|');
  for(const [k,v] of Object.entries(P.lighthouse)){const m=v.median;if(!m){p(`| ${k} | galat | | | | | | | | |`);continue}
    p(`| ${k==='pertama'?'Kunjungan pertama':'Kunjungan ulang (data contoh, service worker)'} | ${m.perf} | ${m.a11y} | ${m.bp} | ${m.fcp} ms | ${m.lcp} ms | ${m.tbt} ms | ${m.cls} | ${m.si} ms | ${Math.round(m.bytes/1024)} KB |`)}
  p('');p('CPU saat diam 10 detik di Beranda (390px). WebGL di sini jalan di CPU, jadi angka latar lebih berat dari HP yang punya GPU; pakai untuk membandingkan.');p('');
  p('| Mode | CPU ms per detik | Skrip | Layout | Gaya |');p('|---|---|---|---|---|');
  for(const [k,v] of Object.entries(P.idle))p(`| ${k==='reduce'?'Kurangi gerak':'Normal'} | ${v.cpuMsPerDetik} | ${v.scriptMsPerDetik} | ${v.layoutMsPerDetik} | ${v.styleMsPerDetik} |`);
  p('');p('Waktu ganti halaman lewat bilah bawah, CPU 4× lebih lambat (median 3 kali, sampai 2 frame setelah ketuk):');p('');
  p('| Ke | ms |');p('|---|---|');const nm={home:'Beranda',mut:'Transaksi',an:'Analitik',manage:'Kelola',set:'Atur'};for(const [k,v] of Object.entries(P.nav))p(`| ${nm[k]} | ${v} |`)}
p('');p('## Screenshot');p('');p('Semua di `layar/`: `<layar>-<data>-<ukuran>.jpg`. Halaman juga punya versi satu halaman penuh (`-penuh.jpg`, 390px).');
console.log(L.join('\n'));
