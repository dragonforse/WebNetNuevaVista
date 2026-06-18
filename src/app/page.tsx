import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CaseStudyGrid } from "@/components/case-study-grid";
import { CTASection } from "@/components/cta-section";
import { FAQList } from "@/components/faq-list";
import { IndustryGrid } from "@/components/industry-grid";
import { LeadershipProfile } from "@/components/leadership-profile";
import { MethodologyTimeline } from "@/components/methodology-timeline";
import { MetricStrip } from "@/components/metric-strip";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { ServicesGrid } from "@/components/services-grid";
import { TrustSignalGrid } from "@/components/trust-signal-grid";
import { metrics, trustSignals } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <PageHero
        eyebrow="Operations and retention consulting"
        title="Build operating clarity before growth becomes friction."
        description="Optivize Partners helps growing companies reduce customer friction, align teams, and turn scattered workflows into scalable systems."
        primaryCta={{ href: "/schedule", label: "Schedule a consultation" }}
        secondaryCta={{ href: "/services", label: "Explore services" }}
        visual="dashboard"
      />

      <Section className="bg-white py-8">
        <MetricStrip metrics={metrics} />
      </Section>

      <Section
        eyebrow="Where growth gets stuck"
        title="The strongest companies do not scale on improvisation."
        description="When teams, tools, customers, and payment workflows move faster than the operating model, leaders need a clear way to diagnose and correct the system."
      >
        <TrustSignalGrid signals={trustSignals} />
      </Section>

      <Section
        className="bg-ivory"
        eyebrow="Core services"
        title="Designed around the systems that protect growth."
        description="Each service is structured around a business problem, a practical operating model, and a clear next decision."
      >
        <ServicesGrid limit={6} />
      </Section>

      <Section
        className="bg-ink text-white"
        eyebrow="Methodology"
        title="A structured path from diagnosis to adoption."
        description="Optivize engagements are intentionally practical: understand the system, design what matters, implement with ownership, and measure adoption."
      >
        <MethodologyTimeline compact />
      </Section>

      <Section
        eyebrow="Industries"
        title="Built for teams where retention, operations, and recurring value intersect."
      >
        <IndustryGrid headingLevel="h3" />
      </Section>

      <Section
        className="bg-white"
        eyebrow="Leadership"
        title="Led by a consultant who understands the operating details behind customer loyalty."
        description="Optivize brings senior judgment across operations, retention, payments, project leadership, and multicultural team enablement."
      >
        <LeadershipProfile />
      </Section>

      <Section
        eyebrow="Evidence"
        title="Representative consulting scenarios."
        description="The work is confidential by nature, so case studies are framed around anonymized challenges and patterns."
      >
        <CaseStudyGrid />
        <Link
          href="/case-studies"
          className="focus-ring mt-8 inline-flex items-center gap-2 font-semibold text-teal"
        >
          View case study patterns <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </Section>

      <Section
        className="bg-white"
        eyebrow="FAQ"
        title="Common questions before the first call."
        description="A short guide to fit, process, implementation support, and scheduling."
      >
        <FAQList limit={3} />
        <Link
          href="/faq"
          className="focus-ring mt-8 inline-flex items-center gap-2 font-semibold text-teal"
        >
          Read all questions <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </Section>

      <CTASection />
    </>
  );
}
