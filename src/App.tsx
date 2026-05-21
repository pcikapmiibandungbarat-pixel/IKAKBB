import { Routes, Route, Link, useLocation } from "react-router-dom";
import { useState, useEffect, ReactNode } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Publications from "./pages/Publications";
import MemberRegistration from "./pages/MemberRegistration";
import UMKM from "./pages/UMKM";
import MemberDashboard from "./pages/MemberDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import AlumniProfileModal from "./components/AlumniProfileModal";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

export default function App() {
  const location = useLocation();
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    // Show welcome popup only on the first visit to the home page in this session
    const hasSeenWelcome = sessionStorage.getItem("hasSeenWelcome");
    if (!hasSeenWelcome && location.pathname === "/") {
      setShowWelcome(true);
      sessionStorage.setItem("hasSeenWelcome", "true");
    }
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/profil/*" element={<PageWrapper><Profile /></PageWrapper>} />
            <Route path="/visi-misi-program/*" element={<PageWrapper><Profile /></PageWrapper>} />
            <Route path="/publikasi/*" element={<PageWrapper><Publications /></PageWrapper>} />
            <Route path="/daftar-anggota" element={<PageWrapper><MemberRegistration /></PageWrapper>} />
            <Route path="/produk-umkm/*" element={<PageWrapper><UMKM /></PageWrapper>} />
            <Route path="/siap" element={<PageWrapper><MemberDashboard /></PageWrapper>} />
            <Route path="/admin" element={<PageWrapper><AdminDashboard /></PageWrapper>} />
            <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />

      <AlumniProfileModal />

      <AnimatePresence>
        {showWelcome && (
          <WelcomePopup onClose={() => setShowWelcome(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function WelcomePopup({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[999] flex items-center justify-center p-4 md:p-8 bg-primary/40 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20, rotateX: 10 }}
        animate={{ scale: 1, y: 0, rotateX: 0 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        className="relative max-w-5xl w-full bg-white rounded-[2rem] md:rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,0.4)] overflow-hidden border border-white/20"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 md:top-8 md:right-8 z-50 w-10 h-10 md:w-14 md:h-14 bg-white/20 hover:bg-accent backdrop-blur-xl rounded-full flex items-center justify-center text-white hover:text-primary transition-all duration-300 shadow-xl"
        >
          <X size={24} />
        </button>

        <div className="relative aspect-[4/3] md:aspect-[1.414/1] w-full group">
          <img
            src="https://pcikapmiikbb.or.id/wp-content/uploads/2024/05/Banner-Launching-SIAP-IKA-PMII-KBB.png"
            alt="Welcome Banner"
            className="w-full h-full object-contain md:object-cover"
            onError={(e) => {
              // Fallback to the uploaded file if the URL fails or if we prefer local
              (e.target as HTMLImageElement).src = "/src/assets/images/welcome_banner.png";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
          
          <div className="absolute bottom-4 left-0 right-0 flex justify-center md:hidden">
            <button 
              onClick={onClose}
              className="bg-accent text-primary px-8 py-3 rounded-full font-bold text-sm shadow-xl"
            >
              Masuk ke Website
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
