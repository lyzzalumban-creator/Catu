/*
 * Daftar uji. Tiap uji adalah fungsi yang dijalankan DI DALAM halaman aplikasi,
 * jadi bisa memakai fungsi global penniq (evalExpr, effect, recalc, gestCalc, ...)
 * serta pembantu eq/ok/fresh/tx/net dari run.js. Jangan memakai variabel luar fungsi.
 * Hari ini dikunci: 17 Nov 2026.
 */
const cases = [];
const t = (name, fn) => cases.push([name, fn]);

/* ============ kalkulator ============ */
t('kalkulator: urutan operasi', () => {
  eq(evalExpr('2+3×4'), 14);
  eq(evalExpr('10-2-3'), 5);
  eq(evalExpr('12÷4'), 3);
  eq(evalExpr('1000000×3÷100'), 30000);
});
t('kalkulator: tepi (kosong, operator menggantung, bagi nol, pembulatan)', () => {
  eq(evalExpr(''), 0);
  eq(evalExpr('5+'), 5);
  eq(evalExpr('5÷0'), 0);
  eq(evalExpr('7÷2'), 4);
});
t('kalkulator: pressKey angka dan nol depan', () => {
  const o = { expr: '' };
  pressKey(o, '1'); pressKey(o, '2'); eq(o.expr, '12');
  const p = { expr: '' };
  pressKey(p, '0'); pressKey(p, '5'); eq(p.expr, '5', 'nol depan diganti');
  const q = { expr: '' };
  pressKey(q, '000'); eq(q.expr, '', '000 di awal diabaikan');
});
t('kalkulator: batas 12 digit dan operator', () => {
  const o = { expr: '123456789012' };
  pressKey(o, '3'); eq(o.expr, '123456789012', 'digit ke-13 ditolak');
  const p = { expr: '' };
  pressKey(p, '+'); eq(p.expr, '', 'operator di awal ditolak');
  const q = { expr: '5+' };
  pressKey(q, '×'); eq(q.expr, '5×', 'operator menggantikan operator');
});
t('kalkulator: tombol = dan hapus', () => {
  const o = { expr: '2+3' };
  pressKey(o, '='); eq(o.expr, '5');
  const p = { expr: '3-5' };
  pressKey(p, '='); eq(p.expr, '', 'hasil <= 0 dikosongkan');
  const q = { expr: '123' };
  pressKey(q, 'bs'); eq(q.expr, '12');
  pressKey(q, 'c'); eq(q.expr, '');
});

/* ============ format uang ============ */
t('format: rp() dan minus', () => {
  eq(rp(1500000), 'Rp 1.500.000');
  eq(rp(-2500), '−Rp 2.500');
  eq(rp(0), 'Rp 0');
  eq(rp(0.6), 'Rp 1');
});
t('format: mode privasi menyembunyikan nominal', () => {
  fresh(); S.settings.privacy = true;
  eq(money(123456), 'Rp ••••••');
  S.settings.privacy = false;
  eq(money(123456), 'Rp 123.456');
});

/* ============ saldo dan utang ============ */
t('saldo: pengeluaran dompet mengurangi saldo', () => {
  fresh({ tx: [tx({ t: 'exp', acc: 'w1', amt: 250000, cat: 'k1' })] }); recalc();
  eq(D.bal.w1, 750000);
});
t('saldo: pengeluaran lewat kartu menambah tagihan, bukan saldo', () => {
  fresh({ tx: [tx({ t: 'exp', acc: 'c1', amt: 300000, cat: 'k1' })] }); recalc();
  eq(D.debt.c1, 300000); eq(D.bal.w1, 1000000);
});
t('saldo: pemasukan menambah saldo', () => {
  fresh({ tx: [tx({ t: 'inc', acc: 'w2', amt: 2000000, cat: 'k2' })] }); recalc();
  eq(D.bal.w2, 2500000);
});
t('saldo: transfer memindahkan uang, total tetap', () => {
  fresh({ tx: [tx({ t: 'xfer', acc: 'w1', to: 'w2', amt: 400000 })] }); recalc();
  eq(D.bal.w1, 600000); eq(D.bal.w2, 900000); eq(net(), 1500000);
});
t('saldo: bayar kartu mengurangi dompet dan tagihan', () => {
  fresh({ tx: [tx({ t: 'exp', acc: 'c1', amt: 500000, cat: 'k1' }), tx({ t: 'pay', acc: 'w1', to: 'c1', amt: 200000 })] }); recalc();
  eq(D.debt.c1, 300000); eq(D.bal.w1, 800000);
  eq(net(), 1000000, 'bayar kartu hanya memindahkan uang: 1,5 jt - pengeluaran kartu 0,5 jt');
});
t('saldo: akun tak dikenal diabaikan, tidak ada NaN', () => {
  fresh({ tx: [tx({ t: 'exp', acc: 'hantu', amt: 1000 }), tx({ t: 'xfer', acc: 'w1', to: 'hantu', amt: 1000 })] }); recalc();
  ok(Object.values(D.bal).every(Number.isFinite), 'saldo harus angka');
  eq(D.bal.w2, 500000);
});
t('saldo: effect dengan tanda -1 membatalkan efek', () => {
  fresh(); recalc();
  const o = { bal: { w1: 1000, w2: 0 }, debt: { c1: 0 } };
  const x = tx({ t: 'xfer', acc: 'w1', to: 'w2', amt: 300 });
  effect(x, o.bal, o.debt, 1); effect(x, o.bal, o.debt, -1);
  eq(o.bal, { w1: 1000, w2: 0 });
});

/* ============ gestun ============ */
t('gestun: skema A (potong cair) persen', () => {
  fresh(); ui.gest = { card: 'c1', wallet: 'w1', feeMode: 'pct', feeVal: '3', scheme: 'A', date: '2026-11-17' };
  ui.amt = { expr: '1000000' };
  eq(gestCalc(), { nom: 1000000, fee: 30000, cardAmt: 1000000, inAmt: 970000 });
});
t('gestun: skema B (terima bersih) persen', () => {
  fresh(); ui.gest = { card: 'c1', wallet: 'w1', feeMode: 'pct', feeVal: '3', scheme: 'B', date: '2026-11-17' };
  ui.amt = { expr: '1000000' };
  eq(gestCalc(), { nom: 1000000, fee: 30000, cardAmt: 1030000, inAmt: 1000000 });
});
t('gestun: fee rupiah, koma desimal, dan kosong', () => {
  fresh(); ui.gest = { card: 'c1', wallet: 'w1', feeMode: 'rp', feeVal: '50000', scheme: 'A', date: '2026-11-17' };
  ui.amt = { expr: '1000000' };
  eq(gestCalc().fee, 50000);
  ui.gest.feeMode = 'pct'; ui.gest.feeVal = '2,5';
  eq(gestCalc().fee, 25000, 'koma dibaca desimal');
  ui.gest.feeVal = '';
  eq(gestCalc().fee, 0);
});
t('gestun: kekayaan bersih hanya turun sebesar fee', () => {
  fresh();
  const nom = 2000000, fee = 60000;
  S.tx = [
    tx({ t: 'gcard', acc: 'c1', amt: nom }),
    tx({ t: 'gin', acc: 'w1', amt: nom - fee }),
    tx({ t: 'gfee', acc: 'c1', amt: fee })
  ];
  const before = 1500000; recalc();
  eq(net(), before - fee);
});

/* ============ limit kartu ============ */
t('limit: kartu dengan limit sendiri', () => {
  fresh({ tx: [tx({ t: 'exp', acc: 'c1', amt: 1250000, cat: 'k1' })] }); recalc();
  const i = cardInfo(S.cards[0]);
  eq([i.limit, i.mine, i.other, i.used, i.remain], [5000000, 1250000, 0, 1250000, 3750000]);
});
t('limit: kartu satu pool berbagi plafon', () => {
  fresh({
    pools: [{ id: 'p1', name: 'Plafon', limit: 10000000 }],
    cards: [{ id: 'c1', name: 'A', last4: '1', pool: 'p1' }, { id: 'c2', name: 'B', last4: '2', pool: 'p1' }],
    tx: [tx({ t: 'exp', acc: 'c1', amt: 3000000, cat: 'k1' }), tx({ t: 'exp', acc: 'c2', amt: 2000000, cat: 'k1' })]
  }); recalc();
  const a = cardInfo(S.cards[0]), b = cardInfo(S.cards[1]);
  eq([a.limit, a.mine, a.other, a.remain], [10000000, 3000000, 2000000, 5000000]);
  eq([b.mine, b.other, b.remain], [2000000, 3000000, 5000000]);
});
t('limit: melebihi limit memberi sisa negatif', () => {
  fresh({ tx: [tx({ t: 'exp', acc: 'c1', amt: 6000000, cat: 'k1' })] }); recalc();
  eq(cardInfo(S.cards[0]).remain, -1000000);
});

