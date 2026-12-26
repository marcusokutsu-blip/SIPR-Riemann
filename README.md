# SIPR — Riemann ledger for Quadratic Relativity and K-Dropz

Desk copies of the SIPR Volume 3 v6.00 Riemann ledger, the prime-side estimate, and the equations the Critical Bench recomputes.

**Status.** This repository is not a Clay certificate and does not contain a proof of the Riemann hypothesis. Theorem 20 of v6.00 is an equivalence. The interior strip \(0<w<1/2\) at every height, on the discrete prime-error term, remains open. Four restricted regimes are closed and named in the prime-side ledger.

The work is for the Quadratic Relativity thesis and for the K-Dropz / REN runtime. A parallel is filed only when both sides are written as formulas. A shared shape is not an identity. No ad hoc closure.

## Papers

The full index is [papers/README.md](papers/README.md).

| Note | What it is |
| --- | --- |
| [v6.00 lock](papers/SIPR_Vol3_v6_lock.md) | What v6.00 locks: an equivalence, and what it withdrew |
| [Referee spine](papers/SIPR_Vol3_referee_spine.md) | The tagged chain a referee can check, ending at the open bound |
| [Four maps](papers/SIPR_Vol3_four_maps.md) | The Klein group on the quartet. No fifth face |
| [Step six bound](papers/SIPR_Vol3_step_six_bound.md) | The cell estimate, written as the missing line |
| [Prime-side ledger](papers/SIPR_Vol3_prime_side_ledger.md) | Proved regimes and the open line (13 December 2026) |
| [Upper bound](papers/SIPR_Vol3_upper_bound.md) | The envelope ratio \(\exp((1-4w^2)/(8\delta^2))\). It seats \(w>1/2\). It does not seat the interior strip (15 December 2026) |
| [Five-block crosswalk](papers/SIPR_Vol3_five_block_crosswalk.md) | Closed-cycle identities and laboratory bounds, set beside the unsigned prime sum. The two sides are not identified (15 December 2026) |
| [Undertow](papers/SIPR_Vol3_undertow.md) | Surface count and the current under it, equated to the spine (17 December 2026) |
| [Equilibrium](papers/SIPR_Vol3_equilibrium.md) | The pair or its named deficiency, the over-account, and the return (17 December 2026) |
| [Twistor side test](papers/SIPR_Vol3_twistor_side_test.md) | Penrose twistors, kept separate from the Hawking–Penrose theorems; accelerated electromagnetic compression written as its own formula, not as a bound on the prime sum (13 December 2026) |
| [Larmor cling](papers/SIPR_Larmor_Cling_ML.txt) | Residual-gravity flux for REN and Verilog: booked leftover re-posted as cling (13 December 2026) |

## Equations

[bench/sipr-math.ts](bench/sipr-math.ts) is the TypeScript module the bench runs. It includes the Riemann–Siegel θ and Hardy Z functions, sign-change scanning, the Gaussian atom, the far-tail envelope, the truncated prime side, the four maps, and an elliptic-curve local probe. Its header states that nothing in it proves RH or BSD.

## Layout

```text
papers/            desk copies of the Volume 3 notes, with their own index
bench/sipr-math.ts equations used by the Critical Bench
```

Author of the volume: Marcus Scott Okutsu · Independent researcher · Fresno, California
