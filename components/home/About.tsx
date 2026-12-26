import AboutAvatar from "@/components/AboutAvatar";
import { about } from "@/data/about";
import { container, tag } from "@/lib/ui";
import SectionTitle, { Accent } from "./SectionTitle";

export default function About() {
  return (
    <section id="about" className="w-full border-t border-border py-24">
      <div className={container}>
        <SectionTitle kicker="About" sub="The short version.">
          Who&apos;s <Accent>building</Accent>
        </SectionTitle>

        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-foreground/80">
            {about.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {about.headingTo && <p>{about.headingTo}</p>}
          </div>
          <div className="flex shrink-0 flex-col items-center gap-3">
            <AboutAvatar size={180} />
            <p className="font-mono text-[11px] text-muted">Illustrated portrait (AI-assisted)</p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {about.skills.map((g) => (
            <div key={g.group} className="rounded-3xl border border-border bg-card p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-amber-500">{g.group}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className={tag}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
