"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { PROJECTS } from "@/data/resume";
import { FaGithub, FaGooglePlay, FaExternalLinkAlt } from "react-icons/fa";

export function Projects() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    const [hovered, setHovered] = useState<string | null>(null);

    return (
        <section id="projects" ref={ref} className="relative py-24">
            <div className="section-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-xs font-mono text-pink-400 tracking-[0.3em] uppercase mb-3">
                        Innovation Lab
                    </p>
                    <h2
                        className="text-3xl md:text-5xl font-bold text-white"
                        style={{ fontFamily: "var(--font-heading)" }}
                    >
                        Featured <span className="text-gradient">Projects</span>
                    </h2>
                </motion.div>

                <div className="space-y-6">
                    {PROJECTS.map((project, i) => {
                        const isHovered = hovered === project.id;

                        return (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 40 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: i * 0.15 }}
                                onMouseEnter={() => setHovered(project.id)}
                                onMouseLeave={() => setHovered(null)}
                                className={`relative glass rounded-2xl overflow-hidden transition-all duration-500 cursor-default ${project.isFlagship ? "border-purple-500/20" : ""
                                    }`}
                                style={{
                                    boxShadow: isHovered
                                        ? project.isFlagship
                                            ? "0 0 40px rgba(139,92,246,0.2), 0 0 80px rgba(79,125,247,0.1)"
                                            : "0 0 30px rgba(79,125,247,0.1)"
                                        : "none",
                                }}
                            >
                                {/* Flagship badge */}
                                {project.isFlagship && (
                                    <div className="absolute top-4 right-4 z-10">
                                        <span className="px-3 py-1 text-xs font-mono rounded-full bg-gradient-to-r from-purple-500/30 to-blue-500/30 border border-purple-500/30 text-purple-300">
                                            ★ Flagship Project
                                        </span>
                                    </div>
                                )}

                                {/* Glow edge */}
                                <AnimatePresence>
                                    {isHovered && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="absolute inset-0 pointer-events-none"
                                            style={{
                                                background:
                                                    "linear-gradient(135deg, rgba(79,125,247,0.05) 0%, rgba(139,92,246,0.05) 100%)",
                                            }}
                                        />
                                    )}
                                </AnimatePresence>

                                <div className={`p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${project.isFlagship ? "md:grid-cols-[1.3fr_1fr]" : ""
                                    }`}>
                                    {/* Left – Info */}
                                    <div>
                                        <div className="flex items-center gap-4 mb-4">
                                            {project.logo && (
                                                <div className="relative w-12 h-12 rounded-xl overflow-hidden glass p-1.5 flex-shrink-0">
                                                    <Image
                                                        src={project.logo}
                                                        alt={project.name}
                                                        fill
                                                        className="object-contain"
                                                    />
                                                </div>
                                            )}
                                            <h3
                                                className={`font-bold ${project.isFlagship ? "text-2xl md:text-3xl" : "text-xl"} text-white`}
                                                style={{ fontFamily: "var(--font-heading)" }}
                                            >
                                                {project.name}
                                            </h3>
                                        </div>

                                        {/* Tech chips */}
                                        <div className="flex flex-wrap gap-2 mb-5">
                                            {project.tech.map((t) => (
                                                <span
                                                    key={t}
                                                    className="px-2.5 py-0.5 text-xs rounded-full bg-white/5 border border-white/10 text-white/50"
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Links */}
                                        <div className="flex flex-wrap gap-3">
                                            {project.link && (
                                                <a
                                                    href={project.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-xl bg-gradient-to-r from-blue-600/80 to-purple-600/80 text-white hover:from-blue-600 hover:to-purple-600 transition-all duration-300 hover:scale-105"
                                                >
                                                    <FaGooglePlay className="w-3.5 h-3.5" />
                                                    Play Store
                                                </a>
                                            )}
                                            {project.github && (
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-xl glass hover:border-white/20 text-white/70 hover:text-white transition-all duration-300 hover:scale-105"
                                                >
                                                    <FaGithub className="w-3.5 h-3.5" />
                                                    GitHub
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    {/* Right – highlights */}
                                    <ul className="space-y-3">
                                        {project.highlights.map((h, j) => (
                                            <motion.li
                                                key={j}
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={inView ? { opacity: 1, x: 0 } : {}}
                                                transition={{ delay: i * 0.1 + j * 0.07 }}
                                                className="flex gap-3 text-sm text-white/60"
                                            >
                                                <span className="text-blue-400 mt-0.5 flex-shrink-0">▸</span>
                                                <span>{h}</span>
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
