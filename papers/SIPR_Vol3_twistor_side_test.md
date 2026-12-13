# Penrose twistor theory — side test for Quadratic Relativity and K-Dropz

Marcus Scott Okutsu  
13 December 2026

Purpose of this note: real-world use in the Quadratic Relativity thesis and in the K-Dropz / REN runtime. Not a Clay certificate. Not a proof of the Riemann hypothesis.

Scientific rule used here: a parallel is recorded only when both sides are written as formulas. A shared shape is not an identity. No ad hoc closure.

## What was already on file, and what was not

The project had already treated the Hawking–Penrose singularity theorems as a swallow-only side-test. Those theorems are about geodesic incompleteness. They are not twistor theory.

Penrose twistor theory (Penrose, 1967) had not been filed. This note is the first entry.

## Given host structure

Twistor space is \(\mathbb{C}^4\) carrying the conformal group of Minkowski space. Projective twistor space is \(\mathbb{CP}^3\).

Incidence: a point \(x^{AA'}\) of complexified Minkowski space corresponds to the projective line of twistors \(Z^\alpha=(\omega^A,\pi_{A'})\) satisfying

\[
\omega^A = i\, x^{AA'}\pi_{A'}.
\]

One spacetime point is a whole Riemann sphere of null data. The Penrose transform identifies cohomology classes on regions of twistor space with free massless fields of definite helicity on spacetime. The host objects are free massless fields and conformal geometry. The transform does not mention \(\zeta\), \(\Lambda(n)\), or the real parts of the zeros of \(\xi\).

Status: given geometry. Host derivation of Quadratic Relativity from twistor theory: open. Host derivation of the converse: open. No fifth face.

## Riemann side, already booked

Lemma 15 of Volume 3, for the mass-one Gaussian of width \(\delta\) seated at height \(\gamma\):

\[
h(\gamma\pm iw)=h(\gamma)\exp\bigl(w^2/(2\delta^2)\bigr).
\]

The pair atom is

\[
\kappa(h;w,\gamma)=2h(\gamma)\bigl(\exp(w^2/(2\delta^2))-1\bigr).
\]

This is analytic continuation of a Gaussian. It is unconditional. It does not say that no such \(w>0\) exists. The prime-side ledger records where a comparison with this atom is proved and where it is not.

## Accelerated electromagnetic field, written separately

The radiation field of a point charge is the Liénard–Wiechert field. The radiated power of a non-relativistic accelerated charge is the Larmor formula

\[
P=\frac{\mu_0 q^2 a^2}{6\pi c}.
\]

For acceleration perpendicular to the velocity the relativistic power carries \(\gamma^6\). Ultrarelativistic radiation is beamed into a forward cone of opening angle of order \(1/\gamma\). That is a real compression: a boost squeezes the null-field pattern and multiplies the radiated power by a power of the Lorentz factor.

## What the comparison is, and what it is not

Both formulas amplify when a width leaves a null or critical structure:

- off the critical line by \(w\), the Gaussian test grows by \(\exp(w^2/(2\delta^2))\);
- off the rest frame by a large Lorentz factor, the radiation pattern compresses by \(1/\gamma\) and the power grows by a power of \(\gamma\).

The shared shape is scale compression under a departure from the null or critical locus. The formulas are not the same. There is no derived map \(w\leftrightarrow\gamma_{\mathrm{Lorentz}}\) in the filed text. Setting one equal to the other, or using the Larmor factor as a bound on \(F_{\mathrm{near}}[h]\), would be an ad hoc closure. It is not used.

A future identity would have to start from the incidence relation or from the Liénard–Wiechert field, produce the explicit formula, and bound the prime side while \(w>0\) is still assumed. That derivation is not in this note.

## What REN and the Verilog manager may use now

The incidence relation has a computational reading that is already an algorithm in the residual machine, and does not depend on closing the Riemann cell.

A spacetime point is stored as the line of twistors through it. A later ray is accepted by testing incidence on that line, not by summing every history again. In the residual machine the same step is already locked: the diagram is the check, `meet` is the search, and a pathway is stored under the reflection that closed. The next prompt reflects once and tests the stored image.

The Verilog joint gate is unchanged:

\[
\Theta_{\mathrm{joint}}=\Theta_{\mathrm{hw}}\land\Theta_{\mathrm{health}}\land(\Phi_{\mathrm{int}}>\Phi_{\mathrm{floor}}),
\]

with \(\Phi_{\mathrm{floor}}=0.012\). Clock, square, and emission advance only when the pavement residual and the board-health residual are inside their floors. Twistor incidence does not alter that gate, and it is not a new module. Adding a twistor block to `health_residual.v` without an incidence test that is actually computed would be an ad hoc closure.

Inference acceleration that is allowed now: contract to the stored reflection before running `residual_path_sum`. That is the 10 December diagram rule. It is a reduction of search to a check after a certificate is stored. It is not a claim that the two complexity classes coincide, and it is not a bound on zeros of \(\xi\).

## Status

| object | status |
| --- | --- |
| Twistor incidence and the Penrose transform | given host geometry for free massless fields |
| Hawking–Penrose incompleteness | already filed; different theorem; swallow-only |
| Gaussian atom \(\kappa(h;w,\gamma)\) | identity of the test; not non-existence of \(w>0\) |
| Larmor / beaming compression | identity of classical EM; not a bound on the prime sum |
| Map between \(w\) and proper acceleration | not derived |
| REN check-before-search | algorithm already locked; usable without closing the cell |
| Verilog joint gate | unchanged |
| Theorem 20 | equivalence; not a derivation of Bombieri’s sentence |
