"use client";

import { useEffect } from "react";

export default function CardSpotlight() {
  useEffect(() => {
    const site = document.querySelector<HTMLElement>(".kb-site");
    if (!site) return;

    const fineHover = window.matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    const listeners = new AbortController();
    const passive = { passive: true, signal: listeners.signal };
    let card: HTMLElement | null = null;
    let frame: number | null = null;
    let pointerX = 0;
    let pointerY = 0;

    function clearSpotlight() {
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }

      card?.removeAttribute("data-spotlight-active");
      card = null;
    }

    function updateSpotlight() {
      frame = null;
      if (!card || !site?.contains(card)) {
        clearSpotlight();
        return;
      }

      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--spotlight-x", `${Math.round(pointerX - bounds.left - card.clientLeft)}px`);
      card.style.setProperty("--spotlight-y", `${Math.round(pointerY - bounds.top - card.clientTop)}px`);
      card.toggleAttribute("data-spotlight-active", true);
    }

    function onPointerMove(event: PointerEvent) {
      const hovering = event.pointerType === "mouse" || (event.pointerType === "pen" && event.buttons === 0);
      if (!fineHover.matches || !hovering || !(event.target instanceof Element)) {
        clearSpotlight();
        return;
      }

      const nextCard = event.target.closest<HTMLElement>(".spotlight-card");
      if (!nextCard || !site?.contains(nextCard)) {
        clearSpotlight();
        return;
      }

      if (card !== nextCard) {
        clearSpotlight();
        card = nextCard;
      }

      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frame === null) frame = window.requestAnimationFrame(updateSpotlight);
    }

    function onPointerOut(event: PointerEvent) {
      if (!card) return;
      const nextCard = event.relatedTarget instanceof Element ? event.relatedTarget.closest(".spotlight-card") : null;
      if (card !== nextCard) clearSpotlight();
    }

    site.addEventListener("pointermove", onPointerMove, passive);
    site.addEventListener("pointerout", onPointerOut, passive);
    site.addEventListener("pointercancel", clearSpotlight, passive);
    window.addEventListener("scroll", clearSpotlight, { ...passive, capture: true });
    window.addEventListener("blur", clearSpotlight, { signal: listeners.signal });
    fineHover.addEventListener("change", clearSpotlight, { signal: listeners.signal });

    return () => {
      listeners.abort();
      clearSpotlight();
    };
  }, []);

  return null;
}
