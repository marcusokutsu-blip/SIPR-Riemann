/** Live objects from SIPR Volume 3 v6.00, plus the step-six cell bound as a numerical probe.
 * v6.00 Theorem 20 is an equivalence. Nothing here proves P ≡ 0. */

export function deltaT(T: number): number {
  const safe = Math.max(T, 2 * Math.PI + 1);
  return (2 * Math.PI) / Math.log(safe / (2 * Math.PI));
}

/** Riemann–Siegel θ, Stirling through the 1/t³ term. */
export function theta(t: number): number {
  return (
    (t / 2) * Math.log(t / (2 * Math.PI)) -
    t / 2 -
    Math.PI / 8 +
    1 / (48 * t) +
    7 / (5760 * t * t * t)
  );
}

/**
 * Hardy Z(t) by the Riemann–Siegel main sum plus the leading correction C₀.
 * Sign changes of Z are on-line zeros of ζ. A finite scan is not P ≡ 0.
 */
export function hardyZ(t: number): number {
  const a = Math.sqrt(t / (2 * Math.PI));
  const N = Math.floor(a);
  const p = a - N;
  const th = theta(t);
  let s = 0;
  for (let n = 1; n <= N; n++) {
    s += Math.cos(th - t * Math.log(n)) / Math.sqrt(n);
  }
  s *= 2;
  const c0 =
    Math.cos(2 * Math.PI * (p * p - p - 1 / 16)) / Math.cos(2 * Math.PI * p);
  const sign = N % 2 === 0 ? -1 : 1;
  return s + sign * Math.pow(t / (2 * Math.PI), -0.25) * c0;
}

export function signChanges(t0: number, t1: number, step = 0.04): number[] {
  const out: number[] = [];
  let prevT = t0;
  let prev = hardyZ(t0);
  for (let t = t0 + step; t <= t1 + 1e-9; t += step) {
    const z = hardyZ(t);
    if (prev * z < 0) {
      let a = prevT;
      let b = t;
      let za = prev;
      for (let k = 0; k < 48; k++) {
        const m = (a + b) / 2;
        const zm = hardyZ(m);
        if (za * zm <= 0) b = m;
        else {
          a = m;
          za = zm;
        }
      }
      out.push((a + b) / 2);
    }
    prevT = t;
    prev = z;
  }
  return out;
}

export function widthOf(sigma: number): number {
  return Math.abs(sigma - 0.5);
}

/** h(γ) for the mass-one Gaussian of width δ(T). */
export function gaussianPeak(T: number): number {
  const d = deltaT(T);
  return 1 / (d * Math.sqrt(2 * Math.PI));
}

/** On-line value 2 h(γ). */
export function twoH(T: number): number {
  return 2 * gaussianPeak(T);
}

/**
 * Appearance of one off-line pair under the Gaussian continuation.
 * A(w) = h(γ−iw) + h(γ+iw) = 2 h(γ) exp(w² / (2 δ²)).
 * ID. This is not the displacement.
 */
export function appearance(w: number, T: number): number {
  const d = deltaT(T);
  return twoH(T) * Math.exp((w * w) / (2 * d * d));
}

/**
 * Width atom, Definition 8 of v6.00.
 * Δ(w) = h(γ−iw) + h(γ+iw) − 2 h(γ).
 * Zero at w = 0. Positive for w > 0 on this Gaussian.
 */
export function displacement(w: number, T: number): number {
  return appearance(w, T) - twoH(T);
}

/** Older name used by the chart. Same object as displacement. */
export function kappa(w: number, T: number): number {
  return displacement(w, T);
}

/** x^w + x^{−w}. Equals 2 at w = 0. Illustrates the snap, not Δ. */
export function snapFactor(x: number, w: number): number {
  if (w === 0) return 2;
  return x ** w + x ** -w;
}

/**
 * v5.23 tail threshold. Withdrawn as a proof in v6.00.
 * Kept so the bench can show the sliver the older argument used.
 */
export function wStar(T: number): number {
  const d = deltaT(T);
  const inside = 1 + 0.06 * d * d * Math.sqrt(2 * Math.PI);
  return d * Math.sqrt(2 * Math.log(inside));
}

/**
 * Step-six lower envelope on one Gaussian cell, with the e^{−1/8} seating slack
 * from the v5.23 cell estimate. For w = 0 this is 0.
 * Not a theorem that the prime side is smaller.
 */
export function atomLower(w: number, T: number): number {
  if (w <= 0) return 0;
  return Math.exp(-1 / 8) * appearance(w, T);
}

/**
 * Far-tail envelope quoted for E_*(T): O(δ exp(−1/(8δ²))), constant taken as 1.
 * An envelope for the display, not a proved constant.
 */
export function farTail(T: number): number {
  const d = deltaT(T);
  return d * Math.exp(-1 / (8 * d * d));
}

/**
 * Absolute envelope, Lemma 1, in the bench normalization.
 * Same prefactor as the on-line appearance 2h(γ), times exp(1/(8δ²)).
 * Not the far-tail display envelope above.
 */
export function majorantScale(T: number): number {
  const d = deltaT(T);
  if (!(d > 0)) return Number.POSITIVE_INFINITY;
  return twoH(T) * Math.exp(1 / (8 * d * d));
}

/** Lemma 2. M/A = exp((1−4w²)/(8δ²)). */
export function majorantRatio(w: number, T: number): number {
  const d = deltaT(T);
  return Math.exp((1 - 4 * w * w) / (8 * d * d));
}

