"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";

const answers = [
  [
    "I cached the results.",
    "How did you keep cached results fresh when the data changed?",
  ],
  [
    "I added an index.",
    "How did you check whether the database used your new index?",
  ],
];

export function InterviewExample() {
  const [choice, setChoice] = useState(0);
  return (
    <div className="example interview">
      <div className="caption">
        Sample interview
        <div className="waveform" aria-hidden="true" key={choice}>
          {Array.from({ length: 23 }, (_, i) => (
            <i
              key={i}
              style={{
                height:
                  6 +
                  Math.round(
                    20 *
                      Math.abs(
                        Math.sin(i * 0.71 + choice) * Math.cos(i * 0.23),
                      ),
                  ) +
                  "px",
                animationDelay: i * 25 + "ms",
              }}
            />
          ))}
        </div>
      </div>
      <h4>How did you speed up the search page?</h4>
      <div role="group" aria-label="Choose a sample answer">
        {answers.map(([answer], index) => (
          <button
            key={answer}
            aria-pressed={choice === index}
            onClick={() => setChoice(index)}
          >
            {answer}
          </button>
        ))}
      </div>
      <div className="follow" aria-live="polite">
        <ArrowDown />
        <span className="roll" key={choice}>
          {answers[choice][1]}
        </span>
      </div>
    </div>
  );
}
