/* =========================================================
   Pasar Ceria — LAYAR & EVENT
   ========================================================= */

/* ---------- Profil ---------- */
Layar.profil = () => {
  const ada = DB.profiles.length > 0;
  el.innerHTML = `
    <div class="start">
      <div class="logo">🏪</div>
      <h1>Pasar Ceria</h1>
      <p class="sub">${ada ? 'Siapa yang mau main hari ini?' : 'Ayo buat profil pemain pertama!'}</p>
    </div>
    ${ada ? `<div class="kartu">${DB.profiles.map(p => `
      <button class="profil-row" data-aksi="pilihProfil" data-arg="${p.id}">
        <span class="ava-sm">${TIER[p.tier].ico}</span>
        <span class="profil-info"><b>${esc(p.nama)}</b><small>${TIER[p.tier].lbl}</small></span>
        <span style="opacity:.4">▶</span>
      </button>`).join('')}</div>` : ''}
    <div class="kartu">
      <h2 style="margin-top:0">${ada ? 'Tambah pemain baru' : 'Buat profil'}</h2>
      <input id="namaInput" type="text" maxlength="12" placeholder="Nama anak" value="${esc(APP.namaDraft)}" />
      <p class="sub" style="text-align:center;margin:0">Pilih usia anak:</p>
      <div class="tier-pilih">
        ${URUT_TIER.map(k => `<button class="tier ${APP.tierBaru === k ? 'on' : ''}" data-aksi="tier" data-arg="${k}">${TIER[k].ico} ${TIER[k].lbl}</button>`).join('')}
      </div>
      <button class="btn-utama" data-aksi="buatProfil">Buat Profil</button>
    </div>
    <button class="btn-kedua" data-aksi="gate">🔒 Area Orang Tua</button>
    <p class="kecil" style="text-align:center">Tanpa iklan • Tanpa game over • Data tersimpan di perangkat ini</p>`;
};

Aksi.tier = k => {
  const i = document.getElementById('namaInput'); if (i) APP.namaDraft = i.value;
  APP.tierBaru = k; sfxKlik(); render();
};
Aksi.buatProfil = () => {
  const input = document.getElementById('namaInput');
  const nama = (input ? input.value : '').trim();
  if (!nama) { if (input) { input.value = ''; input.placeholder = 'Nama tidak boleh kosong'; } return; }
  const id = uid();
  DB.profiles.push({ id, nama, tier: APP.tierBaru });
  DB.aktif = id; dataProfil(id); APP.namaDraft = '';
  simpanDB(); sfxKlik(); catatSesi(); go('hub');
};
Aksi.pilihProfil = id => { DB.aktif = id; simpanDB(); sfxKlik(); catatSesi(); go('hub'); };
Aksi.profil = () => go('profil');
Aksi.kembaliProfil = () => go('profil');
Aksi.hub = () => go('hub');

/* ---------- Hub ---------- */
Layar.hub = () => {
  const p = profilAktif();
  if (!p) { APP.layar = 'profil'; return Layar.profil(); }
  const d = dataProfil(p.id), li = infoLevel(d), st = streakHari(d);
  const jam = new Date().getHours();
  const sapa = jam < 11 ? 'Selamat pagi' : jam < 15 ? 'Selamat siang' : jam < 18 ? 'Selamat sore' : 'Selamat malam';
  const daftar = GAMES.filter(g => g.tier.includes(p.tier));
  el.innerHTML = `
    <div class="topbar">
      <button class="btn-ikon" data-aksi="profil">👤</button>
      <div class="pill">🪙 ${d.koin}</div>
      <div class="pill">⭐ ${d.bintang}</div>
      <button class="btn-ikon" data-aksi="gate">🔒</button>
    </div>
    <div class="kiki">
      <div class="kiki-ava">🦌</div>
      <div class="kiki-msg">${sapa}, ${esc(p.nama)}! ${st >= 2 ? `Sudah ${st} hari berturut-turut main 🔥` : 'Mau main apa hari ini?'}</div>
    </div>
    <div class="kartu lv">
      <div class="baris" style="padding:0"><b>Lv ${li.lv} • ${li.gelar}</b><span style="font-size:12px;opacity:.6">${TIER[p.tier].ico} ${TIER[p.tier].lbl}</span></div>
      <div class="bar"><div class="xp" style="width:${li.pct}%"></div></div>
    </div>
    <div class="pintu-grid">
      ${daftar.map((g, i) => `
        <button class="pintu c${i % 4}" data-aksi="main" data-arg="${g.id}">
          <span class="pintu-emoji">${g.ico}</span>
          <span class="pintu-teks"><b>${g.nama}</b><small>${g.sub(p.tier)}</small></span>
          <span style="opacity:.4">▶</span>
        </button>`).join('')}
    </div>
    <button class="btn-kedua" style="margin-top:16px" data-aksi="koleksi">🎴 Koleksi & Lencana (${d.kartu.length}/${KARTU.length})</button>
    <p class="kecil" style="text-align:center">Kiki selalu menemani. Tidak ada kalah, hanya belajar 🌙</p>`;
};