/** True exactly when that ratio is strictly below 1. */
export function envelopeUnderAtom(w: number): boolean {
  return w > 0.5;
}

/** Γ = 2ρ − 1. The map τ sends Γ to −Γ and keeps the width. */
export type SmithFace = {
  gammaRe: number;
  gammaIm: number;
  partnerRe: number;
  partnerIm: number;
  width: number;
};

export function smithFace(sigma: number, gamma: number): SmithFace {
  const gammaRe = 2 * sigma - 1;
  const gammaIm = 2 * gamma;
  return {
    gammaRe,
    gammaIm,
    partnerRe: -gammaRe,
    partnerIm: -gammaIm,
    width: Math.abs(gammaRe) / 2,
  };
}

/** n at which the Gaussian Fourier factor exp(−δ² (log n)² / 2) has fallen by e^{−9/2}. */
export function fourierReach(T: number): number {
  return Math.exp(3 / deltaT(T));
}

let primeCacheLimit = 0;
let primeCache: number[] = [];

function primesUpTo(limit: number): number[] {
  const n = Math.floor(limit);
  if (n <= primeCacheLimit) return primeCache.filter((p) => p <= n);
  const mark = new Uint8Array(n + 1);
  const out: number[] = [];
  for (let p = 2; p <= n; p++) {
    if (mark[p]) continue;
    out.push(p);
    if (p <= n / p) {
      for (let q = p * p; q <= n; q += p) mark[q] = 1;
    }
  }
  primeCache = out;
  primeCacheLimit = n;
  return out;
}

/**
 * Truncated prime side of the explicit formula against the Gaussian Fourier transform
 * ĥ(ξ) = exp(−δ² ξ² / 2), weight Λ(n)/√n.
 * This is a partial sum. It is an upper bound on the infinite sum only when the
 * Fourier reach sits inside the truncation.
 */
export function primeSidePartial(T: number, limit = 4000): number {
  const d = deltaT(T);
  const d2 = d * d;
  let sum = 0;
  for (const p of primesUpTo(limit)) {
    const logp = Math.log(p);
    let pk = p;
    while (pk <= limit) {
      const ln = Math.log(pk);
      const weight = Math.exp((-d2 * ln * ln) / 2);
      if (weight < 1e-15) break;
      sum += (logp / Math.sqrt(pk)) * weight;
      if (pk > limit / p) break;
      pk *= p;
    }
  }
  return sum;
}

export type BoundReport = {
  delta: number;
  appearance: number;
  rest: number;
  displacement: number;
  atomLower: number;
  farTail: number;
  majorant: number;
  /** M/A. Under the atom exactly when this is < 1, i.e. w > 1/2. */
  majorantRatio: number;
  envelopeUnderAtom: boolean;
  primePartial: number;
  primeLimit: number;
  reach: number;
  truncationCovers: boolean;
  /** atomLower − farTail. What |F_near + L| must absorb if the cell identity is to fail. */
  gap: number;
};

export function boundReport(w: number, T: number, primeLimit = 4000): BoundReport {
  const reach = fourierReach(T);
  return {
    delta: deltaT(T),
    appearance: appearance(w, T),
    rest: twoH(T),
    displacement: displacement(w, T),
    atomLower: atomLower(w, T),
    farTail: farTail(T),
    majorant: majorantScale(T),
    majorantRatio: majorantRatio(w, T),
    envelopeUnderAtom: envelopeUnderAtom(w),
    primePartial: primeSidePartial(T, primeLimit),
    primeLimit,
    reach,
    truncationCovers: reach <= primeLimit,
    gap: atomLower(w, T) - farTail(T),
  };
}

export type FaceName = "ρ" | "ρ̄" | "1−ρ" | "1−ρ̄";

export type Face = { name: FaceName; re: number; im: number; upper: boolean };

export function quartet(sigma: number, gamma: number): Face[] {
  return [
    { name: "ρ", re: sigma, im: gamma, upper: true },
    { name: "ρ̄", re: sigma, im: -gamma, upper: false },
    { name: "1−ρ", re: 1 - sigma, im: -gamma, upper: false },
    { name: "1−ρ̄", re: 1 - sigma, im: gamma, upper: true },
  ];
}

/** Klein four-group on face order (ρ, ρ̄, 1−ρ, 1−ρ̄). No fifth map. */
export const KLEIN = {
  id: [0, 1, 2, 3],
  C: [1, 0, 3, 2],
  tau: [2, 3, 0, 1],
  tauC: [3, 2, 1, 0],
} as const;

export const KLEIN_ORDER = ["id", "C", "tau", "tauC"] as const;
export type KleinName = (typeof KLEIN_ORDER)[number];

export const KLEIN_LABEL: Record<KleinName, string> = {
  id: "id",
  C: "C",
  tau: "τ",
  tauC: "τC",
};

export function composeKlein(left: KleinName, right: KleinName): KleinName {
  const L = KLEIN[left];
  const R = KLEIN[right];
  const src = [0, 1, 2, 3].map((i) => R[L[i]]);
  const found = KLEIN_ORDER.find((name) => KLEIN[name].every((v, i) => v === src[i]));
  if (!found) throw new Error("composition left the four maps");
  return found;
}

export function formatNum(x: number, digits = 6): string {
  if (!Number.isFinite(x)) return "—";
  const ax = Math.abs(x);
  if (ax !== 0 && (ax < 1e-4 || ax >= 1e6)) return x.toExponential(3);
  return x.toFixed(digits);
}
