import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { tag } from "@/lib/ui";

const statusLabel = {
  completed: "Shipped",
  "in-progress": "Still cooking",
  upcoming: "Up next",
} as const;

export function Stat({ p }: { p: Project }) {
  return (
    <div
      className="inline-block rounded-2xl border px-5 py-3"
      style={{ borderColor: p.accent + "55", background: p.accent + "12" }}
    >
      <div className="font-heading text-3xl font-extrabold" style={{ color: p.accent }}>
        {p.signatureStat.value}
      </div>
      <div className="font-mono text-xs text-muted">{p.signatureStat.label}</div>
    </div>
  );
}

export function TechBadges({ p, max }: { p: Project; max: number }) {
  return (
    <div className="flex flex-wrap gap-2">
      {p.tech.slice(0, max).map((t) => (
        <span key={t} className={tag}>
          {t}
        </span>
      ))}
    </div>
  );
}

export function Meta({ p }: { p: Project }) {
  return (
    <div className="flex items-center gap-2 font-mono text-xs text-muted">
      <span>{p.category}</span>
      <span>·</span>
      <span style={{ color: p.accent }}>{statusLabel[p.status]}</span>
    </div>
  );
}

export default function ProjectCard({ project: p }: { project: Project }) {
  const href = `/projects/${p.slug}`;
  const style = { "--accent": p.accent + "aa" } as CSSProperties;
  const base =
    "rise group block rounded-3xl border border-border bg-card transition-[border-color,box-shadow] duration-300 hover:border-[var(--accent)] hover:shadow-[0_20px_50px_-24px_var(--accent)]";
  const title = "font-heading font-bold tracking-tight transition-transform group-hover:translate-x-1";

  if (p.tier === "flagship") {
    return (
      <Link href={href} style={style} data-cursor="View" className={`${base} p-6 sm:p-10`}>
        <Meta p={p} />
        <div className="mt-3 flex flex-wrap items-start justify-between gap-5">
          <div>
            <h3 className={`${title} text-3xl sm:text-5xl`}>{p.title}</h3>
            <p className="mt-2 max-w-xl text-muted">{p.tagline}</p>
          </div>
          <Stat p={p} />
        </div>
        <div className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-3">
          {[
            ["Problem", p.problem],
            ["Approach", p.approach],
            ["Result", p.result],
          ].map(([label, text]) => (
            <div key={label}>
              <div className="font-mono text-xs uppercase tracking-widest" style={{ color: p.accent }}>
                {label}
              </div>
              <p className="mt-2 line-clamp-4 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <TechBadges p={p} max={8} />
        </div>
      </Link>
    );
  }

  if (p.tier === "solid") {
    return (
      <Link href={href} style={style} data-cursor="View" className={`${base} p-6`}>
        <Meta p={p} />
        <h3 className={`${title} mt-2 text-2xl`}>{p.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{p.tagline}</p>
        <div className="mt-4">
          <Stat p={p} />
        </div>
        <div className="mt-4">
          <TechBadges p={p} max={4} />
        </div>
      </Link>
    );
  }

  if (p.tier === "foundation") {
    return (
      <Link
        href={href}
        style={style}
        data-cursor="View"
        className={`${base} flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between`}
      >
        <div>
          <h3 className={`${title} text-2xl`}>{p.title}</h3>
          <p className="text-sm text-muted">{p.tagline}</p>
        </div>
        <span className="font-mono text-sm sm:shrink-0 sm:text-right" style={{ color: p.accent }}>
          {p.signatureStat.value}
        </span>
      </Link>
    );
  }

  return (
    <Link href={href} style={style} data-cursor="View" className={`${base} border-dashed p-6`}>
      <Meta p={p} />
      <h3 className={`${title} mt-2 text-2xl`}>{p.title}</h3>
      <p className="text-sm text-muted">{p.tagline}</p>
    </Link>
  );
}
