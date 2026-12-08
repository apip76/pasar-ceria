/* =========================================================
   Pasar Ceria — DATA KONTEN
   Semua bank soal ada di sini supaya mudah ditambah/diubah.
   ========================================================= */

/* Kelompok usia (tier) */
const TIER = {
  b1:  { lbl: '2–3 tahun',   ico: '🧸' },
  b2:  { lbl: '4–5 tahun',   ico: '🎨' },
  sd1: { lbl: '6–9 tahun',   ico: '🎒' },
  sd2: { lbl: '10–13 tahun', ico: '🚀' }
};
const URUT_TIER = ['b1', 'b2', 'sd1', 'sd2'];

/* Warna */
const WARNA = [
  { nama: 'Merah',      kode: '#e74c3c' }, { nama: 'Biru',   kode: '#3498db' },
  { nama: 'Kuning',     kode: '#f1c40f' }, { nama: 'Hijau',  kode: '#2ecc71' },
  { nama: 'Ungu',       kode: '#9b59b6' }, { nama: 'Oranye', kode: '#e67e22' },
  { nama: 'Merah Muda', kode: '#ff7eb6' }, { nama: 'Cokelat', kode: '#8d5524' },
  { nama: 'Abu-abu',    kode: '#95a5a6' }
];

/* Bentuk */
const BENTUK = ['Bundar', 'Kotak', 'Segitiga', 'Bintang', 'Hati', 'Belah Ketupat', 'Segi Enam'];
function svgBentuk(nama) {
  const w = (inner) => `<svg viewBox="0 0 100 100">${inner}</svg>`;
  switch (nama) {
    case 'Bundar':        return w('<circle cx="50" cy="50" r="42" fill="#ff8a3d"/>');
    case 'Kotak':         return w('<rect x="10" y="10" width="80" height="80" rx="8" fill="#4fa3d1"/>');
    case 'Segitiga':      return w('<polygon points="50,10 92,90 8,90" fill="#2ecc71"/>');
    case 'Hati':          return w('<path d="M50 88 C10 58 6 30 28 20 C40 15 50 24 50 32 C50 24 60 15 72 20 C94 30 90 58 50 88Z" fill="#e74c3c"/>');
    case 'Belah Ketupat': return w('<polygon points="50,6 94,50 50,94 6,50" fill="#9b59b6"/>');
    case 'Segi Enam':     return w('<polygon points="50,6 88,28 88,72 50,94 12,72 12,28" fill="#1abc9c"/>');
    default:              return w('<polygon points="50,8 61,38 94,38 67,57 78,88 50,69 22,88 33,57 6,38 39,38" fill="#e55ea2"/>');
  }
}
const EMOJI_HITUNG = ['⭐', '🍎', '🐟', '🌸', '🍌', '🐤', '🎈', '🍓'];

/* Hewan: n=nama, e=emoji, s=bunyi, m=makanan  (12 pertama = paling mudah) */
const HEWAN = [
  { n: 'Kucing',  e: '🐱', s: 'Meong',      m: 'Ikan' },
  { n: 'Anjing',  e: '🐶', s: 'Guk guk',    m: 'Tulang' },
  { n: 'Sapi',    e: '🐮', s: 'Moo',        m: 'Rumput' },
  { n: 'Bebek',   e: '🦆', s: 'Kwek kwek',  m: 'Biji-bijian' },
  { n: 'Ayam',    e: '🐔', s: 'Kukuruyuk',  m: 'Jagung' },
  { n: 'Kambing', e: '🐐', s: 'Mbek',       m: 'Daun' },
  { n: 'Kuda',    e: '🐴', s: 'Ihiii',      m: 'Rumput' },
  { n: 'Gajah',   e: '🐘', s: 'Toot',       m: 'Daun dan rumput' },
  { n: 'Singa',   e: '🦁', s: 'Auuum',      m: 'Daging' },
  { n: 'Monyet',  e: '🐵', s: 'Uuk uuk',    m: 'Pisang' },
  { n: 'Katak',   e: '🐸', s: 'Kung kung',  m: 'Serangga' },
  { n: 'Ikan',    e: '🐟', s: null,         m: 'Plankton' },
  { n: 'Kelinci', e: '🐰', s: null,         m: 'Wortel' },
  { n: 'Babi',    e: '🐷', s: 'Oink',       m: 'Sisa sayuran' },
  { n: 'Harimau', e: '🐯', s: 'Groar',      m: 'Daging' },
  { n: 'Lebah',   e: '🐝', s: 'Dengung',    m: 'Nektar bunga' },
  { n: 'Ular',    e: '🐍', s: 'Sssss',      m: 'Tikus' },
  { n: 'Beruang', e: '🐻', s: 'Grrr',       m: 'Madu' },
  { n: 'Panda',   e: '🐼', s: null,         m: 'Bambu' },
  { n: 'Jerapah', e: '🦒', s: null,         m: 'Daun pohon tinggi' },
  { n: 'Kura-kura', e: '🐢', s: null,       m: 'Sayuran' },
  { n: 'Penguin', e: '🐧', s: null,         m: 'Ikan' }
];

