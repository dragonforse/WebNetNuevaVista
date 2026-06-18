import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { CaseStudyGrid } from "@/components/case-study-grid";
import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { caseStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Case Studies",
  "Representative consulting scenarios for retention, operations, and subscription process improvement.",
  "/case-studies"
);

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="Patterns from operational and retention transformation work."
        description="Confidential consulting work is represented through anonymized scenarios that show the kinds of problems Optivize is built to solve."
        primaryCta={{ href: "/schedule", label: "Schedule consultation" }}
      />
      <Section>
        <CaseStudyGrid detailed />
      </Section>
      <Section
        className="bg-white"
        eyebrow="Patterns"
        title="The recurring lesson: retention is an operating system."
        description="Across scenarios, the highest-value work appears where customer experience, process ownership, revenue operations, and leadership rhythm intersect."
      >
        <div className="grid gap-5">
          {caseStudies.map((study) => (
            <article
              key={study.title}
              className="grid gap-5 rounded-lg border border-mist p-6 md:grid-cols-[0.45fr_1fr]"
            >
              <div>
                <p className="eyebrow">Pattern</p>
                <h2 className="mt-3 text-2xl font-semibold text-ink">{study.title}</h2>
              </div>
              <p className="leading-7 text-slate">{study.pattern}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section
        className="bg-ink text-white"
        eyebrow="Business challenges"
        title="Problems like these usually share the same root cause."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {["Teams are solving symptoms without a shared operating view.", "Customer friction is visible, but ownership is unclear.", "Revenue workflows depend on manual effort and exceptions."].map((item) => (
            <div key={item} className="rounded-lg border border-white/15 p-6">
              <CheckCircle2 className="h-5 w-5 text-copper" aria-hidden />
              <p className="mt-4 leading-7 text-white/80">{item}</p>
            </div>
          ))}
        </div>
        <Link
          href="/services"
          className="focus-ring mt-8 inline-flex items-center gap-2 font-semibold text-white"
        >
          Match the challenge to a service <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </Section>
      <CTASection />
    </>
  );
}
