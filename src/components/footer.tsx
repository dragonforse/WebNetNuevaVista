import Link from "next/link";
import { site } from "@/lib/content";

const footerLinks = [
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/methodology", label: "Methodology" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/contact", label: "Contact" },
  { href: "/schedule", label: "Schedule" }
];

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl">Optivize Partners</p>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/70">
            Operations and retention consulting for companies that need clearer
            systems, stronger customer loyalty, and scalable execution.
          </p>
        </div>
        <nav className="grid gap-3" aria-label="Footer navigation">
          {footerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring text-sm text-white/75 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
            Contact
          </p>
          <a
            className="focus-ring mt-4 block text-sm text-white/75 hover:text-white"
            href={`mailto:${site.email}`}
          >
            {site.email}
          </a>
          <p className="mt-6 text-xs leading-5 text-white/50">
            &copy; {new Date().getFullYear()} Optivize Partners. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
