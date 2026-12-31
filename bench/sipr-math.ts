/** Live objects from SIPR Volume 3 v6.00.
 * The lock is ξ as a function on ℂ: Γ = 2ρ − 1, the tangential prime sum,
 * and the normal factor n^{−w} kept apart from that sum.
 * The static flux is Δ(n,w) = 1 + κ(n,w). The leftover 1 is the on-line part.
 * The second residual R^{(2)} is the off-line part. That part vanishes iff w = 0.
 * Theorem 20 equates that vanishing with Bombieri. The equivalence is the
 * confirmation. Nothing here forces the off-line part to zero.
 * The elliptic probe is a local a_p. It is not BSD. */

export const SCHEMA_VERSION = "sipr-v3-v6.00-ledger-1";

/** Guards a cloner can print beside a report. Not a proof threshold. */
export const LEDGER_GUARDS = {
  schema: SCHEMA_VERSION,
  primeLimit: 4000,
  hardyPoleEps: 1e-9,
  scanStep: 0.04,
} as const;

export function deltaT(T: number): number {
  const safe = Math.max(T, 2 * Math.PI + 1);
  return (2 * Math.PI) / Math.log(safe / (2 * Math.PI));
}

/** Riemann–Siegel θ, Stirling through the 1/t³ term. */
export function theta(t: number): number {
  const safeT = Math.max(t, 1e-6);
  return (
    (safeT / 2) * Math.log(safeT / (2 * Math.PI)) -
    safeT / 2 -
    Math.PI / 8 +
    1 / (48 * safeT) +
    7 / (5760 * safeT * safeT * safeT)
  );
}

/**
 * Hardy Z(t), Riemann–Siegel main sum plus the C₀ term.
 * The cosine in the denominator vanishes at half-integers of the fractional
 * part. Dividing and then cutting at 1e-9 leaves a step, and a scan step
 * that straddles that cut can invent a sign change. The term below is the
 * same quotient with ε² in the denominator, so it is continuous and equals
 * the classical term when the cosine is not small.
 */
export function hardyZ(t: number): number {
  if (!Number.isFinite(t) || t <= 0) return Number.NaN;
  const a = Math.sqrt(t / (2 * Math.PI));
  const N = Math.floor(a);
  const p = a - N;
  const th = theta(t);

  let s = 0;
  for (let n = 1; n <= N; n++) {
    s += Math.cos(th - t * Math.log(n)) / Math.sqrt(n);
  }
  s *= 2;

  const denom = Math.cos(2 * Math.PI * p);
  const num = Math.cos(2 * Math.PI * (p * p - p - 1 / 16));
  const eps = LEDGER_GUARDS.hardyPoleEps;
  const c0 = (num * denom) / (denom * denom + eps * eps);

  const sign = N % 2 === 0 ? -1 : 1;
  return s + sign * Math.pow(t / (2 * Math.PI), -0.25) * c0;
}

export type ScanOptions = {
  step?: number;
  refinementSteps?: number;
};

/** Ordinates where Hardy Z changes sign.
 * A number in the third argument is the step. An options object is the same step by name.
 * The sample times are t0 + i·step, so the grid does not drift.
 * A dip of |Z| is not a sign change and is not reported. */
export function signChanges(
  t0: number,
  t1: number,
  stepOrOpts: number | ScanOptions = LEDGER_GUARDS.scanStep,
): number[] {
  const step = typeof stepOrOpts === "number" ? stepOrOpts : (stepOrOpts.step ?? LEDGER_GUARDS.scanStep);
  const refinementSteps =
    typeof stepOrOpts === "number" ? 48 : (stepOrOpts.refinementSteps ?? 48);
  const out: number[] = [];
  if (!(step > 0) || !(t1 > t0)) return out;

  const steps = Math.floor((t1 - t0) / step + 1e-9);
  let prev = hardyZ(t0);

  for (let i = 1; i <= steps; i++) {
    const t = t0 + i * step;
    const z = hardyZ(t);
    if (Number.isFinite(prev) && Number.isFinite(z) && prev * z < 0) {
      let a = t0 + (i - 1) * step;
      let b = t;
      let za = prev;
      for (let k = 0; k < refinementSteps; k++) {
        const m = (a + b) / 2;
        const zm = hardyZ(m);
        if (za * zm <= 0) {
          b = m;
        } else {
          a = m;
          za = zm;
        }
      }
      out.push((a + b) / 2);
    }
    prev = z;
  }
  return out;
}

