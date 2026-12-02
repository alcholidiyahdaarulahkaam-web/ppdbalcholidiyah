export interface ContactPerson {
  name: string;
  phone: string;
  role: string;
}

export interface EducationLevel {
  id: string;
  name: string;
  fullname: string;
  description: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  description: string;
}

export interface ExtraItem {
  name: string;
  category: "Spiritual" | "Seni & Olahraga" | "Keterampilan" | "Akademik";
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Belajar" | "Ekstrakurikuler" | "Fasilitas" | "Keseharian";
  imageUrl: string;
  description: string;
}
