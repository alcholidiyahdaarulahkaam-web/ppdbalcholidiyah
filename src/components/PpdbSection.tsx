import React, { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Send, HelpCircle, Phone, FileText, Loader2, ExternalLink } from "lucide-react";
import { REGISTRATION_REQUIREMENTS, CONTACT_PERSONS } from "../data";
import { getAcademicYearInfo } from "../utils/academicYear";

// Tempel URL Web App hasil deploy Google Apps Script di sini (atau set VITE_GOOGLE_SCRIPT_WEBHOOK_URL di .env)
const GOOGLE_SCRIPT_WEBHOOK_URL =
  import.meta.env.VITE_GOOGLE_SCRIPT_WEBHOOK_URL ||
  "https://script.google.com/macros/s/AKfycbxh-ax-LT1PUcydVqRiPp8J5DaeQCY4ldk5OYwibpJpdUj2dRkKdP0tWXEWAK4x7uRo/exec";

export default function PpdbSection() {
  const academicYear = getAcademicYearInfo();
  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    birthDetails: "",
    gender: "Laki-laki (Santriawan)",
    parentName: "",
    address: "",
    level: "MTs (Madrasah Tsanawiyah)",
    parentWhatsapp: "",
    selectedContact: "6285166383742" // Default to Administrasi Pondok
  });

  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastWaUrl, setLastWaUrl] = useState("");

  const levels = [
    "MI (Madrasah Ibtidaiyah)",
    "MTs (Madrasah Tsanawiyah)",
    "MA (Madrasah Aliyah)",
    "Madin (Madrasah Diniyah)",
    "Majlis Dikir & Taklim An-Nasiin"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    setFormError(""); // Reset error on change
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Validasi seluruh field wajib
    if (
      !formData.fullName.trim() ||
      !formData.birthDetails.trim() ||
      !formData.gender.trim() ||
      !formData.parentName.trim() ||
      !formData.level.trim() ||
      !formData.parentWhatsapp.trim() ||
      !formData.address.trim() ||
      !formData.selectedContact.trim()
    ) {
      setFormError("Mohon lengkapi semua bidang formulir sebelum melanjutkan.");
      return;
    }

    setFormError("");
    setLastWaUrl("");
    setIsSubmitting(true);

    const selectedAdmin =
      CONTACT_PERSONS.find((c) => c.phone === formData.selectedContact)?.name ??
      "Administrasi Pondok";

    // Mapping payload JSON sesuai kolom Google Sheets
    const payload = {
      nama_lengkap: formData.fullName.trim(),
      ttl: formData.birthDetails.trim(),
      jenis_kelamin: formData.gender,
      nama_wali: formData.parentName.trim(),
      jenjang: formData.level,
      no_wa: formData.parentWhatsapp.trim(),
      alamat: formData.address.trim(),
      panitia_tujuan: selectedAdmin
    };

    // Format pesan WhatsApp dengan rekap data pendaftar secara rapi
    const introText = `Assalamualaikum Wr. Wb. Panitia PPDB PP. Al-Cholidiyah Daarul Ahkaam,\nsaya ingin mengajukan pendaftaran santri baru untuk tahun ajaran ${academicYear.formatted}. Berikut rincian datanya:\n\n`;
    const bodyText =
      `• *Nama Calon Santri:* ${payload.nama_lengkap}\n` +
      `• *Tempat / Tgl Lahir:* ${payload.ttl}\n` +
      `• *Jenis Kelamin:* ${payload.jenis_kelamin}\n` +
      `• *Nama Orang Tua / Wali:* ${payload.nama_wali}\n` +
      `• *Jenjang Pilihan:* ${payload.jenjang}\n` +
      `• *No. WhatsApp Orang Tua:* ${payload.no_wa}\n` +
      `• *Alamat Lengkap:* ${payload.alamat}\n` +
      `• *Panitia Tujuan:* ${payload.panitia_tujuan}\n\n`;
    const outroText =
      "Mohon bimbingan dan langkah selanjutnya untuk penyerahan berkas fisik. Terima kasih. Wassalamualaikum Wr. Wb.";

    const fullMessage = introText + bodyText + outroText;
    const encodedMessage = encodeURIComponent(fullMessage);
    const waUrl = `https://wa.me/${formData.selectedContact}?text=${encodedMessage}`;

    try {
      const isWebhookConfigured =
        Boolean(GOOGLE_SCRIPT_WEBHOOK_URL) &&
        !GOOGLE_SCRIPT_WEBHOOK_URL.includes("PASTE_YOUR_WEB_APP_URL_ID");

      if (isWebhookConfigured) {
        await fetch(GOOGLE_SCRIPT_WEBHOOK_URL, {
          method: "POST",
          mode: "no-cors",
          keepalive: true,
          headers: {
            "Content-Type": "text/plain;charset=utf-8"
          },
          body: JSON.stringify(payload)
        });
      } else {
        console.warn("GOOGLE_SCRIPT_WEBHOOK_URL belum diisi dengan URL Web App Google Apps Script Anda.");
      }

      // Beri jeda singkat ~500ms agar request selesai dikirim browser sebelum redirect
      await new Promise((resolve) => setTimeout(resolve, 500));

      setLastWaUrl(waUrl);
      window.open(waUrl, "_blank");
    } catch (error) {
      console.error("Gagal menyimpan data ke Google Sheets:", error);
      // Tetap arahkan ke WhatsApp meskipun webhook gagal agar pendaftaran santri tidak terhambat
      setLastWaUrl(waUrl);
      window.open(waUrl, "_blank");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="ppdb" className="py-16 sm:py-24 bg-gradient-to-b from-slate-50 via-white to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold tracking-widest uppercase">
            Pendaftaran Baru
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Penerimaan Peserta Didik Baru (PPDB)
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            Daftarkan putra-putri Anda secara mudah melalui formulir WhatsApp online di bawah ini atau kumpulkan dokumen fisik ke sekretariat pendaftaran.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Requirements - Left Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 bg-gradient-to-br from-emerald-800 to-emerald-950 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col justify-between border border-emerald-700 relative overflow-hidden"
          >
            {/* Background pattern */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl"></div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-700 text-white rounded-xl shadow-md border border-emerald-600">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-300 block">
                    Persiapan Berkas
                  </span>
                  <h3 className="font-sans font-extrabold text-lg sm:text-xl text-white tracking-tight">
                    Syarat Pendaftaran Fisik
                  </h3>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                {REGISTRATION_REQUIREMENTS.map((req, index) => {
                  const isBullet = req.startsWith("•");
                  return (
                    <div 
                      key={index} 
                      className={`flex gap-3 text-sm ${
                        isBullet 
                          ? "pl-6 text-emerald-200 font-medium" 
                          : "text-white font-bold"
                      }`}
                    >
                      {!isBullet && <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />}
                      <span>{req.replace("• ", "")}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-emerald-800/60 space-y-4">
              <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-widest">
                Hubungi Panitia Pendaftaran (WA):
              </h4>
              <div className="space-y-2">
                {CONTACT_PERSONS.map((c, index) => (
                  <a
                    key={index}
                    href={`https://wa.me/${c.phone}?text=Assalamualaikum%20${c.name},%20saya%20ingin%20bertanya%20tentang%20pendaftaran%20pesantren`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group"
                  >
                    <div>
                      <span className="text-xs font-bold text-emerald-100 block group-hover:text-emerald-400 transition-colors">
                        {c.name}
                      </span>
                      <span className="text-[11px] text-emerald-300 block">{c.role}</span>
                    </div>
                    <Phone className="w-4 h-4 text-emerald-400" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form - Right Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-200"
          >
            <div className="space-y-2 mb-6">
              <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight">
                Formulir Pendaftaran Online
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm font-medium">
                Isi formulir berikut dengan data yang benar. Setelah mengklik tombol kirim, Anda akan diarahkan ke WhatsApp untuk mengirimkan berkas data kepada panitia secara otomatis.
              </p>
            </div>

            {formError && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* Row 1: Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Nama Lengkap Calon Santri <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Contoh: Ahmad Faisal Rahman"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-slate-800 text-sm outline-none transition-all duration-200"
                  required
                />
              </div>

              {/* Row 2: Birth Details & Gender */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Tempat & Tanggal Lahir <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="birthDetails"
                    value={formData.birthDetails}
                    onChange={handleInputChange}
                    placeholder="Contoh: Madiun, 15 Juli 2014"
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-slate-800 text-sm outline-none transition-all duration-200"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Jenis Kelamin <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-slate-800 text-sm outline-none bg-white transition-all duration-200 cursor-pointer"
                  >
                    <option value="Laki-laki (Santriawan)">Laki-laki (Santriawan)</option>
                    <option value="Perempuan (Santriwati)">Perempuan (Santriwati)</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Parent Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Nama Ayah / Ibu / Wali <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleInputChange}
                  placeholder="Contoh: H. Supriyadi"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-slate-800 text-sm outline-none transition-all duration-200"
                  required
                />
              </div>

              {/* Row 4: Level of study & Parent Whatsapp */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Jenjang yang Dipilih <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="level"
                    value={formData.level}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-slate-800 text-sm outline-none bg-white transition-all duration-200 cursor-pointer"
                  >
                    {levels.map((lvl) => (
                      <option key={lvl} value={lvl}>{lvl}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    No. WhatsApp Orang Tua <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="parentWhatsapp"
                    value={formData.parentWhatsapp}
                    onChange={handleInputChange}
                    placeholder="Contoh: 081234567890"
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-slate-800 text-sm outline-none transition-all duration-200"
                    required
                  />
                </div>
              </div>

              {/* Row 5: Full Address */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Alamat Lengkap Rumah <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  rows={2}
                  placeholder="Contoh: Desa Uteran RT 05 RW 02, Kec. Geger, Kabupaten Madiun"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-slate-800 text-sm outline-none transition-all duration-200 resize-none"
                  required
                />
              </div>

              {/* Row 6: Target Admin Route */}
              <div className="p-5 bg-slate-50 rounded-3xl border border-slate-200/60">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-1">
                  <HelpCircle className="w-4 h-4 text-emerald-600" />
                  Kirim Pendaftaran ke Panitia:
                </label>
                <div className="grid sm:grid-cols-3 gap-3">
                  {CONTACT_PERSONS.map((c) => (
                    <label
                      key={c.phone}
                      className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all duration-200 ${
                        formData.selectedContact === c.phone
                          ? "bg-emerald-50 border-emerald-600 text-emerald-700 shadow-inner"
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="selectedContact"
                        value={c.phone}
                        checked={formData.selectedContact === c.phone}
                        onChange={handleInputChange}
                        className="text-emerald-700 focus:ring-emerald-500 h-3.5 w-3.5 cursor-pointer"
                      />
                      <div>
                        <span className="block leading-none">{c.name}</span>
                        <span className="text-[9px] text-slate-400 font-normal leading-normal">{c.role}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {lastWaUrl && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs sm:text-sm font-medium flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span>Data pendaftaran tercatat. Jika WhatsApp belum terbuka otomatis, klik tombol di samping:</span>
                  <a
                    href={lastWaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl whitespace-nowrap transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Buka WhatsApp
                  </a>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4.5 px-6 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 disabled:cursor-not-allowed disabled:hover:translate-y-0 text-white font-bold text-base rounded-2xl shadow-xl shadow-emerald-100 hover:shadow-emerald-200/50 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 text-white animate-spin" />
                    Menyimpan &amp; Mengarahkan ke WA...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-white" />
                    Kirim Pendaftaran Santri Baru via WhatsApp
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
