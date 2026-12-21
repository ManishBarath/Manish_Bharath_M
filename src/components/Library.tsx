"use client";

import { useSwipe } from "./useSwipe";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CERTIFICATIONS, PUBLICATIONS } from "@/data/resume";

const terms = [
  [
    "BERT",
    "A language model that reads the words on both sides of a term to understand its context.",
  ],
  [
    "FinBERT",
    "A version of BERT trained on financial text. I used it to label the sentiment of stock market headlines.",
  ],
  [
    "LLMs",
    "Large language models can take a written instruction and return a label, such as positive, negative or neutral.",
  ],
];

export function Research() {
  const [page, setPage] = useState(0);
  const [term, description] = terms[page];
  const publication = PUBLICATIONS[0];
  function turn(direction: number) {
    setPage((i) => (i + direction + terms.length) % terms.length);
  }
  const pageEvents = useSwipe(turn);
  return (
    <section id="research" className="wrap block">
      <div>
        <h2 data-scene="">Research</h2>
        <p className="lead">{publication.title}</p>
        <a href={publication.link} className="under">
          Read on {publication.venue} <ArrowUpRight />
        </a>
      </div>
      <div
        className="notebook"
        data-scene=""
        role="group"
        aria-label="Terms in the paper"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") turn(-1);
          if (event.key === "ArrowRight") turn(1);
        }}
      >
        <div className="leaves" aria-live="polite" {...pageEvents}>
          <div className="leaf" key={term}>
            <div className="leaf-header">
              <h3>{term}</h3>
              <svg viewBox="-60 -56 120 112" aria-hidden="true">
                {Array.from({ length: 20 }, (_, i) => (
                  <ellipse
                    key={i}
                    rx={50}
                    ry={14 + page * 6}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    transform={`rotate(${i * (page + 2) * 4.5})`}
                  />
                ))}
              </svg>
            </div>
            <p>{description}</p>
          </div>
        </div>
        <div className="leaf-controls">
          <button aria-label="Previous term" onClick={() => turn(-1)}>
            <ArrowLeft />
          </button>
          <span>
            Terms in the paper · {page + 1} / {terms.length}
          </span>
          <button aria-label="Next term" onClick={() => turn(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

const years = Array.from(new Set(CERTIFICATIONS.map((cert) => cert.year)));
export function Credentials() {
  const [year, setYear] = useState<number | null>(null);
  return (
    <section id="credentials" className="wrap split">
      <div>
        <h2 data-scene="">Credentials</h2>
        <div
          className="years"
          role="group"
          aria-label="Filter credentials by year"
        >
          {[null, ...years].map((value) => (
            <button
              key={value ?? "all"}
              aria-pressed={value === year}
              onClick={() => setYear(value)}
            >
              {value ?? "All"}
            </button>
          ))}
        </div>
      </div>
      <div className="archive" data-scene="">
        {CERTIFICATIONS.map((cert, i) => {
          const visible = year === null || cert.year === year;
          return (
            <div
              key={cert.link}
              inert={!visible}
              className="entry"
              style={{ "--index": i } as React.CSSProperties}
            >
              <div>
                <a className="credential" href={cert.link}>
                  {cert.name}
                  <small>{cert.year}</small>
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          );
        })}
        <span className="sr-only" role="status">
          {CERTIFICATIONS.filter((c) => !year || year === c.year).length}{" "}
          credentials shown
        </span>
      </div>
    </section>
  );
}
