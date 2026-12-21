"use client";

import { useState } from "react";

const outcomes = {
  microsoft: {
    label: "Edge Copilot evaluators",
    start: 17,
    end: 33,
    total: 33,
  },
  hathor: {
    label: "Time spent managing files",
    start: 100,
    end: 40,
    total: 100,
  },
  gogosoon: {
    label: "Manual work on subtitles",
    start: 100,
    end: 20,
    total: 100,
  },
};

export function Impact({ company }: { company: keyof typeof outcomes }) {
  const [after, setAfter] = useState(true);
  const { start, end, total, label } = outcomes[company];
  const value = after ? end : start;
  const change =
    total === 100 ? "–" + (start - end) + "%" : "+" + (end - start);
  return (
    <div className="impact" data-scene="">
      <div className="impact-value" aria-live="polite">
        <b key={value}>
          {value}
          {total === 100 && "%"}
        </b>
        {after && <span>{change}</span>}
      </div>
      <div className="matrix" data-total={total} aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <i
            key={i}
            data-filled={i < value}
            style={{ "--index": i } as React.CSSProperties}
          />
        ))}
      </div>
      <div>{label}</div>
      <div className="compare" role="group" aria-label={label}>
        <button aria-pressed={!after} onClick={() => setAfter(false)}>
          Before
        </button>
        <button aria-pressed={after} onClick={() => setAfter(true)}>
          After
        </button>
      </div>
    </div>
  );
}
