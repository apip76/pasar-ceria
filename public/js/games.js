/* =========================================================
   Pasar Ceria — MINIGAME
   ========================================================= */
const SEMUA = URUT_TIER;

/* Daftar game: tier = kelompok usia yang melihat game ini di menu */
const GAMES = [
  { id: 'kiki',       ico: '🦌', nama: 'Ketuk Teman Kiki',  tier: ['b1', 'b2'],
    sub: t => t === 'b1' ? 'Warna • Bentuk • Hitung 1–3' : 'Warna • Bentuk • Hitung 1–10' },
  { id: 'hewan',      ico: '🐘', nama: 'Tebak Hewan',       tier: ['b1', 'b2', 'sd1'],
    sub: t => t === 'sd1' ? 'Suara & makanan hewan' : 'Kenali hewan & suaranya' },
  { id: 'kata',       ico: '🔤', nama: 'Main Kata',         tier: ['b2', 'sd1', 'sd2'],
    sub: t => t === 'b2' ? 'Huruf awal sebuah kata' : t === 'sd1' ? 'Lengkapi huruf yang hilang' : 'Susun kata & ejaan baku' },
  { id: 'matematika', ico: '🧮', nama: 'Matematika Kilat',  tier: ['sd1', 'sd2'],
    sub: t => t === 'sd1' ? 'Tambah • Kurang • Kali • Bagi' : 'Kali • Pecahan • Persen • Pola' },
  { id: 'kuis',       ico: '🇮🇩', nama: 'Kuis Nusantara',   tier: ['sd1', 'sd2'],
    sub: () => 'Pengetahuan Indonesia & dunia' },
  { id: 'kasir',      ico: '🏪', nama: 'Kasir Pintar',      tier: ['sd1', 'sd2'],
    sub: t => t === 'sd1' ? 'Hitung kembalian uang' : 'Belanjaan banyak, uang besar' },
  { id: 'balon',      ico: '🎈', nama: 'Pecahkan Balon',    tier: SEMUA,
    sub: t => ({ b1: 'Ketuk balon sebanyak-banyaknya', b2: 'Pecahkan balon warna tertentu', sd1: 'Pilih angka yang cocok', sd2: 'Kelipatan & bilangan prima' }[t]) },
  { id: 'memori',     ico: '🧠', nama: 'Pasangan Ingatan',  tier: SEMUA,
    sub: t => ({ b1: '3 pasang gambar', b2: '4 pasang gambar', sd1: '6 pasang gambar', sd2: '8 pasang gambar' }[t]) },
  { id: 'gamelan',    ico: '🎵', nama: 'Gamelan Goyang',    tier: SEMUA,
    sub: t => t === 'sd2' ? 'Tiru irama 6 nada' : 'Tiru irama yang Kiki mainkan' }
];

const MULAI = {
  kiki:       () => mulaiKuis({ id: 'kiki', total: tierAktif() === 'b1' ? 5 : 6, gen: genKiki, baca: true, catatan: 'Ketuk gambar yang benar ya! Kiki akan membacakannya.' }),
  hewan:      () => mulaiKuis({ id: 'hewan', total: 6, gen: genHewan, baca: tierAktif() !== 'sd1', catatan: 'Ketuk jawaban yang benar!' }),
  kata:       () => mulaiKuis({ id: 'kata', total: 6, gen: genKata, baca: tierAktif() === 'b2', catatan: 'Pilih jawaban yang paling tepat.' }),
  matematika: () => mulaiKuis({ id: 'matematika', total: 10, gen: genMat, waktu: tierAktif() === 'sd1' ? 12 : 10, catatan: 'Cepat dan tepat! Waktu terus berjalan ⏱️' }),
  kuis:       () => mulaiKuis({ id: 'kuis', total: 8, gen: genKuis, catatan: 'Jawab sebanyak mungkin di percobaan pertama.' }),
  kasir: mulaiKasir, balon: mulaiBalon, memori: mulaiMemori, gamelan: mulaiGamelan
};
Aksi.main = id => { sfxKlik(); if (MULAI[id]) MULAI[id](); };

/* =========================================================
   MESIN KUIS (dipakai Kiki, Hewan, Kata, Matematika, Kuis)
   ========================================================= */
function mulaiKuis(cfg) {
  catatSesi();
  State.kuis = Object.assign({ ronde: 0, benar: 0, kombo: 0, maxKombo: 0, salah: 0, kunci: false, soal: null, pakai: [] }, cfg);
  bersihTimer(); tambahWaktu();
  APP.layar = 'kuis';
  mulaiSoal();
}

function mulaiSoal() {
  const s = State.kuis;
  s.soal = s.gen(s); s.salah = 0; s.kunci = false;
  render();
  if (s.baca) ucap(s.soal.ucap || s.soal.tanya);
  if (s.waktu) s.tmr = nanti(waktuHabis, s.waktu * 1000);
}

function lanjutKuis() {
  const s = State.kuis;
  s.ronde++;
  if (s.ronde >= s.total) selesaiKuis(); else mulaiSoal();
}

