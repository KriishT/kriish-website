"use client";

import { useEffect, useLayoutEffect, useReducer, useRef } from "react";

type Side = "left" | "right";
type Phase = "idle" | "waiting" | "cue" | "paused" | "done";
type State = {
  phase: Phase;
  side: Side;
  samples: number[];
  sequence: number;
  message: string;
};
type Action =
  | { type: "start" | "pause" | "resume" }
  | { type: "cue"; side: Side; sequence: number }
  | { type: "respond"; side: Side; elapsed: number };

const trials = 8;
const initial: State = {
  phase: "idle",
  side: "left",
  samples: [],
  sequence: 0,
  message: "Use ← and → or tap the matching side.",
};

function reduce(state: State, action: Action): State {
  const waiting = { phase: "waiting" as const, sequence: state.sequence + 1 };
  switch (action.type) {
    case "start":
      return { ...initial, ...waiting, message: "Wait for an arrow." };
    case "pause":
      return state.phase === "waiting" || state.phase === "cue"
        ? {
            ...state,
            phase: "paused",
            message: "Paused. Resume when you’re ready.",
          }
        : state;
    case "resume":
      return { ...state, ...waiting, message: "Wait for an arrow." };
    case "cue":
      if (state.phase !== "waiting" || action.sequence !== state.sequence)
        return state;
      return {
        ...state,
        phase: "cue",
        side: action.side,
        message: action.side === "left" ? "Left." : "Right.",
      };
    case "respond": {
      if (state.phase === "waiting")
        return {
          ...state,
          ...waiting,
          message: "Too soon! Wait for the arrow.",
        };
      if (state.phase !== "cue") return state;
      if (action.side !== state.side)
        return {
          ...state,
          ...waiting,
          message: "Other side. Try this trial again.",
        };
      const samples = [...state.samples, action.elapsed];
      return {
        ...state,
        ...waiting,
        samples,
        phase: samples.length === trials ? "done" : "waiting",
        message:
          samples.length === trials
            ? "That’s one of nine. ImpairMate runs the full battery on a phone."
            : action.elapsed + " ms. Wait for the next arrow.",
      };
    }
  }
}

export default function ReactionTest() {
  const [state, dispatch] = useReducer(reduce, initial);
  const cueTime = useRef(0);
  const panel = useRef<HTMLDivElement>(null);
  const active = state.phase === "waiting" || state.phase === "cue";
  const done = state.phase === "done";
  const count = state.samples.length;
  const ceiling = Math.max(
    500,
    Math.ceil(Math.max(0, ...state.samples) / 250) * 250,
  );
  const mean =
    state.samples.reduce((total, value) => total + value, 0) / (count || 1);
  const deviation = Math.sqrt(
    state.samples.reduce((total, value) => total + (value - mean) ** 2, 0) /
      (count || 1),
  );

  useEffect(() => {
    if (state.phase !== "waiting") return;
    const timer = window.setTimeout(
      () => {
        dispatch({
          type: "cue",
          sequence: state.sequence,
          side: Math.random() < 0.5 ? "left" : "right",
        });
      },
      700 + Math.random() * 1250,
    );
    return () => window.clearTimeout(timer);
  }, [state.phase, state.sequence]);
  useLayoutEffect(() => {
    if (state.phase === "cue") cueTime.current = performance.now();
  }, [state.phase, state.sequence]);
  useEffect(() => {
    const hide = () => {
      if (document.hidden) dispatch({ type: "pause" });
    };
    document.addEventListener("visibilitychange", hide);
    return () => document.removeEventListener("visibilitychange", hide);
  }, []);
  useEffect(() => {
    window.dispatchEvent(new Event("signal-plot"));
  }, [state.samples]);
  function respond(side: Side) {
    dispatch({
      type: "respond",
      side,
      elapsed: Math.max(1, Math.round(performance.now() - cueTime.current)),
    });
  }
  return (
    <div
      className="reaction-instrument"
      ref={panel}
      role="group"
      aria-label="Choice reaction test"
      tabIndex={-1}
      onBlur={(event) => {
        if (
          active &&
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          dispatch({ type: "pause" });
      }}
      onKeyDown={(event) => {
        if (!active || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          if (!event.repeat)
            respond(event.key === "ArrowLeft" ? "left" : "right");
        }
      }}
    >
      <div className="reaction-rail mono">
        <span>Choice reaction</span>
        <span>
          {done
            ? "Complete"
            : active || state.phase === "paused"
              ? "Trial " + (count + 1) + " / " + trials
              : "8 trials"}
        </span>
      </div>
      <div className="reaction-targets">
        {(["left", "right"] as const).map((side) => {
          const shown = state.phase === "cue" && state.side === side;
          return (
            <button
              key={side}
              type="button"
              aria-label={"Respond " + side}
              disabled={!active}
              data-cue={shown}
              onClick={() => respond(side)}
            >
              <span aria-hidden="true">
                {shown ? (side === "left" ? "←" : "→") : "·"}
              </span>
              <small className="mono">{side}</small>
            </button>
          );
        })}
      </div>
      <p
        className="reaction-status"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {state.message}
      </p>
      <button
        type="button"
        className="reaction-action"
        onClick={() => {
          if (active) dispatch({ type: "pause" });
          else {
            panel.current?.focus({ preventScroll: true });
            dispatch({ type: state.phase === "paused" ? "resume" : "start" });
          }
        }}
      >
        {active
          ? "Pause"
          : done
            ? "Try again"
            : state.phase === "paused"
              ? "Resume"
              : "Start test"}
      </button>
      <figure
        className="reaction-chart"
        aria-label="Your reaction times by trial"
      >
        <figcaption className="reaction-rail mono">
          <span>Your reaction times</span>
          <span>0–{ceiling} ms</span>
        </figcaption>
        <div
          className="reaction-plot"
          data-field="plot"
          data-values={JSON.stringify(state.samples)}
        >
          <svg
            viewBox="0 0 320 80"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {state.samples.map((ms, index) => (
              <circle
                key={index}
                cx={((index + 0.5) / trials) * 320}
                cy={Math.max(4, Math.min(76, 80 - (ms / ceiling) * 80))}
                r="2.6"
              />
            ))}
          </svg>
        </div>
        {count > 0 && (
          <ol className="sr-only">
            {state.samples.map((ms, index) => (
              <li key={index}>
                Trial {index + 1}, {ms} milliseconds
              </li>
            ))}
          </ol>
        )}
      </figure>
      {done && (
        <dl className="reaction-result" aria-label="Your session results">
          <div>
            <dt>Mean</dt>
            <dd>{Math.round(mean)} ms</dd>
          </div>
          <div>
            <dt>Variability (SD)</dt>
            <dd>{Math.round(deviation)} ms</dd>
          </div>
        </dl>
      )}
    </div>
  );
}
