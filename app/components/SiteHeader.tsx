"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { clubLogo } from "../lib/public-asset";
import Icon from "./Icon";

const navigationLinks = [
  ["Primera clase", "primera-clase"],
  ["Horarios", "clases"],
  ["Planes", "planes"],
  ["La escuela", "entrenadores"],
  ["Testimonios", "testimonios"],
  ["Galería", "galeria"],
  ["Preguntas frecuentes", "preguntas"],
  ["Contacto", "contacto"],
] as const;

const standardLinks = navigationLinks.filter(([, id]) => id !== "testimonios");
const desktopLinks = standardLinks.filter(([, id]) => id !== "preguntas");
const sameRowTolerance = 2;
const anchorScrollWindow = 850;
const scrollKeys = new Set([" ", "ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"]);

type SectionId = (typeof navigationLinks)[number][1] | "inicio";
type SectionTarget = { id: SectionId; element: HTMLElement };

function sectionAtReadingLine(sections: SectionTarget[], readingLine: number, preferredId?: SectionId) {
  let activeId: SectionId = "inicio";
  let activeTop = -Infinity;

  for (const { id, element } of sections) {
    const top = element.getBoundingClientRect().top;
    if (top > readingLine) continue;

    // Horarios and Planes start on the same row at wider widths.
    const startsLater = top > activeTop + sameRowTolerance;
    const preferredInRow = id === preferredId && Math.abs(top - activeTop) <= sameRowTolerance;
    if (startsLater || preferredInRow) {
      activeId = id;
      activeTop = top;
    }
  }

  return activeId;
}

