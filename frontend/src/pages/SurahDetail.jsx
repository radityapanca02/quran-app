/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/immutability */
/* eslint-disable no-unused-vars */
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef, useMemo } from "react";
import { 
    Languages, 
    Type, 
    Copy, 
    BookOpen, 
    Play, 
    Pause, 
    ChevronLeft, 
    Search,
    SkipForward,
    Menu,
    X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import logo from "/logo.png";

/* GLOBAL AUDIO */
const globalAudio = {
    instance: null,
    currentAyah: null,
    type: null
};

/* HELPER */
const extractQariName = (url) => {
    if (!url) return "";
    const parts = url.split("/");
    const name = parts[parts.length - 2];
    return name.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
};

/* TOGGLE COMPONENT */
function Toggle({ label, value, onChange }) {
    return (
        <div className="flex items-center gap-2">
            <span className="text-[10px] md:text-sm text-gray-400 whitespace-nowrap">{label}</span>
            <button
                onClick={() => onChange(!value)}
                className={`relative w-9 h-5 md:w-11 md:h-6 rounded-full transition ${
                    value ? "bg-teal-500" : "bg-white/10"
                }`}
            >
                <span
                    className={`absolute top-1 left-1 w-3 h-3 md:w-4 md:h-4 rounded-full bg-white transition ${
                        value ? "translate-x-4 md:translate-x-5" : ""
                    }`}
                />
            </button>
        </div>
    );
}

export default function SurahDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [surahInfo, setSurahInfo] = useState(null);
    const [ayahs, setAyahs] = useState([]);
    const [listSurah, setListSurah] = useState([]);
    const [qariList, setQariList] = useState([]);
    const [tafsir, setTafsir] = useState([]);

    const [activeAyah, setActiveAyah] = useState(null);
    const [showLatin, setShowLatin] = useState(true);
    const [showTranslate, setShowTranslate] = useState(true);
    const [qari, setQari] = useState("05");
    const [isPlayingFull, setIsPlayingFull] = useState(false);
    const [copied, setCopied] = useState(null);
    const [showTafsirModal, setShowTafsirModal] = useState(false);
    const [selectedTafsir, setSelectedTafsir] = useState(null);
    const [openQari, setOpenQari] = useState(false);
    
    // Search & UI State
    const [searchQuery, setSearchQuery] = useState("");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const ayahRefs = useRef({});

    useEffect(() => {
        const handler = (e) => {
            if (!e.target.closest(".qari-dropdown")) {
                setOpenQari(false);
            }
        };
        document.addEventListener("click", handler);
        return () => document.removeEventListener("click", handler);
    }, []);

    /* FETCH DATA */
    useEffect(() => {
        window.scrollTo(0, 0);
        fetch(`http://127.0.0.1:8001/api/surah/${id}`)
            .then(res => res.json())
            .then((data) => {
                setSurahInfo({
                    nomor: data.nomor,
                    name: data.nama,
                    latin: data.namaLatin,
                    arti: data.arti,
                    jumlah: data.jumlahAyat,
                    turun: data.tempatTurun,
                    deskripsi: data.deskripsi,
                    audioFull: data.audioFull
                });

                const qariGenerated = Object.entries(data.audioFull).map(([key, url]) => ({
                    key,
                    name: extractQariName(url)
                }));
                setQariList(qariGenerated);

                const ayat = data.ayat.map(a => ({
                    number: a.nomorAyat,
                    text: a.teksArab,
                    latin: a.teksLatin,
                    arti: a.teksIndonesia,
                    audio: a.audio
                }));
                setAyahs(ayat);
            });

        fetch(`http://127.0.0.1:8001/api/list-surah`)
            .then(res => res.json())
            .then(setListSurah);

        fetch(`https://equran.id/api/v2/tafsir/${id}`)
            .then(res => res.json())
            .then(res => setTafsir(res.data.tafsir));
            
        return () => stopAudio();
    }, [id]);

    /* FILTER SURAH LOGIC */
    const filteredSurah = useMemo(() => {
        return listSurah.filter(s => 
            s.namaLatin.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.nomor.toString().includes(searchQuery)
        );
    }, [listSurah, searchQuery]);

    /* AUDIO LOGIC */
    const stopAudio = () => {
        if (globalAudio.instance) {
            globalAudio.instance.pause();
            globalAudio.instance = null;
        }
        setIsPlayingFull(false);
        setActiveAyah(null);
    };

    const playAyat = (num) => {
        const ayah = ayahs[num - 1];
        if (!ayah) return;
        const url = ayah.audio?.[qari];
        if (!url) return;

        if (globalAudio.instance && globalAudio.currentAyah === num && globalAudio.type === "ayah") {
            stopAudio();
            return;
        }

        stopAudio();
        const audio = new Audio(url);
        audio.onended = () => {
            if (num < ayahs.length) playAyat(num + 1);
            else setActiveAyah(null);
        };
        audio.play();

        globalAudio.instance = audio;
        globalAudio.currentAyah = num;
        globalAudio.type = "ayah";
        setActiveAyah(num);
    };

    const playFull = () => {
        const url = surahInfo?.audioFull?.[qari];
        if (!url) return;

        if (globalAudio.instance && globalAudio.type === "full") {
            stopAudio();
            return;
        }

        stopAudio();
        const audio = new Audio(url);
        audio.onended = () => setIsPlayingFull(false);
        audio.play();

        globalAudio.instance = audio;
        globalAudio.type = "full";
        setIsPlayingFull(true);
    };

    const handleCopy = (a) => {
        const text = `${a.text}\n\n${a.latin}\n\n${a.arti}`;
        navigator.clipboard.writeText(text);
        setCopied(a.number);
        setTimeout(() => setCopied(null), 1500);
    };

    const goToNextSurah = () => {
        const nextId = Number(id) + 1;
        if (nextId <= 114) {
            stopAudio();
            navigate(`/surah/${nextId}`);
        }
    };

    /* AUTO SCROLL */
    useEffect(() => {
        if (activeAyah && ayahRefs.current[activeAyah]) {
            ayahRefs.current[activeAyah].scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    }, [activeAyah]);

    if (!surahInfo) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#05070d]">
                <div className="w-10 h-10 border-4 border-teal-400 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#05070d] text-white font-sans selection:bg-teal-500/30">
            
            <nav className="sticky top-0 z-60 border-b border-white/10 bg-[#05070d]/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 md:px-6">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-teal-500/20 rounded-lg flex items-center justify-center">
                            <img src={logo} alt="QuranApp" className="w-5" />
                        </div>
                        <span className="text-teal-400 font-bold text-lg hidden sm:block">QuranApp</span>
                    </div>

                    <div className="hidden md:flex items-center gap-6 text-sm text-gray-400">
                        {["Beranda", "Doa", "Jadwal Shalat"].map((item) => (
                            <span key={item} className="hover:text-teal-400 cursor-pointer transition-colors">{item}</span>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="text-sm bg-white/5 border border-white/10 px-4 py-1.5 rounded-lg hover:bg-white/10 transition">
                            Masuk
                        </button>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6 px-4 md:px-6 py-6">

                <aside className="hidden lg:flex flex-col w-[300px] shrink-0 h-[calc(100vh-120px)] sticky top-24">
                    <div className="relative mb-4">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                        <input 
                            type="text" 
                            placeholder="Cari Surah..."
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-teal-500/50 transition"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    
                    <div className="flex-1 overflow-y-auto pr-2 custom-scroll space-y-2">
                        {filteredSurah.map(s => (
                            <div
                                key={s.nomor}
                                onClick={() => navigate(`/surah/${s.nomor}`)}
                                className={`p-3 rounded-xl cursor-pointer transition-all border ${
                                    Number(id) === s.nomor
                                        ? "bg-teal-500/20 border-teal-400/40"
                                        : "hover:bg-white/5 border-transparent"
                                }`}
                            >
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs text-gray-500 w-5">{s.nomor}</span>
                                        <div>
                                            <div className="text-sm font-medium">{s.namaLatin}</div>
                                            <div className="text-[10px] text-gray-500 uppercase tracking-wider">{s.arti}</div>
                                        </div>
                                    </div>
                                    <div className="text-teal-400 font-[Amiri] text-lg">{s.nama}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </aside>

                <div className="flex-1 flex flex-col min-w-0">
                    
                    {/* Search Bar (Mobile & Tablet) */}
                    <div className="lg:hidden relative mb-6">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input 
                            type="text" 
                            placeholder="Cari Surah..."
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-teal-400 transition"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        {searchQuery && (
                            <div className="absolute top-full left-0 right-0 z-50 mt-2 bg-[#0b0e14] border border-white/10 rounded-xl max-h-60 overflow-y-auto shadow-2xl">
                                {filteredSurah.map(s => (
                                    <div key={s.nomor} onClick={() => { navigate(`/surah/${s.nomor}`); setSearchQuery(""); }} className="p-4 hover:bg-white/5 border-b border-white/5 flex justify-between">
                                        <span>{s.namaLatin}</span>
                                        <span className="text-teal-400">{s.nama}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="flex items-center justify-between mb-6">
                        <button
                            onClick={() => navigate("/list-surah")}
                            className="flex items-center gap-2 text-gray-400 hover:text-white transition"
                        >
                            <ChevronLeft size={18} />
                            <span className="text-sm">Kembali</span>
                        </button>

                        {Number(id) < 114 && (
                            <button 
                                onClick={goToNextSurah}
                                className="flex items-center gap-2 text-teal-400 hover:bg-teal-500/10 px-3 py-1.5 rounded-lg transition"
                            >
                                <span className="text-sm font-medium">Surah Berikutnya</span>
                                <SkipForward size={16} />
                            </button>
                        )}
                    </div>

                    {/* Surah Hero Card */}
                    <div className="relative p-6 md:p-8 rounded-3xl bg-gradient-to-br from-teal-600/20 to-transparent border border-white/10 mb-8 overflow-hidden">
                        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h1 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">{surahInfo.latin}</h1>
                                <p className="text-sm md:text-base text-gray-300 flex items-center gap-2">
                                    <span className="px-2 py-0.5 bg-white/10 rounded-md text-xs">{surahInfo.turun}</span>
                                    <span>•</span>
                                    <span>{surahInfo.jumlah} Ayat</span>
                                    <span>•</span>
                                    <span className="text-teal-400">{surahInfo.arti}</span>
                                </p>
                            </div>
                            <div className="text-5xl md:text-6xl font-[Amiri] text-teal-400 drop-shadow-lg">
                                {surahInfo.name}
                            </div>
                        </div>
                    </div>

                    {/* CONTROL PANEL - FIX TERPOTONG DI SINI */}
                    <div className="flex flex-col md:flex-row md:items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 mb-8 overflow-visible relative z-40">
                        
                        <div className="flex flex-wrap items-center gap-4 shrink-0">
                            {/* QARI SELECTOR */}
                            <div className="relative qari-dropdown z-50">
                                <button
                                    onClick={() => setOpenQari(!openQari)}
                                    className="h-10 px-4 flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 hover:border-teal-400 transition min-w-[200px] justify-between text-sm"
                                >
                                    <span className="truncate">
                                        {qariList.find(q => q.key === qari)?.name || "Pilih Qari"}
                                    </span>
                                    <span className={`transition-transform duration-200 ${openQari ? 'rotate-180' : ''}`}>▼</span>
                                </button>
                                
                                {openQari && (
                                    <div className="absolute top-full left-0 mt-2 w-full max-h-60 overflow-y-auto bg-[#0b0e14] border border-white/10 rounded-xl z-[100] shadow-[0_10px_40px_rgba(0,0,0,0.8)] backdrop-blur-xl">
                                        {qariList.map(q => (
                                            <div 
                                                key={q.key} 
                                                onClick={() => { setQari(q.key); setOpenQari(false); }}
                                                className={`px-4 py-3 hover:bg-teal-500/20 cursor-pointer text-sm border-b border-white/5 last:border-0 ${qari === q.key ? 'text-teal-400 bg-teal-500/10' : ''}`}
                                            >
                                                {q.name}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <button
                                onClick={playFull}
                                className={`h-10 px-6 flex items-center gap-2 rounded-full transition font-medium text-sm whitespace-nowrap ${
                                    isPlayingFull 
                                    ? "bg-red-500/20 text-red-400 border border-red-500/20" 
                                    : "bg-teal-500 text-white shadow-lg shadow-teal-500/20 hover:scale-105"
                                }`}
                            >
                                {isPlayingFull ? <Pause size={16} /> : <Play size={16} fill="currentColor" />}
                                {isPlayingFull ? "Stop Audio" : "Play Full Audio"}
                            </button>
                        </div>

                        <div className="hidden md:block w-px h-6 bg-white/10 mx-2"></div>

                        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
                            <Toggle label="Latin" value={showLatin} onChange={setShowLatin} />
                            <Toggle label="Terjemahan" value={showTranslate} onChange={setShowTranslate} />
                        </div>
                    </div>

                    {/* AYAH LIST */}
                    <div className="space-y-6 pb-20">
                        {ayahs.map((a) => (
                            <div
                                key={a.number}
                                ref={(el) => (ayahRefs.current[a.number] = el)}
                                className={`group p-6 md:p-8 rounded-3xl border transition-all duration-300 ${
                                    activeAyah === a.number
                                        ? "border-teal-400/50 bg-teal-500/[0.05] ring-1 ring-teal-400/20"
                                        : "border-white/5 bg-white/[0.02] hover:bg-white/[0.04]"
                                }`}
                            >
                                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                                    <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
                                        {a.number}
                                    </div>
                                    
                                    <div className="flex items-center gap-2">
                                        <button onClick={() => playAyat(a.number)} className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-teal-500/20 hover:text-teal-400 transition">
                                            {activeAyah === a.number ? <Pause size={18} /> : <Play size={18} />}
                                        </button>
                                        <button onClick={() => handleCopy(a)} className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-teal-500/20 hover:text-teal-400 transition">
                                            <Copy size={18} />
                                        </button>
                                        <button 
                                            onClick={() => {
                                                const t = tafsir?.find(x => x.ayat === a.number);
                                                setSelectedTafsir({ number: a.number, text: t?.teks || "Tafsir tidak ditemukan." });
                                                setShowTafsirModal(true);
                                            }}
                                            className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-teal-500/20 hover:text-teal-400 transition"
                                        >
                                            <BookOpen size={18} />
                                        </button>
                                    </div>
                                </div>

                                <div className="text-right mb-8">
                                    <p className="font-[Amiri] text-3xl md:text-4xl leading-[1.8] md:leading-[2] text-white/90">
                                        {a.text}
                                    </p>
                                </div>

                                <div className="space-y-4 max-w-4xl">
                                    {showLatin && <p className="text-teal-400/90 text-sm md:text-base leading-relaxed italic">{a.latin}</p>}
                                    {showTranslate && <p className="text-gray-400 text-sm md:text-base leading-relaxed">{a.arti}</p>}
                                </div>
                            </div>
                        ))}

                        {/* BOTTOM NAVIGATION */}
                        {Number(id) < 114 && (
                            <div className="pt-10 flex justify-center">
                                <button
                                    onClick={goToNextSurah}
                                    className="group flex flex-col items-center gap-4 p-8 rounded-3xl border border-white/10 bg-white/5 hover:bg-teal-500/10 hover:border-teal-500/30 transition-all w-full md:w-auto md:min-w-[400px]"
                                >
                                    <span className="text-gray-500 text-sm uppercase tracking-widest">Lanjut Ke Surah Berikutnya</span>
                                    <div className="flex items-center gap-4">
                                        <span className="text-2xl font-bold group-hover:text-teal-400 transition">
                                            {listSurah.find(s => s.nomor === Number(id) + 1)?.namaLatin}
                                        </span>
                                        <SkipForward className="text-teal-500 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* MODAL TAFSIR */}
            <AnimatePresence>
                {showTafsirModal && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                        <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="w-full max-w-3xl bg-[#0b0e14] border border-white/10 rounded-3xl overflow-hidden flex flex-col max-h-[85vh]">
                            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-teal-500/20 flex items-center justify-center"><BookOpen size={20} className="text-teal-400"/></div>
                                    <div><h2 className="font-bold">Tafsir Ayat {selectedTafsir?.number}</h2></div>
                                </div>
                                <button onClick={() => setShowTafsirModal(false)} className="p-2 hover:bg-white/10 rounded-full transition"><X size={20} /></button>
                            </div>
                            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 custom-scroll">
                                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-right font-[Amiri] text-2xl leading-loose">
                                    {ayahs.find(a => a.number === selectedTafsir?.number)?.text}
                                </div>
                                <div className="text-gray-300 leading-[1.8] text-sm md:text-base space-y-4">
                                    {selectedTafsir?.text?.split("\n").map((p, i) => <p key={i}>{p}</p>)}
                                </div>
                            </div>
                            <div className="p-6 border-t border-white/10 flex justify-end">
                                <button onClick={() => setShowTafsirModal(false)} className="px-6 py-2 rounded-xl bg-teal-500 text-white font-medium hover:bg-teal-600 transition">Tutup</button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* NOTIFIKASI COPY */}
            <AnimatePresence>
                {copied && (
                    <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[110] bg-teal-500 text-white px-6 py-3 rounded-2xl shadow-2xl font-medium flex items-center gap-3">
                        <Copy size={18} /> Berhasil menyalin!
                    </motion.div>
                )}
            </AnimatePresence>
            
            <style>{`
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
        </div>
    );
}