/* ============ fungsi dompet: transfer saja ============ */
t('fungsi dompet: aturan pemasukan, pengeluaran, transfer', () => {
  const both = { id: 'a' }, trx = { id: 'b', use: 'trx' }, xf = { id: 'c', use: 'xfer' };
  eq([canExp(both), canInc(both), canXfer(both)], [true, true, true]);
  eq([canExp(trx), canInc(trx), canXfer(trx)], [true, true, false], 'transaksi saja: tidak bisa transfer');
  eq([canExp(xf), canInc(xf), canXfer(xf)], [false, true, true], 'transfer saja: bisa pemasukan, tidak bisa pengeluaran');
});
t('fungsi dompet: pilihan akun pengeluaran menyembunyikan dompet transfer-saja, pemasukan menampilkannya', () => {
  fresh({ wallets: [{ id: 'w1', g: 'g1', name: 'Utama', open: 0 }, { id: 'w2', g: 'g1', name: 'Tabungan', open: 0, use: 'xfer' }] });
  ui.flow = { mode: 'new', step: 1, type: 'exp', acc: '', cat: '', sub: '', openCat: '', date: '2026-11-17', note: '', id: null, ret: 0 };
  const exp = flowStep1();
  ok(exp.includes('data-id="w1"') && !exp.includes('data-id="w2"'), 'pengeluaran: hanya Utama');
  ui.flow.type = 'inc';
  const inc = flowStep1();
  ok(inc.includes('data-id="w1"') && inc.includes('data-id="w2"'), 'pemasukan: Utama dan Tabungan');
});
t('fungsi dompet: simpan pengeluaran dari dompet transfer-saja ditolak, pemasukan diterima', () => {
  fresh({ wallets: [{ id: 'w1', g: 'g1', name: 'Utama', open: 0 }, { id: 'w2', g: 'g1', name: 'Tabungan', open: 0, use: 'xfer' }] });
  ui.amt = { expr: '50000' };
  ui.flow = { mode: 'new', step: 3, type: 'exp', acc: 'w2', cat: 'k1', sub: '', openCat: '', date: '2026-11-17', note: '', id: null, ret: 0 };
  A.fsave();
  eq(S.tx.length, 0, 'pengeluaran ditolak');
  eq(ui.flow.step, 1, 'kembali ke pilih akun');
  ui.amt = { expr: '75000' };
  ui.flow = { mode: 'new', step: 3, type: 'inc', acc: 'w2', cat: 'k2', sub: '', openCat: '', date: '2026-11-17', note: '', id: null, ret: 0 };
  A.fsave();
  eq(S.tx.length, 1, 'pemasukan diterima');
  eq(S.tx[0].t, 'inc'); eq(S.tx[0].acc, 'w2');
  recalc(); eq(D.bal.w2, 75000);
});
t('fungsi dompet: ganti ke Pengeluaran melepas dompet transfer-saja yang terpilih', () => {
  fresh({ wallets: [{ id: 'w1', g: 'g1', name: 'Utama', open: 0 }, { id: 'w2', g: 'g1', name: 'Tabungan', open: 0, use: 'xfer' }] });
  ui.flow = { mode: 'new', step: 1, type: 'inc', acc: 'w2', cat: '', sub: '', openCat: '', date: '2026-11-17', note: '', id: null, ret: 0 };
  A.ftype(null, 'exp');
  eq(ui.flow.acc, '', 'akun dikosongkan'); eq(ui.flow.type, 'exp');
  ui.flow.acc = 'w1'; A.ftype(null, 'inc');
  eq(ui.flow.acc, 'w1', 'dompet biasa tetap terpilih');
});
t('fungsi dompet: tombol + di dompet transfer-saja membuka Pemasukan', () => {
  fresh({ wallets: [{ id: 'w1', g: 'g1', name: 'Utama', open: 0 }, { id: 'w2', g: 'g1', name: 'Tabungan', open: 0, use: 'xfer' }] });
  A['open-acc'](null, null, 'w2');
  eq([ui.flow.type, ui.flow.acc], ['inc', 'w2']);
  ui.sheet = null;
  A['open-acc'](null, null, 'w1');
  eq([ui.flow.type, ui.flow.acc], ['exp', 'w1']);
  ui.sheet = null;
});
t('fungsi dompet: transaksi berulang pengeluaran dari dompet transfer-saja ditolak', () => {
  fresh({ wallets: [{ id: 'w1', g: 'g1', name: 'Utama', open: 0 }, { id: 'w2', g: 'g1', name: 'Tabungan', open: 0, use: 'xfer' }] });
  const html = (openForm('rec'), formHTML());
  ok(html.includes('Tabungan'), 'dompet transfer-saja tersedia di daftar akun (untuk pemasukan berulang)');
  ui.sheet = null;
});

/* ============ isian bawaan cerdas ============ */
t('bawaan: akun terakhir per jenis, melewati dompet transfer-saja', () => {
  fresh({ wallets: [{ id: 'w1', g: 'g1', name: 'A', open: 0 }, { id: 'w2', g: 'g1', name: 'B', open: 0, use: 'xfer' }],
    tx: [tx({ t: 'exp', acc: 'w1', amt: 1, cat: 'k1' }), tx({ t: 'inc', acc: 'w2', amt: 1, cat: 'k2' }), tx({ t: 'exp', acc: 'c1', amt: 1, cat: 'k1' })] });
  eq(lastAcc('exp'), 'c1', 'pengeluaran terakhir lewat kartu');
  eq(lastAcc('inc'), 'w2', 'pemasukan boleh ke dompet transfer-saja');
  S.tx.push(tx({ t: 'exp', acc: 'w2', amt: 1, cat: 'k1' }));
  eq(lastAcc('exp'), 'c1', 'dompet transfer-saja dilewati untuk pengeluaran');
});
t('bawaan: Catat dari tombol + langsung ke pilih kategori dengan akun terakhir', () => {
  fresh({ tx: [tx({ t: 'exp', acc: 'w2', amt: 1, cat: 'k1' })] });
  openNew({ type: 'exp' });
  eq([ui.flow.step, ui.flow.acc], [2, 'w2']);
  ui.sheet = null;
  fresh();
  openNew({ type: 'exp' });
  eq([ui.flow.step, ui.flow.acc], [2, 'w1'], 'tanpa riwayat: layar kategori, akun pertama terpilih (deret akun ada di sana)');
  ui.sheet = null;
});
t('catat B: deret akun di layar kategori, Lainnya terlipat, sub-kategori tetap dipilih', () => {
  fresh({ tx: [tx({ t: 'exp', acc: 'w2', amt: 1, cat: 'k1' }), tx({ t: 'exp', acc: 'w2', amt: 1, cat: 'k1' }), tx({ t: 'exp', acc: 'w1', amt: 1, cat: 'k1' })] });
  const n0 = S.tx.length;
  openNew({ type: 'exp' }); render();
  const chips = [...document.querySelectorAll('#sheet .ach[data-action="facc2"]')];
  ok(chips.length >= 2, 'deret akun tampil di layar kategori');
  eq(chips[0].dataset.id, 'w2', 'akun paling sering dipakai di depan');
  ok(document.querySelector('#sheet .ach.on').dataset.id === 'w1' && document.querySelector('#sheet .ach.on').getAttribute('aria-pressed') === 'true', 'akun terakhir terpilih');
  if (S.cards.length) ok(chips.some((b) => isCard(b.dataset.id)), 'ada kartu di deret untuk pengeluaran');
  A.fall(); eq(ui.flow.step, 1, 'Semua: daftar akun lengkap'); A.facc(null, null, 'w1'); eq([ui.flow.step, ui.flow.acc], [2, 'w1'], 'kembali ke layar kategori');
  A.facc2(null, null, 'w2'); eq([ui.flow.step, ui.flow.acc], [2, 'w2'], 'ganti akun tetap di layar kategori');
  const c = S.cats.find((x) => x.t === 'exp' && x.subs.length);
  if (c) { A.fcat(null, null, c.id); ok(document.querySelector('#panel2'), 'kategori bersub: pilih sub-kategori'); A.fsub(null, c.subs[0]); eq([ui.flow.cat, ui.flow.sub], [c.id, c.subs[0]]); }
  else { A.fcat(null, null, S.cats.find((x) => x.t === 'exp').id); }
  eq(ui.flow.step, 3);
  ok(document.querySelector('#sheet .fmore[aria-expanded="false"]') && !document.querySelector('#fmoreX.open'), 'Lainnya terlipat');
  ok(document.querySelector('#sheet .pad .k[data-arg="+"]') && document.querySelector('#sheet .pad .k[data-arg="×"]'), 'kalkulator tetap terlihat');
  A.fmore(); ok(document.querySelector('#fmoreX.open #f_date') && document.querySelector('#fmoreX.open #f_note'), 'Lainnya: tanggal dan catatan');
  const nt = document.querySelector('#f_note'); nt.value = 'tes'; nt.dispatchEvent(new Event('input', { bubbles: true }));
  ok(/tes/.test(document.querySelector('#fmoreT').textContent), 'ringkasan Lainnya ikut catatan');
  ['4', '5', '000'].forEach((k) => A.key(null, k)); A.fsave();
  eq(S.tx.length, n0 + 1, 'tersimpan'); const t1 = S.tx[S.tx.length - 1];
  eq([t1.acc, t1.amt, t1.note], ['w2', 45000, 'tes']);
  ui.sheet = null;
});
t('bawaan: Transfer memakai tujuan yang paling sering', () => {
  fresh({ wallets: [{ id: 'w1', g: 'g1', name: 'A', open: 0 }, { id: 'w2', g: 'g1', name: 'B', open: 0 }, { id: 'w3', g: 'g1', name: 'C', open: 0 }],
    tx: [tx({ t: 'xfer', acc: 'w1', to: 'w3', amt: 1 }), tx({ t: 'xfer', acc: 'w1', to: 'w3', amt: 1 }), tx({ t: 'xfer', acc: 'w1', to: 'w2', amt: 1 }), tx({ t: 'xfer', acc: 'w2', to: 'w1', amt: 1 })] });
  eq(xferPair('w1'), ['w1', 'w3'], 'dari w1 paling sering ke w3');
  eq(xferPair(undefined), ['w2', 'w1'], 'tanpa asal: pakai transfer terakhir');
});
t('bawaan: Bayar kartu terisi tagihan penuh', () => {
  fresh({ tx: [tx({ t: 'exp', acc: 'c1', amt: 345000, cat: 'k1' })] }); recalc();
  openPay('c1'); eq(ui.amt.expr, '345000'); ui.sheet = null;
});
t('bawaan: Gestun mengingat fee dan skema terakhir', () => {
  fresh();
  eq(gestLast(), { feeMode: 'pct', feeVal: '', scheme: 'A' });
  S.settings.gLast = { feeMode: 'rp', feeVal: '25000', scheme: 'B' };
  eq(gestLast(), { feeMode: 'rp', feeVal: '25000', scheme: 'B' });
  S.settings.gLast = { feeMode: 'x', feeVal: 5, scheme: 'Z' };
  eq(gestLast(), { feeMode: 'pct', feeVal: '', scheme: 'A' }, 'nilai rusak diabaikan');
});
t('bawaan: saran anggaran = rata-rata 3 bulan penuh, dibulatkan ke atas 50 rb', () => {
  fresh({ tx: [
    tx({ t: 'exp', acc: 'w1', amt: 400000, cat: 'k1', d: '2026-10-05' }),
    tx({ t: 'exp', acc: 'w1', amt: 300000, cat: 'k1', d: '2026-09-05' }),
    tx({ t: 'exp', acc: 'w1', amt: 200000, cat: 'k1', d: '2026-08-05' }),
    tx({ t: 'exp', acc: 'w1', amt: 999000, cat: 'k1', d: '2026-11-05' }),
    tx({ t: 'exp', acc: 'w1', amt: 999000, cat: 'k1', d: '2026-07-05' })] });
  eq(budSuggest('k1'), 300000, '(400+300+200)/3 = 300 rb; bulan ini dan Juli tidak dihitung');
  S.tx.push(tx({ t: 'exp', acc: 'w1', amt: 10000, cat: 'k1', d: '2026-10-06' }));
  eq(budSuggest('k1'), 350000, '303.333 dibulatkan ke atas');
  eq(budSuggest('k2'), 0);
});

t('anggaran: kategori tanpa anggaran dibuka sebagai Tambah (tanpa Hapus), berisi saran', () => {
  fresh({ tx: [tx({ t: 'exp', acc: 'w1', amt: 300000, cat: 'k1', d: '2026-10-05' })] });
  openForm('bud', 'k1');
  let h = document.querySelector('#panel').innerHTML;
  ok(h.includes('Tambah anggaran') && !h.includes('fdelform'), 'judul Tambah, tanpa Hapus');
  eq(document.querySelector('#f_amt').value, '100.000', 'saran 300 rb / 3 bulan');
  S.cats.find((c) => c.id === 'k1').budget = 500000; openForm('bud', 'k1');
  h = document.querySelector('#panel').innerHTML;
  ok(h.includes('Ubah anggaran') && h.includes('fdelform'), 'sudah ada anggaran: Ubah + Hapus');
  ui.sheet = null; renderSheet();
});