export function widthOf(sigma: number): number {
  return Math.abs(sigma - 0.5);
}

export function gaussianPeak(T: number): number {
  const d = deltaT(T);
  return 1 / (d * Math.sqrt(2 * Math.PI));
}

export function twoH(T: number): number {
  return 2 * gaussianPeak(T);
}

export function appearance(w: number, T: number): number {
  const d = deltaT(T);
  return twoH(T) * Math.exp((w * w) / (2 * d * d));
}

export function displacement(w: number, T: number): number {
  return appearance(w, T) - twoH(T);
}

export function kappa(w: number, T: number): number {
  return displacement(w, T);
}

export function snapFactor(x: number, w: number): number {
  if (w === 0) return 2;
  return x ** w + x ** -w;
}

export function wStar(T: number): number {
  const d = deltaT(T);
  const inside = 1 + 0.06 * d * d * Math.sqrt(2 * Math.PI);
  return d * Math.sqrt(2 * Math.log(inside));
}

export function atomLower(w: number, T: number): number {
  if (w <= 0) return 0;
  return Math.exp(-1 / 8) * appearance(w, T);
}

export function farTail(T: number): number {
  const d = deltaT(T);
  return d * Math.exp(-1 / (8 * d * d));
}

/** Log-space majorant ratio log(M/A) to avoid exp() overflow/underflow at large T. */
export function logMajorantRatio(w: number, T: number): number {
  const d = deltaT(T);
  return (1 - 4 * w * w) / (8 * d * d);
}

export function majorantScale(T: number): number {
  const d = deltaT(T);
  if (!(d > 0)) return Number.POSITIVE_INFINITY;
  const logArg = 1 / (8 * d * d);
  if (logArg > 700) return Number.POSITIVE_INFINITY;
  return twoH(T) * Math.exp(logArg);
}

export function majorantRatio(w: number, T: number): number {
  const lr = logMajorantRatio(w, T);
  if (lr > 700) return Number.POSITIVE_INFINITY;
  if (lr < -745) return 0;
  return Math.exp(lr);
}

export function envelopeUnderAtom(w: number): boolean {
  return w > 0.5;
}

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

export function fourierReach(T: number): number {
  return Math.exp(3 / deltaT(T));
}

let primeCache: number[] = [];

function ensurePrimesUpTo(limit: number): number[] {
  const n = Math.floor(limit);
  if (n < 2) return [];
  const lastCached = primeCache.length > 0 ? primeCache[primeCache.length - 1] : 0;
  if (n <= lastCached) return primeCache;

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
  return primeCache;
}

