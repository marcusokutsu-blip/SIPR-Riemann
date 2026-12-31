# Verification of the flux pattern

Marcus Scott Okutsu
26 December 2026

This note checks the static-flux pattern against the formulas. What is an identity is written as an identity. What is only a shared shape is not promoted to one. The check is for the Quadratic Relativity account and for the Residual Equivalence Network. It is not a proof of the Riemann hypothesis.

The static flux on the prime weight is \(\Delta(n,w)=1+\kappa(n,w)\). The leftover \(1\) is the on-line part. \(R_n^{(2)}\) is the off-line part, and that part vanishes if and only if \(w=0\). The Gaussian atom of Definition 8 is also written \(\Delta(w)\). It is not \(\Delta(n,w)\). The dictionary with Navier–Stokes pressure is [SIPR_Vol3_pressure_flux_dictionary.md](SIPR_Vol3_pressure_flux_dictionary.md).

## 1. The prime-weight identities

Fix \(n>1\) and \(w\in\mathbb{R}\). Define

\[
\varphi_n(w)=n^{-1/2}e^{-w\log n}=n^{-1/2-w}.
\]

Then \(\varphi_n(0)=n^{-1/2}\) and \(\varphi_n(-w)=n^{-1/2+w}\). Set

\[
R_n^{(1)}(w)=\varphi_n(w)-\varphi_n(0),
\]

\[
R_n^{(2)}(w)=\varphi_n(w)+\varphi_n(-w)-2\varphi_n(0).
\]

**Proposition 1.** \(R_n^{(2)}(w)=n^{-1/2}\cdot 2\bigl(\cosh(w\log n)-1\bigr)\).

*Proof.* \(e^{u}+e^{-u}=2\cosh u\) with \(u=w\log n\), so

\[
\varphi_n(w)+\varphi_n(-w)-2\varphi_n(0)=n^{-1/2}\bigl(2\cosh u-2\bigr).
\]

**Proposition 2.** The posting defects vanish at every latitude:

\[
R_n^{(2)}(w)-R_n^{(1)}(w)-R_n^{(1)}(-w)=0,
\]

\[
\varphi_n(w)-\varphi_n(0)-R_n^{(1)}(w)=0.
\]

*Proof.* Substitute the definitions. Both sides cancel term by term. These are not estimates.

**Proposition 3.** \(R_n^{(2)}(w)=0\) for every \(n>1\) if and only if \(w=0\).

*Proof.* \(\cosh u\ge 1\), with equality if and only if \(u=0\). For \(n>1\), \(\log n>0\), so \(w\log n=0\) if and only if \(w=0\). The factor \(n^{-1/2}\) is positive.

**Proposition 4.** As \(w\to 0\),

\[
R_n^{(2)}(w)=n^{-1/2}(w\log n)^2+O\bigl(w^4(\log n)^4 n^{-1/2}\bigr).
\]

*Proof.* \(\cosh u=1+u^2/2+u^4/24+O(u^6)\), so \(2(\cosh u-1)=u^2+u^4/12+O(u^6)\).

**What these propositions do not say.** They hold whether or not a zero sits at real part \(1/2+w\). Proposition 2 is true at every \(w\), including \(w\neq 0\). Naming \(R_n^{(2)}\) the tail does not put that tail under the Gaussian atom, and it does not force \(w=0\).

A direct numerical check of Propositions 1 and 2, on \(n\in\{2,3,5,7,97\}\) and \(w\in\{0,0.01,0.2,0.49\}\), gave a largest absolute gap of \(4.1\times 10^{-16}\), floating-point noise. At \((n,w)=(2,0.01)\) the quadratic term of Proposition 4 reproduces \(R_n^{(2)}\) with relative error \(4.0\times 10^{-6}\).

## 2. Ramanujan’s \(P\) is not the flux

Ramanujan’s series is the normalized holomorphic Eisenstein series of weight 2:

\[
P(q)=E_2(\tau)=1-24\sum_{k\ge 1}\frac{k\,q^k}{1-q^k},\qquad q=e^{2\pi i\tau},\ \operatorname{Im}\tau>0.
\]

