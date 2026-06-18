import type { Metadata } from "next";
import Script from "next/script";
import { ButtonLink } from "@/components/button-link";
import { CTASection } from "@/components/cta-section";
import { FAQList } from "@/components/faq-list";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";
import { faqSchema } from "@/lib/schemas";

export const metadata: Metadata = pageMetadata(
  "FAQ",
  "Answers to common questions about Optivize Partners consulting services, discovery calls, implementation, and international team support.",
  "/faq"
);

export default function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions leaders usually ask before a first consultation."
        description="Clear answers about fit, process, implementation support, and what to expect from the first conversation."
        primaryCta={{ href: "/schedule", label: "Schedule consultation" }}
      />
      <Section className="bg-white">
        <FAQList />
      </Section>
      <Section
        eyebrow="Decision guide"
        title="Use the FAQ to decide what kind of first conversation will be useful."
        description="A good discovery call does not require a finished scope. It only requires a real priority, a few examples, and willingness to inspect the operating system."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "If the problem is urgent",
              copy: "Schedule directly and bring the workflow, customer issue, or revenue friction that needs action first."
            },
            {
              title: "If the scope is unclear",
              copy: "Use the contact form to describe what is happening and where the team feels the most drag."
            },
            {
              title: "If stakeholders need context",
              copy: "Share the methodology and services pages before the call so the team has a common reference."
            }
          ].map((item) => (
            <article key={item.title} className="rounded-lg border border-mist bg-white p-7">
              <h2 className="text-xl font-semibold text-ink">{item.title}</h2>
              <p className="mt-4 leading-7 text-slate">{item.copy}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/schedule">Schedule consultation</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Send a question
          </ButtonLink>
        </div>
      </Section>
      <CTASection />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema()) }}
      />
    </>
  );
}
