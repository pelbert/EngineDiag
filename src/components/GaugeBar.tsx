interface GaugeBarProps {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  /** optional warn threshold (value above = warn color) */
  warnAbove?: number;
}

export function GaugeBar({ label, value, min, max, unit, warnAbove }: GaugeBarProps) {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  const warn = warnAbove != null && value > warnAbove;

  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-slate-500">
        <span>{label}</span>
        <span className="font-mono text-slate-300">
          {value.toFixed(0)} {unit}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            warn ? "bg-accent-warn" : "bg-accent-cyan"
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
