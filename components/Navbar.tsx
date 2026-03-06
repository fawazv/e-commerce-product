"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Hero section is 500vh — stay transparent until fully scrolled past it
            const heroHeight = 5 * window.innerHeight;
            setScrolled(window.scrollY > heroHeight);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? "bg-black/60 backdrop-blur-2xl shadow-2xl"
                : "bg-transparent"
                }`}
            style={{ paddingTop: scrolled ? "12px" : "20px", paddingBottom: scrolled ? "12px" : "20px" }}
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Brand */}
                <a href="/" className="flex items-center gap-3 group">
                    <div className="relative w-9 h-9">
                        <div className="absolute inset-0 rounded-xl bg-linear-to-br from-orange-400 to-pink-500 opacity-90 group-hover:opacity-100 transition-opacity" />
                        <svg
                            viewBox="0 0 32 32" fill="none"
                            className="absolute inset-0 w-full h-full p-1.5"
                        >
                            <path
                                d="M17.3 2.7L4 17.3H16L14.7 29.3L28 14.7H16L17.3 2.7Z"
                                fill="white"
                            />
                        </svg>
                    </div>
                    <span className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-linear-to-r from-orange-400 via-amber-300 to-pink-500">
                        Nano Banana
                    </span>
                </a>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
                    {["Shop", "Our Story", "Sustainability", "Wholesale"].map((item) => (
                        <a
                            key={item}
                            href="#"
                            className="text-white/70 hover:text-white transition-colors duration-200 tracking-wide"
                        >
                            {item}
                        </a>
                    ))}
                </nav>

                {/* CTA */}
                <div className="flex items-center gap-3">
                    <button className="hidden md:flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                        Cart (0)
                    </button>
                    <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        className="relative px-5 py-2.5 rounded-xl font-bold text-sm overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-linear-to-r from-orange-500 to-pink-500 transition-all duration-300 group-hover:from-orange-400 group-hover:to-pink-400" />
                        <div className="absolute inset-0 rounded-xl shadow-[0_0_24px_rgba(249,115,22,0.5)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <span className="relative text-white">Order Now</span>
                    </motion.button>
                    {/* Mobile hamburger */}
                    <button
                        className="md:hidden text-white"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {menuOpen
                                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden mt-4 mx-6 mb-4 bg-black/80 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
                >
                    {["Shop", "Our Story", "Sustainability", "Wholesale"].map((item) => (
                        <a key={item} href="#" className="block py-3 text-white/80 hover:text-white font-medium border-b border-white/10 last:border-0">
                            {item}
                        </a>
                    ))}
                </motion.div>
            )}
        </motion.header>
    );
}
