"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const up = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { y: window.scrollY };
    gsap.to(state, {
      y: 0,
      duration: reduce ? 0 : 1.1,
      ease: "power3.inOut",
      onUpdate: () => window.scrollTo({ top: state.y, behavior: "instant" }),
    });
  };

  return (
    <button
      type="button"
      onClick={up}
      aria-label="Back to top"
      className={`fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 text-xl text-black shadow-lg transition-all duration-300 hover:-translate-y-1 ${
        show ? "opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      ↑
    </button>
  );
}
