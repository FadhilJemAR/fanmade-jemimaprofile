
import { Menu, Origami, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const navs = [
        { label: 'Tentang', href: '#about-section', isPrime: true },
        { label: 'Rekap', href: '#recap-section', isPrime: false },
        { label: 'Galeri', href: '#gallery-section', isPrime: false },
    ];

    // Variabel Animasi untuk Sidebar
    const sidebarVariants = {
        closed: { x: "100%" },
        opened: { x: 0}
    };

    // Variabel Animasi untuk Overlay
    const overlayVariants = {
        closed: { opacity: 0 },
        opened: { opacity: 1 }
    };

    return (
        <>
            <header className="sticky top-0 py-5 px-6 w-full flex justify-between items-center z-100 bg-white border-b border-gray-100">
                <div aria-label="Judul" className="flex items-center gap-2 ">
                    <Origami size={30} />
                    <h1 className="font-serif font-semibold text-lg tracking-tight">Jemima Evodie</h1>
                </div>

                {/* Hamburger Button (Mobile Only) */}
                <button 
                    onClick={() => setIsOpen(true)}
                    className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <Menu size={25} />
                </button>

                {/* Navigasi Desktop */}
                <nav className="hidden md:block md:text-sm">
                    <ul className="flex items-center gap-x-8">
                        {navs.map((nav, index: number) => (
                            <li key={index} className={`
                                ${nav.isPrime 
                                    ? "hover:scale-105 duration-200" 
                                    : "relative hover:cursor-pointer after:content-[''] after:left-0 after:-bottom-1 after:w-0 after:absolute after:h-0.5 after:bg-black hover:after:w-full after:duration-200 after:ease-in-out font-medium"
                                }`}
                            >
                                <a className={`${nav.isPrime ? "px-6 py-2.5 text-white bg-black " : ""} font-waffle`} href={nav.href}>
                                    {nav.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </header>

            {/* MOBILE SIDEBAR & OVERLAY */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* 1. Overlay (Latar belakang gelap) */}
                        <motion.div
                            variants={overlayVariants}
                            initial="closed"
                            animate="opened"
                            exit="closed"
                            onClick={() => setIsOpen(false)} // Klik luar buat nutup
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-110"
                        />

                        {/* 2. Sidebar Menu */}
                        <motion.div
                            variants={sidebarVariants}
                            initial="closed"
                            animate="opened"
                            exit="closed"
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="fixed top-0 right-0 w-70 h-screen bg-white z-120 shadow-2xl p-8 flex flex-col"
                        >
                            {/* Tombol Close */}
                            <div className="flex justify-end mb-10">
                                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                                    <X size={25} />
                                </button>
                            </div>

                            {/* Link Navigasi Mobile */}
                            <nav>
                                <ul className="flex flex-col gap-y-8 items-center">
                                    {navs.map((nav, index) => (
                                        <motion.li 
                                            key={index}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.1 * index }}
                                            className={`
                                                ${nav.isPrime 
                                                    ? "hover:scale-105 duration-200" 
                                                    : "relative hover:cursor-pointer after:content-[''] after:left-0 after:-bottom-1 after:w-0 after:absolute after:h-0.5 after:bg-black active:after:w-full after:duration-200 after:ease-in-out font-medium"
                                                    
                                           }
                                                px-6
                                           `
                                        }
                                        >
                                            <a 
                                                href={nav.href} 
                                                onClick={() => setIsOpen(false)} // Nutup setelah diklik
                                                className={`${nav.isPrime ? "px-6 py-2.5 text-white bg-black  w-full" : ""}  font-waffle inline-block`}
                                            >
                                                {nav.label}
                                            </a>
                                        </motion.li>
                                    ))}
                                </ul>
                            </nav>

                            {/* Footer Sidebar (Optional) */}
                            <div className="mt-auto pt-10 border-t border-gray-100">
                                <p className="text-xs text-gray-400 tracking-widest uppercase">Gen 13 • Trainee</p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}