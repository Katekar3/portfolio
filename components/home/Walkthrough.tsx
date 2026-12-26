"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { story } from "@/data/story";
import { btnOutline, btnSolid } from "@/lib/ui";

const KEY = "tour-dismissed";

export default function Walkthrough() {
  const [mode, setMode] = useState<"wait" | "ask" | "tour" | "idle">("wait");
  const [step, setStep] = useState(0);
  const tween = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    const timer = setTimeout(() => setMode(seen ? "idle" : "ask"), seen ? 0 : 2000);

    // if the visitor scrolls by hand, let go of the page
    const stop = () => tween.current?.kill();
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    return () => {
      clearTimeout(timer);
      stop();
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
    };
  }, []);

  const go = (i: number) => {
    setStep(i);
    setMode("tour");
    const el = story[i].target ? document.getElementById(story[i].target) : null;
    const to = el ? el.getBoundingClientRect().top + window.scrollY : 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { y: window.scrollY };
    tween.current?.kill();
    tween.current = gsap.to(state, {
      y: to,
      duration: reduce ? 0 : 1.4,
      ease: "power3.inOut",
      onUpdate: () => window.scrollTo({ top: state.y, behavior: "instant" }),
    });
  };

  const close = () => {
    tween.current?.kill();
    setMode("idle");
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
  };

  if (mode === "wait") return null;

  if (mode === "idle") {
    return (
      <button
        type="button"
        onClick={() => go(0)}
        className="fixed bottom-5 left-5 z-40 rounded-full border border-amber-500/60 bg-card px-4 py-3 font-mono text-xs shadow-lg hover:border-amber-500"
      >
        ▶ Tour
      </button>
    );
  }

  const last = step === story.length - 1;

  return (
    <div
      role="region"
      aria-label="Site walkthrough"
      onKeyDown={(e) => e.key === "Escape" && close()}
      className="page-in fixed inset-x-3 bottom-20 z-40 mx-auto max-w-lg rounded-3xl border border-amber-500/40 bg-card p-5 shadow-2xl md:bottom-5"
    >
      {mode === "ask" ? (
        <>
          <p className="font-heading text-xl font-bold">New here? I can show you around.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className={btnSolid} onClick={() => go(0)}>
              Walk me through
            </button>
            <button type="button" className={btnOutline} onClick={close}>
              Explore myself
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest">
            <span className="text-amber-500">{story[step].chapter}</span>
            <button type="button" onClick={close} className="text-muted hover:text-foreground">
              Skip ✕
            </button>
          </div>
          <p key={step} aria-live="polite" className="page-in mt-3 min-h-14 text-lg leading-snug">
            {story[step].text}
          </p>
          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex gap-2">
              {story.map((s, i) => (
                <button
                  key={s.chapter}
                  type="button"
                  aria-label={`Go to ${s.chapter}`}
                  onClick={() => go(i)}
                  className={`h-2 rounded-full transition-all ${i === step ? "w-6 bg-amber-500" : "w-2 bg-border"}`}
                />
              ))}
            </div>
            <button type="button" className={btnSolid} onClick={() => (last ? close() : go(step + 1))}>
              {last ? "Done" : "Next →"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