/* ---------- Koleksi & lencana ---------- */
Aksi.koleksi = () => go('koleksi');
Layar.koleksi = () => {
  const d = dataAktif();
  const punya = new Set(d.kartu.map(k => k.nama));
  const lencana = LENCANA.filter(l => d.flag[l.k]).length;
  el.innerHTML = `
    <div class="topbar">
      <button class="btn-ikon" data-aksi="hub">←</button>
      <div class="pill" style="flex:1">🎴 Koleksi Saya</div>
    </div>
    <h2 style="margin-top:0">Kartu (${d.kartu.length}/${KARTU.length})</h2>
    <div class="kartu-grid">
      ${KARTU.map(k => punya.has(k.nama)
        ? `<div class="kartu-item"><div style="font-size:28px">${k.emoji}</div><div style="font-size:11px;margin-top:4px">${k.nama}</div></div>`
        : `<div class="kartu-item kunci"><div style="font-size:28px">❓</div><div style="font-size:11px;margin-top:4px">Belum ada</div></div>`).join('')}
    </div>
    <h2>Lencana (${lencana}/${LENCANA.length})</h2>
    <div class="lencana-grid">
      ${LENCANA.map(l => `<div class="lencana ${d.flag[l.k] ? '' : 'kunci'}"><span>${l.e}</span><div><b>${l.n}</b>${l.d}</div></div>`).join('')}
    </div>
    <p class="kecil" style="text-align:center">Main game untuk membuka kartu dan lencana baru!</p>
    <button class="btn-kedua" data-aksi="hub">Kembali ke Pasar</button>`;
};

/* ---------- Layar akhir permainan ---------- */
Layar.akhir = () => {
  const o = State.akhir; if (!o) return go('hub');
  const d = dataAktif(), li = infoLevel(d);
  const baru = (o.kartu || []).filter(Boolean);
  el.innerHTML = `
    <div style="text-align:center; padding-top:16px">
      <div style="font-size:64px">${o.ikon}</div>
      <h1>${o.judul}</h1>
      <p class="sub">${o.sub}</p>
    </div>
    <div class="kartu">
      <div style="text-align:center;font-size:34px;letter-spacing:4px">${'⭐'.repeat(o.bintang)}${'☆'.repeat(Math.max(0, 3 - o.bintang))}</div>
      <div class="garis"></div>
      <div class="baris"><span>🪙 Koin didapat</span><b>+${o.koin}</b></div>
      ${o.bintangTambah ? `<div class="baris"><span>⭐ Bintang didapat</span><b>+${o.bintangTambah}</b></div>` : ''}
      <div class="baris"><span>Level</span><b>Lv ${li.lv} • ${li.gelar}</b></div>
      <div class="bar" style="margin-top:6px"><div class="xp" style="width:${li.pct}%"></div></div>
    </div>
    ${baru.length ? `<h2>Kartu dari permainan ini</h2><div class="kartu-grid">
      ${baru.map(x => `<div class="kartu-item ${x.status === 'baru' ? 'baru' : ''}"><div style="font-size:28px">${x.kartu.emoji}</div>
        <div style="font-size:11px;margin-top:4px">${x.kartu.nama}</div>
        <div style="font-size:10px;opacity:.6">${x.status === 'baru' ? '✨ Baru!' : 'Sudah punya (+5 koin)'}</div></div>`).join('')}</div>` : ''}
    <button class="btn-utama" style="margin-top:16px" data-aksi="main" data-arg="${o.ulang}">Main Lagi</button>
    <button class="btn-kedua" data-aksi="hub">Kembali ke Pasar</button>`;
};