/* ============ progres target ============ */
t('target: progres dan kekurangan', () => {
  fresh({ wallets: [{ id: 'w1', g: 'g1', name: 'A', open: 2500000, tg: 10000000 }, { id: 'w2', g: 'g1', name: 'B', open: 0 }] }); recalc();
  const g = goalInfo(S.wallets[0]);
  eq([g.pct, g.left], [25, 7500000]);
  eq(goalInfo(S.wallets[1]), null, 'tanpa target');
  S.wallets[0].open = 12000000; recalc();
  eq([goalInfo(S.wallets[0]).pct, goalInfo(S.wallets[0]).left], [100, 0]);
  ok(goalBar(S.wallets[0]).includes('tercapai'));
});

/* ============ data contoh ============ */
t('data contoh: ditandai, banner tampil, bisa disembunyikan, hilang setelah dikosongkan', () => {
  S = makeSample(); S = normalize(S); recalc();
  ok(S.settings.demo, 'data contoh ditandai');
  ok(demoNudge().includes('data contoh'), 'banner tampil');
  eq(bkNudge(), '', 'tidak menagih cadangan untuk data contoh');
  A['demo-hide'](); eq(demoNudge(), '', 'disembunyikan');
  A.wipe(null, null, null, true);
  eq([S.settings.demo, S.wallets.length, S.tx.length], [false, 0, 0]);
  eq(demoNudge(), '');
});
t('data contoh: data pengguna lama tidak dianggap contoh', () => {
  const s = normalize({ wallets: [{ id: 'w1', g: 'g', name: 'A' }] });
  eq(s.settings.demo, false);
});

t('normalize: transaksi rusak dibuang, sisanya dirapikan', () => {
  const s = normalize({ wallets: [{ id: 'w1', g: 'g', name: 'A', open: '1000' }], tx: [
    { id: 'a', t: 'exp', acc: 'w1', amt: 5 },                       /* tanpa tanggal */
    { id: 'b', t: 'exp', acc: 'w1', amt: 'abc', d: '2026-11-01' },  /* jumlah bukan angka */
    { id: 'c', t: 'beli', acc: 'w1', amt: 5, d: '2026-11-01' },     /* jenis tidak dikenal */
    { id: 'd', t: 'exp', acc: 'w1', amt: 5, d: '2026-02-30' },      /* tanggal tidak ada */
    { id: 'e', t: 'exp', acc: 'w1', amt: -5, d: '2026-11-01' },     /* jumlah minus */
    null,
    { id: 'f', t: 'exp', acc: 'w1', amt: '1500.4', d: '2026-11-03T10:00:00Z' },
    { id: 'f', t: 'inc', acc: 'w1', amt: 20, d: '2026-11-04' },     /* id kembar */
    { t: 'gfee', amt: 0, d: '2026-11-05' }                          /* biaya 0 sah, id dibuat */
  ] });
  eq(NORM_BAD, 6, 'enam baris dibuang');
  eq(s.tx.map((x) => [x.t, x.amt, x.d]), [['exp', 1500, '2026-11-03'], ['inc', 20, '2026-11-04'], ['gfee', 0, '2026-11-05']]);
  eq(new Set(s.tx.map((x) => x.id)).size, 3, 'semua id unik');
  ok(s.tx.every((x) => typeof x.note === 'string' && typeof x.cat === 'string'), 'teks kosong, bukan undefined');
  eq(s.wallets[0].open, 1000, 'saldo awal jadi angka');
});
t('normalize: entri tanpa id dibuang, nama kosong diberi nama', () => {
  const s = normalize({ groups: [{ id: 'g' }, { name: 'tanpa id' }], wallets: [{ id: 'w1', g: 'g', name: '  ' }, null], cats: [{ id: 'k', t: 'aneh' }], cards: [{ id: 'c', name: 'K', limit: 'x' }] });
  eq([s.groups.length, s.wallets.length], [1, 1]);
  eq([s.groups[0].name, s.wallets[0].name, s.cats[0].name, s.cats[0].t], ['Tanpa nama', 'Tanpa nama', 'Tanpa nama', 'exp']);
  eq(s.cards[0].limit, 0);
});
t('impor rusak: semua halaman tetap tampil', () => {
  S = normalize({ wallets: [{ id: 'w1', g: 'g1', name: 'A', open: 100 }], groups: [{ id: 'g1', name: 'B' }], cats: [],
    tx: [{ id: 't1', t: 'exp', acc: 'w1', amt: 5 }, { id: 't2', t: 'exp', acc: 'w1', amt: 30, d: '2026-11-02' }] });
  recalc();
  ['home', 'mut', 'an', 'manage', 'set'].forEach((v) => { ui.view = v; render(); });
  eq(D.bal.w1, 70);
  ui.view = 'home'; render();
});

/* ============ salinan otomatis, urungkan, penyimpanan penuh ============ */
t('ganti data: kalau tampilan gagal, data lama dipakai dan tidak disimpan', () => {
  fresh({ tx: [tx({ t: 'exp', acc: 'w1', amt: 1000, cat: 'k1' })] }); ui.view = 'home'; persist();
  const old = S, saved = localStorage.getItem('kantong.v1'), orig = VIEWS.home;
  VIEWS.home = function () { if (!S.tx.length) throw new Error('macet'); return orig.apply(this, arguments); };
  try {
    const okk = replaceData(normalize({ wallets: [], tx: [] }), 'x', 'impor');
    eq(okk, false); ok(S === old, 'data lama tetap dipakai');
    eq(localStorage.getItem('kantong.v1'), saved, 'tidak ada yang tersimpan');
  } finally { VIEWS.home = orig; render(); }
});
t('ganti data: salinan otomatis bisa dikembalikan, dan bisa dibalik lagi', () => {
  fresh({ tx: [tx({ t: 'exp', acc: 'w1', amt: 1000, cat: 'k1' }), tx({ t: 'inc', acc: 'w1', amt: 5000, cat: 'k2' })] }); ui.view = 'home'; persist();
  replaceData(normalize({ wallets: [{ id: 'x', g: 'g', name: 'Baru' }], groups: [{ id: 'g', name: 'G' }], tx: [] }), 'Data diimpor', 'impor');
  eq([S.tx.length, S.wallets[0].name], [0, 'Baru']);
  ok(document.querySelector('#snack .snack-b'), 'tombol Urungkan muncul');
  eq(snapGet().why, 'impor');
  A['snack-act']();
  eq(S.tx.length, 2, 'data lama kembali');
  eq(JSON.parse(localStorage.getItem('kantong.v1')).tx.length, 2, 'dan tersimpan');
  eq(snapGet().why, 'balik', 'data impor kini jadi salinan');
  snapRestore(); eq(S.wallets[0].name, 'Baru', 'bisa dibalik lagi');
  ui.setSec = 'ekspor'; ui.view = 'set'; render();
  ok(document.querySelector('[data-action="snap-restore"]'), 'baris Kembalikan di Atur');
  ui.setSec = null; ui.view = 'home'; render();
});
t('hapus transaksi: Urungkan mengembalikan, tapi tidak setelah ada perubahan lain', () => {
  fresh({ tx: [tx({ id: 'ta', t: 'exp', acc: 'w1', amt: 1000, cat: 'k1' }), tx({ id: 'tb', t: 'exp', acc: 'w1', amt: 2000, cat: 'k1' })] });
  const b = document.createElement('button');
  A['tx-del'](b, null, 'ta'); A['tx-del'](b, null, 'ta');
  eq(S.tx.map((x) => x.id), ['tb']);
  A['snack-act']();
  eq(S.tx.map((x) => x.id), ['ta', 'tb'], 'kembali di urutan semula');
  A['tx-del'](b, null, 'ta'); A['tx-del'](b, null, 'ta');
  const undo = toast.fn;
  S.tx.push(tx({ t: 'exp', acc: 'w1', amt: 3, cat: 'k1' })); commit();
  undo();
  ok(!S.tx.some((x) => x.id === 'ta'), 'tidak diurungkan karena sudah ada catatan baru');
});
t('penyimpanan penuh: salinan dikorbankan dulu, lalu peringatan tampil', () => {
  fresh({}); ui.view = 'home';
  const orig = safeStorage.set;
  try {
    snapSave('impor');
    safeStorage.set = (k, v) => (k === 'kantong.v1' && safeStorage.get('penniq.snap') ? false : orig(k, v));
    eq(saveLocal(), true, 'berhasil setelah salinan dihapus');
    ok(!safeStorage.get('penniq.snap'), 'salinan dihapus');
    eq(storeNudge(), '');
    safeStorage.set = () => false;
    eq(saveLocal(), false);
    ok(ui.storeFail && storeNudge().includes('Penyimpanan HP penuh'), 'peringatan tampil');
  } finally { safeStorage.set = orig; saveLocal(); }
  ok(!ui.storeFail, 'peringatan hilang setelah bisa menyimpan lagi');
});