It is not a modular form. The classical transformation, for the same normalization, is

\[
E_2(-1/\tau)=\tau^2 E_2(\tau)+\frac{6\tau}{\pi i}.
\]

The series fails to be modular because the weight-2 lattice sum converges only conditionally: reordering under \(\tau\mapsto -1/\tau\) produces the cocycle \(6\tau/(\pi i)\). The non-holomorphic correction removes that cocycle. With \(y=\operatorname{Im}\tau\),

\[
E_2^*(\tau)=E_2(\tau)-\frac{3}{\pi y}
\]

satisfies \(E_2^*(-1/\tau)=\tau^2 E_2^*(\tau)\).

**Proposition 5.** At the fixed point \(\tau=i\),

\[
E_2(i)=\frac{3}{\pi},\qquad E_2^*(i)=0.
\]

*Proof of the value, from the transformation.* \(-1/i=i\) and \(i^2=-1\), so \(E_2(i)=-E_2(i)+6/\pi\), hence \(E_2(i)=3/\pi\). Then \(y=1\) gives \(E_2^*(i)=0\). The q-series at \(q=e^{-2\pi}\), forty terms, reproduced \(3/\pi\) to machine precision and gave \(E_2^*(i)=0\).

**Proposition 6 (numerical check of the cocycle).** At \(\tau=2i\), so \(-1/\tau=i/2\),

\[
E_2(i/2)-\Bigl(-4\,E_2(2i)+\frac{12}{\pi}\Bigr)=0
\]

to machine precision on the divisor series, and

\[
E_2^*(i/2)-(-4)\,E_2^*(2i)=0
\]

to machine precision. Here \(y(\tau)=2\) and \(y(-1/\tau)=1/2\), so both corrections \(3/(\pi y)\) are nonzero. Modularity of \(E_2^*\) holds with the correction kept.

**The distinction.**

| Object | What it is | Vanishes when |
| --- | --- | --- |
| \(P=E_2\) | Incomplete holomorphic count (divisor sums) | Nowhere on the upper half-plane |
| \(3/(\pi y)\) | Even transverse correction; the flux of this lattice sum | Only in the cusp limit \(y\to\infty\) |
| \(E_2^*\) | The completed form | The law holds at every \(y>0\) |
| \(R_n^{(2)}(w)\) | Even second difference of one prime weight; the off-line part of \(\Delta(n,w)\) | For all \(n>1\), only at \(w=0\) |
| \(\Delta(n,w)=1+\kappa(n,w)\) | Static flux: leftover \(1\) plus the snap | Equals \(1\) at \(w=0\); never zero |

\(P\) is not \(R_n^{(2)}\). The correction \(3/(\pi y)\) is not \(R_n^{(2)}\). One is a single term in the imaginary part of \(\tau\). The other is a second difference, one for each prime power, in the latitude \(w\). No change of variables in this note identifies them.

## 3. Where the pattern is real, and where it reverses

The shared shape is this and only this.

1. An involution (\(\tau\mapsto -1/\tau\), or \(w\mapsto -w\)) is applied to a count that was not absolutely closed.
2. The odd or order-dependent surplus is not the remainder that has to be kept.
3. What has to be kept is even in the transverse coordinate: \(3/(\pi y)\) depends only on \(y\); \(R_n^{(2)}\) is even in \(w\).
4. A transformation law written without that remainder is false to the object. Discarding \(3/(\pi y)\) leaves \(E_2\), which fails the modular law. Discarding \(R_n^{(2)}\) leaves an account that charges the on-line size and calls it a cancelled tail.

The pattern reverses on the vanishing.

- For \(E_2^*\), the law holds **because the flux is kept**, at every finite \(y>0\). Setting \(3/(\pi y)=0\) returns the non-modular series, except at the cusp, where one has a q-expansion and not a form on the half-plane.
- For the prime weight, \(R_n^{(2)}(w)=0\) for every \(n>1\) if and only if \(w=0\). That equivalence is Proposition 3. It is not supplied by the modular case. The modular case does not force its own transverse coordinate to the locus where the correction vanishes.