Layar.kuis = () => {
  const s = State.kuis; if (!s || !s.soal) return go('hub');
  const so = s.soal;
  const opsi = so.tata === 'daftar'
    ? `<div class="daftar">${so.opsi.map((o, i) => `<button class="opsi-teks" data-aksi="opsi" data-arg="${i}">${o.html}</button>`).join('')}</div>`
    : `<div class="opsi-grid ${so.kolom === 2 ? 'k2' : ''} ${so.auto ? 'auto' : ''}">${so.opsi.map((o, i) => `<button class="opsi" data-aksi="opsi" data-arg="${i}">${o.html}</button>`).join('')}</div>`;
  el.innerHTML = `
    <div class="topbar">
      <button class="btn-ikon" data-aksi="hub">🏠</button>
      <div class="pill">Soal ${s.ronde + 1}/${s.total}</div>
      <div class="pill ${s.kombo >= 2 ? 'api' : ''}">⭐ ${s.benar}${s.kombo >= 2 ? ' • 🔥 ' + s.kombo : ''}</div>
    </div>
    <div class="progress"><div style="width:${(s.ronde / s.total) * 100}%"></div></div>
    ${s.waktu ? `<div class="waktu"><div style="animation-duration:${s.waktu}s"></div></div>` : ''}
    <div class="kiki">
      <div class="kiki-ava">🦌</div>
      <div class="kiki-msg">${esc(so.tanya)}</div>
    </div>
    <div class="kartu" style="padding:16px">${so.visual || ''}${opsi}</div>
    <p class="kecil" style="text-align:center">${esc(s.catatan || '')}</p>`;
};

function pesanKiki(t) { const m = el.querySelector('.kiki-msg'); if (m) m.textContent = t; }

Aksi.opsi = (idx, tombol) => {
  const s = State.kuis;
  if (!s || s.kunci || APP.layar !== 'kuis') return;
  const so = s.soal, ok = so.opsi[+idx].benar;

  if (ok) {
    s.kunci = true; clearTimeout(s.tmr);
    tombol.classList.add('benar');
    sfxBenar(); catat(so.area, true);
    if (s.salah === 0) {
      s.benar++; s.kombo++; s.maxKombo = Math.max(s.maxKombo, s.kombo);
      pesanKiki(s.kombo >= 3 ? `Kombo ${s.kombo}! 🔥 Kamu hebat sekali!` : pilih(['Hebat!', 'Betul sekali!', 'Pintar!', 'Mantap!']));
    } else pesanKiki('Nah, itu dia! 👍');
    if (s.baca) ucap('Hebat!');
    nanti(lanjutKuis, 900);
    return;
  }

  sfxSalah(); catat(so.area, false);
  s.salah++; s.kombo = 0;
  tombol.classList.add('salah');
  nanti(() => tombol.classList.remove('salah'), 400);
  if (s.salah === 1) {
    pesanKiki('Belum tepat. Coba pilih yang lain ya!');
    if (s.baca) ucap('Coba lagi ya');
  } else {
    pesanKiki('Ini dia jawabannya. Ketuk yang berkedip!');
    if (s.baca) ucap('Lihat yang berkedip ini');
    const btn = el.querySelectorAll('[data-aksi="opsi"]')[so.opsi.findIndex(o => o.benar)];
    if (btn) btn.classList.add('petunjuk');
  }
};

function waktuHabis() {
  const s = State.kuis;
  if (!s || s.kunci || APP.layar !== 'kuis') return;
  s.kunci = true; s.kombo = 0;
  catat(s.soal.area, false); sfxSalah();
  const btn = el.querySelectorAll('[data-aksi="opsi"]')[s.soal.opsi.findIndex(o => o.benar)];
  if (btn) btn.classList.add('petunjuk');
  pesanKiki('Waktu habis! Ini jawabannya ⏱️');
  nanti(lanjutKuis, 1500);
}

function selesaiKuis() {
  const s = State.kuis;
  const sempurna = s.benar === s.total;
  const koin = s.benar * 2 + Math.min(s.maxKombo, 8) + (sempurna ? 10 : 0);
  const rasio = s.benar / s.total;
  const bintang = sempurna || rasio >= 0.8 ? 3 : rasio >= 0.5 ? 2 : 1;
  const bonus = s.id === 'campur' ? s.benar * 2 : 0;
  hadiah({ koin: koin + bonus, bintang: sempurna ? 1 : 0 });
  const kartu = [];
  if (sempurna) { kartu.push(kartuAcak()); beri('sempurna'); }
  if ((sempurna || (s.id === 'campur' && rasio >= 0.8)) && LENCANA.some(l => l.k === s.id)) beri(s.id);
  if (s.maxKombo >= 5) beri('kombo5');
  akhir({
    ikon: sempurna ? '🏆' : rasio >= 0.5 ? '🌟' : '💪',
    judul: sempurna ? 'Sempurna!' : rasio >= 0.5 ? 'Hebat!' : 'Terus berlatih!',
    sub: `${s.benar} dari ${s.total} benar di percobaan pertama` + (s.maxKombo >= 3 ? ` • kombo terbaik ${s.maxKombo} 🔥` : ''),
    bintang, koin: koin + bonus, bintangTambah: sempurna ? 1 : 0, kartu, ulang: s.id
  });
}

