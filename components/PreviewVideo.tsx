"use client";
import { useRef, useEffect } from "react";
export function PreviewVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let visible = false;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (
        visible &&
        !document.hidden &&
        !motion.matches &&
        !document.documentElement.hasAttribute("data-still")
      )
        void video.play().catch(() => {});
      else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    window.addEventListener("signal-motion", sync);
    return () => {
      observer.disconnect();
      video.pause();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      window.removeEventListener("signal-motion", sync);
    };
  }, []);
  return (
    <video
      ref={ref}
      preload="none"
      muted
      playsInline
      loop
      poster="/media/tangent/poster.webp"
      aria-label="Tangent capturing a thought on the desktop"
    >
      <source src="/media/tangent/preview.mp4" type="video/mp4" />
    </video>
  );
}