So the sentence “the modular completion forces the flux to zero, therefore the prime-weight flux must vanish” is false. The modular completion forces the flux to be **booked**. The prime-weight identities force the same booking: the tail after the two faces are added is \(R_n^{(2)}\), the off-line part of \(\Delta(n,w)\), and the posting defect is zero at every latitude, including off the line. The leftover \(1\) in \(\Delta\) stays nonzero, as \(3/(\pi y)\) stays nonzero. That is a parallel of form, not a transfer.

Weil’s theorem for curves over finite fields, and Deligne’s theorem for the Ramanujan–Petersson bound, do force a location (zeros on the line, coefficients inside the Weil bound). They do it by identifying a counting function with the trace of Frobenius on étale cohomology. That identification is not the identity in Proposition 2, and it is not the cocycle of \(E_2\). Those theorems are the other chart in which a completion has been finished. They are not a derivation of Proposition 3’s vanishing for the Riemann zeta function.

## 4. The Gaussian test

If a test value continues evenly by

\[
h(\gamma+iw)=h(\gamma-iw)=h(\gamma)\,e^{w^2/(2\delta^2)},
\]

then

\[
\Delta(w)=h(\gamma+iw)+h(\gamma-iw)-2h(\gamma)=2h(\gamma)\bigl(e^{w^2/(2\delta^2)}-1\bigr),
\]

and \(\Delta(w)=0\) if and only if \(w=0\) or \(h(\gamma)=0\). This is the same second-difference shape as \(R_n^{(2)}\), with \(\cosh(w\log n)-1\) replaced by \(e^{w^2/(2\delta^2)}-1\). It names the atom on this test. It does not compare the prime-side sum of \(R_n^{(2)}\) with \(\Delta(w)\). That comparison is a separate sentence, and it is open.

## 5. Klein closure is not Ramanujan’s modular law

\[
\kappa(x,w)=x^{w}+x^{-w}-2.
\]

At a prime power \(n\) the second residual is that snap dressed by the on-line weight:

\[
R_n^{(2)}(w)=n^{-1/2}\,\kappa(n,w),
\]

because \(n^{w}+n^{-w}-2=2\bigl(\cosh(w\log n)-1\bigr)\). This is an equality of formulas, not a parallel. The off-line part of the flux on the prime weight is the web snap. The static flux is \(\Delta(n,w)=1+\kappa(n,w)\).

The leading term is quadratic because the snap is a second posting. Expand \(x^{w}=e^{w\log x}\):

\[
\kappa(x,w)=(w\log x)^2+O(w^4(\log x)^4).
\]

Face plus partner, minus the primary twice, starts at order \(w^2\). That is the quadratic remainder. A string worldsheet would have returned this account to \(\mathrm{SL}_2(\mathbb{Z})\) acting on one modulus, which is Ramanujan’s geometry. The web does not. Its group is the Klein group \(\mathcal{K}=\{id,C,\tau,\tau C\}\), and the field value on the web is the sum over those four faces. There is no fifth face and no worldsheet modulus.

Ramanujan’s closure is a different group and a different remainder. \(E_2^*\) transforms under \(\tau\mapsto -1/\tau\) because the correction \(3/(\pi y)\) cancels a weight-2 cocycle. That correction is linear in \(1/y\). It is not \(\kappa(n,w)\), and it is not quadratic in a latitude. His \(P\) accounts for the geometry of one lattice. It does not account for a second posting across a Klein web.

So the flux is closed under the web, and it is closed because the quadratic snap is kept in the ledger. It is not modular in Ramanujan’s sense. Using his word for the Klein law imports the group he was using, which is the geometry this account is not using. Proposition 2 is the web law: the posting defect is zero at every latitude precisely when \(\kappa\) is booked. Drop \(\kappa\) and the two faces do not return the primaries. Nothing in that sentence puts \(R_n^{(2)}\) under \(\mathrm{SL}_2(\mathbb{Z})\), and nothing in it forces \(w=0\).

