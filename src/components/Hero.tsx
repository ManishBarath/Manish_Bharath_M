"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";
import { PERSONAL, SOCIAL_LINKS } from "@/data/resume";
import { handleEmailClick } from "@/lib/utils";
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from "react-icons/fa";

const AICore = dynamic(
    () => import("@/components/three/AICore").then((m) => m.AICore),
    { ssr: false, loading: () => <div className="w-full h-full flex items-center justify-center"><div className="w-16 h-16 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" /></div> }
);

function MagneticButton({
    children,
    href,
    variant = "primary",
    download,
}: {
    children: React.ReactNode;
    href: string;
    variant?: "primary" | "secondary" | "outline";
    download?: boolean;
}) {
    const btnRef = useRef<HTMLAnchorElement>(null);
    const [pos, setPos] = useState({ x: 0, y: 0 });

    const handleMouse = (e: React.MouseEvent) => {
        if (!btnRef.current) return;
        const rect = btnRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.15;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.15;
        setPos({ x, y });
    };

    const base =
        "relative inline-flex h-14 items-center justify-center gap-2.5 px-10 rounded-full font-medium text-base transition-all duration-300 cursor-pointer overflow-visible";
    const variants = {
        primary:
            "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:scale-105",
        secondary:
            "bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/20 hover:scale-105",
        outline:
            "text-white/80 border border-white/10 hover:border-purple-500/50 hover:text-white hover:scale-105 hover:bg-purple-500/10",
    };

    return (
        <motion.a
            ref={btnRef}
            href={href}
            target={download ? undefined : "_blank"}
            rel={download ? undefined : "noopener noreferrer"}
            download={download}
            className={`${base} ${variants[variant]} magnetic-btn`}
            onMouseMove={handleMouse}
            onMouseLeave={() => setPos({ x: 0, y: 0 })}
            animate={{ x: pos.x, y: pos.y }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            whileTap={{ scale: 0.97 }}
        >
            {children}
        </motion.a>
    );
}

export function Hero() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouse = (e: MouseEvent) => {
            setMousePos({
                x: (e.clientX / window.innerWidth - 0.5) * 2,
                y: (e.clientY / window.innerHeight - 0.5) * 2,
            });
        };
        window.addEventListener("mousemove", handleMouse);
        return () => window.removeEventListener("mousemove", handleMouse);
    }, []);

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center overflow-hidden"
        >
            <div className="section-container relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center py-24">
                {/* Left — Text Content */}
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1 pt-4 lg:pt-0 gap-6">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="inline-flex h-9 items-center gap-2.5 px-8 rounded-full glass text-sm font-mono text-white/80 shadow-lg"
                    >
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                        Available for opportunities
                    </motion.div>

                    {/* Name */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight flex flex-row flex-wrap justify-center lg:justify-start gap-3"
                        style={{ fontFamily: "var(--font-heading)" }}
                    >
                        <span className="text-white whitespace-nowrap">Hi, I&apos;m </span>
                        <span className="text-gradient whitespace-nowrap">{PERSONAL.name}</span>
                    </motion.h1>

                    {/* Title */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.6 }}
                        className="text-2xl md:text-3xl text-white/80 font-light tracking-wide"
                    >
                        {PERSONAL.title}
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                        className="text-lg text-white/50 max-w-[480px] leading-relaxed mb-4"
                    >
                        {PERSONAL.subtitle}
                    </motion.p>

                    {/* Buttons & Socials */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.6 }}
                        className="flex flex-col gap-10 w-full items-center lg:items-start mt-2"
                    >
                        <div className="flex flex-row flex-wrap items-center justify-center lg:justify-start gap-5 lg:gap-6 w-full">
                            <MagneticButton href="#projects" variant="primary">
                                View Projects
                            </MagneticButton>
                            <MagneticButton href={PERSONAL.resumeFile} variant="secondary" download>
                                <FaDownload className="w-4 h-4" />
                                Resume
                            </MagneticButton>
                            <MagneticButton href="#contact" variant="outline">
                                Contact
                            </MagneticButton>
                        </div>

                        <div className="flex flex-row items-center justify-center lg:justify-start gap-6 w-full">
                            <span className="text-sm font-mono text-white/30 hidden lg:block mr-2 uppercase tracking-wider">Connect</span>
                            <div className="h-px w-12 bg-white/10 hidden lg:block mr-2" />
                            {[
                                { icon: FaGithub, href: SOCIAL_LINKS.github, label: "GitHub" },
                                { icon: FaLinkedin, href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
                                { icon: FaEnvelope, href: SOCIAL_LINKS.email, label: "Email" },
                            ].map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={label === "Email" ? handleEmailClick : undefined}
                                    aria-label={label}
                                    className="w-12 h-12 rounded-full border border-white/5 bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 hover:border-purple-500/30 hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all duration-300 hover:-translate-y-1"
                                >
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Right — Visuals: 3D Core + Portrait */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center order-1 lg:order-2"
                >
                    {/* The 3D AI Sphere - positioned absolutely behind */}
                    <div className="absolute inset-0 opacity-80" style={{ zIndex: 0 }}>
                        <AICore />
                    </div>

                    {/* The Portrait Floating in the center of the sphere */}
                    <motion.div
                        className="relative z-10 w-[280px] h-[380px] md:w-[360px] md:h-[480px] lg:w-[420px] lg:h-[560px]"
                        style={{ perspective: "1000px" }}
                        animate={{
                            rotateY: mousePos.x * 6,
                            rotateX: -mousePos.y * 6,
                        }}
                        transition={{ type: "spring", stiffness: 100, damping: 30 }}
                    >
                        {/* Holographic frame */}
                        <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20 blur-2xl animate-pulse-glow" />
                        <div className="absolute -inset-1 rounded-[3rem] bg-gradient-to-br from-blue-500/40 via-purple-500/40 to-cyan-500/40" />
                        <div className="relative w-full h-full rounded-[3rem] overflow-hidden glass bg-black/40 border border-white/10 shadow-2xl">
                            <Image
                                src="/assets/me.png"
                                alt={PERSONAL.name}
                                fill
                                className="object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] scale-[1.12]"
                                priority
                            />
                            {/* Glass gradient overlay to blend the bottom */}
                            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--background)] to-transparent pointer-events-none opacity-90" />
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
                <span className="text-xs text-white/20 font-mono">scroll</span>
                <div className="w-5 h-8 rounded-full border border-white/10 flex justify-center pt-1.5">
                    <div className="w-1 h-2 rounded-full bg-white/30" />
                </div>
            </motion.div>
        </section>
    );
}
