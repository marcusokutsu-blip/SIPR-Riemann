# Mathematical Ledger: Prime-Side Gaussian Estimate vs. Atom \(A(w)\)

Marcus Scott Okutsu  
13 December 2026

Honest entry. Records what is proved, what is conditional, and what remains unproved. No relabeling of the gap.

## Atom scale

\[
A(w)=\delta^{-1}\exp\bigl(w^2/(2\delta^2)\bigr),\qquad w=|\sigma-1/2|.
\]

## Proved unconditionally — smooth main term

Integrating \(x^{-1/2}\exp(-\frac12\delta^2(\log x)^2)\cos(\gamma\log x)\) against \(dx\), from \(\psi(x)=x\), gives the Fourier transform of the Gaussian:

\[
\delta^{-1}\exp\bigl((1-4\gamma^2)/(8\delta^2)\bigr),
\]

which is \(o(A(w))\) for any fixed \(w>0\) whenever \(\gamma>1/2\). No zero-location assumption is used.

## Proved unconditionally — absolute majorant of the prime sum

Using \(\psi(x)\le Cx\) and integration by parts, the sum of absolute block weights peaks at \(u=1/(2\delta^2)\) (\(x_0=\exp(1/(2\delta^2))\)) on the scale

\[
\delta^{-1}\exp\bigl(1/(8\delta^2)\bigr).
\]

- For \(w>1/2\): \(o(A(w))\) holds unconditionally.
- For \(w=1/2\): matches the pole scale at \(s=1\).
- For \(0<w<1/2\): fails to beat \(A(w)\) by a factor \(\exp((1-4w^2)/(8\delta^2))\), because discarding \(\cos(\gamma\log n)\) forfeits phase cancellation and charges every block at pole scale.

A hard truncation \(\log n\le c/\delta\) stays below the saddle peak and is \(o(A(w))\) for fixed \(w>0\), but does not bound the full Gaussian-weighted sum through the saddle.

## Proved unconditionally — best error bound on \(E(x)=\psi(x)-x\)

Korobov–Vinogradov zero-free bounds leave \(|E(x_0)|\) large enough that, after integration by parts and the \(x^{-1/4}\) saddle factor, the bound remains at \(\exp((3-o(1))/(8\delta^2))\), which exceeds both \(A(w)\) for \(w<1/2\) and the absolute majorant.

## Open — signed error integral in the strip \(0<w<1/2\)

To show the signed prime sum is \(o(A(w))\) for arbitrary \(\gamma\) while allowing a zero of width \(w>0\), one must bound the oscillatory contribution of \(E(x)=\psi(x)-x\) below \(\delta^{-1}x_0^{w^2}\) at \(x_0=\exp(1/(2\delta^2))\).

