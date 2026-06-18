import { methodology } from "@/lib/content";

type MethodologyTimelineProps = {
  compact?: boolean;
};

export function MethodologyTimeline({ compact = false }: MethodologyTimelineProps) {
  if (compact) {
    return (
      <div className="grid gap-4 lg:grid-cols-5">
        {methodology.map((step, index) => (
          <article key={step.title} className="rounded-lg border border-white/15 p-5">
            <span className="text-sm text-copper">0{index + 1}</span>
            <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
            <p className="mt-3 text-sm leading-6 text-white/75">{step.description}</p>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      {methodology.map((step, index) => (
        <article
          key={step.title}
          className="grid gap-5 rounded-lg border border-mist bg-white p-6 md:grid-cols-[120px_1fr]"
        >
          <p className="font-display text-5xl text-copper">0{index + 1}</p>
          <div>
            <h2 className="text-2xl font-semibold text-ink">{step.title}</h2>
            <p className="mt-3 leading-7 text-slate">{step.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
