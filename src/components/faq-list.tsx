import { faqs } from "@/lib/content";

type FAQListProps = {
  limit?: number;
};

export function FAQList({ limit }: FAQListProps) {
  const visibleFaqs = typeof limit === "number" ? faqs.slice(0, limit) : faqs;

  return (
    <div className="divide-y divide-mist rounded-lg border border-mist bg-white">
      {visibleFaqs.map((faq) => (
        <article key={faq.question} className="p-6">
          <h2 className="text-xl font-semibold text-ink">{faq.question}</h2>
          <p className="mt-3 leading-7 text-slate">{faq.answer}</p>
        </article>
      ))}
    </div>
  );
}
