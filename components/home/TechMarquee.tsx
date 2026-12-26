import { projects } from "@/data/projects";

// Slow scrolling strip of tools. Built from the project data, so it can't
// list something you never used. Upcoming projects are skipped.
export default function TechMarquee() {
  const seen = new Set<string>();
  const items: string[] = [];
  for (const p of projects) {
    if (p.status === "upcoming") continue;
    for (const t of p.tech) {
      const key = t.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        items.push(t);
      }
    }
  }
  if (items.length === 0) return null;

  const row = (
    <div className="flex gap-3 pr-3">
      {items.map((t) => (
        <span
          key={t}
          className="whitespace-nowrap rounded-full border border-border bg-card px-4 py-2 font-mono text-sm text-muted"
        >
          {t}
        </span>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Tools used across my projects"
      className="marquee w-full overflow-hidden border-y border-border py-6"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div className="marquee-track flex w-max">
        <div className="shrink-0">{row}</div>
        <div className="shrink-0" aria-hidden>
          {row}
        </div>
      </div>
    </section>
  );
}
