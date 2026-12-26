import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { projects } from "@/data/projects";
import { getProject } from "@/lib/projects";
import { byTimeline, statusLabel } from "@/lib/order";
import { btnOutline, container, tag } from "@/lib/ui";
import GrowthStrip from "@/components/GrowthStrip";
import SafetyLadder from "@/components/SafetyLadder";
import Screenshots from "@/components/Screenshots";
import ScreenshotsScroll from "@/components/ScreenshotsScroll";

type Props = { params: Promise<{ slug: string }> };

// Every project page is pre-built by generateStaticParams
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return { title: p ? `${p.title} | Yashmit Katekar` : "Project not found" };
}

// long text is easier to read as separate points
const sentences = (text: string) => text.split(/(?<=\.)\s+/);

// thin bar at the top that fills as you read
const progressCss = `
@keyframes grow { from { scale: 0 1; } to { scale: 1 1; } }
.progress { scale: 0 1; }
@supports (animation-timeline: scroll()) {
  .progress { animation: grow linear both; animation-timeline: scroll(root); }
}
`;

function Block({ kicker, title, accent, children }: { kicker: string; title: string; accent: string; children: ReactNode }) {
  return (
    <section className="rise py-16">
      <p className="font-mono text-xs uppercase tracking-widest" style={{ color: accent }}>
        {kicker}
      </p>
      <h2 className="mt-2 font-heading text-4xl font-extrabold tracking-[-0.035em] sm:text-6xl">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const order = byTimeline(projects);
  const idx = order.findIndex((x) => x.slug === p.slug);
  const next = order[(idx + 1) % order.length];
  const prev = order[(idx - 1 + order.length) % order.length];

  const when =
    p.dateLabel ??
    new Date(p.date).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

  const [headline, ...details] = sentences(p.result);
  const story = [
    { label: "Problem", text: p.problem },
    { label: "Approach", text: p.approach },
  ];

  return (
    <main className="w-full overflow-x-clip">
      <style dangerouslySetInnerHTML={{ __html: progressCss }} />
      <div aria-hidden className="progress fixed inset-x-0 top-0 z-50 h-1 origin-left" style={{ background: p.accent }} />

      {/* Hero */}
      <header
        className="border-b border-border"
        style={{ background: `radial-gradient(90% 120% at 100% 0%, ${p.accent}33, transparent 60%)` }}
      >
        <div className={`${container} py-14 sm:py-20`}>
          <Link href="/projects" className="font-mono text-sm text-muted hover:text-foreground">
            ← All projects
          </Link>

          <p className="mt-10 font-mono text-xs uppercase tracking-widest text-muted">
            {p.category} · <span style={{ color: p.accent }}>{statusLabel(p.status)}</span> · {when}
          </p>
          <h1 className="mt-4 break-words font-heading text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.92] tracking-[-0.05em]">
            {p.title}
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-muted sm:text-2xl">{p.tagline}</p>

          <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
            <div>
              <div
                className="font-heading text-[clamp(2.5rem,8vw,6rem)] font-extrabold leading-none tracking-[-0.045em]"
                style={{ color: p.accent }}
              >
                {p.signatureStat.value}
              </div>
              <div className="mt-2 font-mono text-sm text-muted">{p.signatureStat.label}</div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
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
          </div>
        </div>
      </header>

      <div className={container}>
        <dl className="grid gap-8 border-b border-border py-10 md:grid-cols-[2fr_1fr]">
          <div>
            <dt className="font-mono text-xs uppercase tracking-widest text-muted">My role</dt>
            <dd className="mt-3 text-lg">{p.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-widest text-muted">Team</dt>
            <dd className="mt-3 text-lg">{p.team}</dd>
          </div>
        </dl>

        {/* The story: cards stack like a deck while you scroll (laptop) */}
        <div className="flex flex-col gap-8 py-16">
          {story.map((s, i) => (
            <section
              key={s.label}
              className="rounded-[2rem] border border-border bg-card p-7 shadow-2xl sm:p-12 md:sticky md:min-h-80"
              style={{ top: `${1.5 + i * 4}rem` }}
            >
              <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
                <span className="mr-3 font-mono text-base" style={{ color: p.accent }}>
                  0{i + 1}
                </span>
                {s.label}
              </h2>
              <ul className="mt-8 grid gap-5 md:grid-cols-2">
                {sentences(s.text).map((line) => (
                  <li key={line} className="border-l-2 pl-4 text-lg leading-relaxed text-foreground/85" style={{ borderColor: p.accent }}>
                    {line}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section
            className="rounded-[2rem] p-7 text-[#1a1614] shadow-2xl sm:p-12 md:sticky md:min-h-80"
            style={{ top: `${1.5 + story.length * 4}rem`, background: p.accent }}
          >
            <h2 className="font-mono text-sm font-bold uppercase tracking-widest">03 · Result</h2>
            <p className="mt-5 font-heading text-2xl font-bold leading-snug tracking-tight sm:text-4xl">{headline}</p>
            {details.length > 0 && (
              <ul className="mt-8 grid gap-4 md:grid-cols-2">
                {details.map((line) => (
                  <li key={line} className="border-t border-black/30 pt-3 font-medium">
                    {line}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {p.diagram && (
          <Block kicker="Flow" title="How it fits together" accent={p.accent}>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]">
              {p.diagram.nodes.map((n, i) => (
                <li
                  key={n.label}
                  className="rounded-3xl border border-border bg-card p-5 transition-transform hover:-translate-y-2"
                  style={{ borderTopColor: p.accent, borderTopWidth: 4 }}
                >
                  <div className="font-heading text-5xl font-extrabold leading-none" style={{ color: p.accent }}>
                    {i + 1}
                  </div>
                  <div className="mt-5 font-semibold">{n.label.replace(/^\d+\.\s*/, "")}</div>
                  {n.sub && <div className="mt-1 text-sm text-muted">{n.sub}</div>}
                </li>
              ))}
            </ol>
          </Block>
        )}

        {p.growth && (
          <Block kicker="Progress" title={p.growth.title} accent={p.accent}>
            <GrowthStrip growth={p.growth} accent={p.accent} />
          </Block>
        )}

        {p.ladder && (
          <Block kicker="Guardrails" title="Safety ladder" accent={p.accent}>
            <SafetyLadder ladder={p.ladder} accent={p.accent} />
          </Block>
        )}

        {p.features.length > 0 && (
          <Block kicker="Inside" title="What it does" accent={p.accent}>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {p.features.map((f, i) => (
                <li
                  key={f}
                  className="flex min-h-44 flex-col justify-between gap-6 rounded-3xl border border-border bg-card p-6 transition hover:-translate-y-1"
                  style={{ background: `linear-gradient(160deg, ${p.accent}1f, transparent 60%)` }}
                >
                  <span className="font-mono text-sm" style={{ color: p.accent }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg font-medium leading-snug">{f}</span>
                </li>
              ))}
            </ul>
          </Block>
        )}

        {(p.challenges || p.learnings) && (
          <div className="rise grid gap-6 py-16 md:grid-cols-2">
            {p.challenges && (
              <section className="rounded-[2rem] border border-dashed border-border p-7 sm:p-10">
                <h2 className="font-heading text-3xl font-extrabold tracking-tight">What fought back</h2>
                <p className="mt-5 text-lg leading-relaxed text-muted">{p.challenges}</p>
              </section>
            )}
            {p.learnings && (
              <section className="rounded-[2rem] border bg-card p-7 sm:p-10" style={{ borderColor: p.accent }}>
                <h2 className="font-heading text-3xl font-extrabold tracking-tight" style={{ color: p.accent }}>
                  What I took away
                </h2>
                <p className="mt-5 text-lg leading-relaxed">{p.learnings}</p>
              </section>
            )}
          </div>
        )}

        {p.screenshots && p.screenshots.length > 0 && (
          <section className="py-16">
            <h2 className="mb-8 font-heading text-4xl font-extrabold tracking-[-0.035em] sm:text-6xl">Screens</h2>
            <div className="lg:hidden">
              <Screenshots shots={p.screenshots} />
            </div>
            <div className="hidden lg:block">
              <ScreenshotsScroll shots={p.screenshots} />
            </div>
          </section>
        )}
      </div>

      {/* Tech strip */}
      <section aria-label="Tech used" className="marquee overflow-hidden border-y border-border py-6">
        <div className="marquee-track flex w-max">
          {[false, true].map((copy) => (
            <div key={String(copy)} aria-hidden={copy || undefined} className="flex shrink-0 gap-3 pr-3">
              {[...p.tech, ...p.tech].map((t, i) => (
                <span key={t + i} className={`${tag} whitespace-nowrap px-5 py-2 text-base`}>
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Next project */}
      <Link
        href={`/projects/${next.slug}`}
        data-cursor="Next"
        className="group block text-[#1a1614]"
        style={{ background: next.accent }}
      >
        <div className={`${container} py-20`}>
          <p className="font-mono text-xs font-bold uppercase tracking-widest">Next project</p>
          <p className="mt-3 font-heading text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold leading-none tracking-[-0.045em] transition-transform duration-500 group-hover:translate-x-3">
            {next.title} →
          </p>
        </div>
      </Link>
      <div className={`${container} py-6`}>
        <Link href={`/projects/${prev.slug}`} className="font-mono text-sm text-muted hover:text-foreground">
          ← Previous: {prev.title}
        </Link>
      </div>
    </main>
  );
}
