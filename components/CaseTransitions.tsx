"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

let navigating = false;
export function CaseTransitions() {
  const router = useRouter();
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (
        navigating ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const a = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!a || a.target || a.download) return;
      const url = new URL(a.href);
      if (
        url.origin !== location.origin ||
        url.pathname === location.pathname ||
        !/^\/work\/[^/]+\/?$/.test(url.pathname)
      )
        return;
      if (
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.hasAttribute("data-still")
      )
        return;
      event.preventDefault();
      event.stopPropagation();
      navigating = true;
      const slug = url.pathname.split("/").filter(Boolean).pop();
      const candidates = document.querySelectorAll<HTMLElement>(
        '[data-project-media="' + slug + '"]',
      );
      const origin = a.closest<HTMLElement>(".receipt")?.querySelector<HTMLElement>("picture,video,.channels,.metric") ?? Array.from(candidates).find(
        (el) => { const box=el.getBoundingClientRect();return box.width > 0 && box.bottom>0 && box.top<innerHeight; },
      );
      if (origin) origin.style.viewTransitionName = "project-surface";
      const swap = () =>
        new Promise<void>((resolve) => {
          let timer: number;
          const done = () => {
            watch.disconnect();
            clearTimeout(timer);
            window.scrollTo({ top: 0, behavior: "instant" });
            resolve();
          };
          const watch = new MutationObserver(() => {
            if (document.querySelector('[data-case="' + slug + '"]')) done();
          });
          watch.observe(document.body, { childList: true, subtree: true });
          timer = window.setTimeout(done, 2800);
          router.push(url.pathname, { scroll: false });
        });
      async function navigate() {
        let curtain: HTMLDivElement | undefined;
        try {
          if (document.startViewTransition) {
            await document.startViewTransition(swap).finished;
          } else {
            const { gsap } = await import("gsap");
            curtain = document.createElement("div");
            curtain.className = "work-curtain";
            document.body.append(curtain);
            await gsap.fromTo(
              curtain,
              { scaleY: 0, transformOrigin: "bottom" },
              { scaleY: 1, duration: 0.3, ease: "expo.inOut" },
            );
            await swap();
            await gsap.to(curtain, {
              scaleY: 0,
              transformOrigin: "top",
              duration: 0.3,
              ease: "expo.inOut",
            });
          }
        } catch {
          if (location.pathname !== url.pathname) router.push(url.pathname);
        } finally {
          curtain?.remove();
          if (origin) origin.style.viewTransitionName = "";
          navigating = false;
        }
      }
      void navigate();
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);
  return null;
}
