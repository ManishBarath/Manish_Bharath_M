"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { SKILL_NODES, SKILL_EDGES, SKILLS, CERTIFICATIONS } from "@/data/resume";

const GROUP_COLORS: Record<string, string> = {
    languages: "#4f7df7",
    frameworks: "#8b5cf6",
    tools: "#22d3ee",
    databases: "#ec4899",
    core: "#f59e0b",
};

export function Skills() {
    const ref = useRef(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    const [hoveredNode, setHoveredNode] = useState<string | null>(null);
    const animRef = useRef<number>(0);

    const drawNetwork = useCallback(
        (time: number) => {
            const canvas = canvasRef.current;
            if (!canvas) return;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            const W = canvas.width;
            const H = canvas.height;
            ctx.clearRect(0, 0, W, H);

            const nodes = SKILL_NODES.map((n) => ({
                ...n,
                px: n.x * W,
                py: n.y * H,
                color: GROUP_COLORS[n.group] ?? "#ffffff",
            }));

            // Edges
            for (const [a, b] of SKILL_EDGES) {
                const na = nodes.find((n) => n.id === a);
                const nb = nodes.find((n) => n.id === b);
                if (!na || !nb) continue;

                const isHighlighted =
                    hoveredNode === a || hoveredNode === b;

                // Animated particle on edge
                const t = (time * 0.0003 + nodes.indexOf(na) * 0.1) % 1;
                const px = na.px + (nb.px - na.px) * t;
                const py = na.py + (nb.py - na.py) * t;

                ctx.beginPath();
                ctx.moveTo(na.px, na.py);
                ctx.lineTo(nb.px, nb.py);
                ctx.strokeStyle = isHighlighted
                    ? `rgba(139,92,246,0.5)`
                    : `rgba(255,255,255,0.05)`;
                ctx.lineWidth = isHighlighted ? 1.5 : 0.5;
                ctx.stroke();

                if (isHighlighted) {
                    ctx.beginPath();
                    ctx.arc(px, py, 2, 0, Math.PI * 2);
                    ctx.fillStyle = "rgba(139,92,246,0.8)";
                    ctx.fill();
                }
            }

            // Nodes
            for (const node of nodes) {
                const isHovered = hoveredNode === node.id;
                const isConnected =
                    hoveredNode !== null &&
                    SKILL_EDGES.some(
                        ([a, b]) =>
                            (a === hoveredNode && b === node.id) ||
                            (b === hoveredNode && a === node.id)
                    );

                const radius = isHovered ? 16 : isConnected ? 13 : 9;
                const alpha = hoveredNode === null || isHovered || isConnected ? 1 : 0.3;
                const pulse = isHovered ? 1 + Math.sin(time * 0.005) * 0.2 : 1;

                // Glow
                const grd = ctx.createRadialGradient(node.px, node.py, 0, node.px, node.py, radius * 3 * pulse);
                grd.addColorStop(0, node.color + "44");
                grd.addColorStop(1, "transparent");
                ctx.beginPath();
                ctx.arc(node.px, node.py, radius * 3 * pulse, 0, Math.PI * 2);
                ctx.fillStyle = grd;
                ctx.fill();

                // Node dot
                ctx.beginPath();
                ctx.arc(node.px, node.py, radius * pulse, 0, Math.PI * 2);
                ctx.fillStyle = node.color;
                ctx.globalAlpha = alpha;
                ctx.fill();
                ctx.globalAlpha = 1;

                // Label
                if (isHovered || isConnected || hoveredNode === null) {
                    ctx.font = `${isHovered ? "600 17px" : "400 15px"} Inter, sans-serif`;
                    ctx.fillStyle = isHovered ? "#fff" : `rgba(255,255,255,${alpha * 0.7})`;
                    ctx.textAlign = "center";
                    ctx.fillText(node.label, node.px, node.py + radius * pulse + 20);
                }
            }

            animRef.current = requestAnimationFrame(drawNetwork);
        },
        [hoveredNode]
    );

    useEffect(() => {
        animRef.current = requestAnimationFrame(drawNetwork);
        return () => cancelAnimationFrame(animRef.current);
    }, [drawNetwork]);

    const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const mx = ((e.clientX - rect.left) / rect.width) * canvas.width;
        const my = ((e.clientY - rect.top) / rect.height) * canvas.height;

        let found: string | null = null;
        for (const node of SKILL_NODES) {
            const dx = node.x * canvas.width - mx;
            const dy = node.y * canvas.height - my;
            if (Math.sqrt(dx * dx + dy * dy) < 30) {
                found = node.id;
                break;
            }
        }
        setHoveredNode(found);
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const resize = () => {
            const container = canvas.parentElement;
            if (container) {
                canvas.width = container.clientWidth;
                canvas.height = container.clientHeight;
            }
        };
        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);

    return (
        <section id="skills" ref={ref} className="relative py-24">
            <div className="section-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-xs font-mono text-blue-400 tracking-[0.3em] uppercase mb-3">Neural Network</p>
                    <h2
                        className="text-3xl md:text-5xl font-bold text-white"
                        style={{ fontFamily: "var(--font-heading)" }}
                    >
                        Tech <span className="text-gradient">Skills</span>
                    </h2>
                    <p className="text-white/30 text-sm mt-3">Hover a node to explore connections</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.3 }}
                    className="glass rounded-2xl overflow-hidden"
                    style={{ height: "420px" }}
                >
                    <canvas
                        ref={canvasRef}
                        className="w-full h-full"
                        onMouseMove={handleMouseMove}
                        onMouseLeave={() => setHoveredNode(null)}
                        style={{ cursor: hoveredNode ? "pointer" : "default" }}
                    />
                </motion.div>

                {/* Legend */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 }}
                    className="flex flex-wrap justify-center gap-4 mt-6"
                >
                    {Object.entries(GROUP_COLORS).map(([group, color]) => (
                        <div key={group} className="flex items-center gap-2 text-sm text-white/40 capitalize">
                            <div className="w-3 h-3 rounded-full" style={{ background: color }} />
                            {group}
                        </div>
                    ))}
                </motion.div>

                {/* CS Core skills */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 }}
                    className="flex flex-wrap justify-center gap-3 mt-8"
                >
                    {SKILLS.core.map((skill) => (
                        <span
                            key={skill}
                            className="px-4 py-2 text-sm font-medium rounded-xl border bg-gradient-to-br from-amber-500/20 to-amber-600/10 border-amber-500/30 text-amber-300"
                        >
                            {skill}
                        </span>
                    ))}
                </motion.div>

                {/* Certifications */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.7 }}
                    className="mt-12"
                >
                    <h3 className="text-center text-xs font-mono text-white/40 uppercase tracking-widest mb-6">
                        Certifications
                    </h3>
                    <div className="max-w-3xl mx-auto space-y-4">
                        {CERTIFICATIONS.map((cert) => (
                            <a
                                key={cert.name}
                                href={cert.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="glass rounded-2xl p-6 flex items-center justify-between gap-4 hover:border-blue-500/20 transition-all group"
                            >
                                <div className="flex items-center gap-4">
                                    {cert.icon.startsWith("/") ? (
                                        <Image
                                            src={cert.icon}
                                            alt={cert.name}
                                            width={44}
                                            height={44}
                                            className="w-11 h-11 object-contain flex-shrink-0"
                                        />
                                    ) : (
                                        <span className="text-3xl flex-shrink-0">{cert.icon}</span>
                                    )}
                                    <p className="text-white/80 text-base group-hover:text-white transition-colors leading-snug font-medium">
                                        {cert.name}
                                    </p>
                                </div>
                                <span className="text-sm text-white/40 border border-white/10 rounded-full px-3.5 py-1.5 whitespace-nowrap">
                                    {cert.year}
                                </span>
                            </a>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
