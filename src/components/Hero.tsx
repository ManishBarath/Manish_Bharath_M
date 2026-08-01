"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { PERSONAL, SOCIAL_LINKS } from "@/data/resume";
import { handleEmailClick } from "@/lib/utils";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function MagneticButton({
    children,
    href,
    variant = "primary",
}: {
    children: React.ReactNode;
    href: string;
    variant?: "primary" | "secondary" | "outline";
}) {
    const btnRef = useRef<HTMLAnchorElement>(null);
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const external = href.startsWith("http");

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
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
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
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center overflow-hidden"
        >
            <div className="section-container relative z-10 w-full flex justify-center py-24">
                {/* Portrait + Text in 3D */}
                <div style={{ perspective: "1400px" }} className="w-full">
                    <motion.div
                        className="flex flex-col lg:flex-row items-center lg:items-center justify-between gap-10 lg:gap-8"
                        style={{ transformStyle: "preserve-3d" }}
                    >
                            {/* Text — farther depth */}
                            <div
                                className="flex flex-col items-center lg:items-start text-center lg:text-left gap-5 max-w-[320px] xl:max-w-[380px]"
                                style={{ transform: "translateZ(0px)", transformStyle: "preserve-3d" }}
                            >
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
                                    className="text-4xl md:text-5xl lg:text-5xl font-bold tracking-tight flex flex-row flex-wrap justify-center lg:justify-start gap-3"
                                    style={{ fontFamily: "var(--font-heading)", transformStyle: "preserve-3d" }}
                                >
                                    <span className="text-white whitespace-nowrap">Hi, I&apos;m </span>
                                    <span className="text-gradient whitespace-nowrap" style={{ transform: "translateZ(130px)" }}>{PERSONAL.name}</span>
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
                                    className="text-lg text-white/50 leading-relaxed"
                                >
                                    {PERSONAL.subtitle}
                                </motion.p>

                                {/* Buttons & Socials */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1, duration: 0.6 }}
                                    className="flex flex-col gap-8 w-full items-center lg:items-start mt-2"
                                >
                                    <div className="flex flex-row flex-wrap items-center justify-center lg:justify-start gap-4 w-full">
                                        <MagneticButton href="#projects" variant="primary">
                                            View Projects
                                        </MagneticButton>
                                        <MagneticButton href="#contact" variant="outline">
                                            Contact
                                        </MagneticButton>
                                    </div>

                                    <div className="flex flex-row items-center justify-center lg:justify-start gap-5 w-full">
                                        <span className="text-sm font-mono text-white/30 mr-1 uppercase tracking-wider">Connect</span>
                                        <div className="h-px w-12 bg-white/10 mr-1" />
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

                            {/* Portrait */}
                            <div
                                className="relative flex-shrink-0"
                                style={{ transformStyle: "preserve-3d" }}
                            >
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.4, duration: 1 }}
                                    className="relative z-10 h-[50vh] md:h-[60vh] lg:h-[75vh] aspect-[32/45] lg:-mt-16"
                                    style={{ transform: "translateZ(70px)" }}
                                >
                                    <div
                                        className="absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] pointer-events-none"
                                    style={{
                                        width: "94%",
                                        height: "87%",
                                        background:
                                            "radial-gradient(ellipse at center 32%, rgba(139,92,246,0.55), rgba(59,130,246,0.25) 52%, transparent 74%)",
                                        filter: "blur(4px)",
                                    }}
                                />
                                <Image
                                    src="/assets/me4.png"
                                    alt={PERSONAL.name}
                                    fill
                                    className="object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                                    priority
                                />
                                </motion.div>
                            </div>
                        </motion.div>
                </div>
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
