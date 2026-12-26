import Link from "next/link";
import { results } from "@/data/results";

export default function ResultsMarquee() {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center gap-12 pr-12" aria-hidden={hidden || undefined}>
      {results.map((r) => (
        <Link
          key={r.label}
          href={`/projects/${r.slug}`}
          tabIndex={hidden ? -1 : undefined}
          data-cursor="View"
          className="group flex items-baseline gap-3 whitespace-nowrap"
        >
          <span className="font-heading text-4xl font-extrabold tracking-tight group-hover:text-amber-500">
            {r.value}
          </span>
          <span className="font-mono text-xs text-muted">{r.label}</span>
          <span aria-hidden className="ml-8 text-amber-500">✦</span>
        </Link>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Measured results from my projects"
      className="marquee w-full overflow-hidden border-y border-border py-7 hover:[&_.marquee-track]:[animation-play-state:paused]"
    >
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
