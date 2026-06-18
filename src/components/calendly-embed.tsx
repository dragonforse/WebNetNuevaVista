import { CalendarCheck } from "lucide-react";
import { site } from "@/lib/content";

export function CalendlyEmbed() {
  return (
    <div className="rounded-lg border border-mist bg-white p-4 shadow-premium">
      <div className="mb-4 flex items-center gap-3 rounded-md bg-ivory p-4">
        <CalendarCheck className="h-5 w-5 text-teal" aria-hidden />
        <p className="text-sm text-slate">
          Choose a time for a focused discovery conversation.
        </p>
      </div>
      <iframe
        title="Schedule a consultation with Optivize Partners"
        src={site.calendly}
        className="h-[720px] w-full rounded-md border-0"
        loading="lazy"
      />
      <a
        href={site.calendly}
        className="focus-ring mt-4 inline-flex text-sm font-semibold text-teal"
        target="_blank"
        rel="noreferrer"
      >
        Open Calendly in a new tab
      </a>
    </div>
  );
}
