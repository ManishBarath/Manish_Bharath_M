"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, List, X } from "lucide-react";

const chapters = [
  ["home", "Home"],
  ["work", "Selected work"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["about", "About me"],
  ["coding", "Competitive coding"],
  ["research", "Research"],
  ["credentials", "Credentials"],
  ["contact", "Contact"],
];

export function PageMotion() {
  const [active, setActive] = useState("home");
  const index = useRef<HTMLDialogElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = chapters.map(([id]) => document.getElementById(id)!);
    const bar = progress.current!;
    const button = trigger.current!;
    // Nothing starts hidden. Each local animation runs on entry and can replay
    // after the section has left the viewport.
    const scenes = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.classList.toggle("in-view", entry.isIntersecting);
      }
    });
    document
      .querySelectorAll("[data-scene]")
      .forEach((el) => scenes.observe(el));

    let frame = 0;
    let previous = window.scrollY;
    function track() {
      frame = 0;
      const y = window.scrollY;
      const height = window.innerHeight;
      const range = document.documentElement.scrollHeight - height;
      const section = sections.findLast(
        (el) => el.getBoundingClientRect().top <= height * 0.4,
      );
      setActive(y >= range - 2 ? "contact" : (section?.id ?? "home"));
      bar.style.transform = `scaleX(${Math.max(0, y / Math.max(range, 1))})`;
      // Leave the phone screen clear while reading down the page.
      if (Math.abs(y - previous) > 5 || y < height * 0.6) {
        button.toggleAttribute("data-show", y > height * 0.6 && y < previous);
        previous = y;
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(track);
    }
    const size = new ResizeObserver(schedule);
    size.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    track();
    return () => {
      cancelAnimationFrame(frame);
      scenes.disconnect();
      size.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <>
      <div className="reading-progress" ref={progress} aria-hidden="true" />
      <nav
        className="chapter-rail"
        aria-label="Jump to section"
        data-home={active === "home"}
      >
        {chapters.map(([id, label]) => (
          <a
            href={"#" + id}
            key={id}
            aria-current={id === active ? "location" : undefined}
          >
            <span>{label}</span>
          </a>
        ))}
      </nav>
      <button
        className="index-trigger"
        aria-label="Open section index"
        ref={trigger}
        onClick={() => index.current?.showModal()}
      >
        <List />
      </button>
      <dialog ref={index} className="index-sheet" aria-label="Section index">
        <button
          aria-label="Close section index"
          onClick={() => index.current?.close()}
        >
          <X />
        </button>
        {chapters.map(([id, label]) => (
          <a
            key={id}
            href={"#" + id}
            aria-current={id === active ? "location" : undefined}
            onClick={() => index.current?.close()}
          >
            {label}
            <ArrowUpRight />
          </a>
        ))}
      </dialog>
    </>
  );
}

// Keep the articles in DOM order and at their real heights. Only pin panels
// when the tallest one fits. The anchors and keyboard targets stay in flow.
export function ProjectDeck({ children }: { children: ReactNode }) {
  const deck = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = deck.current!;
    const articles = Array.from(root.querySelectorAll("article"));
    const cards = articles.map(
      (el) => el.querySelector<HTMLElement>(".project-card")!,
    );
    const motion = matchMedia(
      "(prefers-reduced-motion: no-preference) and (min-width: 900px)",
    );
    let frame = 0;
    let pin = 0;

    function draw() {
      frame = 0;
      const tops = articles.map(
        (article) => article.getBoundingClientRect().top,
      );
      const last = tops[tops.length - 1];
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        const next = tops[i + 1];
        const distance = Math.max(0, Math.min(pin - tops[i], last - tops[i]));
        const cover = Math.min(
          1,
          Math.max(0, 1 - (next - pin) / (next - tops[i])),
        );
        // Recede into the stack. The previous sheet clears just as the
        // next sheet takes its place, also when scrubbing backwards.
        card.style.transform = distance
          ? `translateY(${distance - 40 * cover}px) scale(${1 - 0.09 * cover})`
          : "";
        card.style.opacity = cover ? String(Math.min(1, (1 - cover) * 3)) : "";
        card.style.pointerEvents = cover > 0.85 ? "none" : "";
      });
    }
    function scroll() {
      if (pin && !frame) frame = requestAnimationFrame(draw);
    }
    function measure() {
      const max = Math.max(...cards.map((card) => card.offsetHeight));
      pin =
        motion.matches && max + 100 < window.innerHeight
          ? Math.floor((window.innerHeight - max) / 2)
          : 0;
      root.style.setProperty("--pin", pin ? pin + "px" : "32px");
      cancelAnimationFrame(frame);
      frame = 0;
      if (pin) draw();
      else cards.forEach((card) => card.removeAttribute("style"));
    }
    function onFocus(e: FocusEvent) {
      if (
        !pin ||
        !(e.target instanceof HTMLElement) ||
        e.target.closest("dialog")
      )
        return;
      const article = e.target.closest("article");
      if (!article) return;
      const covered =
        article.querySelector<HTMLElement>(".project-card")?.style
          .pointerEvents === "none";
      if (!covered && !e.target.matches(":focus-visible")) return;
      const y = article.getBoundingClientRect().top;
      if (y < pin - 1 || y + article.offsetHeight > window.innerHeight)
        article.scrollIntoView({ behavior: "instant", block: "start" });
    }
    const resize = new ResizeObserver(measure);
    cards.forEach((el) => resize.observe(el));
    root.addEventListener("focusin", onFocus);
    motion.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", scroll, { passive: true });
    measure();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      root.removeEventListener("focusin", onFocus);
      motion.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  return (
    <div ref={deck} className="project-deck">
      {children}
    </div>
  );
}