/* ---------- Generator soal ---------- */
const opsiGambar = (arr, fn, benar) => arr.map(x => ({ html: fn(x), benar: x === benar }));
const tiga = (benar, pool) => shuffle([benar, ...shuffle(pool.filter(x => x !== benar)).slice(0, 2)]);
const opsiTeks = (benar, salah) => shuffle([benar, ...salah]).map(v => ({ html: esc(v), benar: v === benar }));

function genKiki() {
  const t = tierAktif();
  const jenis = pilih(['warna', 'warna', 'bentuk', 'bentuk', 'hitung', 'hitung']);
  if (jenis === 'warna') {
    const pool = WARNA.slice(0, t === 'b1' ? 6 : WARNA.length), benar = pilih(pool);
    return { area: 'warna', tanya: `Mana warna ${benar.nama}?`,
      opsi: opsiGambar(tiga(benar, pool), w => `<span class="blob" style="background:${w.kode}"></span>`, benar) };
  }
  if (jenis === 'bentuk') {
    const pool = BENTUK.slice(0, t === 'b1' ? 4 : BENTUK.length), benar = pilih(pool);
    return { area: 'bentuk', tanya: `Mana bentuk ${benar}?`, opsi: opsiGambar(tiga(benar, pool), svgBentuk, benar) };
  }
  const maks = t === 'b1' ? 3 : 10, n = 1 + rnd(maks), emoji = pilih(EMOJI_HITUNG);
  const kand = Array.from({ length: maks + 2 }, (_, i) => i + 1).filter(x => x !== n);
  return {
    area: 'hitung', tanya: `Ada berapa ${emoji} di layar?`,
    visual: `<div class="hitung-baris">${Array.from({ length: n }, () => `<span>${emoji}</span>`).join('')}</div>`,
    opsi: opsiGambar(tiga(n, [n, ...kand]), v => `<span class="angka-besar">${v}</span>`, n)
  };
}

function genHewan() {
  const t = tierAktif();
  const pool = t === 'b1' ? HEWAN.slice(0, 12) : HEWAN;
  const mode = t === 'b1' ? 'nama' : pilih(t === 'b2' ? ['nama', 'bunyi', 'bunyi'] : ['bunyi', 'makan', 'makan']);
  const emo = h => `<span class="emo">${h.e}</span>`;

  if (mode === 'bunyi') {
    const benar = pilih(pool.filter(h => h.s));
    return { area: 'hewan', tanya: `Siapa yang bersuara "${benar.s}"?`, ucap: `Siapa yang bersuara ${benar.s}?`,
      opsi: opsiGambar(tiga(benar, pool), emo, benar) };
  }
  if (mode === 'makan') {
    const benar = pilih(pool.filter(h => h.m));
    const salah = shuffle([...new Set(pool.map(h => h.m).filter(m => m !== benar.m))]).slice(0, 2);
    return { area: 'hewan', tanya: `${benar.n} suka makan apa?`, tata: 'daftar',
      visual: `<div class="emo-besar">${benar.e}</div>`, opsi: opsiTeks(benar.m, salah) };
  }
  const benar = pilih(pool);
  return { area: 'hewan', tanya: `Mana ${benar.n}?`, opsi: opsiGambar(tiga(benar, pool), emo, benar) };
}

const HURUF = 'ABCDEFGHIJKLMNOPRSTUW'.split('');
function genKata() {
  const t = tierAktif();
  if (t === 'b2') {
    const [kata, emo] = pilih(HURUF_KATA), awal = kata[0].toUpperCase();
    return { area: 'huruf', tanya: `${kata} diawali huruf apa?`, ucap: `${kata}. Diawali huruf apa?`,
      visual: `<div class="emo-besar">${emo}</div><div class="soal-besar">${kata.toUpperCase()}</div>`,
      opsi: opsiGambar(tiga(awal, HURUF), h => `<span class="angka-besar">${h}</span>`, awal) };
  }
  if (t === 'sd1') {
    const [kata, emo] = pilih(KATA_SD1), i = rnd(kata.length), h = kata[i];
    const tampil = kata.split('').map((c, k) => k === i ? '_' : c).join(' ');
    return { area: 'kata', tanya: 'Huruf apa yang hilang?',
      visual: `<div class="emo-besar">${emo}</div><div class="soal-besar">${tampil}</div>`,
      opsi: opsiGambar(tiga(h, HURUF), x => `<span class="angka-besar">${x}</span>`, h) };
  }
  if (rnd(2) === 0) {
    const [benar, salah] = pilih(BAKU);
    return { area: 'kata', tanya: 'Mana penulisan yang baku (sesuai KBBI)?', tata: 'daftar', opsi: opsiTeks(benar, [salah]) };
  }
  const kata = pilih(ANAGRAM);
  let acak = kata; for (let k = 0; k < 20 && acak === kata; k++) acak = shuffle(kata.split('')).join('');
  const salah = shuffle(ANAGRAM.filter(x => x !== kata)).slice(0, 2);
  return { area: 'kata', tanya: 'Susun huruf berikut menjadi sebuah kata!', tata: 'daftar',
    visual: `<div class="soal-besar">${acak.split('').join(' ')}</div>`, opsi: opsiTeks(kata, salah) };
}

