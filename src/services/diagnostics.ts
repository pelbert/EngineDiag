import type { EngineFault, YanmarDiagnostics } from "../types/yanmar";

const API_BASE = import.meta.env.VITE_DIAGNOSTICS_API?.replace(/\/$/, "") ?? "";

function jitter(base: number, pct: number): number {
  const d = base * (pct / 100);
  return base + (Math.random() * 2 - 1) * d;
}

/**
 * Simulated Yanmar-style data for UI development.
 * Replace with `fetch(`${API_BASE}/diagnostics`)` when your gateway is ready.
 */
export function getMockDiagnostics(): YanmarDiagnostics {
  const running = Math.random() > 0.05;
  const faults: EngineFault[] = [];

  if (!running) {
    faults.push({
      id: "mock-1",
      code: "E-01",
      message: "Engine not running — gauges idle",
      severity: "info",
      since: new Date().toISOString(),
    });
  } else if (Math.random() > 0.92) {
    faults.push({
      id: "mock-warn",
      code: "W-HI-TEMP",
      message: "Coolant temperature elevated — check raw water / coolant level",
      severity: "warning",
      since: new Date().toISOString(),
    });
  }

  const coolant = running ? jitter(82, 8) : 24;
  const oil = running ? jitter(320, 10) : 0;

  return {
    engineModel: "4LV150",
    serialHint: "YAN ···8X42",
    timestamp: new Date().toISOString(),
    engineSpeed: running ? Math.round(jitter(2150, 4)) : 0,
    engineLoad: running ? Math.round(jitter(68, 15)) : 0,
    coolantTemp: Math.round(coolant * 10) / 10,
    oilPressure: Math.round(oil),
    fuelRate: running ? Math.round(jitter(12.4, 12) * 10) / 10 : 0,
    batteryVoltage: Math.round(jitter(13.8, 3) * 100) / 100,
    totalEngineHours: Math.round((1247.3 + Math.random() * 0.02) * 10) / 10,
    exhaustTemp: running ? Math.round(jitter(420, 6)) : undefined,
    boostPressure: running ? Math.round(jitter(165, 8)) : undefined,
    running,
    faults,
  };
}

export async function fetchDiagnostics(): Promise<YanmarDiagnostics> {
  if (API_BASE) {
    const res = await fetch(`${API_BASE}/diagnostics`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error(`Diagnostics API ${res.status}`);
    return res.json() as Promise<YanmarDiagnostics>;
  }
  return getMockDiagnostics();
}
