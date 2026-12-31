## The story

::: story The flip book
A film is not really smooth. It is a set of still pictures shown quickly, 24 in every second. Your computer sees the whole world in this way. It does not know the voltage at every moment. It knows only a list of numbers: 3, 5, 6, 4, 1...

Laplace works on smooth signals. For lists of numbers we need its cousin, the **z-transform**. Its one magic idea is this: **$z^{-1}$ means "the previous number"**. A digital filter in your phone is nothing more than "take this number, add half of the previous one", and the z-transform is the grammar of that language.
:::

## Definition

::: define z-transform
Definition: The z-transform changes a sequence of numbers into a function of the complex variable z, by multiplying each sample with a negative power of z and adding.
Explanation: $X(z)=\sum_{n=-\infty}^\infty x[n]z^{-n}$. It is for discrete signals what Laplace is for continuous ones, with $z=e^{sT}$.
Simple example: Each sample gets a number on its back, and $z^{-1}$ means "one place later".
Scientific example: $x=\{1,2,3\}$: $X=1+2z^{-1}+3z^{-2}$. And $a^nu[n]$ has $\dfrac z{z-a}$ for $|z|>|a|$.
:::

$$X(z)=\sum_{n=-\infty}^\infty x[n]z^{-n}$$

Read it as: write each number and hang a label $z^{-n}$ on it to say **when** it came.

::: example a short list
$x[n]=\{1,2,3\}$ starting at $n=0$: $X(z)=\mathbf{1+2z^{-1}+3z^{-2}}$. That is all.
:::

## The table to learn

| $x[n]$ | $X(z)$ | ROC |
|---|---|---|
| $\delta[n]$ | $1$ | all $z$ |
| $u[n]$ | $\dfrac{z}{z-1}$ | $\lvert z\rvert>1$ |
| $a^nu[n]$ | $\dfrac{z}{z-a}$ | $\lvert z\rvert>\lvert a\rvert$ |
| $-a^nu[-n-1]$ | $\dfrac{z}{z-a}$ | $\lvert z\rvert<\lvert a\rvert$ |
| $n\,a^nu[n]$ | $\dfrac{az}{(z-a)^2}$ | $\lvert z\rvert>\lvert a\rvert$ |
| $\cos\omega n\,u[n]$ | $\dfrac{z(z-\cos\omega)}{z^2-2z\cos\omega+1}$ | $\lvert z\rvert>1$ |

$\dfrac z{z-a}$ is the same as $\dfrac1{1-az^{-1}}$. Books use both.

Where does it come from? $1+az^{-1}+a^2z^{-2}+\dots$ is a geometric series. Its sum is $\dfrac1{1-az^{-1}}$ if $|az^{-1}|<1$, which means $|z|>|a|$. So the ROC is not an extra fact; it is the condition for the sum to exist.

## Properties

| Property | List | z |
|---|---|---|
| Delay by $k$ | $x[n-k]$ | $z^{-k}X(z)$ |
| Multiply by $a^n$ | $a^nx[n]$ | $X(z/a)$ |
| Turn round | $x[-n]$ | $X(1/z)$ |
| Multiply by $n$ | $nx[n]$ | $-z\dfrac{dX}{dz}$ |
| Convolution | $x*h$ | $X(z)H(z)$ |

**First value:** $x[0]=\lim_{z\to\infty}X(z)$.

**Last value:** $x[\infty]=\lim_{z\to1}(z-1)X(z)$, only if all poles of $(z-1)X(z)$ are inside the unit circle.

## The unit circle: from s to z

$$z=e^{sT}$$

{{fig:s-to-z}}

| s-plane | z-plane |
|---|---|
| left half | **inside** the unit circle |
| $j\omega$ axis | **on** the unit circle |
| right half | outside |
| origin $s=0$ | $z=1$ |

Put $z=e^{j\omega}$ and you get the DTFT: the Fourier transform is the z-transform **on the unit circle**.

## Stability and causality

::: define Stability and causality of a discrete system
Definition: A discrete system is stable if every bounded input gives a bounded output. It is causal if the output depends only on present and past inputs.
Explanation: Stable: the ROC contains the **unit circle**. Causal and stable: **all poles inside** the unit circle.
Simple example: A bell that rings out is stable. One that knows tomorrow's stroke is not causal.
Scientific example: $H=\dfrac z{z-0.8}$: pole at 0.8, stable. $\dfrac z{z-1.2}$, causal: unstable.
:::

- **Causal** (does not use the future): $h[n]=0$ for $n<0$; the ROC is **outside** the outermost pole.
- **Stable:** the ROC **contains the unit circle**, which means $\sum|h[n]|<\infty$.
- **Causal and stable:** all poles are **inside** the unit circle.