function opsiAngka(a) {
  const geser = shuffle([1, 2, 3, 5, 10, -1, -2, -3, -5, -10]).map(x => a + x).filter(v => v >= 0 && v !== a);
  return shuffle([a, ...geser.slice(0, 3)]).map(v => ({ html: `<span class="angka-besar">${v}</span>`, benar: v === a }));
}
function genMat() {
  const t = tierAktif();
  let q, a;
  if (t === 'sd1') {
    const j = pilih(['+', '+', '-', '-', '×', '÷']);
    if (j === '+') { const x = 2 + rnd(48), y = 2 + rnd(48); q = `${x} + ${y}`; a = x + y; }
    else if (j === '-') { const x = 10 + rnd(70), y = 1 + rnd(x - 1); q = `${x} − ${y}`; a = x - y; }
    else if (j === '×') { const x = 2 + rnd(5), y = 1 + rnd(10); q = `${x} × ${y}`; a = x * y; }
    else { const y = 2 + rnd(4), r = 1 + rnd(10); q = `${y * r} ÷ ${y}`; a = r; }
  } else {
    const j = pilih(['×', '÷', 'pecahan', 'persen', 'pola', 'kurung']);
    if (j === '×') { const x = 3 + rnd(10), y = 3 + rnd(10); q = `${x} × ${y}`; a = x * y; }
    else if (j === '÷') { const y = 3 + rnd(10), r = 3 + rnd(10); q = `${y * r} ÷ ${y}`; a = r; }
    else if (j === 'pecahan') {
      const [n, d] = pilih([[1, 2], [1, 3], [1, 4], [3, 4], [2, 3], [1, 5]]), base = d * (2 + rnd(8));
      q = `${n}/${d} dari ${base}`; a = base / d * n;
    } else if (j === 'persen') {
      const p = pilih([10, 20, 25, 50, 75]), base = 20 * (1 + rnd(10));
      q = `${p}% dari ${base}`; a = base * p / 100;
    } else if (j === 'pola') {
      if (rnd(2)) { const s = 1 + rnd(20), k = 2 + rnd(8); q = [0, 1, 2, 3].map(i => s + k * i).join(', ') + ', ?'; a = s + k * 4; }
      else { const s = 1 + rnd(4), k = 2 + rnd(2); q = [0, 1, 2].map(i => s * k ** i).join(', ') + ', ?'; a = s * k ** 3; }
    } else { const x = 2 + rnd(8), y = 2 + rnd(8), z = 2 + rnd(5); q = `(${x} + ${y}) × ${z}`; a = (x + y) * z; }
  }
  const pola = q.endsWith('?');
  return { area: 'matematika', tanya: pola ? 'Lanjutkan pola bilangan ini!' : 'Berapa hasilnya?', kolom: 2,
    visual: `<div class="soal-besar">${pola ? q : q + ' = ?'}</div>`, opsi: opsiAngka(a) };
}

function genKuis(s) {
  const t = tierAktif(), bank = KUIS[t] || KUIS.sd1;
  const [q, benar, ...salah] = bank[ambilBaru('kuis' + t, bank.length, s)];
  return { area: 'pengetahuan', tanya: q, tata: 'daftar', opsi: opsiTeks(benar, salah) };
}

/* =========================================================
   GAMELAN GOYANG
   ========================================================= */
const GAM = {
  b1:  { pad: 4, tempo: 800, len: l => 1 + Math.ceil(l / 2) },
  b2:  { pad: 4, tempo: 650, len: l => l + 1 },
  sd1: { pad: 4, tempo: 540, len: l => l + 2 },
  sd2: { pad: 6, tempo: 430, len: l => l + 3 }
};
const NADA = { 4: [261.63, 329.63, 392.00, 523.25], 6: [261.63, 293.66, 329.63, 392.00, 440.00, 523.25] };

