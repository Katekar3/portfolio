import WhatBroke from "@/components/WhatBroke";
import { site } from "@/data/site";
import { container } from "@/lib/ui";
import SectionTitle, { Accent } from "./SectionTitle";

// What broke + currently learning, merged into one section.
// WhatBroke is reused as-is for now (restyle comes next).
export default function LabNotes() {
  return (
    <section id="lab" className="border-t border-border">
      <div className={`${container} py-24`}>
        <SectionTitle kicker="03 / Lab notes">
          Bugs, fixes &amp; <Accent>learning</Accent>
        </SectionTitle>

        <WhatBroke />

        {site.learning.length > 0 && (
          <div className="mt-16">
            <h3 className="mb-4 font-mono text-sm uppercase tracking-widest text-muted">
              Currently learning
            </h3>
            <ul className="flex flex-wrap gap-3">
              {site.learning.map((item) => (
                <li
                  key={item.label}
                  className="rounded-full border border-border bg-card px-5 py-2.5"
                >
                  <span className="font-semibold">{item.label}</span>
                  {item.note && (
                    <span className="ml-2 font-mono text-xs text-muted">{item.note}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
