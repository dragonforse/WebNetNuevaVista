import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { ContactOptions } from "@/components/contact-options";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { consultationSteps } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Contact",
  "Contact Optivize Partners to discuss operations, retention, subscription workflows, or leadership enablement priorities.",
  "/contact"
);

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Share the priority that needs clearer operating structure."
        description="Use the form to describe the challenge, or schedule directly if you are ready for a focused discovery conversation."
        primaryCta={{ href: "/schedule", label: "Schedule consultation" }}
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <ContactForm />
          <ContactOptions />
        </div>
      </Section>
      <Section
        className="bg-white"
        eyebrow="What to include"
        title="The most useful message gives enough context to identify the first operating question."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {["The business goal or customer issue that triggered the search.", "The workflow, team, or revenue process that feels unclear.", "The timing, stakeholders, and any decision already in motion."].map((item) => (
            <div key={item} className="rounded-lg border border-mist p-6">
              <CheckCircle2 className="h-5 w-5 text-teal" aria-hidden />
              <p className="mt-4 leading-7 text-slate">{item}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section
        className="bg-ink text-white"
        eyebrow="After contact"
        title="What happens next."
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
      </Section>
    </>
  );
}
