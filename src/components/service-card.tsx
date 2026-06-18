import { Check } from "lucide-react";
import type { Service } from "@/lib/content";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <article className="rounded-lg border border-mist bg-white p-6 transition hover:border-teal">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow">{service.eyebrow}</p>
        <Icon className="h-6 w-6 text-teal" aria-hidden />
      </div>
      <h3 className="mt-5 text-xl font-semibold text-ink">{service.title}</h3>
      <p className="mt-4 text-sm leading-6 text-slate">{service.description}</p>
      <ul className="mt-5 space-y-3">
        {service.outcomes.map((outcome) => (
          <li key={outcome} className="flex gap-3 text-sm text-ink">
            <Check className="mt-0.5 h-4 w-4 flex-none text-teal" aria-hidden />
            {outcome}
          </li>
        ))}
      </ul>
    </article>
  );
}