/* ---------- Parent gate ---------- */
Aksi.gate = () => {
  const a = 3 + rnd(7), b = 3 + rnd(7);
  State.gate = { a, b, jawab: a * b };
  go('gate');
};
Layar.gate = () => {
  const G = State.gate; if (!G) return Aksi.gate();
  el.innerHTML = `
    <div style="text-align:center; padding-top:20px">
      <div style="font-size:56px">🔒</div>
      <h1>Area Orang Tua</h1>
      <p class="sub">Halaman ini berisi laporan perkembangan anak</p>
    </div>
    <div class="kartu">
      <p style="text-align:center; font-size:16px; font-weight:700">Berapa hasil dari ${G.a} × ${G.b}?</p>
      <input id="gateInput" class="gate-input" type="number" inputmode="numeric" placeholder="?" />
      <button class="btn-utama" data-aksi="cekGate">Masuk</button>
      <div id="gateErr" style="text-align:center; color:#e74c3c; font-size:13px; font-weight:700; margin-top:8px; min-height:18px"></div>
    </div>
    <button class="btn-kedua" data-aksi="kembaliProfil">Kembali</button>
    <p class="kecil" style="text-align:center">Kunci ini mencegah anak membuka pengaturan sendiri</p>`;
  setTimeout(() => { const i = document.getElementById('gateInput'); if (i) i.focus(); }, 100);
};
Aksi.cekGate = () => {
  const i = document.getElementById('gateInput'), err = document.getElementById('gateErr');
  if (!i || !State.gate) return;
  if (Number(i.value) === State.gate.jawab) { sfxKlik(); go('dasbor'); }
  else { sfxSalah(); if (err) err.textContent = 'Belum tepat. Coba hitung sekali lagi.'; i.value = ''; }
};
Aksi.keluarGate = () => go('profil');

/* ---------- Dasbor orang tua ---------- */
function statistik(d) {
  const areas = Object.entries(d.area || {}).map(([nama, v]) => {
    const total = (v.b || 0) + (v.s || 0);
    return { nama, b: v.b || 0, s: v.s || 0, total, akurasi: total ? (v.b || 0) / total : 0 };
  }).sort((a, b) => b.total - a.total);
  const hari = Object.keys(d.harian || {});
  const sesi = hari.reduce((t, h) => t + (d.harian[h].sesi || 0), 0);
  const menit = hari.reduce((t, h) => t + (d.harian[h].menit || 0), 0);
  const kandidat = areas.filter(a => a.total >= 4).sort((a, b) => a.akurasi - b.akurasi);
  return { areas, hariMain: hari.length, sesi, menit, fokus: kandidat[0] || null };
}

