"use client";
import { useEffect } from "react";

// Mount the GPU layer after layout and font settlement. The dot-name is HTML
// from the server, including when WebGL creation fails or motion is disabled.
export function SignalField() {
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let generation = 0;
    let release: (() => void) | undefined;
    let cancelWake: (() => void) | undefined;
    let idle: number | undefined;
    const schedule = () => {
      const version = ++generation;
      release?.();
      release = undefined;
      cancelWake?.();
      if (idle !== undefined) clearTimeout(idle);
      const nav = navigator as Navigator & {
        deviceMemory?: number;
        connection?: { saveData?: boolean };
      };
      if (
        media.matches ||
        document.documentElement.hasAttribute("data-still") ||
        nav.connection?.saveData
      )
        return;
      const coarse = matchMedia("(pointer:coarse)").matches;
      const name = document.querySelector<HTMLElement>("[data-field=name]");
      async function fallback() {
        if (!name || version !== generation) return;
        const { mountHeroFallback } = await import("./hero-field-fallback");
        if (version === generation) release = mountHeroFallback(name);
      }
      const load = async () => {
        cancelWake?.();
        await document.fonts.ready;
        if (version !== generation) return;
        if (
          (nav.hardwareConcurrency || 4) <= 2 ||
          (nav.deviceMemory ?? 8) <= 2
        ) {
          await fallback();
          return;
        }
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl2", {
          alpha: true,
          antialias: false,
          powerPreference: "low-power",
          premultipliedAlpha: true,
        });
        if (!gl || gl.getParameter(gl.MAX_TEXTURE_SIZE) < 4096) {
          gl?.getExtension("WEBGL_lose_context")?.loseContext();
          await fallback();
          return;
        }
        try {
          const { mountField } = await import("./field-renderer");
          if (version !== generation) {
            gl.getExtension("WEBGL_lose_context")?.loseContext();
            return;
          }
          const dispose = await mountField(
            canvas,
            gl,
            coarse || (nav.hardwareConcurrency || 4) < 6 ? 5000 : 16000,
          );
          if (version !== generation) {
            dispose();
            return;
          }
          function useFallback() {
            release?.();
            release = undefined;
            void fallback();
          }
          canvas.addEventListener("webglcontextlost", useFallback, {
            once: true,
          });
          release = () => {
            canvas.removeEventListener("webglcontextlost", useFallback);
            dispose();
          };
          if (gl.isContextLost()) useFallback();
        } catch {
          canvas.parentElement?.removeAttribute("data-field-active");
          canvas.remove();
          gl.getExtension("WEBGL_lose_context")?.loseContext();
          await fallback();
        }
      };
      function wake() {
        clearTimeout(idle);
        void load();
      }
      const events = ["pointerdown", "keydown", "scroll"];
      for (const event of events)
        window.addEventListener(event, wake, { passive: true, once: true });
      if (!coarse)
        name?.addEventListener("pointermove", wake, {
          passive: true,
          once: true,
        });
      cancelWake = () => {
        events.forEach((event) => window.removeEventListener(event, wake));
        name?.removeEventListener("pointermove", wake);
      };
      // Touch devices can keep the static hero until the first gesture.
      if (!coarse) idle = window.setTimeout(wake, 1100);
    };
    schedule();
    media.addEventListener("change", schedule);
    window.addEventListener("signal-motion", schedule);
    return () => {
      generation++;
      clearTimeout(idle);
      cancelWake?.();
      release?.();
      media.removeEventListener("change", schedule);
      window.removeEventListener("signal-motion", schedule);
    };
  }, []);
  return null;
}
