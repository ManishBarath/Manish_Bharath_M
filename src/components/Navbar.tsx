"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaDownload } from "react-icons/fa";
import { PERSONAL } from "@/data/resume";

const NAV_LINKS = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3 glass border-b border-white/5" : "py-5"
                }`}
        >
            <div className="section-container flex items-center justify-between">
                {/* Logo */}
                <a
                    href="#hero"
                    className="text-white font-bold text-lg tracking-tight"
                    style={{ fontFamily: "var(--font-heading)" }}
                >
                    <span className="text-gradient">MB</span>
                    <span className="text-white/30">.dev</span>
                </a>

                {/* Desktop nav */}
                <div className="hidden md:flex items-center gap-1">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="px-3 py-1.5 text-sm text-white/50 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-200"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href={PERSONAL.resumeFile}
                        download
                        className="ml-3 inline-flex items-center gap-2 px-4 py-2 text-sm rounded-xl text-white font-medium transition-all hover:scale-105"
                        style={{
                            background: "linear-gradient(135deg, rgba(79,125,247,0.8), rgba(139,92,246,0.8))",
                        }}
                    >
                        <FaDownload className="w-3 h-3" />
                        Resume
                    </a>
                </div>

                {/* Mobile menu button */}
                <button
                    className="md:hidden flex flex-col gap-1.5 p-2"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <motion.span
                        animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                        className="block w-5 h-0.5 bg-white/60 rounded"
                    />
                    <motion.span
                        animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                        className="block w-5 h-0.5 bg-white/60 rounded"
                    />
                    <motion.span
                        animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                        className="block w-5 h-0.5 bg-white/60 rounded"
                    />
                </button>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-t border-white/5 glass overflow-hidden"
                    >
                        <div className="section-container py-4 flex flex-col gap-2">
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className="py-2 px-3 text-white/50 hover:text-white hover:bg-white/5 rounded-lg transition-all text-sm"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {link.label}
                                </a>
                            ))}
                            <a
                                href={PERSONAL.resumeFile}
                                download
                                className="mt-2 inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm rounded-xl text-white font-medium"
                                style={{
                                    background: "linear-gradient(135deg, rgba(79,125,247,0.8), rgba(139,92,246,0.8))",
                                }}
                                onClick={() => setMenuOpen(false)}
                            >
                                <FaDownload className="w-3 h-3" />
                                Download Resume
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
