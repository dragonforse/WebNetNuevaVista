import { BarChart3, CircleDollarSign, UsersRound } from "lucide-react";
import { ButtonLink } from "@/components/button-link";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  visual?: "dashboard" | "simple";
};

export function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  visual = "simple"
}: PageHeroProps) {
  return (
    <section className="bg-ivory">
      <div className="container-x grid min-h-[620px] items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[1.02] text-ink sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate sm:text-xl">
            {description}
          </p>
          {(primaryCta || secondaryCta) && (
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              {primaryCta && <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>}
              {secondaryCta && (
                <ButtonLink href={secondaryCta.href} variant="secondary">
                  {secondaryCta.label}
                </ButtonLink>
              )}
            </div>
          )}
        </div>
        {visual === "dashboard" && <HeroDashboard />}
      </div>
    </section>
  );
}

function HeroDashboard() {
  return (
    <div className="rounded-lg border border-mist bg-white p-4 shadow-premium">
      <div className="rounded-md bg-ink p-5 text-white">
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-copper">Operating view</p>
            <p className="mt-2 text-2xl font-semibold">Retention system health</p>
          </div>
          <BarChart3 className="h-7 w-7 text-teal" aria-hidden />
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { icon: UsersRound, label: "Lifecycle", value: "Mapped" },
            { icon: CircleDollarSign, label: "Revenue", value: "Recurring" },
            { icon: BarChart3, label: "KPIs", value: "Visible" }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-md bg-white/7 p-4">
                <Icon className="h-5 w-5 text-copper" aria-hidden />
                <p className="mt-4 text-xs text-white/55">{item.label}</p>
                <p className="mt-1 font-semibold">{item.value}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-6 space-y-3">
          {["Customer friction", "Ownership clarity", "Payment recovery"].map((label, index) => (
            <div key={label}>
              <div className="flex justify-between text-xs text-white/70">
                <span>{label}</span>
                <span>{82 - index * 11}%</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-white/10">
                <div
                  className="h-2 rounded-full bg-teal"
                  style={{ width: `${82 - index * 11}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