/* Huruf awal (usia 4–5) */
const HURUF_KATA = [
  ['Apel', '🍎'], ['Bola', '⚽'], ['Kucing', '🐱'], ['Domba', '🐑'], ['Ikan', '🐟'],
  ['Jeruk', '🍊'], ['Mobil', '🚗'], ['Pisang', '🍌'], ['Sapi', '🐮'], ['Topi', '🧢'],
  ['Ular', '🐍'], ['Rumah', '🏠'], ['Lebah', '🐝'], ['Gajah', '🐘'], ['Nanas', '🍍'], ['Buku', '📚']
];

/* Lengkapi huruf (usia 6–9) */
const KATA_SD1 = [
  ['KUCING', '🐱'], ['PISANG', '🍌'], ['SEPEDA', '🚲'], ['BUNGA', '🌸'], ['RUMAH', '🏠'],
  ['BULAN', '🌙'], ['PESAWAT', '✈️'], ['SEPATU', '👟'], ['BUKU', '📚'], ['MOBIL', '🚗'],
  ['KELINCI', '🐰'], ['PAYUNG', '☂️'], ['GAJAH', '🐘'], ['ROTI', '🍞'], ['KAPAL', '🚢']
];

/* Susun huruf (usia 10–13) */
const ANAGRAM = ['GARUDA', 'BATIK', 'PELANGI', 'MERDEKA', 'KOMODO', 'ANGKLUNG', 'BOROBUDUR',
  'NUSANTARA', 'PANCASILA', 'SAMUDRA', 'GUNUNG', 'WAYANG', 'RENDANG', 'KEBUDAYAAN'];

/* Ejaan baku: [benar, salah] */
const BAKU = [
  ['analisis', 'analisa'], ['apotek', 'apotik'], ['risiko', 'resiko'], ['nasihat', 'nasehat'],
  ['izin', 'ijin'], ['silakan', 'silahkan'], ['mengubah', 'merubah'], ['jadwal', 'jadual'],
  ['objek', 'obyek'], ['sistem', 'sistim'], ['atlet', 'atlit'], ['frekuensi', 'frekwensi'],
  ['standar', 'standard'], ['kuitansi', 'kwitansi'], ['hierarki', 'hirarki'], ['teladan', 'tauladan']
];

/* Kuis pengetahuan: [pertanyaan, jawaban benar, salah1, salah2] */
const KUIS = {
  sd1: [
    ['Apa lambang negara Indonesia?', 'Garuda Pancasila', 'Banteng', 'Harimau'],
    ['Hari Kemerdekaan Indonesia jatuh pada tanggal…', '17 Agustus', '1 Juni', '28 Oktober'],
    ['Warna bendera Indonesia adalah…', 'Merah dan Putih', 'Merah dan Biru', 'Putih dan Hijau'],
    ['Hewan purba raksasa dari Pulau Komodo adalah…', 'Komodo', 'Buaya', 'Harimau'],
    ['Angklung terbuat dari…', 'Bambu', 'Besi', 'Plastik'],
    ['Planet tempat kita tinggal bernama…', 'Bumi', 'Mars', 'Venus'],
    ['Hewan apa yang menghasilkan susu sapi?', 'Sapi', 'Ayam', 'Ikan'],
    ['Berapa hari dalam satu minggu?', '7', '5', '10'],
    ['Matahari terbit dari arah…', 'Timur', 'Barat', 'Utara'],
    ['Air yang membeku berubah menjadi…', 'Es', 'Uap', 'Embun'],
    ['Kain batik adalah kerajinan khas dari…', 'Indonesia', 'Jepang', 'Brasil'],
    ['Alat tubuh untuk melihat adalah…', 'Mata', 'Telinga', 'Hidung'],
    ['Jumlah sila dalam Pancasila ada…', '5', '3', '7'],
    ['Berapa bulan dalam satu tahun?', '12', '10', '11'],
    ['Bagian tumbuhan yang menyerap air dari tanah adalah…', 'Akar', 'Daun', 'Bunga'],
    ['Hewan yang bisa terbang adalah…', 'Burung', 'Kucing', 'Sapi']
  ],
  sd2: [
    ['Sumpah Pemuda diikrarkan pada tahun…', '1928', '1945', '1908'],
    ['Proklamator kemerdekaan Indonesia adalah…', 'Soekarno dan Mohammad Hatta', 'Soekarno dan Soeharto', 'Hatta dan Sjahrir'],
    ['Gas yang kita hirup untuk bernapas adalah…', 'Oksigen', 'Nitrogen', 'Karbon dioksida'],
    ['Planet yang paling dekat dengan Matahari adalah…', 'Merkurius', 'Venus', 'Mars'],
    ['Rumus luas persegi panjang adalah…', 'panjang × lebar', 'panjang + lebar', '2 × (p + l)'],
    ['Samudra terbesar di dunia adalah…', 'Pasifik', 'Atlantik', 'Hindia'],
    ['Candi Buddha terbesar di dunia adalah…', 'Borobudur', 'Prambanan', 'Penataran'],
    ['Lagu kebangsaan Indonesia berjudul…', 'Indonesia Raya', 'Garuda Pancasila', 'Halo-Halo Bandung'],
    ['Proses tumbuhan membuat makanan dengan bantuan cahaya matahari disebut…', 'Fotosintesis', 'Respirasi', 'Evaporasi'],
    ['Satuan gaya dalam SI adalah…', 'Newton', 'Joule', 'Watt'],
    ['Benua terluas di dunia adalah…', 'Asia', 'Afrika', 'Eropa'],
    ['Tari Saman berasal dari daerah…', 'Aceh', 'Bali', 'Jawa Barat'],
    ['Rumah adat Joglo berasal dari…', 'Jawa Tengah', 'Sumatera Barat', 'Bali'],
    ['Alat pernapasan ikan adalah…', 'Insang', 'Paru-paru', 'Trakea'],
    ['Mata uang negara Jepang adalah…', 'Yen', 'Won', 'Yuan'],
    ['Burung cenderawasih banyak ditemukan di…', 'Papua', 'Sumatera', 'Bali'],
    ['Ibu kota negara Jepang adalah…', 'Tokyo', 'Kyoto', 'Osaka'],
    ['Rumus kimia H₂O adalah…', 'Air', 'Garam', 'Oksigen'],
    ['Candi Prambanan adalah candi bercorak…', 'Hindu', 'Buddha', 'Konghucu'],
    ['Piramida Giza yang terkenal berada di negara…', 'Mesir', 'Peru', 'India']
  ]
};

