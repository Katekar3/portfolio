import { milestones } from "@/data/journey";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export type Entry = {
  kind: string;
  title: string;
  place?: string;
  detail: string;
  stat?: { value: string; label: string };
};

export type Step = {
  id: string;
  date: string; // positions the clock hand
  label: string;
  entries: Entry[]; // milestones from the same month share one stop
  link?: { href: string; text: string };
  built?: { slug: string; title: string; accent: string }[];
};

export function getJourneySteps(): Step[] {
  const sorted = [...milestones].sort((a, b) => a.date.localeCompare(b.date));
  const steps: Step[] = [];

  for (const m of sorted) {
    const entry: Entry = {
      kind: m.kind,
      title: m.title,
      place: m.place,
      detail: m.detail,
      stat: m.stat,
    };
    let step = steps.find((s) => s.date.slice(0, 7) === m.date.slice(0, 7));
    if (!step) {
      step = { id: m.id, date: m.date, label: m.label, entries: [] };
      steps.push(step);
    }
    step.entries.push(entry);

    if (m.month) {
      step.built = projects
        .filter((p) => p.date.startsWith(m.month!))
        .map((p) => ({ slug: p.slug, title: p.title, accent: p.accent }));
    }
  }

  if (site.nowBuilding) {
    steps.push({
      id: "now",
      date: new Date().toISOString().slice(0, 10), // date of the last build
      label: "Now",
      entries: [
        {
          kind: "Now building",
          title: site.nowBuilding.text,
          detail: "Still in progress. The project page shows what exists so far.",
        },
      ],
      link: { href: `/projects/${site.nowBuilding.slug}`, text: "Open project →" },
    });
  }

  return steps;
}
