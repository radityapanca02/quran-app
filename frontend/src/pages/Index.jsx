/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
    Languages, 
    Moon, 
    Sun, 
    Monitor, 
    Play, 
    BookOpen, 
    Smartphone, 
    MousePointer2,
    Sparkles,
    ChevronRight,
    ArrowRight
} from "lucide-react";

import logo from "/logo.png";

function Index() {
    const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
    const [lang, setLang] = useState(localStorage.getItem("lang") || "id");

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove("light", "dark");
        if (theme === "system") {
            const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
            root.classList.add(systemTheme);
        } else {
            root.classList.add(theme);
        }
        localStorage.setItem("theme", theme);
    }, [theme]);

    useEffect(() => {
        localStorage.setItem("lang", lang);
    }, [lang]);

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

    const fadeUp = { 
        hidden: { opacity: 0, y: 30 }, 
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } 
    };
    const staggerContainer = { 
        hidden: { opacity: 0 }, 
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } } 
    };

    return (
        <div className="min-h-screen bg-white dark:bg-[#05070d] text-gray-900 dark:text-gray-100 font-sans transition-colors duration-500 selection:bg-teal-500/30 overflow-x-hidden">
            
            {/* --- NAVBAR --- */}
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

            <div className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[90vh] text-center">
                
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-teal-500/10 dark:bg-teal-500/5 blur-[120px] rounded-full -z-10" />
                
                <motion.div 
                    className="relative z-10 w-full flex flex-col items-center" 
                    variants={staggerContainer} 
                    initial="hidden" 
                    animate="visible"
                >
                    <motion.div 
                        variants={fadeUp} 
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 dark:bg-teal-500/10 border border-teal-100 dark:border-teal-500/20 text-teal-600 dark:text-teal-400 text-xs font-bold mb-10"
                    >
                        <Sparkles size={14} className="animate-pulse" />
                        {t.badge[lang]}
                    </motion.div>
                    
                    <motion.h1 
                        variants={fadeUp} 
                        className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.95] mb-8"
                    >
                        {t.title1[lang]} <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500 dark:from-teal-400 dark:to-emerald-300">
                            {t.title2[lang]}
                        </span>
                    </motion.h1>
                    
                    <motion.p 
                        variants={fadeUp} 
                        className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl text-base md:text-xl leading-relaxed"
                    >
                        {t.desc[lang]}
                    </motion.p>
                    
                    <motion.div 
                        variants={fadeUp} 
                        className="mt-14 flex flex-col sm:flex-row gap-5 w-full sm:w-auto"
                    >
                        <Link 
                            to="/list-surah" 
                            className="group flex items-center justify-center gap-3 px-10 py-5 bg-teal-500 text-white rounded-2xl font-bold hover:bg-teal-600 transition-all shadow-xl shadow-teal-500/20 hover:-translate-y-1"
                        >
                            {t.btnStart[lang]}
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <a 
                            href="#fitur" 
                            className="flex items-center justify-center gap-3 px-10 py-5 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 rounded-2xl font-bold hover:border-teal-400 hover:text-teal-400 transition-all"
                        >
                            {t.btnFeature[lang]}
                        </a>
                    </motion.div>
                </motion.div>

                {/* Mouse Scroll Indicator */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-gray-400"
                >
                    <div className="w-1 h-12 rounded-full bg-gradient-to-b from-teal-500 to-transparent opacity-20" />
                </motion.div>
            </div>

            {/* --- FEATURES SECTION --- */}
            <div id="fitur" className="py-32 px-6 max-w-7xl mx-auto">
                <motion.div 
                    initial="hidden" 
                    whileInView="visible" 
                    viewport={{ once: true }} 
                    variants={fadeUp} 
                    className="text-center mb-20"
                >
                    <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-6">{t.featTitle[lang]}</h2>
                    <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg">{t.featDesc[lang]}</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { icon: <Play />, title: t.f1Title[lang], desc: t.f1Desc[lang], color: "from-blue-500/20" },
                        { icon: <BookOpen />, title: t.f2Title[lang], desc: t.f2Desc[lang], color: "from-teal-500/20" },
                        { icon: <Smartphone />, title: t.f3Title[lang], desc: t.f3Desc[lang], color: "from-emerald-500/20" }
                    ].map((feature, index) => (
                        <motion.div 
                            key={index} 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group p-10 rounded-[2.5rem] bg-gray-50 dark:bg-white/[0.02] border border-gray-100 dark:border-white/5 hover:border-teal-500/30 transition-all duration-500 relative overflow-hidden"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                            
                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-white dark:bg-white/10 text-teal-500 rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 group-hover:bg-teal-500 group-hover:text-white transition-all duration-500">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-black mb-4">{feature.title}</h3>
                                <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm md:text-base">{feature.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* --- CTA BOTTOM --- */}
            <div className="py-24 px-6">
                <div className="max-w-5xl mx-auto p-12 rounded-[3rem] bg-gradient-to-br from-teal-500 to-emerald-600 text-center text-white relative overflow-hidden shadow-2xl shadow-teal-500/20">
                    <div className="absolute -top-10 -right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                    <h2 className="text-3xl md:text-5xl font-black mb-6 relative z-10">Sudah Siap Membaca?</h2>
                    <p className="text-teal-50 mb-10 max-w-xl mx-auto relative z-10 opacity-90">Bergabunglah dengan ribuan pengguna lainnya untuk berinteraksi dengan Al-Qur'an secara digital dengan lebih mudah.</p>
                    <Link 
                        to="/list-surah" 
                        className="inline-flex items-center gap-2 px-10 py-5 bg-white text-teal-600 rounded-2xl font-black hover:bg-gray-100 transition-all relative z-10"
                    >
                        Mulai Sekarang <ChevronRight size={20} />
                    </Link>
                </div>
            </div>

            {/* --- FOOTER --- */}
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
                @keyframes blob {
                    0% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                    100% { transform: translate(0px, 0px) scale(1); }
                }
                .animate-blob {
                    animation: blob 7s infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
            `}</style>
        </div>
    );
}

export default Index;