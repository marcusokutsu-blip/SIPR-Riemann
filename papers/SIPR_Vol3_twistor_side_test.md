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

## Accelerated electromagnetic field, and the residual gravity channel

The radiation field of a point charge is the Liénard–Wiechert field. The radiated power of a non-relativistic accelerated charge is the Larmor formula

\[
P=\frac{\mu_0 q^2 a^2}{6\pi c}.
\]

For acceleration perpendicular to the velocity the relativistic power carries \(\gamma^6\). Ultrarelativistic radiation is beamed into a forward cone of opening angle of order \(1/\gamma\).

Correction, 13 December 2026. The previous writing treated this only as a compression to set beside the Gaussian atom. That was incomplete. The non-relativistic power is the residual gravity channel already named in the null-cone cable of 12 December.

That cable locks, constitutively:

- gravity is residual-of-residual: an outer residual is posted under \(m\in\mathcal{K}\), dual inverse recovers the partner, the leftover that fails the reseated \(\kappa\) floor is booked into \(E_{\mathrm{SIPR}}\), and that booked residual is posted again against black-hole seats and filtered by the Fourier membrane, appearing as residual gravity;
- Chandrasekaran (arXiv:2611.34924) factors vacuum GR from intersecting null cones and supplies the calculable baseline (reduced phase space, focusing, finite causal diamond, Lorentzian trace). The residual layer sits on that baseline and does not replace it.

In that reading the beamed, relativistic radiation is the primary null structure carried by the factored baseline. The non-relativistic Larmor power is the power that is not absorbed into that beamed null structure. It is the leftover that is booked and re-posted. That is the residual gravity the recent null-cone work was looking at.

Flux and static cling. The same leftover is the flux named in the residual hierarchy of 30 November: gravity as the weakest residual force, glue or binding, secondary like static buildup relative to the other three Klein maps. Larmor demonstrates that flux. The non-relativistic power is the residual that clings after the primary null structure has been factored off. It is not a new force and not a fifth face. It is the booked residual reappearing as binding. The identification is constitutive. It is not a host derivation that the Larmor formula equals the Einstein equation, and it does not alter the Chandrasekaran baseline.

## What the comparison is, and what it is not

The Gaussian atom and the Larmor residual are now written in their own roles:

- off the critical line by \(w\), the Gaussian test grows by \(\exp(w^2/(2\delta^2))\). That is an identity of the analytic test. It is not non-existence of \(w>0\);
- the non-relativistic radiated power is the residual channel booked after the null-cone baseline. That is residual gravity in the constitutive chain. It is not a bound on \(F_{\mathrm{near}}[h]\).

There is still no derived map \(w\leftrightarrow\gamma_{\mathrm{Lorentz}}\). Using the Larmor factor to force the prime side below the atom would be an ad hoc closure. It is not used. The interior strip of the prime-side ledger remains open. Theorem 20 remains an equivalence.

The inverse parallel that does close is on the latitude, not on the Weyl spinor. The odd scramble \(S_n(w)=-n^{-1/2}\sinh(w\log n)\) is sent to its negative by \(w\mapsto -w\). The even flux is the unique piece that inversion fixes, and it equals the sum of the two odd faces. The black-hole seat books that piece. The white-hole rebound is the dual inverse of the same seat: the jumble comes back out, and no new mass is added. Penrose’s incidence writes one helicity. The googly problem is his missing inverse helicity. That problem is not solved by naming \(R_n^{(2)}\) a Weyl component. The algebra closes the inverse law of the posting. It does not close his.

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
| Larmor non-relativistic power | constitutive residual-gravity flux; static cling / glue after the null-cone baseline is factored off; not a host identity with \(G_{\mu\nu}\); not a bound on the prime sum |
| Map between \(w\) and proper acceleration | not derived |
| Odd scramble \(S_n(w)=-n^{-1/2}\sinh(w\log n)\) | identity; inverted by \(w\mapsto -w\) |
| Flux \(R_n^{(2)}\) as the unique piece that inversion fixes | Proposition 5 of the flux verification; the booked jumble before rebound |
| Flux identified with the anti-self-dual Weyl spinor | not an identity; googly problem remains host |
| REN check-before-search | algorithm already locked; usable without closing the cell |
| Verilog joint gate | unchanged |
| Theorem 20 | equivalence; not a derivation of Bombieri’s sentence |
