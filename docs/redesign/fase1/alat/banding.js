/* Screenshot sebelum/sesudah dengan kondisi sama, lalu hitung piksel yang berubah.
   "Sebelum" = isi commit <ref> (bawaan HEAD) yang diekstrak lewat git archive; "sesudah" = folder kerja sekarang.
   Latar animasi dibekukan (kurangi gerak) dan tanggal dikunci, jadi selisih hanya dari perubahan kode.
   Pemakaian: NODE_PATH=$(npm root -g) node docs/redesign/fase1/alat/banding.js <folder-keluaran> [ref] [ukuran...]
   Keluaran: <folder>/<layar>-<ukuran>-sebelum.jpg, -sesudah.jpg, banding.json (persen piksel berubah). */
const fs=require('fs'),path=require('path'),os=require('os'),{execSync}=require('child_process');const {chromium}=require('playwright');
const L=require('../../fase0/alat/layar.js');
const OUT=path.resolve(process.argv[2]||path.join(__dirname,'../banding'));const REF=process.argv[3]||'HEAD';
const ONLY=process.argv.slice(4);fs.mkdirSync(OUT,{recursive:true});
const OLD=fs.mkdtempSync(path.join(os.tmpdir(),'penniq-ref-'));execSync(`git archive ${REF} | tar -x -C ${OLD}`,{cwd:L.ROOT});
const DIFF=`async([a,b])=>{const load=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=s});const [x,y]=await Promise.all([load(a),load(b)]);
  const w=Math.max(x.width,y.width),h=Math.max(x.height,y.height),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
  g.drawImage(x,0,0);const A=g.getImageData(0,0,w,h).data;g.clearRect(0,0,w,h);g.drawImage(y,0,0);const B=g.getImageData(0,0,w,h).data;
  let n=0;for(let i=0;i<A.length;i+=4){if(Math.max(Math.abs(A[i]-B[i]),Math.abs(A[i+1]-B[i+1]),Math.abs(A[i+2]-B[i+2]))>40)n++}return{w,h,pct:+(n/(w*h)*100).toFixed(2),hA:x.height,hB:y.height}}`;
(async()=>{
  const b=await chromium.launch(),res=[];const scratch=await b.newPage();
  for(const [size,w,h,dpr] of L.SIZES){if(ONLY.length&&!ONLY.includes(size))continue;
    for(const s of L.SCREENS){const shots={};
      for(const [tag,root] of [['sebelum',OLD],['sesudah',L.ROOT]]){
        const {p,ok}=await L.open(b,{w,h,dpr,screen:s,root,motion:'reduce'});if(!ok){await p.close();continue}
        await p.waitForTimeout(500);
        const full=!s.sheet&&size==='390';
        const buf=await p.screenshot({fullPage:full,type:'png'});shots[tag]='data:image/png;base64,'+buf.toString('base64');
        fs.writeFileSync(path.join(OUT,`${s.id}-${size}-${tag}.jpg`),await p.screenshot({fullPage:full,type:'jpeg',quality:70}));
        await p.close()}
      if(!shots.sebelum||!shots.sesudah)continue;
      const d=await scratch.evaluate(`(${DIFF})(${JSON.stringify([shots.sebelum,shots.sesudah])})`);
      res.push({screen:s.id,label:s.label,size,...d});console.log(size,s.id,d.pct+'%',d.hA!==d.hB?`tinggi ${d.hA}→${d.hB}`:'')}}
  await b.close();fs.writeFileSync(path.join(OUT,'banding.json'),JSON.stringify({ref:REF,res},null,1));fs.rmSync(OLD,{recursive:true,force:true});
})();
