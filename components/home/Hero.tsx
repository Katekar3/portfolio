"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import CountUp from "@/components/CountUp";
import { site } from "@/data/site";
import { btnOutline, btnSolid, container } from "@/lib/ui";

export default function Hero({ shipped }: { shipped: number }) {
  const rootRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    gsap.registerPlugin(SplitText);
    const root = rootRef.current;
    const intro = introRef.current;
    if (!root || !intro) return;

    const state = {
      cancelled: false,
      split: undefined as SplitText | undefined,
      tl: undefined as gsap.core.Timeline | undefined,
    };

    // Only animate when the visitor has NOT asked for reduced motion
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Wait for fonts so the line splitting measures the real text
      document.fonts.ready.then(() => {
        if (state.cancelled) return;
        state.split = new SplitText(intro, { type: "lines", mask: "lines" });
        state.tl = gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from(root.querySelectorAll(".hero-word"), {
            yPercent: 110,
            duration: 1.1,
            stagger: 0.12,
          })
          .from(state.split.lines, { yPercent: 110, duration: 0.9, stagger: 0.08 }, "-=0.6")
          .from(
            root.querySelectorAll(".hero-fade"),
            { y: 16, opacity: 0, duration: 0.7, stagger: 0.08, clearProps: "all" },
            "-=0.5",
          );
      });

      return () => {
        state.cancelled = true;
        state.tl?.kill();
        state.split?.revert();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative isolate flex min-h-[90vh] w-full flex-col justify-center overflow-hidden"
    >
      {/* Faint dot grid, fades out toward the edges (pure CSS) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: "radial-gradient(rgba(243,236,228,0.09) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 70% 60% at 30% 45%, black, transparent)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 30% 45%, black, transparent)",
        }}
      />
      {/* Soft amber glow (pure CSS, costs nothing) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/4 -z-10 h-[40rem] w-[40rem] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(245,158,11,0.14), transparent 65%)",
        }}
      />

      <div className={`${container} py-24`}>
        {site.nowBuilding && (
          <Link
            href={`/projects/${site.nowBuilding.slug}`}
            className="hero-fade inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted hover:border-muted"
          >
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            Now building: {site.nowBuilding.text}
          </Link>
        )}

        {/* One word per line, each inside a clipping box so it can slide up */}
        <h1 className="mt-6 font-heading text-[clamp(3.25rem,14vw,10.5rem)] font-extrabold leading-[0.88] tracking-[-0.045em]">
          {site.name.split(" ").map((word) => (
            <span key={word} className="block overflow-hidden pb-[0.1em]">
              <span className="hero-word block">{word}</span>
            </span>
          ))}
        </h1>

        <p ref={introRef} className="mt-8 max-w-2xl text-lg text-muted sm:text-xl">
          {site.intro}
        </p>

        {site.availability && (
          <p className="hero-fade mt-3 font-mono text-sm text-muted">{site.availability}</p>
        )}

        <div className="hero-fade mt-8 flex flex-wrap gap-3">
          <Link href="/projects" className={btnSolid}>
            View projects →
          </Link>
          {site.links.resume && (
            <a href={site.links.resume} target="_blank" rel="noreferrer" className={btnOutline}>
              Resume ↗
            </a>
          )}
        </div>

        <div className="hero-fade mt-12 flex flex-wrap gap-10 font-mono">
          <div>
            <CountUp value={String(shipped)} className="text-3xl font-bold" />
            <div className="text-xs text-muted">projects shipped</div>
          </div>
          {site.highlight && (
            <div>
              <CountUp value={site.highlight.value} className="text-3xl font-bold" />
              <div className="text-xs text-muted">{site.highlight.label}</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