Layar.dasbor = () => {
  const p = profilAktif();
  if (!p) { APP.layar = 'profil'; return Layar.profil(); }
  const d = dataProfil(p.id), st = statistik(d), li = infoLevel(d);
  const tgl7 = Array.from({ length: 7 }, (_, i) => {
    const dt = new Date(); dt.setDate(dt.getDate() - (6 - i));
    const k = kunciTgl(dt);
    return { label: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'][dt.getDay()], sesi: (d.harian[k] || {}).sesi || 0 };
  });
  const maks = Math.max(1, ...tgl7.map(t => t.sesi));
  const lencana = LENCANA.filter(l => d.flag[l.k]).length;

  el.innerHTML = `
    <div class="topbar">
      <button class="btn-ikon" data-aksi="hub">←</button>
      <div class="pill" style="flex:1">👤 ${esc(p.nama)} • ${TIER[p.tier].lbl}</div>
      <button class="btn-ikon" data-aksi="gantiSuara">${DB.pengaturan.suara ? '🔊' : '🔇'}</button>
    </div>
    <h2 style="margin-top:0">Ringkasan</h2>
    <div class="kartu">
      <div class="baris"><span>Level</span><b>Lv ${li.lv} • ${li.gelar}</b></div>
      <div class="baris"><span>Hari bermain</span><b>${st.hariMain} hari (beruntun: ${streakHari(d)})</b></div>
      <div class="baris"><span>Total sesi</span><b>${st.sesi} sesi</b></div>
      <div class="baris"><span>Total waktu</span><b>${Math.round(st.menit)} menit</b></div>
      <div class="baris"><span>Kartu koleksi</span><b>${d.kartu.length} / ${KARTU.length}</b></div>
      <div class="baris"><span>Lencana</span><b>${lencana} / ${LENCANA.length}</b></div>
      <div class="baris"><span>Koin &amp; bintang</span><b>🪙 ${d.koin} • ⭐ ${d.bintang}</b></div>
    </div>
    <h2>Aktivitas 7 Hari Terakhir</h2>
    <div class="kartu"><div class="hari-grid">
      ${tgl7.map(t => `<div class="hari-item"><div class="hari-bar" style="height:${Math.round((t.sesi / maks) * 100)}%"></div><div class="hari-lbl">${t.label}</div></div>`).join('')}
    </div></div>
    <h2>Kemampuan</h2>
    <div class="kartu">
      ${st.areas.length ? st.areas.map(a => `
        <div class="area-baris">
          <div class="area-head"><span>${LABEL_AREA[a.nama] || a.nama}</span><span>${Math.round(a.akurasi * 100)}%</span></div>
          <div class="bar"><div class="${a.akurasi < 0.6 ? 'rendah' : ''}" style="width:${Math.round(a.akurasi * 100)}%"></div></div>
          <div style="font-size:11px; opacity:.55; margin-top:3px">${a.b} benar • ${a.s} perlu latihan dari ${a.total} percobaan</div>
        </div>`).join('') : '<p class="kecil">Belum ada data. Ajak anak bermain dulu ya!</p>'}
    </div>
    <h2>Fokus Minggu Ini</h2>
    <div class="fokus">
      ${st.fokus
        ? `<b>${LABEL_AREA[st.fokus.nama] || st.fokus.nama}</b> masih perlu pendampingan (${Math.round(st.fokus.akurasi * 100)}% benar).<br>Coba main bareng 10 menit, dampingi saat menjawab, lalu biarkan ia mencoba sendiri.`
        : 'Belum cukup data untuk memberi rekomendasi. Mainkan 2–3 sesi lagi.'}
    </div>
    <h2>Pengaturan</h2>
    <div class="kartu">
      <p class="sub" style="margin-bottom:6px">Usia anak (menentukan game & tingkat kesulitan):</p>
      <div class="tier-pilih" style="margin:0 0 10px">
        ${URUT_TIER.map(k => `<button class="tier ${p.tier === k ? 'on' : ''}" data-aksi="ubahTier" data-arg="${k}">${TIER[k].ico} ${TIER[k].lbl}</button>`).join('')}
      </div>
      <button class="btn-kedua" data-aksi="gantiSuara">${DB.pengaturan.suara ? '🔊 Suara aktif — ketuk untuk mematikan' : '🔇 Suara mati — ketuk untuk menyalakan'}</button>
      <button class="btn-kedua" data-aksi="resetProfil" style="background:#ffe0e0; color:#c0392b">Hapus data anak ini</button>
    </div>
    <button class="btn-kedua" data-aksi="keluarGate">Keluar dari Area Orang Tua</button>
    <p class="kecil" style="text-align:center">Data hanya tersimpan di perangkat ini, tidak dikirim ke mana pun</p>`;
};

Aksi.ubahTier = k => { const p = profilAktif(); if (!p) return; p.tier = k; simpanDB(); sfxKlik(); toast(`Usia diubah ke ${TIER[k].lbl}`); render(); };
Aksi.gantiSuara = () => {
  DB.pengaturan.suara = !DB.pengaturan.suara; simpanDB(); sfxKlik();
  if (DB.pengaturan.suara) ucap('Suara dinyalakan');
  render();
};
Aksi.resetProfil = () => {
  const p = profilAktif(); if (!p) return;
  if (!confirm(`Hapus semua data ${p.nama}? Tindakan ini tidak bisa dibatalkan.`)) return;
  delete DB.data[p.id];
  DB.profiles = DB.profiles.filter(x => x.id !== p.id);
  DB.aktif = DB.profiles[0] ? DB.profiles[0].id : null;
  simpanDB(); go('profil');
};

/* ---------- Event handler tunggal ---------- */
el.addEventListener('click', e => {
  const a = e.target.closest('[data-aksi]');
  if (!a) return;
  const f = Aksi[a.dataset.aksi];
  if (f) f(a.dataset.arg, a, e);
});
el.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  if (APP.layar === 'gate') { e.preventDefault(); Aksi.cekGate(); }
  if (APP.layar === 'profil' && e.target.id === 'namaInput') { e.preventDefault(); Aksi.buatProfil(); }
});

/* ---------- Jalankan ---------- */
if (DB.aktif && !profilAktif()) DB.aktif = null;
render();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { /* abaikan */ }));
}
