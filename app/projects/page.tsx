import type { Metadata } from "next";
import { Accent } from "@/components/home/SectionTitle";
import ProjectsView from "@/components/ProjectsView";
import { container } from "@/lib/ui";

export const metadata: Metadata = { title: "Projects | Yashmit Katekar" };

export default function ProjectsPage() {
  return (
    <main className={`${container} py-20`}>
      <p className="font-mono text-xs uppercase tracking-widest text-muted">The full list</p>
      <h1 className="mt-3 font-heading text-5xl font-extrabold leading-none tracking-[-0.04em] sm:text-7xl">
        Things I&apos;ve <Accent>built</Accent>
      </h1>
      <p className="mt-4 text-lg text-muted">Filter by type or tool. Click any card for the full story.</p>
      <ProjectsView />
    </main>
  );
}