/* Koleksi kartu (khas Nusantara) */
const KARTU = [
  { nama: 'Stiker Kiki', emoji: '🦌' }, { nama: 'Kartu Komodo', emoji: '🦎' },
  { nama: 'Kartu Es Lilin', emoji: '🍦' }, { nama: 'Kartu Teh Manis', emoji: '🍵' },
  { nama: 'Kartu Rendang', emoji: '🍛' }, { nama: 'Kartu Batik', emoji: '🧵' },
  { nama: 'Kartu Cendrawasih', emoji: '🐦' }, { nama: 'Kartu Angklung', emoji: '🎶' },
  { nama: 'Kartu Wayang', emoji: '🎭' }, { nama: 'Kartu Garuda', emoji: '🦅' },
  { nama: 'Kartu Orangutan', emoji: '🦧' }, { nama: 'Kartu Gajah Sumatra', emoji: '🐘' },
  { nama: 'Kartu Harimau', emoji: '🐯' }, { nama: 'Kartu Penyu', emoji: '🐢' },
  { nama: 'Kartu Borobudur', emoji: '🛕' }, { nama: 'Kartu Gamelan', emoji: '🥁' },
  { nama: 'Kartu Sate', emoji: '🍢' }, { nama: 'Kartu Nasi Goreng', emoji: '🍚' },
  { nama: 'Kartu Gudeg', emoji: '🍲' }, { nama: 'Kartu Bakso', emoji: '🍜' },
  { nama: 'Kartu Mangga', emoji: '🥭' }, { nama: 'Kartu Gunung Bromo', emoji: '🌋' },
  { nama: 'Kartu Pantai Kuta', emoji: '🏖️' }, { nama: 'Kartu Kapal Pinisi', emoji: '⛵' },
  { nama: 'Kartu Becak', emoji: '🛺' }, { nama: 'Kartu Layang-layang', emoji: '🪁' },
  { nama: 'Kartu Kopi', emoji: '☕' }, { nama: 'Kartu Cabai', emoji: '🌶️' },
  { nama: 'Kartu Kelapa', emoji: '🥥' }, { nama: 'Kartu Bunga Melati', emoji: '🌼' },
  { nama: 'Kartu Rumah Gadang', emoji: '🏠' }, { nama: 'Kartu Tumpeng', emoji: '🍙' }
];

/* Lencana */
const LENCANA = [
  { k: 'pertama',  e: '🌱', n: 'Langkah Pertama',  d: 'Selesaikan 1 permainan' },
  { k: 'sempurna', e: '💯', n: 'Sempurna!',        d: 'Semua benar di percobaan pertama' },
  { k: 'kombo5',   e: '🔥', n: 'Kombo Api',        d: '5 jawaban benar beruntun' },
  { k: 'gamelan',  e: '🎶', n: 'Maestro Gamelan',  d: 'Tamatkan Gamelan Goyang' },
  { k: 'kasir',    e: '🏪', n: 'Kasir Andalan',    d: 'Layani semua pelanggan' },
  { k: 'balon',    e: '🎈', n: 'Raja Balon',       d: 'Pecahkan 15 balon yang benar' },
  { k: 'memori',   e: '🧠', n: 'Ingatan Super',    d: 'Selesaikan memori dengan 3 bintang' },
  { k: 'rajin3',   e: '📅', n: 'Rajin Main',       d: 'Main 3 hari berturut-turut' },
  { k: 'kolektor', e: '🎴', n: 'Kolektor Kartu',   d: 'Kumpulkan 10 kartu' },
  { k: 'juragan',  e: '💰', n: 'Juragan Koin',     d: 'Kumpulkan 200 koin' }
];

const GELAR = ['Anak Pasar', 'Pedagang Cilik', 'Juragan Muda', 'Saudagar Hebat', 'Raja Pasar', 'Legenda Nusantara'];

