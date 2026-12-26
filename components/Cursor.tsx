"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

// Mouse follower: a soft amber ring that trails the pointer, grows over links,
// and shows a word over anything with data-cursor="Word".
// Desktop mouse only. Not rendered for touch or "reduce motion". Your normal cursor stays.
export default function Cursor() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wrap = wrapRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!fine || reduce || !wrap || !ring || !label) return;

    gsap.set(wrap, { xPercent: -50, yPercent: -50, x: -100, y: -100, autoAlpha: 0 });
    gsap.set(label, { autoAlpha: 0 });

    const moveX = gsap.quickTo(wrap, "x", { duration: 0.45, ease: "power3" });
    const moveY = gsap.quickTo(wrap, "y", { duration: 0.45, ease: "power3" });
    let visible = false;

    const onMove = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.set(wrap, { x: e.clientX, y: e.clientY });
        gsap.to(wrap, { autoAlpha: 1, duration: 0.3 });
      }
      moveX(e.clientX);
      moveY(e.clientY);
    };

    const setState = (text: string | null) => {
      if (text === null) {
        gsap.to(ring, { scale: 1, duration: 0.25, ease: "power3.out" });
        gsap.to(label, { autoAlpha: 0, duration: 0.15 });
      } else if (text) {
        label.textContent = text;
        gsap.to(ring, { scale: 2.6, duration: 0.3, ease: "power3.out" });
        gsap.to(label, { autoAlpha: 1, duration: 0.2 });
      } else {
        gsap.to(ring, { scale: 1.7, duration: 0.3, ease: "power3.out" });
        gsap.to(label, { autoAlpha: 0, duration: 0.15 });
      }
    };

    const onOver = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(
        "a, button, [data-cursor]",
      );
      setState(el ? (el.dataset.cursor ?? "") : null);
    };

    const onLeave = () => {
      visible = false;
      gsap.to(wrap, { autoAlpha: 0, duration: 0.2 });
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("mouseover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      gsap.killTweensOf([wrap, ring, label]);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="pointer-events-none invisible fixed left-0 top-0 z-[60]"
    >
      <div
        ref={ringRef}
        className="h-10 w-10 rounded-full border border-amber-500/70 bg-amber-500/10"
      />
      <span
        ref={labelRef}
        className="absolute inset-0 grid place-items-center font-mono text-[10px] uppercase tracking-widest text-amber-300"
      />
    </div>
  );
}
