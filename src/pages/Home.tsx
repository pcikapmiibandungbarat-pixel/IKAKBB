import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Calendar, Users, Briefcase, GraduationCap, Building2, HeartHandshake, Presentation, TrendingUp, MapPin } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export default function Home() {
  const [stats, setStats] = useState<any>(null);
  const [news, setNews] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/stats").then(res => res.json()).then(setStats);
    fetch("/api/content/news").then(res => res.json()).then(data => setNews(data.slice(0, 5)));
  }, []);

  const [activeKarsa, setActiveKarsa] = useState(0);

  const pancakarsa = [
    {
      title: "Penguatan Lembaga",
      desc: "Meningkatkan soliditas dan tata kelola organisasi yang profesional.",
      icon: Building2,
      programs: [
        { nr: "01", title: "Sinergi Sipencak/SIAP Alumni", desc: "Digitalisasi pendataan dan aktivasi e-KTA terintegrasi untuk seluruh alumni PMII se-Bandung Barat." },
        { nr: "02", title: "Konsolidasi 16 PAC KBB", desc: "Pembentukan dan pembinaan kepengurusan tingkat kecamatan (PAC) di seluruh wilayah Bandung Barat." },
        { nr: "03", title: "Rapat Kerja Berkala", desc: "Penyelenggaraan evaluasi, rapat koordinasi cabang, dan perumusan rekomendasi kebijakan organisasi." },
        { nr: "04", title: "Sekretariat Representatif", desc: "Penyediaan sarana pusat koordinasi, arsip digital, dan ruang kolaborasi beradab untuk seluruh kader." },
        { nr: "05", title: "Kredibilitas & Tata Kelola", desc: "Standardisasi manajemen administrasi keuangan, pelaporan transparan, dan penataan hukum organisasi." }
      ]
    },
    {
      title: "Pendidikan & Pelatihan",
      desc: "Pengembangan kapasitas intelektual dan skill kader alumni PMII.",
      icon: GraduationCap,
      programs: [
        { nr: "01", title: "Sekolah Kepemimpinan IKA", desc: "Pusat inkubasi kepemimpinan strategis, analisis kebijakan publik, dan wawasan keagamaan moderat." },
        { nr: "02", title: "Sertifikasi Kompetensi Kerja", desc: "Pelatihan hard skill & soft skill berorientasi industri kreatif, digital marketing, dan teknologi informasi." },
        { nr: "03", title: "Layanan Beasiswa Kader", desc: "Advokasi dan fasilitas bantuan beasiswa studi lanjut tingkat sarjana, magister, hingga doktoral." },
        { nr: "04", title: "Kajian Intelektual Rutin", desc: "Forum diskusi bedah kitab/buku kontemporer, kajian ilmiah sosiologis, dan diskursus keaswajaan kaffah." },
        { nr: "05", title: "Bimbingan Pendidik Daerah", desc: "Pendampingan guru honorer, pemberdayaan keterampilan mengajar, dan peningkatan mutu edukasi pedesaan." }
      ]
    },
    {
      title: "Penguatan Jaringan",
      desc: "Membangun konektivitas strategis antar alumni di berbagai sektor.",
      icon: Users,
      programs: [
        { nr: "01", title: "Sinergitas Lintas Sektor", desc: "Pemetaan kompetensi dan kolaborasi kontinu antar profesi birokrat, swasta, akademisi, dan seniman." },
        { nr: "02", title: "LBH IKA PMII Bandung Barat", desc: "Penyediaan payung hukum advokasi, konsultasi paralegal, serta perlindungan hak sipil kemasyarakatan." },
        { nr: "03", title: "Sumbangsih Kebijakan Daerah", desc: "Pemberian rekomendasi akademis strategis untuk mendorong kebijakan RPJMD Pemkab Bandung Barat." },
        { nr: "04", title: "Temu Alumni & Simposium", desc: "Penyelenggaraan reuni akbar tahunan dan sumbang saran ideologis demi penguatan eksistensi organisasi." },
        { nr: "05", title: "Publikasi Karya Kreatif", desc: "Fasilitas peluncuran tulisan opini, gagasan ilmiah, dan karya sastra budaya alumni di portal media jurnalisme." }
      ]
    },
    {
      title: "Pemberdayaan Ekonomi",
      desc: "Mendorong kemandirian ekonomi alumni melalui UMKM dan bisnis.",
      icon: Briefcase,
      programs: [
        { nr: "01", title: "KAMARA Swatransaksi", desc: "Pembentukan Koperasi Mandiri Rakyat Sejahtera (KAMARA) dan integrasi unit usaha ritel KAMARA Mart." },
        { nr: "02", title: "UMKM Alumni Accelerator", desc: "Inkubasi bisnis mikro, fasilitasi legalitas PIRT/Sertifikat Halal, serta pendampingan branding digital." },
        { nr: "03", title: "Pengembangan Agrobisnis", desc: "Sinergi kebun kopi sabilulungan, pembibitan perkebunan teh, dan budidaya peternakan domba silih asuh." },
        { nr: "04", title: "Kemitraan Modal Syariah", desc: "Penyediaan akses modal tanpa riba melalui pembiayaan simpan-pinjam syariah internal pengurus." },
        { nr: "05", title: "Pasar Digital & Kurasi Ekspor", desc: "Platform digital kurasi produk UMKM tatar pamilu untuk didorong menembus pasar nasional dan regional." }
      ]
    },
    {
      title: "Pengabdian Masyarakat",
      desc: "Kontribusi nyata IKA PMII dalam pembangunan sosial daerah.",
      icon: HeartHandshake,
      programs: [
        { nr: "01", title: "Klinik Kesehatan Keliling", desc: "Penyuluhan stunting santriwati, pemeriksaan gizi gratis pemukiman dhuafa, dan bakti sosial kesehatan." },
        { nr: "02", title: "Relawan Siaga Sesar Lembang", desc: "Edukasi mitigasi kebencanaan wilayah rawan serta pembentukan satgas tanggap darurat kepemudaan." },
        { nr: "03", title: "Layanan Hukum Pro-Bono", desc: "Bantuan pembelaan hukum gratis bagi kelompok tertindas, buruh industrial, dan sengketa lahan warga." },
        { nr: "04", title: "Konservasi Mata Air KBB", desc: "Gerakan penanaman pohon, pelestarian resapan air hulu, dan perlindungan ekologi dataran tinggi." },
        { nr: "05", title: "PKBM Gerakan Aksara Mulia", desc: "Penguatan Pusat Kegiatan Belajar Masyarakat untuk mereduksi angka putus sekolah dan buta aksara desa." }
      ]
    }
  ];

  const COLORS = ['#FFD700', '#112D75', '#059669', '#FDFBF7', '#7C3AED'];

  return (
    <div className="space-y-0">
      {/* Hero Section (60/40 Split) */}
      <section className="relative bg-primary pt-0 pb-32 overflow-hidden border-b border-primary/20">
        {/* Background Image with Elegant Dark Fading */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden">
          <img 
            src="/src/assets/images/pmii_meeting_1779269589512.png" 
            alt="Pertemuan IKA PMII" 
            className="w-full h-full object-cover opacity-20 object-center scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Subtle custom radial and linear gradient overlay for high contrast text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/80" />
        </div>

        {/* Elite Running Text Ticker */}
        <div className="w-full bg-black/40 border-b border-white/5 py-4 mb-20 overflow-hidden relative z-10">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none"></div>
          <marquee scrollamount="3.5" className="block font-sans font-black text-sm md:text-base text-accent uppercase tracking-[0.2em] select-none">
            Selamat Datang di Rumah Digital PC IKA PMII Kabupaten Bandung Barat &nbsp;&bull;&nbsp; #AlumniSinergiPMIIBerdikari &nbsp;&bull;&nbsp; #KolaborasiAksiNyata &nbsp;&bull;&nbsp; Selamat Datang di Rumah Digital PC IKA PMII Kabupaten Bandung Barat &nbsp;&bull;&nbsp; #AlumniSinergiPMIIBerdikari &nbsp;&bull;&nbsp; #KolaborasiAksiNyata
          </marquee>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-12 items-center relative z-10">
          <div className="lg:w-3/5 space-y-8">
            <div className="flex flex-wrap gap-2.5">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-xs font-bold uppercase tracking-widest border border-accent/20"
              >
                #KolaborasiAksiNyata
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 }}
                className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-xs font-bold uppercase tracking-widest border border-accent/20"
              >
                #AlumniSinergiPMIIBerdikari
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-xs font-bold uppercase tracking-widest border border-accent/20"
              >
                #PMIIBandungBarat
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
                className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-xs font-bold uppercase tracking-widest border border-accent/20"
              >
                #SinergiDalamAksi
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-xs font-bold uppercase tracking-widest border border-accent/20"
              >
                #BerdayaDalamKarsa
              </motion.div>
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl lg:text-8xl font-display font-bold leading-[0.9] text-accent"
            >
              SINERGI <span className="text-surface italic">&</span> <br />
              <span className="text-surface">KOLABORASI</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-surface/80 max-w-xl leading-relaxed"
            >
              Mengajak seluruh alumni PMII Kabupaten Bandung Barat untuk bersinergi membangun peradaban, intelektualitas, dan kemandirian ekonomi daerah.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/daftar-anggota" className="bg-accent text-primary px-8 py-4 rounded-full font-bold shadow-xl shadow-accent/20 hover:scale-105 transition-all flex items-center gap-2">
                Bergabung dalam Jaringan <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>

          <div className="lg:w-2/5 w-full space-y-6">
            <div className="bg-white/5 backdrop-blur-xl rounded-[3rem] p-10 border border-white/10 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-display font-bold text-xl uppercase tracking-tighter text-accent">Berita Terkini</h3>
                <Link to="/publikasi/berita" className="text-[10px] bg-accent/10 text-accent border border-accent/20 hover:bg-accent hover:text-primary transition-all px-4 py-1.5 rounded-full font-bold uppercase tracking-widest">
                  Lihat Semua
                </Link>
              </div>
              <div className="space-y-8">
                {news.slice(0, 3).map((item, i) => (
                  <div key={i} className="group cursor-pointer border-b border-white/5 pb-4 last:border-0 last:pb-0">
                    <p className="text-[10px] text-accent/50 font-bold uppercase mb-2">{new Date(item.date).toLocaleDateString()}</p>
                    <h4 className="text-base font-bold leading-tight text-surface group-hover:text-accent transition-colors line-clamp-2">{item.title}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section H1 (30/70) */}
      <section className="py-24 bg-surface border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3 space-y-8">
            <div className="space-y-2">
              <span className="text-accent font-bold tracking-widest text-xs uppercase">#Movement</span>
              <h2 className="text-4xl font-bold leading-tight text-primary">Suara <br/>Pergerakan</h2>
            </div>
            <div className="space-y-6">
              {['Kisah Inspiratif Kader', 'Jurnal Ilmiah Alumni', 'Opini Publik'].map((tag, i) => (
                <div key={i} className="border-l-2 border-primary/20 pl-4 py-2 hover:border-primary transition-all cursor-pointer group">
                  <p className="text-sm font-bold text-gray-900 group-hover:text-primary transition-colors">#{tag}</p>
                  <p className="text-xs text-gray-500 mt-1">Membaca arah peradaban melalui kacamata alumni.</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-2/3">
            <div className="relative group overflow-hidden rounded-[2.5rem] bg-primary aspect-[16/9]">
              <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=2070" className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex items-end p-12">
                <div className="max-w-lg space-y-4">
                  <h3 className="text-3xl text-white font-bold">Membangun Masa Depan Berbasis Intelektualitas</h3>
                  <p className="text-white/80 text-sm">Gerakan IKA PMII KBB tidak hanya sekedar silaturahmi, tapi manifestasi pengabdian kader terhadap umat dan bangsa.</p>
                  <Link id="home-opinions-link" to="/publikasi/opini" className="text-accent font-bold text-sm inline-flex items-center gap-2 hover:gap-4 transition-all">Baca Selengkapnya <ArrowRight size={16}/></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section H2: PancaKarsa */}
      <section className="py-32 bg-primary relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#ffffff10,transparent)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-5xl font-bold text-accent">PancaKarsa</h2>
            <p className="text-surface/50 uppercase tracking-[0.3em] text-[10px] font-bold">5 Pilar Program Kerja Strategis & Kategori Pengabdian</p>
          </div>

          {/* Category Tabs Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {pancakarsa.map((pilar, i) => {
              const IconComponent = pilar.icon;
              const isActive = activeKarsa === i;
              return (
                <button
                  key={i}
                  id={`pancakarsa-tab-${i}`}
                  onClick={() => setActiveKarsa(i)}
                  className={`text-left p-6 rounded-3xl border transition-all duration-300 relative group flex flex-col justify-between h-full cursor-pointer ${
                    isActive
                      ? "bg-accent text-primary border-accent shadow-lg shadow-accent/25 scale-[1.02]"
                      : "bg-white/5 backdrop-blur-md text-surface border-white/10 hover:border-accent/40 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-6">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                      isActive ? "bg-primary text-accent" : "bg-accent text-primary"
                    }`}>
                      <IconComponent size={24} />
                    </div>
                    <span className={`text-[9px] font-black uppercase tracking-widest ${
                      isActive ? "text-primary/70" : "text-accent"
                    }`}>Pilar 0{i+1}</span>
                  </div>
                  <div>
                    <h4 className={`font-display font-bold text-lg leading-tight uppercase tracking-tight ${
                      isActive ? "text-primary" : "text-surface"
                    }`}>{pilar.title}</h4>
                    <p className={`text-xs mt-2 line-clamp-2 ${isActive ? "text-primary/85" : "text-surface/60"}`}>{pilar.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Category Programs Showcase */}
          <motion.div
            key={activeKarsa}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start bg-white/5 backdrop-blur-lg border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-3xl text-left"
          >
            {/* Category Info Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="inline-flex p-5 bg-accent/20 border border-accent/30 rounded-3xl text-accent">
                {(() => {
                  const ActiveIcon = pancakarsa[activeKarsa].icon;
                  return <ActiveIcon size={48} className="animate-pulse" />;
                })()}
              </div>
              <div className="space-y-3">
                <span className="text-accent font-black tracking-widest text-[10px] uppercase">Rona Program Kerja</span>
                <h3 className="text-3.5xl font-display font-bold text-surface uppercase tracking-tight leading-none">
                  {pancakarsa[activeKarsa].title}
                </h3>
                <p className="text-sm text-surface/75 leading-relaxed">
                  {pancakarsa[activeKarsa].desc}
                </p>
              </div>
              <div className="pt-4 border-t border-white/10">
                <span className="block text-[9px] uppercase tracking-widest font-black text-accent/60 mb-2">Fokus Utama</span>
                <div className="flex flex-wrap gap-2 text-xs font-bold text-surface/90">
                  <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full">Kemandirian Kader</span>
                  <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full">Silih Asah Asih Asuh</span>
                </div>
              </div>
            </div>

            {/* Programs List */}
            <div className="lg:col-span-8 space-y-4">
              <div className="mb-4">
                <h5 className="text-xs uppercase tracking-widest font-black text-accent/80">Daftar 5 Program Kerja Unggulan:</h5>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {pancakarsa[activeKarsa].programs.map((prog, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ x: 6 }}
                    className="flex items-start gap-5 p-5 bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06] hover:border-accent/30 rounded-2xl transition-all duration-300 shadow-sm"
                  >
                    <div className="flex items-center justify-center font-mono font-black text-sm text-accent bg-accent/10 border border-accent/20 w-10 h-10 rounded-xl shrink-0">
                      {prog.nr}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-sans font-bold text-base text-surface group-hover:text-accent tracking-tight">{prog.title}</h4>
                      <p className="text-xs text-surface/70 leading-relaxed">{prog.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section H3: IKA KBB Movement Slide */}
      <section className="py-24 bg-primary text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex items-end justify-between">
          <div className="space-y-2">
             <h2 className="text-4xl font-bold">IKA Bandung Barat Movement</h2>
             <p className="text-white/60 uppercase tracking-widest text-xs">Jejak Langkah Pergerakan Kami</p>
          </div>
          <Link to="/publikasi/galeri" className="text-accent font-bold text-sm">Galeri Kegiatan Kami</Link>
        </div>
        <div className="flex gap-8 overflow-x-auto pb-12 px-4 sm:px-6 lg:px-24 snap-x">
          {news.map((item, i) => (
            <div key={i} className="min-w-[350px] snap-center">
              <div className="aspect-[4/5] bg-white/10 rounded-[2rem] overflow-hidden relative group">
                <img src={item.image} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" title={item.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                  <span className="text-[10px] text-accent font-bold uppercase mb-2">{new Date(item.date).toLocaleDateString()}</span>
                  <h3 className="font-bold text-xl leading-tight mb-4">{item.title}</h3>
                  <button className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all">
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section H4: Statistics */}
      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-5xl font-bold text-primary">Statistik Alumni</h2>
            <p className="text-gray-400 uppercase tracking-[0.3em] text-[10px] font-bold">Insights Data Alumni & Program</p>
          </div>
          {stats ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl">
                <h4 className="text-center font-bold mb-10 text-primary flex items-center justify-center gap-3 text-lg">
                  <MapPin size={22} className="text-accent" /> Sebaran Alumni / Kecamatan
                </h4>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.distributionByDistrict}>
                      <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        cursor={{fill: '#f3f4f6'}} 
                      />
                      <Bar dataKey="value" fill="#112D75" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl">
                <h4 className="text-center font-bold mb-10 text-primary flex items-center justify-center gap-3 text-lg">
                  <Briefcase size={22} className="text-accent" /> Sektor Profesi & Kompetensi
                </h4>
                <div className="h-72">
                   <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={stats.distributionByProfession}
                        innerRadius={70}
                        outerRadius={90}
                        paddingAngle={8}
                        dataKey="value"
                      >
                        {stats.distributionByProfession.map((entry: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(255,255,255,0.2)" />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl">
                <h4 className="text-center font-bold mb-10 text-primary flex items-center justify-center gap-3 text-lg">
                  <TrendingUp size={22} className="text-accent" /> Capaian Program PancaKarsa
                </h4>
                <div className="h-72">
                   <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.programAchievement} layout="vertical">
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" fontSize={10} axisLine={false} tickLine={false} width={100} />
                      <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none' }} />
                      <Bar dataKey="value" fill="#FFD700" radius={[0, 8, 8, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-400 py-20">Loading statistics...</div>
          )}
        </div>
      </section>
    </div>
  );
}
