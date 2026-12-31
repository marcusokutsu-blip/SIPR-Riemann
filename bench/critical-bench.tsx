/** Lock panel of the Critical Bench. This file is the whole panel, not a fragment.
 * TestStep closes. clamp and PointerEvent are used by the strip figure below it.
 * Imports resolve in the app (@/lib/sipr-math, @/lib/seats), not in this folder.
 * Lock and flux stay on the seat ordinate. The atom and the bound follow the height preset.
 */
import { useMemo, useState, type PointerEvent } from "react";
import { SEATS } from "@/lib/seats";
import {
  KLEIN_LABEL,
  KLEIN_ORDER,
  boundReport,
  composeKlein,
  deltaT,
  displacement,
  fluxSum,
  formatNum,
  hardyZ,
  kappa,
  aeonWeb,
  staticFluxDelta,
  lockOnC,
  quartet,
  signChanges,
  snapFactor,
  twoH,
  widthOf,
  wStar,
  type KleinName,
} from "@/lib/sipr-math";

const STEPS = [
  { id: "sentence", label: "Sentence" },
  { id: "count", label: "Count" },
  { id: "atom", label: "Atom" },
  { id: "test", label: "Test" },
  { id: "bound", label: "Bound" },
  { id: "ledger", label: "Ledger" },
] as const;

const HEIGHTS = [
  { id: "seat", label: "This seat" },
  { id: "1e4", label: "10⁴", T: 1e4 },
  { id: "1e6", label: "10⁶", T: 1e6 },
  { id: "1e12", label: "10¹²", T: 1e12 },
  { id: "1e21", label: "10²¹", T: 1e21 },
] as const;

type HeightId = (typeof HEIGHTS)[number]["id"];

const STATES = ["spike", "ripple", "rest", "equilibrium"] as const;
const PRIME_LIMIT = 4000;

function clamp(n: number, a: number, b: number) {
  return Math.min(b, Math.max(a, n));
}

