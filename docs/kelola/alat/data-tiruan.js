/* data uji tiruan screenshot pengguna: total 44.039.000, 5 batang teratas = 83%, >8 dompet (batang abu = Lainnya) */
module.exports.mine = () => ({
  groups:[{id:'gc',name:'Cash',color:'#FB923C'},{id:'gb',name:'Big Bank',color:'#38BDF8'},{id:'gd',name:'Digital',color:'#A8F552'},{id:'gi',name:'Investasi',color:'#A78BFA'}],
  purs:[{id:'p1',name:'Darurat',color:'#F87171'}],
  wallets:[
    {id:'w1',g:'gc',name:'Cash',note:'dompet',open:75000,color:'#FB923C'},
    {id:'w2',g:'gc',name:'Gopay',note:'-',open:405000,color:'#22C55E'},
    {id:'w3',g:'gb',name:'BCA',note:'utama',open:120000,color:'#1E40AF'},
    {id:'w4',g:'gb',name:'Mandiri',note:'',open:277000,color:'#FACC15'},
    {id:'w5',g:'gb',name:'BCA Tahapan',note:'tabungan',open:15600000,color:'#A7F3D0',pu:'p1'},
    {id:'w6',g:'gb',name:'BRI',note:'gaji',open:13000000,color:'#1F77B4',pu:'p1'},
    {id:'w7',g:'gd',name:'Jago',note:'kantong',open:2900000,color:'#16A34A'},
    {id:'w8',g:'gd',name:'SeaBank',note:'',open:2900000,color:'#A3E635'},
    {id:'w9',g:'gd',name:'Blu',note:'',open:2000000,color:'#F97316'},
    {id:'w10',g:'gi',name:'Emas',note:'',open:2000000,color:'#A3A04A'},
    {id:'w11',g:'gi',name:'Reksa Dana',note:'',open:1200000,color:'#5B8FB0'},
    {id:'w12',g:'gi',name:'Saham',note:'',open:1800000,color:'#818CF8'},
    {id:'w13',g:'gd',name:'OVO',note:'',open:1200000,color:'#7C3AED'},
    {id:'w14',g:'gd',name:'DANA',note:'',open:562000,color:'#0EA5E9'}],
  pools:[],cards:[{id:'k1',name:'Kartu A',last4:'1111',limit:10000000,cut:15,due:1}],
  cats:null,tx:[],recur:[]});
