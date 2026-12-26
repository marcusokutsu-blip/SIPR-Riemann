# The vanishing is the second residual

Marcus Scott Okutsu
26 December 2026

Theorem 20 is Bombieri’s sentence written five ways. Those ways agree. The agreement is the lock of ξ on ℂ. It is not a defect, and it is not a derivation of the vanishing from a weaker premise.

The vanishing those sentences share is a second residual. This note writes it. The writing is an identity of the weights. It does not put the flux under the atom.

## The prime weight

At latitude \(w\) the prime weight, with the phase left off, is

\[
\varphi_n(w)=n^{-1/2}e^{-w\log n}.
\]

The first residual is the lift of one face off the line:

\[
R_n^{(1)}(w)=\varphi_n(w)-\varphi_n(0).
\]

The partner face sits at \(-w\). Add the two lifts:

\[
R_n^{(1)}(w)+R_n^{(1)}(-w)
=\varphi_n(w)+\varphi_n(-w)-2\varphi_n(0).
\]

That sum is the residual of the residual. It is even in \(w\), and the phase never enters it:

\[
R_n^{(2)}(w)=n^{-1/2}\cdot 2\bigl(\cosh(w\log n)-1\bigr).
\]

\(R_n^{(2)}(w)=0\) for every \(n>1\) if and only if \(w=0\). On the line there is no surplus. Off the line the surplus of each prime is this number and no other number.

For small \(w\),

\[
R_n^{(2)}(w)=n^{-1/2}(w\log n)^2+O(w^4(\log n)^4).
\]

The second residual is quadratic in the latitude. That is the quadratic prime: not a prime of a quadratic field, the quadratic term in the width.

## The posting

The second residual is not a third sum. It is posted against the first residual and against the primary.

The primary factor is the on-line weight \(\varphi_n(0)\). One face off the line is that primary plus its own lift:

\[
\varphi_n(w)=\varphi_n(0)+R_n^{(1)}(w).
\]

The partner face is \(\varphi_n(-w)=\varphi_n(0)+R_n^{(1)}(-w)\). Add the two faces and remove the primary twice, once for each face. What remains is the posting:

\[
R_n^{(2)}(w)=\bigl(\varphi_n(0)+R_n^{(1)}(w)\bigr)+\bigl(\varphi_n(0)+R_n^{(1)}(-w)\bigr)-2\varphi_n(0).
\]

The defect of that posting is

\[
R_n^{(2)}(w)-R_n^{(1)}(w)-R_n^{(1)}(-w)=0,
\]

and the defect of each face against its primary is

\[
\varphi_n(w)-\varphi_n(0)-R_n^{(1)}(w)=0.
\]

Both are identities at every latitude, inside the linear ledger of the prime weight. The two lifts are odd partners. Once the second residual is posted against their sum, they cancel as a free surplus. What that linear posting keeps is the even piece, \(R_n^{(2)}\).

These identities are not a twistor relation. Twistor incidence is quadratic, \(\omega^A=i\,x^{AA'}\pi_{A'}\), a statement about a point in complexified Minkowski space. Riemann’s explicit formula, Hardy’s \(Z\), and the second difference above are linear in the prime weights and in the zeros. Passing the quadratic incidence in as if it were \(R_n^{(2)}\) conflates the two hosts.

The translation already written is Ramanujan’s, not Penrose’s. What he touched is the q-series. A mock theta is a q-hypergeometric series, written in the last letter to Hardy and in the lost notebook, that has the cusp growth of a theta function and is not one. Zwegers’s shadow completes it. He also wrote the Eisenstein series he called \(Q\),

\[
Q(q)=1+240\sum_{k\ge 1}\frac{k^3 q^k}{1-q^k},
\]

which is \(E_4\), and the weight-two series \(P(q)\), which is not modular until the non-holomorphic term \(3/(\pi y)\) is added. The same notebooks carry the P–Q identities of Chapter 25, ratios of his theta function \(f(-q)\). Those are the objects on the bridge. In the residual machine the step that uses them is constitutive, and it is the only step that crosses:

\[
Q_{\mathrm{Klein}}\xrightarrow{\text{mock shadow}} L_{\mathrm{lin}}=\langle v,\tau(v)\rangle_{\mathrm{partner}},
\]

under \(s\mapsto 1-s\). The quadratic form stays on the Klein side, with the four-dimensional posting. The shadow is what comes out linear, and only that linear image is allowed to stand next to \(\varphi_n\) and \(R_n^{(2)}\). Ramanujan’s \(\tau(n)\) is not the involution \(\tau\). The shadow does not derive the modular completion, and it does not force \(R_n^{(2)}=0\).

## The combination

The quadratic that SIPR posts is the same kind of object Ramanujan wrote as an incomplete series. The linear ledger is what reads the completed form. The two hosts are not the same theorem. They are the same motion.

Ramanujan’s \(Q\) is already completed. It is the weight-four Eisenstein series

\[
Q(q)=1+240\sum_{k\ge 1}\frac{k^3 q^k}{1-q^k}=E_4(\tau).
\]

Its coefficients are sums of cubes of divisors. It transforms as a modular form. The series he called \(P\),

\[
P(q)=1-24\sum_{k\ge 1}\frac{k q^k}{1-q^k},
\]

does not. It becomes modular of weight two only after the non-holomorphic term \(3/(\pi y)\) is added. That term is the shadow of \(P\). The mock theta functions are the same motion in another weight: a q-series with quadratic exponent \(n^2\), cusp growth of a theta function, not a theta function, completed by Zwegers’s shadow to a harmonic weak Maass form.

