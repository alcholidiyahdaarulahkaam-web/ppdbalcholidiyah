import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, MessageSquare, MapPin } from "lucide-react";
import { IMAGES } from "../data";
import { getAcademicYearInfo } from "../utils/academicYear";

export default function Hero() {
  const academicYear = getAcademicYearInfo();
  const features = [
    "Madrasah Resmi (MI, MTs, MA)",
    "Kurikulum Kitab Kuning & Modern",
    "Fasilitas Lengkap & Nyaman",
    "Pendaftaran Online Praktis"
  ];

  const handleScrollToPpdb = () => {
    const element = document.getElementById("ppdb");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToLocation = () => {
    const element = document.getElementById("lokasi");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="beranda" className="relative pt-28 sm:pt-36 pb-16 lg:pb-24 bg-slate-50 overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-slate-200/40 rounded-full blur-3xl -ml-20 -mb-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Text Left */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-700 text-xs font-bold uppercase rounded-full tracking-widest mx-auto lg:mx-0"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-600 mr-2 animate-pulse"></span>
              Penerimaan Santri Baru {academicYear.formatted}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="font-sans font-extrabold text-3xl sm:text-5xl md:text-6xl text-slate-900 tracking-tight leading-[1.12]">
                Mencetak Generasi{" "}
                <span className="block">
                  <span className="text-emerald-900">PP. Al-Cholidiyah</span>{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 to-emerald-500">
                    Daarul Ahkaam
                  </span>
                </span>
                Yang Qur'ani
              </h1>
              <p className="text-slate-600 text-base sm:text-lg md:text-xl max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Pendidikan integratif yang memadukan kedalaman spiritual, keluhuran akhlak, dan kemajuan teknologi untuk masa depan ummat yang gemilang.
              </p>
            </motion.div>

            {/* Address Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              onClick={handleScrollToLocation}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 hover:text-slate-900 text-xs sm:text-sm font-semibold cursor-pointer shadow-sm transition-all duration-300 mx-auto lg:mx-0"
            >
              <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Jl. Sunan Ampel RT 09 RW 03 Uteran, Geger, Madiun</span>
            </motion.div>

            {/* Features list */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid sm:grid-cols-2 gap-3 sm:gap-4 max-w-xl mx-auto lg:mx-0 text-left"
            >
              {features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-3 text-slate-700 text-sm sm:text-base font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={handleScrollToPpdb}
                className="w-full sm:w-auto px-8 py-4.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base rounded-2xl shadow-xl shadow-emerald-100 hover:shadow-emerald-200/50 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex items-center justify-center gap-3"
              >
                Daftar Santri Baru (Online)
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => {
                  window.open("https://wa.me/6285166383742?text=Assalamualaikum%20Administrasi%20PP.%20Al-Cholidiyah%20Daarul%20Ahkaam,%20saya%20ingin%20bertanya%20mengenai%20pendaftaran%20santri%20baru", "_blank");
                }}
                className="w-full sm:w-auto px-8 py-4.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold text-base rounded-2xl transition-all duration-300 cursor-pointer flex items-center justify-center gap-3"
              >
                <MessageSquare className="w-5 h-5 text-emerald-600" />
                Hubungi Administrasi Pondok
              </button>
            </motion.div>
          </div>

          {/* Visual Right */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Image container with elegant clean shadow & frame */}
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden border border-slate-200 shadow-2xl bg-white p-2 group">
              <div className="relative rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent z-10"></div>
                <img
                  src={IMAGES.hero}
                  alt="PP. Al-Cholidiyah Daarul Ahkaam Madiun"
                  className="w-full h-[320px] sm:h-[420px] object-cover transform scale-100 group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 right-4 z-20 bg-white/95 backdrop-blur-sm p-4 rounded-2xl border border-slate-200/55 shadow-lg">
                  <p className="text-[10px] text-emerald-800 font-extrabold uppercase tracking-widest">
                    Gedung Utama PP. Al-Cholidiyah <span className="text-emerald-600">Daarul Ahkaam</span>
                  </p>
                  <h3 className="text-slate-900 font-bold text-sm sm:text-base tracking-tight leading-snug">
                    Suasana Lingkungan yang Asri & Sejuk untuk Menuntut Ilmu
                  </h3>
                </div>
              </div>
            </div>

            {/* Decorative stamp/badge */}
            <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-emerald-600 to-emerald-800 text-white rounded-full flex flex-col items-center justify-center font-bold text-center border-4 border-white shadow-2xl z-30 animate-bounce [animation-duration:3s]">
              <span className="text-[10px] leading-tight uppercase font-extrabold tracking-wider text-emerald-200">Tahun</span>
              <span className="text-sm sm:text-base leading-none font-black">{academicYear.startYear}</span>
              <span className="text-[10px] leading-tight uppercase font-extrabold tracking-wider text-emerald-200">{academicYear.endYear}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
