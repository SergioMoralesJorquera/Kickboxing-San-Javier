"use client";

import { useEffect } from "react";

type SiteEvent = {
  event: "view_schedule" | "view_plans" | "select_class" | "select_plan" | "whatsapp_click";
  section: string;
  option?: string;
};

function track(event: SiteEvent) {
  // An optional analytics container can consume these events without access to WhatsApp messages.
  const site = window as Window & { dataLayer?: SiteEvent[] };
  (site.dataLayer ??= []).push(event);
}

export default function SiteMetrics() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        const section = target.closest("section")?.id;
        if (section) track({ event: section === "clases" ? "view_schedule" : "view_plans", section });
        observer.unobserve(target);
      }
    }, { rootMargin: "-80px 0px 0px", threshold: 0.5 });
    document.querySelectorAll("#clases h2, #planes h2").forEach((title) => observer.observe(title));

    function select({ target }: Event) {
      if (!(target instanceof HTMLInputElement) || !target.checked) return;
      if (!["first-visit", "class-slot", "training-plan"].includes(target.name)) return;
      track({
        event: target.name === "training-plan" ? "select_plan" : "select_class",
        section: target.closest("section")?.id || "",
        option: target.value,
      });
    }

    function contact({ target }: MouseEvent) {
      if (!(target instanceof Element)) return;
      const link = target.closest('a[href^="https://wa.me/"]');
      if (!link) return;
      const section = link.closest("section[id]")?.id || (link.closest("header") ? "header" : "mobile");
      track({ event: "whatsapp_click", section });
    }

    document.addEventListener("change", select);
    document.addEventListener("click", contact);
    return () => {
      observer.disconnect();
      document.removeEventListener("change", select);
      document.removeEventListener("click", contact);
    };
  }, []);

  return null;
}
