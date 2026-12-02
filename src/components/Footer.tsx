import { MapPin, Phone, Mail, ArrowUp } from "lucide-react";
import { CONTACT_PERSONS } from "../data";
import { getAcademicYearInfo } from "../utils/academicYear";
import logoImg from "../assets/images/DA.png";

export default function Footer() {
  const academicYear = getAcademicYearInfo();
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-slate-900">
          {/* Col 1: Brand details */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <img
                id="footer-logo"
                src={logoImg}
                alt="PP. Al-Cholidiyah Daarul Ahkaam Logo"
                className="h-12 w-12 object-contain"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="font-sans font-extrabold text-lg sm:text-xl tracking-tight block leading-snug">
                  <span className="text-slate-300">PP. </span>
                  <span className="text-white">Al-Cholidiyah </span>
                  <span className="text-emerald-400">Daarul Ahkaam</span>
                </span>
                <span className="text-xs text-slate-400 block font-bold uppercase tracking-widest">
                  Pondok Pesantren Salafiyah
                </span>
              </div>
            </div>
            
            <p className="text-slate-400 text-sm leading-relaxed font-medium max-w-sm">
              Pesantren yang mengintegrasikan metode pendidikan tradisional salaf dan kurikulum nasional demi mencetak santri unggulan berakhlak mulia.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <div className="p-2 rounded-full bg-slate-900 border border-slate-800 text-emerald-500">
                <MapPin className="w-4 h-4" />
              </div>
              <span className="text-xs text-slate-400 font-semibold">
                Jl. Sunan Ampel RT 09 RW 03 Uteran, Geger, Madiun
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Shortcuts */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-widest">
              Akses Cepat
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400 font-semibold">
              <li>
                <a href="#profil" className="hover:text-emerald-500 transition-colors">Visi & Pengasuh</a>
              </li>
              <li>
                <a href="#pendidikan" className="hover:text-emerald-500 transition-colors">Jenjang Pendidikan</a>
              </li>
              <li>
                <a href="#ekstrakurikuler" className="hover:text-emerald-500 transition-colors">Ekstrakurikuler</a>
              </li>
              <li>
                <a href="#galeri" className="hover:text-emerald-500 transition-colors">Galeri Dokumentasi</a>
              </li>
              <li>
                <a href="#ppdb" className="hover:text-emerald-500 transition-colors">Pendaftaran Santri Baru</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contacts */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-widest">
              Hubungi Kami (WhatsApp)
            </h4>
            <div className="space-y-3">
              {CONTACT_PERSONS.map((c, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-emerald-500">
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-xs text-white font-bold block leading-none mb-1">
                      {c.name}
                    </span>
                    <a
                      href={`https://wa.me/${c.phone}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-emerald-500 hover:underline hover:text-emerald-400 transition-colors font-medium"
                    >
                      {c.role}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lower row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center sm:text-left font-medium">
            © {new Date().getFullYear()} PP. Al-Cholidiyah Daarul Ahkaam Madiun. Semua Hak Cipta Dilindungi. <br />
            <span className="text-[10px] text-slate-600">Referensi Brosur & Informasi PPDB {academicYear.formatted} Resmi</span>
          </p>

          <button
            onClick={handleScrollToTop}
            className="p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white hover:text-emerald-500 rounded-full cursor-pointer shadow-lg hover:-translate-y-0.5 transition-all duration-300 group"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