function mulaiGamelan() {
  catatSesi();
  State.gamelan = { cfg: GAM[tierAktif()], level: 1, pola: [], input: [], main: true, salah: 0 };
  go('gamelan');
  mulaiLevelGamelan();
}
function mulaiLevelGamelan() {
  const g = State.gamelan;
  g.input = []; g.main = true;
  g.pola = Array.from({ length: g.cfg.len(g.level) }, () => rnd(g.cfg.pad));
  Layar.gamelan();
  nanti(putarPola, 500);
}
function putarPola() {
  const g = State.gamelan; if (!g || APP.layar !== 'gamelan') return;
  g.main = true; g.input = [];
  const status = t => { const e = document.getElementById('status'); if (e) e.textContent = t; };
  status('Dengarkan dulu...');
  ucap('Dengarkan irama Kiki');
  g.pola.forEach((n, i) => nanti(() => {
    const b = el.querySelectorAll('.gong')[n];
    if (b) { b.classList.add('nyala'); bunyiNada(NADA[g.cfg.pad][n]); nanti(() => b.classList.remove('nyala'), g.cfg.tempo * 0.5); }
  }, g.cfg.tempo * i + 700));
  nanti(() => { g.main = false; status('Sekarang giliranmu!'); ucap('Sekarang giliranmu'); }, g.cfg.tempo * g.pola.length + 800);
}
Layar.gamelan = () => {
  const g = State.gamelan; if (!g) return go('hub');
  el.innerHTML = `
    <div class="topbar">
      <button class="btn-ikon" data-aksi="hub">🏠</button>
      <div class="pill">Level ${g.level}/5</div>
      <button class="btn-ikon" data-aksi="gantiSuara">${DB.pengaturan.suara ? '🔊' : '🔇'}</button>
    </div>
    <div class="kartu" style="text-align:center">
      <h2 style="margin:0 0 6px">Tiru irama Kiki!</h2>
      <div id="status">Bersiap...</div>
    </div>
    <div class="gamelan-grid ${g.cfg.pad === 6 ? 'k3' : ''}">
      ${Array.from({ length: g.cfg.pad }, (_, i) => `<button class="gong g${i}" data-aksi="gong" data-arg="${i}">🎵</button>`).join('')}
    </div>
    <button class="btn-kedua" data-aksi="putarUlang">🔄 Putar Ulang Irama</button>
    <p class="kecil" style="text-align:center">Ketuk ${g.pola.length} nada dengan urutan yang sama</p>`;
};
Aksi.putarUlang = () => putarPola();
Aksi.gong = (arg) => {
  const g = State.gamelan; const i = +arg;
  if (!g || g.main || APP.layar !== 'gamelan') return;
  bunyiNada(NADA[g.cfg.pad][i]);
  const b = el.querySelectorAll('.gong')[i];
  if (b) { b.classList.add('nyala'); nanti(() => b.classList.remove('nyala'), 280); }
  const status = t => { const e = document.getElementById('status'); if (e) e.textContent = t; };

  if (g.pola[g.input.length] !== i) {
    sfxSalah(); catat('irama', false); ucap('Hampir benar, coba lagi');
    status('Ups, belum sama. Dengarkan lagi ya!');
    g.input = []; g.salah++; g.main = true;
    nanti(putarPola, 1300);
    return;
  }
  g.input.push(i);
  if (g.input.length === g.pola.length) {
    sfxBenar(); catat('irama', true); ucap('Bagus sekali!');
    status('Benar semua! 🎉'); g.main = true;
    nanti(() => { g.level++; if (g.level > 5) selesaiGamelan(); else mulaiLevelGamelan(); }, 1100);
  }
};
function selesaiGamelan() {
  const g = State.gamelan;
  const bintang = g.salah === 0 ? 3 : g.salah <= 3 ? 2 : 1, koin = 20 + bintang * 5;
  hadiah({ koin, bintang: bintang >= 2 ? 1 : 0 }); beri('gamelan');
  akhir({ ikon: '🎶', judul: 'Maestro Gamelan!', sub: `5 irama berhasil ditiru • ${g.salah} kali salah`,
    bintang, koin, bintangTambah: bintang >= 2 ? 1 : 0, kartu: bintang >= 2 ? [kartuAcak()] : [], ulang: 'gamelan' });
}

/* =========================================================
   KASIR PINTAR
   ========================================================= */
function pecahUang(n, denoms) {
  const out = [];
  for (const d of [...denoms].sort((a, b) => b - a)) while (n >= d) { out.push(d); n -= d; }
  return out;
}
const totalPesanan = p => p.pesanan.reduce((t, x) => t + x.harga * (x.qty || 1), 0);

function buatPesanan(t, i, n, orang) {
  const bos = i === n - 1;
  const harga = t === 'sd1' ? [1000, 2000, 3000, 4000, 5000] : [1500, 2500, 3000, 3500, 4500, 6000, 7500];
  const jml = t === 'sd1' ? (bos ? 2 : i < 3 ? 1 : 1 + rnd(2)) : 1 + (i > 2 ? 1 : 0) + (bos ? 1 : 0);
  const pesanan = shuffle(MENU).slice(0, jml).map(m => ({ ...m, harga: pilih(harga), qty: t === 'sd2' && rnd(3) === 0 ? 2 + rnd(2) : 0 }));
  const total = pesanan.reduce((a, x) => a + x.harga * (x.qty || 1), 0);
  const opsiBayar = (t === 'sd1' ? [2000, 5000, 10000, 20000] : [5000, 10000, 20000, 50000, 100000]).filter(b => b > total);
  return { ...orang, bos, pesanan, bayar: opsiBayar[Math.min(opsiBayar.length - 1, rnd(2))] };
}

function mulaiKasir() {
  catatSesi();
  const t = tierAktif(), n = t === 'sd1' ? 8 : 10;
  const nama = shuffle(PELANGGAN);
  const orders = Array.from({ length: n }, (_, i) =>
    buatPesanan(t, i, n, i === n - 1 ? { nama: 'Pak Lurah', ava: '👨‍🦳' } : nama[i % nama.length]));
  State.kasir = { t, orders, i: 0, tray: [], wrong: 0, sukses: false, pesan: '', kartu: [], koin: 0,
    denom: t === 'sd1' ? [1000, 2000, 5000, 10000] : [500, 1000, 2000, 5000, 10000, 20000] };
  go('kasir');
}

