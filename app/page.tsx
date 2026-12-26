import Hero from "@/components/home/Hero";
import Journey from "@/components/home/Journey";
import LabNotes from "@/components/home/LabNotes";
import SayHi from "@/components/home/SayHi";
import WorkIndex from "@/components/home/WorkIndex";
import SmoothScroll from "@/components/SmoothScroll";
import { projects } from "@/data/projects";
import { bricolage, instrument } from "@/lib/fonts";
import { byTimeline } from "@/lib/order";

export default function Home() {
  // Computed from the data, so it can't go stale
  const shipped = projects.filter((p) => p.status === "completed").length;

  // Journey: oldest to newest, in-progress last, upcoming left out
  const stops = byTimeline(projects.filter((p) => p.status !== "upcoming")).map((p) => ({
    slug: p.slug,
    title: p.title,
    tagline: p.tagline,
    category: p.category,
    status: p.status,
    accent: p.accent,
    when: p.dateLabel ?? p.date,
    stat: p.signatureStat,
  }));

  return (
    <div className={`${bricolage.variable} ${instrument.variable} w-full`}>
      <SmoothScroll />
      <main className="w-full">
        <Hero shipped={shipped} />
        <WorkIndex />
        <Journey stops={stops} />
        <LabNotes />
        <SayHi />
      </main>
    </div>
  );
}
