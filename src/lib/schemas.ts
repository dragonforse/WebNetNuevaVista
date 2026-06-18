import { faqs, site } from "./content";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: site.url,
    email: site.email,
    areaServed: "Global",
    founder: {
      "@type": "Person",
      name: "Claudia Perez",
      jobTitle: "Founder and Strategic Advisor"
    },
    description: site.description,
    serviceType: [
      "Operational Strategy",
      "Customer Retention Consulting",
      "Subscription Optimization",
      "Project and Change Management"
    ]
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}
