import { milestones } from "@/data/journey";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export type Step = {
  id: string;
  kind: string;
  label: string;
  title: string;
  place?: string;
  detail: string;
  stat?: { value: string; label: string };
  link?: { href: string; text: string };
  built?: { slug: string; title: string; accent: string }[];
};

// Milestones (oldest to newest) + a final "Now" step taken from site.nowBuilding.
export function getJourneySteps(): Step[] {
  const sorted = [...milestones].sort((a, b) => a.date.localeCompare(b.date));

  const steps: Step[] = sorted.map((m) => {
    const month = m.month;
    const built = month
      ? projects
          .filter((p) => p.date.startsWith(month))
          .map((p) => ({ slug: p.slug, title: p.title, accent: p.accent }))
      : undefined;
    return {
      id: m.id,
      kind: m.kind,
      label: m.label,
      title: m.title,
      place: m.place,
      detail: m.detail,
      stat: m.stat,
      built,
    };
  });

  if (site.nowBuilding) {
    steps.push({
      id: "now",
      kind: "Now building",
      label: "Now",
      title: site.nowBuilding.text,
      detail: "Still in progress. The project page shows what exists so far.",
      link: { href: `/projects/${site.nowBuilding.slug}`, text: "Open project →" },
    });
  }

  return steps;
}