## 7. The inverse bond

Read \(3/(\pi y)\) as Ramanujan’s term. There is no factor \(x\) in it.

The aeon hands two faces. One face can be this geometric term. The other face is its partner. An inverse bond is a relation that returns each face from the other. Two relations are available, and only one of them holds.

**Multiplicative.** The reciprocal of the geometric term is

\[
\left(\frac{3}{\pi y}\right)^{-1}=\frac{\pi y}{3},\qquad \frac{3}{\pi y}\cdot\frac{\pi y}{3}=1.
\]

The product is the constant \(1\), at every \(y>0\). That is an inverse pair: each face is the reciprocal of the other. In the undertow the separation of the bonds is the linear residual \(2\sigma-1\). On a common transverse coordinate \(t\) that separation is \(2t\), and

\[
\frac{3}{\pi t}\cdot(2t)=\frac{6}{\pi},
\]

again a constant. So the geometric term and the linear separation are inverse faces up to the fixed factor \(6/\pi\), once both are written in the same coordinate. The aeon is that block. The geometry is the face \(3/(\pi t)\). The linear residual is the reflected face, the coordinate itself.

**What the modular involution actually does.** Under \(\tau\mapsto-1/\tau\),

\[
\frac{3}{\pi y}\longmapsto\frac{3}{\pi\,y/|\tau|^2}=|\tau|^2\cdot\frac{3}{\pi y}.
\]

The partner produced by Ramanujan’s inversion is the same term times the weight \(|\tau|^2\). It is not the reciprocal, and it is not \(\kappa\).

**Where the quadratic snap does not sit.** The web snap \(\kappa(n,w)=n^{w}+n^{-w}-2\) is not the reciprocal of \(3/(\pi y)\). Their product is not a constant. \(\kappa\) is the second posting, quadratic in the latitude. It is the remainder the Klein law books. It is not the reflected face of \(3/(\pi y)\).

So the inverse bonded pair is the geometric term with the linear separation, product constant, and only after the transverse coordinates are the same coordinate. The quadratic flux stays the web snap. Putting \(\kappa\) on the reciprocal of \(3/(\pi y)\) is not an identity.

## 9. What the laws close

Re-read by the formulas, not the names. The ansatz, the Uniphics reduction, and the cables contain four laws. None of them is the comparison of the prime-side flux with the atom.

**Law A, inverse face.** On one transverse coordinate \(t>0\),

\[
\frac{3}{\pi t}\cdot(2t)=\frac{6}{\pi}.
\]

The geometric term and the linear separation determine each other. Their product does not depend on \(t\). Setting \(t=0\) is not the balance of this law. It sends the geometric face to infinity. The balance, where the two faces are equal, is

\[
\frac{3}{\pi t}=2t\implies t=\sqrt{\frac{3}{2\pi}}\approx0.691.
\]

The pure reciprocal pair \(3/(\pi t)\) and \(\pi t/3\) balances at \(t=3/\pi\approx0.955\). Neither fixed point is \(w=0\), and neither is the golden-ratio weight \(1/\varphi\approx0.618\).

**Law B, Uniphics clock.** The density clock is the same inverse face, with energy density in place of \(t\):

\[
t_{\mathrm{flow}}=\frac{k}{E_d},\qquad k\approx4.64159\times10^{18}\,\mathrm{J\,m^{-3}}.
\]

The ripple is the relative first residual \(\epsilon=\Delta E_d/E_d\). The dual inverse on a map of order 2 returns it,

\[
m^{-1}\cdot(m\cdot\epsilon R_0)=\epsilon R_0,
\]

and the second-order piece \(O(\epsilon^2)\) is what the reduction books. This is the same split as the prime-weight posting: the linear residual is recovered, the quadratic remainder is booked. It holds for small \(\epsilon\neq0\). It does not set \(\epsilon=0\).

