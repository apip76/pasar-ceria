/* =========================================================
   Pasar Ceria — VARIASI GAME TAMBAHAN (v4)
   Memakai mesin kuis yang sama dengan games.js
   ========================================================= */

/* Pilih indeks soal yang belum muncul baru-baru ini (lintas sesi, tersimpan per anak) */
function ambilBaru(id, panjang, s) {
  const d = dataAktif();
  const r = d.riwayat[id] = d.riwayat[id] || [];
  const pk = s ? ((s.pk = s.pk || {})[id] = s.pk[id] || []) : [];
  const semua = Array.from({ length: panjang }, (_, i) => i);
  let kand = semua.filter(i => !r.includes(i) && !pk.includes(i));
  if (!kand.length) { r.length = 0; kand = semua.filter(i => !pk.includes(i)); }
  if (!kand.length) kand = semua;
  const i = pilih(kand);
  r.push(i); pk.push(i);
  if (r.length > Math.floor(panjang * 0.7)) r.shift();
  simpanDB();
  return i;
}

/* ---------- Islami ---------- */
function genIslam(s) {
  const t = tierAktif();
  if (t === 'b1' || t === 'b2') {
    const pool = ISLAM_GAMBAR.slice(0, t === 'b1' ? 3 : ISLAM_GAMBAR.length), b = pilih(pool);
    return { area: 'islam', tanya: b.t, opsi: opsiGambar(tiga(b, pool), h => `<span class="emo">${h.e}</span>`, b) };
  }
  const bank = ISLAM[t], [q, benar, ...salah] = bank[ambilBaru('islam' + t, bank.length, s)];
  return { area: 'islam', tanya: q, tata: 'daftar', opsi: opsiTeks(benar, salah) };
}

/* ---------- Hijaiyah ---------- */
const arab = h => `<span class="arab">${h}</span>`;
const sukuKata = (h, v) => { const x = h[2] + v; return x[0].toUpperCase() + x.slice(1); };
function genHijaiyah() {
  const t = tierAktif();
  if (t === 'b2') {
    const pool = HIJ.slice(0, 10), b = pilih(pool);
    return { area: 'hijaiyah', tanya: `Mana huruf ${b[1]}?`, opsi: opsiGambar(tiga(b, pool), h => arab(h[0]), b) };
  }
  if (t === 'sd1') {
    const b = pilih(HIJ);
    if (rnd(2)) return { area: 'hijaiyah', tanya: `Mana huruf ${b[1]}?`, opsi: opsiGambar(tiga(b, HIJ), h => arab(h[0]), b) };
    const salah = shuffle(HIJ.filter(h => h !== b)).slice(0, 2).map(h => h[1]);
    return { area: 'hijaiyah', tanya: 'Huruf hijaiyah apa ini?', tata: 'daftar', visual: `<div class="arab besar">${b[0]}</div>`, opsi: opsiTeks(b[1], salah) };
  }
  const pool = HIJ.slice(1), b = pilih(pool), v = pilih(['a', 'i', 'u']);
  if (rnd(3) < 2) {
    const salah = ['a', 'i', 'u'].filter(x => x !== v).map(x => sukuKata(b, x));
    return { area: 'hijaiyah', tanya: 'Bagaimana cara membaca huruf ini?', tata: 'daftar',
      visual: `<div class="arab besar">${b[0] + HARAKAT[v]}</div>`, opsi: opsiTeks(sukuKata(b, v), salah) };
  }
  return { area: 'hijaiyah', tanya: `Mana yang dibaca "${sukuKata(b, v)}"?`,
    opsi: opsiGambar(tiga(b, pool), h => arab(h[0] + HARAKAT[v]), b) };
}

/* ---------- Benar atau Salah ---------- */
function genBenarSalah(s) {
  const t = tierAktif();
  const bank = [...KUIS[t], ...ISLAM[t]].filter(x => x[0].endsWith('…'));
  const [q, benar, ...salah] = bank[ambilBaru('bs' + t, bank.length, s)];
  const ya = rnd(2) === 0, isi = ya ? benar : pilih(salah);
  return { area: 'pengetahuan', tanya: 'Pernyataan ini benar atau salah?', tata: 'daftar',
    visual: `<div class="pernyataan">${esc(q.slice(0, -1) + ' ' + isi + '.')}</div>`,
    opsi: [{ html: '✅ Benar', benar: ya }, { html: '❌ Salah', benar: !ya }] };
}

