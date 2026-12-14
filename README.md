# Jurnal Magang

Blog statis berbahasa Indonesia dengan Astro. Butuh Node.js 22 dan npm.

```sh
npm install
npm run dev
```

Saat mengembangkan situs, buka `http://localhost:4321/draft-blog/`. Untuk melihat hasil build, jalankan `npm run build` lalu `npm run preview` dan buka jalur `/draft-blog/` pada alamat yang ditampilkan.

## Terbitkan di GitHub Pages

Di **Settings → Pages**, pilih **GitHub Actions** sebagai **Source**. Push perubahan ke `main` untuk menjalankan workflow **Terbitkan blog ke GitHub Pages**. Workflow juga bisa dijalankan dari tab **Actions**. Hasil build di `dist/` diunggah otomatis dan tidak perlu di-commit.

Alamat publik: `https://randikaaja1.github.io/draft-blog/`. Jika nama repositori berubah, sesuaikan `base` di `astro.config.mjs`.

## Mengisi blog

- **Nama blog, pengantar, dan profil:** edit `src/data/blog.ts`. Isi kolom `nilai` pada data penulis dan tempat magang, lalu sesuaikan deskripsinya.
- **Foto:** simpan foto di `public/images/`. Untuk profil dan tempat magang, tambahkan `foto` ke `penulis` atau `magang` dengan format `{ src: '/images/nama-foto.jpg', alt: 'Deskripsi foto', width: 1200, height: 750 }`. Untuk mengganti sampul, ubah `sampul`.
- **Jurnal:** tambah satu berkas Markdown di `src/content/jurnal/` untuk tiap kegiatan. Nama berkas menjadi alamat catatan. Kutip `tanggal` dengan format `YYYY-MM-DD`. Gunakan `pekan` berupa angka, dan tulis topik dengan huruf kecil dan tanda hubung, misalnya `administrasi-keuangan`. Lima berkas awal bertanda `demo: true` adalah entri contoh yang bisa diganti.

```markdown
---
judul: Memeriksa bukti transaksi
tanggal: '2026-08-24'
pekan: 4
topik: [administrasi-keuangan, rekap-data]
ringkasan: Mencocokkan bukti transaksi dengan data rekap.
---

Isi catatan kegiatan di sini.
```

Beranda memilih satu entri berdasarkan tanggal kegiatan terbaru. Arsip dan tautan filter Minggu dan Topik dibuat dari catatan yang sama setiap kali build.

Foto sampul: [Lukas Blazek](https://www.pexels.com/photo/person-holding-blue-ballpoint-pen-on-white-notebook-669610/), [Lisensi Pexels](https://www.pexels.com/license/). Rupa huruf: [Erode dari Fontshare](https://www.fontshare.com/fonts/erode).