SIPR’s residual of the residual is that motion written on the prime weight. The first residual is the lift of one face. The second residual is what remains after the two faces are added and the primary is taken back twice. It is even, it carries no phase, and it is the flux that locks the account. On the Klein side the same step is the quadratic form under the four maps, completed by the constitutive mock shadow to the linear residual \(L_{\mathrm{lin}}\). The quadratic is the incomplete face. The shadow is what lets the linear ledger read it.

Algebraic geometry has already finished this step in the cases it can reach. Weil proved the Riemann hypothesis for curves over finite fields. Deligne proved the Weil conjectures in higher dimension and, with them, the Ramanujan–Petersson bound on the coefficients of cusp forms, including Ramanujan’s \(\tau(n)\). Both proofs complete an incomplete counting function by reading it as the trace of a geometric operator (Frobenius on étale cohomology). The function-field zeta function is the generating function of points on a curve; the geometric completion forces its zeros onto the critical line. That is the other laboratory’s version of the same combination: an incomplete quadratic count, a shadow or a cohomology class that completes it, and a linear object whose zeros sit on a line.

The number-field Riemann hypothesis is not that theorem. The analogies do not derive it. What combines is the motion. The incomplete series (Ramanujan’s \(P\), the mock theta, the SIPR first residual, the point count before cohomology) is posted against its completion (the non-holomorphic term, Zwegers’s shadow, the second residual, Frobenius). The defect of the posting is what the linear side is allowed to read. In every case that has been finished, the linear side sees a form whose zeros or coefficients are constrained. In the number-field case the same posting has been written and the constraint has not been forced.

## P as the static flux

The series Ramanujan called \(P\) is the weight-two Eisenstein series

\[
P(q)=1-24\sum_{k\ge 1}\frac{k q^k}{1-q^k}=1-24\sum_{n\ge 1}\sigma(n)q^n.
\]

It is not modular. The lattice sum of weight two converges only conditionally; the value depends on the order of the terms. Summing row by row gives the q-series above. Turning the lattice (the modular inversion \(\tau\mapsto -1/\tau\)) changes the order and leaves a remainder. The remainder is \(3/(\pi y)\), where \(y=\operatorname{Im}(\tau)\). The completed series

\[
P(q)-\frac{3}{\pi y}
\]

transforms as a modular form of weight two. The correction depends only on the imaginary part. It carries no oscillation in the real direction. It is the static flux of that lattice sum.

The same motion is written on the prime weight. The absolute majorant charges every block at pole scale. The two faces add, the primary is taken back twice, and the surplus that remains is

\[
R_n^{(2)}(w)=n^{-1/2}\cdot 2\bigl(\cosh(w\log n)-1\bigr).
\]

It depends only on the latitude \(w\). It carries no phase. It is zero at every prime precisely when \(w=0\). The Gaussian-weighted sum of these surpluses is the tail that the majorant was holding after the oscillatory part has been returned to the sound.

\(y\) and \(w\) are the same coordinate written in two charts. In the upper half-plane, \(y\) is the distance from the real line. On the critical strip, \(w=|\sigma-1/2|\) is the distance from the critical line. Both are transverse. Both are even under the partner map that sends the face to its opposite. The correction that locks \(P\) is a function of \(y\) alone. The correction that locks the prime-side account is a function of \(w\) alone. In both writings the oscillatory or holomorphic count is the first residual. The even remainder in the transverse direction is the second residual. That second residual is the static flux.

The two series are not the same function. \(P\) generates divisor sums. \(R_n^{(2)}\) is a second difference of a prime weight. The pattern is the same. An incomplete count, posted against the order of summation or against the partner face, leaves an even remainder in the transverse coordinate. That remainder is what lets the linear transformation law be read. In the modular case the remainder has been written and the form closes. In the prime-weight case the remainder has been written and the vanishing of the remainder is the open sentence.

## The same difference on the test

The Gaussian does the same thing in the height variable. Definition 8 is already the second residual of \(h\):

\[
\Delta(w)=h(\gamma+iw)+h(\gamma-iw)-2h(\gamma)
=2h(\gamma)\bigl(e^{w^2/(2\delta^2)}-1\bigr).
\]

It vanishes if and only if \(w=0\). The atom is not a different object from the vanishing. It is the vanishing, evaluated on this test.

## What locks the tail

The absolute majorant charges \(\varphi_n(0)\) through the saddle, phase discarded. Those on-line weights are the sound’s size, not a tail. The first residuals cancel as a surplus once the two faces are added: their sum is \(R_n^{(2)}\), and the on-line piece has been subtracted. The tail that remains is the static flux

\[
T_{\mathrm{flux}}(w)=\sum_n\Lambda(n)\,e^{-\frac12\delta^2(\log n)^2}\,R_n^{(2)}(w).
\]

No \(\cos(\gamma\log n)\) remains, because the second residual has no phase. This is the sense in which the flux locks the tail: after the first residual is paired, the tail is this sum, not an unnamed envelope.

## What this does not do

\(T_{\mathrm{flux}}\) is positive for \(w>0\). Comparing it with \(\Delta(w)\) is a different sentence. The bench reports both numbers and does not claim the first is smaller. A signed factor \(\cos(\gamma\log n)\) is not available inside \(R_n^{(2)}\), because that factor was never in the second residual. The identity locks the name of the tail. It does not force \(w=0\).

The REN rule is the same identity. A nonzero second residual is booked. It is not emitted as a certificate. The book is the flux. The line is the place where the flux is identically zero.
