import { CalendarCheck, Mail } from "lucide-react";
import Link from "next/link";
import { site } from "@/lib/content";

export function ContactOptions() {
  return (
    <aside className="rounded-lg bg-ink p-7 text-white">
      <h2 className="font-display text-3xl">Prefer direct contact?</h2>
      <a
        href={`mailto:${site.email}`}
        className="focus-ring mt-6 flex items-center gap-3 text-white/80 hover:text-white"
      >
        <Mail className="h-5 w-5 text-copper" aria-hidden />
        {site.email}
      </a>
      <Link
        href="/schedule"
        className="focus-ring mt-5 flex items-center gap-3 text-white/80 hover:text-white"
      >
        <CalendarCheck className="h-5 w-5 text-copper" aria-hidden />
        Book a discovery call
      </Link>
    </aside>
  );
}
