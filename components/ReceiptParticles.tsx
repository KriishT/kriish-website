"use client";
import { useEffect } from "react";
import { mountHeroFallback } from "./hero-field-fallback";

export function ReceiptParticles() {
  useEffect(() => {
    const section = document.getElementById("proof");
    const title = section?.querySelector<HTMLElement>(".proof-heading h2");
    if (!section || !title) return;

    const selector = "[data-receipt-particles]";
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const active = new Map<HTMLElement, () => void>();

    function burst(target: HTMLElement | null) {
      if (
        !target ||
        active.has(target) ||
        motion.matches ||
        document.documentElement.hasAttribute("data-still")
      )
        return;
      const dispose = mountHeroFallback(target, () => {
        active.get(target)?.();
        active.delete(target);
      });
      active.set(target, dispose);
    }

    function activate(event: Event) {
      if (!(event.target instanceof Element)) return;
      const direct = event.target.closest<HTMLElement>(selector);
      const card = event.target.closest(".receipt");
      const target =
        direct ?? card?.querySelector<HTMLElement>(".metric") ?? null;
      if (
        event instanceof PointerEvent &&
        event.type === "pointerover" &&
        (event.pointerType === "touch" ||
          (event.relatedTarget instanceof Node &&
            (direct ?? card)?.contains(event.relatedTarget)))
      )
        return;
      burst(target);
    }

    function clear() {
      for (const dispose of active.values()) dispose();
      active.clear();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        burst(title);
      },
      { threshold: 0.65 },
    );
    observer.observe(title);
    section.addEventListener("pointerover", activate);
    section.addEventListener("pointerdown", activate);
    section.addEventListener("focusin", activate);
    motion.addEventListener("change", clear);
    window.addEventListener("signal-motion", clear);
    return () => {
      observer.disconnect();
      section.removeEventListener("pointerover", activate);
      section.removeEventListener("pointerdown", activate);
      section.removeEventListener("focusin", activate);
      motion.removeEventListener("change", clear);
      window.removeEventListener("signal-motion", clear);
      clear();
    };
  }, []);
  return null;
}
