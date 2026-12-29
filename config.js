window.PORTAL_CONFIG = {
  sekolah: {
    badge: "Sistem Informasi & Administrasi Digital",
    nama: 'SD N NAWANGSARI "BERSEMI"',
    tagline: "Portal Terpadu Perangkat Pembelajaran & Administrasi Guru",
    logoPath: "./logo.png",
    copyrightOwner: 'SD N Nawangsari "BERSEMI"'
  },
  pengumuman: {
    label: "Papan Informasi & Pesan Pengembang",
    judul: "Selamat Datang di Ruang Kerja Digital Guru",
    deskripsi:
      "Portal ini dirancang sebagai pusat penghubung berbagai aplikasi administrasi pembelajaran SD N Nawangsari. Seluruh modul sedang dalam tahap integrasi bertahap agar ringan dan mudah diakses dari perangkat apa pun.",
    catatanJudul: "Catatan Pembaruan Sistem (v1.1 - Konfigurasi Terpisah)",
    catatanIsi:
      "Pengumuman dan tautan modul kini diatur melalui config.js. Modul yang belum aktif otomatis tampil sebagai 'Segera Hadir' sampai URL-nya diisi."
  },
  // Isi `url` dengan link eksternal (Google Drive, Streamlit, Form, dll.) saat modul siap.
  // Mode buka: "tab" (buka tab baru) atau "embed" (untuk tahap iframe berikutnya).
  modul: [
    {
      id: "prota",
      judul: "Program Tahunan (Prota)",
      deskripsi: "Penyusunan distribusi alokasi waktu pembelajaran selama satu tahun ajaran secara otomatis.",
      ikon: "calendar-days",
      aksen: "orange",
      status: "Segera Hadir",
      url: "",
      mode: "tab"
    },
    {
      id: "promes",
      judul: "Program Semester (Promes)",
      deskripsi: "Pemetaan minggu efektif dan jadwal pelaksanaan materi per semester berbasis kalender pendidikan.",
      ikon: "calendar-range",
      aksen: "emerald",
      status: "Segera Hadir",
      url: "",
      mode: "tab"
    },
    {
      id: "rpp",
      judul: "RPP / Modul Ajar Generator",
      deskripsi: "Asisten penyusun draf Modul Ajar Kurikulum Merdeka lengkap dengan tujuan dan langkah pembelajaran.",
      ikon: "sparkles",
      aksen: "sky",
      status: "Segera Hadir",
      url: "",
      mode: "embed"
    },
    {
      id: "bank-soal",
      judul: "Bank Soal & Kisi-Kisi",
      deskripsi: "Arsip soal evaluasi harian, PTS, PAS/SAS beserta kisi-kisi dan pedoman penskoran.",
      ikon: "library",
      aksen: "rose",
      status: "Segera Hadir",
      url: "",
      mode: "tab"
    },
    {
      id: "lkpd",
      judul: "LKPD Digital Interaktif",
      deskripsi: "Lembar Kerja Peserta Didik berbasis web yang siap dibagikan dan dikerjakan siswa secara daring.",
      ikon: "tablet-smartphone",
      aksen: "fuchsia",
      status: "Segera Hadir",
      url: "",
      mode: "embed"
    },
    {
      id: "admin-kelas",
      judul: "Administrasi Kelas & Nilai",
      deskripsi: "Tautan terintegrasi menuju daftar hadir, jurnal mengajar harian, dan rekapitulasi asesmen.",
      ikon: "folder-kanban",
      aksen: "indigo",
      status: "Segera Hadir",
      url: "",
      mode: "tab"
    }
  ]
};
