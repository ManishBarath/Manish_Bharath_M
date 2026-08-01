"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LINES = [
    { text: "> Initializing system...", delay: 0 },
    { text: "> Loading Neural Engine...", delay: 600 },
    { text: "> Calibrating AI Core...", delay: 1200 },
    { text: "> Scanning Identity...", delay: 1800 },
    { text: "> IDENTITY VERIFIED", delay: 2600 },
    { text: "> MANISH BHARATH", delay: 3200 },
];

export function Loader({ onComplete }: { onComplete: () => void }) {
    const [visibleLines, setVisibleLines] = useState(0);
    const [progress, setProgress] = useState(0);
    const [done, setDone] = useState(false);

    useEffect(() => {
        const timers: NodeJS.Timeout[] = [];
        BOOT_LINES.forEach((line, i) => {
            timers.push(
                setTimeout(() => setVisibleLines(i + 1), line.delay)
            );
        });

        // Progress bar
        const interval = setInterval(() => {
            setProgress((p) => {
                if (p >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return p + 2;
            });
        }, 60);

        // Complete
        timers.push(
            setTimeout(() => {
                setDone(true);
                setTimeout(onComplete, 800);
            }, 4000)
        );

        return () => {
            timers.forEach(clearTimeout);
            clearInterval(interval);
        };
    }, [onComplete]);

    return (
        <AnimatePresence>
            {!done && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center"
                    style={{ background: "#050510" }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                    {/* Ambient glow */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full animate-pulse-glow"
                            style={{
                                background: "radial-gradient(circle, rgba(79,125,247,0.08) 0%, transparent 70%)",
                            }}
                        />
                    </div>

                    <div className="relative w-full max-w-4xl px-4 sm:px-10">
                        {/* Terminal */}
                        <div className="glass rounded-2xl p-8 sm:p-12 mb-12">
                            <div className="flex items-center gap-2.5 mb-6 pb-5 border-b border-white/5 ">
                                <div className="w-3.5 h-3.5 rounded-full bg-red-500/60" />
                                <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/60" />
                                <div className="w-3.5 h-3.5 rounded-full bg-green-500/60" />
                                <span className="ml-2 text-sm text-white/30 font-mono">system.init</span>
                            </div>

                            <div
                                className="space-y-4 sm:space-y-5 font-mono text-base sm:text-xl min-h-[220px] sm:min-h-[280px] mt-2px"
                                style={{ paddingLeft: "clamp(1.5rem, 1vw, 1.5rem)" }}
                            >
                                {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className={
                                            i >= 4
                                                ? "text-emerald-400 font-bold text-2xl sm:text-3xl pt-2"
                                                : "text-white/60"
                                        }
                                    >
                                        {line.text}
                                        {i === visibleLines - 1 && i < 4 && (
                                            <motion.span
                                                animate={{ opacity: [1, 0] }}
                                                transition={{ repeat: Infinity, duration: 0.5 }}
                                                className="inline-block ml-1 w-2.5 h-5 sm:w-3 sm:h-6 bg-white/60 align-middle"
                                            />
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="relative h-2 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full rounded-full"
                                style={{
                                    background: "linear-gradient(90deg, #4f7df7, #8b5cf6, #22d3ee)",
                                    width: `${progress}%`,
                                }}
                                transition={{ duration: 0.1 }}
                            />
                        </div>
                        <p className="text-center text-base text-white/30 mt-4 font-mono">
                            {progress}%
                        </p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
