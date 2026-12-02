# Panduan pengelolaan konten

Gunakan enam tab sumber di bawah. Baris pertama adalah header. Pertahankan posisi kolom lama dan tambahkan kolom opsional setelahnya. Setelah memperbarui konten, periksa CSV terbitan dan pratinjau website.

## Pemetaan posisi kolom

Nomor dimulai dari 1. Kosongkan nilai opsional yang belum tersedia; jangan mengisi angka, alamat, atau hasil yang belum dapat diverifikasi.

| Kategori | Posisi kolom yang digunakan website |
| --- | --- |
| Projects | 1 judul; 2 ringkasan; 3 deskripsi detail; 4 URL gambar; 5 URL repositori; 6 tanggal; 7 tag; 8 URL video; 9 URL dokumen. |
| Skills | 1 kelompok; 2 nama; 3 Level lama (diabaikan); 4 kelas ikon Font Awesome. |
| Education | 1 periode; 2 institusi; 3 keterangan; 4 URL logo atau domain. |
| Experience | Header live: Posisi, Instansi, Tahun, Deskripsi. Format lama: 1 judul; 2 periode; 3–4 keterangan; 5 URL logo atau domain. |
| Achievements | 1 judul; 2 keterangan; 3 tahun/periode; 4 URL bukti. |
| Courses and Certifications | 1 judul; 2 penyelenggara/keterangan; 3 URL logo atau domain. |

Judul proyek dan nama skill tidak boleh kosong agar tampil. Untuk kategori lain, kolom pertama harus terisi. Skills berkelompok berdasarkan teks kolom pertama; kosong akan masuk ke “Lainnya”. Urutan kelompok mengikuti kemunculan pertama dalam sheet dan urutan skill mengikuti urutan baris.

Gunakan label kelompok konsisten sesuai isi yang terverifikasi, misalnya **Embedded & IoT**, **Hardware & Electronics**, **AI & Computer Vision**, **Software & Linux**, atau **Control Systems**. Ini usulan label, bukan daftar kompetensi yang telah dibuktikan.

## Menulis proyek

Isi ringkasan satu atau dua kalimat dan gunakan kolom deskripsi detail untuk teks biasa, termasuk baris baru. Template berikut adalah kerangka kosong, bukan klaim proyek:

```text
Tujuan: [masalah dan tujuan yang telah diverifikasi]
Teknologi: [perangkat, bahasa, dan alat yang benar-benar digunakan]
Kontribusi: [peran dan tanggung jawab Eka]
Implementasi: [langkah utama atau cara sistem bekerja]
Hasil: [hasil yang dapat dibuktikan; kosongkan jika belum tersedia]
```

Tuliskan status secara akurat jika proyek masih dalam proses. Tag dan URL gambar dipisahkan dengan `|` di dalam satu sel. Gunakan URL lengkap `https://` atau `http://` yang dapat diakses; tautan berbahaya atau tidak valid tidak ditampilkan. URL repositori, video, dan dokumen bersifat opsional. Judul unik dianjurkan karena tautan detail berbasis judul; perubahan judul dapat memutus tautan yang sudah dibagikan. Judul duplikat memakai indeks yang dapat bergeser.

## Tautan profil dan kontak

Isi tujuan publik yang sudah diverifikasi di `contacts.js`. Field `contact` menerima URL halaman kontak HTTP(S), sedangkan field `email` menerima alamat email. Ikon sidebar LinkedIn dan email tetap terlihat dalam keadaan nonaktif selama tujuannya kosong. Pastikan dokumen CV memang boleh dibagikan secara publik sebelum mengisi URL. Perubahan pada file ini memerlukan commit dan publikasi melalui proses yang disetujui.

## Experience

Tambahkan header opsional setelah kolom lama: Logo (URL atau domain), Responsibilities, Technologies, Contributions, Achievements, dan Reference URL (HTTP(S)). Biarkan field kosong jika belum tersedia. Deskripsi dan bagian tambahan menerima teks biasa dan baris baru.