/* Kasir */
const MENU = [
  { item: 'Pisang', emoji: '🍌' }, { item: 'Apel', emoji: '🍎' }, { item: 'Roti', emoji: '🍞' },
  { item: 'Teh Manis', emoji: '🍵' }, { item: 'Es Lilin', emoji: '🍦' }, { item: 'Kue Cubit', emoji: '🧁' },
  { item: 'Jeruk', emoji: '🍊' }, { item: 'Susu', emoji: '🥛' }, { item: 'Donat', emoji: '🍩' },
  { item: 'Mangga', emoji: '🥭' }, { item: 'Keripik', emoji: '🍟' }, { item: 'Air Mineral', emoji: '💧' },
  { item: 'Bakso', emoji: '🍜' }, { item: 'Sate', emoji: '🍢' }, { item: 'Es Teh', emoji: '🧋' }
];
const PELANGGAN = [
  { nama: 'Ibu Ani', ava: '👩' }, { nama: 'Adik Budi', ava: '🧒' }, { nama: 'Kak Sari', ava: '👧' },
  { nama: 'Pak Dedi', ava: '👨' }, { nama: 'Nenek Ira', ava: '👵' }, { nama: 'Mas Bayu', ava: '🧑' },
  { nama: 'Tante Lina', ava: '👩‍🦱' }, { nama: 'Om Rian', ava: '🧔' }, { nama: 'Dik Maya', ava: '👶' },
  { nama: 'Bu Guru', ava: '👩‍🏫' }, { nama: 'Kakek Joko', ava: '👴' }
];

/* Memori */
const EMO_MEM = ['🐱', '🐶', '🐮', '🦆', '🐔', '🐴', '🐘', '🦁', '🐵', '🐸', '🐟', '🐰', '🍎', '🍌', '🍊', '🍇'];

/* Label area untuk dasbor orang tua */
const LABEL_AREA = {
  warna: 'Mengenal warna', bentuk: 'Mengenal bentuk', hitung: 'Berhitung',
  hewan: 'Mengenal hewan', huruf: 'Mengenal huruf', kata: 'Kata & ejaan',
  matematika: 'Matematika', pengetahuan: 'Pengetahuan umum', irama: 'Mengingat irama',
  kembalian: 'Hitung kembalian', balon: 'Fokus & kecepatan', memori: 'Daya ingat'
};

/* =========================================================
   TAMBAHAN v4 — lebih banyak soal & materi Islami
   ========================================================= */
