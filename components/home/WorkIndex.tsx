import Link from "next/link";
import type { CSSProperties } from "react";
import Reveal from "@/components/Reveal";
import { projects } from "@/data/projects";
import { byRank, statusLabel } from "@/lib/order";
import { btnOutline, container, tag } from "@/lib/ui";
import SectionTitle, { Accent } from "./SectionTitle";

// One big row per project. Scales to any number of projects without getting long.
export default function WorkIndex() {
  const ranked = byRank(projects);

  return (
    <section id="work" className={`${container} py-24`}>
      <SectionTitle kicker="01 / Work" sub="Best first. Click any row for the full story.">
        Things I&apos;ve <Accent>built</Accent>
      </SectionTitle>

      <ul className="mt-12 border-t border-border">
        {ranked.slice(0, 4).map((p, i) => (
          <li key={p.slug} className="border-b border-border">
            <Reveal delay={Math.min(i * 0.04, 0.2)}>
              <Link
                href={`/projects/${p.slug}`}
                data-cursor="View"
                style={{ "--accent": p.accent } as CSSProperties}
                className="group -mx-4 grid gap-x-6 gap-y-3 rounded-2xl px-4 py-7 transition-colors hover:bg-card/60 md:grid-cols-[3rem_1fr_auto] md:items-center"
              >
                <span className="hidden font-mono text-sm text-muted md:block">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div>
                  <div className="font-mono text-xs text-muted">
                    {p.category} · {statusLabel(p.status)}
                    {p.tier === "flagship" && <span className="text-amber-500"> · Flagship</span>}
                  </div>
                  <h3 className="mt-1 font-heading text-3xl font-bold tracking-tight transition-all group-hover:translate-x-2 group-hover:text-[var(--accent)] sm:text-5xl">
                    {p.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-muted">{p.tagline}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tech.slice(0, 4).map((t) => (
                      <span key={t} className={tag}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="font-mono md:text-right">
                  <div className="text-xl font-bold text-[var(--accent)]">
                    {p.signatureStat.value}
                  </div>
                  <div className="text-xs text-muted">{p.signatureStat.label}</div>
                  <div className="mt-2 hidden text-muted transition-transform group-hover:translate-x-1 md:block">
                    →
                  </div>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <Link href="/projects" className={btnOutline}>
          All {ranked.length} projects + filters →
        </Link>
      </div>
    </section>
  );
}
