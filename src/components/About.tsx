"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { EDUCATION, TECH_CHIPS, PERSONAL } from "@/data/resume";

const CHIP_COLORS = [
    "from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-300",
    "from-purple-500/20 to-purple-600/10 border-purple-500/30 text-purple-300",
    "from-cyan-500/20 to-cyan-600/10 border-cyan-500/30 text-cyan-300",
    "from-pink-500/20 to-pink-600/10 border-pink-500/30 text-pink-300",
    "from-emerald-500/20 to-emerald-600/10 border-emerald-500/30 text-emerald-300",
];

export function About() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="about" ref={ref} className="relative py-24">
            <div className="section-container">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-xs font-mono text-purple-400 tracking-[0.3em] uppercase mb-3">
                        Mission Briefing
                    </p>
                    <h2
                        className="text-3xl md:text-5xl font-bold text-white"
                        style={{ fontFamily: "var(--font-heading)" }}
                    >
                        About <span className="text-gradient">Me</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Left — Bio */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <div className="glass rounded-2xl p-8 mb-6">
                            <h3 className="text-xl font-semibold text-white mb-5" style={{ fontFamily: "var(--font-heading)" }}>
                                The Engineer
                            </h3>
                            <div className="space-y-5 text-white/70 text-[15px] leading-relaxed">
                                <p>
                                    I&apos;m <span className="text-white font-semibold">{PERSONAL.name}</span>, a Final Year Computer Science student at{" "}
                                    <span className="text-blue-400">{EDUCATION.institution}</span> with a CGPA of{" "}
                                    <span className="text-purple-400 font-bold">{EDUCATION.cgpa}</span>.
                                </p>
                                <p>
                                    Most recently, I interned at <span className="text-blue-400 font-semibold">Microsoft</span> where I expanded
                                    EdgeCopilot&apos;s evaluation pipeline by 94% using the Azure AI Foundry SDK and built benchmarking
                                    systems against flagship LLMs.
                                </p>
                                <p>
                                    I build cross-platform full-stack apps, love competitive programming (LeetCode Guardian,
                                    Top 1.09% globally), and enjoy turning complex ideas into clean, performant software.
                                </p>
                                <p>
                                    When I&apos;m not coding, I&apos;m exploring Japan 🇯🇵, mentoring juniors, or reading about AI.
                                </p>
                            </div>
                        </div>

                        {/* Education Timeline */}
                        <div className="glass rounded-2xl p-8">
                            <h3 className="text-sm font-mono text-white/40 uppercase tracking-widest mb-6">Education</h3>
                            <div className="relative pl-6">
                                {/* Timeline beam */}
                                <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/60 via-purple-500/40 to-transparent" />
                                <div className="absolute left-[-3px] top-1 w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(79,125,247,0.8)]" />
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={inView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: 0.5 }}
                                >
                                    <p className="text-xs text-white/30 font-mono mb-1">{EDUCATION.period}</p>
                                    <h4 className="text-white font-semibold">{EDUCATION.institution}</h4>
                                    <p className="text-white/50 text-sm">{EDUCATION.degree} · {EDUCATION.year}</p>
                                    <p className="text-purple-400 text-sm font-medium mt-1">CGPA: {EDUCATION.cgpa}</p>
                                    <div className="mt-3 flex flex-wrap gap-1.5">
                                        {EDUCATION.coursework.map((c) => (
                                            <span key={c} className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-white/40">
                                                {c}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right — Tech Chips */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.3 }}
                    >
                        <div className="glass rounded-2xl p-8">
                            <h3 className="text-sm font-mono text-white/40 uppercase tracking-widest mb-6">Tech Arsenal</h3>
                            <div className="flex flex-wrap gap-3">
                                {TECH_CHIPS.map((tech, i) => (
                                    <motion.div
                                        key={tech}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                                        transition={{ delay: 0.4 + i * 0.05 }}
                                        whileHover={{ scale: 1.1, y: -4 }}
                                        className={`px-4 py-2 rounded-xl border bg-gradient-to-br text-sm font-medium cursor-default transition-all duration-300 ${CHIP_COLORS[i % CHIP_COLORS.length]}`}
                                    >
                                        {tech}
                                    </motion.div>
                                ))}
                            </div>

                            {/* Code snippet */}
                            <div className="mt-8 glass rounded-xl p-4 font-mono text-xs">
                                <div className="flex items-center gap-2 mb-3 text-white/20">
                                    <div className="w-2 h-2 rounded-full bg-red-500/50" />
                                    <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                                    <div className="w-2 h-2 rounded-full bg-green-500/50" />
                                    <span className="ml-1">engineer.ts</span>
                                </div>
                                <div className="space-y-1">
                                    <p><span className="text-purple-400">const</span> <span className="text-blue-300">engineer</span> = {"{"}</p>
                                    <p className="pl-4"><span className="text-emerald-400">name</span>: <span className="text-amber-300">&quot;{PERSONAL.name}&quot;</span>,</p>
                                    <p className="pl-4"><span className="text-emerald-400">role</span>: <span className="text-amber-300">&quot;Software Engineer&quot;</span>,</p>
                                    <p className="pl-4"><span className="text-emerald-400">passion</span>: [<span className="text-amber-300">&quot;AI&quot;</span>, <span className="text-amber-300">&quot;System Design&quot;</span>, <span className="text-amber-300">&quot;Competetive Programming&quot;</span>],</p>
                                    <p className="pl-4"><span className="text-emerald-400">status</span>: <span className="text-amber-300">&quot;Actively building&quot;</span>,</p>
                                    <p>{"}"}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