KUIS.sd1.push(
  ['Hewan berkantung yang bergerak dengan melompat adalah…', 'Kanguru', 'Kelinci', 'Kuda'],
  ['Alat untuk menulis di papan tulis hitam adalah…', 'Kapur', 'Gunting', 'Sendok'],
  ['Campuran warna merah dan kuning menjadi warna…', 'Oranye', 'Hijau', 'Ungu'],
  ['Campuran warna biru dan kuning menjadi warna…', 'Hijau', 'Oranye', 'Merah'],
  ['Bunga yang menjadi puspa bangsa Indonesia adalah…', 'Melati', 'Mawar', 'Tulip'],
  ['Rasa gula adalah…', 'Manis', 'Asam', 'Pahit'],
  ['Anggota tubuh untuk mencium bau adalah…', 'Hidung', 'Mata', 'Telinga'],
  ['Jumlah jari pada kedua tangan ada…', '10', '8', '12'],
  ['Dua musim di Indonesia adalah…', 'Hujan dan Kemarau', 'Semi dan Gugur', 'Salju dan Panas'],
  ['Benda langit yang bersinar di malam hari adalah…', 'Bulan', 'Matahari', 'Awan'],
  ['Kendaraan yang berjalan di atas rel adalah…', 'Kereta api', 'Kapal', 'Pesawat'],
  ['Segitiga memiliki sisi sebanyak…', '3', '4', '5'],
  ['Persegi memiliki sisi sebanyak…', '4', '3', '6'],
  ['Hewan laut besar yang menyemburkan air dari kepalanya adalah…', 'Paus', 'Hiu', 'Penyu'],
  ['Makanan pokok sebagian besar masyarakat Indonesia adalah…', 'Nasi', 'Roti', 'Keju'],
  ['Ulat berubah menjadi…', 'Kupu-kupu', 'Lebah', 'Belalang'],
  ['Presiden pertama Republik Indonesia adalah…', 'Soekarno', 'Soeharto', 'Habibie'],
  ['Pelangi memiliki warna sebanyak…', '7', '5', '10'],
  ['Candi Borobudur terletak di Pulau…', 'Jawa', 'Bali', 'Sumatra'],
  ['Pulau yang dijuluki Pulau Dewata adalah…', 'Bali', 'Jawa', 'Sulawesi'],
  ['Hewan yang suka makan pisang adalah…', 'Monyet', 'Singa', 'Ikan'],
  ['Tempat kita belajar bersama guru adalah…', 'Sekolah', 'Pasar', 'Stasiun'],
  ['Alat untuk memotong kertas adalah…', 'Gunting', 'Sapu', 'Payung'],
  ['Hewan yang mengeluarkan suara "kukuruyuk" di pagi hari adalah…', 'Ayam jantan', 'Bebek', 'Kucing']
);
KUIS.sd2.push(
  ['Ibu kota Provinsi Jawa Barat adalah…', 'Bandung', 'Bogor', 'Cirebon'],
  ['Ibu kota Provinsi Jawa Timur adalah…', 'Surabaya', 'Malang', 'Semarang'],
  ['Gunung tertinggi di Pulau Jawa adalah…', 'Semeru', 'Merapi', 'Bromo'],
  ['Danau terbesar di Indonesia adalah…', 'Danau Toba', 'Danau Singkarak', 'Danau Maninjau'],
  ['Selat yang memisahkan Pulau Jawa dan Sumatra adalah…', 'Selat Sunda', 'Selat Malaka', 'Selat Bali'],
  ['Organ tubuh yang memompa darah adalah…', 'Jantung', 'Paru-paru', 'Ginjal'],
  ['Zat hijau daun disebut…', 'Klorofil', 'Stomata', 'Xilem'],
  ['Bilangan prima terkecil adalah…', '2', '1', '3'],
  ['Hasil dari 12 × 12 adalah…', '144', '124', '154'],
  ['Keliling persegi dengan panjang sisi 5 cm adalah…', '20 cm', '25 cm', '10 cm'],
  ['Besar sudut siku-siku adalah…', '90°', '45°', '180°'],
  ['Presiden ketiga Republik Indonesia adalah…', 'B.J. Habibie', 'Abdurrahman Wahid', 'Megawati Soekarnoputri'],
  ['Pencipta lagu Indonesia Raya adalah…', 'W.R. Supratman', 'Ismail Marzuki', 'C. Simanjuntak'],
  ['Tokoh emansipasi wanita Indonesia adalah…', 'R.A. Kartini', 'Cut Nyak Dien', 'Dewi Sartika'],
  ['Hari Pahlawan diperingati setiap tanggal…', '10 November', '17 Agustus', '2 Mei'],
  ['Hari Pendidikan Nasional diperingati setiap tanggal…', '2 Mei', '21 April', '20 Mei'],
  ['Ibu kota negara Malaysia adalah…', 'Kuala Lumpur', 'Bangkok', 'Manila'],
  ['Planet terbesar di tata surya adalah…', 'Jupiter', 'Saturnus', 'Bumi'],
  ['Lapisan atmosfer tempat terjadinya cuaca adalah…', 'Troposfer', 'Stratosfer', 'Mesosfer'],
  ['Alat untuk mengukur suhu adalah…', 'Termometer', 'Barometer', 'Neraca'],
  ['Hewan pemakan tumbuhan disebut…', 'Herbivora', 'Karnivora', 'Omnivora'],
  ['Tari Kecak berasal dari daerah…', 'Bali', 'Jawa Barat', 'Sumatera Utara'],
  ['Rumah adat Rumah Gadang berasal dari…', 'Sumatera Barat', 'Aceh', 'Papua'],
  ['Senjata tradisional Rencong berasal dari…', 'Aceh', 'Jawa Barat', 'Bali'],
  ['Satelit alami Bumi adalah…', 'Bulan', 'Mars', 'Fobos'],
  ['Hasil dari 15 × 4 adalah…', '60', '45', '65']
);

