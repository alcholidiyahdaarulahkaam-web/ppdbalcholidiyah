import { ContactPerson, EducationLevel, ProgramItem, ExtraItem, GalleryItem } from "./types";

import heroImg from "./assets/images/pesantren_hero_banner_1782630410320.jpg";
import studyImg from "./assets/images/serambi.png";
import activityImg from "./assets/images/fotoumik.png";
import hadrohImg from "./assets/images/hadroh.png";
import tariImg from "./assets/images/tari.png";
import founderImg from "./assets/images/founder.png";

// Image imports (using the exact paths of the generated assets)
export const IMAGES = {
  hero: heroImg,
  study: studyImg,
  activity: activityImg,
  hadroh: hadrohImg,
  tari: tariImg,
  founder: founderImg,
};

export const VISI = "Membentuk generasi Islam berilmu dan berakhlak dengan landasan Al Qur'an, Hadis, Ijma', dan Qiyas.";

export const FOUNDERS = {
  main: "KH. Cholidi Ibrahim",
  leaders: [
    { name: "Romo Kyai H. Ir. A. Chubaib Tsuraiya", title: "Dewan Pengasuh Utama" },
    { name: "Umi Nyai Hj. Ulfa Mahfudloh M.Pd.I", title: "Dewan Pengasuh Utama" },
    { name: "Gus Muhammad Ma'sum S.Pd.I", title: "Dewan Pengasuh" },
    { name: "Ning Siti Irma Yusniyyah S.Si", title: "Dewan Pengasuh" },
    { name: "Gus Muhammad Ikmal Waffa S.Sos", title: "Dewan Pengasuh" }
  ]
};

export const CONTACT_PERSONS: ContactPerson[] = [
  { name: "Administrasi Pondok", phone: "6285166383742", role: "0851-6638-3742" },
  { name: "Ustadzah Fadia", phone: "6282132335024", role: "0821-3233-5024" },
  { name: "Ustadzah Wahyu", phone: "6283827603006", role: "0838-2760-3006" }
];

export const EDUCATION_LEVELS: EducationLevel[] = [
  {
    id: "mi",
    name: "MI",
    fullname: "Madrasah Ibtidaiyah",
    description: "Pendidikan dasar setara SD berlandaskan nilai Islam untuk membina akhlak mulia sejak dini."
  },
  {
    id: "mts",
    name: "MTs",
    fullname: "Madrasah Tsanawiyah",
    description: "Pendidikan menengah pertama setara SMP yang mengintegrasikan kurikulum nasional & kepesantrenan."
  },
  {
    id: "ma",
    name: "MA",
    fullname: "Madrasah Aliyah",
    description: "Pendidikan menengah atas setara SMA yang mempersiapkan santri unggul akademis dan spiritual."
  },
  {
    id: "madin",
    name: "Madin",
    fullname: "Madrasah Diniyah (Ula & Wustho)",
    description: "Pendalaman kitab kuning dan ilmu syariah khusus bagi santri mukim di tingkat pemula dan menengah."
  },
  {
    id: "majlis",
    name: "Majlis Taklim",
    fullname: "Majlis Dikir & Taklim An-Nasiin",
    description: "Wadah silaturahmi, kajian keagamaan, serta zikir bersama bagi santri dan masyarakat luas."
  }
];

export const FEATURED_PROGRAMS: ProgramItem[] = [
  {
    id: "fp-1",
    title: "Al-Qur'an & Makhraj Pembuktian",
    description: "Pembelajaran Al-Qur'an interaktif dengan pembuktian Makhraj dan Sifat Huruf langsung melalui analisis pita suara."
  },
  {
    id: "fp-2",
    title: "Tahfidz Al-Qur'an",
    description: "Program hafalan Al-Qur'an terstruktur dengan target bulanan serta bimbingan intensif dari huffadz berpengalaman."
  },
  {
    id: "fp-3",
    title: "Kajian Kitab Kuning Klasik",
    description: "Penguasaan literatur klasik Islam menggunakan metode sorogan dan bandongan untuk membekali pemahaman keagamaan mendalam."
  },
  {
    id: "fp-4",
    title: "Ilmu Waris (Faraidh)",
    description: "Program spesialisasi perhitungan hukum waris Islam praktis agar santri menguasai penyelesaian hak waris di masyarakat."
  },
  {
    id: "fp-5",
    title: "Ilmu Falak",
    description: "Pembelajaran astronomi Islam dengan kitab rujukan Durrusul Falakiyah & Sulam Nayyirain untuk penentuan awal waktu shalat dan hilal."
  }
];

