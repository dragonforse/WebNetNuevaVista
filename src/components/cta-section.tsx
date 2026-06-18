import { ButtonLink } from "@/components/button-link";

export function CTASection() {
  return (
    <section className="bg-teal text-white">
      <div className="container-x grid gap-8 py-14 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">
            Next step
          </p>
          <h2 className="mt-3 font-display text-4xl leading-tight">
            Start with a focused 30-minute consultation.
          </h2>
          <p className="mt-4 max-w-2xl text-white/80">
            Discuss priorities, identify the highest-leverage operational issue,
            and decide whether Optivize is the right partner for the work.
          </p>
        </div>
        <ButtonLink href="/schedule" variant="light">
          Schedule consultation
        </ButtonLink>
      </div>
    </section>
  );
}
