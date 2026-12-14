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

Masuk ke [Pages CMS](https://app.pagescms.org/) dengan GitHub, lalu pilih repositori `randikaaja1/draft-blog` dan branch `main`. Menu **Beranda**, **Tentang Saya**, **Jurnal Kegiatan**, dan **Tentang Magang** berasal dari `.pages.yml`. Setelah perubahan disimpan, GitHub Actions akan menerbitkan ulang situs.

Di menu **Beranda**, pilih **Favicon** untuk mengganti ikon tab browser dan isi **Isi Beranda** untuk menambahkan konten di bagian terpisah di bawah kartu sampul.

Untuk mengedit langsung di repositori:

- **Nama blog, pengantar, dan profil:** edit `src/data/beranda.md`, `src/data/profil.json`, dan `src/data/magang.json`. Tulis isi Beranda di bawah bagian metadata Markdown.
- **Foto dan favicon:** simpan berkas gambar di `public/images/`. Isi `foto` dengan jalur seperti `/images/nama-foto.jpg` dan `altFoto` dengan deskripsi foto. Isi `favicon` di metadata Beranda untuk mengganti ikon tab browser.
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