export default function SiteHeader({ whatsappUrl, hasTestimonials }: {
  whatsappUrl: string;
  hasTestimonials: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("inicio");
  const header = useRef<HTMLElement>(null);
  const desktopNav = useRef<HTMLElement>(null);
  const navIndicator = useRef<HTMLSpanElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const preferredSection = useRef<{ id: SectionId; settleBy: number } | null>(null);
  const links = hasTestimonials ? navigationLinks : standardLinks;

  const preferSection = useCallback((id: SectionId) => {
    const instantScroll = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    preferredSection.current = { id, settleBy: instantScroll ? 0 : performance.now() + anchorScrollWindow };
    setActiveSection(id);
  }, []);

  useEffect(() => {
    const sectionIds: SectionId[] = ["inicio", ...links.map(([, id]) => id)];
    const sections = sectionIds.flatMap((id) => {
      const element = document.getElementById(id);
      return element ? [{ id, element }] : [];
    });
    const headerElement = header.current;
    const contentElement = document.getElementById("contenido");
    let frame: number | undefined;
    let settleTimer: number | undefined;

    function updateSection() {
      frame = undefined;
      const currentPreference = preferredSection.current;
      const headerBottom = headerElement?.getBoundingClientRect().bottom ?? 0;
      const readingLine = Math.min(window.innerHeight - 1, headerBottom + Math.min(120, window.innerHeight * 0.16));
      const atPageEnd = window.scrollY > 2 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const nextSection = atPageEnd
        ? sections.at(-1)?.id ?? "inicio"
        : sectionAtReadingLine(sections, readingLine, currentPreference?.id);
      const remaining = (currentPreference?.settleBy ?? 0) - performance.now();

      if (currentPreference && currentPreference.id !== nextSection && remaining > 0) {
        if (settleTimer === undefined) {
          settleTimer = window.setTimeout(() => {
            settleTimer = undefined;
            scheduleUpdate();
          }, remaining);
        }
        return;
      }

      if (settleTimer !== undefined) {
        window.clearTimeout(settleTimer);
        settleTimer = undefined;
      }
      if (currentPreference?.id === nextSection) currentPreference.settleBy = 0;
      else preferredSection.current = null;
      setActiveSection(nextSection);
    }

    function scheduleUpdate() {
      if (frame === undefined) frame = window.requestAnimationFrame(updateSection);
    }

    function syncHash() {
      const hash = window.location.hash.slice(1);
      const target = sections.find(({ id }) => id === hash);
      if (target) preferSection(target.id);
      else preferredSection.current = null;
      scheduleUpdate();
    }

    function releaseAnchorScroll() {
      const currentPreference = preferredSection.current;
      if (!currentPreference?.settleBy) return;
      currentPreference.settleBy = 0;
      scheduleUpdate();
    }

    function releaseOnScrollKey(event: KeyboardEvent) {
      if (scrollKeys.has(event.key)) releaseAnchorScroll();
    }

    frame = window.requestAnimationFrame(() => {
      frame = undefined;
      syncHash();
    });

    const layoutObserver = new ResizeObserver(scheduleUpdate);
    if (headerElement) layoutObserver.observe(headerElement);
    if (contentElement) layoutObserver.observe(contentElement);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("wheel", releaseAnchorScroll, { passive: true });
    window.addEventListener("touchstart", releaseAnchorScroll, { passive: true });
    window.addEventListener("keydown", releaseOnScrollKey);

    return () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      if (settleTimer !== undefined) window.clearTimeout(settleTimer);
      layoutObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("wheel", releaseAnchorScroll);
      window.removeEventListener("touchstart", releaseAnchorScroll);
      window.removeEventListener("keydown", releaseOnScrollKey);
    };
  }, [links, preferSection]);

  useEffect(() => {
    const nav = desktopNav.current;
    const indicator = navIndicator.current;
    const activeLink = nav?.querySelector<HTMLAnchorElement>('a[aria-current="location"]');
    if (!nav || !indicator) return;
    if (!activeLink) {
      indicator.removeAttribute("data-visible");
      return;
    }

    const measureIndicator = () => {
      if (activeLink.offsetWidth === 0) {
        indicator.removeAttribute("data-visible");
        return;
      }

      indicator.style.setProperty("--nav-indicator-x", `${activeLink.offsetLeft}px`);
      indicator.style.setProperty("--nav-indicator-scale", String(activeLink.offsetWidth));
      indicator.setAttribute("data-visible", "");
    };

    const navObserver = new ResizeObserver(measureIndicator);
    navObserver.observe(nav);
    nav.querySelectorAll("a").forEach((link) => navObserver.observe(link));
    measureIndicator();
    return () => navObserver.disconnect();
  }, [activeSection, links]);

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    }

    function closeOutside(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    const desktop = window.matchMedia("(min-width: 961px)");
    const close = () => setOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  function selectSection(event: MouseEvent<HTMLAnchorElement>, id: SectionId, moveFocus = false) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    preferSection(id);

    if (moveFocus) {
      const section = document.getElementById(id);
      if (section && !section.hasAttribute("tabindex")) {
        section.tabIndex = -1;
        section.addEventListener("blur", () => section.removeAttribute("tabindex"), { once: true });
      }
      section?.focus({ preventScroll: true });
    }

    setOpen(false);
  }

  return (
    <header className="site-header" ref={header}>
      <div className="container header-inner">
        <a
          className="brand"
          href="#inicio"
          aria-label="Kickboxing San Javier, inicio"
          aria-current={activeSection === "inicio" ? "location" : undefined}
          onClick={(event) => selectSection(event, "inicio")}
        >
          <Image src={clubLogo} alt="" width={58} height={58} />
          <span>KICKBOXING<strong>SAN JAVIER</strong></span>
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal" ref={desktopNav}>
          {desktopLinks.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeSection === id || (id === "entrenadores" && activeSection === "testimonios") ? "location" : undefined}
              onClick={(event) => selectSection(event, id)}
            >
              {label}
            </a>
          ))}
          <span className="desktop-nav-indicator" ref={navIndicator} aria-hidden="true" />
        </nav>
        <div className="header-actions">
          <a className="button button-yellow header-contact" aria-label="WhatsApp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            ref={menuButton}
            className="icon-button menu-toggle"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((current) => !current)}
          >
            <Icon name={open ? "close" : "menu"} />
            <span>{open ? "Cerrar" : "Menú"}</span>
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Navegación móvil" hidden={!open}>
        {links.map(([label, id]) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={activeSection === id ? "location" : undefined}
            onClick={(event) => selectSection(event, id, true)}
          >
            {label}<Icon name="arrow" />
          </a>
        ))}
      </nav>
    </header>
  );
}