/* Kuis Islami */
const ISLAM = {
  sd1: [
    ['Kitab suci umat Islam adalah…', "Al-Qur'an", 'Injil', 'Taurat'],
    ['Nabi terakhir adalah Nabi…', 'Muhammad SAW', 'Isa AS', 'Musa AS'],
    ['Rukun Islam ada sebanyak…', '5', '3', '6'],
    ['Rukun Iman ada sebanyak…', '6', '5', '4'],
    ['Kota kelahiran Nabi Muhammad SAW adalah…', 'Mekah', 'Madinah', 'Kairo'],
    ['Arah kiblat umat Islam saat salat adalah…', "Ka'bah", 'Masjid Nabawi', 'Bukit Safa'],
    ['Salat wajib dilakukan sehari semalam sebanyak…', '5 kali', '3 kali', '7 kali'],
    ['Bulan puasa bagi umat Islam adalah bulan…', 'Ramadan', 'Muharam', 'Rajab'],
    ['Hari raya setelah bulan Ramadan adalah…', 'Idulfitri', 'Iduladha', 'Maulid Nabi'],
    ['Jawaban salam "Assalamualaikum" adalah…', 'Waalaikumsalam', 'Alhamdulillah', 'Bismillah'],
    ['Ucapan sebelum makan adalah…', 'Bismillah', 'Alhamdulillah', 'Astaghfirullah'],
    ['Ucapan setelah selesai makan adalah…', 'Alhamdulillah', 'Bismillah', 'Subhanallah'],
    ['Saat melihat ciptaan Allah yang indah, kita mengucap…', 'Subhanallah', 'Bismillah', 'Astaghfirullah'],
    ['Saat bersin kita mengucap…', 'Alhamdulillah', 'Bismillah', 'Astaghfirullah'],
    ['Tempat umat Islam salat berjamaah adalah…', 'Masjid', 'Pasar', 'Sekolah'],
    ['Orang yang mengumandangkan azan disebut…', 'Muazin', 'Imam', 'Khatib'],
    ['Salat Subuh dikerjakan sebanyak…', '2 rakaat', '3 rakaat', '4 rakaat'],
    ['Salat Magrib dikerjakan sebanyak…', '3 rakaat', '2 rakaat', '4 rakaat'],
    ['Salat Zuhur dikerjakan sebanyak…', '4 rakaat', '2 rakaat', '3 rakaat'],
    ['Malaikat yang menyampaikan wahyu kepada para nabi adalah…', 'Jibril', 'Mikail', 'Israfil'],
    ['Nabi yang membuat kapal besar adalah Nabi…', 'Nuh AS', 'Ibrahim AS', 'Sulaiman AS'],
    ['Nabi yang ditelan ikan besar adalah Nabi…', 'Yunus AS', 'Nuh AS', 'Musa AS'],
    ['Nabi yang dapat berbicara dengan hewan adalah Nabi…', 'Sulaiman AS', 'Yusuf AS', 'Ayub AS'],
    ['Surah pertama dalam Al-Qur\'an adalah…', 'Al-Fatihah', 'Al-Ikhlas', 'An-Nas'],
    ['Surah terakhir dalam Al-Qur\'an adalah…', 'An-Nas', 'Al-Falaq', 'Al-Baqarah'],
    ['Bersuci dengan air sebelum salat disebut…', 'Wudu', 'Tidur', 'Makan'],
    ['Pada Iduladha umat Islam menyembelih hewan…', 'Kurban', 'Buruan', 'Hias'],
    ['Ibu kandung Nabi Muhammad SAW bernama…', 'Aminah', 'Khadijah', 'Aisyah'],
    ['Khalifah pertama setelah Nabi Muhammad SAW adalah…', 'Abu Bakar', 'Umar', 'Ali'],
    ['Saat mendengar kabar duka, kita mengucap…', "Innalillahi wa inna ilaihi raji'un", 'Subhanallah', 'Bismillah'],
    ['Puasa Ramadan dilakukan dari…', 'Subuh sampai Magrib', 'Pagi sampai Siang', 'Magrib sampai Subuh'],
    ['Sifat Rasul yang berarti jujur adalah…', 'Siddiq', 'Fathanah', 'Tabligh']
  ],
  sd2: [
    ['Surah terpanjang dalam Al-Qur\'an adalah…', 'Al-Baqarah', 'Ali Imran', 'An-Nisa'],
    ["Jumlah surah dalam Al-Qur'an adalah…", '114', '99', '30'],
    ["Jumlah juz dalam Al-Qur'an adalah…", '30', '114', '60'],
    ['Wahyu pertama diterima Nabi Muhammad SAW di…', 'Gua Hira', 'Gua Tsur', 'Masjidilharam'],
    ['Wahyu pertama yang turun adalah awal surah…', 'Al-Alaq', 'Al-Fatihah', 'Al-Muddatsir'],
    ['Perintah salat lima waktu diterima Nabi saat peristiwa…', 'Isra Mikraj', 'Hijrah', 'Fathu Makkah'],
    ['Perang Badar terjadi pada bulan…', 'Ramadan', 'Muharam', 'Zulhijah'],
    ['Kalender Hijriah dihitung sejak peristiwa…', 'Hijrah Nabi ke Madinah', 'Kelahiran Nabi', 'Turunnya wahyu pertama'],
    ['Bulan pertama dalam kalender Hijriah adalah…', 'Muharam', 'Ramadan', 'Syawal'],
    ['Hari Raya Iduladha jatuh pada tanggal…', '10 Zulhijah', '1 Syawal', '12 Rabiulawal'],
    ['Hari Raya Idulfitri jatuh pada tanggal…', '1 Syawal', '10 Zulhijah', '1 Muharam'],
    ['Rukun Islam yang ketiga adalah…', 'Zakat', 'Puasa', 'Haji'],
    ['Rukun Iman yang kelima adalah iman kepada…', 'Hari akhir', 'Rasul', 'Kitab'],
    ['Jumlah nabi dan rasul yang wajib diketahui adalah…', '25', '24', '99'],
    ['Kitab Zabur diturunkan kepada Nabi…', 'Daud AS', 'Musa AS', 'Isa AS'],
    ['Khulafaur Rasyidin yang keempat adalah…', 'Ali bin Abi Thalib', 'Utsman bin Affan', 'Umar bin Khattab'],
    ['Sahabat Nabi yang dijuluki Al-Faruq adalah…', 'Umar bin Khattab', 'Abu Bakar', 'Ali bin Abi Thalib'],
    ['Sahabat yang menjadi muazin pertama dalam Islam adalah…', 'Bilal bin Rabah', 'Abu Hurairah', 'Zaid bin Tsabit'],
    ['Gerakan salat setelah rukuk adalah…', 'Iktidal', 'Sujud', 'Tasyahud'],
    ['Hukum salat lima waktu adalah…', 'Fardu ain', 'Sunah', 'Mubah'],
    ['Tempat berwukuf saat ibadah haji adalah…', 'Padang Arafah', 'Mina', 'Muzdalifah'],
    ['Berlari kecil antara bukit Safa dan Marwah disebut…', 'Sai', 'Tawaf', 'Wukuf'],
    ["Mengelilingi Ka'bah sebanyak tujuh kali disebut…", 'Tawaf', 'Sai', 'Tahalul'],
    ['Nabi yang termasuk Ulul Azmi berjumlah…', '5', '3', '25'],
    ['Surah Al-Ikhlas terdiri atas ayat sebanyak…', '4', '3', '5'],
    ['Ayat Kursi terdapat dalam surah…', 'Al-Baqarah', 'Al-Fatihah', 'An-Nas'],
    ['Malam Lailatulqadar terjadi pada bulan…', 'Ramadan', 'Syaban', 'Zulhijah'],
    ['Bulan pelaksanaan ibadah haji adalah…', 'Zulhijah', 'Ramadan', 'Rajab'],
    ['Surah yang wajib dibaca pada setiap rakaat salat adalah…', 'Al-Fatihah', 'Al-Ikhlas', 'Yasin'],
    ['Tahun kelahiran Nabi Muhammad SAW dikenal dengan Tahun…', 'Gajah', 'Duka Cita', 'Hijrah'],
    ['Kitab Taurat diturunkan kepada Nabi…', 'Musa AS', 'Daud AS', 'Isa AS'],
    ['Malaikat yang bertugas membagi rezeki adalah…', 'Mikail', 'Jibril', 'Israfil'],
    ['Malaikat yang bertugas meniup sangkakala adalah…', 'Israfil', 'Izrail', 'Rakib']
  ]
};
/* Islam bergambar (usia 2–5) */
const ISLAM_GAMBAR = [
  { n: 'Masjid',        e: '🕌', t: 'Mana masjid, tempat kita salat?' },
  { n: "Al-Qur'an",     e: '📖', t: "Mana Al-Qur'an, kitab suci kita?" },
  { n: "Ka'bah",        e: '🕋', t: "Mana Ka'bah di Mekah?" },
  { n: 'Bulan sabit',   e: '🌙', t: 'Mana bulan sabit penanda awal Ramadan?' },
  { n: 'Tangan berdoa', e: '🤲', t: 'Mana tangan yang sedang berdoa?' },
  { n: 'Unta',          e: '🐪', t: 'Mana unta, hewan padang pasir?' },
  { n: 'Pohon kurma',   e: '🌴', t: 'Mana pohon kurma?' },
  { n: 'Air wudu',      e: '💧', t: 'Mana air untuk berwudu?' }
];

