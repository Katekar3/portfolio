import AboutAvatar from "@/components/AboutAvatar";
import { about } from "@/data/about";
import { projects } from "@/data/projects";
import { container, tag } from "@/lib/ui";
import SectionTitle, { Accent } from "./SectionTitle";
import SkillProof from "./SkillProof";

// Skill names that are written differently in project tech lists
const ALIASES: Record<string, string[]> = {
  "YOLO (Ultralytics)": ["YOLO11", "Ultralytics"],
  "HTML/CSS/JS": ["HTML", "JavaScript"],
  Colab: ["Google Colab"],
  SQL: ["MySQL", "SQLite"],
  Firebase: ["Firebase Auth", "Firestore"],
  "Transfer Learning": ["MobileNetV2"],
};

export default function About() {
  const built = projects.filter((p) => p.status !== "upcoming");
  const groups = about.skills.map((g) => ({
    group: g.group,
    items: g.items.map((name) => {
      const names = [name, ...(ALIASES[name] ?? [])];
      return {
        name,
        projects: built
          .filter((p) => p.tech.some((t) => names.includes(t)))
          .map((p) => ({ slug: p.slug, title: p.title, accent: p.accent })),
      };
    }),
  }));

  const [lead, ...rest] = about.paragraphs;

  return (
    <section id="about" className="w-full border-t border-border py-24">
      <div className={container}>
        <SectionTitle kicker="About" sub="The person behind the projects.">
          Who&apos;s <Accent>building</Accent>
        </SectionTitle>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-10">
            <p className="font-heading text-2xl font-bold leading-snug tracking-tight sm:text-4xl">{lead}</p>
            {rest.map((text) => (
              <p key={text} className="mt-6 max-w-xl text-lg text-muted">
                {text}
              </p>
            ))}
          </div>

          <div className="group flex flex-col items-center justify-center rounded-3xl border border-border bg-card p-8 text-center">
            <div className="rounded-full p-2 ring-1 ring-amber-500/40 transition-transform duration-500 motion-safe:group-hover:rotate-3 motion-safe:group-hover:scale-105">
              <AboutAvatar size={180} />
            </div>
            <p className="mt-3 font-mono text-[11px] text-muted">Illustrated portrait (AI-assisted)</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-widest text-muted">I speak</p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {about.speaks.map((l) => (
                <span key={l} className={tag}>
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>

        <ol className="mt-6 grid gap-6 sm:grid-cols-3">
          {about.path.map((p, i) => (
            <li
              key={p.what}
              className={`rounded-3xl border bg-card p-6 transition-transform motion-safe:hover:-translate-y-1 ${
                i === 0 ? "border-amber-500/60" : "border-dashed border-border"
              }`}
            >
              <p className="font-mono text-xs uppercase tracking-widest text-amber-500">{p.when}</p>
              <p className="mt-2 font-heading text-2xl font-bold">{p.what}</p>
              <p className="mt-1 font-mono text-xs text-muted">{p.note}</p>
            </li>
          ))}
        </ol>

        <SkillProof groups={groups} />
      </div>
    </section>
  );
}
