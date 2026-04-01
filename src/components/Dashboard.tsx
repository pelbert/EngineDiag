import { FaultList } from "./FaultList";
import { GaugeBar } from "./GaugeBar";
import { MetricCard } from "./MetricCard";
import type { YanmarDiagnostics } from "../types/yanmar";

function formatTime(iso: string) {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

export function Dashboard({ data }: { data: YanmarDiagnostics }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-8 flex flex-col gap-2 border-b border-panel-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent-cyan">
            Yanmar
          </p>
          <h1 className="font-sans text-3xl font-bold text-white md:text-4xl">
            Engine diagnostics
          </h1>
          <p className="mt-1 font-mono text-sm text-slate-500">
            {data.engineModel} · {data.serialHint}
          </p>
        </div>
        <div className="text-right">
          <p
            className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${
              data.running
                ? "bg-emerald-500/15 text-accent-ok"
                : "bg-slate-700/50 text-slate-400"
            }`}
          >
            {data.running ? "Running" : "Stopped"}
          </p>
          <p className="mt-2 text-xs text-slate-500">Updated {formatTime(data.timestamp)}</p>
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Engine speed"
          value={data.engineSpeed.toLocaleString()}
          unit="RPM"
          accent={data.running ? "ok" : "default"}
        />
        <MetricCard label="Load" value={String(data.engineLoad)} unit="%" />
        <MetricCard
          label="Coolant"
          value={String(data.coolantTemp)}
          unit="°C"
          accent={data.coolantTemp > 95 ? "warn" : "default"}
        />
        <MetricCard label="Oil pressure" value={String(Math.round(data.oilPressure))} unit="kPa" />
        <MetricCard label="Fuel rate" value={String(data.fuelRate)} unit="L/h" />
        <MetricCard label="Battery" value={String(data.batteryVoltage)} unit="V" />
        <MetricCard
          label="Engine hours"
          value={String(data.totalEngineHours)}
          unit="h"
          hint="Total elapsed"
        />
        {data.boostPressure != null ? (
          <MetricCard label="Boost" value={String(data.boostPressure)} unit="kPa" />
        ) : (
          <MetricCard label="Boost" value="—" hint="Not reported" />
        )}
      </div>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-panel-border bg-panel-raised/60 p-5">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
            Load & temperature
          </h2>
          <div className="space-y-5">
            <GaugeBar
              label="Engine load"
              value={data.engineLoad}
              min={0}
              max={100}
              unit="%"
              warnAbove={85}
            />
            <GaugeBar
              label="Coolant temperature"
              value={data.coolantTemp}
              min={40}
              max={120}
              unit="°C"
              warnAbove={98}
            />
            {data.exhaustTemp != null ? (
              <GaugeBar
                label="Exhaust (estimated)"
                value={data.exhaustTemp}
                min={200}
                max={550}
                unit="°C"
                warnAbove={500}
              />
            ) : null}
          </div>
        </div>

        <div className="rounded-xl border border-panel-border bg-panel-raised/60 p-5">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
            Alarms & messages
          </h2>
          <FaultList faults={data.faults} />
        </div>
      </section>

      <footer className="mt-10 border-t border-panel-border pt-6 text-center text-xs text-slate-600">
        Mock data for development. Set{" "}
        <code className="rounded bg-slate-800 px-1 py-0.5 font-mono text-slate-400">
          VITE_DIAGNOSTICS_API
        </code>{" "}
        to your gateway URL, or connect NMEA 2000 / J1939 via your own service.
      </footer>
    </div>
  );
}
