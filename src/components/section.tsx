import { cn } from "@/lib/utils";

type SectionProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
};

export function Section({
  eyebrow,
  title,
  description,
  children,
  className
}: SectionProps) {
  return (
    <section className={cn("section-padding", className)}>
      <div className="container-x">
        {(eyebrow || title || description) && (
          <div className="mb-10 max-w-3xl">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && (
              <h2 className="mt-4 font-display text-4xl leading-tight text-inherit sm:text-5xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-5 text-lg leading-8 text-current opacity-80">{description}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