Layar.kasir = () => {
  const K = State.kasir; if (!K) return go('hub');
  const p = K.orders[K.i], total = totalPesanan(p);
  const trayTotal = K.tray.reduce((a, b) => a + b, 0), d = dataAktif();
  const chip = K.tray.length
    ? K.tray.map((v, i) => `<button class="chip u${v}" data-aksi="hapusUang" data-arg="${i}">${rp(v)}</button>`).join('')
    : '<div class="kosong">Ketuk uang di bawah untuk mengisi nampan</div>';
  const item = p.pesanan.map(x => `<div class="item">${x.emoji} ${x.item}${x.qty ? ' ×' + x.qty : ''} — ${rp(x.harga * (x.qty || 1))}</div>`).join('');
  el.innerHTML = `
    <div class="topbar">
      <button class="btn-ikon" data-aksi="hub">🏠</button>
      <div class="pill">🪙 ${d.koin}</div>
      <div class="pill">⭐ ${d.bintang}</div>
      <div class="pill">${K.i + 1}/${K.orders.length}</div>
    </div>
    <div class="progress"><div style="width:${(K.i / K.orders.length) * 100}%"></div></div>
    <div class="kiki"><div class="kiki-ava">🦌</div>
      <div class="kiki-msg">${esc(K.pesan || 'Hitung total belanjanya, lalu beri kembalian yang pas ya!')}</div></div>
    <div class="kartu pelanggan ${p.bos ? 'bos' : ''}">
      <div class="ava">${p.ava}</div>
      <div class="bubble"><div class="nama">${p.nama}${p.bos ? ' 👑' : ''}</div>${item}</div>
    </div>
    <div class="kartu">
      <div class="baris"><span>Total belanja</span><b>${rp(total)}</b></div>
      <div class="baris"><span>Uang dibayar</span><b class="bayar">${rp(p.bayar)}</b></div>
      <div class="garis"></div>
      <div class="baris"><span>Kembalianmu</span><b class="nilai-kembali">${rp(trayTotal)}</b></div>
      <div class="nampan ${K.sukses ? 'sukses' : ''}">${chip}</div>
    </div>
    <div class="laci" style="grid-template-columns:repeat(${K.denom.length > 4 ? 3 : 4},1fr)">
      ${K.denom.map(n => `<button class="uang u${n}" data-aksi="uang" data-arg="${n}">${rp(n)}</button>`).join('')}
    </div>
    <button class="btn-utama" data-aksi="serah">Berikan Kembalian</button>
    ${K.tray.length ? '<button class="btn-kedua" data-aksi="kosongkan">Kosongkan Nampan</button>' : ''}`;
};
Aksi.uang = n => { const K = State.kasir; if (!K || K.sukses) return; sfxKlik(); K.tray.push(+n); K.pesan = ''; Layar.kasir(); };
Aksi.hapusUang = i => { const K = State.kasir; if (!K || K.sukses) return; sfxKlik(); K.tray.splice(+i, 1); Layar.kasir(); };
Aksi.kosongkan = () => { const K = State.kasir; if (!K || K.sukses) return; K.tray = []; K.pesan = ''; Layar.kasir(); };
Aksi.serah = () => {
  const K = State.kasir; if (!K || K.sukses) return;
  const p = K.orders[K.i], kembalian = p.bayar - totalPesanan(p);
  const trayTotal = K.tray.reduce((a, b) => a + b, 0);

  if (trayTotal === kembalian) {
    sfxBenar(); catat('kembalian', true);
    const koin = K.t === 'sd1' ? 10 : 15;
    hadiah({ koin, bintang: 1 }); K.koin += koin;
    const k = kartuAcak(); K.kartu.push(k);
    K.sukses = true;
    K.pesan = p.bos ? 'Sempurna! Pak Lurah sangat puas! 👑' : (k.status === 'baru' ? 'Tepat sekali! Kartu baru masuk koleksi 🎴' : 'Tepat sekali! Pelanggan tersenyum senang 🎉');
    Layar.kasir();
    nanti(() => {
      K.i++; K.tray = []; K.wrong = 0; K.pesan = ''; K.sukses = false;
      if (K.i >= K.orders.length) selesaiKasir(); else Layar.kasir();
    }, 1000);
    return;
  }
  sfxSalah(); catat('kembalian', false); K.wrong++;
  const beda = kembalian - trayTotal;
  K.pesan = K.wrong === 1 ? 'Hmm, belum pas. Coba hitung ulang ya, tidak apa-apa!'
    : K.wrong === 2 ? (beda > 0 ? `Uangmu masih kurang ${rp(beda)}. Tambah lagi sedikit.` : `Uangmu kelebihan ${rp(-beda)}. Ambil beberapa kembali.`)
    : `Petunjuk: kembaliannya ${rp(kembalian)} = ${pecahUang(kembalian, K.denom).map(rp).join(' + ')}`;
  Layar.kasir();
};
function selesaiKasir() {
  const K = State.kasir;
  beri('kasir');
  akhir({ ikon: '🎉', judul: 'Toko Tutup!', sub: `${K.orders.length} pelanggan terlayani dengan baik`,
    bintang: 3, koin: K.koin, bintangTambah: K.orders.length, kartu: K.kartu, ulang: 'kasir' });
}

