# Portfolio Eka

Website statis dengan HTML, CSS, dan JavaScript vanilla. Enam kategori dimuat dari Google Sheets yang dipublikasikan sebagai CSV. URL dan urutan kolom mengikuti implementasi yang ada; keenam CSV terbit dapat diakses saat pemeriksaan baseline.

Untuk pratinjau lokal jalankan `python3 -m http.server 8000`, lalu buka `http://localhost:8000/`. Koneksi ke Google Sheets dan CDN diperlukan untuk data dan ikon.

Jalankan `node tests/csv.test.js`, `node tests/theme.test.js`, `node tests/pages.test.js`, dan `node tests/contacts.test.js` untuk tes parser, validasi, tema, rendering halaman, retry, dan empty state dengan DOM simulasi. Tes browser galeri menggunakan fixture.

Tampilan menggunakan dark mode sebagai pilihan awal, grid modular, dan navigasi ke proyek, keahlian, serta perjalanan. Proyek prioritas hanya diurutkan jika judulnya cocok dengan data Sheets; isi proyek tidak ditambahkan otomatis. Pilihan mode terang atau gelap disimpan di browser dan berlaku pada kedua halaman. Situs menghormati pengaturan reduced motion; daftar keahlian dapat digulir saat animasi dikurangi. Sidebar sosial tetap di kiri bawah dengan garis vertikal pada desktop dan mobile. GitHub mengarah ke profil yang diberikan Eka; ikon LinkedIn dan email tetap terlihat tetapi tidak aktif sampai URL publiknya dikonfirmasi di `contacts.js`. Tautan CV tetap tersembunyi sampai diisi.

`data.js` menyediakan URL sheet bersama, parser CSV, validasi URL, fetch dengan timeout, dan validasi proyek. Galeri detail memakai gambar utama yang lebih besar dengan object-fit contain dalam carousel vertikal melingkar dengan maksimal empat gambar desktop atau tiga gambar mobile, navigasi sesuai arah gerak, indikator, dan kontrol jeda. Autoplay setiap lima detik berhenti sementara saat hover, fokus, interaksi, atau tab tidak aktif, dan dinonaktifkan untuk reduced motion. Gambar utama membuka lightbox dengan navigasi, zoom, pinch, dan penutupan lewat Escape atau latar; autoplay dijeda saat lightbox terbuka. Gambar gagal menampilkan placeholder; satu gambar tidak menampilkan kontrol carousel. Logo yang gagal dimuat disembunyikan; galeri hanya membuat elemen untuk gambar yang terlihat dan gambar berikutnya saat diperlukan. Keahlian dikelompokkan berdasarkan kolom pertama Skills dan ditampilkan dalam marquee kontinu tanpa peringkat. Timeline Experience menggunakan accordion. [Panduan konten dan template proyek](CONTENT_GUIDE.md) menjelaskan pemetaan posisi kolom, batasan, dan pengisian. `ui.js` menyediakan helper DOM bersama untuk tag dan retry; `theme.js` mengelola tema. `index.js` dan `detail.js` merender data menggunakan DOM API dan menyediakan loading, error dengan retry, serta empty state. Tautan proyek baru memakai judul unik agar tetap menunjuk proyek yang sama setelah urutan baris berubah. Jika judul berubah atau menjadi duplikat, tautan berbasis judul tidak dapat ditemukan. Untuk judul duplikat, tautan baru memakai indeks dan memeriksa judul. Tautan lama `?id=<indeks>` tetap didukung tetapi dapat menunjuk proyek lain setelah perubahan urutan. ID permanen memerlukan kolom unik yang disepakati sebelum mengubah spreadsheet.

Aset eksternal mencakup Google Sheets, Font Awesome dari cdnjs, serta favicon Google untuk logo institusi berbasis domain. Ketersediaan dan kebijakan cache aset tersebut dikendalikan penyedianya; situs ini tidak menyediakan cache offline atau mengatur header hosting.

Tes browser galeri dengan Chromium Headless Shell: `node tests/browser-gallery.test.js`. Fixture dibuat sementara oleh server tes tanpa mengubah Google Sheets.

Showcase mendukung cover, pencarian, filter kategori, urutan tanggal, dan status dari kolom opsional. Gunakan `CHROMIUM_BIN=/usr/bin/chromium node tests/browser-gallery.test.js` jika executable Headless Shell bawaan tidak tersedia.

Halaman About menggunakan sorotan dari sheet proyek dan pendidikan. Sertifikasi dengan gambar memakai lightbox yang sama dengan galeri proyek. CV, email, profil tambahan, dan foto menerima konfigurasi yang terverifikasi.

Untuk pengembangan V3, gunakan `npm ci`, `npm run build`, dan `npm test`. Build menerbitkan indeks dan halaman Journal dari Markdown lokal serta memperbarui sitemap. GitHub Pages menyajikan hasil statis yang sudah di-commit. Jalankan server lokal pada port 8123 dan `node tests/browser-home.test.cjs` untuk browser homepage, Experience, Skills, Projects, About, sertifikat dan bahasa. `PORTFOLIO_TEST_URL` dan `CHROMIUM_BIN` dapat disetel sesuai lingkungan.


## Publikasi

GitHub Pages menyajikan berkas statis dari branch `main`. Commit hasil `npm run build` saat memperbarui Journal. Situs utama berada di `https://ekoeka.github.io/`. Domain `https://ekahernandaf.tech` memakai forwarding sehingga browser berpindah ke host GitHub Pages. Custom domain langsung akan melayani halaman dengan nama domain itu sendiri dan memerlukan konfigurasi DNS dan GitHub Pages. Canonical mengikuti host yang menyajikan halaman. Proyek dinamis menggunakan metadata sosial umum pada HTML awal dan canonical spesifik setelah browser menyelesaikan resolusi proyek.
