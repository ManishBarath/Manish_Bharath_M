"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Shuffle } from "lucide-react";

const initial = [
  11, 23, 6, 19, 3, 8, 21, 14, 1, 17, 10, 5, 20, 12, 24, 7, 15, 18, 2, 16, 4,
  22, 13, 9,
];
const methods = ["Insertion", "Selection"] as const;
type Method = (typeof methods)[number];

// Both algorithms make n−1 passes. Keep a snapshot after each pass so
// stepping backwards always restores the exact order and comparison count.
function trace(input: number[], method: Method) {
  const values = [...input];
  let comparisons = 0;
  const frames = [{ values: [...values], comparisons, moved: 0 }];
  for (let i = 1; i < values.length; i++) {
    let moved = values[i];
    if (method === "Insertion") {
      let j = i;
      while (j > 0) {
        comparisons++;
        if (values[j - 1] < moved) break;
        values[j] = values[j - 1];
        j--;
      }
      values[j] = moved;
    } else {
      let min = i - 1;
      for (let j = i; j < values.length; j++) {
        comparisons++;
        if (values[j] < values[min]) min = j;
      }
      moved = values[min];
      [values[i - 1], values[min]] = [moved, values[i - 1]];
    }
    frames.push({ values: [...values], comparisons, moved });
  }
  return frames;
}

export function SortingLab() {
  const panel = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState(initial);
  const [method, setMethod] = useState<Method>("Insertion");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const frames = useMemo(() => trace(input, method), [input, method]);
  const last = frames.length - 1;
  const { values, comparisons, moved } = frames[step];

  function seek(i: number) {
    setPlaying(false);
    setStep(i);
  }
  function shuffle() {
    const next = [...input];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    seek(0);
    setInput(next);
  }
  const running = playing && step < last;
  useEffect(() => {
    if (!running) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function stop() {
      setPlaying(false);
    }
    reduced.addEventListener("change", stop);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop();
    });
    observer.observe(panel.current!);
    const timer = setInterval(() => {
      setStep((i) => Math.min(i + 1, last));
    }, 190);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      reduced.removeEventListener("change", stop);
    };
  }, [running, last]);

  function play() {
    if (running) return setPlaying(false);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      return seek(step === last ? 0 : last);
    if (step === last) setStep(0);
    setPlaying(true);
  }
  return (
    <div ref={panel} className="sorting" data-scene="">
      <div className="sort-heading">
        <h3>Sorting lab</h3>
        <div role="group" aria-label="Sorting algorithm">
          {methods.map((m) => (
            <button
              key={m}
              aria-pressed={m === method}
              onClick={() => {
                setMethod(m);
                seek(0);
              }}
            >
              {m} sort
            </button>
          ))}
        </div>
      </div>
      <p key={method}>
        {method === "Insertion"
          ? "Slide each bar into the sorted group on the left."
          : "Find the shortest remaining bar and swap it into the next position."}
      </p>
      <div
        className="bars"
        aria-hidden="true"
        style={{ "--count": values.length } as React.CSSProperties}
      >
        {initial.map((value) => {
          const index = values.indexOf(value);
          const sorted =
            step === last ||
            (step > 0 && index < step + Number(method === "Insertion"));
          return (
            <div
              key={value}
              data-sorted={sorted}
              data-current={step !== last && value === moved}
              style={
                {
                  height: (value / values.length) * 92 + 8 + "%",
                  transform: `translateX(${index * 100}%)`,
                  "--index": index,
                } as React.CSSProperties
              }
            >
              <i />
            </div>
          );
        })}
      </div>
      <div className="sort-stats">
        <span>
          Pass {step} of {last}
        </span>
        <span>{comparisons} comparisons</span>
      </div>
      <span className="sr-only" role="status">
        {step === last
          ? `${method} sort complete in ${comparisons} comparisons.`
          : ""}
      </span>
      <div className="sort-controls">
        <button className="play" onClick={play}>
          {running ? (
            <>
              <Pause />
              Pause
            </>
          ) : step === last ? (
            <>
              <RotateCcw />
              <span className="replay-label">Replay</span>
              <span className="reset-label">Reset</span>
            </>
          ) : (
            <>
              <Play />
              {step ? "Resume" : "Run sort"}
            </>
          )}
        </button>
        <input
          type="range"
          aria-label="Sorting pass"
          min={0}
          max={last}
          step={1}
          value={step}
          onChange={(e) => seek(e.target.valueAsNumber)}
          aria-valuetext={`Pass ${step} of ${last}, ${comparisons} comparisons`}
        />
        <button aria-label="Shuffle bars" onClick={shuffle}>
          <Shuffle />
          <span>Shuffle</span>
        </button>
      </div>
    </div>
  );
}
