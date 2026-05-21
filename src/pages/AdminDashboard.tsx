import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  Shield, 
  LayoutDashboard, 
  Users, 
  FileText, 
  CheckCircle, 
  XCircle, 
  BarChart3, 
  Settings, 
  MessageSquare, 
  Bell, 
  LogOut, 
  Search, 
  ShoppingBag, 
  Handshake, 
  Plus, 
  Trash2, 
  TrendingUp, 
  Package, 
  Clock, 
  Truck, 
  Coins, 
  ArrowRight,
  Sparkles,
  Award
} from "lucide-react";

export default function AdminDashboard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  // Set current selected admin fungsional based on query param '?role='
  // Default is 'siap'
  const currentRole = searchParams.get("role") || "siap";
  
  // Active side-menu tab for whichever admin role is selected
  const [activeTab, setActiveTab] = useState("overview");

  // ----------------------------------------------------
  // STATE DEFINITIONS FOR DYNAMIC INTERACTIONS
  // ----------------------------------------------------

  // 1. STATE FOR ADMIN SIAP (Keanggotaan)
  const [pendingApplicants, setPendingApplicants] = useState([
    { 
      id: 1, 
      name: "Nurul Hidayati, S.Pd", 
      gender: "Perempuan",
      pob: "Bandung Barat",
      dob: "12 Mei 1996",
      komisariat: "STAI Ez Muttaqien", 
      year: "MAPABA 2018", 
      loc: "Ngamprah",
      address: "Jl. Raya Ngamprah No. 45, KBB",
      prof: "Guru Honorer",
      phone: "08123445566",
      email: "nurul.h@gmail.com",
      lastEdu: "S1 Pendidikan Agama Islam",
      kaderisasi: { mapaba: 2018, pkd: 2020, pkl: null },
      orgs: ["PC IPPNU KBB", "Fatayat NU"],
      skills: ["Pedagogi", "Public Speaking", "Tahfidz"],
      img: "https://loremflickr.com/150/150/asian,woman,muslim?lock=10"
    },
    { 
      id: 2, 
      name: "Ahmad Fauzan", 
      gender: "Laki-laki",
      pob: "Cimahi",
      dob: "05 April 2000",
      komisariat: "Unjani Padalarang", 
      year: "PKD 2020", 
      loc: "Padalarang",
      address: "Komplek Perumahan Padalarang Indah B2",
      prof: "Mahasiswa Akhir",
      phone: "08123445577",
      email: "fauzan.a@gmail.com",
      lastEdu: "S1 Teknik Informatika (In Progress)",
      kaderisasi: { mapaba: 2019, pkd: 2020, pkl: null },
      orgs: ["Himpunan Mahasiswa TI", "Ansor Padalarang"],
      skills: ["Web Development", "UI/UX Design"],
      img: "https://loremflickr.com/150/150/asian,man,face?lock=20"
    },
    { 
      id: 3, 
      name: "Fatimah Azzahra", 
      gender: "Perempuan",
      pob: "Cipatat",
      dob: "20 Agustus 1999",
      komisariat: "IAI Cipatat", 
      year: "MAPABA 2021", 
      loc: "Cipatat",
      address: "Dusun Cipta Karya, RT 02 RW 05, Cipatat",
      prof: "Fresh Graduate",
      phone: "08123445588",
      email: "fatimah.z@gmail.com",
      lastEdu: "S1 Ekonomi Syariah",
      kaderisasi: { mapaba: 2021, pkd: null, pkl: null },
      orgs: ["KOPRI IAI Cipatat"],
      skills: ["Akuntansi", "Manajemen Keuangan"],
      img: "https://loremflickr.com/150/150/asian,woman,muslim?lock=30"
    },
    { 
      id: 4, 
      name: "M. Ridwan Kurniawan", 
      gender: "Laki-laki",
      pob: "Lembang",
      dob: "15 Januari 1997",
      komisariat: "STAI Lembang", 
      year: "PKD 2019", 
      loc: "Lembang",
      address: "Jl. Maribaya No. 12, Lembang",
      prof: "Wirausaha Muda",
      phone: "08123445599",
      email: "ridwan.k@gmail.com",
      lastEdu: "S1 Manajemen",
      kaderisasi: { mapaba: 2017, pkd: 2019, pkl: 2022 },
      orgs: ["BPC HIPMI KBB", "PC PMII Bandung"],
      skills: ["Business Development", "Networking"],
      img: "https://loremflickr.com/150/150/asian,man,face?lock=40"
    },
    { 
      id: 5, 
      name: "Siti Humairah", 
      gender: "Perempuan",
      pob: "Caringin",
      dob: "30 September 2001",
      komisariat: "Unpas Cipatat", 
      year: "MAPABA 2022", 
      loc: "Cisarua",
      address: "Perumahan Cisarua Asri Blok C-10",
      prof: "Admin Sosmed",
      phone: "08123445500",
      email: "siti.h@gmail.com",
      lastEdu: "SMA (Undergraduate Student)",
      kaderisasi: { mapaba: 2022, pkd: null, pkl: null },
      orgs: ["Ikatan Remaja Masjid"],
      skills: ["Copywriting", "Social Media Management"],
      img: "https://loremflickr.com/150/150/asian,woman,muslim?lock=50"
    }
  ]);

  const [verifiedTotal, setVerifiedTotal] = useState(1284);
  const [selectedApplicant, setSelectedApplicant] = useState<any | null>(null);
  const [verifyingId, setVerifyingId] = useState<number | null>(null);

  // Announcement state (to let Admin SIAP add bulletins)
  const [bulletins, setBulletins] = useState([
    { id: 1, title: "Launching Aplikasi Database SIAP Keanggotaan", date: "15 Mei 2026", author: "Bidang Organisasi" },
    { id: 2, title: "Musyawarah Cabang PC IKA PMII KBB Periode Baru", date: "10 Mei 2026", author: "Sekretariat Utama" }
  ]);
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("Sistem Admin");

  const addBulletin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const now = new Date();
    const dateFormatted = now.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
    setBulletins([
      { id: Date.now(), title: newTitle, date: dateFormatted, author: newAuthor },
      ...bulletins
    ]);
    setNewTitle("");
  };

  const handleVerify = (id: number) => {
    setVerifyingId(id);
    setTimeout(() => {
      setPendingApplicants(pendingApplicants.filter(app => app.id !== id));
      setVerifiedTotal(prev => prev + 1);
      setVerifyingId(null);
    }, 1200);
  };

  // ----------------------------------------------------
  // 2. STATE FOR ADMIN KAMARA (Koperasi & UMKM)
  const [productsQueue, setProductsQueue] = useState([
    { id: 101, name: "Madu Hutan Cihampelas", seller: "Ahsan Kamal (Alumni 2015)", category: "Kuliner", price: "Rp 85.000", status: "Tertunda", stock: 12 },
    { id: 102, name: "T-Shirt Pergerakan Premium", seller: "Rijal Syarif (Kader Cipatat)", category: "Fashion", price: "Rp 110.000", status: "Tertunda", stock: 50 },
    { id: 103, name: "Kopi Arabika Lembang KAMARA", seller: "Koperasi Unit III Lembang", category: "Kuliner", price: "Rp 45.000", status: "Disetujui", stock: 5 },
    { id: 104, name: "Jasa Pembuatan Website Koperasi", seller: "Al-Fatih Tech Ngamprah", category: "Jasa", price: "Mulai Rp 1.500.000", status: "Disetujui", stock: 99 }
  ]);

  const [ordersQueue, setOrdersQueue] = useState([
    { id: "KM-88219", customer: "Dr. Ahmad Wahyudin", date: "20 Mei 2026", items: "Kopi KAMARA (2x) + Madu Cihampelas (1x)", total: "Rp 155.000", method: "Transfer Bank", status: "Diproses" },
    { id: "KM-88220", customer: "Siti Sa'adah S.E", date: "19 Mei 2026", items: "T-Shirt Pergerakan Premium (1x)", total: "Rp 110.000", method: "QRIS KAMARA", status: "Dalam Pengiriman" },
    { id: "KM-88221", customer: "Kang Sandi Supyandi", date: "18 Mei 2026", items: "Beras Premium KAMARA 5kg", total: "Rp 72.000", method: "Bayar di Tempat", status: "Selesai" }
  ]);

  const [newProductName, setNewProductName] = useState("");
  const [newProductPrice, setNewProductPrice] = useState("");
  const [newProductSeller, setNewProductSeller] = useState("");

  const approveProduct = (id: number) => {
    setProductsQueue(productsQueue.map(p => p.id === id ? { ...p, status: "Disetujui" } : p));
  };

  const deleteProduct = (id: number) => {
    setProductsQueue(productsQueue.filter(p => p.id !== id));
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName || !newProductPrice) return;
    setProductsQueue([
      {
        id: Date.now(),
        name: newProductName,
        seller: newProductSeller || "Alumni Mitra",
        category: "Koperasi",
        price: "Rp " + Number(newProductPrice).toLocaleString("id-ID"),
        status: "Disetujui",
        stock: 25
      },
      ...productsQueue
    ]);
    setNewProductName("");
    setNewProductPrice("");
    setNewProductSeller("");
  };

  const updateOrderStatus = (id: string, newStatus: string) => {
    setOrdersQueue(ordersQueue.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  // ----------------------------------------------------
  // 3. STATE FOR ADMIN MITRA KATARA (Kemitraan & CSR)
  const [mitralist, setMitralist] = useState([
    { id: 201, name: "PT Semesta Makmur Raya", field: "Logistik & Pangan", sponsorTier: "Platinum", status: "Aktif", fundContribution: 50000000 },
    { id: 202, name: "Bank Jabar Banten (bjb) Padalarang", field: "Layanan Finansial", sponsorTier: "Gold", status: "Aktif", fundContribution: 30000000 },
    { id: 203, name: "Dinas Tenaga Kerja & Transmigrasi KBB", field: "Pemerintahan & Pelatihan", sponsorTier: "Strategic Partner", status: "Aktif", fundContribution: 0 },
    { id: 204, name: "CV Katara Mandiri Kreatif", field: "Percetakan & Ekspedisi", sponsorTier: "Silver", status: "Masa Penjajakan", fundContribution: 10000000 }
  ]);

  const [csrAllocations, setCsrAllocations] = useState([
    { id: 301, program: "Pelatihan Digital Marketing UMKM Alumni", date: "14 Mei 2026", cost: 12000000, recipient: "Lembaga Pengembangan Ekonomi Cabang" },
    { id: 302, program: "Bantuan Modal Usaha 5 Toko Kelontong Kader", date: "09 Mei 2026", cost: 25000000, recipient: "Koperasi KAMARA" },
    { id: 303, program: "Beasiswa Anak Kader Berprestasi", date: "05 Mei 2026", cost: 8000000, recipient: "Bidang Kemahasiswaan" }
  ]);

  // Calculations for Admin Mitra Katara Social Finance Ledger
  const totalCsrFundsReceived = mitralist.reduce((acc, m) => acc + m.fundContribution, 0);
  const totalCsrAllocated = csrAllocations.reduce((acc, c) => acc + c.cost, 0);
  const remainingCsrBalance = totalCsrFundsReceived - totalCsrAllocated;

  const [newMitraName, setNewMitraName] = useState("");
  const [newMitraField, setNewMitraField] = useState("");
  const [newMitraContribution, setNewMitraContribution] = useState("");
  const [newMitraTier, setNewMitraTier] = useState("Silver");

  const [newAllocProgram, setNewAllocProgram] = useState("");
  const [newAllocRecipient, setNewAllocRecipient] = useState("");
  const [newAllocCost, setNewAllocCost] = useState("");

  const handleAddMitra = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMitraName || !newMitraField) return;
    setMitralist([
      {
        id: Date.now(),
        name: newMitraName,
        field: newMitraField,
        sponsorTier: newMitraTier,
        status: "Aktif",
        fundContribution: Number(newMitraContribution) || 0
      },
      ...mitralist
    ]);
    setNewMitraName("");
    setNewMitraField("");
    setNewMitraContribution("");
  };

  const handleAddAllocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAllocProgram || !newAllocCost) return;
    setCsrAllocations([
      {
        id: Date.now(),
        program: newAllocProgram,
        recipient: newAllocRecipient || "Satgas Program Strategis",
        cost: Number(newAllocCost) || 0,
        date: "Hari Ini"
      },
      ...csrAllocations
    ]);
    setNewAllocProgram("");
    setNewAllocRecipient("");
    setNewAllocCost("");
  };

  const deleteMitra = (id: number) => {
    setMitralist(mitralist.filter(m => m.id !== id));
  };

  // Helper inside sidebar to reset index selection properly when switching roles
  const handleSwitchRole = (role: string) => {
    setSearchParams({ role });
    setActiveTab("overview");
  };

  // ----------------------------------------------------
  // BRAND COLOR STYLING AND GRAPHICAL SETUP FOR ROLES
  // ----------------------------------------------------
  const getBrandPalette = () => {
    switch (currentRole) {
      case "kamara":
        return {
          primaryBg: "bg-emerald-950",
          textColor: "text-emerald-400",
          accentColor: "border-emerald-600",
          accentHover: "hover:bg-emerald-500/10",
          cardAccent: "text-amber-500",
          sidebarText: "text-emerald-100",
          sidebarHover: "hover:bg-emerald-900/40",
          title: "Admin KAMARA",
          label: "Ekonomi & Koperasi",
          pillBg: "bg-emerald-500"
        };
      case "katara":
        return {
          primaryBg: "bg-indigo-950",
          textColor: "text-indigo-400",
          accentColor: "border-indigo-600",
          accentHover: "hover:bg-indigo-500/10",
          cardAccent: "text-emerald-500",
          sidebarText: "text-indigo-100",
          sidebarHover: "hover:bg-indigo-900/40",
          title: "Admin Mitra Katara",
          label: "Komunikasi & Kemitraan",
          pillBg: "bg-indigo-500"
        };
      case "siap":
      default:
        return {
          primaryBg: "bg-primary", // deep navy from global theme
          textColor: "text-accent", // signature golden yellow
          accentColor: "border-white/5",
          accentHover: "hover:bg-white/5",
          cardAccent: "text-accent",
          sidebarText: "text-surface/50",
          sidebarHover: "hover:bg-white/5",
          title: "Admin SIAP Console",
          label: "Basis Data & Keanggotaan",
          pillBg: "bg-accent"
        };
    }
  };

  const brand = getBrandPalette();

  return (
    <div className="flex min-h-[calc(100vh-80px)] bg-surface text-primary">
      
      {/* ---------------------------------------------------------------- */}
      {/* SIDEBAR NAVIGATION PANEL (ADAPTER DESIGN)                       */}
      {/* ---------------------------------------------------------------- */}
      <aside className={`w-80 ${brand.primaryBg} text-white flex flex-col relative overflow-hidden transition-all duration-500 shrink-0`}>
        
        {/* Ambient background decoration */}
        <div className="absolute inset-x-0 top-0 h-64 bg-white/5 blur-3xl pointer-events-none"></div>

        {/* Brand Header */}
        <div className="p-8 relative z-10 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 bg-accent rounded-[1.25rem] flex items-center justify-center text-primary shadow-xl shadow-accent/20`}>
              {currentRole === "siap" && <Shield size={26} />}
              {currentRole === "kamara" && <ShoppingBag size={26} />}
              {currentRole === "katara" && <Handshake size={26} />}
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-xl text-accent tracking-tighter leading-none">{brand.title}</span>
              <span className="text-[9px] font-bold text-white/55 uppercase tracking-wider mt-1.5">{brand.label}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Mode Switcher Pills (Top of Sidebar) */}
        <div className="px-6 py-4 border-b border-white/10 space-y-2 relative z-10">
          <p className="text-[9px] font-black tracking-[0.2em] text-white/40 uppercase">Pilih Portal Fungsional:</p>
          <div className="grid grid-cols-3 gap-1 bg-black/20 p-1 rounded-xl">
            <button 
              onClick={() => handleSwitchRole("siap")}
              className={`py-2 text-[9px] font-bold rounded-lg transition-all cursor-pointer text-center ${currentRole === "siap" ? "bg-accent text-primary shadow-sm" : "text-white/60 hover:text-white"}`}
            >
              SIAP
            </button>
            <button 
              onClick={() => handleSwitchRole("kamara")}
              className={`py-2 text-[9px] font-bold rounded-lg transition-all cursor-pointer text-center ${currentRole === "kamara" ? "bg-accent text-primary shadow-sm" : "text-white/60 hover:text-white"}`}
            >
              KAMARA
            </button>
            <button 
              onClick={() => handleSwitchRole("katara")}
              className={`py-2 text-[9px] font-bold rounded-lg transition-all cursor-pointer text-center ${currentRole === "katara" ? "bg-accent text-primary shadow-sm" : "text-white/60 hover:text-white"}`}
            >
              KATARA
            </button>
          </div>
        </div>

        {/* Role-adaptive sidebar menu items */}
        <nav className="flex-grow px-4 space-y-1.5 mt-6 relative z-10">
          
          {/* General Overview Tab */}
          <button
            onClick={() => setActiveTab("overview")}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-[1.25rem] text-xs font-black transition-all relative ${
              activeTab === "overview" ? "bg-accent text-primary shadow-lg" : "text-white/60 hover:bg-white/5"
            }`}
          >
            <LayoutDashboard size={20} className="shrink-0" />
            <span>RINGKASAN PORTAL</span>
            {activeTab === "overview" && (
              <motion.div layoutId="sidebarPill" className="absolute right-3 w-1.5 h-1.5 bg-primary rounded-full" />
            )}
          </button>

          {/* ----------------- SIAP CONSOLE TABS ----------------- */}
          {currentRole === "siap" && (
            <>
              <button
                onClick={() => setActiveTab("siap_verifikasi")}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-[1.25rem] text-xs font-black transition-all relative ${
                  activeTab === "siap_verifikasi" ? "bg-accent text-primary shadow-lg" : "text-white/60 hover:bg-white/5"
                }`}
              >
                <Users size={20} className="shrink-0" />
                <span>VERIFIKASI ANGGOTA</span>
                {pendingApplicants.length > 0 && (
                  <span className="ml-auto bg-red-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">{pendingApplicants.length}</span>
                )}
                {activeTab === "siap_verifikasi" && (
                  <motion.div layoutId="sidebarPill" className="absolute right-3 w-1.5 h-1.5 bg-primary rounded-full" />
                )}
              </button>

              <button
                onClick={() => setActiveTab("siap_announcements")}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-[1.25rem] text-xs font-black transition-all relative ${
                  activeTab === "siap_announcements" ? "bg-accent text-primary shadow-lg" : "text-white/60 hover:bg-white/5"
                }`}
              >
                <FileText size={20} className="shrink-0" />
                <span>PENGUMUMAN & WARTA</span>
                {activeTab === "siap_announcements" && (
                  <motion.div layoutId="sidebarPill" className="absolute right-3 w-1.5 h-1.5 bg-primary rounded-full" />
                )}
              </button>

              <button
                onClick={() => setActiveTab("siap_kta_issue")}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-[1.25rem] text-xs font-black transition-all relative ${
                  activeTab === "siap_kta_issue" ? "bg-accent text-primary shadow-lg" : "text-white/60 hover:bg-white/5"
                }`}
              >
                <Award size={20} className="shrink-0" />
                <span>GENERATOR KTA DIGITAL</span>
                {activeTab === "siap_kta_issue" && (
                  <motion.div layoutId="sidebarPill" className="absolute right-3 w-1.5 h-1.5 bg-primary rounded-full" />
                )}
              </button>
            </>
          )}

          {/* ----------------- KAMARA CONSOLE TABS ----------------- */}
          {currentRole === "kamara" && (
            <>
              <button
                onClick={() => setActiveTab("kamara_products")}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-[1.25rem] text-xs font-black transition-all relative ${
                  activeTab === "kamara_products" ? "bg-accent text-primary shadow-lg" : "text-white/60 hover:bg-white/5"
                }`}
              >
                <Package size={20} className="shrink-0" />
                <span>PRODUK & UMKM ALUMNI</span>
                {activeTab === "kamara_products" && (
                  <motion.div layoutId="sidebarPill" className="absolute right-3 w-1.5 h-1.5 bg-primary rounded-full" />
                )}
              </button>

              <button
                onClick={() => setActiveTab("kamara_orders")}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-[1.25rem] text-xs font-black transition-all relative ${
                  activeTab === "kamara_orders" ? "bg-accent text-primary shadow-lg" : "text-white/60 hover:bg-white/5"
                }`}
              >
                <TrendingUp size={20} className="shrink-0" />
                <span>PESANAN & CHECKOUT</span>
                {ordersQueue.filter(o => o.status === "Diproses").length > 0 && (
                  <span className="ml-auto bg-amber-500 text-primary text-[9px] font-bold px-2 py-0.5 rounded-full">
                    {ordersQueue.filter(o => o.status === "Diproses").length}
                  </span>
                )}
                {activeTab === "kamara_orders" && (
                  <motion.div layoutId="sidebarPill" className="absolute right-3 w-1.5 h-1.5 bg-primary rounded-full" />
                )}
              </button>
            </>
          )}

          {/* ----------------- MITRA KATARA CONSOLE TABS ----------------- */}
          {currentRole === "katara" && (
            <>
              <button
                onClick={() => setActiveTab("katara_alliances")}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-[1.25rem] text-xs font-black transition-all relative ${
                  activeTab === "katara_alliances" ? "bg-accent text-primary shadow-lg" : "text-white/60 hover:bg-white/5"
                }`}
              >
                <Handshake size={20} className="shrink-0" />
                <span>DAFTAR MITRA & SPONSOR</span>
                {activeTab === "katara_alliances" && (
                  <motion.div layoutId="sidebarPill" className="absolute right-3 w-1.5 h-1.5 bg-primary rounded-full" />
                )}
              </button>

              <button
                onClick={() => setActiveTab("katara_finance")}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-[1.25rem] text-xs font-black transition-all relative ${
                  activeTab === "katara_finance" ? "bg-accent text-primary shadow-lg" : "text-white/60 hover:bg-white/5"
                }`}
              >
                <Coins size={20} className="shrink-0" />
                <span>KAS SOSIAL & CSR</span>
                {activeTab === "katara_finance" && (
                  <motion.div layoutId="sidebarPill" className="absolute right-3 w-1.5 h-1.5 bg-primary rounded-full" />
                )}
              </button>
            </>
          )}
        </nav>

        {/* Back and exit */}
        <div className="p-6 border-t border-white/10 relative z-10 space-y-3">
          <Link 
            to="/login"
            className="w-full flex items-center gap-4 px-5 py-4 rounded-[1.25rem] text-xs font-extrabold text-red-100 hover:bg-red-500/15 transition-all bg-white/5"
          >
            <LogOut size={20} className="shrink-0" />
            <span>GANTI USER PORTAL</span>
          </Link>
        </div>
      </aside>

      {/* ---------------------------------------------------------------- */}
      {/* MAIN CONTENT AREA                                                */}
      {/* ---------------------------------------------------------------- */}
      <main className="flex-grow p-12 overflow-y-auto max-h-screen">
        <div className="max-w-6xl mx-auto space-y-12">
          
          {/* Header section with brand contextual display */}
          <header className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-gray-100 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 text-[9px] font-black uppercase text-accent bg-primary rounded-full tracking-widest`}>
                  {brand.label}
                </span>
                <span className="text-gray-300 font-bold">/</span>
                <span className="text-xs text-gray-400 capitalize font-medium">Modul {activeTab.replace("_", " ")}</span>
              </div>
              
              <h2 className="text-4xl font-display font-bold text-primary italic leading-tight capitalize">
                {currentRole === "siap" && "Manajemen Keanggotaan SIAP"}
                {currentRole === "kamara" && "Koperasi Swalayan KAMARA"}
                {currentRole === "katara" && "Kemitraan Katara & Kas CSR"}
              </h2>
              <p className="text-gray-400 text-sm font-medium">
                {currentRole === "siap" && "Validasi calon database, manajemen KTA digital, dan warta alumni PC IKA PMII Bandung Barat."}
                {currentRole === "kamara" && "Kelola kurasi produk kader, verifikasi nota pemesanan multi-item, dan fasilitasi retail KAMARA Mart."}
                {currentRole === "katara" && "Kelola aliansi sponsor eksternal kerja sama korporasi PC IKA PMII KBB, pendanaan mitra, dan pencatatan CSR terarah."}
              </p>
            </div>

            <div className="flex gap-4 items-center bg-white p-2.5 rounded-2xl border border-gray-100 shadow-xl max-w-sm shrink-0">
              <button className="w-12 h-12 bg-surface rounded-xl flex items-center justify-center text-gray-400 hover:text-primary transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center gap-3 pr-4">
                <div className="w-12 h-12 rounded-xl bg-accent text-primary flex items-center justify-center font-black text-sm shadow-inner uppercase">
                  {currentRole.substring(0, 3)}
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-sans font-black text-xs uppercase leading-none text-primary">ADMIN {currentRole.toUpperCase()}</span>
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-none mt-1">Status: Master</span>
                </div>
              </div>
            </div>
          </header>

          <AnimatePresence mode="wait">
            
            {/* ------------------------------------------------------------- */}
            {/* 1. GENERAL OVERVIEWS PER FUNGSIONAL ROLE                      */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "overview" && (
              <motion.div 
                key={`${currentRole}-overview`}
                initial={{ opacity: 0, x: 20 }} 
                animate={{ opacity: 1, x: 0 }} 
                exit={{ opacity: -20 }}
                className="space-y-12"
              >
                {/* Visual Banner */}
                <div className={`${brand.primaryBg} rounded-[3rem] p-10 md:p-12 text-white relative overflow-hidden shadow-2xl`}>
                  <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
                  <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none hidden md:block">
                    {currentRole === "siap" && <Shield size={250} />}
                    {currentRole === "kamara" && <ShoppingBag size={250} />}
                    {currentRole === "katara" && <Handshake size={250} />}
                  </div>
                  
                  <div className="relative z-10 max-w-xl space-y-4">
                    <span className="inline-flex py-1.5 px-4 bg-white/10 rounded-full text-[10px] tracking-widest uppercase font-black text-accent backdrop-blur-sm">
                      KONSOL FUNGSIONAL AKTIF
                    </span>
                    <h3 className="text-3xl font-display font-black leading-tight italic">
                      {currentRole === "siap" && "Selamat Datang di Hub Kendali Keanggotaan SIAP"}
                      {currentRole === "kamara" && "Selamat Datang di Pengendalian Niaga Koperasi KAMARA"}
                      {currentRole === "katara" && "Selamat Datang di Sentra Aliansi Mitra Katara"}
                    </h3>
                    <p className="text-xs text-white/85 leading-relaxed font-sans font-medium">
                      Sistem integrasi ini mempermudah Anda melakukan tata kelola yang transparan, instan, dan terdokumentasi rapi untuk kemajuan kader-alumni se-Bandung Barat.
                    </p>
                  </div>
                </div>

                {/* Ringkasan Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {currentRole === "siap" && (
                    <>
                      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl space-y-4">
                        <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center">
                          <Users size={22} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Terverifikasi</p>
                          <h4 className="text-3xl font-display font-black text-primary mt-1">{verifiedTotal} <span className="text-xs font-semibold text-gray-400">Anggota</span></h4>
                        </div>
                      </div>

                      <button 
                        onClick={() => setActiveTab("siap_verifikasi")}
                        className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl text-left hover:scale-[1.02] transition-all space-y-4 group cursor-pointer"
                      >
                        <div className="w-12 h-12 bg-accent/20 text-primary rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-accent transition-colors">
                          <Shield size={22} />
                        </div>
                        <div className="flex justify-between items-end">
                          <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Menunggu Validasi</p>
                            <h4 className="text-3xl font-display font-black text-primary mt-1">{pendingApplicants.length} <span className="text-xs font-semibold text-gray-400">Calon</span></h4>
                          </div>
                          <span className="text-accent group-hover:translate-x-2 transition-transform">&rarr;</span>
                        </div>
                      </button>

                      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl space-y-4">
                        <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center">
                          <FileText size={22} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Warta Aktif</p>
                          <h4 className="text-3xl font-display font-black text-primary mt-1">{bulletins.length} <span className="text-xs font-semibold text-gray-400">Rilis</span></h4>
                        </div>
                      </div>
                    </>
                  )}

                  {currentRole === "kamara" && (
                    <>
                      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl space-y-4">
                        <div className="w-12 h-12 bg-emerald-500/10 text-emerald-600 rounded-xl flex items-center justify-center">
                          <Package size={22} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Etalase Produk</p>
                          <h4 className="text-3xl font-display font-black text-primary mt-1">
                            {productsQueue.length} <span className="text-xs font-semibold text-gray-400">Item Terdaftar</span>
                          </h4>
                        </div>
                      </div>

                      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl space-y-4">
                        <div className="w-12 h-12 bg-amber-500/10 text-amber-500 rounded-xl flex items-center justify-center">
                          <TrendingUp size={22} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Antrean Pesanan</p>
                          <h4 className="text-3xl font-display font-black text-primary mt-1 text-amber-600">
                            {ordersQueue.filter(o => o.status === "Diproses").length} <span className="text-xs font-semibold text-gray-400">Pesanan</span>
                          </h4>
                        </div>
                      </div>

                      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl space-y-4">
                        <div className="w-12 h-12 bg-emerald-500/10 text-emerald-600 rounded-xl flex items-center justify-center">
                          <Clock size={22} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Gudang Koperasi</p>
                          <h4 className="text-3xl font-display font-black text-primary mt-1">
                            {productsQueue.filter(p => p.stock <= 5).length} <span className="text-xs font-semibold text-red-500">Stok Kritis (&le;5)</span>
                          </h4>
                        </div>
                      </div>
                    </>
                  )}

                  {currentRole === "katara" && (
                    <>
                      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl space-y-4">
                        <div className="w-12 h-12 bg-indigo-500/10 text-indigo-600 rounded-xl flex items-center justify-center">
                          <Handshake size={22} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Mitra Korporasi</p>
                          <h4 className="text-3xl font-display font-black text-primary mt-1">
                            {mitralist.length} <span className="text-xs font-semibold text-gray-400 text-primary">Alliansi</span>
                          </h4>
                        </div>
                      </div>

                      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl space-y-4">
                        <div className="w-12 h-12 bg-emerald-500/10 text-emerald-600 rounded-xl flex items-center justify-center">
                          <Coins size={22} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Kas CSR Masuk</p>
                          <h4 className="text-[20px] font-display font-black text-emerald-600 mt-2">
                            Rp {totalCsrFundsReceived.toLocaleString("id-ID")}
                          </h4>
                        </div>
                      </div>

                      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl space-y-4">
                        <div className="w-12 h-12 bg-indigo-500/10 text-indigo-600 rounded-xl flex items-center justify-center">
                          <Plus size={22} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Dana Sisa Alokasi</p>
                          <h4 className="text-[20px] font-display font-black text-indigo-600 mt-2">
                            Rp {remainingCsrBalance.toLocaleString("id-ID")}
                          </h4>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* ----------------------------------------------------------- */}
                {/* CONTEXTUAL QUICK TABLES CAROUSEL                            */}
                {/* ----------------------------------------------------------- */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-4">
                  
                  {/* Left Column depending on role */}
                  <div className="lg:col-span-2 bg-white rounded-[3rem] border border-gray-100 shadow-2xl overflow-hidden">
                    <div className="p-10 border-b border-gray-50 flex items-center justify-between bg-primary/5">
                      <h3 className="text-xl font-display font-black text-primary italic">
                        {currentRole === "siap" && "Antrean Validasi Akun"}
                        {currentRole === "kamara" && "Status Pemesanan Ritel Terbaru"}
                        {currentRole === "katara" && "List Alliansi Kemitraan Aktif"}
                      </h3>
                      <button 
                        onClick={() => {
                          if (currentRole === "siap") setActiveTab("siap_verifikasi");
                          if (currentRole === "kamara") setActiveTab("kamara_orders");
                          if (currentRole === "katara") setActiveTab("katara_alliances");
                        }} 
                        className="text-[10px] font-black uppercase text-accent bg-primary px-4 py-2 rounded-full"
                      >
                        Kelola Semua &rarr;
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      {currentRole === "siap" && (
                        <table className="w-full text-left">
                          <thead>
                            <tr className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] bg-surface/50">
                              <th className="px-8 py-5">Pemohon</th>
                              <th className="px-8 py-5">Komisariat</th>
                              <th className="px-8 py-5 text-right">Aksi</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-55">
                            {pendingApplicants.slice(0, 3).map((applicant) => (
                              <tr key={applicant.id} className="hover:bg-surface/50 transition-colors group cursor-pointer" onClick={() => setSelectedApplicant(applicant)}>
                                <td className="px-8 py-5">
                                  <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl overflow-hidden border border-gray-100 scale-95 group-hover:scale-100 transition-all">
                                      <img src={applicant.img} className="w-full h-full object-cover" alt={applicant.name} referrerPolicy="no-referrer" />
                                    </div>
                                    <div className="flex flex-col">
                                      <span className="font-extrabold text-primary text-xs">{applicant.name}</span>
                                      <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">{applicant.year}</span>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-8 py-5">
                                  <span className="text-xs font-bold text-gray-600">{applicant.komisariat}</span>
                                </td>
                                <td className="px-8 py-5 text-right space-x-2">
                                  <button 
                                    onClick={(e) => { e.stopPropagation(); setSelectedApplicant(applicant); }}
                                    className="bg-primary/5 text-primary text-[9px] font-black py-1.5 px-4 rounded-lg hover:bg-accent hover:text-primary transition-all"
                                  >
                                    Cek
                                  </button>
                                  <button 
                                    onClick={(e) => { e.stopPropagation(); handleVerify(applicant.id); }}
                                    className="bg-primary text-accent text-[9px] font-black py-1.5 px-4 rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-md"
                                  >
                                    Valid
                                  </button>
                                </td>
                              </tr>
                            ))}
                            {pendingApplicants.length === 0 && (
                              <tr>
                                <td colSpan={3} className="text-center py-10 text-gray-400 text-xs font-bold font-sans">
                                  Woohoo! Tidak ada antrean validasi baru.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      )}

                      {currentRole === "kamara" && (
                        <table className="w-full text-left">
                          <thead>
                            <tr className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] bg-surface/50">
                              <th className="px-8 py-5">Order ID</th>
                              <th className="px-8 py-5">Pemesan</th>
                              <th className="px-8 py-5">Nilai Transaksi</th>
                              <th className="px-8 py-5 text-right">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-55">
                            {ordersQueue.map((o) => (
                              <tr key={o.id} className="hover:bg-surface/50 transition-colors">
                                <td className="px-8 py-5 font-mono text-xs font-bold text-gray-700">{o.id}</td>
                                <td className="px-8 py-5">
                                  <div className="flex flex-col">
                                    <span className="font-extrabold text-primary text-xs">{o.customer}</span>
                                    <span className="text-[9px] text-gray-400 font-bold leading-none mt-1">{o.items}</span>
                                  </div>
                                </td>
                                <td className="px-8 py-5 font-sans font-black text-xs text-primary">{o.total}</td>
                                <td className="px-8 py-5 text-right">
                                  <span className={`inline-block py-1 px-3 text-[9px] font-black uppercase rounded-full ${
                                    o.status === "Selesai" ? "bg-emerald-100 text-emerald-800" :
                                    o.status === "Dalam Pengiriman" ? "bg-indigo-100 text-indigo-800" :
                                    "bg-amber-100 text-amber-800"
                                  }`}>
                                    {o.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}

                      {currentRole === "katara" && (
                        <table className="w-full text-left">
                          <thead>
                            <tr className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] bg-surface/50">
                              <th className="px-8 py-5">Nama Perusahaan</th>
                              <th className="px-8 py-5">Sektor Industri</th>
                              <th className="px-8 py-5">Format Tier</th>
                              <th className="px-8 py-5 text-right">Fund Value</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-55">
                            {mitralist.map((m) => (
                              <tr key={m.id} className="hover:bg-surface/50 transition-colors">
                                <td className="px-8 py-5 font-extrabold text-primary text-xs">{m.name}</td>
                                <td className="px-8 py-5 text-xs text-gray-500 font-medium">{m.field}</td>
                                <td className="px-8 py-5">
                                  <span className="font-semibold text-[10px] text-primary">{m.sponsorTier}</span>
                                </td>
                                <td className="px-8 py-5 text-right text-xs font-black font-sans text-emerald-600">
                                  Rp {m.fundContribution.toLocaleString("id-ID")}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  </div>

                  {/* Right Column depending on role */}
                  <div className="space-y-8">
                    {/* SIAP Side Info */}
                    {currentRole === "siap" && (
                      <div className="bg-primary p-8 rounded-[2.5rem] text-accent space-y-6 relative overflow-hidden shadow-2xl">
                        <div className="absolute inset-x-0 bottom-0 h-32 bg-accent/5 blur-3xl rounded-full"></div>
                        <h4 className="text-lg font-display font-black italic text-white">Statistik Wilayah KBB</h4>
                        <div className="space-y-3 relative z-10 text-white/95">
                          <div className="flex justify-between items-center text-xs pb-2 border-b border-white/5">
                            <span className="opacity-80">Padalarang</span>
                            <span className="font-black text-accent font-sans">345 Anggota</span>
                          </div>
                          <div className="flex justify-between items-center text-xs pb-2 border-b border-white/5">
                            <span className="opacity-80">Ngamprah (Sentra)</span>
                            <span className="font-black text-accent font-sans">412 Anggota</span>
                          </div>
                          <div className="flex justify-between items-center text-xs pb-2 border-b border-white/5">
                            <span className="opacity-80">Lembang</span>
                            <span className="font-black text-accent font-sans">289 Anggota</span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="opacity-80">Cipatat & Lainnya</span>
                            <span className="font-black text-accent font-sans">238 Anggota</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* KAMARA Side Info */}
                    {currentRole === "kamara" && (
                      <div className="bg-emerald-950 p-8 rounded-[2.5rem] text-emerald-100 space-y-6 relative overflow-hidden shadow-2xl">
                        <div className="absolute inset-x-0 bottom-0 h-32 bg-white/5 blur-3xl"></div>
                        <h4 className="text-lg font-display font-black italic text-accent">Suplier Koperasi Teraktif</h4>
                        <div className="space-y-3 relative z-10 text-white/95">
                          <div className="flex justify-between items-center text-xs pb-2 border-b border-emerald-900">
                            <span className="opacity-80">Ritel KAMARA Padalarang</span>
                            <span className="font-sans font-extrabold text-accent">140 Pasokan/Bulan</span>
                          </div>
                          <div className="flex justify-between items-center text-xs pb-2 border-b border-emerald-900">
                            <span className="opacity-80">Mitra Pertanian Lembang</span>
                            <span className="font-sans font-extrabold text-accent">90 Pasokan/Bulan</span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="opacity-80">UMK Kreatif Cihampelas</span>
                            <span className="font-sans font-extrabold text-accent">55 Pasokan/Bulan</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* KATARA Side Info */}
                    {currentRole === "katara" && (
                      <div className="bg-indigo-950 p-8 rounded-[2.5rem] text-indigo-100 space-y-6 relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-2xl"></div>
                        <h4 className="text-lg font-display font-black italic text-accent">Agenda Katara CSR Kerja</h4>
                        <div className="space-y-4 text-xs font-medium">
                          <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                            <p className="text-accent font-black text-[9px] uppercase tracking-wider mb-1">Status Terkini</p>
                            <p className="text-white">Alokasi Beasiswa 100% Rampung disalurkan.</p>
                          </div>
                          <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                            <p className="text-accent font-black text-[9px] uppercase tracking-wider mb-1">Agenda Terdekat</p>
                            <p className="text-white">Pelatihan Digital Marketing UMKM Lanjutan diselenggarakan Juli 2026.</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="bg-amber-400 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-all cursor-pointer">
                      <h4 className="text-2xl font-display font-bold text-primary italic leading-tight">Database <br/>Encrypted</h4>
                      <p className="text-[10px] text-primary/75 mt-2 font-bold uppercase tracking-wider">Keamanan & AD/ART Terpantau</p>
                      <div className="mt-6 flex items-end justify-between">
                        <div className="w-12 h-12 bg-primary text-accent rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <CheckCircle size={24} />
                        </div>
                        <p className="text-[10px] font-black text-primary uppercase tracking-widest font-mono">SERVER 3000</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* 2. ADMIN SIAP SUB PAGES                                       */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "siap_verifikasi" && currentRole === "siap" && (
              <motion.div 
                key="siap_verifikasi_page"
                initial={{ opacity: 0, x: 20 }} 
                animate={{ opacity: 1, x: 0 }} 
                exit={{ opacity: -20 }}
                className="space-y-8"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-3xl border border-gray-100 shadow-xl">
                  <div className="space-y-1">
                    <h3 className="text-xl font-display font-black text-primary leading-none">Verifikasi Keanggotaan Terpadu</h3>
                    <p className="text-xs text-gray-400 font-medium font-sans">Lakukan kurasi berkas form isian kader berdasarkan validitas Komisariat.</p>
                  </div>
                  <div className="relative w-full md:w-80">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input 
                      type="text" 
                      placeholder="Cari nama calon pendaftar..." 
                      className="w-full pl-12 pr-4 py-3 bg-surface border border-gray-150 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {pendingApplicants.map((applicant) => (
                    <motion.div 
                      key={applicant.id}
                      whileHover={{ y: -6 }}
                      className="bg-white rounded-[2rem] border border-gray-100 shadow-xl overflow-hidden flex flex-col group"
                    >
                      <div className="p-8 space-y-6 flex-grow">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-xl overflow-hidden shadow-inner border border-gray-100 shrink-0">
                            <img src={applicant.img} className="w-full h-full object-cover" alt={applicant.name} referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <h4 className="font-extrabold text-primary text-sm group-hover:text-accent transition-colors">{applicant.name}</h4>
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{applicant.year}</span>
                          </div>
                        </div>

                        <div className="space-y-2 text-xs font-bold text-gray-600">
                          <div className="flex justify-between p-2.5 bg-surface rounded-xl">
                            <span className="text-[9px] text-gray-400 uppercase tracking-widest">Kecamatan</span>
                            <span>{applicant.loc}</span>
                          </div>
                          <div className="flex justify-between p-2.5 bg-surface rounded-xl">
                            <span className="text-[9px] text-gray-400 uppercase tracking-widest">Komisariat</span>
                            <span className="truncate max-w-[150px]">{applicant.komisariat}</span>
                          </div>
                          <div className="flex justify-between p-2.5 bg-surface rounded-xl">
                            <span className="text-[9px] text-gray-400 uppercase tracking-widest">Profesi</span>
                            <span>{applicant.prof}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-surface/40 border-t border-gray-50 flex gap-2">
                        <button 
                          onClick={() => setSelectedApplicant(applicant)}
                          className="flex-grow py-3 bg-white border border-gray-100 text-primary text-[10px] font-black uppercase rounded-xl hover:bg-primary hover:text-white transition-all shadow-sm cursor-pointer"
                        >
                          Cek Berkas
                        </button>
                        <button 
                          onClick={() => handleVerify(applicant.id)}
                          disabled={verifyingId === applicant.id}
                          className="flex-grow py-3 bg-primary text-accent text-[10px] font-black uppercase rounded-xl hover:brightness-110 active:scale-95 transition-all shadow-md cursor-pointer"
                        >
                          {verifyingId === applicant.id ? "Proses..." : "Lulus Valid"}
                        </button>
                      </div>
                    </motion.div>
                  ))}
                  {pendingApplicants.length === 0 && (
                    <div className="col-span-full bg-white rounded-[3rem] p-16 text-center shadow-lg border border-gray-100">
                      <p className="text-gray-400 text-sm font-bold font-sans">Semua calon pendaftar sudah diverifikasi secara menyeluruh!</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === "siap_announcements" && currentRole === "siap" && (
              <motion.div 
                key="siap_announcements_page"
                initial={{ opacity: 0, x: 20 }} 
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: -20 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                  
                  {/* Create announcement Form */}
                  <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-2xl h-fit space-y-6">
                    <div className="space-y-1">
                      <h3 className="text-xl font-display font-black italic text-primary leading-tight">Buat Pengumuman Baru</h3>
                      <p className="text-xs text-gray-400 font-medium">Pengumuman terbit otomatis di portal rilis berita alumni.</p>
                    </div>

                    <form onSubmit={addBulletin} className="space-y-4">
                      <div className="space-y-1.5 text-left">
                        <label className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Judul Warta</label>
                        <input 
                          type="text"
                          required
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          placeholder="Masukkan judul pengumuman..."
                          className="w-full px-4 py-3 border border-gray-150 rounded-xl text-xs font-medium focus:ring-2 focus:ring-accent/20"
                        />
                      </div>

                      <div className="space-y-1.5 text-left">
                        <label className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Penulis / Bidang</label>
                        <input 
                          type="text"
                          required
                          value={newAuthor}
                          onChange={(e) => setNewAuthor(e.target.value)}
                          placeholder="Contoh: Bidang Ekonomi Ritel"
                          className="w-full px-4 py-3 border border-gray-150 rounded-xl text-xs font-medium focus:ring-2 focus:ring-accent/20"
                        />
                      </div>

                      <button 
                        type="submit" 
                        className="w-full py-4 bg-primary text-accent text-xs font-black uppercase rounded-2xl shadow-lg hover:brightness-105 active:scale-95 transition-all cursor-pointer"
                      >
                        Terbitkan Berita &rarr;
                      </button>
                    </form>
                  </div>

                  {/* List of active board news */}
                  <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-2xl space-y-8">
                    <div>
                      <h3 className="text-xl font-display font-black italic text-primary">Rilis Pengumuman & Berita Berjalan</h3>
                      <p className="text-xs text-gray-400 font-medium mt-1">Dapat dihapus atau diedit apabila terdapat kesalahan naskah.</p>
                    </div>

                    <div className="space-y-4">
                      {bulletins.map((b) => (
                        <div key={b.id} className="p-5 bg-surface/50 rounded-2xl border border-gray-55 flex items-center justify-between group">
                          <div className="space-y-1">
                            <h4 className="font-extrabold text-primary text-sm leading-snug">{b.title}</h4>
                            <div className="flex gap-4 text-[9px] text-gray-400 font-bold uppercase font-mono">
                              <span>Tanggal: {b.date}</span>
                              <span>Oleh: {b.author}</span>
                            </div>
                          </div>
                          <button 
                            onClick={() => setBulletins(bulletins.filter(item => item.id !== b.id))}
                            className="bg-red-50 text-red-500 hover:bg-red-500 hover:text-white p-2.5 rounded-lg transition-colors cursor-pointer"
                            title="Hapus Rilis"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {activeTab === "siap_kta_issue" && currentRole === "siap" && (
              <motion.div 
                key="siap_kta_issue_page"
                initial={{ opacity: 0, x: 20 }} 
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: -20 }}
                className="space-y-8"
              >
                <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-2xl max-w-2xl mx-auto space-y-8 text-center">
                  <div className="space-y-2">
                    <Award size={48} className="text-accent mx-auto animate-bounce" />
                    <h3 className="text-2xl font-display font-black italic text-primary leading-tight">Grup Generator KTA Digital Kehormatan</h3>
                    <p className="text-xs text-gray-400 font-sans font-medium">Format KTA resmi digital berbasis AD/ART IKA PMII Nasional bermutu premium.</p>
                  </div>

                  {/* KTA Mock render */}
                  <div className="aspect-[1.58/1] w-full max-w-md mx-auto bg-primary text-white p-6 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden text-left flex flex-col justify-between">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-2xl"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/5 rounded-full blur-xl"></div>
                    
                    <div className="flex justify-between items-center z-10">
                      <div className="flex items-center gap-2">
                        <img src="/src/assets/images/ikapmii_logo_1779110086503.png" alt="Logo" className="w-10 h-10 object-contain" />
                        <div className="flex flex-col">
                          <span className="font-sans font-black text-xs text-accent">PC IKA PMII</span>
                          <span className="text-[7px] text-white/70 font-semibold uppercase leading-none tracking-wider">Bandung Barat</span>
                        </div>
                      </div>
                      <span className="text-[8px] font-black font-mono bg-accent text-primary px-2.5 py-1 rounded-md">KADER UTAMA</span>
                    </div>

                    <div className="space-y-1.5 z-10 pt-4">
                      <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest leading-none">NAMA ALUMNI</p>
                      <p className="text-base font-display font-black leading-tight text-accent">DR. AHMAD WAHYUDIN, M.AG</p>
                      <div className="flex gap-6 mt-1.5">
                        <div>
                          <p className="text-[7px] font-bold text-gray-400 uppercase">KOMISARIAT</p>
                          <p className="text-[9px] font-bold">STAI Ez Muttaqien</p>
                        </div>
                        <div>
                          <p className="text-[7px] font-bold text-gray-400 uppercase">WILAYAH</p>
                          <p className="text-[9px] font-bold">Ngamprah, KBB</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between items-end z-10 border-t border-white/10 pt-3">
                      <p className="text-[8px] font-semibold text-white/55">E-ID: PMII-KBB-2026-9021</p>
                      <span className="text-[8px] font-black text-accent bg-white/10 px-2 py-0.5 rounded-full italic font-serif">KTA Aktif</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-400 font-sans font-medium">Format KTA di atas diterbitkan otomatis bagi setiap Calon Anggota baru yang Anda Luluskan di menu <strong>Verifikasi Anggota</strong>.</p>
                </div>
              </motion.div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* 3. ADMIN KAMARA SUB PAGES                                     */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "kamara_products" && currentRole === "kamara" && (
              <motion.div 
                key="kamara_products_page"
                initial={{ opacity: 0, x: 20 }} 
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: -20 }}
                className="space-y-12"
              >
                {/* Product Add & Overview */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                  
                  {/* Form to submit direct product lists */}
                  <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-2xl h-fit space-y-6">
                    <div className="space-y-1">
                      <h3 className="text-xl font-display font-black italic text-primary">Tambahkan Produk Mitra</h3>
                      <p className="text-xs text-gray-400 font-semibold font-sans">Tambah katalog fisik retail KAMARA Mart secepat kilat.</p>
                    </div>

                    <form onSubmit={handleCreateProduct} className="space-y-4">
                      <div className="space-y-1 text-left">
                        <label className="text-[9px] font-bold uppercase text-gray-400 tracking-wider">Nama Produk</label>
                        <input 
                          type="text"
                          required
                          value={newProductName}
                          onChange={(e) => setNewProductName(e.target.value)}
                          placeholder="Masukkan nama produk..."
                          className="w-full px-4 py-3 border border-gray-150 rounded-xl text-xs focus:ring-2 focus:ring-accent/20"
                        />
                      </div>

                      <div className="space-y-1 text-left">
                        <label className="text-[9px] font-bold uppercase text-gray-400 tracking-wider">Nama Penyedia / Alumni</label>
                        <input 
                          type="text"
                          value={newProductSeller}
                          onChange={(e) => setNewProductSeller(e.target.value)}
                          placeholder="Contoh: Faris Al-Fatih"
                          className="w-full px-4 py-3 border border-gray-150 rounded-xl text-xs focus:ring-2 focus:ring-accent/20"
                        />
                      </div>

                      <div className="space-y-1 text-left">
                        <label className="text-[9px] font-bold uppercase text-gray-400 tracking-wider">Harga (Rupiah)</label>
                        <input 
                          type="number"
                          required
                          value={newProductPrice}
                          onChange={(e) => setNewProductPrice(e.target.value)}
                          placeholder="Masukkan nominal angka (e.g. 50000)"
                          className="w-full px-4 py-3 border border-gray-150 rounded-xl text-xs focus:ring-2 focus:ring-accent/20"
                        />
                      </div>

                      <button 
                        type="submit"
                        className="w-full py-4 bg-primary text-accent text-xs font-black uppercase rounded-2xl hover:brightness-110 shadow-lg cursor-pointer transition-all active:scale-95"
                      >
                        Publish ke Ritel &rarr;
                      </button>
                    </form>
                  </div>

                  {/* Curated list of waiting product items */}
                  <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-2xl space-y-8">
                    <div>
                      <h3 className="text-xl font-display font-black italic text-primary">Katalog & Persetujuan UMKM Alumni</h3>
                      <p className="text-xs text-gray-400 font-medium leading-relaxed mt-1">Produk baru yang diajukan oleh alumni melalui form pendaftaran produk di halaman UMKM.</p>
                    </div>

                    <div className="space-y-4">
                      {productsQueue.map((p) => (
                        <div key={p.id} className="p-5 bg-surface/50 rounded-2xl border border-gray-55 flex flex-col md:flex-row md:items-center justify-between gap-4 group">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-extrabold text-primary text-sm leading-tight">{p.name}</span>
                              <span className={`py-0.5 px-2.5 rounded-full text-[8px] font-black uppercase ${p.status === "Disetujui" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                                {p.status}
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 font-medium">Sebab Penyedia: <strong className="text-primary">{p.seller}</strong> &bull; Harga: <strong className="text-primary">{p.price}</strong></p>
                            <p className="text-[10px] text-gray-400 font-bold">Tingkat Persediaan Stok: {p.stock} Unit</p>
                          </div>

                          <div className="flex gap-2 shrink-0 md:ml-auto">
                            {p.status === "Tertunda" && (
                              <button 
                                onClick={() => approveProduct(p.id)}
                                className="bg-primary text-accent text-[9px] font-black px-4 py-2 rounded-lg shadow-md hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                              >
                                Setujui Tampil
                              </button>
                            )}
                            <button 
                              onClick={() => deleteProduct(p.id)}
                              className="bg-red-50 text-red-600 hover:bg-red-500 hover:text-white p-2.5 rounded-lg transition-colors cursor-pointer"
                              title="Hapus Produk"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {activeTab === "kamara_orders" && currentRole === "kamara" && (
              <motion.div 
                key="kamara_orders_page"
                initial={{ opacity: 0, x: 20 }} 
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: -20 }}
                className="space-y-8"
              >
                <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-2xl space-y-8">
                  <div>
                    <h3 className="text-2xl font-display font-black italic text-primary">Sistem Deteksi Pemesanan Ritel (Koperasi Checkout)</h3>
                    <p className="text-xs text-gray-400 font-medium mt-1">Gunakan panel ini untuk melacak serta merubah status logistik pesanan pelanggan KAMARA Care WhatsApp.</p>
                  </div>

                  <div className="space-y-4">
                    {ordersQueue.map((order) => (
                      <div key={order.id} className="p-6 bg-surface/50 rounded-2xl border border-gray-55 flex flex-col md:flex-row md:items-center gap-6 justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs font-black text-gray-700 bg-gray-100 px-3 py-1 rounded-md">{order.id}</span>
                            <span className="text-[10px] text-gray-400 font-bold">Tanggal: {order.date}</span>
                          </div>
                          
                          <div className="space-y-0.5">
                            <h4 className="font-extrabold text-primary text-sm">Pemesan: {order.customer}</h4>
                            <p className="text-xs text-gray-400 font-medium">Item pesanan: <span className="font-bold text-gray-700">{order.items}</span></p>
                          </div>

                          <div className="flex gap-4 text-[10px] font-bold text-gray-400">
                            <span>Metode pembayaran: <strong className="text-primary">{order.method}</strong></span>
                            <span>&bull;</span>
                            <span>Nilai Belanja: <strong className="text-emerald-600 font-black">{order.total}</strong></span>
                          </div>
                        </div>

                        {/* Interactive status updates with timeline buttons */}
                        <div className="flex flex-wrap gap-2 items-center">
                          <span className="text-[9px] font-black uppercase text-gray-400 mr-2">Update Pengiriman:</span>
                          <button 
                            onClick={() => updateOrderStatus(order.id, "Diproses")}
                            className={`px-3 py-2 text-[9px] font-black uppercase rounded-lg border cursor-pointer transition-all ${order.status === "Diproses" ? "bg-amber-500 border-amber-500 text-primary" : "bg-white text-gray-400 hover:text-primary"}`}
                          >
                            DIPROSES
                          </button>
                          <button 
                            onClick={() => updateOrderStatus(order.id, "Dalam Pengiriman")}
                            className={`px-3 py-2 text-[9px] font-black uppercase rounded-lg border cursor-pointer transition-all ${order.status === "Dalam Pengiriman" ? "bg-indigo-500 border-indigo-500 text-white" : "bg-white text-gray-400 hover:text-primary"}`}
                          >
                            KIRIM (LOGISTIK)
                          </button>
                          <button 
                            onClick={() => updateOrderStatus(order.id, "Selesai")}
                            className={`px-3 py-2 text-[9px] font-black uppercase rounded-lg border cursor-pointer transition-all ${order.status === "Selesai" ? "bg-emerald-600 border-emerald-600 text-white" : "bg-white text-gray-400 hover:text-primary"}`}
                          >
                            SELESAI
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ------------------------------------------------------------- */}
            {/* 4. ADMIN MITRA KATARA SUB PAGES                               */}
            {/* ------------------------------------------------------------- */}
            {activeTab === "katara_alliances" && currentRole === "katara" && (
              <motion.div 
                key="katara_alliances_page"
                initial={{ opacity: 0, x: 20 }} 
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: -20 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                  
                  {/* Add Mitra Corporate Partnerships */}
                  <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-2xl h-fit space-y-6">
                    <div className="space-y-1">
                      <h3 className="text-xl font-display font-black italic text-primary">Tambahkan Aliansi Rekan Baru</h3>
                      <p className="text-xs text-gray-400 font-medium">Buka luas peluang sponsor & CSR strategis alumni.</p>
                    </div>

                    <form onSubmit={handleAddMitra} className="space-y-4">
                      <div className="space-y-1 text-left">
                        <label className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Nama Instansi / Korporasi</label>
                        <input 
                          type="text"
                          required
                          value={newMitraName}
                          onChange={(e) => setNewMitraName(e.target.value)}
                          placeholder="Masukkan nama resmi mitra (e.g. PT/CV/Dinas)..."
                          className="w-full px-4 py-3 border border-gray-100 rounded-xl text-xs focus:ring-2 focus:ring-indigo-100"
                        />
                      </div>

                      <div className="space-y-1 text-left">
                        <label className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Bidang Kolaborasi</label>
                        <input 
                          type="text"
                          required
                          value={newMitraField}
                          onChange={(e) => setNewMitraField(e.target.value)}
                          placeholder="e.g. Pangan, Konstruksi, Agribisnis..."
                          className="w-full px-4 py-3 border border-gray-100 rounded-xl text-xs focus:ring-2 focus:ring-indigo-100"
                        />
                      </div>

                      <div className="space-y-1 text-left">
                        <label className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Format Kemitraan (Tier)</label>
                        <select 
                          className="w-full px-4 py-3 border border-gray-100 rounded-xl text-xs bg-white text-gray-700"
                          value={newMitraTier}
                          onChange={(e) => setNewMitraTier(e.target.value)}
                        >
                          <option value="Platinum">Platinum Partner</option>
                          <option value="Gold">Gold Partner</option>
                          <option value="Silver">Silver Partner</option>
                          <option value="Strategic Partner">Strategic Partner (Non-Finansial)</option>
                        </select>
                      </div>

                      <div className="space-y-1 text-left">
                        <label className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Besaran Kontribusi CSR (Rupiah)</label>
                        <input 
                          type="number"
                          value={newMitraContribution}
                          onChange={(e) => setNewMitraContribution(e.target.value)}
                          placeholder="e.g 15000000 (Isian Angka)"
                          className="w-full px-4 py-3 border border-gray-100 rounded-xl text-xs focus:ring-2 focus:ring-indigo-100"
                        />
                      </div>

                      <button 
                        type="submit"
                        className="w-full py-4 bg-primary text-accent text-xs font-black uppercase rounded-2xl hover:brightness-110 shadow-lg cursor-pointer transition-all active:scale-95"
                      >
                        Daftarkan Aliansi &rarr;
                      </button>
                    </form>
                  </div>

                  {/* List of Partner databases */}
                  <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-2xl space-y-8">
                    <div>
                      <h3 className="text-xl font-display font-black italic text-primary">Grup Data Aliansi Mitra Katara PC IKA PMII KBB</h3>
                      <p className="text-xs text-gray-400 font-medium mt-1">Daftar jaringan eksternal penunjang CSR finansial & non-finansial program kerja.</p>
                    </div>

                    <div className="space-y-4">
                      {mitralist.map((m) => (
                        <div key={m.id} className="p-5 bg-surface/50 rounded-2xl border border-gray-55 flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-3">
                              <span className="font-extrabold text-primary text-sm">{m.name}</span>
                              <span className={`py-0.5 px-3 rounded-full text-[8px] font-black uppercase ${
                                m.sponsorTier === "Platinum" ? "bg-indigo-100 text-indigo-800" :
                                m.sponsorTier === "Gold" ? "bg-amber-100 text-amber-800" :
                                "bg-gray-100 text-gray-800"
                              }`}>
                                {m.sponsorTier}
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 font-medium">Sektor Kegiatan: <strong className="text-primary">{m.field}</strong></p>
                            <p className="text-[10px] text-gray-400 font-bold">Kehadiran Dana CSR: Rp {m.fundContribution.toLocaleString("id-ID")}</p>
                          </div>

                          <button 
                            onClick={() => deleteMitra(m.id)}
                            className="bg-red-50 text-red-650 hover:bg-red-500 hover:text-white p-2.5 rounded-lg transition-colors cursor-pointer shrink-0 md:ml-auto"
                            title="Hapus Kemitraan"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {activeTab === "katara_finance" && currentRole === "katara" && (
              <motion.div 
                key="katara_finance_page"
                initial={{ opacity: 0, x: 20 }} 
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: -20 }}
                className="space-y-8"
              >
                {/* Ledger calculations */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl text-left space-y-2">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Sponsoship Masuk</p>
                    <h4 className="text-2xl font-sans font-black text-emerald-600">
                      Rp {totalCsrFundsReceived.toLocaleString("id-ID")}
                    </h4>
                  </div>
                  <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl text-left space-y-2">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest font-mono">Dana Terpakai Alokasi</p>
                    <h4 className="text-2xl font-sans font-black text-indigo-600">
                      Rp {totalCsrAllocated.toLocaleString("id-ID")}
                    </h4>
                  </div>
                  <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl text-left space-y-2">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest font-mono">Sisa Kas Siap Disalurkan</p>
                    <h4 className="text-2xl font-sans font-black text-primary">
                      Rp {remainingCsrBalance.toLocaleString("id-ID")}
                    </h4>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-4">
                  
                  {/* Create deployment form */}
                  <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-2xl h-fit space-y-6">
                    <div className="space-y-1">
                      <h3 className="text-xl font-display font-black italic text-primary">Alokasikan Dana CSR</h3>
                      <p className="text-xs text-gray-400 font-medium">Buku pembelanjaan transparansi pendanaan sosial.</p>
                    </div>

                    <form onSubmit={handleAddAllocation} className="space-y-4">
                      <div className="space-y-1 text-left">
                        <label className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Nama Program Penyaluran</label>
                        <input 
                          type="text"
                          required
                          value={newAllocProgram}
                          onChange={(e) => setNewAllocProgram(e.target.value)}
                          placeholder="e.g. Pelatihan Jurnalistik Alumni..."
                          className="w-full px-4 py-3 border border-gray-100 rounded-xl text-xs focus:ring-2 focus:ring-indigo-100"
                        />
                      </div>

                      <div className="space-y-1 text-left">
                        <label className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Penerima Manfaat / Pelaksana</label>
                        <input 
                          type="text"
                          required
                          value={newAllocRecipient}
                          onChange={(e) => setNewAllocRecipient(e.target.value)}
                          placeholder="e.g. Koperasi KAMARA, KOPRI PMII..."
                          className="w-full px-4 py-3 border border-gray-100 rounded-xl text-xs focus:ring-2 focus:ring-indigo-100"
                        />
                      </div>

                      <div className="space-y-1 text-left">
                        <label className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Estimasi Kebutuhan Biaya (IDR)</label>
                        <input 
                          type="number"
                          required
                          value={newAllocCost}
                          onChange={(e) => setNewAllocCost(e.target.value)}
                          placeholder="e.g. 5000000"
                          className="w-full px-4 py-3 border border-gray-100 rounded-xl text-xs focus:ring-2 focus:ring-indigo-100"
                        />
                      </div>

                      <button 
                        type="submit"
                        className="w-full py-4 bg-primary text-accent text-xs font-black uppercase rounded-2xl hover:brightness-110 shadow-lg cursor-pointer transition-all active:scale-95"
                      >
                        Terbitkan Alokasi Dana &rarr;
                      </button>
                    </form>
                  </div>

                  {/* List of allocations */}
                  <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-2xl space-y-8">
                    <div>
                      <h3 className="text-xl font-display font-black italic text-primary">Buku Bantu Arus Allocation CSR</h3>
                      <p className="text-xs text-gray-400 font-medium mt-1">Status audit penyaluran dana beasiswa & bantuan kemandirian mitra.</p>
                    </div>

                    <div className="space-y-4">
                      {csrAllocations.map((c) => (
                        <div key={c.id} className="p-5 bg-surface/50 rounded-2xl border border-gray-55 flex items-center justify-between group">
                          <div className="space-y-1">
                            <h4 className="font-extrabold text-primary text-xs leading-snug">{c.program}</h4>
                            <p className="text-[10px] text-gray-500 font-medium">Pelaksana: <span className="text-primary font-bold">{c.recipient}</span> &bull; Tanggal Rilis: {c.date}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="font-sans font-black text-xs text-indigo-600 block">- Rp {c.cost.toLocaleString("id-ID")}</span>
                            <button 
                              onClick={() => setCsrAllocations(csrAllocations.filter(item => item.id !== c.id))}
                              className="text-[9px] font-bold text-red-500 hover:underline hover:opacity-100 opacity-60 transition-all mt-1"
                            >
                              Batalkan
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </main>

      {/* ------------------------------------------------------------- */}
      {/* GLOBAL BIODATA DETAIL MODAL FOR ADMIN SIAP                     */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence>
        {selectedApplicant && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-primary/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedApplicant(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[3.5rem] shadow-[0_50px_100px_rgba(0,0,0,0.5)] overflow-hidden relative flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute top-8 right-8 z-20">
                <button 
                  onClick={() => setSelectedApplicant(null)}
                  className="w-12 h-12 rounded-2xl bg-surface flex items-center justify-center text-primary hover:bg-accent transition-colors cursor-pointer"
                >
                  <XCircle size={24} />
                </button>
              </div>

              <div className="flex flex-col md:flex-row flex-grow overflow-hidden text-left">
                <div className="md:w-1/3 bg-primary relative shrink-0">
                  <img 
                    src={selectedApplicant.img} 
                    className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700" 
                    alt={selectedApplicant.name} 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-10 bg-gradient-to-t from-primary via-primary/80 to-transparent">
                    <h3 className="text-3xl font-display font-bold text-accent italic leading-tight">{selectedApplicant.name}</h3>
                    <p className="text-[10px] text-surface/50 font-bold uppercase tracking-widest mt-2">ID: IKAPMII-{selectedApplicant.id.toString().padStart(4, '0')}</p>
                  </div>
                </div>

                <div className="md:w-2/3 overflow-y-auto p-12 space-y-12">
                  <div className="space-y-6">
                    <h4 className="text-[10px] font-bold text-accent uppercase tracking-[0.3em] bg-primary/5 inline-block px-4 py-2 rounded-lg text-primary">Data Personal</h4>
                    <div className="grid grid-cols-2 gap-8">
                      <InfoItem label="Tempat, Tanggal Lahir" value={`${selectedApplicant.pob}, ${selectedApplicant.dob}`} />
                      <InfoItem label="Jenis Kelamin" value={selectedApplicant.gender} />
                      <InfoItem label="Email Aktif" value={selectedApplicant.email} />
                      <InfoItem label="No. WhatsApp" value={selectedApplicant.phone} />
                      <div className="col-span-2">
                        <InfoItem label="Alamat Sesuai KTP" value={selectedApplicant.address} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] bg-accent inline-block px-4 py-2 rounded-lg">Kaderisasi & Organisasi</h4>
                    <div className="grid grid-cols-2 gap-8">
                      <InfoItem label="Asal Komisariat" value={selectedApplicant.komisariat} />
                      <InfoItem label="Pendidikan Terakhir" value={selectedApplicant.lastEdu} />
                      <div className="col-span-2 space-y-4">
                        <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest italic">Riwayat Kaderisasi Formal</p>
                        <div className="flex gap-4">
                          <Badge label="MAPABA" year={selectedApplicant.kaderisasi.mapaba} checked />
                          <Badge label="PKD" year={selectedApplicant.kaderisasi.pkd} checked={!!selectedApplicant.kaderisasi.pkd} />
                          <Badge label="PKL" year={selectedApplicant.kaderisasi.pkl} checked={!!selectedApplicant.kaderisasi.pkl} />
                        </div>
                      </div>
                      <div className="col-span-2">
                        <InfoItem label="Pengalaman Organisasi" value={selectedApplicant.orgs.join(", ")} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h4 className="text-[10px] font-bold text-accent uppercase tracking-[0.3em] bg-primary/5 inline-block px-4 py-2 rounded-lg text-primary">Profil Profesional</h4>
                    <div className="grid grid-cols-2 gap-8">
                      <InfoItem label="Pekerjaan Saat Ini" value={selectedApplicant.prof} />
                      <InfoItem label="Kecamatan Domisili" value={selectedApplicant.loc} />
                      <div className="col-span-2">
                        <InfoItem label="Keahlian & Minat" value={selectedApplicant.skills.join(", ")} />
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-gray-100 flex gap-4">
                    <button 
                      onClick={() => { handleVerify(selectedApplicant.id); setSelectedApplicant(null); }}
                      className="flex-grow py-5 bg-primary text-accent rounded-3xl font-bold text-sm shadow-2xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 cursor-pointer"
                    >
                      <CheckCircle size={20} />
                      Verifikasi & Terbitkan KTA
                    </button>
                    <button 
                      onClick={() => setSelectedApplicant(null)}
                      className="px-10 py-5 bg-gray-50 text-gray-400 rounded-3xl font-bold text-sm hover:bg-red-50 hover:text-red-500 transition-all cursor-pointer"
                    >
                      Tunda
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

function InfoItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="space-y-1.5">
       <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{label}</p>
       <p className="font-bold text-primary text-sm leading-relaxed">{value}</p>
    </div>
  );
}

function Badge({ label, year, checked }: { label: string, year?: number | null, checked: boolean }) {
  return (
    <div className={`px-4 py-3 rounded-2xl border flex flex-col items-center gap-1 transition-all ${checked ? 'bg-primary border-primary text-white' : 'bg-surface border-gray-100 text-gray-300'}`}>
       <span className="text-[8px] font-black uppercase tracking-widest opacity-60">{label}</span>
       <span className="text-xs font-bold">{year || 'N/A'}</span>
    </div>
  );
}