/* ============ peringatan & pembanding ============ */
t('analitik: bulan berjalan dibandingkan dengan periode yang sama bulan lalu', () => {
  fresh({ tx: [
    tx({ t: 'exp', acc: 'w1', amt: 100000, cat: 'k1', d: '2026-10-05' }),
    tx({ t: 'exp', acc: 'w1', amt: 500000, cat: 'k1', d: '2026-10-25' }),   /* sesudah tgl 17: tidak dibandingkan */
    tx({ t: 'exp', acc: 'w1', amt: 250000, cat: 'k1', d: '2026-11-10' })] });
  ui.an = { y: 2026, m: 10, type: 'exp' }; ui.view = 'an'; render();
  eq(document.querySelector('.dchip').textContent.replace(/[▲▼]/g, ''), 'Naik Rp 150.000 dari 1–17 Oktober');
  ui.an = { y: 2026, m: 11, type: 'exp' }; render();
  eq(document.querySelector('.dchip').textContent.replace(/[▲▼]/g, ''), 'Turun Rp 250.000 dari November', 'bulan lain: sebulan penuh');
  ui.view = 'home'; render();
});
t('kelola B: menu 6 daftar, halaman daftar dengan kembali, tab chip hilang', () => {
  fresh({ tx: [tx({ t: 'exp', acc: 'w1', amt: 100000, cat: 'k1', d: '2026-11-05' })],
    recur: [{ id: 'r1', t: 'exp', acc: 'w1', amt: 100000, cat: 'k1', day: 5, last: '2026-10' }] });
  safeStorage.del('penniq.mg'); ui.view = 'home'; render(); A.nav(null, 'manage');
  const rows = [...document.querySelectorAll('.mg-r')];
  eq(rows.map((r) => r.dataset.arg), ['card', 'wallet', 'cat', 'rec', 'group', 'pur'], 'urutan: kartu dan dompet dulu');
  ok(!document.querySelector('[data-action="mgtab"].chip'), 'chip tab dihapus');
  ok(/dompet/.test(rows[1].textContent), 'ringkasan dompet');
  A.mgtab(rows[1], 'wallet');
  eq(document.querySelector('.mg-h h2').textContent, 'Dompet');
  ok(document.querySelector('[data-action="mgback"]').getAttribute('aria-label'), 'tombol kembali berlabel');
  ok(document.querySelectorAll('#view .lrow').length > 0, 'daftar dompet tampil');
  A.mgback(); ok(document.querySelector('.mg-list'), 'kembali ke menu');
  A.mgtab(null, 'card'); A.nav(null, 'manage'); ok(document.querySelector('.mg-list'), 'ketuk Kelola di bilah bawah: kembali ke menu');
  A.mgtab(null, 'rec'); ok(document.querySelector('.mg-fold[aria-expanded="false"]'), 'ringkasan berulang dilipat');
  A.rectog(); ok(document.querySelector('.mg-fold[aria-expanded="true"]') && document.querySelector('#recdash.open'), 'rincian dibuka');
  S.settings.privacy = true; A.mgback();
  ok(!/\d{3}\.\d{3}/.test(document.querySelector('.mg-list').textContent), 'menu ikut mode privasi');
  S.settings.privacy = false; ui.recOpen = false;
  A.mgtab(null, 'wallet'); A.nav(null, 'home'); A.nav(null, 'manage');
  eq(document.querySelector('.mg-h h2') && document.querySelector('.mg-h h2').textContent, 'Dompet', 'Kelola dibuka di halaman terakhir');
  A.nav(null, 'manage'); ok(document.querySelector('.mg-list'), 'ketuk Kelola lagi: ke menu');
  A.nav(null, 'home'); A.nav(null, 'manage'); ok(document.querySelector('.mg-list'), 'setelah kembali ke menu, Kelola dibuka di menu');
  A.mgtab(null, 'card'); A.mgback(); A.nav(null, 'home'); A.nav(null, 'manage'); ok(document.querySelector('.mg-list'), 'tombol kembali melupakan halaman terakhir');
  safeStorage.set('penniq.mg', 'bukan-halaman'); A.nav(null, 'home'); A.nav(null, 'manage'); ok(document.querySelector('.mg-list'), 'nilai rusak diabaikan');
  A.mgtab(null, 'card'); ok(!document.querySelector('.kd .kd-rows'), 'dasbor kartu: total + simulasi saja');
  ok(document.querySelector('.kd .ws2-v') && document.querySelectorAll('#view .lrow').length > 0, 'total dan daftar kartu tampil');
  ok(!JSON.stringify(S).includes('penniq.mg') && !('mg' in S), 'halaman terakhir tidak masuk data/cadangan');
  safeStorage.del('penniq.mg'); ui.view = 'home'; render();
});
t('analitik A: kategori terlipat bawaan, buka/tutup tidak mengubah data', () => {
  fresh({ tx: [
    tx({ t: 'exp', acc: 'w1', amt: 100000, cat: 'k1', sub: 'Kopi', d: '2026-11-05' }),
    tx({ t: 'inc', acc: 'w1', amt: 900000, cat: 'k1', d: '2026-11-06' })] });
  safeStorage.set('penniq.ao', '{}'); ui.anOpen = null; ui.an = { y: 2026, m: 10, type: 'exp' }; ui.view = 'an'; render();
  const g = document.querySelector('.grp[data-ck]');
  ok(g && !g.classList.contains('open'), 'kategori tertutup bawaan');
  eq(g.querySelector('.cat-h').getAttribute('aria-expanded'), 'false');
  ok(!document.querySelector('.stats') && !document.querySelector('.lg2'), 'baris Masuk/Keluar ganda dan legenda dihapus');
  ok(document.querySelector('.an-f') && document.querySelector('.an-f').compareDocumentPosition(document.querySelector('.an-m')) & 4, 'arus kas di atas bulan');
  const before = JSON.stringify(S);
  A.tgc(g.querySelector('.cat-h'), null, g.dataset.ck);
  ok(g.classList.contains('open'), 'terbuka setelah diketuk');
  eq(JSON.stringify(S), before, 'kantong.v1 tidak berubah');
  eq(document.querySelector('[data-action="tgcall"]').textContent, 'Tutup semua');
  ok(JSON.parse(safeStorage.get('penniq.ao'))[g.dataset.ck], 'diingat di perangkat (penniq.ao)');
  ui.anOpen = null; render();
  ok(document.querySelector('.grp[data-ck]').classList.contains('open'), 'tetap terbuka setelah halaman dibuka lagi');
  ok(!JSON.stringify(S).includes('penniq.ao'), 'tidak masuk kantong.v1');
  A.tgcall(); ok(!document.querySelector('.grp[data-ck]').classList.contains('open'), 'tutup semua');
  eq(safeStorage.get('penniq.ao'), '{}', 'tutup semua: penanda dibersihkan');
  S.settings.privacy = true; render();
  ok(!/565|100\.000/.test(document.querySelector('.an-card').textContent), 'ringkasan ikut mode privasi');
  S.settings.privacy = false; ui.view = 'home'; render();
});
t('mode privasi: peringatan saat mencatat tidak menampilkan nominal tersimpan', () => {
  fresh({ cats: [{ id: 'k1', name: 'Makan', t: 'exp', icon: '🍜', subs: [], budget: 1000000 }, { id: 'k2', name: 'Gaji', t: 'inc', icon: '💼', subs: [] }],
    tx: [tx({ t: 'exp', acc: 'w1', amt: 700000, cat: 'k1', d: '2026-11-02' })] });
  S.settings.privacy = true;
  ui.flow = { mode: 'new', step: 3, type: 'exp', acc: 'w1', cat: 'k1', sub: '', openCat: '', date: '2026-11-17', note: '', id: null, ret: 0 };
  eq(budWarn(200000).t, 'Sisa anggaran Makan: Rp •••••• dari Rp ••••••');
  ok(!limitWarn(9e6) || !/\d/.test(limitWarn(9e6)), 'sisa limit tidak bocor');
  S.settings.privacy = false;
});
t('anggaran saat mencatat: sisa (info) dan melebihi (peringatan)', () => {
  fresh({ cats: [{ id: 'k1', name: 'Makan', t: 'exp', icon: '🍜', subs: [], budget: 1000000 }, { id: 'k2', name: 'Gaji', t: 'inc', icon: '💼', subs: [] }],
    tx: [tx({ t: 'exp', acc: 'w1', amt: 700000, cat: 'k1', d: '2026-11-02' })] });
  ui.flow = { mode: 'new', step: 3, type: 'exp', acc: 'w1', cat: 'k1', sub: '', openCat: '', date: '2026-11-17', note: '', id: null, ret: 0 };
  eq(budWarn(200000), { over: false, t: 'Sisa anggaran Makan: Rp 100.000 dari Rp 1.000.000' });
  eq(budWarn(450000), { over: true, t: 'Melebihi anggaran Makan sebesar Rp 150.000 (anggaran Rp 1.000.000).' });
  ui.flow.date = '2026-10-17'; eq(budWarn(450000), null, 'bulan lain tidak dibandingkan');
  ui.flow.date = '2026-11-17'; ui.flow.type = 'inc'; eq(budWarn(450000), null, 'pemasukan tidak dibandingkan');
});
t('bayar sebagian: sisa tagihan disebut', () => {
  fresh({ tx: [tx({ t: 'exp', acc: 'c1', amt: 500000, cat: 'k1' })] }); recalc();
  openPay('c1'); ui.amt.expr = '200000'; updateAmt();
  eq(document.querySelector('#dWarn').textContent, 'Sisa tagihan Rp 300.000 belum lunas dan bisa kena bunga bulan depan.');
  ui.amt.expr = '500000'; updateAmt();
  eq(document.querySelector('#dWarn').textContent, '', 'lunas: tanpa pesan');
  ui.sheet = null; renderSheet();
});
t('gestun: fee ditampilkan sebagai persen dari nominal', () => {
  fresh(); openGest('c1');
  ui.gest.feeMode = 'rp'; ui.gest.feeVal = '25000'; ui.amt.expr = '1000000'; updateAmt();
  ok(document.querySelector('#gprev').textContent.includes('2,5% dari nominal'));
  ui.sheet = null; renderSheet();
});

/* ============ pengaturan: menu kategori ============ */
t('pengaturan: tampil sebagai menu, isi baru terbuka setelah diketuk', () => {
  fresh(); ui.view = 'set'; ui.setSec = null; render();
  const rows = [...document.querySelectorAll('#view .sm-r')].map((e) => e.querySelector('b').textContent);
  eq(rows, ['Umum', 'Cadangan', 'Tampilan', 'Susunan Beranda', 'Fitur', 'Ekspor & impor', 'Hapus data']);
  ok(!document.querySelector('#view .setrow'), 'tidak ada pengaturan di halaman menu');
  ok(!document.querySelector('#view .sw-t'), 'tidak ada sakelar di halaman menu');
});
t('pengaturan: tiap kategori memuat kontrolnya dan bisa kembali', () => {
  fresh();
  const want = { umum: 'data-action="privacy"', cadangan: 'data-action="bk-file"', tampilan: 'data-action="cardview"', layout: 'data-action="lup"',
    fitur: 'data-action="gestun-tog"', ekspor: 'data-action="csv"', hapus: 'data-action="wipe"' };
  for (const k in want) {
    A['set-open'](null, k);
    ok(document.querySelector('#view').innerHTML.includes(want[k]), k + ' memuat ' + want[k]);
    ok(document.querySelector('#view .blk-h.sub'), k + ' punya tombol kembali');
    ok(!document.querySelector('#view .sm-list'), k + ': menu tidak tampil bersamaan');
  }
  A['set-back']();
  ok(document.querySelector('#view .sm-list'), 'kembali ke menu');
  eq(ui.setSec, null);
});
t('pengaturan: ketuk tab Pengaturan dari dalam kategori kembali ke menu; Sesuaikan beranda langsung ke Susunan Beranda', () => {
  fresh(); A['set-open'](null, 'fitur');
  A.nav(null, 'set'); eq(ui.setSec, null);
  A['set-go'](null, 'layout');
  eq([ui.view, ui.setSec], ['set', 'layout']);
  ok(document.querySelector('#view .blk-h.sub h2').textContent === 'Susunan Beranda');
  ui.view = 'home'; ui.setSec = null;
});
t('pengaturan: ringkasan menu mengikuti keadaan', () => {
  fresh(); S.settings.gestun = false; S.settings.calendar = true; S.settings.sigOn = false; ui.view = 'set'; ui.setSec = null; render();
  const txt = [...document.querySelectorAll('#view .sm-r small')].map((e) => e.textContent).join('|');
  ok(txt.includes('1 dari 3 aktif'), 'fitur: 1 dari 3 aktif');
  ok(txt.includes('6 dari 6 blok tampil'), 'susunan beranda');
  ui.view = 'home';
});

