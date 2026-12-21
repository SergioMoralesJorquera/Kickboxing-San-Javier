"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function Hero({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = ref.current;
    if (!hero) return;

    const depth = window.matchMedia(
      "(min-width: 761px) and (pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)"
    );
    let frame: number | undefined;
    let x = 0;
    let y = 0;

    const reset = () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = undefined;
      hero.style.removeProperty("--drift-x");
      hero.style.removeProperty("--drift-y");
    };

    const move = (event: PointerEvent) => {
      if (!depth.matches || event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      if (frame !== undefined) return;
      frame = requestAnimationFrame(() => {
        frame = undefined;
        const bounds = hero.getBoundingClientRect();
        const dx = (x - bounds.left) / bounds.width - .5;
        const dy = (y - bounds.top) / bounds.height - .5;
        hero.style.setProperty("--drift-x", `${(dx * 10).toFixed(2)}px`);
        hero.style.setProperty("--drift-y", `${(dy * 6).toFixed(2)}px`);
      });
    };

    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    hero.addEventListener("pointermove", move, options);
    hero.addEventListener("pointerleave", reset, options);
    hero.addEventListener("pointercancel", reset, options);
    window.addEventListener("blur", reset, options);
    depth.addEventListener("change", reset, options);
    return () => {
      controller.abort();
      reset();
    };
  }, []);

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title" ref={ref}>
      {children}
      <div className="hero-trim" aria-hidden="true" />
    </section>
  );
}