export const MANDATORY_PROGRAMS: ProgramItem[] = [
  { id: "mp-1", title: "Nahwu Shorof", description: "Sistem tata bahasa Arab tingkat dasar hingga mahir (Kitab Imrithi, Alfiyah, dll)." },
  { id: "mp-2", title: "Tauhid", description: "Pemurnian aqidah Islam Ahlussunnah wal Jama'ah melalui kajian teologi aqidah klasik." },
  { id: "mp-3", title: "Fiqih", description: "Hukum ibadah & muamalah madzhab Syafi'i untuk membekali kemandirian ibadah harian." },
  { id: "mp-4", title: "Aqidah Akhlak", description: "Pembentukan karakter terpuji dan adab kesopanan mulia (Adabul 'Alim wal Muta'allim)." },
  { id: "mp-5", title: "Bahasa Arab", description: "Kemampuan berbicara (hiwar), mendengar (istima'), dan menulis (kitabah) secara aktif." },
  { id: "mp-6", title: "Kitab Kuning", description: "Membaca kitab gundul secara lancar dengan analisis gramatikal nahwu-shorof yang presisi." }
];

export const EXTRACURRICULARS: ExtraItem[] = [
  { name: "Pembacaan Manaqib", category: "Spiritual" },
  { name: "Banjari/Rebana", category: "Seni & Olahraga" },
  { name: "Muhadloroh (Latihan Pidato)", category: "Akademik" },
  { name: "Qiro'ah (Seni Baca Al-Quran)", category: "Spiritual" },
  { name: "Menjahit & Bordir", category: "Keterampilan" },
  { name: "Memasak", category: "Keterampilan" },
  { name: "Drum Band", category: "Seni & Olahraga" },
  { name: "Multimedia", category: "Keterampilan" }
];

export const REGISTRATION_REQUIREMENTS = [
  "Mengisi formulir pendaftaran online / offline",
  "Pas foto terbaru ukuran 2x3, 3x4, dan 4x6 masing-masing 3 lembar (berpakaian rapi)",
  "Mengumpulkan Fotocopy dokumen masing-masing 3 lembar:",
  "• Kartu Keluarga (KK)",
  "• Akta Kelahiran",
  "• KTP Orang Tua (Ayah & Ibu)",
  "• Ijazah Terakhir / Surat Keterangan Lulus"
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    title: "Kajian Bersama",
    category: "Belajar",
    imageUrl: IMAGES.study,
    description: "Kajian rutin bersama dewan masayikh pondok pesantren."
  },
  {
    id: "g-2",
    title: "Kebersamaan & Diskusi Ilmiah",
    category: "Belajar",
    imageUrl: IMAGES.activity,
    description: "Diskusi santri dalam mengenal dasar-dasar kitab di pesantren."
  },
  {
    id: "g-3",
    title: "Grup Hadroh Banjari",
    category: "Ekstrakurikuler",
    imageUrl: IMAGES.hadroh,
    description: "Latihan rutin rebana banjari untuk mengiringi shalawat dalam acara pesantren."
  },
  {
    id: "g-5",
    title: "Gedung Utama PP. Al-Cholidiyah Daarul Ahkaam",
    category: "Fasilitas",
    imageUrl: IMAGES.hero,
    description: "Suasana depan gedung pesantren PP. Al-Cholidiyah Daarul Ahkaam yang asri dan sejuk di pagi hari."
  },
  {
    id: "g-6",
    title: "Event Para Santri",
    category: "Ekstrakurikuler",
    imageUrl: IMAGES.tari,
    description: "Kegiatan yang menampilkan bakat dan kreatifitas para santri."
  }
];
