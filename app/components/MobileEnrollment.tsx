"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

export default function MobileEnrollment({ whatsappUrl, selection }: { whatsappUrl: string; selection?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroAction = document.getElementById("hero-primary-action");
    const header = document.querySelector(".site-header");
    const trialActions = Array.from(document.querySelectorAll("[data-trial-action], [data-hide-enrollment]"));
    const mobile = window.matchMedia("(max-width: 760px)");
    if (!heroAction) return;

    const update = () => {
      const top = header?.getBoundingClientRect().bottom ?? 0;
      const passedHero = heroAction.getBoundingClientRect().bottom <= top;
      const inlineActionVisible = trialActions.some((action) => {
        const bounds = action.getBoundingClientRect();
        return bounds.bottom > top && bounds.top < window.innerHeight;
      });
      setVisible(passedHero && !inlineActionVisible);
    };

    let observer: IntersectionObserver | undefined;
    function observeMobile() {
      observer?.disconnect();
      if (!mobile.matches) {
        setVisible(false);
        return;
      }
      const top = header?.getBoundingClientRect().height ?? 0;
      observer = new IntersectionObserver(update, { rootMargin: `-${top}px 0px 0px` });
      for (const element of [heroAction, document.getElementById("inicio"), ...trialActions]) {
        if (element) observer.observe(element);
      }
      update();
    }

    const resize = new ResizeObserver(observeMobile);
    if (header) resize.observe(header);
    mobile.addEventListener("change", observeMobile);
    observeMobile();
    return () => {
      observer?.disconnect();
      resize.disconnect();
      mobile.removeEventListener("change", observeMobile);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="mobile-enrollment">
      <a className="button button-yellow" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
        <Icon name="whatsapp" />
        <span>{selection ? `Consultar · ${selection}` : "Consultar por WhatsApp"}</span>
        <Icon name="arrow" />
      </a>
    </div>
  );
}
