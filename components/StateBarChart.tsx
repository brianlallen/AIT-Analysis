type Bar = {
  label: string;
  count: number;
  width: string;
  primary?: boolean;
};

export function StateBarChart({ bars }: { bars: readonly Bar[] }) {
  return (
    <div className="chart" role="img" aria-label="Platforms by headquarters state">
      {bars.map((bar) => (
        <div className="bar-row" key={bar.label}>
          <div className="bar-label">{bar.label}</div>
          <div className="bar-track">
            <div className={bar.primary ? "bar primary" : "bar"} style={{ width: bar.width }} />
          </div>
          <div className="bar-val">
            {bar.count} platform{bar.count === 1 ? "" : "s"}
          </div>
        </div>
      ))}
    </div>
  );
}
