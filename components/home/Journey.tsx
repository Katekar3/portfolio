"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { statusLabel } from "@/lib/order";
import { container } from "@/lib/ui";
import SectionTitle, { Accent } from "./SectionTitle";

export type Stop = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  status: string;
  accent: string;
  when: string;
  stat: { value: string; label: string };
};

// Desktop: the section pins to the screen and the cards slide sideways as you scroll down.
// Phone / reduced motion: a normal swipeable row. Same markup, GSAP only switches on for desktop.
export default function Journey({ stops }: { stops: Stop[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const fill = fillRef.current;
    if (!section || !viewport || !track || !fill) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      viewport.style.overflow = "visible";

      // How far the track must travel to show the last card
      const distance = () => Math.max(track.scrollWidth - window.innerWidth, 0);

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.max(distance(), 400)}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        .to(track, { x: () => -distance() }, 0)
        .fromTo(fill, { scaleX: 0 }, { scaleX: 1 }, 0);

      return () => {
        viewport.style.overflow = "";
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative w-full overflow-hidden border-t border-border py-24 md:flex md:min-h-screen md:flex-col md:justify-center md:py-0"
    >
      <div className={container}>
        <SectionTitle
          kicker="02 / Journey"
          sub="Oldest to newest. Keep scrolling and it slides sideways (swipe on mobile)."
        >
          How I got <Accent>here</Accent>
        </SectionTitle>
      </div>

      <div ref={viewportRef} className="no-scrollbar mt-12 snap-x overflow-x-auto pb-6">
        <div
          ref={trackRef}
          className="relative flex w-max gap-5 px-6 md:pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] md:pr-24"
        >
          {/* Rail: grey line + amber fill that grows while you scroll (desktop) */}
          <div aria-hidden className="absolute inset-x-0 top-[11px] h-px bg-border" />
          <div
            ref={fillRef}
            aria-hidden
            className="absolute left-0 top-[11px] hidden h-px w-full bg-amber-500 md:block"
            style={{ transformOrigin: "left center" }}
          />

          {stops.map((s) => (
            <Link
              key={s.slug}
              href={`/projects/${s.slug}`}
              style={{ "--accent": s.accent } as CSSProperties}
              className="group relative block w-[78vw] flex-none snap-start pt-9 sm:w-[22rem]"
            >
              <span
                aria-hidden
                className="absolute left-0 top-[5px] h-3 w-3 rounded-full"
                style={{ background: s.accent }}
              />
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                {s.when}
              </span>
              <div className="mt-3 flex h-[15rem] flex-col rounded-3xl border border-border bg-card p-6 transition-colors group-hover:border-[var(--accent)]">
                <div className="font-mono text-xs text-muted">
                  {s.category} ·{" "}
                  <span className="text-[var(--accent)]">{statusLabel(s.status)}</span>
                </div>
                <h3 className="mt-2 font-heading text-2xl font-bold leading-tight tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-muted">{s.tagline}</p>
                <div className="mt-auto font-mono">
                  <div className="text-lg font-bold text-[var(--accent)]">{s.stat.value}</div>
                  <div className="text-xs text-muted">{s.stat.label}</div>
                </div>
              </div>
            </Link>
          ))}

          {/* Last stop: link to everything */}
          <Link href="/projects" className="group relative block w-[60vw] flex-none pt-9 sm:w-[16rem]">
            <span
              aria-hidden
              className="absolute left-0 top-[5px] h-3 w-3 rounded-full border border-amber-500 bg-background"
            />
            <span className="font-mono text-xs uppercase tracking-widest text-muted">Next</span>
            <div className="mt-3 flex h-[15rem] items-center justify-center rounded-3xl border border-dashed border-border p-6 font-heading text-2xl font-bold transition-colors group-hover:border-amber-500">
              All projects →
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
