"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const dots = (color: string) => `radial-gradient(${color} 1.2px, transparent 1.2px)`;
const torch = "radial-gradient(220px circle at var(--x) var(--y), black, transparent)";

// Dim dot grid, plus a bright copy that only shows in a circle around the mouse
export default function DotGlow() {
  const rootRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const glow = glowRef.current;
    if (!root || !glow || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pos = { x: 0, y: 0 };
    const apply = () => {
      root.style.setProperty("--x", `${pos.x}px`);
      root.style.setProperty("--y", `${pos.y}px`);
    };
    const toX = gsap.quickTo(pos, "x", { duration: 0.6, ease: "power3.out", onUpdate: apply });
    const toY = gsap.quickTo(pos, "y", { duration: 0.6, ease: "power3.out", onUpdate: apply });

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = root.getBoundingClientRect();
      glow.style.opacity = "1";
      toX(e.clientX - box.left);
      toY(e.clientY - box.top);
    };

    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      gsap.killTweensOf(pos);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div
        className="absolute inset-0"
        style={{ backgroundImage: dots("rgba(243,236,228,0.09)"), backgroundSize: "28px 28px" }}
      />
      <div ref={glowRef} className="absolute inset-0 opacity-0 transition-opacity duration-500">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: dots("rgba(245,158,11,0.9)"),
            backgroundSize: "28px 28px",
            maskImage: torch,
            WebkitMaskImage: torch,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(260px circle at var(--x) var(--y), rgba(245,158,11,0.10), transparent 70%)",
          }}
        />
      </div>
    </div>
  );
}
