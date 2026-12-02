import { motion } from "motion/react";
import { Sparkles, Music, Scissors, Languages, Heart, Library } from "lucide-react";
import { EXTRACURRICULARS } from "../data";

export default function ExtracurricularSection() {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Spiritual":
        return <Heart className="w-5 h-5 text-rose-600" />;
      case "Seni & Olahraga":
        return <Music className="w-5 h-5 text-amber-600" />;
      case "Keterampilan":
        return <Scissors className="w-5 h-5 text-emerald-600" />;
      case "Akademik":
        return <Languages className="w-5 h-5 text-blue-600" />;
      default:
        return <Sparkles className="w-5 h-5 text-violet-600" />;
    }
  };

  const getCategoryBg = (category: string) => {
    switch (category) {
      case "Spiritual":
        return "bg-rose-50 border-rose-100";
      case "Seni & Olahraga":
        return "bg-amber-50 border-amber-100";
      case "Keterampilan":
        return "bg-emerald-50 border-emerald-100";
      case "Akademik":
        return "bg-blue-50 border-blue-100";
      default:
        return "bg-slate-50 border-slate-100";
    }
  };

  return (
    <section id="ekstrakurikuler" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold tracking-widest uppercase">
            Bakat & Minat
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Kegiatan Ekstrakurikuler
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            Mendorong pengembangan potensi bakat spiritual, seni, keterampilan, dan kemampuan akademik santri guna menumbuhkan kemandirian serta percaya diri.
          </p>
        </div>

        {/* Extracurricular Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {EXTRACURRICULARS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`p-5 rounded-3xl border bg-white hover:shadow-lg hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between`}
            >
              <div className="space-y-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${getCategoryBg(item.category)}`}>
                  {getCategoryIcon(item.category)}
                </div>
                
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    Kategori: {item.category}
                  </span>
                  <h3 className="font-sans font-extrabold text-base text-slate-800 tracking-tight">
                    {item.name}
                  </h3>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-50 flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
                <Library className="w-3.5 h-3.5 text-slate-400" />
                <span>Pembimbing Ahli</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
