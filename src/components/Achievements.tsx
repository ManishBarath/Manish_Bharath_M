"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ACHIEVEMENTS, COMPETITIVE_PROGRAMMING, CERTIFICATIONS } from "@/data/resume";
import { FaExternalLinkAlt } from "react-icons/fa";

// Constellation positions for achievement stars
const STAR_POSITIONS = [
    { x: "15%", y: "20%" },
    { x: "48%", y: "10%" },
    { x: "80%", y: "18%" },
    { x: "25%", y: "55%" },
    { x: "65%", y: "50%" },
    { x: "10%", y: "75%" },
    { x: "55%", y: "78%" },
    { x: "88%", y: "70%" },
];

const CONSTELLATION_LINES = [
    [0, 1], [1, 2], [1, 4], [0, 3], [3, 5],
    [4, 6], [2, 4], [5, 6], [6, 7], [4, 7],
];

export function Achievements() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    const [selected, setSelected] = useState<string | null>(null);

    const selectedAchievement = ACHIEVEMENTS.find((a) => a.id === selected);

    return (
        <section id="achievements" ref={ref} className="relative py-24">
            <div className="section-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-xs font-mono text-amber-400 tracking-[0.3em] uppercase mb-3">Hall of Achievements</p>
                    <h2
                        className="text-3xl md:text-5xl font-bold text-white"
                        style={{ fontFamily: "var(--font-heading)" }}
                    >
                        Achievement <span className="text-gradient">Constellation</span>
                    </h2>
                    <p className="text-white/30 text-sm mt-3">Click a star to explore</p>
                </motion.div>

                {/* Constellation */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.3 }}
                        className="glass rounded-2xl p-6 relative overflow-hidden"
                        style={{ height: "420px" }}
                    >
                        {/* SVG constellation lines */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none">
                            {CONSTELLATION_LINES.map(([a, b], i) => {
                                const pa = STAR_POSITIONS[a];
                                const pb = STAR_POSITIONS[b];
                                return (
                                    <line
                                        key={i}
                                        x1={pa.x} y1={pa.y}
                                        x2={pb.x} y2={pb.y}
                                        stroke="rgba(255,255,255,0.08)"
                                        strokeWidth="1"
                                    />
                                );
                            })}
                        </svg>

                        {/* Stars */}
                        {ACHIEVEMENTS.map((ach, i) => {
                            const pos = STAR_POSITIONS[i] ?? { x: "50%", y: "50%" };
                            const isSelected = selected === ach.id;
                            return (
                                <motion.button
                                    key={ach.id}
                                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 group"
                                    style={{ left: pos.x, top: pos.y }}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ delay: 0.3 + i * 0.06 }}
                                    onClick={() => setSelected(isSelected ? null : ach.id)}
                                    aria-label={ach.title}
                                    whileHover={{ scale: 1.3 }}
                                >
                                    <div
                                        className={`text-2xl transition-all duration-300 ${isSelected ? "drop-shadow-[0_0_12px_rgba(250,204,21,0.8)]" : ""
                                            }`}
                                        style={{
                                            filter: isSelected
                                                ? "drop-shadow(0 0 8px rgba(250,204,21,0.8))"
                                                : "drop-shadow(0 0 4px rgba(250,204,21,0.3))",
                                        }}
                                    >
                                        {ach.icon}
                                    </div>
                                    <span className="text-xs text-white/30 group-hover:text-white/60 transition-colors whitespace-nowrap max-w-[100px] text-center leading-tight">
                                        {ach.title}
                                    </span>
                                </motion.button>
                            );
                        })}
                    </motion.div>

                    {/* Detail panel */}
                    <div className="space-y-4">
                        <AnimatePresence mode="wait">
                            {selectedAchievement ? (
                                <motion.div
                                    key={selectedAchievement.id}
                                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                    className="glass rounded-2xl p-6"
                                    style={{ borderColor: "rgba(250,204,21,0.2)" }}
                                >
                                    <div className="text-4xl mb-3">{selectedAchievement.icon}</div>
                                    <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                                        {selectedAchievement.title}
                                    </h3>
                                    <p className="text-white/60 text-sm mb-4">{selectedAchievement.description}</p>
                                    {selectedAchievement.link && (
                                        <a
                                            href={selectedAchievement.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                                        >
                                            <FaExternalLinkAlt className="w-3 h-3" />
                                            View
                                        </a>
                                    )}
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="placeholder"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="glass rounded-2xl p-6 flex items-center justify-center h-48 text-white/20 text-sm"
                                >
                                    ← Click a star
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Competitive Programming */}
                        <div className="glass rounded-2xl p-6">
                            <h3 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-4">
                                Competitive Programming
                            </h3>
                            <div className="space-y-3">
                                {COMPETITIVE_PROGRAMMING.map((cp) => (
                                    <a
                                        key={cp.platform}
                                        href={cp.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between p-3 rounded-xl bg-white/3 hover:bg-white/6 border border-white/5 hover:border-white/10 transition-all group"
                                    >
                                        <div>
                                            <p className="text-white text-base font-medium group-hover:text-blue-400 transition-colors">
                                                {cp.platform}
                                            </p>
                                            <p className="text-white/40 text-sm">{cp.extra}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-purple-400 font-bold text-base">{cp.rating}</p>
                                            <p className="text-white/40 text-sm">{cp.rank}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
