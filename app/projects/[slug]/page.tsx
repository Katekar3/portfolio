import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { projects, type Project } from "@/data/projects";
import { getProject } from "@/lib/projects";
import { byTimeline } from "@/lib/order";
import { btnOutline, container } from "@/lib/ui";
import { Meta, Stat, TechBadges } from "@/components/ProjectCard";
import AnimatedFlow from "@/components/AnimatedFlow";
import GrowthStrip from "@/components/GrowthStrip";
import SafetyLadder from "@/components/SafetyLadder";
import Screenshots from "@/components/Screenshots";
import ScreenshotsScroll from "@/components/ScreenshotsScroll";

type Props = { params: Promise<{ slug: string }> };

// Skips Next's dev-time "instant navigation" check. Safe here: generateStaticParams
// pre-builds every project page, so nothing is blocking for visitors.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return { title: p ? `${p.title} | Yashmit Katekar` : "Project not found" };
}

// Heading on the left, content on the right (stacked on phone)
function Section({ title, accent, children }: { title: string; accent: string; children: ReactNode }) {
  return (
    <section className="rise grid gap-4 border-t border-border py-10 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10">
      <h2 className="font-heading text-2xl font-bold tracking-tight">
        <span aria-hidden className="mb-3 block h-1 w-8 rounded-full" style={{ background: accent }} />
        {title}
      </h2>
      <div className="leading-relaxed text-foreground/80">{children}</div>
    </section>
  );
}

function NavCard({ p, label, right }: { p: Project; label: string; right?: boolean }) {
  return (
    <Link
      href={`/projects/${p.slug}`}
      data-cursor="View"
      className={`rounded-3xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-[var(--accent)] ${
        right ? "sm:col-start-2 sm:text-right" : ""
      }`}
      style={{ "--accent": p.accent } as CSSProperties}
    >
      <div className="font-mono text-xs text-muted">{label}</div>
      <div className="mt-2 font-heading text-2xl font-bold">{p.title}</div>
    </Link>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const order = byTimeline(projects); // in-progress always last
  const idx = order.findIndex((x) => x.slug === p.slug);
  const prev = idx > 0 ? order[idx - 1] : null;
  const next = idx >= 0 && idx < order.length - 1 ? order[idx + 1] : null;

  const when =
    p.dateLabel ??
    new Date(p.date).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

  return (
    <main className="relative isolate w-full overflow-x-clip">
      {/* soft glow in the project's own color */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-48 -top-48 -z-10 h-[40rem] w-[40rem] rounded-full"
        style={{ background: `radial-gradient(circle, ${p.accent}26, transparent 65%)` }}
      />

      <div className={`${container} py-16`}>
        <Link href="/projects" className="font-mono text-sm text-muted hover:text-foreground">
          ← All projects
        </Link>

        <div className="mt-10">
          <Meta p={p} />
          <h1 className="mt-4 max-w-5xl font-heading text-[clamp(2.75rem,8vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">
            {p.title}
          </h1>
          <p className="mt-5 max-w-2xl text-xl text-muted">{p.tagline}</p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Stat p={p} />
          {p.links.github && (
            <a href={p.links.github} target="_blank" rel="noreferrer" className={btnOutline}>
              View on GitHub ↗
            </a>
          )}
          {p.links.extra?.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className={btnOutline}>
              {l.label} ↗
            </a>
          ))}
          {!p.links.github && !p.links.extra?.length && (
            <span className="font-mono text-sm text-muted">Repository coming soon</span>
          )}
        </div>

        <dl className="my-12 grid gap-4 text-sm sm:grid-cols-3">
          {[
            ["Role", p.role],
            ["Team", p.team],
            ["When", when],
          ].map(([k, v]) => (
            <div key={k} className="rounded-3xl border border-border bg-card p-5">
              <dt className="font-mono text-xs uppercase tracking-widest text-muted">{k}</dt>
              <dd className="mt-2">{v}</dd>
            </div>
          ))}
        </dl>

        <Section title="Problem" accent={p.accent}>{p.problem}</Section>
        <Section title="Approach" accent={p.accent}>{p.approach}</Section>
        <Section title="Result" accent={p.accent}>
          <p className="text-xl text-foreground">{p.result}</p>
        </Section>

        {p.diagram && (
          <Section title="How it fits together" accent={p.accent}>
            <AnimatedFlow diagram={p.diagram} accent={p.accent} />
          </Section>
        )}
        {p.growth && (
          <Section title={p.growth.title} accent={p.accent}>
            <GrowthStrip growth={p.growth} accent={p.accent} />
          </Section>
        )}
        {p.ladder && (
          <Section title="Safety ladder" accent={p.accent}>
            <SafetyLadder ladder={p.ladder} accent={p.accent} />
          </Section>
        )}
        {p.features.length > 0 && (
          <Section title="Features" accent={p.accent}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="rounded-2xl border border-border bg-card p-4 text-sm">
                  {f}
                </li>
              ))}
            </ul>
          </Section>
        )}
        {p.challenges && <Section title="Challenges" accent={p.accent}>{p.challenges}</Section>}
        {p.learnings && <Section title="What I learned" accent={p.accent}>{p.learnings}</Section>}
        <Section title="Tech" accent={p.accent}>
          <TechBadges p={p} max={99} />
        </Section>

        {/* Full width and no reveal, so the screenshot scroller can behave */}
        {p.screenshots && p.screenshots.length > 0 && (
          <section className="border-t border-border py-10">
            <h2 className="mb-6 font-heading text-2xl font-bold tracking-tight">Screens</h2>
            <div className="lg:hidden">
              <Screenshots shots={p.screenshots} />
            </div>
            <div className="hidden lg:block">
              <ScreenshotsScroll shots={p.screenshots} />
            </div>
          </section>
        )}

        <nav aria-label="More projects" className="mt-10 grid gap-4 sm:grid-cols-2">
          {prev && <NavCard p={prev} label="← Earlier" />}
          {next && <NavCard p={next} label="Later →" right />}
        </nav>
      </div>
    </main>
  );
}
