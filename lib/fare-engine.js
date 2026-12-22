// RoxasGo fare examples. All calculations use integer centavos.
// Distances remain whole-kilometer-only until the applicable posted matrix
// defines how a partial kilometer is charged.
export const passengerClasses = ["regular", "student", "senior", "pwd"];

function roundToIncrementHalfUp(amountCents, incrementCents) {
  if (!Number.isSafeInteger(amountCents) || amountCents < 0) {
    throw new Error("Invalid calculated fare");
  }
  if (!Number.isSafeInteger(incrementCents) || incrementCents < 0) {
    throw new Error("Invalid fare rounding increment");
  }
  if (incrementCents === 0) return amountCents;
  return Math.floor((amountCents * 2 + incrementCents) / (2 * incrementCents)) * incrementCents;
}

export function fareForWholeKilometers(schedule, distanceKm, passenger) {
  if (!Number.isInteger(distanceKm) || distanceKm < 1 || distanceKm > 100) {
    throw new Error("Enter a whole-kilometer distance between 1 and 100. Fractional-distance billing requires the official fare guide.");
  }
  if (!passengerClasses.includes(passenger)) {
    throw new Error("Unsupported passenger type");
  }
  if (schedule.calculation_policy !== "whole_kilometers_only") {
    throw new Error("This fare schedule is not supported by the current estimator");
  }

  const discounted = passenger !== "regular";
  const base = Number(discounted ? schedule.discount_base_cents : schedule.regular_base_cents);
  const rate = Number(discounted ? schedule.discount_extra_cents : schedule.regular_extra_cents);
  const roundingIncrement = Number(schedule.rounding_increment_cents ?? 0);
  const baseDistance = Number(schedule.base_distance_km);
  const beyond = Math.max(0, distanceKm - baseDistance);
  const extra = beyond * rate;
  const unroundedTotal = base + extra;

  if (![base, rate, extra, unroundedTotal, baseDistance, roundingIncrement].every(Number.isSafeInteger) ||
      base < 0 || rate < 0 || baseDistance < 1 || roundingIncrement < 0) {
    throw new Error("Invalid fare schedule data");
  }

  const total = roundToIncrementHalfUp(unroundedTotal, roundingIncrement);
  const roundingAdjustment = total - unroundedTotal;

  return {
    amountPhp: (total / 100).toFixed(2),
    breakdown: {
      baseDistanceKm: baseDistance,
      basePhp: (base / 100).toFixed(2),
      extraWholeKm: beyond,
      extraRatePhp: (rate / 100).toFixed(2),
      additionalPhp: (extra / 100).toFixed(2),
      unroundedTotalPhp: (unroundedTotal / 100).toFixed(2),
      roundingAdjustmentPhp: (roundingAdjustment / 100).toFixed(2),
      roundingIncrementPhp: roundingIncrement > 0 ? (roundingIncrement / 100).toFixed(2) : null
    },
    rounding: roundingIncrement > 0 ? {
      method: "nearest_increment_half_up",
      incrementPhp: (roundingIncrement / 100).toFixed(2),
      unroundedAmountPhp: (unroundedTotal / 100).toFixed(2),
      adjustmentPhp: (roundingAdjustment / 100).toFixed(2)
    } : null
  };
}

export function fareExamplesForMeters(schedule, meters, passenger) {
  if (!Number.isFinite(meters) || meters < 1000 || meters > 100000) {
    throw new Error("GPS fare examples require at least 1 km of accepted movement");
  }
  const lowerKm = Math.max(1, Math.floor(meters / 1000));
  const upperKm = Math.max(1, Math.ceil(meters / 1000));
  return [
    { kilometers: lowerKm, ...fareForWholeKilometers(schedule, lowerKm, passenger) },
    { kilometers: upperKm, ...fareForWholeKilometers(schedule, upperKm, passenger) }
  ];
}
