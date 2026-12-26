# SIPR — Riemann ledger for Quadratic Relativity and K-Dropz

Desk copies of the SIPR Volume 3 v6.00 Riemann ledger, the prime-side estimate, and the equations the Critical Bench recomputes.

**Status.** Theorem 20 is Bombieri’s sentence written five ways. The five ways agree, and that agreement is the lock of ξ on ℂ. The lock does not derive the vanishing from a weaker premise. The vanishing is the second residual of the prime weight. Ramanujan’s \(P=E_2\) is the incomplete count, not that residual; the flux of the lattice sum is the correction \(3/(\pi y)\), and modularity keeps it at every finite height. The shared pattern is the booking of an even transverse remainder. It is not an identity of the two functions, and it does not force \(w=0\). The interior comparison stays open. Four restricted regimes are closed and named in the prime-side ledger. The direct check is the flux verification. This repository is not a Clay certificate.

The work is for the Quadratic Relativity thesis and for the K-Dropz / REN runtime. A parallel is filed only when both sides are written as formulas. A shared shape is not an identity. No ad hoc closure.

## Papers

The full index is [papers/README.md](papers/README.md).

| Note | What it is |
| --- | --- |
| [v6.00 lock](papers/SIPR_Vol3_v6_lock.md) | Bombieri’s sentence in five writings, and what v6.00 withdrew |
| [Static flux](papers/SIPR_Vol3_static_flux.md) | The vanishing as the second residual. The booking survives; the vanishing is not transferred (26 December 2026) |
| [Flux verification](papers/SIPR_Vol3_flux_verification.md) | Propositions 1–4, the \(E_2\) cocycle, and the ledger of what is not an identity |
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

[bench/sipr-math.ts](bench/sipr-math.ts) is the TypeScript module the bench runs. [bench/sipr-math.lock.test.ts](bench/sipr-math.lock.test.ts) checks the split of the plane, the second residual, and the excess. [bench/critical-bench.tsx](bench/critical-bench.tsx) is the lock panel. It reports the additive close \(1+1=2\), the multiplicative close \(1\times 1=1\), the excess \(2-1=1\), and the snap \(\kappa(n,w)\). The excess is constant. The snap is a property of the weight. Neither one forces \(w=0\) at a zero of \(\zeta\). The interior comparison stays open. The panel also carries Hardy’s Z on the line, the Gaussian atom, and the envelope ratio. Hardy’s Z is the restriction to the line, not the lock. Nothing in the module forces \(w=0\).

Run the check with `node --experimental-strip-types --test bench/sipr-math.lock.test.ts`.

## Layout

```text
papers/                         desk copies of the Volume 3 notes, with their own index
bench/sipr-math.ts              equations used by the Critical Bench
bench/sipr-math.lock.test.ts    the lock check: plane split, second residual, excess ≠ snap
bench/critical-bench.tsx        the lock panel. It does not close the interior strip
```

Author of the volume: Marcus Scott Okutsu · Independent researcher · Fresno, California
