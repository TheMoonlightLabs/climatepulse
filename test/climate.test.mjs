import test from "node:test";
import assert from "node:assert/strict";
import { computeAnomaly, classifyEuAqi, toCsv } from "../src/climate.mjs";

test("computeAnomaly classifies warm, normal, and cold anomalies", () => {
  assert.deepEqual(computeAnomaly(24.5, 20.0), { currentTempC: 24.5, baselineMeanC: 20.0, deltaC: 4.5, band: "EXTREME_WARM" });
  assert.equal(computeAnomaly(20.5, 20.0).band, "NEAR_NORMAL");
  assert.equal(computeAnomaly(16.0, 20.0).band, "EXTREME_COLD");
  assert.equal(computeAnomaly(NaN, 20.0), null);
});

test("classifyEuAqi maps EU AQI bands accurately", () => {
  assert.equal(classifyEuAqi(15).label, "Good");
  assert.equal(classifyEuAqi(55).label, "Moderate");
  assert.equal(classifyEuAqi(110).label, "Extremely Poor");
});

test("toCsv escapes commas and quotes cleanly", () => {
  const csv = toCsv([{ city: "San Francisco, CA", temp_c: 14.2, note: 'clear "sky"' }]);
  assert.equal(csv, 'city,temp_c,note\n"San Francisco, CA",14.2,"clear ""sky"""');
});