/* Huruf hijaiyah: [huruf, nama, suku kata dasar] */
const HIJ = [
  ['ا','Alif','a'], ['ب','Ba','b'], ['ت','Ta','t'], ['ث','Tsa','ts'], ['ج','Jim','j'], ['ح','Ha','h'],
  ['خ','Kha','kh'], ['د','Dal','d'], ['ذ','Dzal','dz'], ['ر','Ra','r'], ['ز','Zai','z'], ['س','Sin','s'],
  ['ش','Syin','sy'], ['ص','Shad','sh'], ['ض','Dhad','dh'], ['ط','Tha','th'], ['ظ','Zha','zh'],
  ['ع',"'Ain","'"], ['غ','Ghain','gh'], ['ف','Fa','f'], ['ق','Qaf','q'], ['ك','Kaf','k'],
  ['ل','Lam','l'], ['م','Mim','m'], ['ن','Nun','n'], ['و','Waw','w'], ['ي','Ya','y']
];
const HARAKAT = { a: '\u064E', i: '\u0650', u: '\u064F' };

/* Kelompok untuk "Mana yang berbeda?" */
const KAT_EMO = {
  Buah: ['🍎', '🍌', '🍊', '🍇', '🍓', '🍉', '🍍', '🥭'],
  Hewan: ['🐱', '🐶', '🐮', '🐔', '🐘', '🐟', '🐰', '🐵'],
  Kendaraan: ['🚗', '🚌', '🚲', '✈️', '🚢', '🚂', '🛵', '🚁'],
  Makanan: ['🍕', '🍔', '🍩', '🍦', '🍰', '🍪', '🍙', '🍜']
};
const KATEGORI = [
  { n: 'Buah', isi: ['Apel', 'Mangga', 'Jeruk', 'Pisang', 'Durian', 'Semangka'] },
  { n: 'Hewan', isi: ['Kucing', 'Harimau', 'Kambing', 'Burung', 'Gajah', 'Katak'] },
  { n: 'Kendaraan', isi: ['Mobil', 'Kereta', 'Pesawat', 'Kapal', 'Sepeda', 'Bus'] },
  { n: 'Alat musik', isi: ['Angklung', 'Gamelan', 'Gitar', 'Piano', 'Kolintang', 'Seruling'] },
  { n: 'Planet', isi: ['Merkurius', 'Venus', 'Bumi', 'Mars', 'Jupiter', 'Saturnus'] },
  { n: 'Pakaian', isi: ['Baju', 'Celana', 'Sepatu', 'Topi', 'Jaket', 'Kaus kaki'] },
  { n: 'Alat sekolah', isi: ['Buku', 'Pensil', 'Penggaris', 'Penghapus', 'Tas', 'Spidol'] },
  { n: 'Pulau', isi: ['Jawa', 'Sumatra', 'Bali', 'Sulawesi', 'Kalimantan', 'Papua'] },
  { n: 'Profesi', isi: ['Dokter', 'Guru', 'Petani', 'Polisi', 'Pilot', 'Koki'] },
  { n: 'Sayuran', isi: ['Bayam', 'Wortel', 'Kangkung', 'Sawi', 'Brokoli', 'Buncis'] },
  { n: 'Nabi', isi: ['Nuh', 'Ibrahim', 'Musa', 'Isa', 'Yusuf', 'Daud'] },
  { n: 'Sahabat Nabi', isi: ['Abu Bakar', 'Umar', 'Utsman', 'Ali', 'Bilal', 'Khalid'] },
  { n: 'Rukun Islam', isi: ['Syahadat', 'Salat', 'Zakat', 'Puasa', 'Haji'] },
  { n: 'Bilangan genap', khusus: true, isi: ['2', '4', '6', '8', '10', '12', '14'], lain: ['3', '5', '7', '9', '11', '13', '15'] },
  { n: 'Bilangan prima', khusus: true, isi: ['2', '3', '5', '7', '11', '13', '17'], lain: ['4', '6', '8', '9', '10', '12', '15'] },
  { n: 'Kelipatan 3', khusus: true, isi: ['3', '6', '9', '12', '15', '18', '21'], lain: ['4', '5', '7', '10', '11', '13', '16'] }
];