Because \(E(x)\) is itself an explicit sum over non-trivial zeros (including any hypothetical zero at width \(w'>w\)), proving that cancellation without already bounding the real parts of the zeros is equivalent to the zero-location claim. Relabeling terms as blocks, or shifting cutoffs, does not supply that step.

## Status

The smooth piece is proved and smaller than the atom. The absolute majorant is proved and larger than the atom inside the strip. The signed error integral is the same kind of signed prime-side estimate that Alpöge’s theorem now supplies. This ledger’s own estimates do not derive that bound. Theorem 20 of v6.00 remains an equivalence.

## Mean-square average over \(\gamma\) (added 13 December 2026)

Squaring the Gaussian weight moves the diagonal saddle. For

\[
a_n=\frac{\Lambda(n)}{\sqrt{n}}\exp\bigl(-\tfrac12\delta^2(\log n)^2\bigr),
\]

the diagonal of the mean square over \(\gamma\in[T,2T]\) is \(\sum_n|a_n|^2\). The squared Gaussian carries \(\exp(-\delta^2(\log n)^2)\), so the integrand in \(u=\log x\) decays from \(u\approx 1\) rather than peaking at \(u=1/(2\delta^2)\). The \(\exp(1/(8\delta^2))\) blow-up is absent. The diagonal is \(O(1)\) as \(\delta\to 0^+\) (up to the \(\Lambda(n)^2\le(\log n)\Lambda(n)\) factor, which stays polynomial in \(1/\delta\)). Off-diagonal terms are \(O(1/(T|\log(n/m)|))\) and are negligible when \(T\) is large compared with the support of \(a_n\).

The root-mean-square size over \(\gamma\) is therefore \(O(1)=o(A(w))\) for every fixed \(w>0\).

### What this does not give

- It controls the average over \(\gamma\), not every \(\gamma\). A single off-line zero at one height \(\gamma_0\) still produces a localized peak on the zero side of the explicit formula near that height.
- The bridge from the mean-square prime bound to a pointwise bound at every \(\gamma\), or to the absence of off-line zeros, is not supplied. Closing that bridge without a bound on the real parts is the same zero-location claim.
- If \(T\) is not large compared with the support of \(a_n\), the off-diagonal terms are not negligible.

### Status of this entry

Average over \(\gamma\): RMS prime scale \(O(1)=o(A(w))\), unconditional once off-diagonals are controlled. Pointwise at every \(\gamma\): still open, and the average does not close it.

## Average to pointwise (added 13 December 2026)

The passage from an \(L^2\) bound on an interval \(I\) of length \(L\) to a pointwise bound at \(\gamma_0\in I\) uses the fundamental theorem on a subinterval \(J\) of length \(h\le L\), then Cauchy–Schwarz:

\[
|F(\gamma_0)|\le |F(\gamma_1)|+\int_J|F'|\,.
\]

The trade-off in \(h\) is real: small \(h\) inflates the \(\sqrt{L/h}\) factor on the mean-square term; large \(h\) forces the derivative integral over a wider range. Differentiating the prime sum multiplies by \(\log n\). In the mean square that shifts the integrand by a power of \(u\), which \(e^{-u}\) still dominates, so \(S\) and \(S'\) are both \(O(1)\) in \(L^2\) on the prime side as \(\delta\to 0^+\).

### Why the bridge does not close \(0<w<1/2\)

- A pointwise bound on the prime sum \(S(\gamma_0)\) does not bound the zero side of the explicit formula without control on the zero sum.
- One zero at height \(\gamma_0\) with width \(w>0\) produces a localized peak near \(\gamma_0\). An isolated spike of height \(H\) on a sub-interval of width \(\varepsilon\) contributes only \(\sim(\varepsilon/T)H^2\) to the mean square over an interval of length \(T\). The average can stay \(O(1)\) while the spike exceeds \(A(w)\).
- Recovering a bound below \(A(w)\) at every \(\gamma\) from the average requires knowing there is no such concentration at \(\gamma_0\). That is a bound on the real parts, or a zero-density/spacing statement strong enough to rule the spike out. It does not follow from the prime-side \(L^2\) bound.

### Three lines

- \(L^2\) plus derivative bounds the typical size of \(S(\gamma)\) and \(S'(\gamma)\) and controls local variation.
- It cannot bridge to every \(\gamma\) while a zero of width \(w>0\) is allowed: a localized peak is diluted in the average and still threatens the pointwise atom.
- Crossing the bridge for all \(\gamma\) returns to zero-location control. It does not follow from the prime-side mean square alone.

### Status of this entry

Average-to-pointwise is a genuine boundary. The prime-side \(L^2\) estimate stands. The pointwise statement at every height, while \(w>0\) is permitted, remains open and equivalent to zero-location control.

## Regime-bounded closure (added 13 December 2026)

The prime-side bound is closed below \(A(w)\) unconditionally on four restricted regimes. Full pointwise closure for \(0<w<1/2\) at every \(\gamma\), through the saddle, on the discrete error, is not among them.

### (i) Outer strip, \(w>1/2\)

The absolute majorant is \(O(\delta^{-1}\exp(1/(8\delta^2)))\). For \(w>1/2\) the exponent \((1-4w^2)/(8\delta^2)\) is negative, so the ratio to \(A(w)\) decays super-exponentially as \(\delta\to 0^+\), with no use of \(\cos(\gamma\log n)\). Closed unconditionally outside the critical strip.

### (ii) Truncated reach, \(\log n\le c/\delta\)

The truncation stops at \(u=c/\delta\), short of the saddle \(u=1/(2\delta^2)\). The majorant on this partial sum is \(O(\delta^{-1}\exp(c/(2\delta)))=o(A(w))\) for any fixed \(w>0\). Closed on the truncated sum only. It does not bound the untruncated tail through the saddle.

### (iii) Smooth main term, \(\psi(x)=x\), \(\gamma>1/2\)

The continuous integral evaluates to \(O(\delta^{-1}\exp((1-4\gamma^2)/(8\delta^2)))=o(A(w))\) for fixed \(w>0\). No zero-location assumption. Closed for the main piece. The discrete error integral against \(dE(x)\) is separated and not absorbed.

### (iv) Mean-square over \(\gamma\in[T,2T]\)

With \(T\) large enough that off-diagonals are controlled, the diagonal peaks near \(u\approx 1\) and the RMS scale is \(O(1)=o(A(w))\). Closed in \(L^2\) average. Pointwise control at every \(\gamma\), and localized spikes, lie outside this regime.

### Statement

The prime-side bound is closed below \(A(w)\) unconditionally on (i) \(w>1/2\) for the full majorant, (ii) \(\log n\le c/\delta\) for fixed \(w>0\) on the truncated sum, (iii) the smooth \(\psi(x)=x\) integral for \(\gamma>1/2\) and fixed \(w>0\), and (iv) the \(L^2\) average over \(\gamma\). Full pointwise closure below \(A(w)\) across all \(\gamma\), through the saddle \(u=1/(2\delta^2)\), on the discrete error \(E(x)\), while allowing a zero of width \(w>0\), lies outside these regimes and is not claimed.

Theorem 20 of v6.00 remains an equivalence. These regimes do not close it.

The comparison that separates them is one identity, written on 15 December 2026 in [the upper bound](SIPR_Vol3_upper_bound.md):

\[
\frac{M(\delta)}{A(w)}=\exp\Bigl(\frac{1-4w^2}{8\delta^2}\Bigr).
\]

\(M\) is under \(A\) for every \(\delta>0\) if and only if \(w>1/2\). The Smith point \(\Gamma=2\rho-1\) preserves \(w\), so it preserves the cell. It is not a tighter tail. The signed error through the saddle stays open.

## Check 1 — sign and structure of \(W[h]\) (added 13 December 2026)

Classical Weil positivity constructs a non-negative functional by evaluating on a convolution square \(\Phi=f*\tilde f\), which forces a sum of squares on the zero side. A single shifted Gaussian \(\hat h(\xi)=\exp(-\frac12\delta^2\xi^2)\) seated at height \(\gamma\) is a point test, not that square.

- Zero side: Lemma 15 gives \(h(\gamma\pm iw)=h(\gamma)\exp(w^2/(2\delta^2))\). The factor \(\exp(w^2/(2\delta^2))-1>0\) for \(w>0\), but the overall sign of \(\kappa\) depends on the seating of \(h(\gamma)\).
- Prime and archimedean side: the prime sum carries a minus sign against a positive weight \(\hat h(\log n)>0\), and the smooth clock and archimedean terms oscillate with \(\gamma\). Cross-terms can change sign.
- Consequence: \(W[h]=0\) on this Gaussian is an exact structural target (the Weil-equivalent condition in SIPR names, as v6.00 marks it). It is not a free one-sided inequality supplied by the test. A positivity proof would need \(W\) non-negative on a class containing this packet, strong enough to exclude \(\kappa(h;w,\gamma)\) at every height. That is not proved.

## Check 2 — coupling \(\delta=\delta(\gamma)\) (added 13 December 2026)

Coupling \(\delta\) to \(\gamma\) as \(\gamma\to\infty\) moves the saddle \(x_0=\exp(1/(2\delta^2))\) and changes which classical scales apply. It does not remove the zeros from \(E(x)\).

- Logarithmic-root: \(\delta\asymp(\log\gamma)^{-1/2}\) puts \(x_0=\gamma^\alpha\), the classical polynomial window.
- Inverse-log: \(\delta\asymp(\log\gamma)^{-1}\) pushes \(x_0\) past every power of \(\gamma\).
- Power: \(\delta\asymp\gamma^{-\eta}\) sends \(x_0\) exponentially high in \(\gamma\).

In each case the cycle count across the envelope stays large, so the smooth phase is fast. An off-line zero of width \(w'>0\) still contributes size \(x_0^{1/2+w'}\) to \(E(x_0)\) before cancellation, and \(1/2+w'>w^2\) for all \(0<w<1/2\). Aligning the saddle with zero-density scales does not bound that term without a real-part or cancellation hypothesis.

## Status after the two checks

The cell identity is an equality with every piece named. The four regime closures stand. The interior strip \(0<w<1/2\) at every \(\gamma\), on the discrete error, while \(w>0\) is allowed, is the signed estimate this ledger left open. That bound is now supplied by Alpöge’s theorem. Closing it inside this ledger would still require a positivity structure on this kernel, or a zero-density/real-part bound near \(\gamma\), or an explicit cancellation among nearby zeros. None of these follows from regrouping the prime side, the smooth term, or the mean square. Theorem 20 of v6.00 remains an equivalence.

## Pinned cell pieces (15 December 2026)

The next lemma uses the names already fixed in [step six](SIPR_Vol3_step_six_bound.md). They are not the three scaling regimes of a later audit.

- \(F_{\mathrm{near}}[h]\) is the prime sum inside the Fourier window of \(h\). The window is the Gaussian support, still appreciable out to \(n\approx\exp(3/\delta)\). It is not a hard truncation \(\lvert u-u_0\rvert\le\Delta\). A sum stopped at \(\log n\le c/\delta\) is regime (ii) above. It does not cover the saddle.
- \(L[h]\) is the on-line zero sum against \(h\), minus the smooth clock on that cell. It is not the archimedean \(\Gamma\)-factor. The smooth main term is already closed on its own line, and it is \(o(A(w))\) for \(\gamma>1/2\).
- \(\tau[h]\) is the remainder after those two. When the cutoff sits many widths past the Gaussian peak, \(\lvert\tau[h]\rvert\) is on the scale of \(E_*(T)=\delta\exp(-1/(8\delta^2))\). It is not the discrete error \(E(x)=\psi(x)-x\).

The cell identity, up to the normalization fixed in the volume, is

\[
A(w)=F_{\mathrm{near}}[h]+L[h]+\tau[h].
\]

The open inequality is

\[
\lvert F_{\mathrm{near}}[h]+L[h]\rvert
=o\bigl(\delta^{-1}\exp(w^2/(2\delta^2))\bigr)
\quad\text{as }T\to\infty,
\]

for every height, with \(0<w<1/2\) still allowed, and with no zero used inside the tail.

### Width

In the cell, \(\delta\) is not free. Step six sets

\[
\delta=\frac{2\pi}{\log(T/2\pi)}.
\]

The envelope comparison of [the upper bound](SIPR_Vol3_upper_bound.md) then lets \(\delta\to 0^+\) at fixed \(w\). Coupling \(\delta\) to \(\gamma\) is the separate check already written above. It moves the saddle. It does not remove the zeros from \(E(x)\).

### Majorant constant

The triangle bound on \(F_{\mathrm{near}}[h]\), from \(\psi(x)\le Cx\) and integration by parts, is

\[
M(\delta)=\delta^{-1}\exp\bigl(1/(8\delta^2)\bigr).
\]

The saddle sits at \(u=1/(2\delta^2)\). The exponent on the majorant is \(1/8\), not \(1/2\). The ratio against the atom is

\[
\frac{M(\delta)}{A(w)}=\exp\Bigl(\frac{1-4w^2}{8\delta^2}\Bigr).
\]

For \(0<w<1/2\) this is greater than 1. A bound that keeps an uncancelled \(\exp(c/\delta^2)\) with \(c>w^2/2\) is looser than the atom. Replacing \(\cos(\gamma\log n)\) by 1 is how that leftover is produced. Phase cancellation is required, and it is not supplied by the absolute majorant.

This section pins the names. It does not prove the inequality.

## Open line gap (15 December 2026)

Fixed width \(w\in(0,1/2)\), then \(T\to\infty\). Not uniform down to \(w=0\). Not a close.

Setup. \(\delta=2\pi/\log(T/2\pi)\), so \(T\to\infty\) is \(\delta\to 0^+\). The kernel is

\[
h(t)=\frac{1}{\delta\sqrt{2\pi}}\exp\Bigl(-\frac{(t-\gamma)^2}{2\delta^2}\Bigr),\qquad
h(\gamma)=\frac{1}{\delta\sqrt{2\pi}}.
\]

The prime-side weight, across the Gaussian support out to \(n\approx\exp(3/\delta)\), is

\[
\Lambda(n)\,n^{-1/2}\,n^{-i\gamma}\exp\bigl(-\tfrac12\delta^2(\log n)^2\bigr).
\]

That support is not the truncated regime \(\log n\le c/\delta\).

Atom against the triangle. The off-line pair is

\[
A(w)=2h(\gamma)\exp\bigl(w^2/(2\delta^2)\bigr)
=\frac{2}{\delta\sqrt{2\pi}}\exp\bigl(w^2/(2\delta^2)\bigr).
\]

Dropping \(n^{-i\gamma}\) and summing the envelope gives \(M(\delta)=\delta^{-1}\exp(1/(8\delta^2))\). Against the target scale,

\[
\frac{M(\delta)}{\delta^{-1}\exp(w^2/(2\delta^2))}
=\exp\Bigl(\frac{1-4w^2}{8\delta^2}\Bigr)>1
\quad\text{for }0<w<1/2.
\]

The constant \(2/\sqrt{2\pi}\) in \(A(w)\) does not change the exponent.

Unproved step. For each fixed \(w\in(0,1/2)\), as \(T\to\infty\), at every height \(\gamma\), with a zero of that width still allowed and with no zero used in the tail:

\[
\bigl|F_{\mathrm{near}}[h]+L[h]\bigr|
=o\Bigl(\delta^{-1}\exp\bigl(w^2/(2\delta^2)\bigr)\Bigr).
\]

What would have to supply it is oscillatory cancellation inside \(F_{\mathrm{near}}[h]\), or a pairing of that sum with \(L[h]\) (on-line zeros against \(h\), minus the smooth clock on the cell). Neither is written.

What does not supply it. The closed five-cycle \(\sum D\equiv 0\), the duplex cancellation \(\lVert W_{--}\rVert_F=0\), the continuous face sum \(H_{\mathrm{left}}(T)+H_{\mathrm{right}}(T)=0\), the weight \(w_\varphi\approx 0.618\), the WEP laboratory envelope, the NTK floor on held tokens, and a coupling \(\delta=\delta(\gamma)\). The 21 November first-moment evaluation used a compact seat. v6.00 marked that seat inadmissible. It is not restored here.

The four regime closures stand. Theorem 20 of v6.00 remains an equivalence. This entry names the gap. The signed bound that closes it is now supplied by Alpöge’s theorem. This ledger does not derive that bound.
