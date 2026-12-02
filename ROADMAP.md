# Roadmap

## V3 · 03A–03B

- Timeline Experience memakai accordion, dengan pemetaan header live dan fallback posisi lama. Skills memakai marquee kontinu tanpa peringkat.

## V3 · 04A–04C

- Cover proyek, pencarian dan filter lokal, sortir, status, serta ID opsional tersedia.

## V3 · 04D–04F

- Kartu kredensial, lightbox bersama, About, serta konfigurasi foto, CV dan kontak tersedia.

## V3 · 05A–05C

- GitHub Activity publik dengan fallback, generator Journal Markdown, dan UI dwibahasa dengan pilihan tersimpan tersedia. Journal produksi menunggu artikel dari Eka.

## Phase 01 — Foundation Improvement (selesai secara lokal)

- Parser CSV bersama menangani field berpetik, koma, kutip ganda, multiline, BOM, CRLF, dan menolak CSV yang tidak valid.
- Render teks spreadsheet melalui DOM API; URL eksternal dibatasi ke HTTP(S), tanpa kredensial.
- Validasi field utama per kategori, indeks dan identitas proyek; loading, error dengan retry, dan empty state tersedia.
- Tautan baru menggunakan judul unik sebagai identitas yang bertahan saat baris dipindahkan. Judul duplikat memakai indeks dengan pemeriksaan judul; tautan indeks lama tetap didukung dan dapat bergeser. Kolom ID unik memerlukan persetujuan perubahan spreadsheet.
- Tes lokal tersedia. Header dan data Google Sheets live serta tampilan browser masih perlu diverifikasi.

## Phase 02 — Refactoring & Code Organization (implementasi lokal)

- Helper DOM untuk teks, tag, dan retry digunakan kedua halaman; konfigurasi sheet dan tema tetap terpusat.
- Aturan mobile digabungkan dan warna latar masuk ke variabel tema tanpa mengubah breakpoint.
- Tes regresi dengan DOM simulasi ditambahkan; verifikasi browser dan Sheets live masih diperlukan.
- Baseline tersedia di main dan GitHub Pages.

## Phase 03 — UI/UX Redesign (implementasi lokal)

- Hero, navigasi, kartu bento, showcase proyek, dan detail diperbarui dengan gaya engineering gelap serta mode terang.
- Urutan prioritas diterapkan hanya pada judul proyek yang cocok dalam Sheets; data atau klaim proyek tidak ditambahkan.
- Tes regresi lokal lulus. Verifikasi visual browser ditunda karena ruang penyimpanan VM terbatas dan Chromium tidak tersedia; data Sheets live juga belum diverifikasi. Baseline tersedia di main dan GitHub Pages.

## Phase 04 — Content Management (implementasi lokal)

- Keahlian dikelompokkan menggunakan kolom pertama Skills yang sudah ada; arti header aktual masih perlu diverifikasi.
- Panduan konten memetakan kolom yang dibaca kode dan menyediakan template proyek tanpa mengisi klaim.
- Konfigurasi tautan CV, GitHub, LinkedIn, dan kontak disiapkan; tautan kosong disembunyikan sampai diverifikasi.
- Konten dan struktur Sheets tidak diubah. Baseline tersedia di main.

## Revisi UI — Identitas sidebar sosial

- Sidebar kiri bawah, ikon GitHub/LinkedIn/email, dan garis vertikal dikembalikan dengan ruang khusus untuk konten pada desktop dan mobile.
- GitHub memakai alamat yang diberikan Eka; LinkedIn dan email tetap tidak aktif sampai tujuannya dikonfirmasi.

## Revisi UI — Carousel vertikal proyek

- Galeri menampilkan gambar utama yang lebih besar, hingga empat gambar desktop dan tiga gambar mobile dengan antrean melingkar, kontrol arah, indikator, autoplay, jeda, dan dukungan reduced motion.
- Gambar gagal menampilkan placeholder; gambar tunggal tidak menampilkan kontrol carousel. Gambar utama membuka lightbox dengan navigasi, zoom, dan pinch; autoplay berhenti selama lightbox terbuka. Tes browser menggunakan fixture untuk jumlah gambar dan kondisi kegagalan.

## P1 — Usability dan aksesibilitas (implementasi lokal)

- Pilihan tema tersimpan; kontrol tema, landmark, fokus keyboard, status data, dan reduced motion ditingkatkan.
- Jarak mobile dan media disesuaikan; pengujian browser dan pembaca layar masih diperlukan.
- Tautan LinkedIn dan email masih memerlukan tujuan yang diverifikasi bersama Eka.

## P2 — Maintainability dan performa (implementasi lokal)

- URL sheet dipusatkan tanpa mengubah alamat atau kolom.
- Logo dan gambar antrean mendukung pemuatan tertunda serta penanganan gambar gagal; warna latar menjadi fallback.
- Ketergantungan eksternal dan batas cache didokumentasikan. Perilaku browser dan ketersediaan aset live masih perlu diverifikasi.

## P3 — Search dan dokumentasi

- Tambahkan metadata yang akurat dan favicon jika aset disetujui.
- Verifikasi header, arti kolom, dan prosedur publikasi setiap sheet bersama Eka.

## Phase 07 — Cloudflare & Custom Domain Deployment

- GitHub Pages melayani situs. Domain Eka memakai forwarding ke GitHub Pages.

## V3 · 05D–07

- Metadata SEO, favicon, kartu sosial, robots.txt dan sitemap tersedia. Canonical memakai host GitHub Pages sesuai forwarding.
- Unit dan regresi lulus. Chromium menguji galeri, pencarian, accordion, marquee, lightbox sertifikat, bahasa, About, GitHub fallback dan Journal dengan fixture.
- Audit otomatis axe pada homepage, About, Journal dan detail lulus untuk aturan WCAG A/AA yang diaktifkan pada kedua tema. Pemeriksaan manual dengan pembaca layar dan performa lapangan belum dilakukan.
- Journal terbit kosong sampai artikel publik ditambahkan. Foto, email publik, tautan LinkedIn dan CV menunggu data yang dikonfirmasi.
