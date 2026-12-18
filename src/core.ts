// Traffic flow core: capacity, v/c, Webster-style delay, LOS, queues.
export const AGENT = "ara1877";
export const PORT = 18770;
export const ACCENT = "#f87171";
export const METRIC_LABEL = "v/c ×100";
export const DEMO = {"demand_pct": 100, "approaches": [{"name": "North Ave", "lanes": 3, "green_s": 38, "cycle_s": 90, "demand_vph": 2100, "sat_per_lane": 1800}, {"name": "East St", "lanes": 2, "green_s": 30, "cycle_s": 90, "demand_vph": 1150, "sat_per_lane": 1800}, {"name": "South Ave", "lanes": 3, "green_s": 34, "cycle_s": 90, "demand_vph": 1980, "sat_per_lane": 1800}, {"name": "West St", "lanes": 2, "green_s": 26, "cycle_s": 90, "demand_vph": 1420, "sat_per_lane": 1800}, {"name": "Market Sq", "lanes": 1, "green_s": 22, "cycle_s": 90, "demand_vph": 520, "sat_per_lane": 1700}]};
export interface Approach { name: string; lanes: number; green_s: number; cycle_s: number; demand_vph: number; sat_per_lane: number; }
export interface Payload { demand_pct?: number; approaches?: Approach[]; }
const clamp = (x: number) => Math.max(0, Math.min(100, x));
const round1 = (x: number) => Math.round(x * 10) / 10;
export function los(delay: number): string {
  if (delay <= 10) return "A"; if (delay <= 20) return "B"; if (delay <= 35) return "C";
  if (delay <= 55) return "D"; if (delay <= 80) return "E"; return "F";
}
export function analyze(p: Payload) {
  const factor = (p.demand_pct ?? 100) / 100;
  const warnings = new Set<string>();
  let delaySum = 0; let worstVc = 0; let best = "—"; let bestVc = Infinity;
  const items = (p.approaches ?? []).map((ap) => {
    const capacity = ap.lanes * ap.sat_per_lane * ap.green_s / ap.cycle_s;
    const demand = ap.demand_vph * factor;
    const vc = capacity > 0 ? demand / capacity : 0;
    const greenRatio = ap.green_s / ap.cycle_s;
    const uniform = 0.5 * ap.cycle_s * Math.pow(1 - greenRatio, 2) / Math.max(0.05, 1 - Math.min(vc, 0.99) * greenRatio);
    const delay = uniform + vc * vc * 18;
    // queue after 10 cycles: arrivals minus discharge per cycle
    const perCycleIn = demand * ap.cycle_s / 3600;
    const perCycleOut = capacity * ap.cycle_s / 3600;
    let queue = 0;
    for (let c = 0; c < 10; c++) queue = Math.max(0, queue + perCycleIn - perCycleOut);
    delaySum += delay; worstVc = Math.max(worstVc, vc);
    if (vc < bestVc) { bestVc = vc; best = ap.name; }
    if (vc > 1) warnings.add("oversaturated"); else if (vc > 0.9) warnings.add("near_capacity");
    const verdict = vc > 1 ? "saturated" : vc > 0.75 ? "busy" : "flowing";
    return { name: ap.name, score: round1(clamp(100 - vc * 38 - delay * 0.25)), verdict,
      metric: round1(vc * 100),
      detail: "cap " + Math.round(capacity) + " veh/h · demand " + Math.round(demand) +
        " · v/c " + vc.toFixed(2) + " · delay " + delay.toFixed(0) + "s · LOS " + los(delay) +
        " · queue " + queue.toFixed(0) + " veh" };
  });
  const avg = items.length ? delaySum / items.length : 0;
  return { best, primary: avg.toFixed(0) + " s", secondary: worstVc.toFixed(2),
    items, warnings: [...warnings].sort() };
}
export function demoText(): string {
  const r = analyze(DEMO as Payload);
  const lines = ["ARA 1877 — Traffic Flow Simulator (demo, 2026-12-18)"];
  for (const i of r.items) lines.push("- " + i.name.padEnd(22) + " score " + String(i.score).padStart(5) + "  " + i.verdict.padEnd(9) + " " + i.detail);
  lines.push("Best: " + r.best + " · " + r.primary + " · " + r.secondary + " · warnings: " + (r.warnings.join(", ") || "none"));
  return lines.join("\n") + "\n";
}
export function graficoSvg(): string {
  const r = analyze(DEMO as Payload);
  const mx = Math.max(1, ...r.items.map((i) => i.metric));
  const h = 90 + r.items.length * 46;
  const out = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ' + h + '" font-family="sans-serif">',
    '<rect width="760" height="' + h + '" fill="#0b1020"/>',
    '<text x="28" y="40" fill="#eef2ff" font-size="22" font-weight="700">ARA 1877 — ' + METRIC_LABEL + "</text>"];
  r.items.forEach((i, k) => {
    const y = 64 + k * 46; const wdt = Math.max(4, 430 * i.metric / mx);
    out.push('<text x="28" y="' + (y + 20) + '" fill="#aab6d3" font-size="15">' + i.name + "</text>");
    out.push('<rect x="240" y="' + y + '" width="' + wdt.toFixed(1) + '" height="26" rx="13" fill="' + ACCENT + '"/>');
    out.push('<text x="' + (250 + wdt).toFixed(1) + '" y="' + (y + 20) + '" fill="#eef2ff" font-size="15">' + i.metric.toFixed(1) + "</text>");
  });
  out.push("</svg>");
  return out.join("\n") + "\n";
}
