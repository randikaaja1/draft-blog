export const namaBlog = 'Jurnal Magang';
export const pengantar = 'Catatan magang tentang pengarsipan, rekap data, dan pekerjaan administrasi sehari-hari.';

export const navigasi = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang Saya', href: '/tentang-saya/' },
  { label: 'Jurnal Kegiatan', href: '/jurnal/' },
  { label: 'Tentang Magang', href: '/tentang-magang/' },
];

export const sampul: Foto = {
  src: '/images/sampul.jpg',
  alt: 'Tangan menulis di buku catatan di antara lembar grafik dan laptop.',
  width: 1600,
  height: 1060,
};

type Foto = { src: string; alt: string; width: number; height: number };

export type HalamanTentang = {
  judul: string;
  pengantar: string;
  subjudul: string;
  paragraf: string[];
  foto?: Foto;
  ilustrasi: string;
  keteranganFoto: string;
  judulData: string;
  data: { label: string; nilai: string }[];
};

export const penulis: HalamanTentang = {
  judul: 'Tentang Saya',
  pengantar: 'Saya menyiapkan jurnal ini untuk mendokumentasikan pekerjaan dan pelajaran selama magang.',
  subjudul: 'Tentang jurnal ini',
  paragraf: [
    'Saya ingin mencatat proses yang mudah terlupa setelah tugas selesai: bagaimana dokumen diterima, apa yang perlu diperiksa, dan bagaimana hasil kerja bisa dipakai kembali.',
    'Setiap tulisan mencakup kegiatan dan pelajaran dari satu hari kerja. Arsipnya bisa dibaca menurut urutan minggu atau dipilih berdasarkan topik.',
  ],
  ilustrasi: '/images/ilustrasi-profil.svg',
  keteranganFoto: 'Foto profil belum ditambahkan',
  judulData: 'Data penulis',
  data: [
    { label: 'Nama', nilai: '' },
    { label: 'NIM', nilai: '' },
    { label: 'Prodi', nilai: '' },
    { label: 'Jurusan', nilai: '' },
    { label: 'Fakultas', nilai: '' },
    { label: 'Periode Magang', nilai: '' },
  ],
};

export const magang: HalamanTentang = {
  judul: 'Tentang Magang',
  pengantar: 'Halaman ini mengenalkan tempat magang dan lingkup kegiatan yang dicatat di jurnal.',
  subjudul: 'Gambaran kegiatan',
  paragraf: [
    'Catatan contoh di blog ini menggambarkan tiga pekerjaan administrasi: memberi nama dan menyimpan berkas, mencocokkan bukti transaksi dengan rekap, serta menyiapkan catatan serah terima pekerjaan.',
    'Tautan topik di tiap catatan membantu pembaca menemukan tugas serupa dari minggu yang berbeda.',
  ],
  ilustrasi: '/images/ilustrasi-tempat.svg',
  keteranganFoto: 'Foto tempat magang belum ditambahkan',
  judulData: 'Data tempat magang',
  data: [
    { label: 'Nama Tempat', nilai: '' },
    { label: 'Alamat', nilai: '' },
  ],
};
