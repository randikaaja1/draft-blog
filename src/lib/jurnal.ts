import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import { tautanArsip } from './jalur';

export type Catatan = CollectionEntry<'jurnal'>;
export type Filter = { jenis: 'pekan' | 'topik'; nilai: string; label: string };

const tanggalIndonesia = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export const tampilkanTanggal = (tanggal: string) => tanggalIndonesia.format(new Date(tanggal));
export const tautanCatatan = (id: string) => `${tautanArsip}${id}/`;
export const tautanFilter = ({ jenis, nilai }: Filter) => `${tautanArsip}${jenis}/${nilai}/`;
export const filterPekan = (pekan: number): Filter => ({
  jenis: 'pekan',
  nilai: String(pekan),
  label: `Minggu ${pekan}`,
});
export const filterTopik = (topik: string): Filter => ({
  jenis: 'topik',
  nilai: topik,
  label: topik.charAt(0).toUpperCase() + topik.slice(1).replaceAll('-', ' '),
});

export async function ambilJurnal() {
  const jurnal = await getCollection('jurnal');
  return jurnal.sort((a, b) => b.data.tanggal.localeCompare(a.data.tanggal) || a.id.localeCompare(b.id));
}

export function indeksJurnal(jurnal: Catatan[]) {
  const pekan = [...new Set(jurnal.map(({ data }) => data.pekan))].sort((a, b) => a - b);
  const topik = [...new Set(jurnal.flatMap(({ data }) => data.topik))].sort();

  return { pekan: pekan.map(filterPekan), topik: topik.map(filterTopik) };
}

export function cocokDenganFilter({ data }: Catatan, { jenis, nilai }: Filter) {
  return jenis === 'pekan' ? String(data.pekan) === nilai : data.topik.includes(nilai);
}
