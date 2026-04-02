/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import { useEffect, useState, useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
    Search, 
    Book, 
    LayoutGrid, 
    Layers, 
    Navigation, 
    ArrowRight,
    Star
} from "lucide-react";

import logo from "/logo.png";

function Home() {
    const [surahs, setSurahs] = useState([]);
    const [search, setSearch] = useState("");
    const [activeTab, setActiveTab] = useState("surah"); // 'surah' atau 'juz'
    const navigate = useNavigate();
    const [lang, setLang] = useState(localStorage.getItem("lang") || "id");

    useEffect(() => {
        fetch("http://127.0.0.1:8001/api/list-surah")
            .then(res => res.json())
            .then(data => setSurahs(data));
    }, []);

    const t = {
        badge: { id: "Platform Digital Interaktif", en: "Interactive Digital Platform" },
        title1: { id: "Mendalami Al-Qur'an", en: "Immerse in the Quran" },
        title2: { id: "Dengan Teknologi", en: "With Technology" },
        desc: { 
            id: "Nikmati pengalaman membaca Al-Qur'an yang modern dan responsif. Dilengkapi fitur audio murottal, tafsir lengkap, dan navigasi juz yang intuitif.", 
            en: "Enjoy a modern and responsive Quran reading experience. Featuring audio recitations, full tafsir, and intuitive juz navigation." 
        },
        btnStart: { id: "Mulai Membaca", en: "Start Reading" },
        btnFeature: { id: "Lihat Fitur", en: "View Features" },
        featTitle: { id: "Pengalaman Ibadah Digital", en: "Digital Worship Experience" },
        featDesc: { 
            id: "Kami menghadirkan fitur-fitur terbaik untuk mendukung kenyamanan Anda dalam berinteraksi dengan ayat suci di mana pun.", 
            en: "We provide the best features to support your comfort in interacting with holy verses anywhere." 
        },
        f1Title: { id: "Audio & Qari", en: "Audio & Recitation" },
        f1Desc: { id: "Dengarkan lantunan ayat dari berbagai Qari internasional dengan kontrol penuh.", en: "Listen to verse recitations from various international Qaris with full control." },
        f2Title: { id: "Eksplorasi Juz", en: "Juz Exploration" },
        f2Desc: { id: "Navigasi cepat antar 30 Juz dan 114 Surah dengan satu klik saja.", en: "Quickly navigate between 30 Juz and 114 Surahs with just one click." },
        f3Title: { id: "Responsifitas Tinggi", en: "Highly Responsive" },
        f3Desc: { id: "Tampilan optimal di perangkat apa pun, mulai dari smartphone hingga desktop.", en: "Optimal display on any device, from smartphones to desktops." },
        footer: { id: "Dibuat dengan penuh cinta.", en: "Built with love." }
    };

    const filteredSurahs = useMemo(() => {
        const q = search.toLowerCase();
        return surahs.filter((s) => 
            s.namaLatin.toLowerCase().includes(q) ||
            s.nama.includes(q) ||
            s.arti.toLowerCase().includes(q) ||
            s.nomor.toString() === q
        );
    }, [surahs, search]);

    const juzList = Array.from({ length: 30 }, (_, i) => i + 1);

    return (
        <div className="min-h-screen bg-[#05070d] text-white overflow-x-hidden">
            
            <nav className="fixed top-0 left-0 w-full p-4 md:px-10 md:py-6 flex justify-between items-center z-[100] bg-white/70 dark:bg-[#05070d]/70 backdrop-blur-xl border-b border-gray-100 dark:border-white/5 transition-all">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-teal-500/20 rounded-xl flex items-center justify-center border border-teal-500/20">
                        <img src={logo} alt="Logo" className="w-5" />
                    </div>
                    <div className="font-bold text-xl tracking-tighter text-teal-600 dark:text-teal-400">
                        <Link to="/">Quran<span className="text-gray-900 dark:text-white font-light">App</span></Link>
                    </div>
                </div>
                
                <div className="flex items-center gap-4">
                    {/* <div className="bg-gray-100 dark:bg-white/5 p-1 rounded-xl flex gap-1 border border-transparent dark:border-white/5">
                        <button onClick={() => setLang('id')} className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${lang === 'id' ? 'bg-white dark:bg-teal-500 dark:text-white shadow-sm' : 'text-gray-500'}`}>ID</button>
                        <button onClick={() => setLang('en')} className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${lang === 'en' ? 'bg-white dark:bg-teal-500 dark:text-white shadow-sm' : 'text-gray-500'}`}>EN</button>
                    </div>

                    <div className="hidden sm:flex bg-gray-100 dark:bg-white/5 p-1 rounded-xl gap-1 border border-transparent dark:border-white/5">
                        <button onClick={() => setTheme('light')} className={`p-2 rounded-lg transition ${theme === 'light' ? 'bg-white text-teal-600 shadow-sm' : 'text-gray-400'}`}><Sun size={14}/></button>
                        <button onClick={() => setTheme('dark')} className={`p-2 rounded-lg transition ${theme === 'dark' ? 'bg-white dark:bg-gray-800 text-teal-400 shadow-sm' : 'text-gray-400'}`}><Moon size={14}/></button>
                        <button onClick={() => setTheme('system')} className={`p-2 rounded-lg transition ${theme === 'system' ? 'bg-white dark:bg-gray-800 text-teal-400 shadow-sm' : 'text-gray-400'}`}><Monitor size={14}/></button>
                    </div> */}
                </div>
            </nav>

            {/* HERO SECTION */}
            <header className="relative pt-16 pb-12 px-6 overflow-hidden">
                {/* Background Glows */}
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-teal-500/10 blur-[120px] rounded-full -z-10" />
                <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-500/5 blur-[100px] rounded-full -z-10" />

                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight tracking-tight pt-5">
                            Baca & Pelajari <br/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">
                                Al-Qur'an Al-Karim
                            </span>
                        </h1>
                        <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                            Akses 114 Surah dan 30 Juz dengan transliterasi, terjemahan bahasa Indonesia, 
                            serta audio dari Qari internasional secara gratis.
                        </p>
                    </motion.div>

                    {/* SEARCH BAR PREMIUM */}
                    <div className="relative max-w-2xl mx-auto group">
                        <div className="absolute inset-0 bg-teal-500/20 blur-xl group-focus-within:bg-teal-500/30 transition-all duration-500 -z-10" />
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-teal-400 transition-colors" size={20} />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari Surah (contoh: Al-Fatihah atau 1)..."
                            className="w-full bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm md:text-base focus:outline-none focus:border-teal-400/50 transition-all shadow-2xl"
                        />
                    </div>

                    {/* STATS QUICK INFO */}
                    <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-10">
                        <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/5 text-xs md:text-sm text-gray-400">
                            <Star size={14} className="text-teal-400" /> 114 Surah
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/5 text-xs md:text-sm text-gray-400">
                            <Book size={14} className="text-blue-400" /> 6.236 Ayat
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/5 text-xs md:text-sm text-gray-400">
                            <Layers size={14} className="text-emerald-400" /> 30 Juz
                        </div>
                    </div>
                </div>
            </header>

            {/* TAB SECTION SWITCHER */}
            <div className="max-w-7xl mx-auto px-6 mb-12">
                <div className="flex items-center justify-center p-1.5 bg-white/5 border border-white/10 rounded-2xl w-fit mx-auto backdrop-blur-md">
                    <button
                        onClick={() => setActiveTab("surah")}
                        className={`flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                            activeTab === "surah" 
                            ? "bg-teal-500 text-white shadow-lg shadow-teal-500/20 scale-105" 
                            : "text-gray-400 hover:text-white"
                        }`}
                    >
                        <Book size={18} /> Daftar Surah
                    </button>
                    <button
                        onClick={() => setActiveTab("juz")}
                        className={`flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                            activeTab === "juz" 
                            ? "bg-teal-500 text-white shadow-lg shadow-teal-500/20 scale-105" 
                            : "text-gray-400 hover:text-white"
                        }`}
                    >
                        <Layers size={18} /> Daftar Juz
                    </button>
                </div>
            </div>

            {/* MAIN GRID CONTENT */}
            <div className="max-w-7xl mx-auto px-6 pb-24">
                <AnimatePresence mode="wait">
                    {activeTab === "surah" ? (
                        <motion.div 
                            key="surah-grid"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {filteredSurahs.map((s, i) => (
                                <motion.div
                                    key={s.nomor}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.02 }}
                                    onClick={() => navigate(`/surah/${s.nomor}`)}
                                    className="group relative p-6 rounded-[2rem] bg-white/[0.03] border border-white/5 cursor-pointer hover:bg-teal-500/[0.05] hover:border-teal-400/30 transition-all duration-300 overflow-hidden"
                                >
                                    {/* Number Circle */}
                                    <div className="flex justify-between items-center mb-6">
                                        <div className="w-12 h-12 flex items-center justify-center bg-teal-500/10 text-teal-400 rounded-2xl font-bold border border-teal-500/20 group-hover:bg-teal-500 group-hover:text-white group-hover:scale-110 transition-all duration-300">
                                            {s.nomor}
                                        </div>
                                        <div className="text-right">
                                            <span className="font-[Amiri] text-3xl text-white group-hover:text-teal-400 transition-colors">
                                                {s.nama}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Text Info */}
                                    <div className="mb-6">
                                        <h3 className="text-xl font-bold mb-1 group-hover:text-teal-400 transition-colors">
                                            {s.namaLatin}
                                        </h3>
                                        <p className="text-sm text-gray-500 font-medium italic">
                                            {s.arti}
                                        </p>
                                    </div>

                                    {/* Footer Info */}
                                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                        <div className="flex gap-2">
                                            <span className="text-[10px] px-2 py-1 bg-white/5 rounded-md text-gray-400 group-hover:text-gray-300 transition-colors">
                                                {s.tempatTurun}
                                            </span>
                                            <span className="text-[10px] px-2 py-1 bg-white/5 rounded-md text-gray-400 group-hover:text-gray-300 transition-colors">
                                                {s.jumlahAyat} Ayat
                                            </span>
                                        </div>
                                        <ArrowRight size={18} className="text-teal-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div 
                            key="juz-grid"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
                        >
                            {juzList.map((num) => (
                                <div
                                    key={num}
                                    onClick={() => navigate(`/juz/${num}`)}
                                    className="group relative p-8 rounded-[2rem] bg-white/[0.03] border border-white/5 cursor-pointer hover:bg-teal-500/[0.05] hover:border-teal-400/30 transition-all text-center"
                                >
                                    <div className="text-xs text-gray-500 uppercase tracking-[0.2em] mb-2 group-hover:text-teal-500 transition-colors">
                                        Bagian
                                    </div>
                                    <div className="text-4xl font-black mb-1 group-hover:scale-110 transition-transform">
                                        {num}
                                    </div>
                                    <div className="text-sm font-bold text-gray-400 group-hover:text-white transition-colors">
                                        Juz
                                    </div>
                                    
                                    {/* Hover Decor */}
                                    <div className="absolute inset-x-0 bottom-0 h-1 bg-teal-500 scale-x-0 group-hover:scale-x-50 transition-transform rounded-full" />
                                </div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Empty State */}
                {activeTab === "surah" && filteredSurahs.length === 0 && (
                    <div className="text-center py-20 opacity-40">
                        <Search size={48} className="mx-auto mb-4" />
                        <p className="text-lg">Surah "{search}" tidak ditemukan.</p>
                    </div>
                )}
            </div>

            {/* FOOTER */}
            <footer className="py-12 border-t border-gray-100 dark:border-white/5 bg-white dark:bg-[#05070d] text-center transition-colors">
                <div className="flex items-center justify-center gap-3 mb-6">
                    <img src={logo} alt="Logo" className="w-5 opacity-40" />
                    <span className="font-bold text-gray-400 uppercase tracking-widest text-xs">QuranApp Digital</span>
                </div>
                <p className="text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} — {t.footer[lang]}
                </p>
            </footer>

            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: rgba(20, 184, 166, 0.2); border-radius: 10px; }
            `}</style>
        </div>
    );
}

export default Home;