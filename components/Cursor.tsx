"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

// Amber ring that trails a real mouse. Touch input never shows it.
export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.set(ring, { xPercent: -50, yPercent: -50 });
    const x = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
    const y = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        ring.style.opacity = "0";
        return;
      }
      ring.style.opacity = "1";
      x(e.clientX);
      y(e.clientY);

      const el = (e.target as Element).closest?.("[data-cursor], a, button");
      const word = el?.closest("[data-cursor]")?.getAttribute("data-cursor") ?? "";
      const size = word ? 88 : el ? 56 : 32;
      ring.style.width = `${size}px`;
      ring.style.height = `${size}px`;
      if (wordRef.current) wordRef.current.textContent = word;
    };
    const hide = () => {
      ring.style.opacity = "0";
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", move);
    document.documentElement.addEventListener("mouseleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      document.documentElement.removeEventListener("mouseleave", hide);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-50 flex h-8 w-8 items-center justify-center rounded-full border border-amber-500 bg-amber-500/10 opacity-0 transition-[width,height,opacity] duration-200"
    >
      <span ref={wordRef} className="font-mono text-xs uppercase text-amber-300" />
    </div>
  );
}
