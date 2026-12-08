/* =========================================================
   Pasar Ceria — INTI (penyimpanan, utilitas, suara, progres, router)
   ========================================================= */

/* ---------- Penyimpanan ---------- */
const Store = (() => {
  let mem = {}, ok = false;
  try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); ok = true; } catch (e) { ok = false; }
  return {
    baca(k, d) {
      try { const v = ok ? localStorage.getItem(k) : mem[k]; return v == null ? d : JSON.parse(v); }
      catch (e) { return d; }
    },
    tulis(k, v) {
      try { const s = JSON.stringify(v); if (ok) localStorage.setItem(k, s); else mem[k] = s; }
      catch (e) { /* penuh/diblokir: abaikan */ }
    }
  };
})();

const KUNCI_DB = 'pasarceria_v2';   // tetap sama agar data lama tidak hilang
let DB = Store.baca(KUNCI_DB, null);
if (!DB || !DB.profiles) DB = { profiles: [], aktif: null, data: {}, pengaturan: { suara: true } };
if (!DB.pengaturan) DB.pengaturan = { suara: true };
/* Migrasi tier versi lama */
DB.profiles.forEach(p => { if (p.tier === 'balita') p.tier = 'b2'; else if (p.tier === 'sd') p.tier = 'sd1'; });

const simpanDB = () => Store.tulis(KUNCI_DB, DB);
const uid = () => 'p' + Math.random().toString(36).slice(2, 9);
const profilAktif = () => DB.profiles.find(p => p.id === DB.aktif) || null;
const tierAktif = () => { const p = profilAktif(); return p ? p.tier : 'b2'; };

function dataProfil(id) {
  if (!DB.data[id]) DB.data[id] = {};
  const d = DB.data[id];
  d.riwayat = d.riwayat || {}; d.area = d.area || {}; d.kartu = d.kartu || []; d.harian = d.harian || {}; d.flag = d.flag || {};
  d.koin = d.koin || 0; d.bintang = d.bintang || 0;
  if (d.xp == null) d.xp = d.koin + d.bintang * 5;
  return d;
}
const dataAktif = () => dataProfil(profilAktif().id);

/* ---------- Utilitas ---------- */
const el = document.getElementById('layar');
const rp = n => 'Rp' + n.toLocaleString('id-ID');
const rnd = n => Math.floor(Math.random() * n);
const pilih = a => a[rnd(a.length)];
const shuffle = a => { const c = [...a]; for (let i = c.length - 1; i > 0; i--) { const j = rnd(i + 1); [c[i], c[j]] = [c[j], c[i]]; } return c; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const kunciTgl = dt => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
const hariIni = () => kunciTgl(new Date());

/* Timer yang otomatis dibersihkan saat pindah layar */
const _tm = new Set();
function nanti(fn, ms) { const id = setTimeout(() => { _tm.delete(id); fn(); }, ms); _tm.add(id); return id; }
function ulangi(fn, ms) { const id = setInterval(fn, ms); _tm.add(id); return id; }
function bersihTimer() { _tm.forEach(id => { clearTimeout(id); clearInterval(id); }); _tm.clear(); }

/* ---------- Suara ---------- */
let _ac = null;
function ctxAudio() {
  if (!_ac) { try { _ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { _ac = null; } }
  if (_ac && _ac.state === 'suspended') { try { _ac.resume(); } catch (e) { /* abaikan */ } }
  return _ac;
}
function beep(freq, dur, type = 'sine', vol = 0.12) {
  if (!DB.pengaturan.suara) return;
  const c = ctxAudio(); if (!c) return;
  try {
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, c.currentTime);
    g.gain.exponentialRampToValueAtTime(vol, c.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
    o.connect(g); g.connect(c.destination);
    o.start(); o.stop(c.currentTime + dur + 0.02);
  } catch (e) { /* abaikan */ }
}
const sfxKlik   = () => beep(440, 0.06, 'square', 0.06);
const sfxBenar  = () => { beep(660, 0.10); setTimeout(() => beep(990, 0.18), 90); };
const sfxSalah  = () => beep(200, 0.18, 'triangle', 0.09);
const sfxPop    = () => beep(820 + rnd(300), 0.07, 'triangle', 0.1);
const sfxMenang = () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, 0.22, 'triangle', 0.14), i * 120));
const bunyiNada = f => beep(f, 0.45, 'triangle', 0.22);

function ucap(teks) {
  if (!DB.pengaturan.suara || !('speechSynthesis' in window)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(teks);
    u.lang = 'id-ID'; u.rate = 0.9; u.pitch = 1.15;
    speechSynthesis.speak(u);
  } catch (e) { /* abaikan */ }
}