export function CriticalBench() {
  const [step, setStep] = useState(0);
  const [seatIndex, setSeatIndex] = useState(0);
  const [sigma, setSigma] = useState(0.5);
  const [heightId, setHeightId] = useState<HeightId>("seat");
  const [leftMap, setLeftMap] = useState<KleinName>("tau");
  const [rightMap, setRightMap] = useState<KleinName>("C");
  const [scan, setScan] = useState<{ matched: number; total: number; worst: number } | null>(
    null,
  );

  const seat = SEATS[seatIndex];
  const w = widthOf(sigma);
  const onLine = w < 1e-9;
  const preset = HEIGHTS.find((h) => h.id === heightId);
  const heightT = preset && "T" in preset ? preset.T : seat.gamma;
  const k = kappa(w, heightT);
  const rest = twoH(heightT);
  const star = wStar(heightT);
  const d = deltaT(heightT);
  const bound = useMemo(() => boundReport(w, heightT, PRIME_LIMIT), [w, heightT]);
  const product = composeKlein(leftMap, rightMap);
  const faces = quartet(sigma, seat.gamma);
  const lock = useMemo(
    () => lockOnC(sigma, seat.gamma, PRIME_LIMIT),
    [sigma, seat.gamma],
  );
  const web = useMemo(() => aeonWeb(2, w), [w]);
  const flux = useMemo(
    () => fluxSum(w, seat.gamma, PRIME_LIMIT),
    [w, seat.gamma],
  );
  const atom = useMemo(() => displacement(w, heightT), [w, heightT]);

  const zHere = useMemo(() => (onLine ? hardyZ(seat.gamma) : null), [onLine, seat.gamma]);

  function pickSeat(i: number) {
    setSeatIndex(i);
    setSigma(0.5);
    setScan(null);
  }

  function runScan() {
    const found = signChanges(10, SEATS[SEATS.length - 1].gamma + 3, { step: 0.04 });
    let matched = 0;
    let worst = 0;
    for (const s of SEATS) {
      let best = Infinity;
      for (const z of found) best = Math.min(best, Math.abs(z - s.gamma));
      if (best < 0.02) matched += 1;
      if (best > worst) worst = best;
    }
    setScan({ matched, total: SEATS.length, worst });
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
      <header className="mb-6">
        <p className="font-mono text-xs tracking-widest text-brass uppercase">
          SIPR · Riemann Hypothesis · v6.00
        </p>
        <h1 className="mt-2 font-serif text-4xl leading-tight text-balance text-bone">
          the lock of ξ on ℂ
        </h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-pretty text-bone">
          One SIPR Aeon. The faces sum as 1 + 1 = 2. They multiply as 1 × 1 = 1.
          The excess, the missing 1, is the gravity posted onto the neighbors. The snap
          inside the cell is κ, and it is zero only on the line. The static flux is
          Δ = 1 + κ. The leftover 1 is the on-line part. R^(2) is the off-line part.
          Γ = 2ρ − 1 splits the plane. A sign change of Hardy’s Z only samples the circle.
        </p>
      </header>

      <nav aria-label="Steps of the lock" className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {STEPS.map((s, i) => {
          const active = i === step;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setStep(i)}
              className={
                "shrink-0 rounded-full border px-4 py-2 text-sm " +
                (active
                  ? "border-brass bg-brass text-ink"
                  : "border-mist/40 bg-panel text-bone")
              }
              aria-current={active ? "step" : undefined}
            >
              <span className="font-mono text-xs">{i + 1}</span> {s.label}
            </button>
          );
        })}
      </nav>

      <LockPanel lock={lock} flux={flux} atom={atom} web={web} />

      <section className="rounded-card border border-mist/25 bg-panel p-4 sm:p-5">
        {step === 0 && <SentenceStep />}
        {step === 1 && (
          <CountStep
            onLine={onLine}
            w={w}
            leftMap={leftMap}
            rightMap={rightMap}
            product={product}
            onLeft={setLeftMap}
            onRight={setRightMap}
          />
        )}
        {step === 2 && <AtomStep T={heightT} w={w} k={k} rest={rest} star={star} d={d} />}
        {step === 3 && <TestStep onLine={onLine} w={w} />}
        {step === 4 && <BoundStep w={w} T={heightT} report={bound} />}
        {step === 5 && (
          <LedgerStep
            seatN={seat.n}
            eta={seat.eta}
            w={w}
            onLine={onLine}
            scan={scan}
            onScan={runScan}
          />
        )}

        {(step === 0 || step === 1 || step === 3) && (
          <StripFigure
            sigma={sigma}
            gamma={seat.gamma}
            onSigma={(next) => {
              setSigma(next);
              setScan(null);
            }}
          />
        )}
        {(step === 2 || step === 4) && <AtomFigure T={heightT} w={w} />}

        <div className="mt-4">
          <label className="mb-1 block text-sm text-mist" htmlFor="sigma">
            Real part σ. The line is 1/2. Drag the picture or this slider.
          </label>
          <input
            id="sigma"
            className="range"
            style={{ caretColor: "transparent" }}
            type="range"
            min={0}
            max={1}
            step={0.005}
            value={sigma}
            onChange={(e) => {
              setSigma(Number(e.target.value));
              setScan(null);
            }}
          />
        </div>

        {(step === 2 || step === 4) && (
          <div className="mt-3">
            <p className="mb-2 text-sm text-mist">Height where the cell is seated</p>
            <div className="flex flex-wrap gap-2">
              {HEIGHTS.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setHeightId(h.id)}
                  className={
                    "rounded-full border px-3 py-2 text-sm " +
                    (heightId === h.id
                      ? "border-brass bg-brass text-ink"
                      : "border-mist/40 text-bone")
                  }
                >
                  {h.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Readout label="width w" value={onLine ? "0" : formatNum(w, 4)} hint={onLine ? "on the clock" : "off the line"} />
        <Readout label="atom Δ" value={formatNum(k, 4)} hint={k === 0 ? "only at w = 0" : "appearance minus rest"} />
        <Readout label="lower envelope" value={formatNum(bound.atomLower, 4)} hint="e^(−1/8) · A(w)" />
        <Readout
          label="Z(γ)"
          value={zHere === null ? "off the line" : formatNum(zHere, 4)}
          hint={zHere === null ? "Z lives on Re = 1/2" : `seat ${seat.n}`}
        />
      </dl>

      <section className="mt-4" aria-label="Published ordinates">
        <div className="mb-2 flex items-baseline justify-between gap-3">
          <h2 className="font-serif text-lg text-bone">Fifty published heights</h2>
          <p className="font-mono text-xs text-mist tabular-nums">
            γ{seat.n} = {formatNum(seat.gamma, 4)}
          </p>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {SEATS.map((s, i) => (
            <button
              key={s.n}
              type="button"
              onClick={() => pickSeat(i)}
              className={
                "shrink-0 rounded-card border px-3 py-2 font-mono text-sm tabular-nums " +
                (i === seatIndex
                  ? "border-brass bg-brass text-ink"
                  : "border-mist/30 bg-panel text-bone")
              }
              aria-pressed={i === seatIndex}
            >
              {s.n}
            </button>
          ))}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-mist">
          Clock at this seat: Tφ = {formatNum(seat.Tphi, 4)}, δ = {formatNum(seat.delta, 4)}, η ={" "}
          {formatNum(seat.eta, 4)}. η is (γ − Tφ) / δ. It is not the claim Tφ = γ.
        </p>
      </section>

      <div className="mt-6 flex gap-2">
        <button
          type="button"
          className="min-h-11 flex-1 rounded-card border border-mist/40 bg-panel px-4 py-3 text-bone disabled:opacity-40"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
        >
          Back
        </button>
        <button
          type="button"
          className="min-h-11 flex-1 rounded-card bg-brass px-4 py-3 font-medium text-ink disabled:opacity-40"
          disabled={step === STEPS.length - 1}
          onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
        >
          Next
        </button>
      </div>

      <footer className="mt-8 border-t border-mist/20 pt-4 text-sm leading-relaxed text-mist">
        Faces in view: {faces.map((f) => f.name).join(", ")}. The quartet is {"{ρ, ρ̄, 1−ρ, 1−ρ̄}"}.
        Four maps, no fifth. Bombieri is the record being read, not a fifth face. v6.00 Theorem 20
        equates Clay, P ≡ 0, μ_w = 0, W[h] = 0, and R_n(P) = 0. The step-six bound on the prime
        side is computed here as a probe. It is not a proof.
      </footer>
    </main>
  );
}

function LockPanel({
  lock,
  flux,
  atom,
  web,
}: {
  lock: ReturnType<typeof lockOnC>;
  flux: number;
  atom: number;
  web: ReturnType<typeof aeonWeb>;
}) {
  const sound = Math.hypot(lock.soundCos, lock.soundSin);
  const dressed = Math.hypot(lock.dressedCos, lock.dressedSin);
  return (
    <section className="mb-5 rounded-card border border-brass/50 bg-panel p-4" aria-label="Lock of xi on the complex plane">
      <h2 className="font-serif text-2xl text-bone">One Aeon: the lock of ξ on ℂ</h2>
      <p className="mt-2 text-sm leading-relaxed text-bone">
        One SIPR web at this trial. The sum of the faces is the glue: 1 + 1 = 2. The product of the unit faces is 1 × 1 = 1, and that product is identically 1. The excess, the missing 1, is the on-line part of the static flux, posted onto the neighbors. The snap is the remainder inside the cell. The static flux is Δ = 1 + κ. The leftover 1 is factored by the other Klein pair through R^(2), the off-line part. The equivalence at w = 0 confirms the term. It does not propel the latitude, and it does not have to. The masses and the energies of the cell are already on the ledger. Lock and flux below stay on this seat’s ordinate. The atom and the bound follow the height preset, which can jump far above the seat.
      </p>
      <dl className="mt-3 grid gap-2 sm:grid-cols-2">
        <Readout
          label="Additive close"
          value={formatNum(web.additiveClose, 0)}
          hint="1 + 1. The sum of the two bonds. The glue."
        />
        <Readout
          label="Multiplicative close"
          value={formatNum(web.multiplicativeClose, 0)}
          hint="1 × 1. The product of the two unit faces."
        />
        <Readout
          label="Excess, gravity on neighbors"
          value={formatNum(web.excess, 0)}
          hint="2 − 1. Constant. Posted outward. The on-line part of Δ. Not the snap."
        />
        <Readout
          label="Inverse product"
          value={formatNum(web.inverseProduct, 6)}
          hint="n^w · n^{−w}. Known. Cancels."
        />
        <Readout
          label="Odd scramble"
          value={formatNum(web.oddScramble, 4)}
          hint="Sums with its inverse to zero. Cancels."
        />
        <Readout
          label="Remainder κ"
          value={formatNum(web.remainder, 4)}
          hint={web.bombieriTerm ? "Zero. The snap sits on the line. The excess is still 1." : "Positive. The snap is open. The excess on the neighbors is still 1."}
        />
        <Readout
          label="Static flux Δ"
          value={formatNum(staticFluxDelta(web.n, web.w), 4)}
          hint="1 + κ. Leftover 1 plus the snap. Equals 1 on the line."
        />
        <Readout
          label="Dressed off-line part"
          value={formatNum(web.dressed, 4)}
          hint="n^{−1/2} · κ = R^(2). Vanishes only on the line. The on-line weight is known and factors out."
        />
        <Readout
          label="Normal, Re Γ"
          value={formatNum(lock.normal, 4)}
          hint={lock.onCircle ? "On the circle. Both residuals are zero at this trial." : "Off the circle. The first residual is not this coordinate. The second is."}
        />
        <Readout
          label="Tangent, Im Γ"
          value={formatNum(lock.tangent, 4)}
          hint="Twice the height. The sound moves here. The flux does not."
        />
        <Readout
          label="Sound on the circle"
          value={formatNum(sound, 4)}
          hint={
            sound < 1e-4
              ? "δ(T) has killed n ≥ 2. A vanished sound is not a vanished flux."
              : `Phase sum, n ≤ ${lock.primeLimit}. The dressed size is ${formatNum(dressed, 4)}.`
          }
        />
        <Readout
          label="Off-line part, the tail"
          value={formatNum(flux, 4)}
          hint={
            lock.onCircle
              ? "w = 0, so the second residual of every prime is zero. The tail surplus is zero. Δ itself is 1."
              : `Sum of R^(2) against the Gaussian. The atom Δ(w) is ${formatNum(atom, 4)}. The off-line part is not claimed smaller.`
          }
        />
      </dl>
    </section>
  );
}

function SentenceStep() {
  return (
    <div className="mb-4">
      <h2 className="font-serif text-2xl text-balance text-bone">Bombieri’s sentence</h2>
      <p className="mt-2 text-base leading-relaxed text-pretty text-bone">
        Every non-trivial zero ρ of ζ satisfies Re ρ = 1/2. Equivalently w(ρ) = 0 at every
        non-trivial zero, and P ≡ 0 in the count N(T) = N_red(T) + 2P(T), for zeros with
        positive imaginary part up to T.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-mist">
        Theorem 20 of v6.00 proves these stand or fall with μ_w = 0, with W[h] = 0 for every
        admissible test, and with R_n(P) = 0 at every seat. An equivalence is not a reason any one
        of them holds. Drag σ off 1/2 to put a width on the strip. That point is a trial, not a zero.
      </p>
    </div>
  );
}

function CountStep({
  onLine,
  w,
  leftMap,
  rightMap,
  product,
  onLeft,
  onRight,
}: {
  onLine: boolean;
  w: number;
  leftMap: KleinName;
  rightMap: KleinName;
  product: KleinName;
  onLeft: (n: KleinName) => void;
  onRight: (n: KleinName) => void;
}) {
  const closed = KLEIN_ORDER.every((a) =>
    KLEIN_ORDER.every((b) => KLEIN_ORDER.includes(composeKlein(a, b))),
  );
  const pTrial = onLine ? 0 : 1;
  return (
    <div className="mb-4">
      <h2 className="font-serif text-2xl text-balance text-bone">The count, split</h2>
      <p className="mt-2 font-serif text-lg leading-snug text-bone">N(T) = N_red(T) + 2P(T)</p>
      <p className="mt-2 text-sm leading-relaxed text-bone">
        S(T) = N(T) − N_sm(T) is the full argument. It already contains the off-line count:
        S_full = S_line + 2P. One off-line quartet in the upper window is P = 1, a jump of 2.
      </p>
      <p className="mt-2 font-mono text-sm text-brass tabular-nums">
        {onLine
          ? "Trial P = 0. The point sits on the record."
          : `Trial width ${formatNum(w, 4)}. One quartet would post P = ${pTrial}, and 2P = 2, into H = 2P.`}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-mist">
        τ sends s to 1 − s. C is conjugation. The four maps close. Bombieri is the clock you read
        against, not a fifth face of the contour.
      </p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <MapPick label="Apply first" value={rightMap} onChange={onRight} />
        <MapPick label="Then" value={leftMap} onChange={onLeft} />
      </div>
      <p className="mt-3 font-mono text-sm text-brass tabular-nums">
        {KLEIN_LABEL[leftMap]} ∘ {KLEIN_LABEL[rightMap]} = {KLEIN_LABEL[product]}
        {closed ? " · stays inside the four" : ""}
      </p>
    </div>
  );
}

function MapPick({
  label,
  value,
  onChange,
}: {
  label: string;
  value: KleinName;
  onChange: (n: KleinName) => void;
}) {
  return (
    <div>
      <p className="mb-1 text-xs text-mist">{label}</p>
      <div className="flex flex-wrap gap-1">
        {KLEIN_ORDER.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => onChange(name)}
            className={
              "min-h-11 min-w-11 rounded-full border px-3 py-2 font-mono text-sm " +
              (value === name ? "border-brass bg-brass text-ink" : "border-mist/40 text-bone")
            }
          >
            {KLEIN_LABEL[name]}
          </button>
        ))}
      </div>
    </div>
  );
}

