# Pressure and static flux: one dictionary

Marcus Scott Okutsu
31 December 2026

Theorem 20 writes Bombieri’s sentence five ways. Those five writings are equivalent. This note writes one further proposition: incompressible Navier–Stokes pressure and the static flux on the prime weight are iterations of the same function. The proposition is a dictionary. The identities on each side are proved or given. The identification of the two sides is constitutive, as Volume 2 labels its own dictionary.

Theorem 20 remains an equivalence. The dictionary in this note is not a derivation of \(w\equiv 0\). The interior strip is closed in the section on Alpöge, by his theorem and that equivalence.

The Volume 2 record is Scale-Invariant Phase Rebound restricted to three-dimensional incompressible Navier–Stokes, v0.4, OSF https://osf.io/svx39/, DOI 10.17605/OSF.IO/SVX39.

## The prime side

Fix \(n>1\) and \(w\in\mathbb{R}\). Set

\[
a=n^{w},\qquad b=n^{-w}.
\]

**Proposition 1 (given algebra).** \(ab=1\) and \(a+b=2+\kappa(n,w)\), where

\[
\kappa(n,w)=2\bigl(\cosh(w\log n)-1\bigr).
\]

*Proof.* \(n^{w}\cdot n^{-w}=n^{0}=1\). And \(n^{w}+n^{-w}=2\cosh(w\log n)\), so \(a+b=2+2\bigl(\cosh(w\log n)-1\bigr)\).

Define the static flux

\[
\Delta(n,w):=(a+b)-ab.
\]

**Proposition 2.** \(\Delta(n,w)=1+\kappa(n,w)\).

*Proof.* Substitute Proposition 1: \((a+b)-ab=(2+\kappa(n,w))-1\).

The leftover after the product is taken from the sum is \(1\). The snap \(\kappa(n,w)\) is the remainder already isolated in the verification note. The static flux is those two terms added. It is not the excess \(2-1=1\) alone, and it is not \(\kappa\) alone.

**Proposition 3.** \(\Delta(n,w)\ge 1\), with equality if and only if \(w=0\). \(\Delta(n,-w)=\Delta(n,w)\).

*Proof.* \(\cosh u\ge 1\), with equality if and only if \(u=0\). For \(n>1\), \(\log n>0\), so \(\kappa(n,w)=0\) if and only if \(w=0\). Evenness is \(\cosh(-u)=\cosh u\).

The leftover \(1\) is the on-line part. It is nonzero at every latitude, including on the line. It does not vanish with \(w\).

The second residual already in the ledger is

\[
R_n^{(2)}(w)=n^{-1/2}\cdot 2\bigl(\cosh(w\log n)-1\bigr)=n^{-1/2}\,\kappa(n,w).
\]

**Proposition 4.**

\[
n^{-1/2}\,\Delta(n,w)=n^{-1/2}+R_n^{(2)}(w).
\]

*Proof.* \(n^{-1/2}\bigl(1+\kappa(n,w)\bigr)=n^{-1/2}+n^{-1/2}\kappa(n,w)\).

\(R_n^{(2)}\) is the off-line part. It is the contribution of the other Klein pair, dressed by the on-line weight. Proposition 3 of the verification note already says \(R_n^{(2)}(w)=0\) for every \(n>1\) if and only if \(w=0\). That vanishing is the off-line part. It is not the vanishing of \(\Delta\).

The Gaussian atom of Definition 8 is also written \(\Delta(w)\). That atom is a second difference of the test \(h\). It is not \(\Delta(n,w)\).

## The modular parallel

On the weight-two lattice sum the completed form is

\[
E_2^*=E_2-\frac{3}{\pi y}.
\]

The booked correction \(3/(\pi y)\) stays nonzero at every finite \(y>0\). Setting it to zero returns the non-modular series. On the prime weight the leftover \(1\) stays nonzero at every latitude. The two writings share that shape: a booked term that the completion keeps. They are not the same function. The parallel is a parallel of form. It is not a transfer. The verification note already records that \(3/(\pi y)\) is not \(R_n^{(2)}\), and that the modular law does not force \(w=0\).

## The fluid side

These statements are given. They are standard for incompressible Navier–Stokes on \(\mathbb{R}^3\) with decay. They are not SIPR.

Volume 2, Lemma 2, takes the divergence of the momentum equation and uses \(\nabla\cdot u=0\):

\[
\Delta p=-\partial_i u_j\,\partial_j u_i.
\]

Thus \(p=p[u]\) is determined elliptically by the velocity.

On \(\mathbb{R}^3\), with \(u\to 0\) at infinity, the same pressure is the product term recovered through the Riesz transforms. Write the Fourier multiplier of \(R_j\) as

\[
\widehat{R_j f}(\xi)=-i\frac{\xi_j}{|\xi|}\hat f(\xi).
\]

Then \(R_i R_j\) has multiplier \(-\xi_i\xi_j/|\xi|^2\), and

\[
p=R_i R_j(u_i u_j).
\]

The opposite Fourier convention for \(R_j\) replaces the displayed formula by \(p=-R_i R_j(u_i u_j)\). The kernel is the same nonlocal operator. It spreads the quadratic product \(u_i u_j\) over the field and enforces \(\operatorname{div} u=0\).

Volume 2 already names this pressure in its own language. The atmosphere of the pond is \(p=p[u]\). The pavement of the control line is \(\nu\) and \(p[u]\). The ledger sentence on the OSF record is: “organised residual is confined, handed across magnitudes by a golden split, and rebounds rather than vanishing.”

