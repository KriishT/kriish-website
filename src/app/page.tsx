import Link from "next/link";
import Image from "next/image";
import studioWebsite from "@/src/assets/work/studio23-site.png";
import { headings, copy } from "@/content/site";
import { WorkIndex } from "@/components/WorkIndex";
import { ProjectMedia } from "@/components/ProjectMedia";
import { ReceiptParticles } from "@/components/ReceiptParticles";
import {
  identity,
  supportingRoles,
  leadership,
  highlights,
  work,
  archive,
  research,
  statusLabel,
  dogathon,
  building,
  experience,
  about,
  toolkit,
  social,
} from "@/content/site";
import { Clock, CopyEmail } from "@/components/controls";
import ReactionTest from "@/components/ReactionTest";
import { PhotoStrip, SectionMotion } from "@/components/SectionMotion";
import Contours from "@/components/Contours";
import "@/components/research.css";
import { PreviewVideo } from "@/components/PreviewVideo";
import { SignalField } from "@/components/SignalField";

const pictures = [
  [
    "pawmatch-third-place",
    "Team members beneath the third-place PawMatch slide at Dogathon SF",
    1280,
    853,
  ],
  [
    "dogathon-lounge-discussion",
    "Builders talking on sofas beside the windows at Dogathon SF",
    1067,
    706,
  ],
  [
    "dogathon-pitch",
    "A speaker presenting with a microphone at Dogathon SF",
    480,
    854,
  ],
] as const;
function Photo({ index }: { index: number }) {
  const [file, alt, width, height] = pictures[index];
  return (
    <picture>
      <source srcSet={"/media/hackathon/" + file + ".avif"} type="image/avif" />
      <img
        src={"/media/hackathon/" + file + ".webp"}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
      />
    </picture>
  );
}
function Channels() {
  return (
    <div
      className="channels"
      aria-label="Chat, email, SMS and voice route into a shared inbox"
    >
      <div>
        {["Chat", "Email", "SMS", "Voice"].map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <svg viewBox="0 0 200 75" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M25 0Q25 36 100 36V75 M75 0Q75 36 100 36 M125 0Q125 36 100 36 M175 0Q175 36 100 36"
          fill="none"
          stroke="currentColor"
        />
      </svg>
      <b>
        <i className="lamp" />
        Shared inbox
      </b>
    </div>
  );
}
function Heading({ label, title }: { label: string; title: string }) {
  return (
    <>
      <p className="eyebrow">
        <i />
        {label}
      </p>
      <h2>{title}</h2>
    </>
  );
}
export default function Home() {
  return (
    <main id="main">
      <SignalField />
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-meta mono">
            <span>
              <i className="lamp" /> {identity.place}
            </span>
            <span className="availability">{identity.status}</span>
          </div>
          <div className="nameplate">
            <h1 data-field="name">{identity.name}</h1>
            <span className="cross left" aria-hidden="true">
              +
            </span>
            <span className="cross right" aria-hidden="true">
              +
            </span>
          </div>
          <div className="hero-body">
            <div>
              <h2>{identity.title}</h2>
              <ul className="hero-roles" aria-label="Design and leadership">
                {supportingRoles.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href}>
                      {label}
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p>{identity.intro}</p>
              <div className="actions">
                <Link className="primary" href="#work">
                  See the work <span>↓</span>
                </Link>
                <CopyEmail />
              </div>
            </div>
            <aside
              className="hero-highlights"
              aria-label="Selected work highlights"
            >
              {highlights.map(({ value, label, project, href }) => (
                <Link
                  key={href}
                  href={href}
                  data-research-highlight={
                    href === "/work/impairmate" ? "" : undefined
                  }
                >
                  <strong>{value}</strong>
                  <span>
                    {label}
                    <small>{project}</small>
                  </span>
                  <span className="highlight-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              ))}
            </aside>
          </div>
        </div>
        <div className="wrap hero-foot mono">
          <Clock />
          <span className="shortcut">Ctrl / ⌘ + Shift + Space</span>
          <Link href="#proof">Scroll ↓</Link>
        </div>
      </section>
      <section className="wrap section" id="proof">
        <ReceiptParticles />
        <div className="proof-heading">
          <p className="eyebrow">
            <i />
            <span data-receipt-particles>
              <span data-particle-copy>{headings.proof.label}</span>
            </span>
          </p>
          <h2 data-receipt-particles>
            <span data-particle-copy>{headings.proof.title}</span>
          </h2>
          <div
            data-field="ambient"
            className="field-ambient"
            aria-hidden="true"
          />
        </div>
        <div className="bento">
          {[work[0], work[2], work[1], work[3]].map((w) => (
            <Link className={"receipt " + w.slug} key={w.slug} href={w.href}>
              <div className="card-top mono">
                <span data-receipt-particles>
                  <span data-particle-copy>{w.name}</span>
                </span>
                <span>↗</span>
              </div>
              <div className="metric" data-receipt-particles>
                <span data-particle-copy>{w.proof}</span>
              </div>
              <h3 data-receipt-particles>
                <span data-particle-copy>{w.caption}</span>
              </h3>
              <p>
                {w.detail} {w.slug === "impairmate" ? statusLabel() + "." : ""}
              </p>
              {w.slug === "studio23labs" ? (
                <Channels />
              ) : w.slug === "impairmate" ? (
                <ProjectMedia slug={w.slug} />
              ) : w.slug === "pawmatch" ? (
                <Photo index={0} />
              ) : w.slug === "tangent" ? (
                <PreviewVideo />
              ) : null}
            </Link>
          ))}
        </div>
      </section>
      <section className="wrap section" id="work">
        <Heading {...headings.project} />
        <WorkIndex />
        <h3 className="archive-title">Also built</h3>
        <div className="archive">
          {archive.map(([n, url, repo]) => (
            <div key={n}>
              <Link href={url}>{n} ↗</Link>
              <Link
                className="mono"
                href={"https://github.com/KriishT/" + repo}
              >
                GitHub ↗
              </Link>
            </div>
          ))}
        </div>
      </section>
      <section id="research" className="paper">
        <SectionMotion />
        <div className="wrap section">
          <Heading label={copy.researchKicker} title={research.title} />
          <p className="byline">{copy.affiliation}</p>
          <div className="paper-cols">
            <p>{research.copy}</p>
            <p>{research.collaboration}</p>
          </div>
          <p className="dataset-note">{copy.dataset}</p>
          <div className="paper-note mono">ACMT 2027　/　{statusLabel()}</div>
          <div className="test-preview">
            <div>
              <p className="eyebrow">{copy.game.label}</p>
              <h3>{copy.game.title}</h3>
              <p>{copy.game.instructions}</p>
              <small>{copy.game.footnote}</small>
            </div>
            <ReactionTest />
          </div>
        </div>
      </section>
      <section id="dogathon" className="wrap section">
        <Heading {...headings.dogathon} />
        <div className="stats">
          {dogathon.stats.map(([n, s]) => (
            <div key={s}>
              <strong>{n}</strong>
              <span className="mono">{s}</span>
            </div>
          ))}
        </div>
        <PhotoStrip>
          {[0, 1, 2].map((i) => (
            <Photo key={i} index={i} />
          ))}
        </PhotoStrip>
        <div className="columns">
          {dogathon.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <h3>How it works</h3>
        <ol className="pipeline">
          {dogathon.pipeline.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <p>{copy.challenge}</p>
        <div className="links">
          {dogathon.links.map(([n, url]) => (
            <Link key={n} href={url}>
              {n} ↗
            </Link>
          ))}
        </div>
      </section>
      <section className="wrap section" id="building">
        <Heading {...headings.building} />
        <div className="build-grid">
          {building.map(([s, n, p]) => (
            <article key={n}>
              {n === building[0][1] && <Contours />}
              <span className="mono">
                <i className="lamp" />
                {s}
              </span>
              <h3>{n}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap section" id="experience">
        <Heading {...headings.timeline} />
        <aside
          className="leadership"
          id="project-leadership"
          aria-labelledby="leadership-title"
        >
          <h3 id="leadership-title">{leadership.title}</h3>
          <div className="leadership-examples">
            {leadership.examples.map((example) => (
              <article key={example.title}>
                <p className="mono">{example.context}</p>
                <h4>{example.title}</h4>
                <p>{example.detail}</p>
                <ul className="leadership-links">
                  {example.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>
                        {link.label} <span aria-hidden="true">↗</span>
                      </Link>
                      {"detail" in link && <p>{link.detail}</p>}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </aside>
        {experience.map(
          ({ id, org, role, period, location, points, links }) => (
            <details key={id} name="experience">
              <summary>
                <strong>{org}</strong>
                <span>{role}</span>
                <small className="mono">{period}</small>
              </summary>
              <div
                className={
                  id === "studio23labs"
                    ? "experience-panel with-image"
                    : "experience-panel"
                }
              >
                <div>
                  <span className="mono experience-location">{location}</span>
                  <ul>
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {links.length > 0 && (
                    <div className="links">
                      {links.map(({ label, href }) => (
                        <Link key={href} href={href}>
                          {label} ↗
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                {id === "studio23labs" && (
                  <figure className="experience-image">
                    <Image
                      src={studioWebsite}
                      alt="Studio23labs’ public homepage showing Studio Navigator’s employee onboarding workflow"
                      sizes="(max-width: 760px) 90vw, 32vw"
                    />
                    <figcaption>Studio23labs’ public website</figcaption>
                  </figure>
                )}
              </div>
            </details>
          ),
        )}
      </section>
      <section className="wrap section" id="about">
        <Heading {...headings.about} />
        <div className="about-intro">
          <p className="lead">{about}</p>
          <p>{copy.honours}</p>
        </div>
        <h3 className="skills-heading">Skills & tools</h3>
        <dl className="toolkit">
          {toolkit.map(([s, t]) => (
            <div key={s}>
              <dt>{s}</dt>
              <dd>{t}</dd>
            </div>
          ))}
        </dl>
      </section>
      <footer id="contact">
        <div className="wrap section">
          <div className="contact-body">
            <Heading {...headings.contact} />
            <CopyEmail />
            <div className="links">
              {social.map(([n, url], i) => (
                <Link href={url} key={n} data-glyph={["in", "{ }", "CV"][i]}>
                  {n} ↗
                </Link>
              ))}
            </div>
            <div
              className="field-glyph"
              data-field="glyph"
              aria-hidden="true"
            />
          </div>
          <div className="colophon mono">
            <span>© 2026 Kriish Tiwari</span>
            <span>Geist / Geist Mono / Newsreader</span>
            <span>Next.js · Three.js · GSAP</span>
            <Clock />
            <Link href="https://github.com/KriishT/kriish-website">
              View source ↗
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