::: example is it stable?
**Question.** A causal system has $H(z)=\dfrac{z}{z^2-0.7z+0.1}$. Is it stable?

**Step 1.** Factor: $(z-0.5)(z-0.2)$.

**Step 2.** Poles at 0.5 and 0.2. Both are smaller than 1.

**Answer.** **Stable.**
:::

## Going back

**1. Partial fractions.** Expand $X(z)/z$ (not $X(z)$), then multiply by $z$.

::: example inverse
**Question.** Invert $X(z)=\dfrac{z}{(z-1)(z-0.5)}$, $|z|>1$.

**Step 1.** *Divide by z.* $\dfrac Xz=\dfrac1{(z-1)(z-0.5)}$.

**Step 2.** *Cover $(z-1)$, put $z=1$.* $\dfrac1{1-0.5}=2$.

**Step 3.** *Cover $(z-0.5)$, put $z=0.5$.* $\dfrac1{0.5-1}=-2$.

**Step 4.** *Multiply by z again.* $X=\dfrac{2z}{z-1}-\dfrac{2z}{z-0.5}$.

**Step 5.** *Table:* $\dfrac z{z-a}$ belongs to $a^n$. So $x[n]=\mathbf{2(1-0.5^n)u[n]}$.

**Check.** $x[0]=2(1-1)=0$. Right, because the bottom has the higher power.
:::

**2. Long division:** gives the numbers one by one.
**3. Residues.**

## Difference equations and filters

$y[n]=0.5y[n-1]+x[n]$. Each delay becomes $z^{-1}$: $Y=0.5z^{-1}Y+X$, so $H(z)=\dfrac YX=\dfrac1{1-0.5z^{-1}}$.

| | FIR | IIR |
|---|---|---|
| Uses old outputs | no | yes |
| Impulse response | ends | never ends |
| Poles | only at $z=0$ | anywhere |
| Stability | always stable | must be checked |
| Exact linear phase | easy | not possible (causal) |
| Order for the same sharpness | high | low |
| Designed by | windows, frequency sampling | impulse invariance, **bilinear** transformation |

**Bilinear transformation:** $s=\dfrac2T\cdot\dfrac{z-1}{z+1}$. It has no aliasing but bends the frequency scale (**warping**): $\Omega=\frac2T\tan\frac\omega2$. We correct it first (**pre-warping**).

**Sampling theorem:** $f_s\ge2f_m$, or the spectra overlap (**aliasing**).

::: recall circular shift and circular convolution
In a DFT, lists behave as if written round a circle. $x((n-2))_4$ of {1,2,3,4} is {3,4,1,2}. Circular convolution equals normal (linear) convolution if you add zeros up to length $N_1+N_2-1$.
:::

::: check The impulse response of a filter is {1, 2, 1}. Is it FIR or IIR, and is it stable?
**Step 1.** *FIR or IIR?* The list ends after 3 values: finite → **FIR**.

**Step 2.** *Stable?* The sum $1+2+1=4$ is finite. A FIR filter is **always** stable.

**Step 3.** *Transfer function.* $H(z)=1+2z^{-1}+z^{-2}=(1+z^{-1})^2$: two zeros at $z=-1$, poles only at 0.

**Step 4.** *Phase.* 1, 2, 1 is symmetric: **linear phase**.

**Remember.** Gain at DC ($z=1$): 4. At half the sampling rate ($z=-1$): 0. So it is a **low pass**.
:::

## The method, slowly

1. **Remember what $z^{-1}$ means:** "the number before this one". Every question becomes easier with this sentence.
2. **From a rule to $H(z)$:** write $Y$ for $y[n]$, $z^{-1}Y$ for $y[n-1]$, and the same for $x$. Then solve for $Y/X$.
3. **Poles:** find where the bottom is zero. Compare each $|z|$ with 1.
4. **Back to the list:** divide $X(z)$ by $z$, use the cover-up rule, multiply by $z$ again.
5. **Check the first two numbers** by hand.

## More solved examples

::: try run a filter by hand
$y[n]=0.5\,y[n-1]+x[n]$. Find the output for an impulse, and for a step.
---
**Impulse** (x = 1, 0, 0, 0...): $y[0]=1$. $\;y[1]=0.5\times1=0.5$. $\;y[2]=0.25$. So $h[n]=\mathbf{0.5^n}$.

**Step** (x = 1, 1, 1...): $y[0]=1$. $\;y[1]=0.5+1=1.5$. $\;y[2]=0.75+1=1.75$. It creeps towards **2**.

**Check with z.** $H(z)=\dfrac1{1-0.5z^{-1}}$. For a constant input put $z=1$: $H(1)=1/0.5=2$. Good.
:::

