import { CheckCircle2 } from "lucide-react";
import { industries } from "@/lib/content";

type IndustryGridProps = {
  headingLevel?: "h2" | "h3";
};

export function IndustryGrid({ headingLevel = "h3" }: IndustryGridProps) {
  const Heading = headingLevel;

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {industries.map((industry) => (
        <article key={industry.title} className="rounded-lg border border-mist bg-white p-7">
          <CheckCircle2 className="h-6 w-6 text-teal" aria-hidden />
          <Heading className="mt-5 text-2xl font-semibold text-ink">{industry.title}</Heading>
          <p className="mt-4 leading-7 text-slate">{industry.description}</p>
        </article>
      ))}
    </div>
  );
}
