import { caseStudies } from "@/lib/content";

type CaseStudyGridProps = {
  detailed?: boolean;
};

export function CaseStudyGrid({ detailed = false }: CaseStudyGridProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {caseStudies.map((study) => (
        <article key={study.title} className="rounded-lg border border-mist bg-white p-7">
          {detailed && <p className="eyebrow">Scenario</p>}
          <h3 className="text-xl font-semibold text-ink">{study.title}</h3>
          {detailed ? (
            <>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.14em] text-copper">
                Challenge
              </p>
              <p className="mt-3 leading-7 text-slate">{study.challenge}</p>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.14em] text-copper">
                Result
              </p>
              <p className="mt-3 leading-7 text-slate">{study.result}</p>
            </>
          ) : (
            <>
              <p className="mt-4 text-sm leading-6 text-slate">{study.challenge}</p>
              <p className="mt-4 border-t border-mist pt-4 text-sm leading-6 text-ink">
                {study.result}
              </p>
            </>
          )}
        </article>
      ))}
    </div>
  );
}
