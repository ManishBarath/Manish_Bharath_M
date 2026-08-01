"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";
import { PERSONAL, SOCIAL_LINKS } from "@/data/resume";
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
        "relative inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 cursor-pointer";
    const variants = {
        primary:
            "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg hover:shadow-purple-500/25 hover:scale-105",
        secondary:
            "bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/20 hover:scale-105",
        outline:
            "text-white/80 border border-white/10 hover:border-purple-500/50 hover:text-white hover:scale-105",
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
            <div className="section-container relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center py-20">
                {/* Left — Portrait + Text */}
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                    {/* Portrait */}
                    <motion.div
                        className="relative mb-8"
                        style={{
                            perspective: "1000px",
                        }}
                        animate={{
                            rotateY: mousePos.x * 3,
                            rotateX: -mousePos.y * 3,
                        }}
                        transition={{ type: "spring", stiffness: 100, damping: 30 }}
                    >
                        <div className="relative w-64 h-64 md:w-72 md:h-72">
                            {/* Holographic frame */}
                            <div className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20 blur-xl animate-pulse-glow" />
                            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-blue-500/30 via-purple-500/30 to-cyan-500/30" />
                            <div className="relative w-full h-full rounded-2xl overflow-hidden glass">
                                <Image
                                    src="/assets/me.png"
                                    alt={PERSONAL.name}
                                    fill
                                    className="object-cover object-top"
                                    priority
                                />
                            </div>
                            {/* Particle aura dots */}
                            {Array.from({ length: 8 }).map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="absolute w-1.5 h-1.5 rounded-full bg-purple-400/40"
                                    style={{
                                        top: `${20 + Math.sin(i * 0.8) * 40}%`,
                                        left: `${-5 + Math.cos(i * 1.2) * 110}%`,
                                    }}
                                    animate={{
                                        y: [0, -10, 0],
                                        opacity: [0.3, 0.8, 0.3],
                                    }}
                                    transition={{
                                        duration: 3 + i * 0.5,
                                        repeat: Infinity,
                                        delay: i * 0.3,
                                    }}
                                />
                            ))}
                        </div>
                    </motion.div>

                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 text-xs font-mono text-white/60"
                    >
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Available for opportunities
                    </motion.div>

                    {/* Name */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4"
                        style={{ fontFamily: "var(--font-heading)" }}
                    >
                        <span className="text-white">Hi, I&apos;m </span>
                        <span className="text-gradient">{PERSONAL.name}</span>
                    </motion.h1>

                    {/* Title */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.6 }}
                        className="text-lg md:text-xl text-white/50 mb-2 font-light"
                    >
                        {PERSONAL.title}
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                        className="text-sm md:text-base text-white/30 mb-8 max-w-md"
                    >
                        {PERSONAL.subtitle}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.6 }}
                        className="flex flex-wrap gap-3 mb-8"
                    >
                        <MagneticButton href="#projects" variant="primary">
                            View Projects
                        </MagneticButton>
                        <MagneticButton href={PERSONAL.resumeFile} variant="secondary" download>
                            <FaDownload className="w-3.5 h-3.5" />
                            Resume
                        </MagneticButton>
                        <MagneticButton href="#contact" variant="outline">
                            Contact
                        </MagneticButton>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2, duration: 0.6 }}
                        className="flex gap-4"
                    >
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
                                aria-label={label}
                                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white/40 hover:text-white hover:border-purple-500/30 transition-all duration-300 hover:scale-110"
                            >
                                <Icon className="w-4.5 h-4.5" />
                            </a>
                        ))}
                    </motion.div>
                </div>

                {/* Right — 3D AI Core */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
                    className="h-[400px] md:h-[500px] lg:h-[600px]"
                >
                    <AICore />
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
