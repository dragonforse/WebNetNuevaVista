import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { ServicesGrid } from "@/components/services-grid";
import { engagementModels, services } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Services",
  "Operational strategy, retention consulting, subscription optimization, change management, and leadership enablement for growing companies.",
  "/services"
);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Consulting services for the systems growth depends on."
        description="Optivize combines operational diagnosis, retention strategy, subscription workflow improvement, and leadership enablement into practical consulting engagements."
        primaryCta={{ href: "/schedule", label: "Schedule consultation" }}
        secondaryCta={{ href: "/methodology", label: "View methodology" }}
      />
      <Section>
        <ServicesGrid />
      </Section>

      <Section
        className="bg-white"
        eyebrow="Service depth"
        title="Each engagement connects the business problem to tangible operating assets."
        description="The work is scoped around what the team needs to understand, change, document, and adopt."
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {services.map((service) => (
            <article key={service.title} className="rounded-lg border border-mist p-7">
              <p className="eyebrow">{service.eyebrow}</p>
              <h2 className="mt-4 text-2xl font-semibold text-ink">{service.title}</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-copper">
                    Best for
                  </p>
                  <ul className="mt-4 space-y-3">
                    {service.bestFor.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-slate">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-teal" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-copper">
                    Deliverables
                  </p>
                  <ul className="mt-4 space-y-3">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-slate">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-teal" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        className="bg-ivory"
        eyebrow="Engagement models"
        title="Choose the level of support that matches the decision in front of you."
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
        <div className="mt-8">
          <ButtonLink href="/contact" variant="secondary">
            Discuss the right scope
          </ButtonLink>
        </div>
      </Section>
      <CTASection />
    </>
  );
}
