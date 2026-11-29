"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";

function still() {
  return (
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.hasAttribute("data-still")
  );
}
const unit = (n: number) => Math.min(1, Math.max(0, n));

export function SectionMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const paper = document.getElementById("research");
    const pipeline = document.querySelector<HTMLElement>(".pipeline");
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (!paper) return;
    root.setAttribute("data-section-motion", "");
    let previousMix = -1;
    function update() {
      if (!paper) return;
      const height = window.innerHeight;
      const bounds = paper.getBoundingClientRect();
      const pipelineBounds = pipeline?.getBoundingClientRect();
      const reduced = still();
      const middle = height * 0.5;
      const mix = reduced
        ? Number(bounds.top < middle && bounds.bottom > middle)
        : unit(
            Math.min(
              (height * 0.92 - bounds.top) / (height * 0.46),
              (bounds.bottom - height * 0.08) / (height * 0.4),
            ),
          );
      const percent = Math.round(mix * 100);
      if (percent !== previousMix) {
        previousMix = percent;
        const bucket = percent > 0 && percent < 100;
        if (percent > 0) {
          root.dataset.researchTheme = percent >= 49 ? "light" : "dark";
          root.style.setProperty("--research-mix", percent + "%");
          root.toggleAttribute("data-paper-transition", bucket);
        } else {
          delete root.dataset.researchTheme;
          root.removeAttribute("data-paper-transition");
          root.style.removeProperty("--research-mix");
        }
      }
      if (pipeline && pipelineBounds) {
        const progress = reduced
          ? 1
          : unit(
              (height * 0.78 - pipelineBounds.top) /
                Math.max(1, pipelineBounds.height),
            );
        pipeline.style.setProperty("--path-progress", progress.toFixed(3));
      }
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    media.addEventListener("change", update);
    window.addEventListener("signal-motion", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      media.removeEventListener("change", update);
      window.removeEventListener("signal-motion", update);
      root.style.removeProperty("--research-mix");
      delete root.dataset.researchTheme;
      root.removeAttribute("data-paper-transition");
      root.removeAttribute("data-section-motion");
    };
  }, []);
  return null;
}

export function PhotoStrip({ children }: { children: ReactNode }) {
  const strip = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    id: number;
    x: number;
    t: number;
    velocity: number;
  } | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const node = strip.current;
    if (!node) return;
    const check = () => {
      const start = node.scrollLeft < 2;
      const end = node.scrollLeft + node.clientWidth >= node.scrollWidth - 2;
      setEdges((previous) =>
        previous.start === start && previous.end === end
          ? previous
          : { start, end },
      );
    };
    const observer = new ResizeObserver(check);
    observer.observe(node);
    for (const picture of node.children) observer.observe(picture);
    node.addEventListener("scroll", check, { passive: true });
    check();
    return () => {
      observer.disconnect();
      node.removeEventListener("scroll", check);
    };
  }, []);
  function step(direction: number) {
    const node = strip.current;
    if (!node) return;
    node.scrollBy({
      left: node.clientWidth * 0.78 * direction,
      behavior: still() ? "instant" : "smooth",
    });
  }
  function end(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const sample = drag.current;
    if (!sample || event.pointerId !== sample.id) return;
    const node = event.currentTarget;
    drag.current = null;
    node.removeAttribute("data-dragging");
    if (node.hasPointerCapture(event.pointerId))
      node.releasePointerCapture(event.pointerId);
    if (!cancelled && !still() && performance.now() - sample.t < 90) {
      const distance = Math.min(
        node.clientWidth * 0.9,
        Math.max(-node.clientWidth * 0.9, sample.velocity * 230),
      );
      node.scrollBy({ left: distance, behavior: "smooth" });
    }
  }
  return (
    <div className="dogathon-gallery">
      <div
        ref={strip}
        className="strip"
        tabIndex={0}
        role="region"
        aria-label="Dogathon photo strip"
        data-cursor="Drag"
        onDragStart={(event) => event.preventDefault()}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        onPointerDown={(event) => {
          if (
            event.button !== 0 ||
            !event.isPrimary ||
            event.pointerType === "touch"
          )
            return;
          const node = event.currentTarget;
          node.scrollTo({ left: node.scrollLeft, behavior: "instant" });
          node.setPointerCapture(event.pointerId);
          node.setAttribute("data-dragging", "");
          drag.current = {
            id: event.pointerId,
            t: performance.now(),
            x: event.clientX,
            velocity: 0,
          };
        }}
        onPointerMove={(event) => {
          const sample = drag.current;
          if (!sample || sample.id !== event.pointerId) return;
          const now = performance.now();
          const delta = sample.x - event.clientX;
          event.currentTarget.scrollLeft += delta;
          sample.velocity = delta / Math.max(5, now - sample.t);
          sample.t = now;
          sample.x = event.clientX;
        }}
        onPointerUp={(event) => end(event)}
        onPointerCancel={(event) => end(event, true)}
        onLostPointerCapture={(event) => end(event, true)}
      >
        {children}
      </div>
      <div className="strip-navigation">
        <button
          type="button"
          aria-label="Previous Dogathon photos"
          disabled={edges.start}
          onClick={() => step(-1)}
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Next Dogathon photos"
          disabled={edges.end}
          onClick={() => step(1)}
        >
          →
        </button>
      </div>
    </div>
  );
}
