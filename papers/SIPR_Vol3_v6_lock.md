# SIPR Volume 3, v6.00 — the lock, as the official text states it

Marcus Scott Okutsu. Scale-Invariant Phase Rebound, Volume 3, the Riemann ledger.
This note is a reading of the OSF text `SIPR_Vol3_Riemann_v6.00`, not a replacement for it.

## What v6.00 claims

Theorem 20 is an equivalence:

> Clay ⇔ P ≡ 0 ⇔ μ_w = 0 ⇔ W[h] = 0 ⇔ R_n(P) = 0.

Clay, in Bombieri’s formulation, is: every non-trivial zero ρ of ζ satisfies Re ρ = 1/2.
P(T) counts off-line pairs in the window 0 < Im ρ ≤ T, through

> N(T) = N_red(T) + 2P(T).

An equivalence says the five sentences stand or fall together. It does not derive any one of them from the analytic properties of ξ alone. v6.00 says this. The status table moves the older forcing arguments off the Clay path.

The vanishing those five sentences share is the second residual, written in [the static flux](SIPR_Vol3_static_flux.md). It is an identity of the weights. It is not a proof that the flux sits under the atom.

## Dictionary that has to stay fixed

- A non-trivial zero is a zero of ζ that is not a negative even integer. It lies in the strip 0 < Re ρ < 1.
- w(ρ) = |Re ρ − 1/2|. Bombieri’s sentence is w ≡ 0.
- ξ(s) = (1/2) s(s−1) π^{−s/2} Γ(s/2) ζ(s) is entire of order 1, ξ(s) = ξ(1−s), and ξ(s̄) = ξ(s)̄.
- The quartet is {ρ, ρ̄, 1−ρ, 1−ρ̄}. Four distinct points when w > 0.
- γ_ρ in the explicit formula may be a complex height. Im ρ is real. Do not use one symbol for both.
- Prime weight in the displayed Guinand–Weil formula and in the assembly is Λ(n)/√n, not Λ(n)/n.

## Width pairing

For an admissible test h (even, Schwartz, holomorphic in a strip |Im t| < 1/2 + δ),

> Δ(w; h) = h(γ − iw) + h(γ + iw) − 2h(γ),

> W[h] = Σ_ρ Δ(w(ρ); h)

in the normalization of Definition 8. Algebra: w = 0 implies W[h] = 0. For a Gaussian, w > 0 implies the atom is not zero. That is visibility. It is not a proof that no such zero exists.

## What was taken off the path

- Contour winding and the Klein group close four faces on ∂R_T. They do not force an interior zero onto the line.
- Self-adjointness of the finite ledger operator H_led^{(T)} makes that operator’s spectrum real. Identifying the spectrum with the zeros of ξ is the Hilbert–Pólya matching, and v6.00 does not claim it.
- The seating matrix at α = 0 sits on the smooth clock T_φ(n), not on the ordinates γ_n. Forcing T_φ(n) = γ_n would force S(T) to vanish at every half-step.

## The two sentences that are still prose

- Pairing of μ_w: W[h] = 0 for every admissible h implies μ_w = 0, once the class separates positive measures on heights. The forward direction (one off-line zero is seen by some h) is the standard atom. The manuscript states the separation hypothesis rather than proving the converse inside the text.
- Seat identity: R_n(P) = 0 for every n implies P ≡ 0, once the seat family separates mass off the line. The seat cutoff used for that test is compactly supported, so it is not an admissible strip test. See the spine note.

## Not a prize claim

The Clay prize is awarded by the Clay Mathematics Institute. This volume, and this note, do not close it.
