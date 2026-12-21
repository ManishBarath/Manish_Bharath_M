"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { PERSONAL, SOCIAL_LINKS } from "@/data/resume";

export function Contact({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 2500);
    return () => clearTimeout(timer);
  }, [status]);
  const copied = status === "Copied";
  async function copy() {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setStatus("Copied");
    } catch {
      setStatus("Select the email to copy it manually");
    }
  }
  return (
    <footer id="contact" data-scene="">
      <div className="wrap block">
        <h2>Let’s talk.</h2>
        <a className="mail" href={SOCIAL_LINKS.email}>
          {PERSONAL.email} <ArrowUpRight />
        </a>
        <a
          className="topmate-link"
          href="https://topmate.io/manish_barath10"
          target="_blank"
          rel="noreferrer"
        >
          Book a conversation on Topmate <ArrowUpRight />
        </a>
        <button className="copy" aria-live="polite" onClick={copy}>
          {copied ? <Check /> : <Copy />}
          {status || "Copy email"}
        </button>
        <div className="flight" data-copy={copied} aria-hidden="true">
          <svg viewBox="0 0 270 250">
            <path
              className="trail"
              d="M6 233C132 226 186 105 122 114S115 231 193 110"
              fill="none"
              stroke="currentColor"
              strokeDasharray="5 6"
              strokeWidth="1.5"
            />
            <g className="plane">
              <path d="M75 72L263 7L207 150L164 96Z" fill="#fffbed" />
              <path d="M148 92L263 7L164 96L143 133Z" fill="#c8b99c" />
              <path d="M143 133L164 96L177 113Z" fill="#2b2520" />
            </g>
          </svg>
        </div>
        <div className="base">
          {children}
          <a href="#home">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
