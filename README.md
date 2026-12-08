# 🏪 Pasar Ceria — Belajar Sambil Bermain

Game belajar untuk anak usia **2–13 tahun**. Tanpa iklan, tanpa game over, data tersimpan di perangkat (tidak dikirim ke server mana pun). Situs statis murni (HTML + CSS + JavaScript), tanpa build step.

## Isi permainan per usia

| Game | 2–3 th | 4–5 th | 6–9 th | 10–13 th |
|---|:--:|:--:|:--:|:--:|
| 🦌 Ketuk Teman Kiki (warna, bentuk, hitung) | ✅ | ✅ | | |
| 🐘 Tebak Hewan (nama, suara, makanan) | ✅ | ✅ | ✅ | |
| 🔤 Main Kata (huruf awal / lengkapi huruf / susun kata & ejaan baku) | | ✅ | ✅ | ✅ |
| 🧮 Matematika Kilat (dengan timer & kombo) | | | ✅ | ✅ |
| 🇮🇩 Kuis Nusantara | | | ✅ | ✅ |
| 🏪 Kasir Pintar (soal acak, uang makin besar) | | | ✅ | ✅ |
| 🎈 Pecahkan Balon (warna → angka → kelipatan & prima) | ✅ | ✅ | ✅ | ✅ |
| 🧠 Pasangan Ingatan (3 → 8 pasang) | ✅ | ✅ | ✅ | ✅ |
| 🎵 Gamelan Goyang (4 nada → 6 nada, makin cepat) | ✅ | ✅ | ✅ | ✅ |

Fitur penyemangat: level & gelar, kombo 🔥, bonus harian & rangkaian hari bermain, 32 kartu koleksi Nusantara, 10 lencana, konfeti, dan dasbor orang tua (dikunci soal perkalian) dengan laporan kemampuan serta pengaturan usia anak.

## Struktur proyek

```
pasar-ceria/
├── public/                  ← seluruh isi situs (ini yang dipublikasikan)
│   ├── index.html
│   ├── css/style.css
│   ├── js/data.js           ← bank soal & konten (mudah ditambah)
│   ├── js/core.js           ← penyimpanan, suara, progres, router
│   ├── js/games.js          ← semua minigame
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

- **Kuis pengetahuan:** tambahkan baris di `KUIS.sd1` atau `KUIS.sd2` pada `public/js/data.js`: `['Pertanyaan?', 'Jawaban benar', 'Salah 1', 'Salah 2']`.
- **Hewan, kata, ejaan baku, kartu koleksi, lencana:** semuanya array di `data.js`.
- Setelah mengubah file, naikkan angka `V` di `public/sw.js` (mis. `pasarceria-v4`) agar cache perangkat lama diperbarui.

## Catatan

- Data profil lama (kunci `pasarceria_v2`) tetap terbaca. Profil "2–5 tahun" otomatis menjadi 4–5 tahun dan "6–9 tahun" tetap 6–9 tahun; orang tua bisa mengubah usia anak di Area Orang Tua.
- Suara bicara Kiki memakai fitur *speech synthesis* bawaan browser (bahasa Indonesia), jadi kualitasnya bergantung perangkat.