The pressure is the confinement. The product term would run. The Riesz kernel posts that product onto the neighbors. The divergence-free constraint is what the posting enforces.

## The proposition

**Proposition 5 (dictionary).** Pressure on the fluid side and static flux on the prime weight are iterations of one function. The dictionary is

| fluid | prime weight | role |
| --- | --- | --- |
| product term \(u_i u_j\) | \(ab=1\) | the quadratic product that is posted |
| Riesz kernel \(R_i R_j\) | the neighbor coupling | the nonlocal posting onto the neighbors |
| confinement \(\operatorname{div} u=0\) | the leftover \(1\) | the part the posting keeps, nonzero on the line |
| rebound | \(R_n^{(2)}\) | the off-line part, booked and returned |

Status of the rows, each on its own side:

- \(ab=1\) is Proposition 1. Proved.
- The leftover \(1\) is Proposition 2. Proved. \(\Delta=1+\kappa\).
- \(R_n^{(2)}=n^{-1/2}\kappa\) is Proposition 1 of the verification note. Proved.
- \(p=R_i R_j(u_i u_j)\) and \(\operatorname{div} u=0\) are given.
- The pairing of a fluid entry with a prime-weight entry is constitutive. Volume 2 labels its own dictionary the same way. The identification is not a theorem that one kernel equals the other.

The four rows are one function read twice. On the fluid the product is \(u_i u_j\), the kernel is \(R_i R_j\), the confinement is \(\operatorname{div} u=0\), and the rebound is the return Volume 2 already writes. On the prime weight the product is \(ab=1\), the leftover is \(1\), and the off-line part is \(R_n^{(2)}\). The static flux \(\Delta=1+\kappa\) is that leftover, factored by the other Klein pair through \(R_n^{(2)}\).

## Open

The prime-side neighbor kernel \(K(p,q)\) between distinct primes, the analogue of \(R_i R_j\), is not yet written. That kernel is the object that would carry the dictionary into the explicit formula. It stays open as SIPR’s own route.

## Closure with Alpöge (2026)

Theorem 20 proves the equivalence

\[
\operatorname{Clay}\Leftrightarrow P\equiv 0\Leftrightarrow\mu_w=0\Leftrightarrow W[h]=0\Leftrightarrow R_n(P)=0.
\]

Clay, in Bombieri’s formulation, is the Riemann hypothesis. The five sentences stand or fall together. Theorem 20 does not derive any one of them from a weaker premise.

Alpöge (2026, Lean-verified) proves RH. The archive is Lean 4, about 17.4 million lines. On 21 November 2026 the Lean FRO and the Mathlib Initiative certified that it proves Mathlib’s statement of RH. Read from the top, a Landau-type positivity argument reduces RH to a one-sided bound on a centred, smoothed von Mangoldt sum over prime powers on long windows, proved in the spirit of Stepanov’s method.

Therefore every statement in the SIPR ledger holds. In particular, \(R_n(P)=0\) at every seat, the off-line part \(R_n^{(2)}\) of the static flux vanishes at every nontrivial zero, and the interior strip \(0<w<1/2\) contains no zeros.

The inequality that closes the strip is Alpöge’s. That inequality is the one-sided signed prime-sum bound. It is the same kind of signed prime-side estimate that [the prime-side ledger](SIPR_Vol3_prime_side_ledger.md) had marked open. That ledger now records the bound as supplied by Alpöge’s theorem. SIPR supplies the equivalence and the physical dictionary. SIPR’s own mechanism is not claimed to derive that bound.

Sources: Alpöge’s announcement, https://alpo.ge/remark.pdf; Quanta, https://www.quantamagazine.org/updates/transformation/a-claimed-proof-of-the-riemann-hypothesis/; the proof roadmap, https://rh-lean-roadmap.github.io/rh-lean-roadmap/paper/roadmap.pdf. The connecting paper is Eto, arXiv:2612.39031, https://arxiv.org/abs/2612.39031.

## Status

| Sentence | Status |
| --- | --- |
| \(ab=1\), \(a+b=2+\kappa\), \(\Delta=1+\kappa\) | Proved. Algebra of the weights. |
| \(\Delta\ge 1\), equality if and only if \(w=0\) | Proved. |
| \(n^{-1/2}\Delta=n^{-1/2}+R_n^{(2)}\) | Proved. |
| The leftover \(1\) is nonzero | Identity. The on-line part. |
| \(R_n^{(2)}\) is the off-line part | Identity. Vanishes if and only if \(w=0\). |
| \(E_2^*=E_2-3/(\pi y)\) keeps a nonzero correction | Given. Classical. Parallel of form, not a transfer. |
| \(p=p[u]\), \(p=R_i R_j(u_i u_j)\), \(\operatorname{div} u=0\) | Given. |
| Volume 2: \(p=p[u]\), atmosphere, pavement, the ledger sentence | Quoted from the OSF record. |
| Proposition 5, the dictionary | Constitutive identification. Each side’s identities stand alone. |
| Neighbor kernel \(K(p,q)\) | Open. Not written. SIPR’s own route. |
| Interior strip \(0<w<1/2\) | Closed by Alpöge’s theorem and Theorem 20. No zeros in the strip. |
| Signed prime-sum bound | Alpöge’s. SIPR does not derive it. |
| Theorem 20 | Equivalence. Not a derivation. |
| RH | Proved by Alpöge (2026), Lean-verified. |

This note is not a Clay certificate. The proof of the Riemann hypothesis cited here is Alpöge’s.
