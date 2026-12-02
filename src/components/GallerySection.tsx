import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Image as ImageIcon, X, ZoomIn, Eye } from "lucide-react";
import { GALLERY_ITEMS } from "../data";
import { GalleryItem } from "../types";

export default function GallerySection() {
  const [filter, setFilter] = useState<"Semua" | "Belajar" | "Ekstrakurikuler" | "Fasilitas">("Semua");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filterTabs: Array<"Semua" | "Belajar" | "Ekstrakurikuler" | "Fasilitas"> = [
    "Semua",
    "Belajar",
    "Ekstrakurikuler",
    "Fasilitas",
  ];

  const filteredItems = filter === "Semua" 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === filter);

  return (
    <section id="galeri" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold tracking-widest uppercase">
            Galeri Kegiatan
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Dokumentasi & Galeri Pesantren
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            Melihat lebih dekat keceriaan, proses belajar, serta berbagai sarana penunjang kenyamanan belajar santri di pondok pesantren.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-tight transition-all duration-300 cursor-pointer border ${
                filter === tab
                  ? "bg-emerald-700 text-white border-emerald-700 shadow-lg scale-105"
                  : "text-slate-600 border-slate-200 bg-white hover:border-emerald-300 hover:text-emerald-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedItem(item)}
                className="group relative bg-slate-50 rounded-3xl overflow-hidden shadow-md hover:shadow-xl border border-slate-100 cursor-pointer flex flex-col justify-between"
              >
                {/* Image Wrap */}
                <div className="relative overflow-hidden aspect-[4/3] bg-slate-200">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-emerald-950/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-3 bg-emerald-600 rounded-full text-white transform scale-90 group-hover:scale-100 transition-transform duration-300 shadow-lg">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>
                  {/* Category Tag */}
                  <span className="absolute top-3 left-3 px-3 py-1 bg-emerald-800/90 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider rounded-md border border-emerald-600">
                    {item.category}
                  </span>
                </div>

                {/* Info Content */}
                <div className="p-5 space-y-1 bg-white">
                  <h3 className="font-sans font-extrabold text-base text-slate-900 tracking-tight group-hover:text-emerald-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox / Popup Modal */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
              onClick={() => setSelectedItem(null)}
            >
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative bg-white rounded-3xl overflow-hidden max-w-4xl w-full shadow-2xl border border-slate-200"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 z-10 p-2.5 bg-slate-900/80 text-white hover:bg-slate-800 rounded-full cursor-pointer transition-colors shadow"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="grid md:grid-cols-12">
                  {/* Image Left */}
                  <div className="md:col-span-8 bg-black flex items-center justify-center aspect-[4/3] md:aspect-auto md:h-[500px]">
                    <img
                      src={selectedItem.imageUrl}
                      alt={selectedItem.title}
                      className="max-h-full max-w-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Details Right */}
                  <div className="md:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-white h-full">
                    <div className="space-y-4">
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider rounded-md border border-emerald-200">
                        {selectedItem.category}
                      </span>
                      <h3 className="font-sans font-extrabold text-xl text-slate-900 tracking-tight leading-tight">
                        {selectedItem.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed font-medium">
                        {selectedItem.description}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-xs text-slate-400 font-semibold">
                      <span>Dokumentasi Resmi</span>
                      <ImageIcon className="w-4 h-4 text-emerald-600" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
