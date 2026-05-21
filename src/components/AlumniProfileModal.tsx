import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Hash, Mail, Phone, UserCheck, MapPin, Briefcase } from "lucide-react";
import { getAlumniProfileByName, AlumniProfile } from "../data/alumniProfiles";

export default function AlumniProfileModal() {
  const [focusedAlumni, setFocusedAlumni] = useState<{ name: string; defaultLoc?: string } | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<{ name: string; defaultLoc?: string }>;
      if (customEvent.detail && customEvent.detail.name) {
        setFocusedAlumni({
          name: customEvent.detail.name,
          defaultLoc: customEvent.detail.defaultLoc,
        });
      }
    };
    window.addEventListener("show-alumni-profile", handler);
    return () => window.removeEventListener("show-alumni-profile", handler);
  }, []);

  const activeProfile: AlumniProfile | null = focusedAlumni
    ? getAlumniProfileByName(focusedAlumni.name, focusedAlumni.defaultLoc)
    : null;

  return (
    <AnimatePresence>
      {activeProfile && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFocusedAlumni(null)}
            className="absolute inset-0 bg-primary/40 backdrop-blur-md"
          />

          {/* Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl border border-gray-100 overflow-hidden flex flex-col md:flex-row z-10"
          >
            {/* Close Button */}
            <button
              onClick={() => setFocusedAlumni(null)}
              className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-surface hover:bg-gray-100 text-gray-500 hover:text-primary transition-colors flex items-center justify-center border border-gray-100 shadow-sm"
            >
              <X size={16} />
            </button>

            {/* Left Column: Portrait & Key Meta */}
            <div className="w-full md:w-5/12 bg-surface p-6 flex flex-col items-center justify-between text-center border-b md:border-b-0 md:border-r border-gray-100">
              <div className="space-y-4 w-full flex flex-col items-center">
                <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-md">
                  <img
                    src={activeProfile.img}
                    alt={activeProfile.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-sans font-black text-xs text-accent uppercase tracking-widest">{activeProfile.generation || "Lulusan Baru"}</h4>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-primary/5 text-primary text-[10px] font-bold rounded-lg border border-primary/10 mt-1">
                    <UserCheck size={10} className="text-primary" />
                    Terverifikasi E-KTA
                  </span>
                </div>
              </div>

              <div className="space-y-3 w-full mt-6">
                {/* NIK */}
                <div className="bg-white p-2.5 rounded-xl border border-gray-100 text-left flex items-center gap-2.5 shadow-2xs">
                  <Hash size={14} className="text-gray-400 shrink-0" />
                  <div className="min-w-0">
                    <span className="block text-[8px] uppercase tracking-wider font-bold text-gray-400">ID / NIK Anggota</span>
                    <span className="font-mono text-[10px] text-primary font-bold tracking-tight">
                      {activeProfile.nik ? `${activeProfile.nik.substring(0, 6)}********` : "3217**********"}
                    </span>
                  </div>
                </div>

                {/* Email */}
                {activeProfile.email && (
                  <div className="bg-white p-2.5 rounded-xl border border-gray-100 text-left flex items-center gap-2.5 shadow-2xs overflow-hidden font-sans">
                    <Mail size={14} className="text-gray-400 shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-[8px] uppercase tracking-wider font-bold text-gray-400">Email</span>
                      <span className="text-[10px] text-primary font-bold truncate block">
                        {activeProfile.email}
                      </span>
                    </div>
                  </div>
                )}

                {/* WhatsApp Hubungkan */}
                {activeProfile.whatsapp && (
                  <a
                    href={`https://wa.me/${activeProfile.whatsapp.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm shadow-[#25d366]/20"
                  >
                    <Phone size={14} />
                    Hubungi via WhatsApp
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Key Details */}
            <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <span className="text-[9px] uppercase font-black text-gray-400 tracking-wider">
                    {activeProfile.activePos ? activeProfile.activePos : "Profil Singkat Pengurus"}
                  </span>
                  <h3 className="text-xl md:text-2xl font-display font-bold text-primary italic leading-tight mt-1">
                    {activeProfile.name}
                  </h3>
                </div>

                {/* Badges / Meta tags */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-2.5 bg-accent/10 border border-accent/20 rounded-xl">
                    <span className="block text-[8px] uppercase tracking-wider font-bold text-accent">Kecamatan</span>
                    <span className="font-bold text-xs text-primary">{activeProfile.loc}</span>
                  </div>
                  <div className="p-2.5 bg-primary/5 border border-primary/10 rounded-xl">
                    <span className="block text-[8px] uppercase tracking-wider font-bold text-primary">Profesi</span>
                    <span className="font-bold text-xs text-primary leading-tight line-clamp-1">
                      {activeProfile.prof}
                    </span>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-xs leading-relaxed font-sans font-medium text-gray-500 italic bg-slate-50 p-3 rounded-xl border border-gray-100">
                  "{activeProfile.bio || "Mengabdi di tatar Bandung Barat dengan tulus silih asih silih asuh."}"
                </p>

                {/* Organisasi & Komplementer */}
                <div className="space-y-2 text-xs text-primary/80 font-medium font-sans text-left">
                  {activeProfile.ormas && (
                    <p className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                      <span>
                        Organisasi: <strong className="text-primary">{activeProfile.ormas}</strong>
                      </span>
                    </p>
                  )}
                  {activeProfile.comm && (
                    <p className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0" />
                      <span>
                        Komunitas: <strong className="text-primary">{activeProfile.comm}</strong>
                      </span>
                    </p>
                  )}
                  {activeProfile.gov && (
                    <p className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0" />
                      <span>
                        Tempat Kerja: <strong className="text-primary">{activeProfile.gov}</strong>
                      </span>
                    </p>
                  )}
                </div>
              </div>

              {/* Contrib Sectors */}
              <div className="mt-6 pt-4 border-t border-gray-100">
                <span className="block text-[8px] uppercase tracking-widest font-bold text-gray-400 mb-2">
                  Bidang Pengabdian / Kepakaran
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeProfile.contrib.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-surface border border-gray-200 text-primary text-[10px] font-extrabold rounded-lg hover:bg-accent transition-colors cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
