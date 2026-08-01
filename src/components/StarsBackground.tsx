"use client";

import { useEffect, useRef } from "react";

export function StarsBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationId: number;
        const stars: { x: number; y: number; size: number; speed: number; opacity: number; twinkleSpeed: number; twinklePhase: number }[] = [];
        const STAR_COUNT = 200;

        function resize() {
            canvas!.width = window.innerWidth;
            canvas!.height = window.innerHeight;
        }
        resize();
        window.addEventListener("resize", resize);

        for (let i = 0; i < STAR_COUNT; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 0.5,
                speed: Math.random() * 0.3 + 0.05,
                opacity: Math.random() * 0.8 + 0.2,
                twinkleSpeed: Math.random() * 0.02 + 0.005,
                twinklePhase: Math.random() * Math.PI * 2,
            });
        }

        function draw(time: number) {
            ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

            // Nebula gradients
            const g1 = ctx!.createRadialGradient(
                canvas!.width * 0.2, canvas!.height * 0.3, 0,
                canvas!.width * 0.2, canvas!.height * 0.3, canvas!.width * 0.5
            );
            g1.addColorStop(0, "rgba(79, 125, 247, 0.03)");
            g1.addColorStop(1, "transparent");
            ctx!.fillStyle = g1;
            ctx!.fillRect(0, 0, canvas!.width, canvas!.height);

            const g2 = ctx!.createRadialGradient(
                canvas!.width * 0.8, canvas!.height * 0.7, 0,
                canvas!.width * 0.8, canvas!.height * 0.7, canvas!.width * 0.4
            );
            g2.addColorStop(0, "rgba(139, 92, 246, 0.03)");
            g2.addColorStop(1, "transparent");
            ctx!.fillStyle = g2;
            ctx!.fillRect(0, 0, canvas!.width, canvas!.height);

            // Stars
            for (const star of stars) {
                const twinkle = Math.sin(time * star.twinkleSpeed + star.twinklePhase) * 0.3 + 0.7;
                ctx!.beginPath();
                ctx!.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                ctx!.fillStyle = `rgba(200, 210, 255, ${star.opacity * twinkle})`;
                ctx!.fill();

                // Glow
                if (star.size > 1.2) {
                    ctx!.beginPath();
                    ctx!.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
                    ctx!.fillStyle = `rgba(150, 170, 255, ${star.opacity * twinkle * 0.1})`;
                    ctx!.fill();
                }

                star.y += star.speed;
                if (star.y > canvas!.height + 5) {
                    star.y = -5;
                    star.x = Math.random() * canvas!.width;
                }
            }

            animationId = requestAnimationFrame(draw);
        }
        animationId = requestAnimationFrame(draw);

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animationId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-0 pointer-events-none"
            aria-hidden="true"
        />
    );
}
