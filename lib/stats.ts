/** Small, dependency-free statistics for the A/B report. */

/** Standard normal CDF (Abramowitz-Stegun 26.2.17). */
export function normalCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z))
  const d = 0.3989423 * Math.exp((-z * z) / 2)
  const tail = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))))
  return z >= 0 ? 1 - tail : tail
}

/** Two-sided p-value of a two-proportion z-test. */
export function twoProportionP(c1: number, n1: number, c2: number, n2: number): number | null {
  if (n1 < 1 || n2 < 1) return null
  const p = (c1 + c2) / (n1 + n2)
  const se = Math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2))
  if (!se) return null
  return Math.min(1, 2 * (1 - normalCdf(Math.abs(c1 / n1 - c2 / n2) / se)))
}

/**
 * Visitors needed per arm to detect a relative lift `mde` over `baseline`
 * at alpha 0.05 (two-sided) and 80% power.
 */
export function requiredSampleSize(baseline: number, mde = 0.2): number | null {
  if (!(baseline > 0 && baseline < 1)) return null
  const p2 = Math.min(0.999, baseline * (1 + mde))
  const zA = 1.959964
  const zB = 0.841621
  const n = ((zA + zB) ** 2 * (baseline * (1 - baseline) + p2 * (1 - p2))) / (p2 - baseline) ** 2
  return Math.ceil(n)
}

/**
 * Sample-ratio-mismatch check: chi-square goodness of fit of observed arm
 * sizes vs configured weights. Wilson-Hilferty approximation for the p-value.
 * p < 0.01 means bucketing or tracking is broken; do not trust the test.
 */
export function srmPValue(observed: number[], weights: number[]): number | null {
  const total = observed.reduce((a, b) => a + b, 0)
  const wSum = weights.reduce((a, b) => a + b, 0)
  const k = observed.length - 1
  if (total < 20 || k < 1) return null
  let chi = 0
  observed.forEach((o, i) => {
    const e = (total * weights[i]) / wSum
    if (e > 0) chi += (o - e) ** 2 / e
  })
  const z = (Math.cbrt(chi / k) - (1 - 2 / (9 * k))) / Math.sqrt(2 / (9 * k))
  return 1 - normalCdf(z)
}
