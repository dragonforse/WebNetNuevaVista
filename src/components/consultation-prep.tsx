const prepItems = [
  "Your current growth or retention priority.",
  "Where the team is losing time, customers, or clarity.",
  "Any operational system, subscription, or payment workflow that needs attention."
];

export function ConsultationPrep() {
  return (
    <div className="rounded-lg bg-ivory p-7">
      <h2 className="text-2xl font-semibold text-ink">What to prepare</h2>
      <ul className="mt-5 space-y-4 text-slate">
        {prepItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