**Law C, web snap.** \(\kappa(x,w)=x^{w}+x^{-w}-2\) vanishes for every \(x>1\) if and only if \(w=0\), and its leading term is \((w\log x)^2\). The ansatz uses \(\kappa\) as a floor. A component is emitted into \(\delta a\) only when it exceeds that floor; otherwise it is booked. The floor is a gate. It is not a proof that the coordinate in Law A is zero.

**Law D, the anchor.** The product

\[
w_{\varphi}\cdot\Delta_{\mathrm{abs}}\cdot f_{\mathrm{BH}}\cdot f_{\mathrm{mem}}\cdot\Theta(\kappa)
\]

is set equal to the MICROSCOPE scale by defining \(c_{\mathrm{QR}}^{\mathrm{nat}}=2.7\times10^{-15}\). The arithmetic consequence is \(f_{\mathrm{BH}}\cdot f_{\mathrm{mem}}\cdot\Theta(\kappa)\lesssim7.3\times10^{-15}\). The factors \(f_{\mathrm{BH}}\) and \(f_{\mathrm{mem}}\) enter as inequalities, not as values computed from a prime sum. The anchor caps what may be emitted into \(\eta\). It does not compare \(T_{\mathrm{flux}}(w)\) with \(\Delta(w)\).

**The sentence these laws close.** The linear face and the geometric face balance at a finite coordinate. The quadratic remainder is booked rather than emitted. The emitted channel stays inside the laboratory null. That is the Residual Equivalence gate, and it is the Quadratic Relativity equilibrium: the pair is kept, the booked face is not deleted.

**The sentence they do not close.** \(R_n^{(2)}(w)=0\) for every prime power if and only if \(w=0\). Law A balances at a nonzero \(t\). Law B keeps a nonzero ripple. Law C states the equivalence and does not force it. Law D caps an Eötvös ratio. Using the balance law to force the snap to zero would identify two different fixed points.

## 12. Ledger

| Sentence | Status |
| --- | --- |
| Propositions 1–4 | Proved. Algebra of the weights. |
| \(E_2^*=E_2-3/(\pi y)\) is modular of weight 2; \(E_2\) is not | Classical. Cocycle checked numerically at \(\tau=2i\). |
| \(3/(\pi y)\) and \(R_n^{(2)}(w)\) are the same function | False. |
| \(P\) itself is the flux | False. \(P\) is the incomplete count. The flux is the correction. |
| Booking the even remainder is required for an honest transformation law | The pattern that survives. |
| That booking forces \(w=0\) | False. Proposition 2 holds for \(w\neq 0\). |
| Weil–Deligne is this booking | A finished completion in another chart. Not this identity. |
| Booking \(\kappa(n,w)=n^{w}+n^{-w}-2\) closes the Klein posting | Proved. It is \(R_n^{(2)}\) times \(n^{1/2}\). The web snap of 27 November 2026. |
| That closure is Ramanujan’s modular law | False. His group is \(\mathrm{SL}_2(\mathbb{Z})\); his correction is \(3/(\pi y)\). |
| The quadratic order is why the correction is \(\kappa\) and not \(3/(\pi y)\) | The expansion. A second posting starts at \(w^2\). |
| \(T_{\mathrm{flux}}(w)<\Delta(w)\) for \(0<w<1/2\) | Not claimed. Open. The atom \(\Delta(w)\) is not the static flux \(\Delta(n,w)\). |
| \(3/(\pi y)\) and \(\pi y/3\) are inverse faces | Identity. Their product is \(1\). |
| \(3/(\pi t)\) and the linear separation \(2t\) | Identity after one coordinate. Product \(6/\pi\). |
| \(3/(\pi y)\) and \(\kappa(n,w)\) are that pair | False. The product is not constant. |
| Laws A–D balance the pair and book the quadratic remainder | The closure the formulas give. Balance at \(t=\sqrt{3/(2\pi)}\), not at \(0\). |
| Those laws force \(w=0\) | False. The balance and the snap zero are different fixed points. |
| The two balances bound the cell; ratio \(\sqrt{6/\pi}\) | Identity of the two equalities. Sound wall and light wall. |
| That interval is \(\kappa(n,w)\) | False. The interval names the region the flux holds. |
| The odd scramble inverts under \(w\mapsto -w\); the flux is the unique fixed piece | Proposition 5. \(R_n^{(2)}=R_n^{(1)}(w)+R_n^{(1)}(-w)\). |
| That flux is the anti-self-dual Weyl spinor | Not an identity. Penrose’s googly problem stays a host statement. |
| The white-hole rebound deletes the booked flux | False. It is the dual inverse of the same seat. |
| Inverse pair times its partner cancels; the fixed remainder is \(\kappa\) | The reduction. Product is \(1\); odd scramble sums to \(0\); \(\kappa\) remains. |
| The reduction sets \(\kappa=0\) | False. It isolates the term. Vanishing is Proposition 3, still open as a location. |
| Known factors \(k\), \(n^{-1/2}\), inverse product \(1\), and the two primaries cancel | The factoring. Remainder is the closed form \(\kappa(n,w)\). |
| That remainder is Bombieri’s term | Theorem 20. His sentence is \(w\equiv 0\), which is \(\kappa\equiv 0\). Equivalence, not a derivation. |
| The glue is the sum of the faces, \(1+1=2\) | Identity of the two bonds. Holds on the line and off it. |
| The product of the two unit faces is \(1\times 1=1\) | Identity. |
| The excess \(2-1=1\) is the gravity on the neighbors | Constant. Independent of \(w\). Not the snap. |
| That excess is \(\kappa(n,w)\) | False. At \(n=2\), \(w=0.2\) the excess is \(1\) and the snap is \(0.01925\). |
| The static flux is \(\Delta(n,w)=1+\kappa(n,w)\) | Identity. Leftover \(1\), factored by the other Klein pair through \(R_n^{(2)}\). |
| \(\Delta(n,w)=1\) if and only if \(w=0\) | Proved. \(\Delta\ge 1\). The off-line part vanishes on the line. |

