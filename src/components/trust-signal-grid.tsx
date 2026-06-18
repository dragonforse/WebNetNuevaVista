import type { LucideIcon } from "lucide-react";

type TrustSignal = {
  label: string;
  icon: LucideIcon;
};

export function TrustSignalGrid({ signals }: { signals: TrustSignal[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {signals.map((item) => {
        const Icon = item.icon;

        return (
          <article key={item.label} className="rounded-lg border border-mist bg-ivory p-6">
            <Icon className="h-6 w-6 text-teal" aria-hidden />
            <h3 className="mt-5 text-lg font-semibold text-ink">{item.label}</h3>
            <p className="mt-3 text-sm leading-6 text-slate">
              A focused consulting path for turning operational ambiguity into
              measurable decisions and repeatable work.
            </p>
          </article>
        );
      })}
    </div>
  );
}
