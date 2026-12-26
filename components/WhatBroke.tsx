import Link from "next/link";
import { broke } from "@/data/broke";
import { getProject } from "@/lib/projects";

// Flip cards: problem on the front, fix on the back.
// Mouse: hover. Phone: tap the card (tap elsewhere to flip back). Keyboard: Tab.
const face =
  "[grid-area:1/1] flex min-h-52 flex-col rounded-2xl border border-l-4 border-border bg-card p-5 [backface-visibility:hidden] motion-reduce:transition-opacity";

export default function WhatBroke() {
  if (broke.length === 0) return null;

  return (
    <section className="mt-10">
      <h3 className="mb-2 font-mono text-sm uppercase tracking-widest text-muted">What broke</h3>
      <p className="mb-6 max-w-2xl text-sm text-muted">
        Real bugs from my projects. Hover or tap a card to see the fix.
      </p>
      <ul className="grid gap-4 sm:grid-cols-2">
        {broke.map((b) => {
          const accent = getProject(b.slug)?.accent ?? "#3a322d";
          return (
            <li
              key={b.slug + b.broke}
              tabIndex={0}
              data-cursor="Flip"
              className="group outline-none [perspective:1000px]"
            >
              <div className="grid h-full duration-700 motion-safe:transition-transform motion-safe:[transform-style:preserve-3d] motion-safe:group-hover:[transform:rotateY(180deg)] motion-safe:group-focus-within:[transform:rotateY(180deg)]">
                <div
                  className={`${face} group-focus-visible:border-amber-500 motion-reduce:group-hover:opacity-0 motion-reduce:group-focus-within:opacity-0`}
                  style={{ borderLeftColor: accent }}
                >
                  <div className="font-mono text-xs text-muted">{b.project}</div>
                  <p className="mt-3 font-heading text-2xl font-bold leading-tight">{b.broke}</p>
                  <span className="mt-auto pt-4 font-mono text-xs text-amber-500">See the fix ↻</span>
                </div>
                <div
                  className={`${face} pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto motion-safe:[transform:rotateY(180deg)] motion-reduce:opacity-0 motion-reduce:group-hover:opacity-100 motion-reduce:group-focus-within:opacity-100`}
                  style={{ borderLeftColor: accent }}
                >
                  <div className="font-mono text-xs uppercase tracking-widest text-amber-500">Fix</div>
                  <p className="mt-3 text-lg">{b.fix}</p>
                  <Link
                    href={`/projects/${b.slug}`}
                    className="mt-auto pt-4 font-mono text-xs text-muted hover:text-foreground"
                  >
                    {b.project}: full story →
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