function upperBoundPrimeIndex(primes: number[], limit: number): number {
  let lo = 0;
  let hi = primes.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (primes[mid] <= limit) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

export function primeSidePartial(T: number, limit = 4000): number {
  const primes = ensurePrimesUpTo(limit);
  const end = upperBoundPrimeIndex(primes, limit);
  const d = deltaT(T);
  const d2 = d * d;
  let sum = 0;

  for (let i = 0; i < end; i++) {
    const p = primes[i];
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

/** Local a_p probe. Not BSD.
 * countPointsModP walks x and y, so it is O(p²). primeLimit 257 is the intended size.
 * twistD is treated as an integer. The skip p % twistD === 0 is the ramified prime
 * of a squarefree odd twist. A limit of a few thousand is slow. */
export type EllipticCurveQ = { a: number; b: number };

export function countPointsModP(curve: EllipticCurveQ, p: number): number {
  const a = ((curve.a % p) + p) % p;
  const b = ((curve.b % p) + p) % p;

  const rhsCount = new Int32Array(p);
  for (let x = 0; x < p; x++) {
    const x2 = (x * x) % p;
    const rhs = ((((x2 * x) % p) + ((a * x) % p) + b) % p + p) % p;
    rhsCount[rhs]++;
  }

  let count = 1; // point at infinity
  for (let y = 0; y < p; y++) {
    const y2 = (y * y) % p;
    count += rhsCount[y2];
  }
  return count;
}

export type BsdProbe = {
  primeLimit: number;
  /** Partial Euler product ∏_{p ≤ limit} (p / (p + 1 - a_p)) at s = 1 (heuristic only). */
  eulerProductAt1: number;
  /** Partial log-derivative proxy ∑ (a_p log p) / p. */
  traceWeightedSum: number;
  /** Hasse-bound normalized residuals a_p / (2√p). */
  maxNormalizedTrace: number;
  /** Quadratic-twist probe for E_d: y² = x³ + d²·a·x + d³·b. */
  twistParityProxy: number;
};

export function bsdLocalProbe(
  curve: EllipticCurveQ,
  primeLimit = 257,
  twistD = 1,
): BsdProbe {
  const primes = ensurePrimesUpTo(primeLimit);
  const end = upperBoundPrimeIndex(primes, primeLimit);
  const twisted: EllipticCurveQ = {
    a: curve.a * twistD * twistD,
    b: curve.b * twistD * twistD * twistD,
  };

  let eulerProductAt1 = 1;
  let traceWeightedSum = 0;
  let maxNormalizedTrace = 0;
  let twistParityProxy = 0;

  for (let i = 0; i < end; i++) {
    const p = primes[i];
    if (twistD !== 1 && p % twistD === 0) continue; // skip ramified primes in naive probe
    const ap = p + 1 - countPointsModP(curve, p);
    const denom = p + 1 - ap;
    if (denom > 0) eulerProductAt1 *= p / denom;

    const norm = Math.abs(ap) / (2 * Math.sqrt(p));
    if (norm > maxNormalizedTrace) maxNormalizedTrace = norm;
    traceWeightedSum += (ap * Math.log(p)) / p;

    const apTwist = p + 1 - countPointsModP(twisted, p);
    twistParityProxy += apTwist / Math.sqrt(p);
  }

  return {
    primeLimit,
    eulerProductAt1,
    traceWeightedSum,
    maxNormalizedTrace,
    twistParityProxy,
  };
}

/**
 * Prime weight at latitude w: φ(w) = n^{−1/2} e^{−w log n}.
 * The first residual is the lift off the line, φ(w) − φ(0).
 * The two faces add to the second residual, which is even and carries no phase:
 * R^{(2)}(n,w) = φ(w) + φ(−w) − 2φ(0) = n^{−1/2} · 2 (cosh(w log n) − 1).
 * This is the off-line part of the static flux of that prime.
 * It is zero for every n precisely when w = 0.
 */
export function staticFlux(n: number, w: number): number {
  if (!(n > 1) || !Number.isFinite(w)) return 0;
  if (w === 0) return 0;
  const y = w * Math.log(n);
  return 2 * (Math.cosh(y) - 1) / Math.sqrt(n);
}

/**
 * Static flux Δ(n,w) = 1 + κ(n,w), with κ = n^w + n^{−w} − 2.
 * The leftover 1 is the on-line part. κ is the snap.
 * expm1 keeps a tiny latitude from collapsing to the line.
 */
export function staticFluxDelta(n: number, w: number): number {
  if (!(n > 1) || !Number.isFinite(w)) return 1;
  if (w === 0) return 1;
  const u = w * Math.log(n);
  return 1 + Math.expm1(u) + Math.expm1(-u);
}

export type StaticFluxSplit = {
  onLine: number;
  offLine: number;
  total: number;
};

/**
 * Split of n^{−1/2} Δ(n,w) = n^{−1/2} + R_n^{(2)}(w).
 * onLine is the leftover dressed by the on-line weight.
 * offLine is the second residual. total is their sum.
 */
export function staticFluxSplit(n: number, w: number): StaticFluxSplit {
  const safeN = n > 1 ? n : 2;
  const onLine = 1 / Math.sqrt(safeN);
  const kappaSnap = w === 0 || !Number.isFinite(w) ? 0 : Math.expm1(w * Math.log(safeN)) + Math.expm1(-w * Math.log(safeN));
  const offLine = onLine * kappaSnap;
  const total = onLine * staticFluxDelta(safeN, w);
  return { onLine, offLine, total };
}

/** Gaussian-weighted sum of the off-line part of the static flux. The phase is not in this sum.
 * The factor log p is Λ(p^k). Von Mangoldt at a prime power is log p, not k log p. */
export function fluxSum(w: number, T: number, limit = 4000): number {
  const height = Math.max(Math.abs(T), 2 * Math.PI + 1);
  const d2 = deltaT(height) ** 2;
  const primes = ensurePrimesUpTo(limit);
  const end = upperBoundPrimeIndex(primes, limit);
  let sum = 0;
  for (let i = 0; i < end; i++) {
    const p = primes[i];
    const logp = Math.log(p);
    let pk = p;
    while (pk <= limit) {
      const ln = Math.log(pk);
      const gauss = Math.exp((-d2 * ln * ln) / 2);
      if (gauss < 1e-15) break;
      sum += logp * gauss * staticFlux(pk, w);
      if (pk > limit / p) break;
      pk *= p;
    }
  }
  return sum;
}

/**
 * The lock of ξ on ℂ at one trial point ρ = σ + iγ.
 * Re Γ is normal to the critical line. Im Γ is tangent to it.
 * The sound uses the phase on the line. The factor n^{−w} is not part of that sum.
 */
export type LockOnC = {
  sigma: number;
  gamma: number;
  normal: number;
  tangent: number;
  partnerNormal: number;
  partnerTangent: number;
  soundCos: number;
  soundSin: number;
  dressedCos: number;
  dressedSin: number;
  onCircle: boolean;
  primeLimit: number;
};

export function lockOnC(sigma: number, gamma: number, limit = 4000): LockOnC {
  const w = Math.abs(sigma - 0.5);
  const height = Math.max(Math.abs(gamma), 2 * Math.PI + 1);
  const d2 = deltaT(height) ** 2;
  const primes = ensurePrimesUpTo(limit);
  const end = upperBoundPrimeIndex(primes, limit);
  let soundCos = 0;
  let soundSin = 0;
  let dressedCos = 0;
  let dressedSin = 0;
  for (let i = 0; i < end; i++) {
    const p = primes[i];
    const logp = Math.log(p);
    let pk = p;
    while (pk <= limit) {
      const ln = Math.log(pk);
      const gauss = Math.exp((-d2 * ln * ln) / 2);
      if (gauss < 1e-15) break;
      const base = (logp / Math.sqrt(pk)) * gauss;
      const phase = gamma * ln;
      const c = Math.cos(phase);
      const s = Math.sin(phase);
      soundCos += base * c;
      soundSin += base * s;
      const dress = Math.exp(-w * ln);
      dressedCos += base * dress * c;
      dressedSin += base * dress * s;
      if (pk > limit / p) break;
      pk *= p;
    }
  }
  const normal = 2 * sigma - 1;
  return {
    sigma,
    gamma,
    normal,
    tangent: 2 * gamma,
    partnerNormal: -normal,
    partnerTangent: -2 * gamma,
    soundCos,
    soundSin,
    dressedCos,
    dressedSin,
    onCircle: w < 1e-9,
    primeLimit: limit,
  };
}

/**
 * One SIPR Aeon. The sum of the faces is 1 + 1 = 2. That sum is the glue.
 * The two unit faces multiply as 1 × 1 = 1. The product is identically 1.
 * The excess 2 − 1 = 1 is constant and is the gravity on the neighbors.
 * The snap is the remainder. The static flux is Δ = 1 + κ.
 * bombieriTerm is the equivalence at w = 0.
 * It is the confirmation, not a float test, and it does not force the latitude.
 */
export type AeonWeb = {
  n: number;
  w: number;
  additiveClose: number;
  multiplicativeClose: number;
  excess: number;
  inverseProduct: number;
  primaries: number;
  oddScramble: number;
  remainder: number;
  dressed: number;
  /** True only at w = 0. The equivalence. Not a threshold on the remainder. */
  bombieriTerm: boolean;
  /** True when a nonzero latitude still produced a zero remainder in float64. */
  remainderUnderflow: boolean;
};

export function aeonWeb(n: number, w: number): AeonWeb {
  const safeN = n > 1 ? n : 2;
  const u = w * Math.log(safeN);
  const remainder = Math.expm1(u) + Math.expm1(-u);
  const additiveClose = 2;
  const multiplicativeClose = 1;
  return {
    n: safeN,
    w,
    additiveClose,
    multiplicativeClose,
    excess: additiveClose - multiplicativeClose,
    inverseProduct: 1,
    primaries: additiveClose,
    oddScramble: -Math.sinh(u) / Math.sqrt(safeN),
    remainder,
    dressed: remainder / Math.sqrt(safeN),
    bombieriTerm: w === 0,
    remainderUnderflow: w !== 0 && remainder === 0,
  };
}
