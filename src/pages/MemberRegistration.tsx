import { useState, FormEvent } from "react";
import { motion } from "motion/react";
import { User, ClipboardList, GraduationCap, Briefcase, Store, Heart, Network, Share2, Upload } from "lucide-react";

export default function MemberRegistration() {
  const [formData, setFormData] = useState<any>({
    interests: [],
    networks: []
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (name: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (category: 'interests' | 'networks', value: string) => {
    setFormData((prev: any) => {
      const list = prev[category] || [];
      const newList = list.includes(value) 
        ? list.filter((i: string) => i !== value)
        : [...list, value];
      return { ...prev, [category]: newList };
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (submitted) {
    return (
      <div className="py-32 text-center bg-surface min-h-screen flex items-center justify-center px-4">
        <motion.div
           initial={{ scale: 0.9, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl max-w-lg border border-gray-100"
        >
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <ClipboardList size={40} />
          </div>
          <h2 className="text-3xl font-display font-bold mb-4 text-primary">Terima Kasih!</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Data pendaftaran Anda telah kami terima dengan sukses. Admin IKA PMII Kabupaten Bandung Barat akan meninjau kontribusi data Anda. Anda akan menerima username dan password melalui email setelah diverifikasi.
          </p>
          <button
            onClick={() => window.location.href = "/"}
            className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-xl hover:brightness-110 mb-4"
          >
            Kembali ke Beranda
          </button>
        </motion.div>
      </div>
    );
  }

  const SectionTitle = ({ icon: Icon, title, desc }: any) => (
    <div className="border-b border-gray-100 pb-6 mb-8 flex items-start gap-4">
      <div className="w-12 h-12 bg-accent/20 text-primary rounded-2xl flex items-center justify-center shrink-0 border border-accent/10 shadow-sm">
        <Icon size={24} />
      </div>
      <div>
        <h3 className="text-xl font-bold text-primary">{title}</h3>
        <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest font-bold">{desc}</p>
      </div>
    </div>
  );

  return (
    <div className="bg-surface min-h-screen">
      {/* Header Section */}
      <div className="bg-primary pt-24 pb-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,#ffffff05,transparent)]"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-5xl md:text-7xl font-display font-bold text-accent"
           >
            Daftar Anggota
           </motion.h1>
           <motion.div 
             initial={{ scaleX: 0 }}
             animate={{ scaleX: 1 }}
             className="w-24 h-1.5 bg-accent mx-auto rounded-full"
           ></motion.div>
           <motion.p 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="text-surface/70 font-medium text-lg max-w-2xl mx-auto"
           >
            Lengkapi basis data direktori alumni PMII Kabupaten Bandung Barat untuk memperkuat jaringan kolektif kita.
           </motion.p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 pb-32">
        <form onSubmit={handleSubmit} className="space-y-16 bg-white p-8 md:p-16 rounded-[4rem] shadow-2xl border border-gray-100 relative z-20">
          {/* 1. DATA IDENTITAS ALUMNI */}
          <section>
            <SectionTitle icon={User} title="Identitas Alumni" desc="Dasar & Kependudukan" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Nama Lengkap" name="fullName" required onChange={handleChange} value={formData.fullName} />
              <Input label="Nama Kader / Panggilan" name="nickname" onChange={handleChange} value={formData.nickname} />
              <Select label="Jenis Kelamin" name="gender" options={["Laki-laki", "Perempuan"]} onChange={handleChange} value={formData.gender} />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Tempat Lahir" name="birthPlace" onChange={handleChange} value={formData.birthPlace} />
                <Input label="Tanggal Lahir" name="birthDate" type="date" onChange={handleChange} value={formData.birthDate} />
              </div>
              <Input label="NIK" name="nik" onChange={handleChange} value={formData.nik} />
              <div className="space-y-2">
                 <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Upload Foto KTP</label>
                 <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-surface/50 transition-all">
                    <Upload size={20} className="text-gray-400" />
                    <span className="text-[10px] text-gray-400">PNG, JPG up to 2MB</span>
                 </div>
              </div>
              <Input label="Alamat Lengkap" name="address" colSpan={2} onChange={handleChange} value={formData.address} />
              <Input label="Kecamatan" name="district" onChange={handleChange} value={formData.district} />
              <Input label="Desa/Kelurahan" name="subDistrict" onChange={handleChange} value={formData.subDistrict} />
              <Input label="Kode Pos" name="postalCode" onChange={handleChange} value={formData.postalCode} />
              <Input label="Nomor WhatsApp" name="whatsapp" required onChange={handleChange} value={formData.whatsapp} />
              <Input label="Email" name="email" type="email" required onChange={handleChange} value={formData.email} />
              <Input label="Media Sosial (IG/FB)" name="socialMedia" onChange={handleChange} value={formData.socialMedia} />
            </div>
          </section>

          {/* 2. DATA RIWAYAT PMII */}
          <section>
            <SectionTitle icon={ClipboardList} title="Riwayat PMII" desc="Kaderisasi & Organisasi" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Komisariat" name="komisariat" onChange={handleChange} value={formData.komisariat} />
              <Input label="Rayon / Fakultas" name="rayon" onChange={handleChange} value={formData.rayon} />
              <Input label="Kampus" name="campus" onChange={handleChange} value={formData.campus} />
              <Input label="Tahun Kaderisasi (MAPABA)" name="enrollYear" onChange={handleChange} value={formData.enrollYear} />
              <Input label="Riwayat PKD/PKL/PKN" name="advancedTraining" onChange={handleChange} value={formData.advancedTraining} />
              <Input label="Jabatan Terakhir di PMII" name="lastPosition" onChange={handleChange} value={formData.lastPosition} />
            </div>
          </section>

          {/* 3. DATA PENDIDIKAN */}
          <section>
            <SectionTitle icon={GraduationCap} title="Riwayat Pendidikan" desc="Formal & Sertifikasi" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Jenjang S1 (Prodi & Kampus)" name="degreeTitle" onChange={handleChange} value={formData.degreeTitle} />
              <Input label="Tahun Lulus S1" name="gradYear" onChange={handleChange} value={formData.gradYear} />
              <Input label="Jenjang Terakhir (S2/S3)" name="highestDegree" onChange={handleChange} value={formData.highestDegree} />
              <Input label="Keahlian Utama" name="primarySkill" placeholder="Contoh: Hukum, Ekonomi, IT" onChange={handleChange} value={formData.primarySkill} />
              <Input label="Sertifikasi / Pelatihan" name="certifications" colSpan={2} onChange={handleChange} value={formData.certifications} />
            </div>
          </section>

          {/* 4. DATA PROFESI */}
          <section>
            <SectionTitle icon={Briefcase} title="Profesi & Pekerjaan" desc="Informasi Karir" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select label="Status Pekerjaan" name="jobStatus" options={["Aktif", "Purna", "Job Seeker"]} onChange={handleChange} value={formData.jobStatus} />
              <Input label="Profesi Utama" name="profession" onChange={handleChange} value={formData.profession} />
              <Input label="Nama Instansi / Perusahaan" name="company" onChange={handleChange} value={formData.company} />
              <Input label="Jabatan" name="position" onChange={handleChange} value={formData.position} />
              <Input label="Sektor Aktivitas" name="sector" placeholder="#Pendidikan #Politik #Bisnis" onChange={handleChange} value={formData.sector} />
            </div>
          </section>

          {/* 5. DATA USAHA */}
          <section>
            <SectionTitle icon={Store} title="Usaha & Bisnis" desc="Wirausaha Alumni" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select label="Memiliki Usaha?" name="hasBusiness" options={["Ya", "Tidak"]} onChange={handleChange} value={formData.hasBusiness} />
              <Input label="Nama Usaha" name="businessName" onChange={handleChange} value={formData.businessName} />
              <Input label="Jenis/Bidang Usaha" name="businessType" onChange={handleChange} value={formData.businessType} />
              <Input label="Lokasi Usaha" name="businessLocation" onChange={handleChange} value={formData.businessLocation} />
            </div>
          </section>

          {/* 6. DATA KELUARGA */}
          <section>
            <SectionTitle icon={Heart} title="Keluarga & Pasangan" desc="Networking Keluarga" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <Select label="Status Pernikahan" name="maritalStatus" options={["Belum Menikah", "Menikah", "Duda", "Janda"]} onChange={handleChange} value={formData.maritalStatus} />
               <Select label="Pasangan Kader PMII?" name="spouseIsPmii" options={["Ya", "Tidak"]} onChange={handleChange} value={formData.spouseIsPmii} />
               <Input label="Nama Pasangan" name="spouseName" onChange={handleChange} value={formData.spouseName} />
               <Input label="Profesi Pasangan" name="spouseProfession" onChange={handleChange} value={formData.spouseProfession} />
            </div>
          </section>

          {/* 7. DATA JEJARING */}
          <section>
            <SectionTitle icon={Network} title="Jejaring Organisasi" desc="Afiliasi Luar" />
            <div className="flex flex-wrap gap-4 pt-2">
               {["NU", "Partai Politik", "NGO", "Ormas Lain", "Komunitas Bisnis", "Forum Profesi"].map(org => (
                 <label key={org} className={`flex items-center gap-3 px-6 py-3 rounded-2xl cursor-pointer transition-all border ${formData.networks?.includes(org) ? 'bg-primary/5 border-primary text-primary shadow-sm' : 'bg-gray-50 border-gray-100 text-gray-500 hover:bg-gray-100'}`}>
                    <input 
                      type="checkbox" 
                      className="accent-primary w-4 h-4" 
                      checked={formData.networks?.includes(org)}
                      onChange={() => handleCheckbox('networks', org)}
                    />
                    <span className="text-sm font-bold">{org}</span>
                 </label>
               ))}
            </div>
          </section>

          {/* 8. DATA KOLABORASI */}
          <section>
            <SectionTitle icon={Share2} title="Minat Kolaborasi" desc="Potensi Kerjasama" />
            <div className="flex flex-wrap gap-4 pt-2">
               {["Ekonomi", "Pendidikan", "Hukum", "Digitalisasi", "Politik", "Pertanian", "Investasi"].map(field => (
                 <label key={field} className={`flex items-center gap-3 px-6 py-3 rounded-2xl cursor-pointer transition-all border ${formData.interests?.includes(field) ? 'bg-accent/10 border-accent text-primary shadow-sm' : 'bg-gray-50 border-gray-100 text-gray-500 hover:bg-gray-100'}`}>
                    <input 
                      type="checkbox" 
                      className="accent-accent w-4 h-4" 
                      checked={formData.interests?.includes(field)}
                      onChange={() => handleCheckbox('interests', field)}
                    />
                    <span className="text-sm font-bold">{field}</span>
                 </label>
               ))}
            </div>
          </section>

          <button
            type="submit"
            className="w-full bg-accent text-primary font-bold py-6 rounded-[2rem] shadow-xl shadow-accent/20 hover:scale-[1.02] transition-all text-xl mt-12"
          >
            Submit Data Anggota
          </button>
        </form>
      </div>
    </div>
  );
}

function Input({ label, type = "text", required = false, colSpan = 1, placeholder = "", name, onChange, value }: any) {
  return (
    <div className={`${colSpan === 2 ? 'md:col-span-2' : ''} space-y-2`}>
      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block ml-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        value={value || ""}
        onChange={(e) => onChange(name, e.target.value)}
        className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-primary focus:bg-white transition-all shadow-sm"
      />
    </div>
  );
}

function Select({ label, options, name, onChange, value }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block ml-1">{label}</label>
      <select 
        name={name}
        value={value || ""}
        onChange={(e) => onChange(name, e.target.value)}
        className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-primary focus:bg-white transition-all shadow-sm appearance-none"
      >
        <option value="">Pilih...</option>
        {options.map((opt: string) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}