## Ekstensi proyek V3

Tambahkan sesudah sembilan kolom lama: Project ID (unik dan permanen), Cover Image (URL), Category (pisahkan dengan `|`), Technologies (teks), dan Status (Completed, In Progress, Prototype, Research, Concept, Archived). Kategori lama tetap tag dan dipakai sebagai fallback filter. Tanggal urut sebaiknya YYYY-MM-DD. URL `?pid=` mengikuti ID, dan URL lama tetap didukung dengan batasan sebelumnya.

## Sertifikasi, foto, dan CV

Tambahkan Issue Date, Credential ID, Credential URL, Certificate Image, dan Description setelah kolom lama Courses atau Achievements. Achievements juga menerima Logo (URL atau domain). Periksa izin publikasi ID dan gambar sebelum mengisi. Isi URL foto publik yang dikonfirmasi di `profile.js`. Di `contacts.js`, isi `email` dengan satu alamat publik, `professional` dengan URL profil, `cv` dengan URL atau path PDF lokal, dan `cvDownload` jika penyedia memiliki URL unduhan langsung. Pengaturan kosong mengikuti tampilan bawaan.

## Engineering Journal

Simpan catatan Obsidian sebagai Markdown standar di `journal-content`, dengan nama berkas seperti `nama-artikel.md`. Pakai heading, fenced code blocks, tabel, dan tautan Markdown standar. Gunakan URL HTTPS atau path dari akar situs seperti `/journal-assets/diagram.png` untuk lampiran. Ekspor wiki link dan embed khusus Obsidian ke tautan Markdown standar. Halaman hasil build dibuat dengan `npm ci` lalu `npm run build`. Commit sumber dan hasil build. `draft: true` mengecualikan artikel dari daftar, halaman terbit, dan sitemap. Simpan catatan privat di luar repositori publik, termasuk jika berstatus draft.

Contoh format metadata yang dapat disalin ke catatan baru:

```yaml
---
title: ""
summary: ""
date: "YYYY-MM-DD"
category: ""
tags: []
lang: id
draft: true
---
```

Tambahkan `cover` dan `coverAlt` bila tersedia. `lang` dapat bernilai `id` atau `en`.

## Bahasa kedua

UI dipelihara di `i18n.js`. Tambahkan kolom opsional English Title, English Summary, dan English Description setelah kolom lama Projects, serta English Description pada Experience. Kosongkan sel bila salinan Inggris belum tersedia. Gunakan bahasa sumber untuk judul dan ID yang membentuk tautan.


## Memperbarui dan menerbitkan CSV

- Isi baris berikutnya pada tab terkait. Untuk proyek, isi judul, ringkasan, dan bila tersedia deskripsi, tanggal ISO, tag dan gambar. Tautan gambar harus dapat diakses publik dan mengarah ke gambar, misalnya `https://example.com/diagram.png` sebagai contoh format. Pisahkan banyak tag atau URL gambar dengan `|`.
- Di Google Sheets, buka **File → Bagikan → Publikasikan ke web**. Pilih tab yang bersangkutan dan format **CSV**. Gunakan publikasi tab yang sudah ada agar URL dan GID tetap sama. Periksa opsi publikasi ulang otomatis.
- Buka URL CSV yang dipakai `data.js`. Pastikan kolom baru muncul setelah kolom lama dan data tersedia sebelum memeriksa halaman situs. Perubahan pada sheet yang sudah terbit akan terlihat setelah Google memperbarui CSV dan browser memuat ulang halaman.
- Header terbitan yang dikonfirmasi untuk Skills adalah `Kategori, Nama, Level, Ikon`. Untuk Education, header terbitan adalah `Tahun, Jurusan, Instansi, Logo` dan dua field tengah tetap ditampilkan sesuai posisi. Achievements memakai `Nama Penghargaan, Penyelenggara, Tahun, Link Sertifikat`. Courses memakai `Nama Course, Instansi, Kolom Logo (Isi Website Saja)`.