/* =========================================================
   PECAHKAN BALON
   ========================================================= */
const BALON_CFG = {
  b1:  { dur: 25, gap: 750, naik: 6.5 },
  b2:  { dur: 30, gap: 700, naik: 6 },
  sd1: { dur: 35, gap: 650, naik: 5.5 },
  sd2: { dur: 40, gap: 560, naik: 5 }
};
const ATURAN_SD1 = [
  { teks: 'Pecahkan balon bilangan GENAP', f: n => n % 2 === 0 },
  { teks: 'Pecahkan balon bilangan GANJIL', f: n => n % 2 === 1 },
  { teks: 'Pecahkan balon kelipatan 5', f: n => n % 5 === 0 }
];
const prima = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const ATURAN_SD2 = [
  { teks: 'Pecahkan balon kelipatan 3', f: n => n % 3 === 0 },
  { teks: 'Pecahkan balon kelipatan 4', f: n => n % 4 === 0 },
  { teks: 'Pecahkan balon kelipatan 6', f: n => n % 6 === 0 },
  { teks: 'Pecahkan balon bilangan PRIMA', f: prima }
];

function mulaiBalon() {
  catatSesi();
  const t = tierAktif(), cfg = BALON_CFG[t];
  const B = { t, cfg, sisa: cfg.dur, benar: 0, salah: 0, kombo: 0, maxK: 0, id: 0, aktif: {}, selesai: false, teks: 'Ketuk balon sebanyak-banyaknya!', tes: null };
  if (t === 'b2') {
    B.target = pilih(WARNA.slice(0, 6));
    B.tes = b => b.warna.nama === B.target.nama; B.teks = `Pecahkan balon warna ${B.target.nama}!`;
  } else if (t === 'sd1' || t === 'sd2') {
    const a = pilih(t === 'sd1' ? ATURAN_SD1 : ATURAN_SD2);
    B.tes = b => a.f(b.n); B.teks = a.teks + '!';
  }
  State.balon = B;
  go('balon');
  ulangi(spawnBalon, cfg.gap);
  ulangi(tickBalon, 1000);
  ucap(B.teks);
}
Layar.balon = () => {
  const B = State.balon; if (!B) return go('hub');
  el.innerHTML = `
    <div class="topbar">
      <button class="btn-ikon" data-aksi="hub">🏠</button>
      <div class="pill" id="bWaktu">⏱️ ${B.sisa}</div>
      <div class="pill" id="bSkor">🎈 ${B.benar}</div>
    </div>
    <div class="kiki"><div class="kiki-ava">🦌</div><div class="kiki-msg">${esc(B.teks)}</div></div>
    <div class="arena" id="arena"></div>
    <p class="kecil" style="text-align:center">Balon yang salah tidak mengurangi nilai, tapi kombomu putus!</p>`;
};
function spawnBalon() {
  const B = State.balon, ar = document.getElementById('arena');
  if (!B || !ar || B.selesai) return;
  const id = ++B.id, b = { id };
  const warnaAcak = () => pilih(WARNA.slice(0, 6));
  if (B.t === 'b2') {
    b.warna = rnd(10) < 4 ? B.target : warnaAcak();
  } else if (B.t === 'sd1' || B.t === 'sd2') {
    const maks = B.t === 'sd1' ? 20 : 60, min = B.t === 'sd1' ? 1 : 2;
    const mau = rnd(10) < 4;
    let n, k = 0; do { n = min + rnd(maks - min + 1); k++; } while (k < 60 && B.tes({ n }) !== mau);
    b.n = n; b.warna = warnaAcak();
  } else b.warna = warnaAcak();
  const e = document.createElement('button');
  e.className = 'balon'; e.dataset.aksi = 'balon'; e.dataset.arg = id;
  e.style.cssText = `left:${2 + rnd(76)}%;background:${b.warna.kode};animation-duration:${B.cfg.naik}s`;
  e.textContent = b.n != null ? b.n : '';
  e.setAttribute('aria-label', 'balon');
  ar.appendChild(e); b.el = e; B.aktif[id] = b;
  nanti(() => { if (B.aktif[id]) { delete B.aktif[id]; e.remove(); } }, B.cfg.naik * 1000 + 150);
}
function tickBalon() {
  const B = State.balon; if (!B || B.selesai) return;
  B.sisa--;
  const w = document.getElementById('bWaktu'); if (w) w.textContent = `⏱️ ${Math.max(B.sisa, 0)}`;
  if (B.sisa <= 0) selesaiBalon();
}
Aksi.balon = (id, btn) => {
  const B = State.balon; if (!B || B.selesai || APP.layar !== 'balon') return;
  const b = B.aktif[id]; if (!b) return;
  delete B.aktif[id];
  const ok = !B.tes || B.tes(b);
  btn.classList.add('pecah'); nanti(() => btn.remove(), 260);
  if (ok) { B.benar++; B.kombo++; B.maxK = Math.max(B.maxK, B.kombo); sfxPop(); }
  else { B.salah++; B.kombo = 0; sfxSalah(); }
  if (B.tes) catat('balon', ok);
  const s = document.getElementById('bSkor'); if (s) s.textContent = `🎈 ${B.benar}${B.kombo >= 3 ? ' 🔥' + B.kombo : ''}`;
};
function selesaiBalon() {
  const B = State.balon; B.selesai = true;
  const acc = B.benar / Math.max(1, B.benar + B.salah);
  const bintang = B.t === 'b1' ? (B.benar >= 12 ? 3 : B.benar >= 7 ? 2 : 1)
    : (B.benar >= 12 && acc >= 0.85 ? 3 : B.benar >= 7 && acc >= 0.7 ? 2 : 1);
  const koin = B.benar + (B.maxK >= 5 ? 5 : 0);
  hadiah({ koin, bintang: bintang === 3 ? 1 : 0 });
  if (B.benar >= 15) beri('balon');
  if (B.maxK >= 5) beri('kombo5');
  akhir({ ikon: '🎈', judul: 'Waktu habis!', sub: `${B.benar} balon dipecahkan • kombo terbaik ${B.maxK}` + (B.salah ? ` • ${B.salah} salah` : ''),
    bintang, koin, bintangTambah: bintang === 3 ? 1 : 0, kartu: bintang === 3 ? [kartuAcak()] : [], ulang: 'balon' });
}