::: try two poles
Invert $X(z)=\dfrac{z}{(z-0.5)(z-0.2)}$, $|z|>0.5$.
---
**Step 1.** Divide by $z$: $\dfrac Xz=\dfrac1{(z-0.5)(z-0.2)}$.

**Step 2.** Cover-up: at $z=0.5$ we get $1/0.3=3.33$. At $z=0.2$ we get $1/(-0.3)=-3.33$.

**Step 3.** Multiply by $z$: $X=\dfrac{3.33z}{z-0.5}-\dfrac{3.33z}{z-0.2}$.

**Answer.** $x[n]=\mathbf{3.33\,(0.5^n-0.2^n)u[n]}$.

**Check.** $x[0]=0$ and $x[1]=3.33\times0.3=1$.
:::

::: try convolution by multiplying
Find $\{1,2\}*\{1,1,1\}$.
---
**Step 1.** Write them as polynomials: $(1+2z^{-1})$ and $(1+z^{-1}+z^{-2})$.

**Step 2.** Multiply. First by 1: $1+z^{-1}+z^{-2}$. Then by $2z^{-1}$: $2z^{-1}+2z^{-2}+2z^{-3}$.

**Step 3.** Add: $1+3z^{-1}+3z^{-2}+2z^{-3}$.

**Answer.** $\mathbf{\{1,3,3,2\}}$. Check: sums $3\times3=9$ and $1+3+3+2=9$.
:::

::: try complex poles
Is the causal system with the bottom $z^2-z+0.5$ stable?
---
**Step 1.** Roots: $z=\dfrac{1\pm\sqrt{1-2}}2=0.5\pm j0.5$.

**Step 2.** Distance from the centre: $\sqrt{0.5^2+0.5^2}=0.707$.

**Step 3.** Is it smaller than 1? Yes. So the system is **stable**. Because the poles are complex, the output swings while it dies away.

**Quick way:** for two complex poles, $|z|^2$ is the last number: $\sqrt{0.5}=0.707$.
:::

::: try the last value
$X(z)=\dfrac{z}{(z-1)(z-0.6)}$. Where does $x[n]$ settle?
---
**Step 1.** Take $(z-1)$ away: $(z-1)X=\dfrac z{z-0.6}$.

**Step 2.** The other pole, 0.6, is inside the circle. So we may use the theorem.

**Step 3.** Put $z=1$: $1/0.4=\mathbf{2.5}$.
:::

## Also asked in the exam

**Region of convergence:**

| Signal | ROC |
|---|---|
| right-sided $a^nu[n]$ | outside: $\lvert z\rvert>\lvert a\rvert$ |
| left-sided $-a^nu[-n-1]$ | inside: $\lvert z\rvert<\lvert a\rvert$ |
| two-sided | a ring |
| finite length | everywhere, except perhaps 0 or ∞ |

**Linear-phase FIR filters:** type I: symmetric, odd length. II: symmetric, even length (no high pass). III: antisymmetric, odd length (no low pass, no high pass). IV: antisymmetric, even length (no low pass).

**Sampling an exponential:** $e^{-at}$ gives $\dfrac{z}{z-e^{-aT}}$. For $e^{-t}$ at 10 Hz the pole is at 0.905.

**A difference equation:** x(k+2) + 3x(k+1) + 2x(k) = 0 has the roots −1 and −2, so $x(k)=A(-1)^k+B(-2)^k$.

::: exam
ROC and stability by assertion-reason, s to z mapping, FIR or IIR methods, circular shift.
:::

::: shortcut
- **Final value:** $\lim_{z\to1}(1-z^{-1})X(z)$.
- **Causal → ROC outside. Anti-causal → inside. Two-sided → ring.**
- **Causal stable = all poles inside the unit circle.** Look only at the sizes.
- **Divide long:** the first terms of the sequence come directly from the division.
:::

::: mistake
- **"Stable means poles in the left half."** That is for $s$. For $z$ it is inside the unit circle.
- **Expanding $X(z)$ directly.** Expand $X(z)/z$.
- **"The window method gives IIR."** It gives FIR.
:::

::: summary
- $a^nu[n]\to z/(z-a)$, $|z|>|a|$. $\delta\to1$. Delay $\to z^{-k}$.
- $z=e^{sT}$: left half ↔ inside the circle.
- Stable: ROC contains $|z|=1$. Causal and stable: poles inside.
- FIR: always stable, linear phase, windows. IIR: bilinear, impulse invariance.
- $x[0]=\lim_{z\to\infty}X$, $x[\infty]=\lim_{z\to1}(z-1)X$.
:::