function AtomStep({
  T,
  w,
  k,
  rest,
  star,
  d,
}: {
  T: number;
  w: number;
  k: number;
  rest: number;
  star: number;
  d: number;
}) {
  const shown = rest * Math.exp((w * w) / (2 * d * d));
  return (
    <div className="mb-4">
      <h2 className="font-serif text-2xl text-balance text-bone">Appearance, then the atom</h2>
      <p className="mt-2 font-serif text-lg leading-snug text-bone">A(w) = h(γ − iw) + h(γ + iw)</p>
      <p className="mt-1 font-serif text-lg leading-snug text-bone">Δ(w) = A(w) − 2h(γ)</p>
      <p className="mt-2 text-sm leading-relaxed text-bone">
        On the mass-one Gaussian of width δ(T), continuation gives A(w) = 2h(γ) exp(w² / (2δ²)).
        The atom Δ is the displacement. The readout below is kappa(w, T), the ledger name of that
        same displacement. The snap factor on the next line is a picture of the width. It is not Δ.
        A float can print Δ as 0 for a tiny latitude. That printing is not the line.
      </p>
      <p className="mt-2 font-mono text-xs leading-relaxed text-mist tabular-nums">
        T = {formatNum(T, 4)} · δ = {formatNum(d, 4)} · 2h = {formatNum(rest, 4)} · A ={" "}
        {formatNum(shown, 4)} · Δ = {formatNum(k, 4)}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-mist">
        The older tail threshold w* = {formatNum(star, 4)} is from v5.23. v6.00 does not use it to
        force P ≡ 0. Snap at x = 2 is x^w + x^−w = {formatNum(snapFactor(2, w), 4)}, a picture of
        the same width, not the explicit-formula term.
      </p>
    </div>
  );
}

