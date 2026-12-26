"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { Step } from "@/lib/journey";
import { container, tag } from "@/lib/ui";
import SectionTitle, { Accent } from "./SectionTitle";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const C = 200; // centre of the 400x400 dial

// One full turn of the hand = one year. Each month = 30 degrees.
function toMonths(date: string, baseYear: number) {
  const y = Number(date.slice(0, 4));
  const m = Number(date.slice(5, 7));
  const d = Number(date.slice(8, 10));
  return (y - baseYear) * 12 + (m - 1) + (d - 1) / 31;
}

function polar(months: number, radius: number) {
  const a = (months * 30 * Math.PI) / 180;
  return {
    x: (C + radius * Math.sin(a)).toFixed(2),
    y: (C - radius * Math.cos(a)).toFixed(2),
  };
}

export default function Journey({ steps }: { steps: Step[] }) {
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const labelRefs = useRef<(SVGTextElement | null)[]>([]);
  const trailRef = useRef<SVGPathElement>(null);
  const handRef = useRef<SVGLineElement>(null);
  const tipRef = useRef<SVGCircleElement>(null);
  const yearRef = useRef<SVGTextElement>(null);
  const monthRef = useRef<SVGTextElement>(null);
  const [active, setActive] = useState(0);
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  const lastDated = [...steps].reverse().find((s) => s.date)?.date ?? "2024-01-01";
  const baseYear = Number((steps[0]?.date || lastDated).slice(0, 4));
  const stops = steps.map((s) => toMonths(s.date || today || lastDated, baseYear));
  const first = stops[0] ?? 0;
  const last = stops[stops.length - 1] ?? 0;

  // The path is a spiral, so each year sits a bit further out than the one before
  const radius = (m: number) => 70 + (m * 84) / Math.max(last, 1);
  const spiral = (to: number) => {
    const pts: string[] = [];
    for (let m = first; m < to; m += 0.25) {
      const p = polar(m, radius(m));
      pts.push(`${p.x},${p.y}`);
    }
    const end = polar(to, radius(to));
    pts.push(`${end.x},${end.y}`);
    return "M" + pts.join(" L");
  };

  useEffect(() => {
    if (stops.length === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { m: stops[0] };
    let current = stops[0];

    const draw = () => {
      const m = state.m;
      const p = polar(m, radius(m));
      const whole = Math.floor(m + 0.01);
      trailRef.current?.setAttribute("d", spiral(m));
      handRef.current?.setAttribute("x2", p.x);
      handRef.current?.setAttribute("y2", p.y);
      tipRef.current?.setAttribute("cx", p.x);
      tipRef.current?.setAttribute("cy", p.y);
      if (yearRef.current) yearRef.current.textContent = String(baseYear + Math.floor(whole / 12));
      if (monthRef.current) monthRef.current.textContent = MONTHS[whole % 12];
      labelRefs.current.forEach((label, i) => {
        label?.setAttribute(
          "class",
          i === whole % 12
            ? "fill-amber-500 font-mono text-[15px] font-bold"
            : "fill-current font-mono text-[11px] text-muted",
        );
      });
      dotRefs.current.forEach((dot, i) => {
        dot?.setAttribute("class", m >= stops[i] - 0.05 ? "fill-amber-500" : "fill-border");
      });
    };

    const update = () => {
      const anchor = window.innerHeight * (window.innerWidth >= 768 ? 0.5 : 0.72);
      if (cardRefs.current.slice(0, stops.length).some((el) => !el?.parentElement)) return; // leaving the page
      const centres = cardRefs.current.slice(0, stops.length).map((el) => {
        const r = el!.parentElement!.getBoundingClientRect(); // the wrapper doesn't rotate
        return r.top + r.height / 2;
      });

      let target = stops[0];
      let index = 0;
      for (let i = 0; i < centres.length; i++) {
        if (anchor < centres[i]) break;
        target = stops[i];
        index = i;
        if (i < centres.length - 1 && anchor < centres[i + 1]) {
          const f = (anchor - centres[i]) / (centres[i + 1] - centres[i]);
          // rest at each stop, then sweep smoothly to the next one
          let t = Math.min(1, Math.max(0, (f - 0.2) / 0.6));
          t = t * t * (3 - 2 * t);
          target = stops[i] + (stops[i + 1] - stops[i]) * t;
          if (f > 0.5) index = i + 1;
          break;
        }
      }
      setActive(index);

      if (Math.abs(target - current) < 0.001) return;
      current = target;
      gsap.to(state, {
        m: target,
        duration: reduce ? 0 : 0.8,
        ease: "power3.out",
        overwrite: true,
        onUpdate: draw,
      });
    };

    draw();
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      gsap.killTweensOf(state);
    };
    // steps come from the server and don't change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [steps, today]);

  if (steps.length === 0) return null;
  const start = polar(first, radius(first));
  const here = polar(stops[active] ?? first, radius(stops[active] ?? first));

  return (
    <section id="journey" className="relative w-full overflow-x-clip border-t border-border py-24">
      <div className={container}>
        <SectionTitle
          kicker="03 / Journey"
          sub="School, hackathons and programs. One turn of the hand is one year."
        >
          How I got <Accent>here</Accent>
        </SectionTitle>

        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-start md:gap-16">
          <div
            aria-hidden
            className="sticky top-0 z-10 bg-background py-3 motion-reduce:hidden md:top-[calc(50vh-14rem)] md:w-[45%]"
          >
            <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-[14rem] md:max-w-md">
              <circle cx={C} cy={C} r={196} fill="none" className="stroke-border" />
              {Array.from({ length: 60 }, (_, i) => {
                const a = polar(i / 5, i % 5 === 0 ? 184 : 190);
                const b = polar(i / 5, 196);
                return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="stroke-border" />;
              })}
              {MONTHS.map((name, i) => {
                const p = polar(i, 170);
                return (
                  <text
                    key={name}
                    ref={(el) => {
                      labelRefs.current[i] = el;
                    }}
                    x={p.x}
                    y={p.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fill-current font-mono text-[11px] text-muted"
                  >
                    {name}
                  </text>
                );
              })}

              <path d={spiral(last)} fill="none" strokeWidth={2} strokeDasharray="2 5" className="stroke-border" />
              <path ref={trailRef} d={spiral(first)} fill="none" strokeWidth={4} strokeLinecap="round" className="stroke-amber-500" />
              <line ref={handRef} x1={C} y1={C} x2={start.x} y2={start.y} strokeWidth={3} strokeLinecap="round" className="stroke-amber-500" />
              {stops.map((m, i) => {
                const p = polar(m, radius(m));
                return (
                  <circle
                    key={steps[i].id}
                    ref={(el) => {
                      dotRefs.current[i] = el;
                    }}
                    cx={p.x}
                    cy={p.y}
                    r={6}
                    className="fill-border"
                  />
                );
              })}
              <circle
                key={active}
                cx={here.x}
                cy={here.y}
                r={10}
                fill="none"
                strokeWidth={2}
                className="origin-center stroke-amber-500 [transform-box:fill-box] motion-safe:animate-ping"
              />
              <circle ref={tipRef} cx={start.x} cy={start.y} r={9} strokeWidth={2} className="fill-background stroke-amber-500" />

              <circle cx={C} cy={C} r={50} className="fill-card stroke-border" />
              <text ref={yearRef} x={C} y={C - 6} textAnchor="middle" dominantBaseline="central" className="fill-current font-heading text-[30px] font-extrabold">
                {baseYear}
              </text>
              <text ref={monthRef} x={C} y={C + 22} textAnchor="middle" dominantBaseline="central" className="fill-amber-500 font-mono text-[13px]">
                {MONTHS[Math.floor(first) % 12]}
              </text>
            </svg>
          </div>

          <div className="flex flex-1 flex-col gap-8 motion-safe:md:gap-0">
            {steps.map((s, i) => {
              const state =
                i === active
                  ? "border-amber-500/60 shadow-2xl shadow-amber-500/10"
                  : i < active
                    ? "border-border motion-safe:opacity-30 motion-safe:md:-rotate-3 motion-safe:md:scale-95"
                    : "border-border motion-safe:opacity-20 motion-safe:md:translate-x-10 motion-safe:md:rotate-6";
              // each line of a card ticks in a little after the one above it
              const line = `motion-safe:transition-all motion-safe:duration-500 ${
                i <= active ? "" : "motion-safe:translate-y-5 motion-safe:opacity-0"
              }`;
              const delay = (n: number) => ({ transitionDelay: `${n * 110}ms` });

              return (
                <div key={s.id} className="flex items-center motion-safe:md:min-h-[70vh]">
                  <article
                    ref={(el) => {
                      cardRefs.current[i] = el;
                    }}
                    className={`w-full rounded-3xl border bg-card p-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-8 md:origin-[-25%_50%] ${state}`}
                  >
                    <div style={delay(1)} className={`${line} font-heading text-4xl font-extrabold leading-none tracking-[-0.04em] sm:text-6xl`}>
                      {s.label}
                    </div>

                    {s.entries.map((e, n) => (
                      <div key={e.title} style={delay(n + 2)} className={`${line} mt-6`}>
                        <p className="font-mono text-xs uppercase tracking-widest text-amber-500">{e.kind}</p>
                        <h3 className="mt-2 text-xl font-semibold">{e.title}</h3>
                        {e.place && <p className="mt-1 font-mono text-xs text-muted">{e.place}</p>}
                        <p className="mt-2 max-w-md text-muted">{e.detail}</p>
                        {e.stat && (
                          <p className="mt-3 font-mono">
                            <span className="text-3xl font-bold text-amber-500">{e.stat.value}</span>
                            <span className="ml-2 text-xs text-muted">{e.stat.label}</span>
                          </p>
                        )}
                      </div>
                    ))}

                    {s.link && (
                      <div style={delay(s.entries.length + 2)} className={`${line} mt-5`}>
                        <Link href={s.link.href} className="font-mono text-sm text-amber-500 hover:text-amber-400">
                          {s.link.text}
                        </Link>
                      </div>
                    )}

                    {s.built && s.built.length > 0 && (
                      <div style={delay(s.entries.length + 2)} className={`${line} mt-6 border-t border-border pt-4`}>
                        <p className="font-mono text-xs text-muted">Also built that month</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {s.built.map((b) => (
                            <Link key={b.slug} href={`/projects/${b.slug}`} className={`${tag} inline-flex items-center hover:border-muted`}>
                              <span aria-hidden className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full" style={{ background: b.accent }} />
                              {b.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
