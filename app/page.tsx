import About from "@/components/home/About";
import Hero from "@/components/home/Hero";
import Journey from "@/components/home/Journey";
import LabNotes from "@/components/home/LabNotes";
import NumbersMoved from "@/components/home/NumbersMoved";
import ResultsMarquee from "@/components/home/ResultsMarquee";
import SayHi from "@/components/home/SayHi";
import Walkthrough from "@/components/home/Walkthrough";
import WorkIndex from "@/components/home/WorkIndex";
import { projects } from "@/data/projects";
import { getJourneySteps } from "@/lib/journey";

export default function Home() {
  // Computed from the data, so it can't go stale
  const shipped = projects.filter((p) => p.status === "completed").length;
  const steps = getJourneySteps();

  return (
    <main className="w-full">
      <Hero shipped={shipped} />
      <ResultsMarquee />
      <WorkIndex />
      <NumbersMoved />
      <LabNotes />
      <About />
      <Journey steps={steps} />
      <SayHi />
      <Walkthrough />
    </main>
  );
}
