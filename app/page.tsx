import Cursor from "@/components/Cursor";
import Hero from "@/components/home/Hero";
import Journey from "@/components/home/Journey";
import LabNotes from "@/components/home/LabNotes";
import About from "@/components/home/About";
import SayHi from "@/components/home/SayHi";
import NumbersMoved from "@/components/home/NumbersMoved";
import ResultsMarquee from "@/components/home/ResultsMarquee";
import WorkIndex from "@/components/home/WorkIndex";
import SmoothScroll from "@/components/SmoothScroll";
import { projects } from "@/data/projects";
import { bricolage, instrument } from "@/lib/fonts";
import { getJourneySteps } from "@/lib/journey";

export default function Home() {
  // Computed from the data, so it can't go stale
  const shipped = projects.filter((p) => p.status === "completed").length;
  const steps = getJourneySteps();

  return (
    <div className={`${bricolage.variable} ${instrument.variable} w-full`}>
      <SmoothScroll />
      <Cursor />
      <main className="w-full">
        <Hero shipped={shipped} />
        <ResultsMarquee />
        <WorkIndex />
        <NumbersMoved />
        <LabNotes />
        <About />
        <Journey steps={steps} />
        <SayHi />
      </main>
    </div>
  );
}