/* Tema memori */
const TEMA_MEM = [
  EMO_MEM,
  ['🕌', '📖', '🕋', '🌙', '🤲', '🐪', '🌴', '⭐'],
  ['🚗', '🚌', '🚲', '✈️', '🚢', '🚂', '🚁', '🛵', '🚒', '🚜'],
  ['🍕', '🍔', '🍟', '🍩', '🍦', '🍰', '🍪', '🍙', '🍜', '🍢']
];

/* Tambahan konten lain */
HURUF_KATA.push(['Semangka', '🍉'], ['Payung', '☂️'], ['Kapal', '🚢'], ['Tomat', '🍅'], ['Bunga', '🌸'], ['Jam', '⏰'],
  ['Roti', '🍞'], ['Daun', '🍃'], ['Es krim', '🍦'], ['Gitar', '🎸'], ['Harimau', '🐯'], ['Unta', '🐪']);
KATA_SD1.push(['SEMANGKA', '🍉'], ['KELAPA', '🥥'], ['TOMAT', '🍅'], ['GITAR', '🎸'], ['KUDA', '🐴'], ['BEBEK', '🦆'],
  ['LAMPU', '💡'], ['JAGUNG', '🌽'], ['KERETA', '🚂'], ['TELUR', '🥚'], ['BINTANG', '⭐'], ['UNTA', '🐪'], ['MASJID', '🕌']);
ANAGRAM.push('SEKOLAH', 'MATEMATIKA', 'TELESKOP', 'JAKARTA', 'SURABAYA', 'BANDUNG', 'PEGUNUNGAN', 'RAMADAN', 'HIJRAH',
  'SAJADAH', 'MUHARAM', 'KURBAN', 'MASJID', 'PELAUT', 'PETANI');
BAKU.push(['aktivitas', 'aktifitas'], ['hakikat', 'hakekat'], ['november', 'nopember'], ['februari', 'pebruari'],
  ['sekadar', 'sekedar'], ['asas', 'azas'], ['andal', 'handal'], ['azan', 'adzan'], ['salat', 'shalat'],
  ['zikir', 'dzikir'], ['Ramadan', 'Ramadhan'], ['ilmuwan', 'ilmuan']);
HEWAN.push({ n: 'Buaya', e: '🐊', s: null, m: 'Ikan' }, { n: 'Burung hantu', e: '🦉', s: 'Hu hu', m: 'Tikus' },
  { n: 'Paus', e: '🐳', s: null, m: 'Plankton' }, { n: 'Semut', e: '🐜', s: null, m: 'Gula' },
  { n: 'Siput', e: '🐌', s: null, m: 'Daun' });
KARTU.push({ nama: 'Kartu Masjid', emoji: '🕌' }, { nama: "Kartu Al-Qur'an", emoji: '📖' }, { nama: "Kartu Ka'bah", emoji: '🕋' },
  { nama: 'Kartu Bulan Sabit', emoji: '🌙' }, { nama: 'Kartu Unta', emoji: '🐪' }, { nama: 'Kartu Kurma', emoji: '🌴' },
  { nama: 'Kartu Doa', emoji: '🤲' }, { nama: 'Kartu Jam Pintar', emoji: '⏰' }, { nama: 'Kartu Pelangi', emoji: '🌈' },
  { nama: 'Kartu Roket', emoji: '🚀' });
LENCANA.push(
  { k: 'islam',    e: '🌙', n: 'Cahaya Ilmu',      d: 'Kuis Islami dengan nilai sempurna' },
  { k: 'hijaiyah', e: '🕌', n: 'Pandai Hijaiyah',  d: 'Hijaiyah dengan nilai sempurna' },
  { k: 'jam',      e: '⏰', n: 'Ahli Jam',         d: 'Baca Jam dengan nilai sempurna' },
  { k: 'campur',   e: '🎲', n: 'Petualang Soal',   d: 'Tantangan Campur dengan 80% benar' }
);
Object.assign(LABEL_AREA, {
  islam: 'Pengetahuan Islami', hijaiyah: 'Huruf hijaiyah', logika: 'Logika & pengamatan', jam: 'Membaca jam'
});
