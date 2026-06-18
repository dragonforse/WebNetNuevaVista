import type { Metadata } from "next";
import { Mail } from "lucide-react";
import Link from "next/link";
import { CalendlyEmbed } from "@/components/calendly-embed";
import { ConsultationPrep } from "@/components/consultation-prep";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { consultationSteps, site } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Schedule Consultation",
  "Schedule a discovery consultation with Optivize Partners to discuss operations, retention, and scalable execution priorities.",
  "/schedule"
);

export default function SchedulePage() {
  return (
    <>
      <PageHero
        eyebrow="Schedule consultation"
        title="Book a focused discovery conversation."
        description="Use the consultation to clarify your highest-priority operational or retention challenge and identify the best next step."
      />
      <Section className="bg-white" eyebrow="Calendly" title="Select a time that works for you.">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <ConsultationPrep />
          <CalendlyEmbed />
        </div>
      </Section>
      <Section
        eyebrow="Call structure"
        title="The conversation is focused, practical, and designed around the next decision."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {consultationSteps.map((step, index) => (
            <article key={step} className="rounded-lg border border-mist bg-white p-6">
              <p className="text-sm font-semibold text-copper">0{index + 1}</p>
              <p className="mt-4 leading-7 text-slate">{step}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section
        className="bg-ink text-white"
        eyebrow="Alternative"
        title="Prefer to send context before booking?"
        description="Email a short summary of the priority, the team or process involved, and the timeframe you are considering."
      >
        <Link
          href={`mailto:${site.email}`}
          className="focus-ring inline-flex items-center gap-3 rounded-md bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-mist"
        >
          <Mail className="h-4 w-4" aria-hidden />
          {site.email}
        </Link>
      </Section>
    </>
  );
}