/* ---------- Tebak Bayangan ---------- */
function genBayangan() {
  const t = tierAktif();
  const pool = HEWAN.slice(0, t === 'b1' ? 12 : HEWAN.length), b = pilih(pool);
  return { area: 'logika', tanya: 'Bayangan siapa ini?',
    visual: `<div class="emo-besar" style="filter:brightness(0);opacity:.7;font-size:96px">${b.e}</div>`,
    opsi: opsiGambar(tiga(b, pool), h => `<span class="emo">${h.e}</span>`, b) };
}

/* ---------- Mana yang Berbeda? ---------- */
function genBerbeda() {
  const t = tierAktif();
  if (t === 'b1' || t === 'b2') {
    const [a, b] = shuffle(Object.keys(KAT_EMO)).slice(0, 2), n = t === 'b1' ? 3 : 5;
    const sama = shuffle(KAT_EMO[a]).slice(0, n), beda = pilih(KAT_EMO[b]);
    return { area: 'logika', tanya: 'Mana yang berbeda dari yang lain?', kolom: t === 'b1' ? 2 : 3,
      opsi: shuffle([...sama, beda]).map(e => ({ html: `<span class="emo">${e}</span>`, benar: e === beda })) };
  }
  const pool = t === 'sd1' ? KATEGORI.filter(k => !k.khusus && !['Nabi', 'Sahabat Nabi', 'Rukun Islam'].includes(k.n)) : KATEGORI;
  const k = pilih(pool);
  const asing = k.khusus ? k.lain : KATEGORI.filter(x => x !== k && !x.khusus).flatMap(x => x.isi).filter(x => !k.isi.includes(x));
  const beda = pilih(asing), sama = shuffle(k.isi).slice(0, 3);
  return { area: 'logika', tanya: 'Mana yang BERBEDA kelompoknya?', tata: 'daftar', opsi: opsiTeks(beda, sama) };
}

/* ---------- Lanjutkan Pola ---------- */
function genPola() {
  const t = tierAktif();
  const set = pilih([['🔴', '🔵', '🟡', '🟢', '🟣', '🟠'], ['🍎', '🍌', '🍇', '🍊', '🍓', '🍉'],
    ['🐱', '🐶', '🐔', '🐟', '🐸', '🐘'], ['⭐', '🌙', '☀️', '☁️', '🌈', '⚡']]);
  const pat = pilih(t === 'b2' ? ['AB', 'AB', 'AAB', 'ABB'] : ['ABC', 'AABB', 'ABAC', 'AAB', 'ABB']);
  const huruf = [...new Set(pat)], simbol = shuffle(set).slice(0, huruf.length);
  const peta = Object.fromEntries(huruf.map((c, i) => [c, simbol[i]]));
  const N = Math.max(6, pat.length * 2);
  const seq = Array.from({ length: N + 1 }, (_, i) => peta[pat[i % pat.length]]), benar = seq[N];
  return { area: 'logika', tanya: 'Apa yang datang selanjutnya?',
    visual: `<div class="hitung-baris">${seq.slice(0, N).map(x => `<span>${x}</span>`).join('')}<span>❓</span></div>`,
    opsi: opsiGambar(tiga(benar, set), x => `<span class="emo">${x}</span>`, benar) };
}

