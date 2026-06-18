import { CalendarCheck } from "lucide-react";
import Link from "next/link";

export function MobileCta() {
  return (
    <Link
      href="/schedule"
      aria-label="Schedule a consultation with Optivize Partners"
      className="focus-ring fixed inset-x-4 bottom-4 z-30 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-teal px-5 py-3 text-sm font-semibold text-white shadow-premium lg:hidden"
    >
      <CalendarCheck className="h-4 w-4" aria-hidden />
      Schedule consultation
    </Link>
  );
}
