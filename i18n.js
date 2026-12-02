const ENGLISH = {
  "Jurnal": "Journal",
  "Aktivitas GitHub": "GitHub Activity",
  "Media sosial dan kontak": "Social links and contact",
  "Detail Proyek — Eka": "Project detail — Eka",
  "Repositori GitHub": "GitHub repository",
  "Tonton demo": "Watch demo",
  "Baca dokumen": "Read document",
  "Geser gambar ke atas": "Move image up",
  "Geser gambar ke bawah": "Move image down",
  "Lihat di GitHub": "View on GitHub",
  "Lihat di YouTube": "View on YouTube",
  "Baca Dokumen / Jurnal": "Read document or journal",
  "Beranda": "Home",
  "Keahlian": "Skills",
  "Perjalanan": "Journey",
  "Proyek": "Projects",
  "Tentang": "About",
  "Tema": "Theme",
  "Navigasi utama": "Main navigation",
  "Eka, beranda": "Eka, home",
  "Kontak & CV": "Contact & CV",
  "Lihat CV": "View CV",
  "Profil profesional": "Professional profile",
  "Unduh CV": "Download CV",
  "Tentang Eka": "About Eka",
  "Tentang Eka — Engineering Portfolio": "About Eka — Engineering Portfolio",
  "Sorotan proyek": "Project highlights",
  "Pendidikan": "Education",
  "Pengalaman": "Experience",
  "Prestasi": "Achievements",
  "Course & sertifikasi": "Courses & certifications",
  "Detail Proyek": "Project detail",
  "Kembali ke proyek": "Back to projects",
  "Gambar proyek tidak tersedia.": "Project images unavailable.",
  "Gambar tidak tersedia.": "Image unavailable.",
  "Gambar tidak tersedia": "Image unavailable",
  "Gambar proyek belum tersedia": "Project image unavailable",
  "Galeri gambar proyek": "Project image gallery",
  "Penampil gambar proyek": "Image viewer",
  "Perkecil gambar": "Zoom out",
  "Perbesar gambar": "Zoom in",
  "Reset zoom": "Reset zoom",
  "Tutup penampil gambar": "Close image viewer",
  "Gambar sebelumnya": "Previous image",
  "Gambar berikutnya": "Next image",
  "Memuat…": "Loading…",
  "Memuat...": "Loading…",
  "Loading...": "Loading…",
  "Memuat keahlian...": "Loading skills…",
  "Memuat proyek...": "Loading projects…",
  "Jelajahi proyek": "Explore projects",
  "Eksplorasi & proyek": "Exploration & projects",
  "Keahlian teknis": "Technical skills",
  "Ide, eksperimen, dan sistem yang terdokumentasi.": "Ideas, experiments, and documented systems.",
  "Perangkat dan keterampilan dalam proses belajar.": "Tools and skills developed through practice.",
  "Pendidikan, pengalaman, dan hal-hal yang dipelajari.": "Education, experience, and lessons learned.",
  "Jeda animasi": "Pause animation",
  "Lanjutkan animasi": "Resume animation",
  "Daftar keahlian": "Skills list",
  "Cari proyek": "Search projects",
  "Kategori": "Category",
  "Urutkan": "Sort",
  "Prioritas": "Featured first",
  "Tanggal terbaru": "Newest first",
  "Tanggal terlama": "Oldest first",
  "Semua kategori": "All categories",
  "Reset": "Reset",
  "Tidak ada proyek yang cocok.": "No matching projects.",
  "proyek": "projects",
  "Belum ada data.": "No data yet.",
  "Lainnya": "Other",
  "Lihat Detail": "View details",
  "Lihat sertifikat": "View certificate",
  "Lihat bukti": "View evidence",
  "Verifikasi kredensial": "Verify credential",
  "ID kredensial: ": "Credential ID: ",
  "Tanggung jawab": "Responsibilities",
  "Teknologi": "Technologies",
  "Kontribusi": "Contributions",
  "Pencapaian": "Achievements",
  "Lihat referensi": "View reference",
  "Mode gelap aktif": "Dark mode on",
  "Mode gelap": "Dark mode",
  "LinkedIn (belum tersedia)": "LinkedIn (unavailable)",
  "Email (belum tersedia)": "Email (unavailable)",
  "Foto Eka": "Photo of Eka",
  "ID proyek tidak valid.": "Invalid project ID.",
  "Belum ada proyek.": "No projects yet.",
  "Proyek tidak ditemukan atau telah berubah.": "Project unavailable or changed.",
  "Data gagal dimuat. ": "Could not load data. ",
  "Data gagal dimuat.": "Could not load data.",
  "Coba lagi": "Retry",
  "Memuat repositori…": "Loading repositories…",
  "Belum ada repositori untuk ditampilkan.": "No repositories to display.",
  "Repositori tidak dapat dimuat.": "Could not load repositories.",
  "Lihat profil GitHub": "View GitHub profile",
  "Cari artikel": "Search articles",
  "Tidak ada artikel yang cocok.": "No matching articles.",
  "Belum ada artikel.": "No articles yet.",
  "menit baca": "min read",
  "Kembali ke Journal": "Back to the Journal",
  "Daftar isi": "Contents",
  "Artikel terkait": "Related articles",
  "Lanjutkan putar otomatis": "Resume autoplay",
  "Jeda putar otomatis": "Pause autoplay",
  "Geser galeri ke atas": "Move gallery up",
  "Geser galeri ke bawah": "Move gallery down",
  "carousel": "carousel",
  "Gambar": "Image",
  "dari": "of",
  ", buka gambar utama": ", open main image",
  ", tampilkan sebagai gambar utama": ", show as main image",
  "Jurnal teknik": "Engineering journal",
  "GitHub Activity": "GitHub Activity",
  "Saya mahasiswa Teknik Elektro Telkom University. Bidang yang saya eksplorasi meliputi embedded systems, IoT, FPGA, AI, computer vision, elektronika, sistem kontrol, pengembangan software, Linux, dan system engineering.": "I study Electrical Engineering at Telkom University and explore embedded systems, IoT, FPGA, AI, computer vision, electronics, control systems, software development, Linux, and systems engineering.",
  "Halo, saya": "Hi, I’m",
  "— mahasiswa Teknik Elektro Telkom University yang mengeksplorasi perangkat, sistem cerdas, dan software.": "— an Electrical Engineering student at Telkom University exploring hardware, intelligent systems, and software."
};
let portfolioLanguage = 'id';
try { if (localStorage.getItem('portfolio-language') === 'en') portfolioLanguage = 'en'; } catch (_) {}
function t(value) { return portfolioLanguage === 'en' ? (Object.hasOwn(ENGLISH, value) ? ENGLISH[value] : value) : value; }
function applyLanguage() {
  document.documentElement.lang = portfolioLanguage;
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); });
  for (const attribute of ['aria-label', 'alt']) {
    document.querySelectorAll('[data-i18n-' + attribute + ']').forEach(node => {
      node.setAttribute(attribute, t(node.getAttribute('data-i18n-' + attribute)));
    });
  }
  document.querySelectorAll('[data-content-id][data-content-en]').forEach(node => {
    node.textContent = projectLanguage(node.dataset.contentId, node.dataset.contentEn);
  });
}
function projectLanguage(original, english) {
  return portfolioLanguage === 'en' && english ? english : original;
}
function bilingualContent(node, original, english) {
  if (english) {
    node.dataset.contentId = original;
    node.dataset.contentEn = english;
  }
  node.textContent = projectLanguage(original, english);
}
function uiText(node, value) {
  node.dataset.i18n = value;
  node.textContent = t(value);
  return node;
}
const languageSelect = document.getElementById('language-select');
if (document.documentElement && languageSelect) {
  languageSelect.value = portfolioLanguage;
  applyLanguage();
  languageSelect.addEventListener('change', () => {
    portfolioLanguage = languageSelect.value;
    try { localStorage.setItem('portfolio-language', portfolioLanguage); } catch (_) {}
    applyLanguage();
    document.dispatchEvent(new Event('portfolio-language'));
  });
}
