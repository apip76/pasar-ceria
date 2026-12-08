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
    ['Hewan yang bisa terbang adalah…', 'Burung', 'Kucing', 'Ikan']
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
