import { motion } from "motion/react";
import { Sparkles, Quote, Award, UserCheck } from "lucide-react";
import { VISI, FOUNDERS, IMAGES } from "../data";

export default function AboutSection() {
  return (
    <section id="profil" className="py-16 sm:py-24 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Visi Section with Gold Motif Panel */}
        <div className="relative max-w-4xl mx-auto mb-20">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-slate-200/5 rounded-3xl blur-xl"></div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-white border-2 border-emerald-600 rounded-3xl p-6 sm:p-10 shadow-xl text-center overflow-hidden"
          >
            {/* Islamic pattern/motifs */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-emerald-600 rounded-tl-xl m-2"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-emerald-600 rounded-tr-xl m-2"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-emerald-600 rounded-bl-xl m-2"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-emerald-600 rounded-br-xl m-2"></div>

            <div className="flex justify-center mb-4">
              <span className="p-2.5 bg-emerald-100 text-emerald-700 rounded-full shadow-md">
                <Sparkles className="w-6 h-6" />
              </span>
            </div>
            
            <span className="text-xs sm:text-sm font-bold tracking-widest text-emerald-700 uppercase">
              Visi Utama Pesantren
            </span>
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 mt-2 mb-4 tracking-tight">
              Mendidik Berlandaskan Akhlakul Karimah
            </h2>
            
            <div className="relative max-w-2xl mx-auto px-4 mt-6">
              <Quote className="absolute -top-4 -left-2 sm:-left-6 w-8 h-8 text-emerald-200 opacity-50" />
              <p className="font-sans italic text-emerald-950 text-base sm:text-xl leading-relaxed font-medium">
                "{VISI}"
              </p>
              <Quote className="absolute -bottom-4 -right-2 sm:-right-6 w-8 h-8 text-emerald-200 opacity-50 transform rotate-180" />
            </div>
          </motion.div>
        </div>

        {/* Kepengasuhan Section */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold tracking-widest uppercase">
              Dewan Pendidik & Pengasuh
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Keluarga Besar Pengasuh Pesantren
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
              Bimbingan penuh kasih dari para Pengasuh dalam melahirkan generasi Ahlussunnah Wal Jama'ah yang mumpuni di masa mendatang.
            </p>
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
            {/* KH Cholidi Ibrahim (Main Founder Card) */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:col-span-5 bg-gradient-to-br from-emerald-800 to-emerald-950 text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-emerald-700 flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Decorative light overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div>
                {/* 1:1 Aspect Ratio Portrait Image Container */}
                <div className="aspect-square w-full rounded-2xl overflow-hidden mb-6 border border-emerald-700/50 shadow-inner relative bg-emerald-950/80 flex items-center justify-center">
                  <img 
                    src={IMAGES.founder} 
                    alt={FOUNDERS.main}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 z-10">
                    <span className="p-2 bg-emerald-800/85 backdrop-blur-md text-white rounded-xl inline-block shadow-md border border-emerald-700/40">
                      <Award className="w-5 h-5" />
                    </span>
                  </div>
                </div>

                <span className="text-[10px] uppercase font-black tracking-widest text-emerald-300 block mb-1">
                  Pengasuh & Pendiri Utama
                </span>
                <h3 className="font-sans font-black text-2xl sm:text-3xl tracking-tight text-white mb-4">
                  {FOUNDERS.main}
                </h3>
                <p className="text-emerald-100/90 text-sm sm:text-base leading-relaxed font-light mb-6">
                  Mendedikasikan ilmu, teladan, dan bimbingan kepesantrenan untuk mewujudkan santri PP. Al-Cholidiyah Daarul Ahkaam yang berilmu serta berakhlak mulia di era yang akan datang.
                </p>
              </div>

              <div className="pt-6 border-t border-emerald-700/60 flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-xs text-emerald-300 font-bold tracking-wider uppercase">
                  Madiun, Jawa Timur
                </span>
              </div>
            </motion.div>

            {/* Other Leaders Card List */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:col-span-7 bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-200 flex flex-col justify-center"
            >
              <h4 className="font-sans font-bold text-lg text-slate-900 border-b border-slate-100 pb-4 mb-6 flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-emerald-600" />
                Anggota Dewan Pengasuh Pondok Pesantren
              </h4>
              
              <div className="divide-y divide-slate-100">
                {FOUNDERS.leaders.map((leader, index) => (
                  <div key={index} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                    <div>
                      <h5 className="font-sans font-bold text-base text-slate-800 tracking-tight">
                        {leader.name}
                      </h5>
                      <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md mt-1 inline-block">
                        {leader.title}
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-700 text-xs font-bold font-mono">
                      0{index + 1}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
