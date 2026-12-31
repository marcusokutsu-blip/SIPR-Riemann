import assert from "node:assert/strict";
import test from "node:test";
import {
  aeonWeb,
  lockOnC,
  signChanges,
  snapFactor,
  staticFlux,
  staticFluxDelta,
  staticFluxSplit,
  SCHEMA_VERSION,
} from "./sipr-math.ts";

function phi(n: number, w: number): number {
  return n ** -0.5 * Math.exp(-w * Math.log(n));
}

test("the lock splits the plane and the normal factor is idle only on the line", () => {
  const on = lockOnC(0.5, 14.134725, 500);
  assert.ok(Math.abs(on.normal) < 1e-12);
  assert.ok(Math.abs(on.tangent - 2 * 14.134725) < 1e-9);
  assert.equal(on.partnerNormal, -on.normal);
  assert.equal(on.partnerTangent, -on.tangent);
  assert.ok(Math.abs(on.soundCos - on.dressedCos) < 1e-9);
  assert.ok(Math.abs(on.soundSin - on.dressedSin) < 1e-9);

  const off = lockOnC(0.7, 14.134725, 500);
  assert.ok(Math.abs(off.normal - 0.4) < 1e-12);
  assert.ok(Math.abs(off.soundCos - off.dressedCos) > 1e-8);
});

test("the second residual is the sum of the two lifts and vanishes only at w = 0", () => {
  const n = 7;
  const w = 0.2;
  const lift = (v: number) => phi(n, v) - phi(n, 0);
  assert.equal(staticFlux(n, 0), 0);
  assert.ok(Math.abs(staticFlux(n, w) - staticFlux(n, -w)) < 1e-12);
  assert.ok(Math.abs(lift(w) + lift(-w) - staticFlux(n, w)) < 1e-12);
  assert.ok(staticFlux(n, w) > 0);
});

test("a tiny latitude is not the line, even when a raw exponential would underflow", () => {
  const tiny = aeonWeb(2, 1e-9);
  assert.equal(tiny.bombieriTerm, false);
  assert.equal(tiny.inverseProduct, 1);
  assert.equal(tiny.excess, 1);
  assert.ok(tiny.remainder > 0);
  assert.equal(tiny.remainderUnderflow, false);
});

test("a numeric step and a named step return ordinates, not objects", () => {
  assert.equal(SCHEMA_VERSION, "sipr-v3-v6.00-ledger-1");
  const byNumber = signChanges(14, 25, 0.05);
  const byName = signChanges(14, 25, { step: 0.05 });
  assert.ok(byNumber.length > 0);
  assert.equal(byNumber.length, byName.length);
  assert.equal(typeof byNumber[0], "number");
});

test("one Aeon: the excess is the missing 1, and the snap is not that excess", () => {
  const on = aeonWeb(2, 0);
  assert.equal(on.additiveClose, 2);
  assert.equal(on.multiplicativeClose, 1);
  assert.equal(on.excess, 1);
  assert.equal(on.inverseProduct, 1);
  assert.equal(on.remainder, 0);
  assert.equal(on.bombieriTerm, true);

  const off = aeonWeb(2, 0.2);
  assert.equal(off.excess, 1);
  assert.ok(Math.abs(off.inverseProduct - 1) < 1e-12);
  assert.ok(off.remainder > 0);
  assert.ok(Math.abs(off.excess - off.remainder) > 0.5);
  assert.equal(off.bombieriTerm, false);
  assert.ok(Math.abs(off.dressed - off.remainder / Math.sqrt(2)) < 1e-12);
});

test("static flux Δ is 1 + κ, even in w, and splits as on-line plus off-line", () => {
  const ns = [2, 3, 5, 7, 10, 97, 1000, 1e4, 1e5, 1e6];
  const ws = [0, 0.01, 0.05, 0.1, 0.2, 0.35, 0.5];

  for (const n of ns) {
    assert.equal(staticFluxDelta(n, 0), 1);
    for (const w of ws) {
      const delta = staticFluxDelta(n, w);
      assert.ok(delta >= 1);
      assert.ok(Math.abs(delta - staticFluxDelta(n, -w)) < 1e-12);
      assert.ok(Math.abs(delta - 1 - aeonWeb(n, w).remainder) < 1e-12);
      if (w !== 0) {
        assert.ok(Math.abs(delta - 1 - (snapFactor(n, w) - 2)) < 1e-10);
      } else {
        assert.equal(delta - 1, snapFactor(n, w) - 2);
      }

      const split = staticFluxSplit(n, w);
      const sum = split.onLine + split.offLine;
      const scale = Math.max(Math.abs(split.total), 1e-300);
      assert.ok(Math.abs(split.total - sum) / scale <= 1e-12);
      assert.ok(Math.abs(split.onLine - n ** -0.5) < 1e-15);
      assert.ok(Math.abs(split.offLine - staticFlux(n, w)) < 1e-15);
    }
  }
});
