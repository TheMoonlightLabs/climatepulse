/**
 * Pure climate anomaly, AQI classification, and CSV export helpers for ClimatePulse.
 */

export function computeAnomaly(currentTempC, baselineMeanC) {
  if (!Number.isFinite(currentTempC) || !Number.isFinite(baselineMeanC)) return null;
  const delta = Number((currentTempC - baselineMeanC).toFixed(2));
  let band = "NEAR_NORMAL";
  if (delta >= 3.0) band = "EXTREME_WARM";
  else if (delta >= 1.5) band = "ABOVE_NORMAL";
  else if (delta <= -3.0) band = "EXTREME_COLD";
  else if (delta <= -1.5) band = "BELOW_NORMAL";
  return { currentTempC, baselineMeanC, deltaC: delta, band };
}

export function classifyEuAqi(aqi) {
  if (!Number.isFinite(aqi) || aqi < 0) return { label: "Unknown", color: "#64748b" };
  if (aqi <= 20) return { label: "Good", color: "#22c55e" };
  if (aqi <= 40) return { label: "Fair", color: "#84cc16" };
  if (aqi <= 60) return { label: "Moderate", color: "#eab308" };
  if (aqi <= 80) return { label: "Poor", color: "#f97316" };
  if (aqi <= 100) return { label: "Very Poor", color: "#ef4444" };
  return { label: "Extremely Poor", color: "#991b1b" };
}

export function toCsv(rows = []) {
  if (!Array.isArray(rows) || rows.length === 0) return "";
  const headers = Object.keys(rows[0]);
  const esc = v => {
    const s = String(v ?? "");
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [headers.join(","), ...rows.map(r => headers.map(h => esc(r[h])).join(","))].join("\n");
}
