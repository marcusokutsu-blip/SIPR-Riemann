# Referee spine for Volume 3

One chain, in the v6.00 numbering, with the cell bound attached at the only place it can sit.
Tags: ID is an identity from ξ or from algebra. EQ is Theorem 20. CLOCK is a readout. BOUND is the estimate that is not yet a theorem.

## 1. ID. The window

For T not an ordinate, and for zeros with 0 < Im ρ ≤ T,

> N(T) = N_red(T) + 2P(T).

N_red counts zeros on Re = 1/2. 2P counts the rest. Conjugates in the lower half-plane are not counted again. One off-line quartet contributes P = 1 in that window.

## 2. ID. The argument, split

> N(T) = N_sm(T) + S(T),

> S_full(T) = (N_red(T) − N_sm(T)) + 2P(T) = S_line(T) + 2P(T).

S_line is the critical-line oscillation (ripples and spikes). 2P is the off-line count. Writing S for both is how the ledger looks as if the ripples already included the wall.

H(T) = 2P(T) is that same count, read as a step function. It says what the wall equals when P = 0. It does not say why ξ has no zero off the line.

## 3. ID. Explicit formula

For admissible h, Guinand–Weil and the assembly write the zero sum in terms of h(±i/2), the prime sum with weight Λ(n)/√n, the Archimedean term, and the smooth clock. Off-line zeros enter through the continuation h(γ ± iw), not through a real evaluation.

## 4. ID. The atom, and the name split

Appearance, one pair:

> A(γ, w) = h(γ − iw) + h(γ + iw).

Displacement, the term in W[h]:

> Δ(w) = A(γ, w) − 2h(γ).

On the mass-one Gaussian of width δ(T) = 2π / log(T / 2π),

> h(γ) = 1 / (δ √(2π)),

> A(w) = 2h(γ) exp(w² / (2δ²)),

> Δ(w) = 2h(γ) (exp(w² / (2δ²)) − 1).

Δ(0) = 0. For w > 0 and this Gaussian, Δ(w) > 0. So an off-line zero would leave a trace. CLOCK: Bombieri’s record is the case Δ = 0, H = 0.

Do not use κ for both A and Δ. The older −2h(γ) expression is Δ. The sum without −2h(γ) is A.

## 5. Repair. The seat test is not admissible

> h¹_n(t) = ((t − T_n) / δ_n) ψ_n(t),

with ψ_n supported on a finite interval, cannot extend holomorphically to a strip unless it is identically zero. The explicit formula does not apply to it. A Gaussian does extend, and then the seats overlap. Theorem 20’s seat arrow depends on a separation sentence that swaps these two functions. That sentence is not an identity.

## 6. BOUND. The estimate that would close the cell

After F_near and the on-line sum L[h] are moved, the far tail E_*(T) is the piece the older argument set against the atom. The envelopes used as a probe, constant 1 on the tail, and the e^{−1/8} seating slack on the atom, are

> atom(w, T) ≥ exp(−1/8) · A(w) = exp(−1/8) · 2h(γ) · exp(w² / (2δ²)),

> E_*(T) ≤ δ exp(−1 / (8δ²)).

The identity still reads, schematically,

> A(w) = F_near[h] + L[h] + τ[h],

with τ the far tail. The contradiction for fixed w > 0 at large T needs

> |F_near[h] + L[h]| = o( δ^{−1} exp(w² / (2δ²)) )

while w > 0 is still assumed. The explicit formula balances the prime side against the zero side whether or not that zero is off the line. Bounding the prime side by something smaller than the atom, without using P = 0, is the missing line.

A truncated prime sum Σ_{n ≤ X} (Λ(n)/√n) exp(−δ² (log n)² / 2) is a partial look at F_near. It is an upper bound only when the Fourier reach exp(3/δ) sits inside X. At large T, δ is small and the reach is far past any practical X. The Critical Bench draws this comparison and marks the bound open.

The envelope that can be named without a zero is now a formula. [The upper bound](SIPR_Vol3_upper_bound.md), Lemma 2:

> M(δ) / A(w) = exp( (1 − 4w²) / (8δ²) ).

Under the atom for every δ > 0 precisely when w > 1/2. The interior ratio tends to infinity. The Smith point Γ = 2ρ − 1 keeps that width, and the electromagnetic ceiling is not this ratio. The signed tail through the saddle is still not a theorem.

## 7. EQ. What remains

Theorem 20. If the bound in step 6 were a theorem for every admissible cell, the equivalence would carry it to P ≡ 0 and to Bombieri’s sentence. It is not a theorem in the text. Four on-line states (spike, ripple, rest, equilibrium) do not exclude an off-line zero by being listed. v6.00 withdrew that exclusion.

The observer is a readout outside the four maps. A mismatch on that readout is a failed reading. It is not a contradiction inside ξ.