/* ============ navigasi bawah ============ */
t('navigasi bawah: tiap tab punya label yang terlihat dan tab aktif ditandai', () => {
  fresh(); ui.setSec = null; A.nav(null, 'mut');
  const nv = [...document.querySelectorAll('.nv')];
  eq(nv.map((e) => e.querySelector('span').textContent), ['Beranda', 'Transaksi', 'Analitik', 'Kelola', 'Atur']);
  ok(nv.every((e) => { const r = e.querySelector('span').getBoundingClientRect(); return r.width > 20 && r.height > 5; }), 'label tidak tersembunyi');
  eq(nv.filter((e) => e.classList.contains('on')).map((e) => e.dataset.nav), ['mut'], 'hanya satu tab aktif');
  A.nav(null, 'home');
});

/* ============ siklus tagihan kartu (cetak tgl 15, jatuh tempo tgl 1; hari ini 17 Nov) ============ */
t('siklus kartu: belanja sampai tgl cetak ditagih, jatuh tempo 1 Des; belanja sesudahnya belum ditagih', () => {
  fresh({ cards: [{ id: 'c1', name: 'Kartu A', last4: '1111', limit: 9e6, cut: 15, due: 1, minPct: 10 }], tx: [
    tx({ t: 'exp', acc: 'c1', amt: 400000, cat: 'k1', d: '2026-10-20' }), tx({ t: 'exp', acc: 'c1', amt: 300000, cat: 'k1', d: '2026-11-10' }),
    tx({ t: 'exp', acc: 'c1', amt: 100000, cat: 'k1', d: '2026-11-16' })] }); recalc();
  const b = cardBills(S.cards[0]);
  eq([b.on, b.lastCut, b.nextCut], [true, '2026-11-15', '2026-12-15']);
  eq(b.bills.map((x) => [x.stmt, x.due, x.amt, x.min]), [['2026-11-15', '2026-12-01', 700000, 70000]]);
  eq(b.unbilled, 100000, 'belanja 16 Nov belum ditagih');
  eq(D.debt.c1, 800000, 'total utang tetap utuh');
});
t('siklus kartu: sudah dibayar sesudah tagihan terbit = tidak ada jatuh tempo; bayar sebelum terbit ikut melunasi', () => {
  const base = [tx({ t: 'exp', acc: 'c1', amt: 700000, cat: 'k1', d: '2026-11-10' }), tx({ t: 'exp', acc: 'c1', amt: 100000, cat: 'k1', d: '2026-11-16' })];
  fresh({ cards: [{ id: 'c1', name: 'A', last4: '1', cut: 15, due: 1 }], tx: base.concat(tx({ t: 'pay', acc: 'w1', to: 'c1', amt: 700000, d: '2026-11-16' })) }); recalc();
  eq(cardBills(S.cards[0]).bills, [], 'lunas');
  eq(planFor('2026-12-01'), [], 'tidak ada Tempo 1 Des');
  eq(dueNudge(), '');
  fresh({ cards: [{ id: 'c1', name: 'A', last4: '1', cut: 15, due: 1 }], tx: base.concat(tx({ t: 'pay', acc: 'w1', to: 'c1', amt: 700000, d: '2026-11-14' })) }); recalc();
  eq(cardBills(S.cards[0]).billed, 0, 'pembayaran 14 Nov sudah melunasi belanja 10 Nov sebelum tagihan 15 Nov terbit');
  eq(dueNudge(), '', 'tidak ada peringatan jatuh tempo');
  fresh({ cards: [{ id: 'c1', name: 'A', last4: '1', cut: 15, due: 1 }], tx: base.concat(tx({ t: 'pay', acc: 'w1', to: 'c1', amt: 300000, d: '2026-11-12' })) }); recalc();
  eq(cardBills(S.cards[0]).bills.map((x) => x.amt), [400000], 'bayar sebagian sebelum cetak mengurangi tagihan');
});
t('siklus kartu: bayar lunas termasuk belanja yang belum ditagih tidak memunculkan tagihan palsu', () => {
  fresh({ cards: [{ id: 'c1', name: 'A', last4: '1', cut: 20, due: 8 }], tx: [
    tx({ t: 'exp', acc: 'c1', amt: 300000, cat: 'k1', d: '2026-07-10' }),   /* tagihan 20 Jul */
    tx({ t: 'exp', acc: 'c1', amt: 2000000, cat: 'k1', d: '2026-08-02' }),  /* tagihan 20 Agu */
    tx({ t: 'pay', acc: 'w1', to: 'c1', amt: 2300000, d: '2026-08-05' }),   /* lunas semua, termasuk belanja 2 Agu */
    tx({ t: 'exp', acc: 'c1', amt: 50000, cat: 'k1', d: '2026-11-16' })] }); recalc();
  const b = cardBills(S.cards[0]);
  eq([b.billed, b.unbilled, D.debt.c1], [0, 50000, 50000], 'tagihan + belum ditagih = utang');
  eq(dueNudge(), '', 'tidak ada "terlambat"');
});
t('siklus kartu: pembayaran utang lama di luar aplikasi tidak menghapus tagihan baru', () => {
  fresh({ cards: [{ id: 'c1', name: 'A', last4: '1', cut: 15, due: 1 }], tx: [
    tx({ t: 'pay', acc: 'w1', to: 'c1', amt: 1000000, d: '2026-10-01' }),   /* utang sebelum aplikasi dipakai */
    tx({ t: 'exp', acc: 'c1', amt: 400000, cat: 'k1', d: '2026-11-10' })] }); recalc();
  eq(cardBills(S.cards[0]).bills.map((x) => [x.stmt, x.amt]), [['2026-11-15', 400000]]);
});
t('siklus kartu: tagihan sebelum aplikasi dipakai, pembayaran dilunaskan paling lama dulu', () => {
  fresh({ cards: [{ id: 'c1', name: 'A', last4: '1', cut: 15, due: 1 }], tx: [
    tx({ t: 'exp', acc: 'c1', amt: 200000, cat: 'k1', d: '2026-10-05' }),   /* tagihan 15 Okt */
    tx({ t: 'exp', acc: 'c1', amt: 700000, cat: 'k1', d: '2026-11-10' }),   /* tagihan 15 Nov */
    tx({ t: 'pay', acc: 'w1', to: 'c1', amt: 500000, d: '2026-11-16' })] }); recalc();
  const b = cardBills(S.cards[0]);
  eq(b.bills.map((x) => [x.stmt, x.amt]), [['2026-11-15', 400000]], 'tagihan Okt lunas dulu, Nov sisa 400 rb');
  eq(b.bills[0].due, '2026-12-01');
});
t('siklus kartu: tagihan lama belum dibayar = terlambat dan tetap muncul', () => {
  fresh({ cards: [{ id: 'c1', name: 'A', last4: '1', cut: 15, due: 1 }], tx: [tx({ t: 'exp', acc: 'c1', amt: 200000, cat: 'k1', d: '2026-10-05' })] }); recalc();
  const b = cardBills(S.cards[0]);
  eq(b.bills.map((x) => [x.stmt, x.due]), [['2026-10-15', '2026-11-01']]);
  ok(dueNudge().includes('terlambat 16 hari'), 'pengingat menyebut terlambat');
  eq(planFor('2026-11-01').map((x) => x.k), ['due'], 'tampil di 1 Nov');
});
t('siklus kartu: kalender menandai Tempo di 1 Des dan Cetak di 15 Des', () => {
  fresh({ cards: [{ id: 'c1', name: 'A', last4: '1', cut: 15, due: 1 }], tx: [
    tx({ t: 'exp', acc: 'c1', amt: 700000, cat: 'k1', d: '2026-11-10' }), tx({ t: 'exp', acc: 'c1', amt: 100000, cat: 'k1', d: '2026-11-16' })] }); recalc();
  eq(planFor('2026-12-01').map((x) => [x.k, x.amt]), [['due', 700000]]);
  eq(planFor('2026-12-15').map((x) => [x.k, x.amt]), [['cut', 100000]], 'cetak berikutnya, perkiraan dari belanja baru');
  eq(planFor('2026-11-15'), [], 'tanggal cetak yang sudah lewat tidak jadi rencana');
});
t('siklus kartu: Bayar terisi tagihan terbit (bukan seluruh utang), chip Tagihan dan Minimum', () => {
  fresh({ cards: [{ id: 'c1', name: 'A', last4: '1', cut: 15, due: 1, minPct: 10 }], tx: [
    tx({ t: 'exp', acc: 'c1', amt: 700000, cat: 'k1', d: '2026-11-10' }), tx({ t: 'exp', acc: 'c1', amt: 100000, cat: 'k1', d: '2026-11-16' })] }); recalc();
  openPay('c1');
  eq(ui.amt.expr, '700000');
  ok(document.querySelector('#panel').innerHTML.includes('data-action="p-bill"'), 'chip Tagihan');
  A['p-min'](); eq(ui.amt.expr, '70000');
  A['p-full'](); eq(ui.amt.expr, '800000', 'Lunas = seluruh utang');
  A['p-bill'](); eq(ui.amt.expr, '700000');
  ui.sheet = null; renderSheet();
});
t('siklus kartu: tanpa tgl cetak memakai cara lama (seluruh utang, jatuh tempo berikutnya)', () => {
  fresh({ cards: [{ id: 'c1', name: 'A', last4: '1', due: 20 }], tx: [tx({ t: 'exp', acc: 'c1', amt: 300000, cat: 'k1', d: '2026-11-10' })] }); recalc();
  eq(cardBills(S.cards[0]).on, false);
  eq(planFor('2026-11-20').map((x) => [x.k, x.amt]), [['due', 300000]]);
  ok(dueNudge().includes('3 hari lagi'));
});

/* ============ tagihan berulang dan tanggal ============ */
t('tanggal: monShift lintas tahun', () => {
  eq(monShift('2026-12', 1), '2027-01');
  eq(monShift('2026-01', -1), '2025-12');
  eq(monShift('2026-11', 0), '2026-11');
});
t('tanggal: recDate menyesuaikan akhir bulan', () => {
  eq(recDate({ day: 31 }, '2027-02'), '2027-02-28');
  eq(recDate({ day: 31 }, '2028-02'), '2028-02-29', 'tahun kabisat');
  eq(recDate({ day: 15 }, '2026-11'), '2026-11-15');
});
t('tanggal: nextOcc dan daysTo (hari ini 17 Nov)', () => {
  eq(ymd(nextOcc(20)), '2026-11-20');
  eq(daysTo(nextOcc(20)), 3);
  eq(ymd(nextOcc(10)), '2026-12-10', 'tanggal sudah lewat -> bulan depan');
  eq(ymd(nextOcc(31)), '2026-11-30', 'dijepit ke akhir bulan');
  eq(daysTo(nextOcc(17)), 0);
});
t('berulang: membuat transaksi yang terlewat, tidak yang belum tiba', () => {
  fresh({ recur: [{ id: 'r1', t: 'exp', acc: 'w1', amt: 100000, cat: 'k1', day: 31, last: '2026-08' }] });
  const n = runRecur();
  eq(n, 2, 'Sep dan Okt dibuat; Nov (30) belum tiba');
  eq(S.tx.map((x) => x.d).sort(), ['2026-09-30', '2026-10-31']);
  eq(S.recur[0].last, '2026-10');
});
t('berulang: tanggal yang sudah lewat bulan ini ikut dibuat', () => {
  fresh({ recur: [{ id: 'r1', t: 'inc', acc: 'w1', amt: 5000000, cat: 'k2', day: 10, last: '2026-09' }] });
  eq(runRecur(), 2);
  eq(S.tx.map((x) => x.d).sort(), ['2026-10-10', '2026-11-10']);
});
t('berulang: dijalankan dua kali tidak menggandakan', () => {
  fresh({ recur: [{ id: 'r1', t: 'exp', acc: 'w1', amt: 100000, cat: 'k1', day: 5, last: '2026-08' }] });
  runRecur(); const n = S.tx.length;
  eq(runRecur(), 0); eq(S.tx.length, n);
});