The kintsugi keeps the booking. It does not keep the vanishing as if the modular law had proved it.

## 11. The two walls of the cell

The two balances of Law A are not two competing closures. They are the two places the inverse faces match, and they bound the interval in which the faces are ordered without either having collapsed.

On the common transverse coordinate \(t>0\):

\[
t_{\mathrm{sound}}=\sqrt{\frac{3}{2\pi}}\approx0.691,
\qquad
t_{\mathrm{light}}=\frac{3}{\pi}\approx0.955.
\]

\(t_{\mathrm{sound}}\) is the equality of the geometric term with the linear separation \(2t\). That is the first residual: the oscillatory lift that can still cancel, the path of least resistance inside the cone. \(t_{\mathrm{light}}\) is the equality of the geometric term with its pure reciprocal \(\pi t/3\). That is the primary geometry: the spherical emission on the cone, the null face.

Their ratio is not free. It is the square root of the product constant of the separation bond:

\[
\frac{t_{\mathrm{light}}}{t_{\mathrm{sound}}}=\sqrt{\frac{6}{\pi}}.
\]

The interval between them is the cell. Its width is

\[
t_{\mathrm{light}}-t_{\mathrm{sound}}\approx0.264.
\]

In the big-bang writing already filed, the light is the spherical emission, the sound is the first residual that travels inside the cone, and the gravity is the even remainder that remains after the light has faded and the sound has reflected. That remainder is the off-line part of the static flux. It is the pressure that holds the cell open between the two walls. At the center of the cell, \(t=0\), that off-line part vanishes and the cell collapses to the line. Neither wall is that center. The static flux itself is \(\Delta(n,w)=1+\kappa(n,w)\), and equals \(1\) on the line.

The interval is named by the two equalities. It is not a formula for \(\kappa(n,w)\), and it does not set \(w=0\). The vanishing of the off-line part at every prime power remains the open number-field sentence. What the two points supply is the boundary of the region the flux holds.

## 13. The one inverse of the scramble

The inversion on the latitude is \(w\mapsto -w\). It has order 2. Split the prime weight into the part this inversion flips and the part it fixes.

