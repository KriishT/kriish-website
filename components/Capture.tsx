"use client";
import { useEffect, useRef, useState } from "react";
type Note = { text: string; context: string };
export function Capture() {
  const [open, setOpen] = useState(false);
  const [thought, setThought] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const previous = useRef<HTMLElement | null>(null);
  useEffect(() => {
    function show() {
      previous.current = document.activeElement as HTMLElement;
      setOpen(true);
    }
    function key(e: KeyboardEvent) {
      if (e.code === "Space" && e.shiftKey && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        show();
      }
    }
    window.addEventListener("keydown", key);
    window.addEventListener("open-tangent", show);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("open-tangent", show);
    };
  }, []);
  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);
  function close() {
    setOpen(false);
    previous.current?.focus();
  }
  if (!open) return null;
  return (
    <aside
      className="capture"
      aria-label="Tangent thought capture"
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <div className="card-top mono">
        <span>
          <i className="lamp" />
          Tangent
        </span>
        <button onClick={close} aria-label="Close Tangent">
          ×
        </button>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!thought.trim()) return;
          const section =
            Array.from(
              document.querySelectorAll("main section[id],main footer[id]"),
            )
              .filter(
                (el) => el.getBoundingClientRect().top < innerHeight * 0.5,
              )
              .at(-1)?.id ??
            (location.pathname === "/"
              ? "Home"
              : document.querySelector("h1")?.textContent);
          const time = new Date().toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit",
          });
          setNotes((items) => [
            {
              text: thought.trim(),
              context:
                "Parked · kriisht.vercel.app → " + section + " · " + time,
            },
            ...items,
          ]);
          setThought("");
        }}
      >
        <label htmlFor="thought">Park a thought</label>
        <input
          id="thought"
          ref={input}
          value={thought}
          onChange={(e) => setThought(e.target.value)}
          placeholder="What’s on your mind?"
        />
        <button type="submit">Park ↵</button>
      </form>
      <ul aria-live="polite">
        {notes.map((note, index) => (
          <li key={index}>
            {note.text}
            <small>{note.context}</small>
          </li>
        ))}
      </ul>
      <a href="https://usetangent.vercel.app">
        This is Tangent. The real one lives on your desktop ↗
      </a>
    </aside>
  );
}
