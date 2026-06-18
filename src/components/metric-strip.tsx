type Metric = {
  value: string;
  label: string;
};

export function MetricStrip({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {metrics.map((metric) => (
        <div key={metric.value} className="border-l border-mist pl-5">
          <div className="font-display text-4xl text-ink">{metric.value}</div>
          <p className="mt-2 text-sm leading-6 text-slate">{metric.label}</p>
        </div>
      ))}
    </div>
  );
}
