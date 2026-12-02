import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Award, CheckCircle, ChevronRight, GraduationCap, Star, BookOpenCheck } from "lucide-react";
import { EDUCATION_LEVELS, FEATURED_PROGRAMS, MANDATORY_PROGRAMS } from "../data";

export default function ProgramsSection() {
  const [activeTab, setActiveTab] = useState<"lembaga" | "unggulan" | "wajib">("lembaga");

  const tabInfo = [
    { id: "lembaga" as const, label: "Lembaga Pendidikan", icon: GraduationCap, color: "from-emerald-500 to-emerald-700" },
    { id: "unggulan" as const, label: "Program Unggulan", icon: Star, color: "from-amber-500 to-amber-600" },
    { id: "wajib" as const, label: "Program Wajib", icon: BookOpenCheck, color: "from-blue-500 to-blue-700" },
  ];

  return (
    <section id="pendidikan" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold tracking-widest uppercase">
            Kurikulum & Pendidikan
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Program Studi & Jenjang Pendidikan
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            Menyediakan program pendidikan terpadu dari jenjang dasar hingga menengah yang memadukan keunggulan sains modern dan kemurnian khazanah kitab klasik.
          </p>
        </div>

        {/* Tab Buttons (Highly Mobile Friendly) */}
        <div className="flex p-1 bg-slate-100 rounded-2xl max-w-2xl mx-auto mb-12 border border-slate-200/60">
          {tabInfo.map((tab) => {
            const IconComponent = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-bold tracking-tight transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-emerald-700 text-white shadow-lg scale-[1.02]"
                    : "text-slate-600 hover:text-emerald-700 hover:bg-slate-50"
                }`}
              >
                <IconComponent className={`w-4 h-4 sm:w-5 sm:h-5 ${isSelected ? "text-white" : "text-slate-400"}`} />
                <span className="text-center">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Contents with AnimatePresence */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === "lembaga" && (
              <motion.div
                key="lembaga"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto"
              >
                {EDUCATION_LEVELS.map((lvl) => (
                  <div
                    key={lvl.id}
                    className="group relative bg-white rounded-3xl p-6 shadow-md hover:shadow-xl border border-slate-100/80 hover:border-emerald-200 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Level Icon / Initials */}
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 font-black text-lg group-hover:bg-emerald-700 group-hover:text-white transition-colors duration-300 shadow-inner">
                        {lvl.name}
                      </div>
                      
                      <div className="space-y-1">
                        <h3 className="font-sans font-extrabold text-lg text-slate-900 tracking-tight group-hover:text-emerald-700 transition-colors">
                          {lvl.fullname}
                        </h3>
                        <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                          {lvl.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-slate-50 flex items-center text-xs text-emerald-600 font-bold tracking-wider uppercase group-hover:text-emerald-800 transition-colors">
                      Selengkapnya
                      <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "unggulan" && (
              <motion.div
                key="unggulan"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto"
              >
                {FEATURED_PROGRAMS.map((prog) => (
                  <div
                    key={prog.id}
                    className="relative bg-gradient-to-br from-slate-50 to-slate-100/30 rounded-3xl p-6 border border-slate-200/70 hover:border-emerald-600 shadow-sm transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div className="space-y-4">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                        ★
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-sans font-bold text-base sm:text-lg text-slate-900 leading-snug tracking-tight">
                          {prog.title}
                        </h3>
                        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                          {prog.description}
                        </p>
                      </div>
                    </div>
                    
                    <div className="pt-4 mt-4 border-t border-slate-200/50 flex items-center text-xs font-bold text-emerald-700 uppercase tracking-widest">
                      Program Unggulan
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "wajib" && (
              <motion.div
                key="wajib"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
              >
                {MANDATORY_PROGRAMS.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start gap-4 p-5 bg-slate-50 hover:bg-emerald-50/40 rounded-2xl border border-slate-200/60 hover:border-emerald-200 transition-all duration-300"
                  >
                    <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700 mt-1">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-sans font-bold text-sm sm:text-base text-slate-900 tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-medium">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
