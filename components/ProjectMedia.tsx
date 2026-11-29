import Image from "next/image";
import trailmap from "@/src/assets/work/trailmap-sheet.png";
import loophole from "@/src/assets/work/loophole-studio.png";
import dart from "@/src/assets/work/dart-browse.png";
import { PreviewVideo } from "./PreviewVideo";
import "./work.css";

export function ChannelDiagram() {
  return (
    <div
      className="signal-routing"
      aria-label="Chat, email, SMS and voice feed a shared real-time inbox for role-based assignment"
    >
      <div className="routing-channels">
        {["Chat", "Email", "SMS", "Voice"].map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <svg aria-hidden="true" viewBox="0 0 400 80" preserveAspectRatio="none">
        {[50, 150, 250, 350].map((x, i) => {
          const path =
            "M" +
            x +
            " 0 V18 Q" +
            x +
            " 36 " +
            (x < 200 ? x + 18 : x - 18) +
            " 36 H" +
            (x < 200 ? 182 : 218) +
            " Q200 36 200 54 V80";
          return (
            <g key={x}>
              <path d={path} />
              <path
                className="packet"
                d={path}
                pathLength="100"
                style={{ animationDelay: i * -0.6 + "s" }}
              />
            </g>
          );
        })}
      </svg>
      <strong>
        <i />
        Shared inbox
      </strong>
      <span className="routing-exit" />
      <small>Role-based assignment</small>
    </div>
  );
}
export function ProjectMedia({
  slug,
  cover = false,
}: {
  slug: string;
  cover?: boolean;
}) {
  const sizes = cover
    ? "(max-width: 760px) 92vw, 90vw"
    : "(max-width: 760px) 90vw, 34vw";
  let media;
  if (slug === "studio23labs") media = <ChannelDiagram />;
  else if (slug === "impairmate")
    media = (
      <div className="reaction-render">
        <div className="mono">
          ImpairMate <span>Choice reaction</span>
        </div>
        <div className="stimulus-demo">
          <b>←</b>
          <b>→</b>
        </div>
        <small>Tap the matching side</small>
      </div>
    );
  else if (slug === "pawmatch" && cover)
    media = (
      <picture>
        <source
          type="image/avif"
          srcSet="/media/hackathon/dogathon-lounge-640.avif 640w, /media/hackathon/dogathon-lounge-discussion.avif 1067w"
          sizes="(max-width: 760px) min(92vw, 320px), 90vw"
        />
        <img
          src="/media/hackathon/dogathon-lounge-discussion.webp"
          srcSet="/media/hackathon/dogathon-lounge-640.webp 640w, /media/hackathon/dogathon-lounge-discussion.webp 1067w"
          sizes="(max-width: 760px) min(92vw, 320px), 90vw"
          alt="Builders discussing their projects on sofas at Dogathon SF"
          width={1067}
          height={706}
          fetchPriority="high"
        />
      </picture>
    );
  else if (slug === "pawmatch")
    media = (
      <Image
        src="/media/hackathon/pawmatch-third-place.webp"
        alt="PawMatch beneath the third-place projection at Dogathon SF"
        width={1280}
        height={853}
        sizes={sizes}
      />
    );
  else if (slug === "tangent") media = <PreviewVideo />;
  else {
    const shots: Record<string, [typeof trailmap, string]> = {
      trailmap: [trailmap, "Trailmap architecture survey sheet"],
      loophole: [loophole, "LOOPHOLE motion-poster studio"],
      "dart-academy": [dart, "DART Academy course browsing interface"],
    };
    const image = shots[slug];
    if (!image) return null;
    media = (
      <Image
        src={image[0]}
        alt={image[1]}
        sizes={sizes}
        loading={cover ? "eager" : "lazy"}
        fetchPriority={cover ? "high" : "auto"}
      />
    );
  }
  return (
    <div
      className={
        "project-media media-" + slug + (cover ? " project-cover" : "")
      }
    >
      {media}
    </div>
  );
}
