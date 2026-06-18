import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { CTASection } from "@/components/cta-section";
import { IndustryGrid } from "@/components/industry-grid";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { industries } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Industries",
  "Consulting for subscription businesses, service organizations, scaleups, and remote teams that need operational clarity and stronger retention.",
  "/industries"
);

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="For organizations where customer value depends on operating discipline."
        description="Optivize works best with teams whose growth depends on retention, workflow clarity, recurring revenue, and leadership alignment."
        primaryCta={{ href: "/schedule", label: "Schedule consultation" }}
      />
      <Section>
        <IndustryGrid headingLevel="h2" />
      </Section>
      <Section
        className="bg-white"
        eyebrow="Signals"
        title="Common symptoms that indicate the operating model needs attention."
        description="Optivize looks for the points where customer value, team coordination, and recurring execution start to drift apart."
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {industries.map((industry) => (
            <article key={industry.title} className="rounded-lg border border-mist p-7">
              <h2 className="text-2xl font-semibold text-ink">{industry.title}</h2>
              <ul className="mt-5 space-y-3">
                {industry.signals.map((signal) => (
                  <li key={signal} className="flex gap-3 leading-7 text-slate">
                    <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-teal" aria-hidden />
                    {signal}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>
      <Section
        className="bg-ink text-white"
        eyebrow="Fit"
        title="Best-fit teams are ready to make the system visible."
        description="The work is most valuable when leaders can share real process examples, customer friction, team constraints, and the metrics they want to trust."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {["A business priority is already clear.", "Leadership is willing to change operating habits.", "The team needs practical adoption, not a report."].map((item) => (
            <div key={item} className="rounded-lg border border-white/15 p-6">
              <CheckCircle2 className="h-5 w-5 text-copper" aria-hidden />
              <p className="mt-4 leading-7 text-white/80">{item}</p>
            </div>
          ))}
        </div>
      </Section>
      <CTASection />
    </>
  );
}
