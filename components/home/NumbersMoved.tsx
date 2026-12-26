"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { moved } from "@/data/results";
import { container } from "@/lib/ui";
import SectionTitle, { Accent } from "./SectionTitle";

export default function NumbersMoved() {
  const ref = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="numbers" className="w-full border-t border-border py-24">
      <div className={container}>
        <SectionTitle kicker="Progress" sub="Where it started, and where it ended up.">
          Numbers that <Accent>moved</Accent>
        </SectionTitle>

        <ul ref={ref} className="mt-10 grid gap-4 lg:grid-cols-3">
          {moved.map((m) => {
            const from = (m.before.value / m.max) * 100;
            const to = (m.after.value / m.max) * 100;
            return (
              <li key={m.slug} className="flex flex-col rounded-3xl border border-border bg-card p-6">
                <h3 className="text-lg font-semibold">{m.title}</h3>
                <p className="mt-1 font-mono text-xs text-muted">{m.metric}</p>

                {[
                  { ...m.before, width: from, after: false },
                  { ...m.after, width: seen ? to : from, after: true },
                ].map((bar) => (
                  <div key={bar.label} className="mt-5">
                    <div className="flex items-baseline justify-between gap-3 font-mono text-xs text-muted">
                      <span>{bar.label}</span>
                      <span className={bar.after ? "text-2xl font-bold text-amber-500" : "text-base"}>
                        {bar.text}
                      </span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-border">
                      <div
                        className={`h-full rounded-full transition-[width] delay-300 duration-[1400ms] ease-out motion-reduce:transition-none ${
                          bar.after ? "bg-amber-500" : "bg-foreground/40"
                        }`}
                        style={{ width: `${bar.width}%` }}
                      />
                    </div>
                  </div>
                ))}

                <p className="mt-5 text-sm text-muted">{m.note}</p>
                <Link href={`/projects/${m.slug}`} className="mt-auto pt-4 font-mono text-xs text-amber-500 hover:text-amber-400">
                  Full story →
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
