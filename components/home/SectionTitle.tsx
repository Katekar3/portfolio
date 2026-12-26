import type { ReactNode } from "react";

// Section header: small mono kicker + big display title (+ optional line under it)
export default function SectionTitle({
  kicker,
  sub,
  children,
}: {
  kicker: string;
  sub?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-muted">{kicker}</p>
      <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-6xl">
        {children}
      </h2>
      {sub && <p className="mt-4 max-w-xl text-muted">{sub}</p>}
    </div>
  );
}

// The one serif-italic amber word inside a heading
export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-serif font-normal italic text-amber-500">{children}</em>;
}
