"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { work } from "@/content/site";
import { ProjectMedia } from "./ProjectMedia";
import { CaseTransitions } from "./CaseTransitions";

export function WorkIndex() {
  const [active, setActive] = useState(work[0]);
  const stage = useRef<HTMLDivElement>(null);
  const animation = useRef<SVGAnimateElement>(null);
  function select(project: typeof active) {
    if (project === active) return;
    setActive(project);
    if (
      !matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !document.documentElement.hasAttribute("data-still")
    ) {
      stage.current?.animate(
        [
          { opacity: 0.38, transform: "translateY(5px)",filter:"url(#project-displace)" },
          { opacity: 1, transform: "translateY(0)",filter:"url(#project-displace)" },
        ],
        { duration: 300, easing: "cubic-bezier(.16,1,.3,1)" },
      );
      animation.current?.beginElement();
    }
  }
  return (
    <div className="project-index">
      <CaseTransitions />
      <div className="index-rows">
        {work.map((project, i) => (
          <Link
            key={project.slug}
            id={project.slug}
            href={project.href}
            data-current={active.slug === project.slug}
            onPointerEnter={() => select(project)}
            onFocus={() => select(project)}
            className="project-row"
          >
            <span className="mono project-no">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="project-row-body">
              <h3>{project.name}</h3>
              <p>{project.hook}</p>
              <small className="mono">
                {project.role} · {project.tech}
              </small>
            </div>
            <span className="mono project-year">{project.when}</span>
            <span className="project-arrow" aria-hidden="true">
              ↗
            </span>
            <div className="mobile-project" data-project-media={project.slug}>
              <ProjectMedia slug={project.slug} />
            </div>
          </Link>
        ))}
      </div>
      <aside className="project-monitor">
        <div className="monitor-head mono">
          <span>
            <i className="lamp" />
            Project preview
          </span>
          <span>{String(work.indexOf(active) + 1).padStart(2, "0")} / 07</span>
        </div>
        <div className="monitor-window" data-project-media={active.slug}>
          <div ref={stage} className="monitor-screen">
            <ProjectMedia slug={active.slug} />
          </div>
        </div>
        <div className="monitor-foot">
          <Link href={active.href}>{active.name} ↗</Link>
          <span className="mono">{active.when}</span>
        </div>
      </aside>
      <svg width="0" height="0" className="filter-def" aria-hidden="true">
        <defs>
          <filter
            id="project-displace"
            x="-5%"
            y="-5%"
            width="110%"
            height="110%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".012 .055"
              numOctaves="1"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            >
              <animate
                ref={animation}
                attributeName="scale"
                values="0;22;0"
                dur=".3s"
                begin="indefinite"
                fill="remove"
              />
            </feDisplacementMap>
          </filter>
        </defs>
      </svg>
    </div>
  );
}
