"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";

export function NextProject({ name, href }: { name: string; href: string }) {
  const link = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const node = link.current;
    if (!node) return;
    let armedAt = 0;
    let touchY = 0;
    function scrollEnd(delta: number) {
      if (
        !node ||
        document.querySelector("dialog[open]") ||
        document.documentElement.hasAttribute("data-still") ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      if (delta < 0 || node.getBoundingClientRect().bottom > innerHeight + 2) {
        armedAt = 0;
        return;
      }
      const now = performance.now();
      if (!armedAt || now - armedAt > 1800) {
        armedAt = now;
        return;
      }
      if (now - armedAt > 650 && delta > 12) {
        armedAt = 0;
        node.click();
      }
    }
    function wheel(e: WheelEvent) {
      if (!e.ctrlKey) scrollEnd(e.deltaY);
    }
    function touchStart(e: TouchEvent) {
      touchY = e.touches[0].clientY;
    }
    function touchEnd(e: TouchEvent) {
      const delta = touchY - e.changedTouches[0].clientY;
      if (delta > 55) scrollEnd(delta);
    }
    window.addEventListener("wheel", wheel, { passive: true });
    window.addEventListener("touchstart", touchStart, { passive: true });
    window.addEventListener("touchend", touchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("touchstart", touchStart);
      window.removeEventListener("touchend", touchEnd);
    };
  }, [href]);
  return (
    <Link ref={link} href={href} className="case-next">
      <span className="mono">
        Next project{" "}
        <span className="scroll-continue">· Scroll to continue</span>
      </span>
      <strong>{name} ↗</strong>
    </Link>
  );
}