/* ---------- Efek visual ---------- */
function toast(m) {
  const t = document.getElementById('toast'); if (!t) return;
  t.textContent = m; t.classList.add('on');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), 2600);
}
function confetti(n = 28) {
  const box = document.getElementById('efek'); if (!box) return;
  const em = ['🎉', '⭐', '✨', '🎊', '🌟', '💛'];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.textContent = pilih(em);
    s.style.left = rnd(100) + '%';
    s.style.fontSize = (18 + rnd(18)) + 'px';
    s.style.animationDuration = (1.6 + Math.random() * 1.4) + 's';
    s.style.animationDelay = (Math.random() * 0.4) + 's';
    box.appendChild(s);
    setTimeout(() => s.remove(), 3600);
  }
}

/* ---------- Pencatatan progres ---------- */
let _capWaktu = Date.now();

function tambahWaktu() {
  const p = profilAktif(); if (!p) return;
  const now = Date.now();
  const menit = Math.min((now - _capWaktu) / 60000, 2);
  _capWaktu = now;
  if (menit <= 0.02) return;
  const d = dataProfil(p.id), h = hariIni();
  d.harian[h] = d.harian[h] || { sesi: 0, menit: 0 };
  d.harian[h].menit += menit;
  simpanDB();
}

function catat(area, benar) {
  const p = profilAktif(); if (!p) return;
  tambahWaktu();
  const d = dataProfil(p.id);
  d.area[area] = d.area[area] || { b: 0, s: 0 };
  if (benar) d.area[area].b++; else d.area[area].s++;
  simpanDB();
}

function catatSesi() {
  const p = profilAktif(); if (!p) return;
  const d = dataProfil(p.id), h = hariIni();
  const pertama = !d.harian[h];
  d.harian[h] = d.harian[h] || { sesi: 0, menit: 0 };
  d.harian[h].sesi++;
  _capWaktu = Date.now();
  if (pertama) { d.koin += 5; d.xp += 5; setTimeout(() => toast('🎁 Bonus hari ini: +5 koin!'), 500); }
  simpanDB();
}

function streakHari(d) {
  let n = 0; const dt = new Date();
  if (!d.harian[kunciTgl(dt)]) dt.setDate(dt.getDate() - 1);
  while (d.harian[kunciTgl(dt)]) { n++; dt.setDate(dt.getDate() - 1); }
  return n;
}

/* ---------- Hadiah, level, kartu, lencana ---------- */
function infoLevel(d) {
  const lv = 1 + Math.floor(d.xp / 60);
  return { lv, pct: Math.round((d.xp % 60) / 60 * 100), gelar: GELAR[Math.min(GELAR.length - 1, Math.floor((lv - 1) / 2))] };
}

function hadiah({ koin = 0, bintang = 0, xp = null } = {}) {
  const p = profilAktif(); if (!p) return;
  const d = dataProfil(p.id), sebelum = infoLevel(d).lv;
  d.koin += koin; d.bintang += bintang; d.xp += (xp == null ? koin + bintang * 5 : xp);
  simpanDB();
  const sesudah = infoLevel(d).lv;
  if (sesudah > sebelum) setTimeout(() => toast(`⬆️ Naik ke Level ${sesudah}!`), 900);
}

function tambahKartu(k) {
  const p = profilAktif(); if (!p) return 'baru';
  const d = dataProfil(p.id);
  if (d.kartu.some(x => x.nama === k.nama)) { d.koin += 5; simpanDB(); return 'ulang'; }
  d.kartu.push(k); simpanDB(); return 'baru';
}
function kartuAcak() {
  const d = dataAktif();
  const sisa = KARTU.filter(k => !d.kartu.some(x => x.nama === k.nama));
  const k = pilih(sisa.length ? sisa : KARTU);
  return { kartu: k, status: tambahKartu(k) };
}

function beri(flag) {
  const p = profilAktif(); if (!p) return;
  const d = dataProfil(p.id);
  if (d.flag[flag]) return;
  d.flag[flag] = true; simpanDB();
  const l = LENCANA.find(x => x.k === flag);
  if (l) setTimeout(() => toast(`🏅 Lencana baru: ${l.n}!`), 1500);
}
function cekLencanaHitung() {
  const d = dataAktif();
  if (streakHari(d) >= 3) beri('rajin3');
  if (d.kartu.length >= 10) beri('kolektor');
  if (d.koin >= 200) beri('juragan');
}

/* ---------- Router ---------- */
const APP = { layar: 'profil', tierBaru: 'b2', namaDraft: '' };
const State = {};
const Layar = {};   // nama layar -> fungsi render
const Aksi = {};    // nama aksi (data-aksi) -> handler(arg, elemen, event)

function go(layar) {
  bersihTimer();
  tambahWaktu();
  APP.layar = layar;
  render();
  window.scrollTo(0, 0);
}
function render() { (Layar[APP.layar] || Layar.profil)(); }

/* Layar akhir permainan (umum untuk semua game) */
function akhir(o) {
  bersihTimer();
  State.akhir = o;
  APP.layar = 'akhir';
  beri('pertama');
  cekLencanaHitung();
  render();
  sfxMenang();
  if (o.bintang >= 2) confetti(o.bintang >= 3 ? 40 : 22);
  window.scrollTo(0, 0);
}
