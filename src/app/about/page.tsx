import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { CTASection } from "@/components/cta-section";
import { LeadershipProfile } from "@/components/leadership-profile";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { experienceTimeline, operatingPrinciples } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "About",
  "Learn about Optivize Partners, a boutique consulting firm led by Claudia Perez for operations, retention, and scalable execution.",
  "/about"
);

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Senior operational judgment for companies ready to scale with more clarity."
        description="Optivize Partners is led by Claudia Perez, bringing more than 15 years of experience across operations, retention, payments, project management, and multicultural teams."
        primaryCta={{ href: "/schedule", label: "Schedule consultation" }}
      />
      <Section className="bg-white" eyebrow="Leadership" title="A practical partner for complex operating environments.">
        <LeadershipProfile />
      </Section>
      <Section
        eyebrow="Experience"
        title="Built from the operating realities behind retention and scale."
        description="Optivize brings together process discipline, customer lifecycle thinking, payment operations, and team enablement."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {experienceTimeline.map((item) => (
            <article key={item.title} className="rounded-lg border border-mist bg-white p-7">
              <h2 className="text-2xl font-semibold text-ink">{item.title}</h2>
              <p className="mt-4 leading-7 text-slate">{item.description}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section
        className="bg-ink text-white"
        eyebrow="Principles"
        title="The work is grounded in practical adoption."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {operatingPrinciples.map((principle) => (
            <div key={principle} className="rounded-lg border border-white/15 p-6">
              <CheckCircle2 className="h-5 w-5 text-copper" aria-hidden />
              <p className="mt-4 leading-7 text-white/80">{principle}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section
        className="bg-white"
        eyebrow="Mission"
        title="Help growing companies make the work visible, repeatable, and easier to lead."
        description="Optivize exists for leaders who want better systems without losing the human judgment that makes teams and customer relationships work."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-lg border border-mist p-7">
            <h2 className="text-2xl font-semibold text-ink">Mission</h2>
            <p className="mt-4 leading-7 text-slate">
              Turn operational complexity into clear systems that improve retention,
              accountability, and execution.
            </p>
          </article>
          <article className="rounded-lg border border-mist p-7">
            <h2 className="text-2xl font-semibold text-ink">Vision</h2>
            <p className="mt-4 leading-7 text-slate">
              A business environment where growth is supported by disciplined processes,
              trusted metrics, and teams that know how to move together.
            </p>
          </article>
        </div>
      </Section>
      <CTASection />
    </>
  );
}
