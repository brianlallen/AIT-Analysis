type Metric = {
  value: string;
  label: string;
  detail?: string;
};

export function MetricCards({ metrics }: { metrics: readonly Metric[] }) {
  return (
    <div className="metrics">
      {metrics.map((metric) => (
        <div className="metric" key={metric.label}>
          <div className="v">{metric.value}</div>
          <div className="l">{metric.label}</div>
          {metric.detail ? <div className="d">{metric.detail}</div> : null}
        </div>
      ))}
    </div>
  );
}
