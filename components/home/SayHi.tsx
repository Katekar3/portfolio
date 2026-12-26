import EmailActions from "@/components/EmailActions";
import { site } from "@/data/site";
import { btnOutline, container } from "@/lib/ui";
import SectionTitle, { Accent } from "./SectionTitle";

// Footer-style closer with a giant email. No phone number, ever.
export default function SayHi() {
  return (
    <section id="contact" className="border-t border-border">
      <div className={`${container} py-28`}>
        <SectionTitle
          kicker="04 / Say hi"
          sub="A question, an idea, or just curious about something I built?"
        >
          Say <Accent>hi</Accent>
        </SectionTitle>

        <a
          href={`mailto:${site.links.email}`}
          className="mt-10 block break-all font-heading text-[clamp(1.5rem,5.5vw,4.5rem)] font-bold leading-tight tracking-tight transition-colors hover:text-amber-500"
        >
          {site.links.email}
        </a>

        <div className="mt-8 flex flex-wrap gap-3">
          <EmailActions email={site.links.email} className={btnOutline} />
          <a href={site.links.github} target="_blank" rel="noreferrer" className={btnOutline}>
            GitHub ↗
          </a>
          <a href={site.links.linkedin} target="_blank" rel="noreferrer" className={btnOutline}>
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}
