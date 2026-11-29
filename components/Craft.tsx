"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { gsap } from "gsap";
const sequence = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];
export function Craft() {
  const path = usePathname();
  useEffect(() => {
    const controller = new AbortController(),
      opts = { signal: controller.signal };
    const doc = document.documentElement;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const dot = document.createElement("div");
    dot.className = "signal-cursor";
    dot.ariaHidden = "true";
    document.body.append(dot);
    let index = 0,
      arcade: ReturnType<typeof setTimeout>,
      tabTimer: ReturnType<typeof setInterval> | undefined,
      title = document.title,
      hot: HTMLElement | null = null,
      ctx: ReturnType<typeof gsap.context> | undefined;
    const still = () => media.matches || doc.hasAttribute("data-still");
    const fine = matchMedia("(pointer:fine)").matches;
    let px = 0,
      py = 0,
      frame = 0;
    function clearHot() {
      hot?.style.removeProperty("translate");
      hot = null;
      dot.removeAttribute("data-label");
    }
    function pointer(e: PointerEvent) {
      if (!fine || still()) return;
      const el = e.target instanceof Element ? e.target : null;
      if (
        !el ||
        el.closest("input,textarea,[contenteditable],dialog,.capture")
      ) {
        dot.hidden = true;
        clearHot();
        return;
      }
      dot.hidden = false;
      px = e.clientX;
      py = e.clientY;
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          dot.style.transform =
            "translate3d(" + px + "px," + py + "px,0) translate(-50%,-50%)";
        });
      const link = el.closest<HTMLElement>("a,button,.strip,summary");
      if (hot !== link) clearHot();
      hot = link;
      const label = link?.matches(".strip")
        ? "Drag"
        : link?.matches(".copy")
          ? "Copy"
          : link?.closest(".game,.reaction-game")
            ? "Play"
            : link?.closest(".receipt,.work-row,.next-project")
              ? "View"
              : "";
      if (label) {
        dot.dataset.label = label;
      } else dot.removeAttribute("data-label");
      if (link?.matches(".primary,.head-actions button")) {
        const r = link.getBoundingClientRect();
        link.style.translate =
          Math.max(-6, Math.min(6, (px - r.left - r.width / 2) * 0.12)) +
          "px " +
          Math.max(-6, Math.min(6, (py - r.top - r.height / 2) * 0.15)) +
          "px";
      }
    }
    function keyboard(e: KeyboardEvent) {
      dot.hidden = true;
      clearHot();
      if (
        e.target instanceof Element &&
        e.target.closest("input,textarea,[contenteditable]")
      )
        return;
      index =
        e.key === sequence[index] ? index + 1 : e.key === sequence[0] ? 1 : 0;
      if (index === sequence.length) {
        index = 0;
        doc.setAttribute("data-arcade", "");
        clearTimeout(arcade);
        arcade = setTimeout(() => doc.removeAttribute("data-arcade"), 10000);
      }
    }
    const icon = document.querySelector<HTMLLinkElement>(
      'link[rel="icon"][href*="favicon.svg"]',
    );
    const initialIcon = icon?.href;
    function visibility() {
      clearInterval(tabTimer);
      if (document.hidden) {
        title = document.title.replace(/^● /, "");
        document.title = "● " + title;
        let lit = false;
        if (!still() && icon)
          tabTimer = setInterval(() => {
            lit = !lit;
            icon.href = lit ? "/favicon-glow.svg" : "/favicon.svg";
          }, 1200);
      } else {
        if (document.title.startsWith("● ")) document.title = title;
        if (icon && initialIcon) icon.href = initialIcon;
      }
    }
    document.addEventListener("visibilitychange", visibility, opts);
    document.addEventListener("pointermove", pointer, opts);
    document.addEventListener("keydown", keyboard, opts);
    document.addEventListener(
      "pointerout",
      (e) => {
        if (!e.relatedTarget) {
          dot.hidden = true;
          clearHot();
        }
      },
      opts,
    );
    dot.hidden = true;
    let observer: IntersectionObserver | undefined;
    let version = 0;
    const resets = new Set<() => void>();
    async function motion() {
      const run = ++version;
      observer?.disconnect();
      ctx?.revert();
      for (const reset of resets) reset();
      resets.clear();
      if (still()) {
        dot.hidden = true;
        clearHot();
        return;
      }
      const [{ gsap }, { SplitText }] = await Promise.all([
        import("gsap"),
        import("gsap/SplitText"),
      ]);
      if (run !== version || controller.signal.aborted) return;
      gsap.registerPlugin(SplitText);
      ctx = gsap.context(() => {});
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) return;
            observer?.unobserve(target);
            ctx?.add(() => {
              if (target.matches(".stats strong")) {
                const text = target.textContent || "",
                  number = Number(text.match(/[0-9]+/)?.[0]);
                if (!number) return;
                const state = { n: 0 };
                resets.add(() => {
                  target.textContent = text;
                });
                gsap.to(state, {
                  n: number,
                  duration: 0.9,
                  ease: "expo.out",
                  onUpdate: () => {
                    target.textContent = text.replace(
                      /[0-9]+/,
                      String(Math.round(state.n)),
                    );
                  },
                  onComplete: () => {
                    target.textContent = text;
                  },
                });
              } else if (target.matches(".eyebrow")) {
                const el = target as HTMLElement;
                const original = el.textContent || "";
                el.dataset.scramble = original;
                let step = 0;
                const chars = "01·/+";
                gsap.to(
                  { v: 0 },
                  {
                    v: 1,
                    duration: 0.3,
                    onUpdate: () => {
                      step++;
                      el.dataset.scramble = Array.from(original)
                        .map((ch, i) =>
                          i < step * 2 || ch === " "
                            ? ch
                            : chars[(i + step) % chars.length],
                        )
                        .join("");
                    },
                    onComplete: () => el.removeAttribute("data-scramble"),
                  },
                );
                resets.add(() => el.removeAttribute("data-scramble"));
              } else {
                const split = new SplitText(target, {
                  type: "lines",
                  aria: "auto",
                });
                resets.add(() => split.revert());
                gsap.from(split.lines, {
                  yPercent: 14,
                  opacity: 0.3,
                  duration: 0.6,
                  ease: "expo.out",
                  stagger: 0.04,
                  onComplete: () => split.revert(),
                });
              }
            });
          });
        },
        { rootMargin: "0px 0px -18% 0px" },
      );
      document
        .querySelectorAll(
          ".stats strong,.section>.eyebrow,.columns>p,.paper-cols>p",
        )
        .forEach((el) => observer?.observe(el));
    }
    void motion();
    window.addEventListener("signal-motion", motion, opts);
    media.addEventListener("change", motion, opts);
    return () => {
      controller.abort();
      version++;
      clearTimeout(arcade);
      clearInterval(tabTimer);
      cancelAnimationFrame(frame);
      observer?.disconnect();
      ctx?.revert();
      for (const reset of resets) reset();
      clearHot();
      dot.remove();
      doc.removeAttribute("data-arcade");
      if (icon && initialIcon) icon.href = initialIcon;
      if (document.title.startsWith("● ")) document.title = title;
    };
  }, [path]);
  return null;
}
