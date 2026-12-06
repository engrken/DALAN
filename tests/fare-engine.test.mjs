import {test} from "node:test";
import assert from "node:assert/strict";
import {fareForWholeKilometers} from "../lib/fare-engine.js";

const tri = {
  base_distance_km: 2,
  regular_base_cents: 1500,
  discount_base_cents: 1000,
  regular_extra_cents: 500,
  discount_extra_cents: 500,
  reported_alternative_discount_cents: null,
  rounding_increment_cents: 0,
  calculation_policy: "whole_kilometers_only"
};
const jeep = {
  base_distance_km: 4,
  regular_base_cents: 1400,
  discount_base_cents: 1120,
  regular_extra_cents: 200,
  discount_extra_cents: 160,
  reported_alternative_discount_cents: null,
  rounding_increment_cents: 25,
  calculation_policy: "whole_kilometers_only"
};

test("Roxas tricycle: base fares at 1 and 2km", () => {
  assert.equal(fareForWholeKilometers(tri, 1, "regular").amountPhp, "15.00");
  assert.equal(fareForWholeKilometers(tri, 2, "student").amountPhp, "10.00");
});

test("Roxas tricycle: surcharges are identical for regular and discounted classes", () => {
  assert.equal(fareForWholeKilometers(tri, 5, "regular").amountPhp, "30.00");
  assert.equal(fareForWholeKilometers(tri, 5, "pwd").amountPhp, "25.00");
  assert.equal(fareForWholeKilometers(tri, 5, "senior").amountPhp, "25.00");
});

test("Jeepney regular base and succeeding kilometers", () => {
  assert.equal(fareForWholeKilometers(jeep, 4, "regular").amountPhp, "14.00");
  assert.equal(fareForWholeKilometers(jeep, 5, "regular").amountPhp, "16.00");
  assert.equal(fareForWholeKilometers(jeep, 10, "regular").amountPhp, "26.00");
});

test("Jeepney 20% discount is rounded to the nearest ₱0.25 matrix increment", () => {
  const base = fareForWholeKilometers(jeep, 4, "student");
  assert.equal(base.amountPhp, "11.25");
  assert.equal(base.breakdown.unroundedTotalPhp, "11.20");
  assert.equal(base.breakdown.roundingAdjustmentPhp, "0.05");

  const fiveKm = fareForWholeKilometers(jeep, 5, "pwd");
  assert.equal(fiveKm.amountPhp, "12.75");
  assert.equal(fiveKm.breakdown.unroundedTotalPhp, "12.80");
  assert.equal(fiveKm.breakdown.roundingAdjustmentPhp, "-0.05");

  const tenKm = fareForWholeKilometers(jeep, 10, "senior");
  assert.equal(tenKm.amountPhp, "20.75");
  assert.equal(tenKm.breakdown.unroundedTotalPhp, "20.80");
});

test("Quarter-peso rounding uses integer centavos and half-up behavior", () => {
  const schedule = {...jeep, discount_base_cents: 1138, discount_extra_cents: 0};
  assert.equal(fareForWholeKilometers(schedule, 4, "student").amountPhp, "11.50");
});

test("Fail closed on fractional distances or unsupported categories", () => {
  assert.throws(() => fareForWholeKilometers(tri, 2.1, "regular"));
  assert.throws(() => fareForWholeKilometers(jeep, 0, "student"));
  assert.throws(() => fareForWholeKilometers(jeep, 5, "tourist"));
});