/* ============ agregat ============ */
t('catMonth: hanya bulan ini dan jenis yang sesuai', () => {
  fresh({
    tx: [
      tx({ t: 'exp', acc: 'w1', amt: 100000, cat: 'k1', d: '2026-11-03' }),
      tx({ t: 'exp', acc: 'w1', amt: 50000, cat: 'k1', sub: 'Kopi', d: '2026-11-04' }),
      tx({ t: 'exp', acc: 'w1', amt: 999000, cat: 'k1', d: '2026-10-30' }),
      tx({ t: 'inc', acc: 'w1', amt: 700000, cat: 'k2', d: '2026-11-01' }),
      tx({ t: 'exp', acc: 'w1', amt: 12000, d: '2026-11-05' })
    ]
  }); recalc();
  const e = catMonth('exp'), i = catMonth('inc');
  eq(e.tot, 150000, 'bulan lalu dan tanpa kategori tidak dihitung');
  eq(e.cats.k1, 150000);
  eq(i.tot, 700000);
});
t('series: titik terakhir sama dengan saldo dan tagihan sekarang', () => {
  fresh({
    tx: [
      tx({ t: 'inc', acc: 'w1', amt: 300000, cat: 'k2', d: '2026-11-01' }),
      tx({ t: 'exp', acc: 'c1', amt: 120000, cat: 'k1', d: '2026-11-05' }),
      tx({ t: 'xfer', acc: 'w1', to: 'w2', amt: 50000, d: '2026-11-09' })
    ]
  }); recalc();
  const s = series(), last = s[s.length - 1];
  eq(s[0].d, '2026-11-01');
  eq(last.d, '2026-11-17');
  eq(last.a, Object.values(D.bal).reduce((a, b) => a + b, 0));
  eq(last.l, 120000);
});
t('grpBal: jumlah saldo dompet dalam kelompok', () => {
  fresh({ tx: [tx({ t: 'exp', acc: 'w1', amt: 100000, cat: 'k1' })] }); recalc();
  eq(grpBal(S.groups[0]), 1400000);
});

/* ============ normalisasi data (impor / data lama) ============ */
t('normalize: objek kosong tidak error dan menghasilkan struktur lengkap', () => {
  const s = normalize({});
  ['groups', 'wallets', 'pools', 'cards', 'cats', 'tx', 'recur', 'purs'].forEach((k) => ok(Array.isArray(s[k]), k));
  ok(s.settings.owned.includes('kubus'), 'Kubus selalu dimiliki');
  eq(s.settings.mascotChar, 'kubus');
});
t('normalize: nilai pengaturan tidak sah direset', () => {
  const s = normalize({ settings: { wl: 'ungu', mascot: 'x', stk: 'apa', owned: ['bukan-ada'], mascotChar: 'hantu' } });
  eq(s.settings.wl, 'neon'); eq(s.settings.mascot, 'on'); eq(s.settings.stk, 'badge');
  eq(s.settings.owned, ['kubus']); eq(s.settings.mascotChar, 'kubus');
});
t('normalize: transaksi berulang dibersihkan', () => {
  const s = normalize({ recur: [
    { id: 'a', t: 'exp', amt: 0, day: 5 }, { id: 'b', t: 'xfer', amt: 100, day: 5 },
    { id: 'c', t: 'exp', amt: '1500.7', day: 99, last: 'rusak' }, null
  ] });
  eq(s.recur.length, 1);
  eq(s.recur[0].amt, 1501); eq(s.recur[0].day, 31);
  ok(/^\d{4}-\d{2}$/.test(s.recur[0].last), 'last diperbaiki');
});
t('normalize: kartu dengan dompet terhubung yang hilang dikosongkan', () => {
  const s = normalize({ wallets: [{ id: 'w1', g: 'g', name: 'A' }], cards: [{ id: 'c1', wallet: 'w1' }, { id: 'c2', wallet: 'hilang' }, { id: 'c3' }] });
  eq(s.cards.map((c) => c.wallet), ['w1', '', '']);
  eq(s.cards[0].minPct, 10);
});
t('normalize: peruntukan teks lama menjadi daftar bernama', () => {
  const s = normalize({ wallets: [{ id: 'w1', g: 'g', name: 'A', p: 'Liburan' }, { id: 'w2', g: 'g', name: 'B', p: 'liburan' }] });
  eq(s.purs.length, 1, 'nama sama (tanpa peduli huruf) dipakai bersama');
  eq(s.wallets[0].pu, s.wallets[1].pu);
  eq(s.wallets[0].p, undefined);
});
t('normalize: anggaran negatif atau teks menjadi 0', () => {
  const s = normalize({ cats: [{ id: 'x', t: 'exp', budget: -5 }, { id: 'y', t: 'exp', budget: '250000.4' }] });
  eq(s.cats[0].budget, 0); eq(s.cats[1].budget, 250000);
});

/* ============ data contoh ============ */
t('contoh: konsisten, tanpa NaN, semua akun dikenal', () => {
  S = makeSample(); recalc();
  ok(S.tx.length > 100, 'banyak transaksi');
  ok(Object.values(D.bal).every(Number.isFinite), 'saldo angka');
  ok(Object.values(D.debt).every(Number.isFinite), 'tagihan angka');
  const ids = new Set([...S.wallets, ...S.cards].map((a) => a.id));
  ok(S.tx.every((x) => x.t === 'gfee' || ids.has(x.acc)), 'akun tiap transaksi ada (biaya admin gestun memang tanpa akun)');
  ok(S.tx.every((x) => x.t !== 'xfer' && x.t !== 'pay' || ids.has(x.to)), 'tujuan ada');
  ok(S.tx.every((x) => x.d <= '2026-11-17'), 'tidak ada tanggal masa depan');
  ok(S.tx.every((x) => x.amt > 0), 'nominal positif');
});
t('contoh: deterministik (dua kali bangun sama)', () => {
  const a = makeSample(), b = makeSample();
  eq(a.tx.length, b.tx.length);
  eq(a.tx.reduce((s, x) => s + x.amt, 0), b.tx.reduce((s, x) => s + x.amt, 0));
});