/* ---------- Baca Jam ---------- */
function svgJam(h, m) {
  const P = (a, r) => [100 + r * Math.sin(a * Math.PI / 180), 100 - r * Math.cos(a * Math.PI / 180)];
  let o = '<svg viewBox="0 0 200 200" class="jam" role="img" aria-label="jam analog"><circle cx="100" cy="100" r="94" fill="#fffbf4" stroke="#ff8a3d" stroke-width="6"/>';
  for (let i = 0; i < 60; i++) if (i % 5) { const [x1, y1] = P(i * 6, 87), [x2, y2] = P(i * 6, 92); o += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#d9c3a3" stroke-width="1.5"/>`; }
  for (let i = 1; i <= 12; i++) { const [x, y] = P(i * 30, 72); o += `<text x="${x.toFixed(1)}" y="${(y + 6).toFixed(1)}" text-anchor="middle" font-size="18" font-weight="800" fill="#4a2c0f">${i}</text>`; }
  const [hx, hy] = P((h % 12) * 30 + m * 0.5, 46), [mx, my] = P(m * 6, 70);
  o += `<line x1="100" y1="100" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#4a2c0f" stroke-width="8" stroke-linecap="round"/>`;
  o += `<line x1="100" y1="100" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#d96a20" stroke-width="5" stroke-linecap="round"/>`;
  return o + '<circle cx="100" cy="100" r="6" fill="#4a2c0f"/></svg>';
}
function genJam() {
  const t = tierAktif();
  const h = 1 + rnd(12), m = t === 'sd1' ? pilih([0, 30]) : 5 * rnd(12);
  const fmt = (a, b) => `${String(((a - 1 + 12) % 12) + 1).padStart(2, '0')}.${String(b).padStart(2, '0')}`;
  const benar = fmt(h, m);
  const kand = [fmt(h + 1, m), fmt(h - 1, m), fmt(h, m === 0 ? 30 : (m + 30) % 60), fmt(m / 5 || 12, (h % 12) * 5), fmt(h, (m + 15) % 60), fmt(h + 2, m)];
  const salah = shuffle([...new Set(kand)].filter(x => x !== benar)).slice(0, 3);
  return { area: 'jam', tanya: 'Pukul berapa yang ditunjukkan jam ini?', kolom: 2, visual: svgJam(h, m),
    opsi: shuffle([benar, ...salah]).map(v => ({ html: `<span class="angka-besar">${v}</span>`, benar: v === benar })) };
}

/* ---------- Mana Lebih Banyak? ---------- */
function genBanyak() {
  const t = tierAktif(), maks = t === 'b1' ? 5 : 9;
  const e = pilih(EMOJI_HITUNG), a = 1 + rnd(maks);
  let b; do { b = 1 + rnd(maks); } while (b === a);
  const banyak = t === 'b1' || rnd(3) > 0;
  const benar = banyak ? Math.max(a, b) : Math.min(a, b);
  const kelompok = n => `<div class="hitung-baris">${Array.from({ length: n }, () => `<span>${e}</span>`).join('')}</div>`;
  return { area: 'logika', tanya: banyak ? 'Mana yang lebih banyak?' : 'Mana yang lebih sedikit?', kolom: 2, auto: true,
    opsi: shuffle([a, b]).map(n => ({ html: kelompok(n), benar: n === benar })) };
}

/* ---------- Tantangan Campur ---------- */
function genCampur(s) {
  const t = tierAktif();
  const daftar = {
    b1: [genKiki, genHewan, genBayangan, genBerbeda, genBanyak, genIslam],
    b2: [genKiki, genHewan, genBayangan, genBerbeda, genBanyak, genPola, genKata, genHijaiyah, genIslam],
    sd1: [genHewan, genKata, genMat, genKuis, genIslam, genBenarSalah, genBerbeda, genPola, genJam, genHijaiyah],
    sd2: [genKata, genMat, genKuis, genIslam, genBenarSalah, genBerbeda, genJam, genHijaiyah]
  }[t];
  const gen = pilih(daftar);
  const so = gen(s);
  return so;
}

/* ---------- Daftarkan game & urutan menu ---------- */
Object.assign(MULAI, {
  islam: () => mulaiKuis({ id: 'islam', total: 8, gen: genIslam, baca: ['b1', 'b2'].includes(tierAktif()), catatan: 'Belajar tentang Islam sambil bermain 🌙' }),
  hijaiyah: () => mulaiKuis({ id: 'hijaiyah', total: 8, gen: genHijaiyah, catatan: 'Ayo kenali huruf-huruf hijaiyah!' }),
  benarsalah: () => mulaiKuis({ id: 'benarsalah', total: 10, gen: genBenarSalah, waktu: tierAktif() === 'sd1' ? 12 : 9, catatan: 'Baca baik-baik, lalu putuskan dengan cepat ⏱️' }),
  bayangan: () => mulaiKuis({ id: 'bayangan', total: 6, gen: genBayangan, baca: true, catatan: 'Tebak gambar dari bayangannya!' }),
  berbeda: () => mulaiKuis({ id: 'berbeda', total: 6, gen: genBerbeda, baca: ['b1', 'b2'].includes(tierAktif()), catatan: 'Cari satu yang tidak sama dengan yang lain.' }),
  pola: () => mulaiKuis({ id: 'pola', total: 6, gen: genPola, baca: tierAktif() === 'b2', catatan: 'Perhatikan urutannya baik-baik.' }),
  jam: () => mulaiKuis({ id: 'jam', total: 8, gen: genJam, catatan: 'Jarum pendek = jam, jarum panjang = menit.' }),
  banyak: () => mulaiKuis({ id: 'banyak', total: 6, gen: genBanyak, baca: true, catatan: 'Hitung dulu, lalu pilih kelompok yang tepat.' }),
  campur: () => mulaiKuis({ id: 'campur', total: 10, gen: genCampur, baca: ['b1', 'b2'].includes(tierAktif()), catatan: 'Semua jenis soal dicampur — bonus koin ×2! 🎲' })
});

GAMES.push(
  { id: 'campur', ico: '🎲', nama: 'Tantangan Campur', tier: SEMUA, sub: () => 'Semua jenis soal diacak • bonus koin!' },
  { id: 'islam', ico: '🌙', nama: 'Dunia Islami', tier: SEMUA,
    sub: t => t === 'b1' || t === 'b2' ? 'Masjid, Ka\'bah, Al-Qur\'an & lainnya' : t === 'sd1' ? 'Rukun, doa, nabi & ibadah' : 'Sirah, Al-Qur\'an, haji & sejarah' },
  { id: 'hijaiyah', ico: 'ع', nama: 'Huruf Hijaiyah', tier: ['b2', 'sd1', 'sd2'],
    sub: t => t === 'b2' ? 'Kenali 10 huruf pertama' : t === 'sd1' ? 'Semua huruf hijaiyah' : 'Membaca huruf berharakat' },
  { id: 'benarsalah', ico: '✅', nama: 'Benar atau Salah?', tier: ['sd1', 'sd2'], sub: () => 'Putuskan cepat sebelum waktu habis' },
  { id: 'bayangan', ico: '👤', nama: 'Tebak Bayangan', tier: ['b1', 'b2'], sub: () => 'Siapa pemilik bayangan ini?' },
  { id: 'banyak', ico: '⚖️', nama: 'Mana Lebih Banyak?', tier: ['b1', 'b2'], sub: () => 'Bandingkan dua kelompok gambar' },
  { id: 'berbeda', ico: '🔍', nama: 'Mana yang Berbeda?', tier: SEMUA,
    sub: t => t === 'b1' || t === 'b2' ? 'Cari gambar yang tidak sama' : 'Cari yang beda kelompoknya' },
  { id: 'pola', ico: '🧩', nama: 'Lanjutkan Pola', tier: ['b2', 'sd1'], sub: () => 'Tebak urutan berikutnya' },
  { id: 'jam', ico: '⏰', nama: 'Baca Jam', tier: ['sd1', 'sd2'],
    sub: t => t === 'sd1' ? 'Jam pas & setengah' : 'Jam dan menit kelipatan 5' }
);
const URUTAN_MENU = ['campur', 'kiki', 'hewan', 'bayangan', 'banyak', 'berbeda', 'pola', 'kata', 'hijaiyah', 'islam',
  'matematika', 'benarsalah', 'jam', 'kuis', 'kasir', 'balon', 'memori', 'gamelan'];
GAMES.sort((a, b) => URUTAN_MENU.indexOf(a.id) - URUTAN_MENU.indexOf(b.id));

/* Variasi tambahan untuk Balon */
ATURAN_SD1.push({ teks: 'Pecahkan balon kelipatan 3', f: n => n % 3 === 0 }, { teks: 'Pecahkan balon bilangan lebih dari 10', f: n => n > 10 });
ATURAN_SD2.push({ teks: 'Pecahkan balon kelipatan 7', f: n => n % 7 === 0 },
  { teks: 'Pecahkan balon bilangan kuadrat (1, 4, 9, 16...)', f: n => Number.isInteger(Math.sqrt(n)) });
