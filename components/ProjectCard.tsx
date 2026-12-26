"use client";

import Link from "next/link";
import type { CSSProperties, PointerEvent } from "react";
import type { Project } from "@/data/projects";
import { tag } from "@/lib/ui";

const statusLabel = {
  completed: "Shipped",
  "in-progress": "Still cooking",
  upcoming: "Up next",
} as const;

// remembers where the mouse is, so the glow can follow it
function glow(e: PointerEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
}

export default function ProjectCard({ project: p }: { project: Project }) {
  const big = p.tier === "flagship";
  const long = p.signatureStat.value.length > 9;

  return (
    <Link
      href={`/projects/${p.slug}`}
      data-cursor="Open"
      onPointerMove={glow}
      style={{ "--accent": p.accent } as CSSProperties}
      className={`group relative flex flex-col overflow-hidden rounded-[2rem] border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] motion-reduce:hover:translate-y-0 sm:p-8 ${
        big ? "min-h-[26rem] md:[&:nth-child(3n+1)]:col-span-2" : "min-h-72"
      } ${p.tier === "upcoming" ? "border-dashed border-border" : "border-border"}`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: `linear-gradient(150deg, ${p.accent}30, transparent 55%)` }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(380px circle at var(--mx) var(--my), ${p.accent}30, transparent 70%)` }}
      />

      <div className="relative flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted">
        <span>
          {p.category} · <span style={{ color: p.accent }}>{statusLabel[p.status]}</span>
        </span>
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-lg transition duration-300 group-hover:rotate-45 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-black">
          ↗
        </span>
      </div>

      <div className="relative mt-6">
        <div
          className={`font-heading font-extrabold leading-none tracking-[-0.04em] ${
            long ? "text-3xl sm:text-4xl" : big ? "text-7xl sm:text-8xl" : "text-5xl"
          }`}
          style={{ color: p.accent }}
        >
          {p.signatureStat.value}
        </div>
        <div className="mt-2 font-mono text-xs text-muted">{p.signatureStat.label}</div>
      </div>

      <div className="relative mt-auto pt-10">
        <h3 className={`font-heading font-bold leading-tight tracking-tight ${big ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
          {p.title}
        </h3>
        <p className="mt-2 max-w-xl text-muted">{p.tagline}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {p.tech.slice(0, big ? 5 : 3).map((t) => (
            <span key={t} className={tag}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