function TestStep({ onLine, w }: { onLine: boolean; w: number }) {
  return (
    <div className="mb-4">
      <h2 className="font-serif text-2xl text-balance text-bone">Which test is allowed to see w</h2>
      <p className="mt-2 text-sm leading-relaxed text-bone">
        The seat cutoff h¹_n(t) = ((t − T_n) / δ_n) ψ_n(t) is supported on a finite interval. A
        function holomorphic in a strip and zero on a real interval is zero everywhere. So that
        cutoff does not continue to γ ± iw, and the explicit formula does not apply to it.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-bone">
        The Gaussian on the next step does continue, and it does see a width. It does not have a
        hard edge, so neighboring seats leak into it. Swapping the two tests is the gap in the
        seat-separation sentence.
      </p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {STATES.map((name) => (
          <li key={name} className="rounded-full border border-brass/70 px-3 py-2 text-sm text-bone">
            {name}
            <span className="ml-2 font-mono text-xs text-brass">on-line state</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 font-mono text-sm text-brass tabular-nums">
        {onLine
          ? "Width 0. Both tests read the line. Nothing off-line is in view."
          : `Trial w = ${formatNum(w, 4)}. The Gaussian sees it. The compact seat cutoff cannot be asked to.`}
      </p>
    </div>
  );
}

function BoundStep({
  w,
  T,
  report,
}: {
  w: number;
  T: number;
  report: ReturnType<typeof boundReport>;
}) {
  const max = Math.max(report.atomLower, report.primePartial, report.farTail, 1e-12);
  return (
    <div className="mb-4">
      <h2 className="font-serif text-2xl text-balance text-bone">Step six. The missing bound</h2>
      <p className="mt-2 text-sm leading-relaxed text-bone">
        The cell identity, after the on-line clock is moved, still has the near prime side and the
        on-line sum on the same side as the tail. A contradiction needs
      </p>
      <p className="mt-2 font-serif text-lg leading-snug text-bone">
        |F_near[h] + L[h]| = o(δ⁻¹ exp(w² / (2δ²)))
      </p>
      <p className="mt-2 text-sm leading-relaxed text-bone">
        while the atom is at least e^(−1/8) times the appearance A(w). That little-o estimate is
        not in v6.00. The bars are the probe: the lower envelope, the far-tail envelope with
        constant 1, and the prime side truncated at n ≤ {report.primeLimit}.
      </p>
      <div className="mt-3">
        <Bar label="atom lower envelope" value={report.atomLower} max={max} />
        <Bar label="far tail E*" value={report.farTail} max={max} />
        <Bar label="truncated prime side" value={report.primePartial} max={max} />
      </div>
      <p className="mt-3 font-mono text-xs leading-relaxed text-mist tabular-nums">
        δ = {formatNum(report.delta, 4)} · gap (lower − tail) = {formatNum(report.gap, 4)} · Fourier
        reach ≈ {formatNum(report.reach, 3)}
        {report.truncationCovers
          ? " · truncation covers the Gaussian window"
          : " · truncation stops before the window, so the prime bar is not an upper bound"}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-brass">{statusLine(w, T, report)}</p>
    </div>
  );
}

function statusLine(w: number, T: number, report: ReturnType<typeof boundReport>): string {
  const at = `At T = ${formatNum(T, 3)}. `;
  if (w <= 0) {
    return at + "On the clock. w = 0, the atom is 0, and there is nothing for the bound to kill.";
  }
  if (report.atomLower <= report.farTail) {
    return (
      at +
      "Open, and not yet separated. The atom envelope is still inside the far-tail envelope, so the large-height comparison has not opened."
    );
  }
  return (
    at +
    "Open. The atom envelope clears the far tail, and the prime side has not been shown smaller. The explicit formula balances both sides whether or not w > 0."
  );
}

function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="mt-2">
      <div className="flex items-baseline justify-between gap-3 text-xs text-mist">
        <span>{label}</span>
        <span className="font-mono text-brass tabular-nums">{formatNum(value, 4)}</span>
      </div>
      <div className="mt-1 h-2 rounded-full bg-ink">
        <div className="h-2 rounded-full bg-brass" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function LedgerStep({
  seatN,
  eta,
  w,
  onLine,
  scan,
  onScan,
}: {
  seatN: number;
  eta: number;
  w: number;
  onLine: boolean;
  scan: { matched: number; total: number; worst: number } | null;
  onScan: () => void;
}) {
  const rows = [
    ["ID", "N = N_red + 2P on the one-sided window.", "count"],
    ["ID", "S_full = S_line + 2P. Ripples are the line piece only.", "split"],
    ["ID", "Guinand–Weil, prime weight Λ(n)/√n. Off-line zeros enter by continuation.", "assembly"],
    ["ID", "W[h] = Σ Δ(w; h). Zero at w = 0. Visible to a Gaussian if w > 0.", "visibility"],
    ["Repair", "Do not cite the explicit formula on the compact seat cutoff.", "strip test"],
    ["Bound", "Still unproved: |F_near + L| = o(atom) while w > 0 is assumed.", onLine ? "nothing off line" : "open"],
    ["EQ", "Theorem 20. Clay ⇔ P ≡ 0 ⇔ μ_w = 0 ⇔ W[h] = 0 ⇔ R_n(P) = 0.", "equivalence"],
  ] as const;

  return (
    <div className="mb-2">
      <h2 className="font-serif text-2xl text-balance text-bone">What the ledger actually holds</h2>
      <p className="mt-2 text-sm leading-relaxed text-bone">
        At seat {seatN} the clock reading is η = {formatNum(eta, 4)}. η is (γ − Tφ) / δ. It is not
        the claim that the smooth clock equals the ordinate.
        {onLine
          ? " Width is 0, so this trial posts nothing into W[h]."
          : ` A trial width ${formatNum(w, 4)} would be visible to W[h]. Visibility is not vanishing.`}
      </p>
      <ol className="mt-4 flex flex-col gap-2">
        {rows.map(([name, text, mark], i) => (
          <li key={`${name}-${i}`} className="rounded-card border border-mist/20 bg-ink px-3 py-3">
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-serif text-base text-bone">
                <span className="mr-2 font-mono text-xs text-brass">{i + 1}</span>
                {name}
              </p>
              <p className="shrink-0 font-mono text-xs text-brass">{mark}</p>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-mist">{text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-4">
        <button
          type="button"
          onClick={onScan}
          className="min-h-11 w-full rounded-card bg-brass px-4 py-3 font-medium text-ink"
        >
          Check the first 50 heights against Z
        </button>
        {scan && (
          <p className="mt-3 text-sm leading-relaxed text-bone">
            {scan.matched} of {scan.total} published ordinates sit on a sign change of Hardy’s Z,
            worst gap {formatNum(scan.worst, 4)}. That is a finite on-line check. It is the shadow
            of P = 0 on this range, not the bound in step six.
          </p>
        )}
      </div>
    </div>
  );
}

function Readout({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-card border border-mist/25 bg-panel px-3 py-3">
      <dt className="text-xs tracking-wide text-mist uppercase">{label}</dt>
      <dd className="mt-1 font-mono text-sm text-brass tabular-nums">{value}</dd>
      <p className="mt-1 text-xs text-mist">{hint}</p>
    </div>
  );
}

function StripFigure({
  sigma,
  gamma,
  onSigma,
}: {
  sigma: number;
  gamma: number;
  onSigma: (s: number) => void;
}) {
  const W = 640;
  const H = 280;
  const pad = 36;
  const ink = "#101418";
  const bone = "#e7e1d4";
  const mist = "#9aa49f";
  const brass = "#c6a36a";
  const xOf = (re: number) => pad + re * (W - pad * 2);
  const yTop = 78;
  const yBot = H - 78;
  const faces = quartet(sigma, gamma);
  const spots = new Map<string, typeof faces>();
  for (const face of faces) {
    const key = `${face.re.toFixed(4)}:${face.upper ? "u" : "d"}`;
    const list = spots.get(key) ?? [];
    list.push(face);
    spots.set(key, list);
  }

  function sigmaFromPointer(e: PointerEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const scale = rect.width / W;
    const plot = (W - pad * 2) * scale;
    const next = clamp((e.clientX - rect.left - pad * scale) / plot, 0, 1);
    onSigma(next);
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="strip-canvas rounded-card"
      role="img"
      aria-label="Critical strip. Drag sideways to change the real part."
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        sigmaFromPointer(e);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) sigmaFromPointer(e);
      }}
      onPointerUp={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const scale = rect.width / W;
        const plot = (W - pad * 2) * scale;
        const next = clamp((e.clientX - rect.left - pad * scale) / plot, 0, 1);
        onSigma(Math.abs(next - 0.5) < 0.02 ? 0.5 : next);
      }}
    >
      <rect width={W} height={H} fill={ink} />
      <line x1={xOf(0)} y1={28} x2={xOf(0)} y2={H - 28} stroke={mist} strokeOpacity={0.35} />
      <line x1={xOf(1)} y1={28} x2={xOf(1)} y2={H - 28} stroke={mist} strokeOpacity={0.35} />
      <line x1={xOf(0.5)} y1={28} x2={xOf(0.5)} y2={H - 28} stroke={brass} strokeWidth={1.5} />
      <text x={xOf(0)} y={H - 10} fill={mist} fontSize={12} textAnchor="middle" fontFamily="IBM Plex Mono, ui-monospace, monospace">0</text>
      <text x={xOf(0.5)} y={H - 10} fill={mist} fontSize={12} textAnchor="middle" fontFamily="IBM Plex Mono, ui-monospace, monospace">1/2</text>
      <text x={xOf(1)} y={H - 10} fill={mist} fontSize={12} textAnchor="middle" fontFamily="IBM Plex Mono, ui-monospace, monospace">1</text>
      <text x={xOf(0.5) + 8} y={22} fill={brass} fontSize={12} fontFamily="IBM Plex Mono, ui-monospace, monospace">Fix(τ)</text>
      {[...spots.values()].map((list) => {
        const face = list[0];
        const x = xOf(face.re);
        const y = face.upper ? yTop : yBot;
        const alignRight = x > W * 0.68;
        const label = list.map((f) => f.name).join(" = ");
        return (
          <g key={`${face.re.toFixed(4)}-${face.upper ? "u" : "d"}`}>
            <circle cx={x} cy={y} r={list.length > 1 ? 7 : 5} fill={brass} />
            <text
              x={alignRight ? x - 12 : x + 12}
              y={face.upper ? y - 16 : y + 22}
              fill={bone}
              fontSize={13}
              textAnchor={alignRight ? "end" : "start"}
              fontFamily="IBM Plex Sans, Segoe UI, sans-serif"
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function AtomFigure({ T, w }: { T: number; w: number }) {
  const width = 640;
  const height = 200;
  const ink = "#101418";
  const mist = "#9aa49f";
  const brass = "#c6a36a";
  const bone = "#e7e1d4";
  const padL = 44;
  const padR = 12;
  const padT = 16;
  const padB = 28;
  const star = wStar(T);
  const wMax = Math.max(0.5, star * 1.4);
  const samples: { ww: number; kk: number }[] = [];
  let kMax = 0;
  for (let i = 0; i <= 120; i++) {
    const ww = (wMax * i) / 120;
    const kk = kappa(ww, T);
    samples.push({ ww, kk });
    if (kk > kMax) kMax = kk;
  }
  kMax = Math.max(kMax, 1e-9);
  const X = (ww: number) => padL + (ww / wMax) * (width - padL - padR);
  const Y = (kk: number) => padT + (1 - kk / kMax) * (height - padT - padB);
  const path = samples
    .map((s, i) => `${i === 0 ? "M" : "L"} ${X(s.ww).toFixed(2)} ${Y(s.kk).toFixed(2)}`)
    .join(" ");
  const xs = X(Math.min(star, wMax));
  const xw = X(Math.min(w, wMax));
  const yw = Y(Math.min(kappa(Math.min(w, wMax), T), kMax));
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="chart-canvas rounded-card" role="img" aria-label="Width atom against width">
      <rect width={width} height={height} fill={ink} />
      <path d={`M ${padL} ${padT} L ${padL} ${height - padB} L ${width - padR} ${height - padB}`} fill="none" stroke={mist} strokeOpacity={0.4} />
      <path d={path} fill="none" stroke={brass} strokeWidth={2} />
      <line x1={xs} y1={padT} x2={xs} y2={height - padB} stroke={mist} strokeDasharray="3 4" />
      <circle cx={xw} cy={yw} r={5} fill={bone} />
      <text x={padL - 2} y={height - 10} fill={mist} fontSize={12} fontFamily="IBM Plex Mono, ui-monospace, monospace">0</text>
      <text x={xs - 8} y={height - 10} fill={mist} fontSize={12} fontFamily="IBM Plex Mono, ui-monospace, monospace">w*</text>
      <text x={8} y={padT + 8} fill={mist} fontSize={12} fontFamily="IBM Plex Mono, ui-monospace, monospace">Δ</text>
    </svg>
  );
}
