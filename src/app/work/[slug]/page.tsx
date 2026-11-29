import Link from "next/link";
import { notFound } from "next/navigation";
import * as tangent from "@/src/content/work/tangent.mdx";
import * as trailmap from "@/src/content/work/trailmap.mdx";
import * as loophole from "@/src/content/work/loophole.mdx";
import * as dart from "@/src/content/work/dart-academy.mdx";
import * as studio from "@/src/content/work/studio23labs.mdx";
import * as impairmate from "@/src/content/work/impairmate.mdx";
import * as pawmatch from "@/src/content/work/pawmatch.mdx";
import { ProjectMedia } from "@/components/ProjectMedia";
import { CaseTransitions } from "@/components/CaseTransitions";
import { NextProject } from "@/components/NextProject";
import { work, statusLabel } from "@/content/site";
const studies = {
  studio23labs: studio,
  impairmate,
  pawmatch,
  tangent,
  trailmap,
  loophole,
  "dart-academy": dart,
};
type Props = { params: Promise<{ slug: string }> };
function study(slug: string) {
  if (!Object.hasOwn(studies, slug)) notFound();
  return studies[slug as keyof typeof studies];
}
export function generateStaticParams() {
  return Object.keys(studies).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const data = study(slug).frontmatter;
  return {
    title: data.title + " · Kriish Tiwari",
    description: data.summary,
    openGraph: {
      title: data.title + " · Kriish Tiwari",
      description: data.summary,
      type: "article",
      url: "/work/" + slug,
    },
    alternates: { canonical: "/work/" + slug },
  };
}
export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const { default: Body, frontmatter: data } = study(slug);
  const index = work.findIndex((w) => w.slug === slug);
  const project = work[index];
  const next = work[(index + 1) % work.length];
  return (
    <main className="case wrap" id="main" data-case={slug}>
      <CaseTransitions />
      <div className="case-top mono">
        <Link href="/#work">← Selected work</Link>
        <span>
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(work.length).padStart(2, "0")}
        </span>
      </div>
      <h1 className="case-heading">{data.title}</h1>
      <p className="lead">{data.summary}</p>
      <div className="case-surface">
        <ProjectMedia slug={slug} cover />
      </div>
      <div className="case-layout">
        <dl>
          <div>
            <dt className="mono">Role</dt>
            <dd>{data.role}</dd>
          </div>
          <div>
            <dt className="mono">Timeline</dt>
            <dd>{data.when || project.when}</dd>
          </div>
          {data.team && (
            <div>
              <dt className="mono">Team</dt>
              <dd>{data.team}</dd>
            </div>
          )}
          {slug === "impairmate" && (
            <div>
              <dt className="mono">ACMT 2027</dt>
              <dd>{statusLabel()}</dd>
            </div>
          )}
        </dl>
        <article>
          <Body />
        </article>
      </div>
      <div className="case-finish">
        <h2 className="mono">Stack</h2>
        <p>{data.stack.join(" · ")}</p>
        <div className="links">
          {data.links.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>
      <NextProject href={next.href} name={next.name} />
    </main>
  );
}
