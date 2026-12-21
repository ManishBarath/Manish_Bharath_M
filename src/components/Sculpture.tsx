"use client";

import { Layers } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const shapes = ["Sphere", "Spiral", "Hourglass"];

export function Sculpture() {
  const host = useRef<HTMLDivElement>(null);
  const [shape, setShape] = useState(0);

  useEffect(() => {
    const element = host.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let revision = 0;
    let dispose: (() => void) | undefined;

    function reset() {
      dispose?.();
      dispose = undefined;
      const version = ++revision;
      if (reduced.matches) return;
      import("./three/sculpture")
        .then(({ mount }) => {
          if (version === revision) dispose = mount(element);
        })
        .catch(() => {
          // Keep the static print if WebGL or the lazy-loaded chunk is unavailable.
        });
    }

    reset();
    reduced.addEventListener("change", reset);
    return () => {
      revision++;
      reduced.removeEventListener("change", reset);
      dispose?.();
    };
  }, []);

  return (
    <>
      <div className="sun" data-shape={shape} ref={host} aria-hidden="true" />
      <button
        className="reshape"
        aria-label="Reshape sculpture"
        onClick={() => setShape((shape + 1) % shapes.length)}
      >
        <Layers key={shape} size={19} />
        <span>Reshape</span>
        <span className="sr-only" aria-live="polite">
          {shapes[shape]}
        </span>
      </button>
    </>
  );
}
