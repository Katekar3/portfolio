"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import AboutAvatar from "@/components/AboutAvatar";
import { story, type Beat } from "@/data/story";
import { btnOutline, btnSolid } from "@/lib/ui";

const KEY = "tour-dismissed";

const css = `
@keyframes word { from { opacity: 0; translate: 0 10px; filter: blur(4px); } }
@keyframes fill { from { scale: 0 1; } }
@keyframes bar { from { scale: 1 0; } }
main[data-tour] > section { transition: opacity .6s; }
main[data-tour] > section:not([data-lit]) { opacity: .18; }
`;

function BigStat({ stat }: { stat: NonNullable<Beat["stat"]> }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { v: stat.from };
    const write = () => {
      el.textContent = state.v.toFixed(stat.decimals) + (stat.suffix ?? "");
    };
    write();
    const tween = gsap.to(state, { v: stat.to, duration: reduce ? 0 : 2, delay: 0.8, ease: "power2.out", onUpdate: write });
    return () => {
      tween.kill();
    };
  }, [stat]);

  return (
    <div className="mt-3">
      <span ref={ref} className="font-heading text-5xl font-extrabold text-amber-500" />
      <span className="ml-3 font-mono text-xs text-muted">{stat.label}</span>
    </div>
  );
}

export default function Walkthrough() {
  const [mode, setMode] = useState<"wait" | "ask" | "tour" | "idle">("wait");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const tween = useRef<gsap.core.Tween | null>(null);

  const unlight = () => {
    const main = document.querySelector("main");
    main?.removeAttribute("data-tour");
    main?.querySelectorAll("[data-lit]").forEach((el) => el.removeAttribute("data-lit"));
  };

  const go = useCallback((i: number) => {
    const beat = story[i];
    if (!beat) return;
    setStep(i);
    setMode("tour");

    unlight();
    const main = document.querySelector("main");
    const el = (beat.target ? document.getElementById(beat.target) : main?.querySelector("section")) as HTMLElement | null;
    main?.setAttribute("data-tour", "");
    el?.setAttribute("data-lit", "");

    const top = el && beat.target ? el.getBoundingClientRect().top + window.scrollY : 0;
    const extra = el && beat.depth ? Math.max(0, el.offsetHeight - window.innerHeight) * beat.depth : 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { y: window.scrollY };
    tween.current?.kill();
    tween.current = gsap.to(state, {
      y: top + extra,
      duration: reduce ? 0 : 1.8,
      ease: "power3.inOut",
      onUpdate: () => window.scrollTo({ top: state.y, behavior: "instant" }),
    });
  }, []);

  const close = useCallback(() => {
    tween.current?.kill();
    unlight();
    setMode("idle");
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
  }, []);

  const start = () => {
    setPlaying(true);
    go(0);
  };

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    const timer = setTimeout(() => setMode(seen ? "idle" : "ask"), seen ? 0 : 2000);
    return () => {
      clearTimeout(timer);
      tween.current?.kill();
      unlight();
    };
  }, []);

  useEffect(() => {
    if (mode !== "tour") return;
    // scrolling by hand pauses the story
    const hold = () => {
      tween.current?.kill();
      setPlaying(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(step + 1);
      if (e.key === "ArrowLeft") go(step - 1);
    };
    window.addEventListener("wheel", hold, { passive: true });
    window.addEventListener("touchmove", hold, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", hold);
      window.removeEventListener("touchmove", hold);
      window.removeEventListener("keydown", onKey);
    };
  }, [mode, step, go, close]);

  if (mode === "wait") return null;

  if (mode === "idle") {
    return (
      <button
        type="button"
        onClick={start}
        className="fixed bottom-5 left-5 z-40 rounded-full border border-amber-500/60 bg-card px-4 py-3 font-mono text-xs shadow-lg hover:border-amber-500"
      >
        ▶ Story
      </button>
    );
  }

  if (mode === "ask") {
    return (
      <div className="page-in fixed inset-x-3 bottom-20 z-40 mx-auto flex max-w-lg gap-4 rounded-3xl border border-amber-500/40 bg-card p-5 shadow-2xl md:bottom-5">
        <AboutAvatar size={56} />
        <div>
          <p className="font-heading text-xl font-bold">Want the story in one minute?</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className={btnSolid} onClick={start}>
              ▶ Play it
            </button>
            <button type="button" className={btnOutline} onClick={close}>
              Explore myself
            </button>
          </div>
        </div>
      </div>
    );
  }

  const beat = story[step];
  const last = step === story.length - 1;
  const control = "rounded-full border border-border px-3 py-2 font-mono text-xs hover:border-muted disabled:opacity-30";

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {/* cinema bars */}
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-30 h-[5vh] origin-top bg-black motion-safe:animate-[bar_.6s_ease-out]" />
      <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[5vh] origin-bottom bg-black motion-safe:animate-[bar_.6s_ease-out]" />

      <div
        role="region"
        aria-label="Story walkthrough"
        className="fixed inset-x-3 bottom-[7vh] z-40 mx-auto max-w-2xl rounded-3xl border border-amber-500/40 bg-card/95 p-4 shadow-2xl backdrop-blur sm:p-6"
      >
        {/* one segment per beat; the current one fills, then moves on */}
        <div className="flex gap-1">
          {story.map((b, i) => (
            <button key={i} type="button" aria-label={`Go to ${b.chapter}`} onClick={() => go(i)} className="h-3 flex-1 py-1">
              <span className="block h-1 overflow-hidden rounded-full bg-border">
                {i < step && <span className="block h-full bg-amber-500" />}
                {i === step && (
                  <span
                    key={step}
                    onAnimationEnd={() => (last ? setPlaying(false) : go(step + 1))}
                    className="block h-full origin-left bg-amber-500 motion-safe:animate-[fill_7s_linear_forwards]"
                    style={{ animationPlayState: playing ? "running" : "paused" }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-4 flex gap-4">
          <div className="hidden shrink-0 sm:block">
            <AboutAvatar size={64} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-500">{beat.chapter}</p>
            <div key={step} aria-live="polite">
              <p className="mt-2 font-heading text-xl font-bold leading-snug sm:text-2xl">
                {beat.text.split(" ").map((w, i) => (
                  <span
                    key={i}
                    className="mr-[0.25em] inline-block motion-safe:animate-[word_.4s_ease-out_backwards]"
                    style={{ animationDelay: `${i * 70}ms` }}
                  >
                    {w}
                  </span>
                ))}
              </p>
              {beat.stat && <BigStat stat={beat.stat} />}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <button type="button" onClick={close} className="font-mono text-xs text-muted hover:text-foreground">
            Exit ✕
          </button>
          <div className="flex gap-2">
            <button type="button" className={control} onClick={() => go(step - 1)} disabled={step === 0} aria-label="Previous">
              ←
            </button>
            <button type="button" className={`${control} motion-reduce:hidden`} onClick={() => setPlaying(!playing)}>
              {playing ? "❚❚ Pause" : "▶ Play"}
            </button>
            <button type="button" className={btnSolid} onClick={() => (last ? close() : go(step + 1))}>
              {last ? "Done" : "Next →"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