/* ============ uji asap: halaman & sheet terbuka tanpa error JS ============ */
/* ============ cicilan kartu kredit (hari ini 17 Nov 2026) ============ */
t('cicilan: dibagi rata ke tagihan berturut-turut, limit terpakai penuh', () => {
  fresh({ cards: [{ id: 'c1', name: 'A', last4: '1', limit: 20e6, cut: 15, due: 1 }], tx: [tx({ id: 'L', t: 'exp', acc: 'c1', amt: 6e6, cat: 'k1', d: '2026-10-10', ins: { n: 6 } })] }); recalc();
  const b = cardBills(S.cards[0]);
  eq(D.debt.c1, 6e6, 'limit terpakai seluruh pokok');
  eq(b.bills.map((x) => [x.stmt, x.due, x.amt]), [['2026-10-15', '2026-11-01', 1e6], ['2026-11-15', '2026-12-01', 1e6]]);
  eq([b.billed, b.unbilled, b.later], [2e6, 1e6, 3e6]);
  eq(b.ins.L.billed, 2); eq(insLbl(S.tx[0]), 'Cicilan 2/6');
  eq(cardDueAmt(S.cards[0]), 2e6, 'yang perlu dibayar sekarang hanya bagian yang sudah ditagih');
  const i = insInfo(S.tx[0]); eq([i.per, i.left, i.end], [1e6, 4e6, '2027-03']);
});
t('cicilan: sisa pembagian masuk ke angsuran pertama', () => {
  eq(insParts({ amt: 1000001, ins: { n: 3 } }), [333335, 333333, 333333]);
  eq(insParts({ amt: 5000 }), [5000], 'tanpa cicilan: satu bagian');
});
t('cicilan: belanja sesudah tgl cetak mulai ditagih bulan berikutnya', () => {
  fresh({ cards: [{ id: 'c1', name: 'A', last4: '1', limit: 20e6, cut: 15, due: 1 }], tx: [tx({ id: 'L', t: 'exp', acc: 'c1', amt: 3e6, cat: 'k1', d: '2026-11-17', ins: { n: 3 } })] }); recalc();
  const b = cardBills(S.cards[0]);
  eq([b.billed, b.unbilled, b.later, b.ins.L.billed], [0, 1e6, 2e6, 0]);
  eq(insLbl(S.tx[0]), 'Cicilan 3×'); eq(insInfo(S.tx[0]).end, '2027-02');
});
t('cicilan: bayar lebih dari tagihan melunasi angsuran berikutnya lebih awal', () => {
  const base = [tx({ id: 'L', t: 'exp', acc: 'c1', amt: 6e6, cat: 'k1', d: '2026-10-10', ins: { n: 6 } })];
  fresh({ cards: [{ id: 'c1', name: 'A', last4: '1', limit: 20e6, cut: 15, due: 1 }], tx: base.concat(tx({ t: 'pay', acc: 'w1', to: 'c1', amt: 3.5e6, d: '2026-11-16' })) }); recalc();
  const b = cardBills(S.cards[0]);
  eq([b.billed, b.unbilled, b.later], [0, 0, 2.5e6], 'dua tagihan lunas, angsuran Des lunas, Jan tinggal separuh');
  eq(D.debt.c1, 2.5e6);
});
t('cicilan: kartu tanpa tgl cetak menagih per bulan kalender', () => {
  fresh({ tx: [tx({ id: 'L', t: 'exp', acc: 'c1', amt: 3e6, cat: 'k1', d: '2026-10-05', ins: { n: 3 } }), tx({ t: 'exp', acc: 'c1', amt: 200000, cat: 'k1' })] }); recalc();
  const c = S.cards[0], b = cardBills(c);
  eq([b.later, b.ins.L.billed], [1e6, 2]);
  eq(cardDueAmt(c), 2.2e6, 'utang dikurangi angsuran Desember');
  openPay('c1'); eq(ui.amt.expr, '2200000', 'bayar kartu terisi jumlah yang perlu dibayar sekarang');
  ok(document.querySelector('#panel [data-action="p-bill"]'), 'ada pilihan Tagihan'); A['p-full'](); eq(ui.amt.expr, '3200000', 'Lunas = seluruh utang');
  closeSheet();
});
t('cicilan: form hanya muncul untuk pengeluaran kartu; menyimpan tenor + bunga sebagai catatan terpisah', () => {
  const insSave = (o) => { S.settings.sigOn = false; openNew({ type: 'exp', acc: 'c1' }); Object.assign(ui.flow, { cat: 'k1', step: 3, note: 'Laptop' }, o); ui.amt.expr = '6000000'; renderSheet(); A.fsave(); };
  fresh({ cards: [{ id: 'c1', name: 'A', last4: '1', limit: 20e6, cut: 15, due: 1 }] });
  openNew({ type: 'exp', acc: 'w1' }); Object.assign(ui.flow, { cat: 'k1', step: 3 }); renderSheet();
  ok(!document.querySelector('#panel .ins-row'), 'dompet: tidak ada pilihan cicilan'); closeSheet();
  openNew({ type: 'exp', acc: 'c1' }); Object.assign(ui.flow, { cat: 'k1', step: 3 }); renderSheet();
  ok(document.querySelector('#panel .ins-row'), 'kartu: ada pilihan cicilan');
  A.fins(null, '6'); ok(document.querySelector('#panel [data-action="fins"][role="switch"]') && !document.querySelector('#panel [data-action="frep"]'), 'cicilan tidak bisa sekaligus berulang');
  const r = document.querySelector('#f_insr'); r.value = '1,5'; r.dispatchEvent(new Event('input', { bubbles: true }));
  eq(ui.flow.ins, { n: 6, r: 1.5 }); closeSheet();
  insSave({ ins: { n: 6, r: 1.5 }, rep: true });
  const L = S.tx.find((x) => x.note === 'Laptop'), F = S.tx.find((x) => x.insOf === L.id);
  eq(L.ins, { n: 6, r: 1.5 }); eq(S.recur.length, 0, 'tidak dibuat berulang');
  eq([F.amt, F.sub, F.cat, F.ins], [540000, 'Bunga', adminCatId(), { n: 6 }], 'bunga flat 1,5% × 6 bulan');
  eq(D.debt.c1, 6540000); eq(insInfo(L).per, 1090000, 'angsuran per bulan termasuk bunga');
});
t('cicilan: membuka catatan bunga membuka belanjanya; ubah dan hapus ikut membawa bunga', () => {
  const insSave = (o) => { S.settings.sigOn = false; openNew({ type: 'exp', acc: 'c1' }); Object.assign(ui.flow, { cat: 'k1', step: 3, note: 'Laptop' }, o); ui.amt.expr = '6000000'; renderSheet(); A.fsave(); };
  fresh({ cards: [{ id: 'c1', name: 'A', last4: '1', limit: 20e6, cut: 15, due: 1 }] }); insSave({ ins: { n: 3, r: 2 } });
  const L = S.tx.find((x) => x.note === 'Laptop'), F = S.tx.find((x) => x.insOf === L.id);
  eq(F.amt, 360000);
  openEdit(F.id); eq([ui.flow.id, ui.flow.ins], [L.id, { n: 3, r: 2 }]);
  ui.flow.ins.r = 0; A.fsave();
  ok(!S.tx.some((x) => x.insOf === L.id), 'bunga 0%: catatan bunga dihapus'); eq(L.ins, { n: 3 });
  openEdit(L.id); ui.flow.ins.r = 1; A.fsave(); eq(S.tx.filter((x) => x.insOf === L.id).map((x) => x.amt), [180000], 'bunga dibuat ulang, tidak dobel');
  openEdit(L.id); A.fins(null, '0'); A.fsave();
  ok(!L.ins && !S.tx.some((x) => x.insOf), 'cicilan dimatikan: kembali belanja biasa');
  openEdit(L.id); A.fins(null, '12'); ui.flow.ins.r = 1; A.fsave();
  const b = document.createElement('button'); A['tx-del'](b, null, L.id); A['tx-del'](b, null, L.id);
  eq(S.tx.length, 0, 'hapus belanja ikut menghapus bunganya');
});
t('cicilan: data rusak dibersihkan saat dimuat', () => {
  const s = normalize({ wallets: [{ id: 'w1', name: 'W' }], cards: [{ id: 'c1', name: 'K', last4: '1' }], cats: [{ id: 'k1', t: 'exp', name: 'X' }], tx: [
    { id: 'a', d: '2026-11-01', t: 'exp', acc: 'w1', amt: 100, ins: { n: 3 } },
    { id: 'b', d: '2026-11-01', t: 'exp', acc: 'c1', amt: 100, ins: { n: 1 } },
    { id: 'c', d: '2026-11-01', t: 'exp', acc: 'c1', amt: 100, ins: { n: '6', r: 50 } },
    { id: 'd', d: '2026-11-01', t: 'exp', acc: 'c1', amt: 100, ins: 'x' },
    { id: 'e', d: '2026-11-01', t: 'exp', acc: 'c1', amt: 100, insOf: 'hilang' },
    { id: 'f', d: '2026-11-01', t: 'inc', acc: 'c1', amt: 100, ins: { n: 3 } }] });
  eq(s.tx.map((x) => [x.id, x.ins || null, x.insOf || null]), [['a', null, null], ['b', null, null], ['c', { n: 6, r: 10 }, null], ['d', null, null], ['e', null, null], ['f', null, null]]);
});

/* ============ catatan pemakaian Kelola (hanya lokal) ============ */
t('pemakaian Kelola: menghitung buka tab, ubah, tambah, urutkan; tidak ikut cadangan', () => {
  fresh(); safeStorage.del('penniq.kc'); safeStorage.del('penniq.mg'); ui.view = 'home'; ui.mg = 'wallet'; render();
  A.nav(null, 'manage'); A.mgtab(null, 'cat'); A.mgtab(null, 'cat'); A.mgsort(); A.mgsort();
  A.fedit(null, 'cat', 'k1'); closeSheet(); A.fnew(null, 'cat'); closeSheet();
  A.mgtab(null, 'card'); A.fedit(null, 'pool', 'x'); closeSheet();
  const o = kcGet();
  eq([o.v, o.tab.menu, o.tab.cat, o.tab.card, o.sort, o.open.cat, o.add.cat, o.open.card], [1, 1, 1, 1, 1, 1, 1, 1]);
  A.nav(null, 'manage'); eq(kcGet().v, 1, 'tetap di Kelola tidak dihitung lagi');
  ok(!JSON.stringify(S).includes('penniq.kc') && !('kc' in S), 'tidak masuk data/cadangan');
  ui.view = 'set'; ui.setSec = 'ekspor'; render();
  ok(document.querySelector('.kc-t'), 'rincian tampil di Atur → Ekspor & impor');
  const b = document.createElement('button'); A['kc-reset'](b); A['kc-reset'](b); eq(kcGet().v, 0, 'mulai ulang');
  ui.setSec = null; ui.view = 'home'; render();
});

t('pemakaian semua halaman: halaman, sheet, simpan berhasil, geser jauh', () => {
  fresh(); safeStorage.del('penniq.kc'); ui.view = 'home'; render();
  A.nav(null, 'mut'); A.nav(null, 'mut'); A.nav(null, 'an'); A.nav(null, 'home');
  let o = kcGet();
  eq([o.page.mut, o.page.an, o.page.home], [1, 1, 1], 'pindah halaman dihitung, tetap di halaman tidak');
  openNew({ type: 'exp', acc: S.wallets[0].id }); ui.flow.cat = S.cats.find((c) => c.t === 'exp').id; ui.flow.step = 3; ui.amt.expr = '12000'; renderSheet(); renderSheet();
  eq(kcGet().sheet.flow, 1, 'sheet dihitung sekali per buka');
  A.fsave(); o = kcGet();
  eq(o.done['catat-keluar'], 1, 'simpan berhasil dihitung');
  openNew({ type: 'exp' }); closeSheet(); eq(kcGet().done['catat-keluar'], 1, 'batal tidak dihitung');
  openPay(S.cards[0].id); ui.amt.expr = '1000'; A['p-save'](); eq(kcGet().done['bayar-kartu'], 1);
  openForm('wallet'); closeSheet(); eq(kcGet().sheet['form-wallet'], 1);
  ui.kcDeep = 0; window.scrollTo(0, innerHeight * 3); window.dispatchEvent(new Event('scroll'));
  ok(!ui.sheet && (kcGet().deep.home || 0) <= 1, 'geser jauh paling banyak sekali per kunjungan');
  ok(!JSON.stringify(S).includes('penniq.kc'), 'tidak masuk data/cadangan');
  ui.view = 'set'; ui.setSec = 'ekspor'; render();
  const txt = document.querySelector('.kc').textContent;
  ok(/Beranda/.test(txt) && /Catat pengeluaran/.test(txt) && /Bayar kartu/.test(txt), 'rincian menampilkan halaman dan simpan');
  ui.setSec = null; ui.view = 'home'; render(); window.scrollTo(0, 0);
});

/* ============ Beranda Fase 2: tab Dompet / Kartu / Anggaran / Mutasi ============ */
t('beranda: blok selain grafik & aksi jadi tab, tab diingat di perangkat, bukan di data', () => {
  fresh(); safeStorage.del('penniq.bt'); ui.hmTab = ''; ui.view = 'home'; render();
  const tabs = () => [...document.querySelectorAll('.hm-tabs [role=tab]')];
  eq(tabs().map((b) => b.dataset.arg), ['wallets', 'cards', 'budget', 'tx'], 'urutan bawaan: Dompet dulu');
  eq(tabs().filter((b) => b.getAttribute('aria-selected') === 'true').map((b) => b.dataset.arg), ['wallets'], 'Dompet terbuka bawaan');
  ok(document.querySelector('#hmp .wg') && !document.querySelector('#hmp .wl'), 'hanya isi tab Dompet yang tampil');
  ok(document.querySelector('#chart') && document.querySelector('.acts'), 'grafik dan aksi tetap di atas');
  ok(!document.querySelector('.split.sub'), 'Total aset/Tagihan pindah ke tab');
  ok(/Rp/.test(document.querySelector('#hmt-cards small').textContent), 'tab Kartu menampilkan tagihan');
  A['hm-tab'](tabs()[1], 'cards');
  ok(document.querySelector('#hmp .blk-h') && /Kartu kredit/.test(document.querySelector('#hmp').textContent), 'tab Kartu tampil');
  eq(safeStorage.get('penniq.bt'), 'cards', 'diingat');
  ok(!JSON.stringify(S).includes('penniq.bt') && !('hmTab' in S.settings), 'tidak masuk data/cadangan');
  ui.hmTab = ''; render(); eq(document.querySelector('[aria-selected=true]').dataset.arg, 'cards', 'dibuka lagi: tab terakhir');
  S.settings.layout.find((b) => b.id === 'cards').on = false; render();
  ok(!document.querySelector('#hmt-cards'), 'tab yang disembunyikan hilang');
  eq(document.querySelector('[aria-selected=true]').dataset.arg, 'wallets', 'jatuh ke tab pertama yang tampil');
  S.settings.privacy = true; render(); ok(!/\d/.test(document.querySelector('#hmt-wallets small').textContent), 'mode privasi menyembunyikan angka tab');
  S.settings.privacy = false;
  S.settings.layout.forEach((b) => { b.on = ['chart', 'wallets'].includes(b.id); }); render();
  ok(!document.querySelector('.hm-tabs') && document.querySelector('.wsum') && document.querySelector('.split.sub'), 'satu bagian saja: tanpa tab, tampilan lama');
  safeStorage.del('penniq.bt'); ui.hmTab = '';
});

