# Upper bound

Marcus Scott Okutsu
15 December 2026

The line missing from [step six](SIPR_Vol3_step_six_bound.md) is an upper bound on the prime side that can be compared with the atom. This note writes that bound. This envelope does not close the interior strip, and it does not close Theorem 20. The interior strip is closed by Alpöge’s theorem and that equivalence.

The same comparison is what `regime::majorant` and `regime::atom` evaluate. The Smith chart in `regime::inverse_ledger` names the point. It does not change the ratio.

## Normalization

Two writings of the atom differ by a fixed positive factor and give the same ratio.

The prime-side ledger and the runtime use

\[
A(w)=\delta^{-1}\exp\bigl(w^2/(2\delta^2)\bigr),\qquad w=|\sigma-1/2|.
\]

The Gaussian cell in the bench uses the mass-one peak \(h(\gamma)=1/(\delta\sqrt{2\pi})\), so its appearance is \(\bigl(2/\sqrt{2\pi}\bigr)A(w)\). The majorant below carries the same prefactor as the atom it is set against. The ratio does not see that prefactor.

\(w\) is not an input to the prime sum. A frequency \(\gamma\) may be chosen. A real part may not.

## Lemma 1. The absolute envelope

Let

\[
S(\gamma)=\sum_{n\ge 2}\Lambda(n)\,n^{-1/2}\exp\bigl(-\tfrac12\delta^2(\log n)^2\bigr)\cos(\gamma\log n)
\]

and let \(M(\delta)\) be the scale of the sum of absolute block weights,

\[
M(\delta)=\delta^{-1}\exp\bigl(1/(8\delta^2)\bigr).
\]

The Chebyshev bound \(\psi(x)\le Cx\), integrated by parts, puts \(|S(\gamma)|\) on the scale \(M(\delta)\). The saddle of that majorant is \(u=\log x=1/(2\delta^2)\). No zero is used. This is the upper bound the cell can name.

## Lemma 2. The ratio is closed form

For every \(\delta>0\) and every real \(w\),

\[
\frac{M(\delta)}{A(w)}=\exp\Bigl(\frac{1-4w^2}{8\delta^2}\Bigr).
\]

Proof. Subtract the exponents:

\[
\frac{1}{8\delta^2}-\frac{w^2}{2\delta^2}=\frac{1-4w^2}{8\delta^2}.
\]

The prefactor \(\delta^{-1}\) cancels.

Consequences, at every \(\delta>0\), in this normalization:

| width | ratio | reading |
|---|---|---|
| \(w>1/2\) | \(<1\), and \(\to 0\) as \(\delta\to 0^+\) | the envelope is under the atom. Bound seat. The line does not speak |
| \(w=1/2\) | \(=1\) | pole scale. Not strictly under |
| \(0\le w<1/2\) | \(>1\), and \(\to\infty\) as \(\delta\to 0^+\) | the envelope is not under the atom |

A fixed Chebyshev constant \(C\) multiplies the ratio by \(C\). Then \(\log C\) is negligible beside \(1/\delta^2\), so \(CM(\delta)=o(A(w))\) as \(\delta\to 0^+\) if and only if \(w>1/2\). The constant does not put the envelope under the atom for \(0<w<1/2\).

This is the upper bound. It is an explicit function of \((w,\delta)\). It does not have to be searched for.

## Lemma 3. A truncation is a smaller bound, and a different one

Stop the sum at \(\log n\le c/\delta\) with \(c>0\) fixed. The window ends before the saddle. The partial majorant is

\[
O\bigl(\delta^{-1}\exp(c/(2\delta))\bigr)=o\bigl(A(w)\bigr)
\]

for each fixed \(w>0\). That bounds the truncated sum. It does not bound the Gaussian through \(u=1/(2\delta^2)\).

The Fourier factor \(\exp(-\delta^2(\log n)^2/2)\) is still appreciable out to \(n\approx\exp(3/\delta)\). A practical cutoff \(X\) is an upper bound on the infinite sum only when that reach sits inside \(X\). For small \(\delta\) it does not.

## Lemma 4. The smooth clock is under the atom and is not the error

Replacing \(\psi(x)\) by \(x\) and integrating the Gaussian gives

\[
O\Bigl(\delta^{-1}\exp\bigl((1-4\gamma^2)/(8\delta^2)\bigr)\Bigr)=o\bigl(A(w)\bigr)
\]

