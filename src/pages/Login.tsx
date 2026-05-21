import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { User, ShieldCheck, ArrowRight, ArrowLeft, Loader2, ShoppingBag, Handshake, Lock } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [loadingRole, setLoadingRole] = useState<string | null>(null);
  const [showAdminSubmenu, setShowAdminSubmenu] = useState(false);

  const handleRoleSelect = (roleKey: string, targetPath: string) => {
    setLoadingRole(roleKey);

    // Speed up redirection to feel instantly responsive
    setTimeout(() => {
      navigate(targetPath);
      setLoadingRole(null);
    }, 600);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-surface flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-24 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        className="max-w-md w-full bg-white rounded-[3rem] border border-gray-100 shadow-2xl p-8 md:p-12 relative z-10 space-y-8 animate-fade-in"
      >
        {/* Navigation & Back Action */}
        <div className="flex items-center justify-between">
          {showAdminSubmenu ? (
            <button
              onClick={() => setShowAdminSubmenu(false)}
              className="inline-flex items-center gap-2 text-xs font-bold text-accent hover:text-primary transition-all cursor-pointer"
            >
              <ArrowLeft size={14} /> Kembali ke Pilihan Utama
            </button>
          ) : (
            <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-primary transition-colors">
              <ArrowLeft size={14} /> Beranda
            </Link>
          )}

          <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-400 uppercase tracking-widest font-mono">
            <Lock size={10} className="text-accent" /> Secure API
          </div>
        </div>

        {/* LOGO & TITLE */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-display font-bold text-primary leading-tight">
            Login Portal <span className="text-accent italic font-serif font-black">SIAP</span>
          </h2>
          <p className="text-xs text-gray-400 font-medium tracking-wide">
            Sistem Informasi Alumni & Anggota PC IKA PMII KBB
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!showAdminSubmenu ? (
            <motion.div
              key="main-menu"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="text-center space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] block">
                  Pilih Kategori Akses Masuk Anda
                </label>
                <p className="text-xs text-gray-400">Pilih Anggota Umum atau Pengelola Administrator:</p>
              </div>

              <div className="flex flex-col gap-4">
                {/* ANGGOTA CARD */}
                <button
                  onClick={() => handleRoleSelect("anggota", "/siap")}
                  disabled={loadingRole !== null}
                  className={`p-6 rounded-[2rem] border-2 text-left flex items-center justify-between transition-all relative overflow-hidden group w-full cursor-pointer ${
                    loadingRole === "anggota"
                      ? "border-primary bg-primary text-white shadow-xl shadow-primary/20 scale-[1.02]"
                      : "border-gray-50 bg-surface hover:bg-gray-100/70 text-primary hover:border-gray-200"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      loadingRole === "anggota" ? "bg-accent text-primary" : "bg-primary/5 text-primary"
                    }`}>
                      {loadingRole === "anggota" ? (
                        <Loader2 size={20} className="animate-spin text-primary" />
                      ) : (
                        <User size={20} />
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-wider">Anggota SIAP</h4>
                      <p className={`text-[10px] font-semibold mt-0.5 ${loadingRole === "anggota" ? "text-accent/80" : "text-gray-400"}`}>
                        Dashboard Data Alumni & Kader SIAP
                      </p>
                    </div>
                  </div>
                  <ArrowRight size={16} className={`opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${loadingRole === "anggota" ? "text-accent" : "text-primary/70"}`} />
                </button>

                {/* ADMIN CARD (Triggers Submenu) */}
                <button
                  onClick={() => setShowAdminSubmenu(true)}
                  disabled={loadingRole !== null}
                  className="p-6 rounded-[2rem] border-2 border-gray-50 bg-surface hover:bg-gray-100/70 text-primary hover:border-gray-200 text-left flex items-center justify-between transition-all relative overflow-hidden group w-full cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-accent transition-all">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-wider">Administrator</h4>
                      <p className="text-[10px] text-gray-400 font-semibold mt-0.5">
                        Akses Kontrol & Dashboard Layanan
                      </p>
                    </div>
                  </div>
                  <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-primary/70" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="admin-submenu"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="text-center space-y-1">
                <label className="text-[10px] font-black text-accent uppercase tracking-[0.2em] block">
                  Pilih Bidang Administrasi
                </label>
                <p className="text-xs text-gray-400">Gunakan kredensial pengelola fungsional:</p>
              </div>

              <div className="flex flex-col gap-3">
                {/* 1. ADMIN SIAP */}
                <button
                  onClick={() => handleRoleSelect("admin_siap", "/admin?role=siap")}
                  disabled={loadingRole !== null}
                  className={`p-5 rounded-[1.75rem] border-2 text-left flex items-center justify-between transition-all relative overflow-hidden group w-full cursor-pointer ${
                    loadingRole === "admin_siap"
                      ? "border-primary bg-primary text-white shadow-xl shadow-primary/20 scale-[1.01]"
                      : "border-gray-50 bg-surface hover:bg-gray-100/70 text-primary hover:border-gray-180"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      loadingRole === "admin_siap" ? "bg-accent text-primary" : "bg-primary/5 text-primary"
                    }`}>
                      {loadingRole === "admin_siap" ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <ShieldCheck size={18} />
                      )}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-xs uppercase tracking-wider">Admin SIAP</h4>
                      <p className={`text-[9px] font-medium mt-0.5 ${loadingRole === "admin_siap" ? "text-accent/80" : "text-gray-400"}`}>
                        Validasi Keanggotaan & Database Alumni
                      </p>
                    </div>
                  </div>
                  <ArrowRight size={14} className="text-accent" />
                </button>

                {/* 2. ADMIN KAMARA */}
                <button
                  onClick={() => handleRoleSelect("admin_kamara", "/admin?role=kamara")}
                  disabled={loadingRole !== null}
                  className={`p-5 rounded-[1.75rem] border-2 text-left flex items-center justify-between transition-all relative overflow-hidden group w-full cursor-pointer ${
                    loadingRole === "admin_kamara"
                      ? "border-primary bg-primary text-white shadow-xl shadow-primary/20 scale-[1.01]"
                      : "border-gray-50 bg-surface hover:bg-gray-100/70 text-primary hover:border-gray-180"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      loadingRole === "admin_kamara" ? "bg-accent text-primary" : "bg-primary/5 text-primary"
                    }`}>
                      {loadingRole === "admin_kamara" ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <ShoppingBag size={18} />
                      )}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-xs uppercase tracking-wider">Admin KAMARA</h4>
                      <p className={`text-[9px] font-medium mt-0.5 ${loadingRole === "admin_kamara" ? "text-accent/80" : "text-gray-400"}`}>
                        Manajemen Koperasi Mart & Produk UMKM
                      </p>
                    </div>
                  </div>
                  <ArrowRight size={14} className="text-accent" />
                </button>

                {/* 3. ADMIN MITRA KATARA */}
                <button
                  onClick={() => handleRoleSelect("admin_katara", "/admin?role=katara")}
                  disabled={loadingRole !== null}
                  className={`p-5 rounded-[1.75rem] border-2 text-left flex items-center justify-between transition-all relative overflow-hidden group w-full cursor-pointer ${
                    loadingRole === "admin_katara"
                      ? "border-primary bg-primary text-white shadow-xl shadow-primary/20 scale-[1.01]"
                      : "border-gray-50 bg-surface hover:bg-gray-100/70 text-primary hover:border-gray-180"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      loadingRole === "admin_katara" ? "bg-accent text-primary" : "bg-primary/5 text-primary"
                    }`}>
                      {loadingRole === "admin_katara" ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <Handshake size={18} />
                      )}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-xs uppercase tracking-wider">Admin Mitra Katara</h4>
                      <p className={`text-[9px] font-medium mt-0.5 ${loadingRole === "admin_katara" ? "text-accent/80" : "text-gray-400"}`}>
                        Kemitraan Usaha, CSR & Sponsorship
                      </p>
                    </div>
                  </div>
                  <ArrowRight size={14} className="text-accent" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* REGISTRATION REDIRECT */}
        <div id="login-footer-promo" className="border-t border-gray-100 pt-6 text-center space-y-2">
          <p className="text-[10px] text-gray-400 font-bold">
            Belum terdaftar sebagai Alumni / Kader di SIAP IKA PMII?
          </p>
          <Link
            to="/daftar-anggota"
            className="inline-flex items-center gap-1.5 text-xs text-primary hover:text-accent font-extrabold transition-all hover:underline"
          >
            Daftarkan Diri Anda Sekarang <ArrowRight size={12} />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