t('beranda: panah kiri/kanan pindah tab', () => {
  fresh(); safeStorage.del('penniq.bt'); ui.hmTab = ''; ui.view = 'home'; render();
  const cur = () => document.querySelector('[aria-selected=true]');
  cur().dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
  eq(cur().dataset.arg, 'cards'); eq(document.activeElement && document.activeElement.dataset.arg, 'cards', 'fokus ikut');
  cur().dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true })); eq(cur().dataset.arg, 'wallets');
  cur().dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true })); eq(cur().dataset.arg, 'tx', 'berputar');
  safeStorage.del('penniq.bt'); ui.hmTab = '';
});

t('beranda: susunan lama yang belum diubah tampil Dompet dulu tanpa menulis data; diurutkan sendiri tetap dihormati', () => {
  fresh(); safeStorage.del('penniq.bt'); safeStorage.del('penniq.lo'); ui.hmTab = ''; ui.view = 'home';
  const old = ['chart', 'actions', 'cards', 'wallets', 'budget', 'tx'];
  S.settings.layout = old.map((id) => ({ id, on: true })); render();
  const tabs = () => [...document.querySelectorAll('.hm-tabs [role=tab]')].map((b) => b.dataset.arg);
  eq(tabs(), ['wallets', 'cards', 'budget', 'tx'], 'tampil urutan baru');
  eq(S.settings.layout.map((b) => b.id), old, 'data tidak diubah');
  ui.view = 'set'; ui.setSec = 'layout'; render();
  A.ldown(null, null, 'tx');
  eq(S.settings.layout.map((b) => b.id), ['chart', 'actions', 'wallets', 'cards', 'budget', 'tx'], 'turun di posisi terakhir: urutan baru disimpan, tidak bergeser');
  A.lup(null, null, 'cards');
  eq(S.settings.layout.map((b) => b.id), ['chart', 'actions', 'cards', 'wallets', 'budget', 'tx'], 'pengguna sengaja menaruh Kartu dulu');
  ui.view = 'home'; render();
  eq(tabs(), ['cards', 'wallets', 'budget', 'tx'], 'urutan pilihan pengguna dihormati');
  ok(!JSON.stringify(S).includes('penniq.lo'), 'penanda hanya di perangkat');
  ui.setSec = null; safeStorage.del('penniq.bt'); safeStorage.del('penniq.lo'); ui.hmTab = '';
});

t('transaksi: Filter membuka pilihan, filter aktif tampil sebagai label yang bisa dihapus', () => {
  fresh({ tx: [tx({ t: 'exp', amt: 20000, acc: 'w1', cat: 'k1', d: '2026-11-17' }), tx({ t: 'exp', amt: 15000, acc: 'w1', cat: 'k1', d: '2026-11-16' }), tx({ t: 'inc', amt: 500000, acc: 'w2', cat: 'k2', d: '2026-11-15' }), tx({ t: 'exp', amt: 7000, acc: 'w2', cat: 'k1', d: '2026-11-14' })] }); ui.view = 'mut'; ui.mutF = 'all'; ui.mutFO = false; ui.mutS = false; ui.mutQ = ''; render();
  ok(!document.querySelector('#mutfl'), 'pilihan filter tertutup bawaan');
  eq(document.querySelector('.mfb').getAttribute('aria-expanded'), 'false');
  A.mutfo(); ok(document.querySelector('#mutfl .chip'), 'pilihan terbuka');
  A.mutf(document.querySelector('#mutfl [data-arg=exp]'), 'exp');
  ok(!document.querySelector('#mutfl'), 'pilihan menutup setelah memilih');
  ok(/Keluar/.test(document.querySelector('.mfa').textContent), 'label filter aktif');
  ok([...document.querySelectorAll('#mutBody .tr2 .lr b')].every((b) => /−/.test(b.textContent)), 'hanya pengeluaran');
  A.mutf(document.querySelector('.mfx'), 'all'); ok(!document.querySelector('.mfa'), 'label hilang setelah dihapus');
});

t('transaksi: semua hari terbuka, judul hari bukan tombol, kartu bulan berisi deret bulan dan Selisih', () => {
  fresh({ tx: [tx({ t: 'exp', amt: 20000, acc: 'w1', cat: 'k1', d: '2026-11-17' }), tx({ t: 'exp', amt: 15000, acc: 'w1', cat: 'k1', d: '2026-11-16' }), tx({ t: 'inc', amt: 500000, acc: 'w2', cat: 'k2', d: '2026-11-15' }), tx({ t: 'exp', amt: 7000, acc: 'w2', cat: 'k1', d: '2026-11-14' })] }); ui.view = 'mut'; ui.mutF = 'all'; ui.mutFO = false; ui.mutQ = ''; ui.mutS = false; render();
  const days = [...document.querySelectorAll('#mutBody .md')];
  eq(days.length, 4, 'empat hari'); ok( days.every((d) => d.classList.contains('open') && d.querySelector('.tr2')), 'semua hari menampilkan transaksinya');
  ok(!document.querySelector('#mutBody .md button.dh3') && document.querySelector('#mutBody h3.dhs'), 'judul hari = h3');
  ok(document.querySelector('.mhero #mtabs .mm.on') && document.querySelector('.mhero .msum3'), 'deret bulan + Selisih di satu kartu');
  const b = document.querySelector('.msum3'); A.msumt(b);
  ok(document.querySelector('#msd').classList.contains('open') && b.getAttribute('aria-expanded') === 'true', 'rincian masuk/keluar terbuka');
  A.msumt(b); ui.msumO = false;
  S.settings.privacy = true; render(); ok(!/\d/.test(document.querySelector('.msum3 .ms-v').textContent), 'mode privasi menyembunyikan Selisih');
  S.settings.privacy = false;
  A.muts(); const q = document.querySelector('#mutq'); q.value = 'zzzz-tidak-ada'; q.dispatchEvent(new Event('input', { bubbles: true }));
  ok(document.querySelector('#mtabs .mm.on'), 'deret bulan tetap ada setelah mencari');
  ok(/Tidak ada transaksi/.test(document.querySelector('#mutBody').textContent), 'hasil cari kosong');
  A.muts(); render();
});

t('transaksi: ketuk batang hari → daftar melompat ke hari itu; hari dengan rencana membuka panel', () => {
  fresh({ tx: [tx({ t: 'exp', amt: 20000, acc: 'w1', cat: 'k1', d: '2026-11-17' }), tx({ t: 'exp', amt: 15000, acc: 'w1', cat: 'k1', d: '2026-11-16' }), tx({ t: 'inc', amt: 500000, acc: 'w2', cat: 'k2', d: '2026-11-15' }), tx({ t: 'exp', amt: 7000, acc: 'w2', cat: 'k1', d: '2026-11-14' })] }); ui.view = 'mut'; ui.mutF = 'all'; ui.mutQ = ''; ui.mutS = false; ui.mutSel = ''; ui.calFull = false; render();
  const bars = [...document.querySelectorAll('.cbars .cd.has')];
  const jump = bars.find((b) => document.getElementById('md-' + b.dataset.arg) && !planFor(b.dataset.arg).length);
  ok(jump, 'ada hari bertransaksi tanpa rencana');
  A.mutcal(jump, jump.dataset.arg);
  eq(ui.mutSel, '', 'tidak membuka panel');
  ok(document.getElementById('md-' + jump.dataset.arg).classList.contains('flash'), 'judul hari disorot');
  ok(jump.classList.contains('sel'), 'batang terpilih ditandai');
  const plan = bars.find((b) => planFor(b.dataset.arg).length);
  if (plan) { A.mutcal(plan, plan.dataset.arg); eq(ui.mutSel, plan.dataset.arg, 'hari dengan rencana: panel terbuka'); A.mutcalx(); }
});

const smoke = [];
const s = (name, code) => smoke.push([name, code]);
['home', 'mut', 'an', 'set'].forEach((v) => s('halaman ' + v, `ui.setSec=null;ui.view='${v}';render()`));
['umum', 'cadangan', 'tampilan', 'layout', 'fitur', 'ekspor', 'hapus'].forEach((k) => s('Pengaturan → ' + k, `ui.view='set';ui.setSec='${k}';render()`));
['wallet', 'cat', 'rec', 'group', 'pur', 'card'].forEach((m) => s('Kelola → ' + m, `ui.view='manage';ui.mg='${m}';render()`));
s('Beranda dengan mode privasi', `S.settings.privacy=true;ui.view='home';render();S.settings.privacy=false;render()`);
s('sheet Catat pengeluaran', `ui.view='home';render();openNew({t:'exp'})`);
s('sheet Ubah transaksi', `openEdit(S.tx.find(x=>x.t==='exp').id)`);
s('sheet Transfer', `openXfer(S.wallets[0].id);ui.amt.expr='1000';updateAmt()`);
s('sheet Bayar kartu', `openPay(S.cards[0].id);ui.amt.expr='1000';updateAmt()`);
s('sheet Gestun', `openGest(S.cards[0].id);ui.amt.expr='1000000';ui.gest.feeVal='3';updateAmt()`);
s('sheet Detail dompet', `ui.accd={id:S.wallets[0].id};ui.sheet='accd';renderSheet()`);
s('sheet Detail kartu', `ui.accd={id:S.cards[0].id};ui.sheet='accd';renderSheet()`);
s('sheet Catat cicilan', `openNew({type:'exp',acc:S.cards[0].id});ui.flow.cat=S.cats.find(c=>c.t==='exp').id;ui.flow.step=3;ui.flow.ins={n:6,r:1};ui.amt.expr='1200000';renderSheet();updateAmt()`);
s('sheet Tambah dompet', `openForm('wallet')`);
s('sheet Tambah kategori', `openForm('cat')`);
s('sheet Ekspor cadangan', `ui.backup={mode:'export'};ui.sheet='backup';renderSheet()`);
s('sheet Koleksi teman', `openKoleksi()`);
s('Koleksi: bungkus terbuka & hasil', `openKoleksi();ui.mk={phase:'tearing',res:{c:MK[0],isNew:true}};renderSheet();ui.mk.phase='reveal';renderSheet()`);

module.exports = { cases, smoke };
