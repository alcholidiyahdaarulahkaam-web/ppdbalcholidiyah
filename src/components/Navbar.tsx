import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, PhoneCall } from "lucide-react";
import { getAcademicYearInfo } from "../utils/academicYear";
import logoImg from "../assets/images/DA.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const academicYear = getAcademicYearInfo();

  const navLinks = [
    { name: "Beranda", href: "#beranda" },
    { name: "Profil & Visi", href: "#profil" },
    { name: "Pendidikan", href: "#pendidikan" },
    { name: "Ekstrakurikuler", href: "#ekstrakurikuler" },
    { name: "Galeri", href: "#galeri" },
    { name: "Pendaftaran (PPDB)", href: "#ppdb" },
    { name: "Lokasi", href: "#lokasi" },
  ];

  const handleScroll = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id.replace("#", ""));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <div 
            onClick={() => handleScroll("#beranda")}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <img
              id="navbar-logo"
              src={logoImg}
              alt="PP. Al-Cholidiyah Daarul Ahkaam Logo"
              className="h-11 w-11 sm:h-12 sm:w-12 object-contain flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0">
              <span className="font-sans font-extrabold text-sm sm:text-base xl:text-lg tracking-tight block leading-tight">
                <span className="text-slate-800">PP. </span>
                <span className="text-emerald-900">Al-Cholidiyah </span>
                <span className="text-emerald-600">Daarul Ahkaam</span>
              </span>
              <span className="text-[10px] sm:text-xs text-slate-500 block font-bold mt-0.5 uppercase tracking-widest">
                Madiun • PPDB {academicYear.formatted}
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleScroll(link.href)}
                className="px-3 py-2 text-sm text-slate-600 hover:text-emerald-700 font-semibold transition-colors duration-200 cursor-pointer rounded-md hover:bg-slate-50"
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => handleScroll("#ppdb")}
              className="ml-4 flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-lg shadow-emerald-100 transition-all duration-300 cursor-pointer transform hover:-translate-y-0.5"
            >
              <PhoneCall className="w-4 h-4" />
              Daftar Sekarang
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100 focus:outline-none transition-colors duration-200"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-b border-slate-200 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleScroll(link.href)}
                  className="block w-full text-left px-4 py-3 rounded-md text-base font-semibold text-slate-700 hover:text-emerald-700 hover:bg-slate-50 transition-all duration-200"
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-3 px-4">
                <button
                  onClick={() => handleScroll("#ppdb")}
                  className="w-full flex items-center justify-center gap-2 bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all duration-300"
                >
                  <PhoneCall className="w-5 h-5" />
                  Hubungi Panitia WA
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
