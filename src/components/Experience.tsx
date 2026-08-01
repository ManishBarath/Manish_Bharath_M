"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { EXPERIENCE } from "@/data/resume";

export function Experience() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    const [active, setActive] = useState<string | null>(null);

    return (
        <section id="experience" ref={ref} className="relative py-24">
            <div className="section-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-xs font-mono text-cyan-400 tracking-[0.3em] uppercase mb-3">Career Timeline</p>
                    <h2
                        className="text-3xl md:text-5xl font-bold text-white"
                        style={{ fontFamily: "var(--font-heading)" }}
                    >
                        Work <span className="text-gradient">Experience</span>
                    </h2>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Centre beam */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/40 via-purple-500/30 to-transparent" />

                    <div className="space-y-16 lg:space-y-24">
                        {EXPERIENCE.map((exp, i) => {
                            const isLeft = i % 2 === 0;
                            const isActive = active === exp.id;

                            return (
                                <motion.div
                                    key={exp.id}
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.6, delay: i * 0.15 }}
                                    className={`relative flex items-start gap-8 md:gap-0 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"
                                        }`}
                                >
                                    {/* Timeline node */}
                                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex-shrink-0 mt-8 md:mt-0">
                                        <div
                                            className="w-5 h-5 rounded-full border-2 border-purple-500 bg-background shadow-[0_0_20px_rgba(139,92,246,0.8)]"
                                        />
                                    </div>

                                    {/* Card */}
                                    <div
                                        className={`ml-16 md:ml-0 w-full md:w-[calc(50%-3.5rem)] lg:w-[calc(50%-4.5rem)] ${isLeft ? "md:pr-8 md:text-right" : "md:pl-8 md:text-left"
                                            }`}
                                    >
                                        <motion.div
                                            className="glass rounded-2xl p-6 cursor-pointer hover:border-purple-500/30 transition-all duration-300"
                                            whileHover={{ scale: 1.01, y: -2 }}
                                            onClick={() => setActive(isActive ? null : exp.id)}
                                        >
                                            <div
                                                className={`flex items-center gap-4 mb-4 ${isLeft ? "md:flex-row-reverse" : "md:flex-row"
                                                    } flex-row`}
                                            >
                                                {/* Logo */}
                                                <div className="relative w-14 h-14 rounded-xl overflow-hidden glass flex-shrink-0 p-1.5">
                                                    <Image
                                                        src={exp.logo}
                                                        alt={exp.company}
                                                        fill
                                                        className="object-contain"
                                                    />
                                                </div>
                                                <div className={`flex-1 ${isLeft ? "md:text-right text-left" : "text-left"}`}>
                                                    <h3 className="text-white font-semibold text-base">{exp.role}</h3>
                                                    <p className="text-blue-400 text-sm font-medium">{exp.company}</p>
                                                    <p className="text-white/30 text-xs font-mono mt-0.5">{exp.period} · {exp.location}</p>
                                                </div>
                                            </div>

                                            {/* Expand button */}
                                            <div className={`text-xs text-purple-400 font-mono ${isLeft ? "md:text-right text-left" : "text-left"}`}>
                                                {isActive ? "▲ Collapse" : "▼ View Details"}
                                            </div>

                                            <AnimatePresence>
                                                {isActive && (
                                                    <motion.div
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: "auto" }}
                                                        exit={{ opacity: 0, height: 0 }}
                                                        transition={{ duration: 0.35 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <ul className="mt-4 space-y-2 text-left">
                                                            {exp.highlights.map((h, j) => (
                                                                <motion.li
                                                                    key={j}
                                                                    initial={{ opacity: 0, x: -10 }}
                                                                    animate={{ opacity: 1, x: 0 }}
                                                                    transition={{ delay: j * 0.08 }}
                                                                    className="flex gap-2 text-sm text-white/60"
                                                                >
                                                                    <span className="text-purple-400 mt-0.5 flex-shrink-0">▸</span>
                                                                    <span>{h}</span>
                                                                </motion.li>
                                                            ))}
                                                        </ul>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </motion.div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