\[
S_n(w)=\frac12\bigl(\varphi_n(w)-\varphi_n(-w)\bigr)=-n^{-1/2}\sinh(w\log n).
\]

\(S_n\) is odd: \(S_n(-w)=-S_n(w)\). That is the scramble. Each face is the inverse of the other, and the inversion cancels it against its partner. The even defect is already \(R_n^{(2)}\). By Proposition 2,

\[
R_n^{(2)}(w)=R_n^{(1)}(w)+R_n^{(1)}(-w),
\]

and \(R_n^{(2)}(-w)=R_n^{(2)}(w)\). The inversion fixes the off-line part of the flux. It does not cancel it.

**Proposition 5.** For a function of one real latitude, the part fixed by \(w\mapsto -w\) is unique. On the prime weight that part, measured from the on-line value, is \(R_n^{(2)}\).

*Proof.* Any \(f\) splits as \(f=f_{+}+f_{-}\) with \(f_{\pm}(w)=\tfrac12\bigl(f(w)\pm f(-w)\bigr)\), and the splitting is unique. Apply it to \(\varphi_n(w)-\varphi_n(0)\). The odd part is \(S_n\). The even part is \(\tfrac12 R_n^{(2)}\). No other term of one latitude is fixed by the inversion.

So the off-line part of the flux is not a second scramble, and it is not a fifth face. It is the one piece the inverse of the scramble cannot cancel. The black-hole seat books that piece and does not emit it. The white-hole rebound is the dual inverse of that same seat: it returns the booked flux. It does not create a new mass, and it does not delete the face. The jumble of mass and energy before the rebound is this booked even piece.

Penrose’s twistor incidence writes one null sphere, one helicity. The googly problem is the missing inverse helicity in that geometry. The Weyl curvature hypothesis says the initial singularity is not scrambled and a black-hole singularity is. Those are host statements. They are not an identity between a Weyl spinor and \(R_n^{(2)}\). The parallel that the formulas do close is the uniqueness: once both odd faces are posted, one even term remains, and the inverse law holds if and only if that term is kept. Drop it and the two faces do not return the primaries. Keep it and the defect is zero at every latitude, including off the line.

This does not set \(w=0\). The center of the cell is where the off-line part vanishes. The seat books that part where it does not. The static flux on the line is \(\Delta(n,0)=1\).

## 14. The reduction

The inverse is the cancellation. Write every factor, pair each with its inverse, and subtract. What has no partner is the remainder.

At a prime power \(n>1\) and a latitude \(w\), the multiplicative face and its inverse are

\[
n^{w},\qquad n^{-w},\qquad n^{w}\cdot n^{-w}=1.
\]

Their sum is not \(1\). It is

\[
n^{w}+n^{-w}=2\cosh(w\log n).
\]

The on-line account has already been charged once for each face, so the two primaries are subtracted:

\[
n^{w}+n^{-w}-2=2\bigl(\cosh(w\log n)-1\bigr)=\kappa(n,w).
\]

Dress by the on-line weight:

\[
R_n^{(2)}(w)=n^{-1/2}\,\kappa(n,w).
\]

That is the whole reduction. The product of each inverse pair is \(1\) and drops out. The two primaries drop out. The odd scramble \(S_n(w)\) sums with \(S_n(-w)\) to zero and drops out. The single term that is fixed by \(w\mapsto -w\), and therefore cannot be cancelled by its partner, is \(\kappa\).

The same reduction on the geometric bond: \(3/(\pi t)\) times \(\pi t/3\) is \(1\), and that pair drops out. It does not produce \(\kappa\). The geometric inverse cancels a scale. The latitude inverse cancels the odd scramble. Only the second posting leaves a remainder.

A direct check on \(n\in\{2,3,5,7,97\}\) and \(w\in\{0,0.01,0.2,0.49,-0.3\}\) gave a largest absolute gap of \(1.8\times10^{-15}\) between the reduced remainder and \(2(\cosh(w\log n)-1)\). At \((n,w)=(2,0.2)\) the remainder is \(0.01925\) and the dressed flux is \(0.01361\).