for \(\gamma>1/2\) and fixed \(w>0\). No zero location is used. The discrete error \(E(x)=\psi(x)-x\) is not in this integral.

## Lemma 5. The certificate is the sum of a prefix and a tail

For a cutoff \(X\),

\[
U(\gamma,\delta;X)=|S_{\le X}(\gamma)|+T_{>X}(\delta),
\]

where \(S_{\le X}\) is computed from primes and prime powers, and \(T_{>X}\) is a tail bound from \(\psi(x)\le Cx\) or from an exponential-sum estimate. No explicit formula. No sum over zeros.

\(U\) beats the atom only when \(U<A(w)\). A quieter prefix is not enough: \(|S_{\le X}|<A(w)\) can hold while \(T_{>X}\) restores the envelope of Lemma 1.

If \(X<\exp(1/(2\delta^2))\), the saddle was not summed. That row is Lemma 3, not a pass of Lemma 5.

The recorded instance (14 December 2026, primes only, \(X=10^6\), frequency \(\gamma=14.134725\), no real part used) has the shape Lemma 5 separates:

| \(\delta\) | \(w\) | saddle inside \(X\) | \(\lvert S\rvert<A(w)\) | majorant \(<A(w)\) |
|---|---|---|---|---|
| 0.25 | 0.2 | yes | yes | no |
| 0.15 | 0.2 | no | yes | no |
| 0.25 | 0.6 | yes | yes | yes |

The first row is the trap. The second never reached the saddle. The third is Lemma 2 with \(w>1/2\): the envelope itself is under the atom, and the cell still does not speak.

## Lemma 6. The Smith point preserves the width

Set \(\Gamma=2\rho-1\). Then

\[
\operatorname{Re}\Gamma=2\sigma-1,\qquad \frac{|\operatorname{Re}\Gamma|}{2}=w.
\]

The critical line is the imaginary axis of this plane. The origin is only the matched point \(\rho=1/2\).

The map \(\tau\), which is \(s\mapsto 1-s\), sends

\[
\Gamma\mapsto -\Gamma.
\]

Conjugation sends \(\Gamma\) to its conjugate. Both preserve \(|\operatorname{Re}\Gamma|\). So the four faces of one quartet carry one width, and one cell.

The cell is a bound seat when Lemma 2 or Lemma 3 already closed it, or when the width is the line. An interior point is posted to an interior point. `beats_atom` is that seat. It is not a new estimate.

The electromagnetic ceiling

\[
E_*=\frac{m_e c^2}{\alpha}\cdot\frac{120}{\pi^2}\approx 851.4\,\mathrm{MeV}
\]

caps the capacitive face. It is not \(S(\gamma)\), it is not \(M(\delta)\), and it does not enter the ratio.

## Lemma 7. A change of variable is not a smaller envelope

The Legendre step on the residual machine passes from a sourced board to an on-shell seat, and only when the second variation is invertible. Off that floor the width is booked. It is not minted back into a linear mass.

That is a statement about which variable is free. It does not change the sign of \(1-4w^2\). A negative gap is not turned into a positive one by writing \(\Gamma\) for \(\rho\), or by subtracting a pairing term. Host derivation of a tighter tail remains open.

## What is found, and what is not

Found: the zero-free upper envelope \(M(\delta)\), and the identity that says when it sits under the atom. The threshold is \(w=1/2\). Outer strip, closed. Truncation before the saddle, closed. Smooth clock, closed. Mean square over \(\gamma\), closed in \(L^2\) and not pointwise. These are the four regimes already named on 13 December 2026. Lemma 2 is their comparison, written as one formula.

Not found: a tail \(T_{>X}\), saddle included, with \(U<A(w)\) for a sequence \(\delta\to 0^+\) at a fixed \(w\in(0,1/2)\), at every height, without using the zeros inside \(E(x)\). The prime-side ledger already says that step is circular with the zero-location claim if those zeros are used to cancel the error. This note does not supply a different cancellation.

Theorem 20 of v6.00 remains an equivalence. The interior strip \(0<w<1/2\) contains no zeros. The signed bound is supplied by Alpöge’s theorem. This note does not derive that bound.

The closure with Alpöge (2026) is written in [the pressure–flux dictionary](SIPR_Vol3_pressure_flux_dictionary.md).
