"use client";

import { useState, useEffect } from "react";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) setLoaded(true);
  }, []);

  return (
    <>
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}

      {/* Main content fades in after loader */}
      <div
        className="relative z-10 transition-opacity duration-1000"
        style={{ opacity: loaded ? 1 : 0 }}
      >
        <Navbar />
        <main>
          <Hero />

          {/* Divider */}
          <div className="section-container py-12">
            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          <About />

          <div className="section-container py-12">
            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          <Experience />

          <div className="section-container py-12">
            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          <Projects />

          <div className="section-container py-12">
            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          <Skills />

          <div className="section-container py-12">
            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          <Achievements />

          <div className="section-container py-12">
            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          <Contact />
        </main>

        <footer className="relative z-10 border-t border-white/5 py-6 text-center text-white/20 text-xs font-mono">
          <p>© 2026 Manish Bharath · Built with Next.js & React Three Fiber</p>
        </footer>
      </div>
    </>
  );
}
