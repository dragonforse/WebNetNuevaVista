import { services } from "@/lib/content";
import { ServiceCard } from "@/components/service-card";

type ServicesGridProps = {
  limit?: number;
};

export function ServicesGrid({ limit }: ServicesGridProps) {
  const visibleServices = typeof limit === "number" ? services.slice(0, limit) : services;

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {visibleServices.map((service) => (
        <ServiceCard key={service.title} service={service} />
      ))}
    </div>
  );
}
