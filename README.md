# 🏪 Pasar Ceria — Belajar Sambil Bermain

Game belajar untuk anak usia **2–13 tahun**. Tanpa iklan, tanpa game over, data tersimpan di perangkat (tidak dikirim ke server mana pun). Situs statis murni (HTML + CSS + JavaScript), tanpa build step.

## Isi permainan per usia

| Game | 2–3 th | 4–5 th | 6–9 th | 10–13 th |
|---|:--:|:--:|:--:|:--:|
| 🎲 Tantangan Campur (semua jenis soal diacak, bonus koin ×2) | ✅ | ✅ | ✅ | ✅ |
| 🦌 Ketuk Teman Kiki (warna, bentuk, hitung) | ✅ | ✅ | | |
| 🐘 Tebak Hewan (nama, suara, makanan) | ✅ | ✅ | ✅ | |
| 👤 Tebak Bayangan | ✅ | ✅ | | |
| ⚖️ Mana Lebih Banyak? | ✅ | ✅ | | |
| 🔍 Mana yang Berbeda? (gambar → kelompok kata → bilangan) | ✅ | ✅ | ✅ | ✅ |
| 🧩 Lanjutkan Pola | | ✅ | ✅ | |
| 🔤 Main Kata (huruf awal / lengkapi huruf / susun kata & ejaan baku) | | ✅ | ✅ | ✅ |
| 🌙 Dunia Islami (bergambar → rukun, doa, nabi → sirah, haji, Al-Qur'an) | ✅ | ✅ | ✅ | ✅ |
| ع Huruf Hijaiyah (huruf → semua huruf → huruf berharakat) | | ✅ | ✅ | ✅ |
| 🧮 Matematika Kilat (timer & kombo) | | | ✅ | ✅ |
| ✅ Benar atau Salah? (timer) | | | ✅ | ✅ |
| ⏰ Baca Jam (jam pas/setengah → kelipatan 5 menit) | | | ✅ | ✅ |
| 🇮🇩 Kuis Nusantara | | | ✅ | ✅ |
| 🏪 Kasir Pintar (soal acak) | | | ✅ | ✅ |
| 🎈 Pecahkan Balon (warna → angka → kelipatan, prima, kuadrat) | ✅ | ✅ | ✅ | ✅ |
| 🧠 Pasangan Ingatan (3 → 8 pasang, 4 tema acak termasuk tema Islami) | ✅ | ✅ | ✅ | ✅ |
| 🎵 Gamelan Goyang (4 nada → 6 nada) | ✅ | ✅ | ✅ | ✅ |

**Agar anak tidak cepat bosan:** soal tidak diulang dalam satu sesi, dan aplikasi mengingat soal yang baru muncul (per anak) sehingga soal yang sama baru kembali setelah sebagian besar bank soal terpakai. Ada ±150 soal pilihan ganda (umum + Islami), ditambah soal yang dibuat acak (matematika, kasir, jam, pola, hijaiyah, dll).

Fitur penyemangat: level & gelar, kombo 🔥, bonus harian & rangkaian hari bermain, 42 kartu koleksi (termasuk kartu Islami), 14 lencana, konfeti, dan dasbor orang tua (dikunci soal perkalian) dengan laporan kemampuan serta pengaturan usia anak.

## Struktur proyek

```
pasar-ceria/
├── public/                  ← seluruh isi situs (ini yang dipublikasikan)
│   ├── index.html
│   ├── css/style.css
│   ├── js/data.js           ← bank soal & konten (mudah ditambah)
│   ├── js/core.js           ← penyimpanan, suara, progres, router
│   ├── js/games.js          ← mesin kuis, gamelan, kasir, balon, memori
│   ├── js/games2.js         ← game variasi (Islami, hijaiyah, jam, pola, dll)
│   ├── js/app.js            ← layar profil, menu, dasbor
│   ├── sw.js                ← service worker (bisa dimainkan offline)
│   ├── manifest.webmanifest ← bisa di-"Install" ke layar utama HP
│   ├── _headers             ← header keamanan & cache untuk Cloudflare
│   ├── 404.html, robots.txt, icon.svg, icon-192.png, icon-512.png
├── wrangler.jsonc           ← opsional (jika deploy via Workers)
├── .gitignore
└── README.md
```

## Cara deploy: GitHub → Cloudflare Pages

### 1) Upload ke GitHub

1. Buat repository baru di <https://github.com/new> (mis. `pasar-ceria`).
2. Ekstrak zip ini, lalu di folder `pasar-ceria`:

```bash
git init
git add .
git commit -m "Pasar Ceria v3"
git branch -M main
git remote add origin https://github.com/<username-anda>/pasar-ceria.git
git push -u origin main
```

> Tanpa terminal: di halaman repository GitHub pilih **Add file → Upload files**, lalu seret seluruh isi folder (termasuk folder `public`).

### 2) Hubungkan ke Cloudflare Pages

1. Buka Cloudflare Dashboard → **Workers & Pages** → **Create application**.
2. Pilih tab **Pages** → **Import an existing Git repository**, lalu pilih repo `pasar-ceria`.
3. Isi pengaturan build:

| Pengaturan | Isi |
|---|---|
| Production branch | `main` |
| Framework preset | `None` |
| Build command | `exit 0` |
| Build output directory | `public` |

4. Klik **Save and Deploy**. Dalam ±1 menit situs aktif di `https://pasar-ceria.pages.dev` (nama bisa berbeda).

Setiap `git push` ke `main` akan otomatis memperbarui situs. Pull request mendapat alamat preview sendiri.

### Alternatif: Cloudflare Workers (static assets)

Jika dashboard Anda mengarahkan ke Workers, file `wrangler.jsonc` sudah siap. Di **Workers & Pages → Create → Import a repository**, biarkan build command kosong dan deploy command `npx wrangler deploy`. Atau dari komputer sendiri:

```bash
npx wrangler deploy
```

## Menjalankan di komputer

```bash
cd public
python3 -m http.server 8080     # lalu buka http://localhost:8080
```

(Service worker dan suara paling baik dicoba lewat `http://localhost`, bukan dengan membuka file langsung.)

## Menambah soal

- **Kuis pengetahuan:** tambahkan baris di `KUIS.sd1` / `KUIS.sd2`, dan **soal Islami** di `ISLAM.sd1` / `ISLAM.sd2` pada `public/js/data.js`: `['Pertanyaan…', 'Jawaban benar', 'Salah 1', 'Salah 2']`. Soal yang berakhiran `…` otomatis juga dipakai di game *Benar atau Salah?*.
- **Hewan, kata, ejaan baku, kartu koleksi, lencana:** semuanya array di `data.js`.
- Setelah mengubah file, naikkan angka `V` di `public/sw.js` (mis. `pasarceria-v5`) agar cache perangkat lama diperbarui.

## Catatan

- Data profil lama (kunci `pasarceria_v2`) tetap terbaca. Profil "2–5 tahun" otomatis menjadi 4–5 tahun dan "6–9 tahun" tetap 6–9 tahun; orang tua bisa mengubah usia anak di Area Orang Tua.
- Suara bicara Kiki memakai fitur *speech synthesis* bawaan browser (bahasa Indonesia), jadi kualitasnya bergantung perangkat.
