import type { ReactNode } from "react";

// All the motion CSS in one place: page fade-in and reveal-on-scroll.
// Browsers without scroll animations just show the content normally.
const css = `
@keyframes page-in { from { opacity: 0; translate: 0 24px; } }
@keyframes rise { from { opacity: 0; translate: 0 48px; } }
@media (prefers-reduced-motion: no-preference) {
  .page-in { animation: page-in .6s cubic-bezier(.22,1,.36,1) backwards; }
  @supports (animation-timeline: view()) {
    .rise,
    main > section:not(:first-child):not(#journey):not(.marquee) > div {
      animation: rise linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 40%;
    }
  }
}
`;

export default function PageIn({ children }: { children: ReactNode }) {
  return (
    <div className="page-in flex w-full flex-1 flex-col">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {children}
    </div>
  );
}
