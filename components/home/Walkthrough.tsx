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
@keyframes enter { from { opacity: 0; translate: 60px 0; } }
@keyframes float { 50% { translate: 0 -8px; } }
main[data-tour] > section { transition: opacity .6s; }
main[data-tour] > section:not([data-lit]) { opacity: .18; }
body:has(main[data-tour]) button[aria-label="Back to top"] { display: none; }
@media (min-width: 1100px) {
  /* make room for the narrator on the right */
  main[data-tour] > section:not(.marquee) { padding-right: 25rem; }
  main[data-tour] > section#work { max-width: none; padding-left: max(1.5rem, calc((100% - 97rem) / 2)); }
  main[data-tour] h1 { font-size: clamp(3rem, 9vw, 9rem); }
}
@media (max-width: 1099px) {
  main[data-tour] > section[data-lit] { padding-bottom: 45vh; }
}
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
    <div className="mt-2">
      <span ref={ref} className="font-heading text-4xl font-extrabold text-amber-500 min-[1100px]:text-5xl" />
      <span className="ml-3 font-mono text-xs text-muted">{stat.label}</span>
    </div>
  );
}

export default function Walkthrough() {
  const [mode, setMode] = useState<"wait" | "ask" | "tour" | "idle">("wait");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [voice, setVoice] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [talking, setTalking] = useState(false);
  const tween = useRef<gsap.core.Tween | null>(null);
  const barDone = useRef(false);
  const speechDone = useRef(true);

  const unlight = () => {
    const main = document.querySelector("main");
    main?.removeAttribute("data-tour");
    main?.querySelectorAll("[data-lit]").forEach((el) => el.removeAttribute("data-lit"));
  };

  const go = useCallback((i: number) => {
    const beat = story[i];
    if (!beat) return;
    barDone.current = false;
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
    audioRef.current?.pause();
    unlight();
    setMode("idle");
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
  }, []);

  const start = () => {
    // phones only allow sound that starts from a tap, so unlock it here
    audioRef.current ??= new Audio();
    audioRef.current.src = "/audio/story-0.mp3";
    audioRef.current.play().catch(() => {});
    setPlaying(true);
    go(0);
  };

  // move on only when the timer AND the voice have both finished
  const advance = useCallback(() => {
    if (!barDone.current || !speechDone.current) return;
    if (step === story.length - 1) setPlaying(false);
    else go(step + 1);
  }, [step, go]);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    const timer = setTimeout(() => setMode(seen ? "idle" : "ask"), seen ? 0 : 2000);
    return () => {
      clearTimeout(timer);
      tween.current?.kill();
      audioRef.current?.pause();
      unlight();
    };
  }, []);

  // load the recorded line for this step
  useEffect(() => {
    const audio = audioRef.current;
    speechDone.current = true;
    if (mode !== "tour" || !voice || !audio) return;
    speechDone.current = false;
    audio.src = `/audio/story-${step}.mp3`;
    audio.onplaying = () => setTalking(true);
    audio.onpause = () => setTalking(false);
    audio.onended = audio.onerror = () => {
      speechDone.current = true;
      setTalking(false);
      advance();
    };
    return () => {
      audio.onplaying = audio.onpause = audio.onended = audio.onerror = null;
      audio.pause();
      setTalking(false);
    };
  }, [mode, step, voice, advance]);

  // play / pause without restarting the line
  useEffect(() => {
    const audio = audioRef.current;
    if (mode !== "tour" || !voice || !audio) return;
    if (!playing) audio.pause();
    else if (!audio.ended) {
      audio.play().catch(() => {
        speechDone.current = true;
      });
    }
  }, [mode, step, voice, playing]);

  useEffect(() => {
    if (mode !== "tour") return;
    // scrolling by hand pauses the story
    const hold = () => {
      tween.current?.kill();
      setPlaying(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") {
        if (step === story.length - 1) close();
        else go(step + 1);
      }
      if (e.key === " ") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
      if (e.key.toLowerCase() === "m") setVoice((v) => !v);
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
  const hint = "rounded-md border border-border bg-card px-2 py-1 hover:border-amber-500 hover:text-foreground";
  const next = () => (last ? close() : go(step + 1));

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-30 h-[5vh] origin-top bg-black motion-safe:animate-[bar_.6s_ease-out]" />
      <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[5vh] origin-bottom bg-black motion-safe:animate-[bar_.6s_ease-out]" />

      {/* Phone: compact sheet. Wide screens: free-standing narrator on the right. */}
      <div
        role="region"
        aria-label="Story walkthrough"
        className="fixed inset-x-3 bottom-[6vh] z-40 mx-auto flex max-h-[86vh] max-w-xl flex-col gap-3 overflow-y-auto rounded-3xl border border-amber-500/40 bg-card p-4 motion-safe:animate-[enter_.7s_ease-out] min-[1100px]:inset-x-auto min-[1100px]:right-6 min-[1100px]:top-[7vh] min-[1100px]:bottom-[7vh] min-[1100px]:w-[22rem] min-[1100px]:justify-center min-[1100px]:border-0 min-[1100px]:bg-transparent"
      >
        <div className="hidden justify-center py-3 motion-safe:animate-[float_4s_ease-in-out_infinite] min-[1100px]:flex">
          <div className={`rounded-full p-2 ring-2 transition-all ${talking ? "ring-amber-500 shadow-[0_0_50px_rgba(245,158,11,0.45)]" : "ring-amber-500/40"}`}>
            <AboutAvatar size={140} />
          </div>
        </div>

        {/* speech bubble */}
        <div
          onClick={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            if (e.clientX - box.left < box.width / 3) go(step - 1);
            else next();
          }}
          className="relative cursor-pointer select-none min-[1100px]:rounded-3xl min-[1100px]:border min-[1100px]:border-amber-500/40 min-[1100px]:bg-card min-[1100px]:p-5 min-[1100px]:shadow-2xl"
        >
          <span aria-hidden className="absolute -top-2 left-1/2 hidden h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-amber-500/40 bg-card min-[1100px]:block" />
          <div className="flex items-center gap-3">
            <span className="min-[1100px]:hidden">
              <AboutAvatar size={40} />
            </span>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-500">{beat.chapter}</p>
          </div>
          <div key={step} aria-live="polite">
            <p className="mt-2 font-heading text-lg font-bold leading-snug min-[1100px]:text-2xl">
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

        <div className="flex gap-1">
          {story.map((b, i) => (
            <button key={i} type="button" aria-label={`Go to ${b.chapter}`} onClick={() => go(i)} className="h-3 flex-1 py-1">
              <span className="block h-1 overflow-hidden rounded-full bg-border">
                {i < step && <span className="block h-full bg-amber-500" />}
                {i === step && (
                  <span
                    key={step}
                    onAnimationEnd={() => {
                      barDone.current = true;
                      advance();
                    }}
                    className="block h-full origin-left bg-amber-500 motion-safe:animate-[fill_7s_linear_forwards]"
                    style={{ animationPlayState: playing ? "running" : "paused" }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] text-muted">
          <button type="button" className={hint} onClick={close}>
            <span className="hidden md:inline">Esc </span>exit
          </button>
          <button type="button" className={`${hint} hidden md:inline`} onClick={next}>
            ← → move
          </button>
          <button type="button" className={`${hint} motion-reduce:hidden`} onClick={() => setPlaying(!playing)}>
            <span className="hidden md:inline">Space </span>
            {playing ? "pause" : "play"}
          </button>
          <button type="button" className={hint} aria-pressed={voice} onClick={() => setVoice(!voice)}>
            <span className="hidden md:inline">M </span>
            {voice ? "mute" : "sound"}
          </button>
          <span className="md:hidden">tap the text for next</span>
          <a href="https://elevenlabs.io" target="_blank" rel="noreferrer" className="w-full text-center hover:text-foreground">
            Voice: elevenlabs.io
          </a>
        </div>
      </div>
    </>
  );
}
