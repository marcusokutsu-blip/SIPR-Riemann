/** Live objects from SIPR Volume 3 v6.00.
 * The lock is ξ as a function on ℂ: Γ = 2ρ − 1, the tangential prime sum,
 * and the normal factor n^{−w} kept apart from that sum.
 * The vanishing is the second residual, the static flux: Ramanujan’s even
 * correction on the weight-two series P, the cling after the two faces are
 * added. Theorem 20 equates that vanishing with Bombieri. Nothing here
 * forces the flux to zero. The elliptic probe is a local a_p. It is not BSD. */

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
 * Hardy Z(t) with a pole/near-zero denominator guard on the C₀ term.
 * For production scans at larger t, pair with a higher-order R–S remainder.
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
  let c0 = 0;
  if (Math.abs(denom) > 1e-9) {
    c0 = Math.cos(2 * Math.PI * (p * p - p - 1 / 16)) / denom;
  }

  const sign = N % 2 === 0 ? -1 : 1;
  return s + sign * Math.pow(t / (2 * Math.PI), -0.25) * c0;
}

export type ScanOptions = {
  step?: number;
  refinementSteps?: number;
  flagNearZeroExtrema?: boolean;
};

export type SignChangeHit = {
  t: number;
  suspectedDoubleZero: boolean;
};

export function signChanges(
  t0: number,
  t1: number,
  opts: ScanOptions = {},
): SignChangeHit[] {
  const step = opts.step ?? 0.04;
  const refinementSteps = opts.refinementSteps ?? 48;
  const out: SignChangeHit[] = [];

  let prevT = t0;
  let prev = hardyZ(t0);
  let prevAbs = Math.abs(prev);
  let prevSlope = Number.NaN;

  for (let t = t0 + step; t <= t1 + 1e-9; t += step) {
    const z = hardyZ(t);
    const absZ = Math.abs(z);

    if (Number.isFinite(prev) && Number.isFinite(z) && prev * z < 0) {
      let a = prevT;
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
      out.push({ t: (a + b) / 2, suspectedDoubleZero: false });
    } else if (opts.flagNearZeroExtrema) {
      const slope = absZ - prevAbs;
      if (Number.isFinite(prevSlope) && prevSlope < 0 && slope > 0 && prevAbs < 0.05) {
        out.push({ t: prevT, suspectedDoubleZero: true });
      }
      prevSlope = slope;
    }

    prevT = t;
    prev = z;
    prevAbs = absZ;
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

/** Short Weierstrass curve y² = x³ + a·x + b over ℚ (good-reduction probe). */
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
 * This is the static flux of that prime. It is zero for every n precisely when w = 0.
 */
export function staticFlux(n: number, w: number): number {
  if (!(n > 1) || !Number.isFinite(w)) return 0;
  if (w === 0) return 0;
  const y = w * Math.log(n);
  return 2 * (Math.cosh(y) - 1) / Math.sqrt(n);
}

/** Gaussian-weighted sum of the static flux. The phase is not in this sum. */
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
 * One SIPR Aeon. Glue is the sum of the faces: 1 + 1 = 2.
 * The two unit faces multiply as 1 × 1 = 1.
 * The excess 2 − 1 = 1 is constant and is the gravity on the neighbors.
 * The snap past the two primaries is κ. It is zero only at w = 0.
 * The excess is not the snap.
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
  bombieriTerm: boolean;
};

export function aeonWeb(n: number, w: number): AeonWeb {
  const safeN = n > 1 ? n : 2;
  const u = w * Math.log(safeN);
  const face = Math.exp(u);
  const inv = Math.exp(-u);
  const inverseProduct = face * inv;
  const primaries = 2;
  const remainder = face + inv - primaries;
  const additiveClose = primaries;
  const multiplicativeClose = 1;
  return {
    n: safeN,
    w,
    additiveClose,
    multiplicativeClose,
    excess: additiveClose - multiplicativeClose,
    inverseProduct,
    primaries,
    oddScramble: -Math.sinh(u) / Math.sqrt(safeN),
    remainder,
    dressed: remainder / Math.sqrt(safeN),
    bombieriTerm: Math.abs(remainder) < 1e-14,
  };
}
