"use client";

import { useEffect, useRef, useState } from "react";

type Shot = { src: string; caption: string };

// Laptop: the section sticks and vertical scroll slides the shots sideways.
// Phone / reduced motion: a normal swipe strip.
export default function ScreenGallery({ shots, accent }: { shots: Shot[]; accent: string }) {
  const outerRef = useRef<HTMLElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState<Shot | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const view = viewRef.current;
    const track = trackRef.current;
    if (!outer || !view || !track) return;

    const query = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let distance = 0; // how far the strip has to travel

    const show = (progress: number) => {
      const p = Math.min(1, Math.max(0, progress));
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      if (countRef.current) countRef.current.textContent = String(1 + Math.round(p * (shots.length - 1)));
    };

    const onPageScroll = () => {
      if (!query.matches || distance <= 0) return;
      const p = Math.min(1, Math.max(0, -outer.getBoundingClientRect().top / distance));
      view.scrollLeft = 0;
      track.style.transform = `translate3d(${-p * distance}px, 0, 0)`;
      show(p);
    };

    const onSwipe = () => {
      if (query.matches) return;
      show(view.scrollLeft / Math.max(1, view.scrollWidth - view.clientWidth));
    };

    const measure = () => {
      track.style.transform = "";
      distance = query.matches ? Math.max(0, track.scrollWidth - view.clientWidth) : 0;
      outer.style.height = distance > 0 ? `${window.innerHeight + distance}px` : "";
      onPageScroll();
      onSwipe();
    };

    measure();
    const watcher = new ResizeObserver(measure);
    watcher.observe(view);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onPageScroll, { passive: true });
    view.addEventListener("scroll", onSwipe, { passive: true });
    return () => {
      watcher.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onPageScroll);
      view.removeEventListener("scroll", onSwipe);
    };
  }, [shots]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section ref={outerRef} className="py-16 lg:motion-safe:py-0">
      <div className="lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:flex lg:motion-safe:h-screen lg:motion-safe:flex-col lg:motion-safe:justify-center">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-heading text-4xl font-extrabold tracking-[-0.035em] sm:text-6xl">Screens</h2>
          <p className="font-mono text-sm text-muted">
            <span ref={countRef} style={{ color: accent }}>1</span> / {shots.length}
          </p>
        </div>

        <div className="mt-5 h-1 overflow-hidden rounded-full bg-border">
          <div ref={barRef} className="h-full origin-left" style={{ background: accent, transform: "scaleX(0)" }} />
        </div>

        <div
          ref={viewRef}
          className="mt-8 snap-x snap-mandatory overflow-x-auto pb-3 lg:motion-safe:snap-none lg:motion-safe:overflow-hidden"
        >
          <ul ref={trackRef} className="flex w-max gap-6">
            {shots.map((s, i) => (
              <li key={s.src} className="w-[82vw] shrink-0 snap-center sm:w-[34rem] lg:w-[min(62vw,52rem)]">
                <button
                  type="button"
                  onClick={() => setOpen(s)}
                  data-cursor="Zoom"
                  className="group block w-full overflow-hidden rounded-[2rem] border border-border bg-card p-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.src}
                    alt={s.caption}
                    loading="lazy"
                    className="h-56 w-full rounded-2xl object-contain transition-transform duration-500 group-hover:scale-[1.03] sm:h-80 lg:h-[56vh]"
                  />
                </button>
                <p className="mt-3 flex gap-3 text-sm text-muted">
                  <span className="font-mono" style={{ color: accent }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.caption}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={open.caption}
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[45] flex flex-col items-center justify-center gap-4 bg-black/90 p-4 sm:p-10"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={open.src} alt={open.caption} className="max-h-[80vh] max-w-full rounded-2xl object-contain" />
          <p className="text-center text-sm text-white/80">{open.caption}</p>
          <button type="button" autoFocus className="rounded-full border border-white/30 px-4 py-2 font-mono text-sm text-white">
            Close
          </button>
        </div>
      )}
    </section>
  );
}
