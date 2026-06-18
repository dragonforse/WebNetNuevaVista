import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { CTASection } from "@/components/cta-section";
import { MethodologyTimeline } from "@/components/methodology-timeline";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { consultationSteps, engagementModels } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Methodology",
  "A practical consulting methodology for diagnosing, designing, implementing, enabling, and measuring operational systems.",
  "/methodology"
);

export default function MethodologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Methodology"
        title="A disciplined consulting process designed for adoption."
        description="The work moves from diagnosis to implementation without losing the practical detail teams need to keep using the system after launch."
        primaryCta={{ href: "/schedule", label: "Schedule consultation" }}
      />
      <Section className="bg-white">
        <MethodologyTimeline />
      </Section>
      <Section
        eyebrow="Timeline"
        title="Structured enough to create momentum, flexible enough for real operating constraints."
        description="Engagements are shaped around urgency, team capacity, and the number of workflows or customer journeys involved."
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {engagementModels.map((model) => (
            <article key={model.title} className="rounded-lg border border-mist bg-white p-7">
              <p className="text-sm font-semibold text-teal">{model.duration}</p>
              <h2 className="mt-4 text-2xl font-semibold text-ink">{model.title}</h2>
              <p className="mt-4 leading-7 text-slate">{model.description}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section
        className="bg-ink text-white"
        eyebrow="Discovery"
        title="What happens in the first consultation."
        description="The first call is designed to quickly determine fit, priority, and the most useful next step."
      >
        <div className="grid gap-4">
          {consultationSteps.map((step, index) => (
            <div
              key={step}
              className="grid gap-4 rounded-lg border border-white/15 p-5 md:grid-cols-[64px_1fr]"
            >
              <span className="text-2xl font-semibold text-copper">0{index + 1}</span>
              <p className="leading-7 text-white/80">{step}</p>
            </div>
          ))}
        </div>
        <Link
          href="/schedule"
          className="focus-ring mt-8 inline-flex items-center gap-2 font-semibold text-white"
        >
          Schedule the first conversation <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </Section>
      <Section
        className="bg-white"
        eyebrow="Adoption criteria"
        title="A strong operating model has to survive Monday morning."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {["Clear ownership for every recurring decision.", "Documentation that teams can maintain.", "Metrics tied to real management conversations."].map((item) => (
            <div key={item} className="rounded-lg border border-mist p-6">
              <CheckCircle2 className="h-5 w-5 text-teal" aria-hidden />
              <p className="mt-4 leading-7 text-slate">{item}</p>
            </div>
          ))}
        </div>
      </Section>
      <CTASection />
    </>
  );
}
