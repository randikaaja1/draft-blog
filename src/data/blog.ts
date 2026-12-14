import { frontmatter } from './beranda.md';
import dataProfil from './profil.json';
import dataMagang from './magang.json';

const beranda = frontmatter as {
  namaBlog: string;
  pengantar: string;
  foto: string;
  altFoto: string;
  favicon?: string;
};

export const { namaBlog, pengantar } = beranda;
export const favicon = beranda.favicon || '/favicon.svg';

export const navigasi = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang Saya', href: '/tentang-saya/' },
  { label: 'Jurnal Kegiatan', href: '/jurnal/' },
  { label: 'Tentang Magang', href: '/tentang-magang/' },
];

export const sampul: Foto = {
  src: beranda.foto,
  alt: beranda.altFoto,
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

type IsiTentang = Pick<HalamanTentang, 'pengantar' | 'subjudul' | 'paragraf'> & {
  foto?: string | null;
  altFoto?: string | null;
};

const profil: IsiTentang & Partial<Record<'nama' | 'nim' | 'prodi' | 'jurusan' | 'fakultas' | 'periodeMagang', string>> = dataProfil;
const tempat: IsiTentang & Partial<Record<'namaTempat' | 'alamat', string>> = dataMagang;

function fotoTentang({ foto, altFoto }: IsiTentang, altBawaan: string): Foto | undefined {
  if (!foto) return;

  return { src: foto, alt: altFoto || altBawaan, width: 720, height: 450 };
}

export const penulis: HalamanTentang = {
  judul: 'Tentang Saya',
  pengantar: profil.pengantar,
  subjudul: profil.subjudul,
  paragraf: profil.paragraf,
  foto: fotoTentang(profil, 'Foto profil'),
  ilustrasi: '/images/ilustrasi-profil.svg',
  keteranganFoto: 'Foto profil belum ditambahkan',
  judulData: 'Data penulis',
  data: [
    { label: 'Nama', nilai: profil.nama ?? '' },
    { label: 'NIM', nilai: profil.nim ?? '' },
    { label: 'Prodi', nilai: profil.prodi ?? '' },
    { label: 'Jurusan', nilai: profil.jurusan ?? '' },
    { label: 'Fakultas', nilai: profil.fakultas ?? '' },
    { label: 'Periode Magang', nilai: profil.periodeMagang ?? '' },
  ],
};

export const magang: HalamanTentang = {
  judul: 'Tentang Magang',
  pengantar: tempat.pengantar,
  subjudul: tempat.subjudul,
  paragraf: tempat.paragraf,
  foto: fotoTentang(tempat, 'Foto tempat magang'),
  ilustrasi: '/images/ilustrasi-tempat.svg',
  keteranganFoto: 'Foto tempat magang belum ditambahkan',
  judulData: 'Data tempat magang',
  data: [
    { label: 'Nama Tempat', nilai: tempat.namaTempat ?? '' },
    { label: 'Alamat', nilai: tempat.alamat ?? '' },
  ],
};
