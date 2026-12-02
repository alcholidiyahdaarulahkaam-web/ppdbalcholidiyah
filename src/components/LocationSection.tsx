import { motion } from "motion/react";
import { MapPin, Navigation, Clock, Map } from "lucide-react";

export default function LocationSection() {
  const mapQueryUrl = "https://maps.google.com/maps?q=Pondok+Pesantren+Al+Cholidiyah+Geger+Madiun&t=&z=16&ie=UTF8&iwloc=&output=embed";
  const externalMapUrl = "https://maps.app.goo.gl/zvDVsCkhD2DFYjcm9";

  return (
    <section id="lokasi" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold tracking-widest uppercase">
            Peta Lokasi
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Lokasi Pondok Pesantren
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            Temukan lokasi PP. Al-Cholidiyah Daarul Ahkaam dengan mudah melalui peta terintegrasi untuk berkunjung langsung maupun penyerahan berkas pendaftaran santri baru.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Map Info Card - Left */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200/60 flex flex-col justify-between"
          >
            <div className="space-y-6 sm:space-y-8">
              <div className="flex items-center gap-3">
                <span className="p-2.5 bg-emerald-100 text-emerald-700 rounded-xl">
                  <Map className="w-5 h-5" />
                </span>
                <h3 className="font-sans font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight">
                  Kontak & Kunjungan
                </h3>
              </div>

              {/* Detail Items */}
              <div className="space-y-4">
                {/* Item 1 */}
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                      Alamat Pesantren
                    </span>
                    <p className="text-slate-800 text-sm leading-relaxed font-semibold">
                      Jl. Sunan Ampel RT 09 RW 03 Uteran, Geger, Madiun, Jawa Timur
                    </p>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex gap-3">
                  <Clock className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                      Jam Layanan Sekretariat
                    </span>
                    <p className="text-slate-800 text-sm leading-relaxed font-semibold">
                      Setiap Hari: 08:00 - 16:30 WIB
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Nav Button */}
            <div className="pt-8">
              <a
                href={externalMapUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-4 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base rounded-2xl shadow-xl shadow-emerald-100 hover:shadow-emerald-200/50 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Navigation className="w-4 h-4 fill-current" />
                Petunjuk Arah (Google Maps)
              </a>
            </div>
          </motion.div>

          {/* Map Frame Card - Right */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 h-[300px] sm:h-[400px] lg:h-auto rounded-3xl overflow-hidden border border-slate-200 shadow-xl relative bg-slate-100"
          >
            {/* Embedded interactive Google Maps iframe */}
            <iframe
              title="PP. Al-Cholidiyah Daarul Ahkaam Madiun Location Map"
              src={mapQueryUrl}
              className="w-full h-full border-0"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
