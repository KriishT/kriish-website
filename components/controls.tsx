"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Capture } from "./Capture";
import { Command } from "cmdk";
import { email, work, sections } from "@/content/site";

export function CopyEmail() {
  const [copied, set] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <button
      className="copy"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          set(true);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => set(false), 2200);
        } catch {
          location.href = "mailto:" + email;
        }
      }}
    >
      {copied ? "Copied ✓" : email}
      <svg
        aria-hidden="true"
        width="15"
        height="15"
        viewBox="0 0 18 18"
        fill="none"
        stroke="currentColor"
      >
        <rect x="6" y="6" width="9" height="9" rx="2" />
        <path d="M11 4V3H3v8h1" />
      </svg>
    </button>
  );
}
export function Clock() {
  const [time, set] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => set(f.format(new Date()));
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <span>
      Buffalo, NY <b>/</b> {time}
    </span>
  );
}
export function Header() {
  const router = useRouter();
  const [open, set] = useState(false);
  const [query, setQuery] = useState("");
  const dlg = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        set((v) => !v);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    if (open) dlg.current?.showModal();
    else {
      dlg.current?.close();
      setQuery("");
    }
  }, [open]);
  function action(fn: () => void) {
    set(false);
    fn();
  }
  function go(href: string) {
    action(() => {
      if (href.endsWith(".pdf")) location.href = href;
      else router.push(href);
    });
  }
  return (
    <>
      <header className="mast">
        <div className="wrap bar">
          <Link
            href="/"
            className="brand"
            aria-label="KT. SIGNAL — Kriish Tiwari home"
          >
            <strong>
              KT<span>.</span>
            </strong>
            <i /> SIGNAL
          </Link>
          <nav aria-label="Sections">
            {sections.map((s) => (
              <Link href={"/#" + s.toLowerCase()} key={s}>
                {s}
              </Link>
            ))}
          </nav>
          <div className="head-actions">
            <a href="/resume.pdf">Résumé ↗</a>
            <button
              aria-label="⌘ K — Open command menu"
              onClick={() => set(true)}
            >
              ⌘ K
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={dlg}
        aria-label="Command menu"
        onClose={() => set(false)}
        onClick={(e) => {
          if (e.target === dlg.current) set(false);
        }}
      >
        <Command label="Command menu">
          <Command.Input
            autoFocus
            value={query}
            onValueChange={setQuery}
            placeholder="Search sections, work, actions…"
          />
          <Command.List>
            <Command.Empty>No matches.</Command.Empty>
            {sections.map((s) => (
              <Command.Item key={s} onSelect={() => go("/#" + s.toLowerCase())}>
                {s}
              </Command.Item>
            ))}
            {work.map((w) => (
              <Command.Item
                key={w.slug}
                onSelect={() =>
                  go(w.href.startsWith("#") ? "/" + w.href : w.href)
                }
              >
                {w.name}
              </Command.Item>
            ))}
            <Command.Item
              onSelect={() =>
                action(() =>
                  setTimeout(
                    () => window.dispatchEvent(new Event("open-tangent")),
                    0,
                  ),
                )
              }
            >
              Park a thought with Tangent
            </Command.Item>
            <Command.Item onSelect={() => go("/resume.pdf")}>
              Open résumé
            </Command.Item>
            <Command.Item
              onSelect={() =>
                action(() => {
                  navigator.clipboard
                    .writeText(email)
                    .catch(() => (location.href = "mailto:" + email));
                })
              }
            >
              Copy email
            </Command.Item>
            <Command.Item
              onSelect={() =>
                action(() =>
                  document.documentElement.toggleAttribute("data-paper"),
                )
              }
            >
              Toggle theme
            </Command.Item>
            <Command.Item
              onSelect={() =>
                action(() => {
                  document.documentElement.toggleAttribute("data-still");
                  window.dispatchEvent(new Event("signal-motion"));
                })
              }
            >
              Toggle reduced motion
            </Command.Item>
          </Command.List>
          <div className="menu-help mono">
            ↑ ↓ navigate　 ↵ select　 esc close
          </div>
        </Command>
      </dialog>
      <Capture />
    </>
  );
}
// Lenis, ScrollTrigger and the demand-driven R3F renderer use GSAP's timestamp.
export function Runtime() {
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    async function init() {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] =
        await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = matchMedia("(prefers-reduced-motion: reduce)");
      let lenis: InstanceType<typeof Lenis> | undefined;
      function sync() {
        lenis?.destroy();
        lenis = undefined;
        if (
          !media.matches &&
          !document.documentElement.hasAttribute("data-still")
        ) {
          lenis = new Lenis({
            lerp: 0.1,
            anchors: true,
            prevent: (n) => !!n.closest("dialog,.strip"),
          });
          lenis.on("scroll", ScrollTrigger.update);
        }
      }
      const tick = (time: number) => {
        if (!document.hidden) lenis?.raf(time * 1000);
      };
      sync();
      gsap.ticker.add(tick);
      media.addEventListener("change", sync);
      window.addEventListener("signal-motion", sync);
      cleanup = () => {
        gsap.ticker.remove(tick);
        lenis?.destroy();
        media.removeEventListener("change", sync);
        window.removeEventListener("signal-motion", sync);
      };
    }
    void init();
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);
  return null;
}