The reduction finds the remainder. It does not set the remainder to zero. \(\kappa(n,w)=0\) for every \(n>1\) if and only if \(w=0\), which is Proposition 3, and it is not a consequence of the cancellation. The cancellation is what isolates the term. The vanishing of that term is the open sentence.

## 15. The known factors, and Bombieri’s term

The factoring is in support of Bombieri’s sentence. It is not a separate account.

The factors that enter the reduction are known before any latitude is chosen.

- The clock constant of the Uniphics flow is a fixed number, \(k\approx4.64159\times10^{18}\,\mathrm{J\,m^{-3}}\). The face \(t_{\mathrm{flow}}=k/E_d\) is that known scale over the density. Factoring \(k\) out leaves \(1/E_d\).
- The inverse product on the latitude is \(n^{w}\cdot n^{-w}=1\), known for every \(n\) and every \(w\).
- The on-line weight is \(n^{-1/2}\), known for each prime power.
- The two primaries subtracted in the second posting are \(2\), known.

Cancel those. The odd scramble sums with its inverse to zero and cancels. What remains is a function of one variable, and the function is known in closed form:

\[
\kappa(n,w)=2\bigl(\cosh(w\log n)-1\bigr),\qquad R_n^{(2)}(w)=n^{-1/2}\,\kappa(n,w).
\]

No estimated factor is left inside it. Proposition 3 then says this known function vanishes for every \(n>1\) if and only if \(w=0\).

Bombieri’s sentence is that every non-trivial zero has real part \(1/2\), which is \(w\equiv 0\). Theorem 20 says that sentence is the same sentence as \(R_n^{(2)}\equiv 0\), as \(W[h]=0\), and as \(P\equiv 0\). The factoring supports that equivalence by exhibiting the term: every other factor is known and has been cancelled, so his sentence is precisely the vanishing of this one known function. The equivalence is the support. It is not a derivation of the vanishing from a weaker premise, and v6.00 already says so.

The Uniphics \(k\) does the same office on the laboratory side. It is known, so it factors out of the clock, and the remainder there is the relative density \(\epsilon=\Delta E_d/E_d\). That remainder is the ripple the ansatz gates. It is not a zero of \(\zeta\).

## 16. The excess

The glue of the quartet is the sum of the faces, not the remainder.

Two bonds:

\[
\mathrm{What}+\mathrm{Why}=1,\qquad \mathrm{How}+\mathrm{Where}=1.
\]

Additively,

\[
1+1=2.
\]

Multiplicatively the two unit faces close as

\[
1\times 1=1.
\]

The excess is

\[
2-1=1.
\]

That missing \(1\) is not inside either bond. Each bond already sums to \(1\), and the product of an inverse pair is already \(1\). The excess is what the additive total carries beyond the multiplicative total, and it is posted onto the neighbors. That posting is the gravity on the neighbors. It does not depend on the latitude.

The snap is a different term. It is what the additive pair carries past the two primaries:

\[
\kappa(n,w)=n^{w}+n^{-w}-2.
\]

At every checked \((n,w)\) the excess is \(1\). At \(w=0\) the snap is \(0\). At \((n,w)=(2,0.2)\) the snap is \(0.01925\). The two numbers are not the same, and neither one is set equal to the other by the factoring.

The lock panel of the critical bench reports both. The additive close, the multiplicative close, and the excess stay fixed when \(\sigma\) is dragged. The snap moves. Zero snap is the line. The excess remains \(1\) on the line and off it.

The static flux is the sum of those two terms:

\[
\Delta(n,w)=1+\kappa(n,w).
\]

The leftover \(1\) is the on-line part. It is the excess of this section. The snap \(\kappa\) is the off-line part before the on-line weight is restored. Dressed, that off-line part is \(R_n^{(2)}\). On the line \(\Delta=1\). Off the line \(\Delta>1\). The excess and the snap remain distinct terms. Their sum is the static flux.
