"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { PERSONAL, SOCIAL_LINKS, PUBLICATIONS, CERTIFICATIONS } from "@/data/resume";
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from "react-icons/fa";
import { SiLeetcode, SiCodeforces, SiCodechef } from "react-icons/si";
import { handleEmailClick } from "@/lib/utils";

const CONTACT_LINKS = [
    { icon: FaGithub, label: "GitHub", href: SOCIAL_LINKS.github, color: "#6e7681" },
    { icon: FaLinkedin, label: "LinkedIn", href: SOCIAL_LINKS.linkedin, color: "#0077b5" },
    { icon: FaEnvelope, label: "Email", href: SOCIAL_LINKS.email, color: "#ea4335" },
    { icon: SiLeetcode, label: "LeetCode", href: SOCIAL_LINKS.leetcode, color: "#f79f1b" },
    { icon: SiCodeforces, label: "Codeforces", href: SOCIAL_LINKS.codeforces, color: "#1194f6" },
    { icon: SiCodechef, label: "CodeChef", href: SOCIAL_LINKS.codechef, color: "#6b401a" },
];

export function Contact() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="contact" ref={ref} className="relative py-24 pb-32">
            <div className="section-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-xs font-mono text-emerald-400 tracking-[0.3em] uppercase mb-3">Mission Control</p>
                    <h2
                        className="text-3xl md:text-5xl font-bold text-white"
                        style={{ fontFamily: "var(--font-heading)" }}
                    >
                        Get In <span className="text-gradient">Touch</span>
                    </h2>
                    <p className="text-white/30 text-base mt-4 max-w-md mx-auto">
                        Open to new opportunities, collaborations, and interesting conversations.
                    </p>
                </motion.div>

                <div className="max-w-2xl mx-auto">
                    {/* Portal glow */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="relative mb-10"
                    >
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div
                                className="w-64 h-64 rounded-full animate-pulse-glow"
                                style={{
                                    background:
                                        "radial-gradient(circle, rgba(79,125,247,0.12) 0%, rgba(139,92,246,0.08) 50%, transparent 70%)",
                                }}
                            />
                        </div>

                        {/* Social links grid */}
                        <div className="grid grid-cols-3 gap-4">
                            {CONTACT_LINKS.map((link, i) => (
                                <motion.a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={link.label === "Email" ? handleEmailClick : undefined}
                                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                                    animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                                    transition={{ delay: 0.3 + i * 0.08 }}
                                    whileHover={{ scale: 1.08, y: -4 }}
                                    whileTap={{ scale: 0.96 }}
                                    className="glass rounded-2xl p-5 flex flex-col items-center gap-3 hover:border-white/20 transition-all duration-300 group"
                                    aria-label={link.label}
                                >
                                    <div
                                        className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                                        style={{
                                            background: `${link.color}22`,
                                            boxShadow: `0 0 0 0 ${link.color}44`,
                                        }}
                                    >
                                        <link.icon
                                            className="w-5 h-5 transition-colors duration-300"
                                            style={{ color: link.color }}
                                        />
                                    </div>
                                    <span className="text-xs text-white/40 group-hover:text-white/70 transition-colors font-medium">
                                        {link.label}
                                    </span>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Resume Download */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.8 }}
                        className="text-center"
                    >
                        <a
                            href={PERSONAL.resumeFile}
                            download
                            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] magnetic-btn"
                            style={{
                                background: "linear-gradient(135deg, #4f7df7, #8b5cf6)",
                            }}
                        >
                            <FaDownload className="w-4 h-4" />
                            Download Resume
                        </a>
                        <p className="text-white/20 text-xs mt-4 font-mono">{PERSONAL.email}</p>
                    </motion.div>
                </div>

                {/* Publications */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1 }}
                    className="mt-16"
                >
                    <h3 className="text-center text-xs font-mono text-white/40 uppercase tracking-widest mb-6">
                        Publications
                    </h3>
                    <div className="max-w-2xl mx-auto space-y-3">
                        {PUBLICATIONS.map((pub) => (
                            <a
                                key={pub.title}
                                href={pub.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="glass rounded-xl p-5 flex items-start gap-4 hover:border-blue-500/20 transition-all group"
                            >
                                <span className="text-2xl mt-0.5">📄</span>
                                <div>
                                    <p className="text-white/80 text-sm group-hover:text-white transition-colors leading-snug">
                                        {pub.title}
                                    </p>
                                    <p className="text-blue-400 text-xs mt-1">{pub.venue}</p>
                                </div>
                            </a>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
