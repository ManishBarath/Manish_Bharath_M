import { useRef, type HTMLAttributes } from "react";

// Keep vertical panning and pinch zoom native. Only capture a pointer after
// horizontal intent is clear, so a tap on a thumbnail still opens it.
export function useSwipe(
  turn: (step: number) => void,
): HTMLAttributes<HTMLDivElement> {
  const start = useRef<{ id: number; x: number; y: number } | null>(null);
  const dragged = useRef(false);

  function clear(el: HTMLDivElement) {
    start.current = null;
    el.style.removeProperty("--drag");
    el.removeAttribute("data-dragging");
  }
  return {
    onPointerDown(e) {
      if (!e.isPrimary || e.button !== 0) return;
      start.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
      dragged.current = false;
    },
    onPointerMove(e) {
      const point = start.current;
      if (!point || point.id !== e.pointerId) return;
      const dx = e.clientX - point.x;
      if (!dragged.current) {
        if (Math.abs(dx) < 8) return;
        if (Math.abs(e.clientY - point.y) > Math.abs(dx))
          return clear(e.currentTarget);
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.dataset.dragging = "";
        dragged.current = true;
      }
      e.currentTarget.style.setProperty(
        "--drag",
        Math.max(-68, Math.min(68, dx * 0.45)) + "px",
      );
    },
    onPointerUp(e) {
      const point = start.current;
      if (point?.id !== e.pointerId) return;
      const dx = e.clientX - point.x;
      if (dragged.current && Math.abs(dx) > 38) turn(dx < 0 ? 1 : -1);
      clear(e.currentTarget);
    },
    onPointerCancel(e) {
      clear(e.currentTarget);
    },
    onPointerLeave(e) {
      if (!dragged.current) clear(e.currentTarget);
    },
    onClickCapture(e) {
      if (dragged.current && e.detail > 0) {
        e.stopPropagation();
        e.preventDefault();
      }
    },
  };
}