/* =========================================================
   PASANGAN INGATAN
   ========================================================= */
function mulaiMemori() {
  catatSesi();
  const t = tierAktif(), n = { b1: 3, b2: 4, sd1: 6, sd2: 8 }[t], kol = { b1: 3, b2: 4, sd1: 4, sd2: 4 }[t];
  const e = shuffle(pilih(TEMA_MEM)).slice(0, n);
  State.memori = { kartu: shuffle([...e, ...e]).map(x => ({ e: x, buka: false, cocok: false })), buka: [], cocok: 0, gerak: 0, n, kol, kunci: false };
  go('memori');
}
Layar.memori = () => {
  const M = State.memori; if (!M) return go('hub');
  el.innerHTML = `
    <div class="topbar">
      <button class="btn-ikon" data-aksi="hub">🏠</button>
      <div class="pill" id="mPasang">✅ ${M.cocok}/${M.n}</div>
      <div class="pill" id="mGerak">👆 ${M.gerak}</div>
    </div>
    <div class="kiki"><div class="kiki-ava">🦌</div><div class="kiki-msg">Cari dua gambar yang sama!</div></div>
    <div class="memori-grid" style="grid-template-columns:repeat(${M.kol},1fr)">
      ${M.kartu.map((k, i) => `<button class="mem ${k.cocok ? 'cocok' : k.buka ? 'buka' : ''}" data-aksi="mem" data-arg="${i}"><span>${k.e}</span></button>`).join('')}
    </div>
    <p class="kecil" style="text-align:center">Semakin sedikit ketukan, semakin banyak bintang ⭐</p>`;
};
Aksi.mem = (arg, btn) => {
  const M = State.memori; const i = +arg;
  if (!M || M.kunci || APP.layar !== 'memori') return;
  const k = M.kartu[i]; if (k.buka || k.cocok) return;
  k.buka = true; btn.classList.add('buka'); sfxKlik(); M.buka.push(i);
  if (M.buka.length < 2) return;
  M.gerak++;
  const g = document.getElementById('mGerak'); if (g) g.textContent = `👆 ${M.gerak}`;
  const [a, b] = M.buka, tombol = el.querySelectorAll('.mem');
  if (M.kartu[a].e === M.kartu[b].e) {
    M.kartu[a].cocok = M.kartu[b].cocok = true; M.cocok++; M.buka = [];
    tombol[a].classList.add('cocok'); tombol[b].classList.add('cocok');
    catat('memori', true); sfxBenar();
    const p = document.getElementById('mPasang'); if (p) p.textContent = `✅ ${M.cocok}/${M.n}`;
    if (M.cocok === M.n) nanti(selesaiMemori, 800);
  } else {
    M.kunci = true; catat('memori', false);
    nanti(() => {
      [a, b].forEach(j => { M.kartu[j].buka = false; tombol[j].classList.remove('buka'); });
      M.buka = []; M.kunci = false;
    }, 800);
  }
};
function selesaiMemori() {
  const M = State.memori, r = M.gerak / M.n;
  const bintang = r <= 1.7 ? 3 : r <= 2.5 ? 2 : 1, koin = M.n * 2 + bintang * 3;
  hadiah({ koin, bintang: bintang === 3 ? 1 : 0 });
  if (bintang === 3) beri('memori');
  akhir({ ikon: '🧠', judul: 'Ingatan Hebat!', sub: `${M.n} pasangan ditemukan dalam ${M.gerak} ketukan`,
    bintang, koin, bintangTambah: bintang === 3 ? 1 : 0, kartu: bintang === 3 ? [kartuAcak()] : [], ulang: 'memori' });
}
