"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Step } from "@/lib/journey";
import { container, tag } from "@/lib/ui";
import SectionTitle, { Accent } from "./SectionTitle";

// Desktop: the section pins to the screen. Scrolling swaps the cards one by one
// (old slides up and out, new slides in), the step list on the left lights up,
// and an amber line fills. Phone / reduced motion: a normal stacked list.
// The stacking on desktop is done in CSS (motion-safe:md:...), GSAP only drives the scroll.
export default function Journey({ steps }: { steps: Step[] }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;
    const q = gsap.utils.selector(section);

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = q("[data-card]");
      const items = q("[data-li]");
      const fill = q("[data-fill]")[0];
      const n = cards.length;
      if (n < 2 || !fill) return;

      gsap.set(items.slice(1), { opacity: 0.35 });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${n * 90}%`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Time layout: hold 1, swap 1, hold 1, swap 1 ... then a final hold
      for (let i = 1; i < n; i++) {
        const t = 2 * i - 1;
        tl.to(cards[i - 1], { autoAlpha: 0, y: -50, scale: 0.97, duration: 1 }, t)
          .fromTo(
            cards[i],
            { autoAlpha: 0, y: 50, scale: 0.97 },
            { autoAlpha: 1, y: 0, scale: 1, duration: 1 },
            t,
          )
          .to(items[i - 1], { opacity: 0.35, duration: 0.5 }, t + 0.25)
          .to(items[i], { opacity: 1, duration: 0.5 }, t + 0.25);
      }
      tl.fromTo(
        fill,
        { scaleY: 0 },
        { scaleY: 1, ease: "none", duration: 2 * (n - 1) },
        0,
      );
      tl.to({}, { duration: 1 }, 2 * (n - 1));
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative w-full border-t border-border py-24 md:flex md:min-h-screen md:items-center md:py-0"
    >
      <div
        className={`${container} grid gap-12 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center md:gap-16`}
      >
        {/* Left: title + step list (list is desktop only) */}
        <div>
          <SectionTitle
            kicker="02 / Journey"
            sub="School, hackathons and programs. The projects themselves live in Work above."
          >
            How I got <Accent>here</Accent>
          </SectionTitle>

          <ol className="relative mt-10 hidden md:block">
            <span aria-hidden className="absolute bottom-3 left-[5px] top-3 w-px bg-border" />
            <span
              data-fill
              aria-hidden
              className="absolute bottom-3 left-[5px] top-3 w-px origin-top bg-amber-500"
              style={{ transform: "scaleY(0)" }}
            />
            {steps.map((s) => (
              <li key={s.id} data-li className="relative py-2 pl-8 font-mono text-sm">
                <span
                  aria-hidden
                  className="absolute left-0 top-1/2 h-[11px] w-[11px] -translate-y-1/2 rounded-full bg-amber-500"
                />
                <span className="text-muted">{s.label}</span> · {s.title}
              </li>
            ))}
          </ol>
        </div>

        {/* Right: the cards. Stacked list on phone, pinned stage on desktop. */}
        <div className="flex flex-col gap-5 motion-safe:md:relative motion-safe:md:h-[27rem]">
          {steps.map((s, i) => (
            <article
              key={s.id}
              data-card
              className="flex flex-col rounded-3xl border border-border bg-card p-6 sm:p-8 motion-safe:md:absolute motion-safe:md:inset-0"
            >
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted">
                <span className="text-amber-500">{s.kind}</span>
                <span>
                  {String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
                </span>
              </div>

              <div className="mt-4 font-heading text-5xl font-extrabold leading-none tracking-[-0.04em] sm:text-6xl">
                {s.label}
              </div>
              <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
              {s.place && <p className="mt-1 font-mono text-xs text-muted">{s.place}</p>}
              <p className="mt-3 max-w-md text-muted">{s.detail}</p>

              <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
                {s.stat && (
                  <div className="font-mono">
                    <div className="text-2xl font-bold text-amber-500">{s.stat.value}</div>
                    <div className="text-xs text-muted">{s.stat.label}</div>
                  </div>
                )}
                {s.link && (
                  <Link
                    href={s.link.href}
                    className="font-mono text-sm text-amber-500 hover:text-amber-400"
                  >
                    {s.link.text}
                  </Link>
                )}
              </div>

              {s.built && s.built.length > 0 && (
                <div className="mt-4 border-t border-border pt-4">
                  <p className="font-mono text-xs text-muted">Also built that month</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {s.built.map((b) => (
                      <Link
                        key={b.slug}
                        href={`/projects/${b.slug}`}
                        className={`${tag} inline-flex items-center hover:border-muted`}
                      >
                        <span
                          aria-hidden
                          className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full"
                          style={{ background: b.accent }}
                        />
                        {b.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
