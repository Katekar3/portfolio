"use client";

import Link from "next/link";
import { useState } from "react";
import { tag } from "@/lib/ui";

export type SkillGroup = {
  group: string;
  items: { name: string; projects: { slug: string; title: string; accent: string }[] }[];
};

// Pick a skill, see which projects actually use it
export default function SkillProof({ groups }: { groups: SkillGroup[] }) {
  const [picked, setPicked] = useState(groups[0]?.items.find((i) => i.projects.length > 0));

  return (
    <div className="mt-6 rounded-3xl border border-border bg-card p-6 sm:p-8">
      <h3 className="font-heading text-2xl font-bold">Skills, with proof</h3>
      <p className="mt-1 text-sm text-muted">Hover or tap a highlighted skill.</p>

      <div aria-live="polite" className="mt-5 flex min-h-20 flex-wrap items-center gap-2 border-y border-border py-4">
        {picked && (
          <>
            <span className="mr-2 font-mono text-sm text-amber-500">{picked.name} →</span>
            {picked.projects.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} data-cursor="View" className={`${tag} inline-flex items-center gap-2 hover:border-muted`}>
                <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: p.accent }} />
                {p.title}
              </Link>
            ))}
          </>
        )}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {groups.map((g) => (
          <div key={g.group}>
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted">{g.group}</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {g.items.map((s) =>
                s.projects.length > 0 ? (
                  <button
                    key={s.name}
                    type="button"
                    aria-pressed={picked?.name === s.name}
                    onMouseEnter={() => setPicked(s)}
                    onFocus={() => setPicked(s)}
                    onClick={() => setPicked(s)}
                    className={`rounded-full border px-3 py-1 font-mono text-xs transition-all hover:-translate-y-0.5 ${
                      picked?.name === s.name
                        ? "border-amber-500 bg-amber-500 text-black"
                        : "border-amber-500/40 text-foreground"
                    }`}
                  >
                    {s.name}
                  </button>
                ) : (
                  <span key={s.name} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted">
                    {s.name}
                  </span>
                ),
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
