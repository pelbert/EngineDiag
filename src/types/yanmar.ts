/**
 * Yanmar marine / industrial engine diagnostics snapshot.
 * Maps cleanly to common NMEA 2000 / J1939 style parameters when you add a real data bridge.
 */
export type FaultSeverity = "info" | "warning" | "alarm";

export interface EngineFault {
  id: string;
  code: string;
  message: string;
  severity: FaultSeverity;
  since?: string;
}

export interface YanmarDiagnostics {
  /** e.g. 4LV150, 3YM30 */
  engineModel: string;
  serialHint: string;
  timestamp: string;
  /** RPM */
  engineSpeed: number;
  /** 0–100 % */
  engineLoad: number;
  /** °C */
  coolantTemp: number;
  /** kPa */
  oilPressure: number;
  /** L/h */
  fuelRate: number;
  /** V */
  batteryVoltage: number;
  /** Total hours */
  totalEngineHours: number;
  /** °C — exhaust or aftercooler if available */
  exhaustTemp?: number;
  /** kPa */
  boostPressure?: number;
  running: boolean;
  faults: EngineFault[];
}
