import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, DEMO, graficoSvg, los, type Payload } from "../src/core.ts";

test("demo runs and names a best approach", () => {
  const r = analyze(DEMO as Payload);
  assert.equal(r.items.length, 5);
  assert.notEqual(r.best, "—");
});
test("more demand raises v/c and delay", () => {
  const low = analyze({ ...(DEMO as Payload), demand_pct: 60 });
  const high = analyze({ ...(DEMO as Payload), demand_pct: 140 });
  assert.ok(parseFloat(high.secondary) > parseFloat(low.secondary));
  assert.ok(parseInt(high.primary) > parseInt(low.primary));
});
test("oversaturation is flagged at high demand", () => {
  const r = analyze({ ...(DEMO as Payload), demand_pct: 140 });
  assert.ok(r.warnings.includes("oversaturated"));
  assert.ok(r.items.some((i) => i.verdict === "saturated"));
});
test("LOS bands", () => {
  assert.equal(los(5), "A"); assert.equal(los(30), "C"); assert.equal(los(120), "F");
});
test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("<svg"));
});
test("empty payload is safe", () => {
  assert.equal(analyze({}).best, "—");
});
