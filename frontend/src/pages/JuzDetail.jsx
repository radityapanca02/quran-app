/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import { 
    ChevronLeft, 
    Search, 
    SkipForward, 
    LayoutGrid, 
    Book, 
    ArrowRight,
    ArrowLeft
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import logo from "/logo.png";

export default function JuzDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [juzData, setJuzData] = useState(null);
    const [surahs, setSurahs] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [lang] = useState(localStorage.getItem("lang") || "id");

    // Generate list Juz 1-30 untuk Sidebar
    const juzList = Array.from({ length: 30 }, (_, i) => i + 1);

    useEffect(() => {
        setJuzData(null);
        window.scrollTo(0, 0);
        
        fetch(`http://127.0.0.1:8001/api/juz/${id}?lang=${lang}`)
            .then(res => res.json())
            .then(data => {
                const ayahs = data[0].ayahs;
                const uniqueSurahs = [];
                const ids = new Set();
                
                ayahs.forEach(a => {
                    if (!ids.has(a.surah.number)) {
                        ids.add(a.surah.number);
                        uniqueSurahs.push(a.surah);
                    }
                });
                
                setSurahs(uniqueSurahs);
                setJuzData({ 
                    number: id, 
                    count: uniqueSurahs.length, 
                    ayahs: ayahs.length 
                });
            });
    }, [id]);

    // Search Logic
    const filteredSurahs = useMemo(() => {
        return surahs.filter(s => 
            s.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.number.toString().includes(searchQuery)
        );
    }, [surahs, searchQuery]);

    if (!juzData) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#05070d] text-teal-500">
                <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mb-4" />
                <span className="font-bold tracking-widest animate-pulse">MEMUAT JUZ {id}...</span>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#05070d] text-white font-sans selection:bg-teal-500/30">
            
            {/* --- NAVBAR --- */}
            <nav className="sticky top-0 z-[60] border-b border-white/10 bg-[#05070d]/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 md:px-6">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-teal-500/20 rounded-lg flex items-center justify-center">
                            <img src={logo} alt="QuranApp" className="w-5" />
                        </div>
                        <span className="text-teal-400 font-bold text-lg">QuranApp</span>
                    </div>

                    <div className="hidden md:flex items-center gap-6 text-sm text-gray-400 font-medium">
                        <span className="hover:text-teal-400 cursor-pointer transition-colors" onClick={() => navigate('/')}>Beranda</span>
                        <span className="text-teal-400 border-b-2 border-teal-400 pb-1">Juz {id}</span>
                        <span className="hover:text-teal-400 cursor-pointer transition-colors">Doa</span>
                        <span className="hover:text-teal-400 cursor-pointer transition-colors">AI Chat</span>
                    </div>

                    <button className="text-sm bg-white/5 border border-white/10 px-4 py-1.5 rounded-lg hover:bg-white/10 transition">
                        Masuk
                    </button>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 px-4 md:px-6 py-8">

                {/* --- SIDEBAR JUZ (Desktop) --- */}
                <aside className="hidden lg:flex flex-col w-[280px] shrink-0 h-[calc(100vh-140px)] sticky top-24">
                    <div className="flex items-center gap-2 mb-4 text-gray-400 px-2">
                        <LayoutGrid size={18} />
                        <span className="text-sm font-bold uppercase tracking-widest">Daftar Juz</span>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto pr-2 custom-scroll grid grid-cols-3 gap-2">
                        {juzList.map(num => (
                            <button
                                key={num}
                                onClick={() => navigate(`/juz/${num}`)}
                                className={`h-12 flex items-center justify-center rounded-xl border transition-all font-bold ${
                                    Number(id) === num
                                        ? "bg-teal-500 text-white border-teal-400 shadow-lg shadow-teal-500/20"
                                        : "bg-white/5 border-white/5 hover:border-teal-500/50 text-gray-400"
                                }`}
                            >
                                {num}
                            </button>
                        ))}
                    </div>
                </aside>

                {/* --- CONTENT AREA --- */}
                <div className="flex-1 flex flex-col min-w-0">
                    
                    {/* Header Nav */}
                    <div className="flex items-center justify-between mb-6">
                        <button
                            onClick={() => navigate(-1)}
                            className="flex items-center gap-2 text-gray-400 hover:text-white transition group"
                        >
                            <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                            <span className="text-sm">Kembali</span>
                        </button>
                        
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] px-2 py-1 bg-teal-500/10 text-teal-400 rounded-md font-bold uppercase">Bagian Al-Qur'an</span>
                        </div>
                    </div>

                    {/* HERO JUZ CARD */}
                    <div className="relative p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-teal-600/20 via-teal-900/10 to-transparent border border-white/10 mb-10 overflow-hidden">
                        <div className="relative z-10">
                            <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter italic">JUZ {id}</h1>
                            <div className="flex flex-wrap items-center gap-4 text-gray-300">
                                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <Book size={16} className="text-teal-400" />
                                    <span className="text-sm font-medium">{juzData.count} Surah Terkait</span>
                                </div>
                                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <LayoutGrid size={16} className="text-teal-400" />
                                    <span className="text-sm font-medium">{juzData.ayahs} Total Ayat</span>
                                </div>
                            </div>
                        </div>
                        {/* Decorative background element */}
                        <div className="absolute -right-16 -top-16 w-64 h-64 bg-teal-500/10 blur-[100px] rounded-full"></div>
                    </div>

                    {/* SEARCH IN JUZ */}
                    <div className="relative mb-8">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                        <input 
                            type="text" 
                            placeholder="Cari nama surah dalam Juz ini..."
                            className="w-full bg-white/5 border border-white/10 rounded-3xl py-4 pl-14 pr-6 text-sm md:text-base focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition shadow-2xl"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* SURAH GRID */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                        <AnimatePresence mode='popLayout'>
                            {filteredSurahs.map((s, index) => (
                                <motion.div 
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ delay: index * 0.05 }}
                                    key={s.number} 
                                    onClick={() => navigate(`/surah/${s.number}`)} 
                                    className="group relative p-6 rounded-[2rem] bg-white/[0.03] border border-white/5 cursor-pointer hover:bg-teal-500/[0.05] hover:border-teal-400/30 transition-all duration-300"
                                >
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="w-12 h-12 flex items-center justify-center bg-teal-500/10 text-teal-400 rounded-2xl font-bold border border-teal-500/20 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                                            {s.number}
                                        </div>
                                        <div className="text-right">
                                            <span className="font-[Amiri] text-3xl text-white group-hover:text-teal-400 transition-colors leading-none">
                                                {s.name}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    <div className="space-y-1">
                                        <h3 className="font-bold text-xl text-white group-hover:text-teal-400 transition-colors">
                                            {s.englishName}
                                        </h3>
                                        <p className="text-xs text-gray-500 uppercase tracking-widest font-medium">
                                            {s.numberOfAyahs} Ayat • {s.revelationType}
                                        </p>
                                    </div>

                                    {/* Hover Arrow */}
                                    <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                                        <ArrowRight className="text-teal-400" size={20} />
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* EMPTY STATE */}
                    {filteredSurahs.length === 0 && (
                        <div className="py-20 text-center text-gray-500">
                            <Search size={48} className="mx-auto mb-4 opacity-20" />
                            <p>Surah "{searchQuery}" tidak ditemukan dalam Juz ini.</p>
                        </div>
                    )}

                    {/* BOTTOM NAVIGATION */}
                    <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-4 justify-between">
                        {Number(id) > 1 && (
                            <button 
                                onClick={() => navigate(`/juz/${Number(id) - 1}`)} 
                                className="flex items-center gap-4 px-8 py-5 bg-white/5 border border-white/10 rounded-2xl font-bold text-xs tracking-widest hover:border-teal-500/50 hover:bg-white/10 transition-all"
                            >
                                <ArrowLeft size={18} /> JUZ SEBELUMNYA
                            </button>
                        )}
                        
                        {Number(id) < 30 && (
                            <button 
                                onClick={() => navigate(`/juz/${Number(id) + 1}`)} 
                                className="flex items-center gap-4 px-8 py-5 bg-teal-500 text-white rounded-2xl font-bold text-xs tracking-widest hover:bg-teal-600 shadow-xl shadow-teal-500/20 transition-all ml-auto"
                            >
                                JUZ SELANJUTNYA <ArrowRight size={18} />
                            </button>
                        )}
                    </div>

                </div>
            </main>

            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.05); border-radius: 10px; }
                .custom-scroll::-webkit-scrollbar-thumb:hover { background: rgba(20, 184, 166, 0.3); }
            `}</style>
        </div>
    );
}