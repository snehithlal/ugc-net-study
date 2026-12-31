## The story

::: story The bridge that danced
On 7 November 1940 a steady wind of only 65 km/h blew on the new Tacoma Narrows bridge in America. The bridge began to twist, a little at first. Each swing made the wind push harder at just the right moment, and the next swing was **larger**. After an hour the road broke and fell into the water. (Everyone escaped except a dog named Tubby.)

A system that makes its own small error grow is **unstable**. The same can happen to an aeroplane, a power grid or an amplifier. In 1877 Edward Routh found a way to know it **in advance, with only simple arithmetic**. That is what you will learn now.
:::

## The big idea

::: define Stability
Definition: A system is stable if every bounded input produces a bounded output (BIBO).
Explanation: Linear systems: stable if **all poles lie in the left half** of the s-plane. Single poles on the $j\omega$ axis: **marginally** stable. Repeated poles there, or any on the right: unstable.
Simple example: A ball in a bowl, on a table, on top of a hill.
Scientific example: $\dfrac1{s^2+4}$: marginal, it swings for ever. $\dfrac1{s-1}$: unstable.
:::

::: idea
Put a ball in a bowl and push it. It rolls about and comes to rest. That is **stable**. Balance a ball on an upturned bowl and it rolls away. That is **unstable**. On a flat table it just stays wherever you leave it. That is **marginal**.

We want to know which one our system is, without solving hard equations. The **Routh-Hurwitz test** does this with simple arithmetic.
:::

::: recall poles and the characteristic equation
A closed loop with negative feedback has $T(s)=\dfrac{G}{1+GH}$. Setting the bottom to zero, $1+GH=0$, gives the **characteristic equation**. Its roots are the **poles**. Each pole $s=\sigma+j\omega$ adds a term like $e^{\sigma t}$ to the output, so the sign of $\sigma$ decides everything.
:::

## Where are the poles?

{{fig:stability-types}}

| Poles | Behaviour |
|---|---|
| All in the left half plane | **stable** |
| Any in the right half plane | **unstable** |
| Simple (not repeated) on the $j\omega$ axis, rest on the left | **marginally stable** |
| Repeated on the $j\omega$ axis | **unstable** |

**BIBO stable** means every bounded input gives a bounded output.

## A quick first check

For $a_ns^n+\dots+a_1s+a_0=0$ to be stable, all coefficients must be **present** and have the **same sign**.

If this fails, the system is not stable and you are done. If it passes, you still have to do the Routh test, except for first and second order, where this check is enough.

::: example quick rejection
**Rule.** For stability all coefficients must be there and have the same sign. This is necessary, but not yet enough.

**(a)** $s^3+2s^2-3s+4=0$ has a negative term. **Unstable.**

**(b)** $s^3+2s^2+4=0$ has no $s$ term. **Not stable.**

**Why?** If all roots are on the left, the product of factors like (s + 2) can only have positive terms.

**Shortcut.** Look at the signs before you begin a Routh table.
:::

## The Routh array

::: define Routh-Hurwitz criterion
Definition: Routh-Hurwitz criterion: the number of roots of the characteristic equation in the right half plane is equal to the number of sign changes in the first column of the Routh array.
Explanation: Stable: no sign change. It finds only **how many**, not where.
Simple example: A blood test: healthy or not, without operation.
Scientific example: $s^3+6s^2+11s+K$: stable for $0<K<66$.
:::

For $a_3s^3+a_2s^2+a_1s+a_0$:

| Row | | |
|---|---|---|
| $s^3$ | $a_3$ | $a_1$ |
| $s^2$ | $a_2$ | $a_0$ |
| $s^1$ | $\dfrac{a_2a_1-a_3a_0}{a_2}$ | 0 |
| $s^0$ | $a_0$ | |

**Rule: the number of sign changes in the first column equals the number of poles in the right half plane.**

::: example unstable cubic
$s^3+s^2+2s+8=0$.

First column: 1, 1, $(1\times2-1\times8)/1=-6$, 8.

Signs: +, +, −, +. That is **2 changes**, so 2 poles are on the right. **Unstable**, even though every coefficient is positive.
:::

**Shortcut for a cubic** (all coefficients positive): stable if

$$a_2a_1>a_3a_0$$

That is: **middle two multiplied > outer two multiplied**.

## Finding the range of gain K

::: example the classic exam question
**Question.** $G(s)=\dfrac{K}{s(s+2)(s+4)}$ with unity feedback. For which $K$ is it stable?

**Step 1.** $1+G=0$ gives $s(s+2)(s+4)+K=0$, so $s^3+6s^2+8s+K=0$.

**Step 2.** Inner product > outer product: $6\times8>K$.

**Step 3.** Also $K>0$. So $\mathbf{0<K<48}$.

**Step 4.** At $K=48$ it swings forever. The frequency comes from the $s^2$ row: $6s^2+48=0$, so $\omega=\sqrt8=\mathbf{2.83\ rad/s}$.
:::

## Two special cases

**Case 1: a zero in the first column, but not the whole row.** Replace it with a tiny positive number $\varepsilon$ and carry on. Then look at the signs.

**Case 2: a whole row of zeros.** Some roots are placed symmetrically, often on the $j\omega$ axis. Make an **auxiliary equation** from the row above, differentiate it, and use those numbers.

::: example a real exam question
**Question (November 2017).** $s^4+s^3+s^2+s+K=0$. When is it stable?

$s^4$ row: 1, 1, K. $s^3$ row: 1, 1. $s^2$ row: $(1-1)/1=0$ and K. Put $\varepsilon$ for the 0.

$s^1$ row: $(\varepsilon-K)/\varepsilon$, which is about $-K/\varepsilon$: a huge **negative** number when $K>0$. When $K<0$, the last row is negative. So it is **unstable for every K**.
:::

## Other stability tools

::: define Nyquist criterion
Definition: Nyquist criterion: the number of closed loop poles in the right half plane is Z = N + P, where N is the number of clockwise encirclements of the point −1 by the plot of the open loop, and P the number of its open loop poles there.
Explanation: Stable: $Z=0$. For $P=0$ the plot must not go round −1. **Root locus:** begins at the open loop poles ($K=0$), ends at the zeros ($K=\infty$).
Simple example: Did the dog run round the pole? Look at the rope.
Scientific example: The plot crosses the axis at −0.5: gain margin $\dfrac1{0.5}=2$ = 6 dB.
:::

- **Root locus:** the path of the closed-loop poles as $K$ goes from 0 to infinity. Branches start at open-loop **poles** and end at open-loop **zeros**.
- **Nyquist:** $N=Z-P$ (clockwise encirclements of $-1$). Stable when $Z=0$.
- **Gain margin:** how much more gain before instability, read where the phase is −180°.
- **Phase margin:** $180°+$ phase, read where the gain is 0 dB. For minimum-phase systems both margins must be positive.

Routh tells you **whether** a system is stable (absolute stability). It does not show directly how close to the edge you are.

## Steady-state error

::: define Steady state error
Definition: The steady state error is the difference between the desired and the actual output as time goes to infinity.
Explanation: $e_{ss}=\lim_{s\to0}\dfrac{sR(s)}{1+G(s)H(s)}$. The **type** is the number of poles at the origin. Step: $\dfrac1{1+K_p}$, ramp: $\dfrac1{K_v}$, parabola: $\dfrac1{K_a}$.
Simple example: A clock that always goes two minutes late.
Scientific example: Type 1: step error 0, ramp error finite, parabola error infinite.
:::

The **type** is the number of open-loop poles at $s=0$ (unity feedback).

| Input | Type 0 | Type 1 | Type 2 |
|---|---|---|---|
| Unit step | $1/(1+K_p)$ | 0 | 0 |
| Unit ramp | ∞ | $1/K_v$ | 0 |
| Unit parabola | ∞ | ∞ | $1/K_a$ |

Here $K_p=\lim G$, $K_v=\lim sG$, $K_a=\lim s^2G$ as $s\to0$. These hold only if the closed loop is **stable**.

::: example ramp error
**Question.** $G=\dfrac{25}{s(s+5)}$ with unity feedback and a ramp. Find the error that stays.

**Step 1.** *Formula.* $K_v=\lim_{s\to0}sG(s)$.

**Step 2.** *The s cancels.* $sG=\dfrac{25}{s+5}$.

**Step 3.** *Put $s=0$.* $K_v=\dfrac{25}5=5$.

**Step 4.** *Error.* $\dfrac1{K_v}=\dfrac15=\mathbf{0.2}$.
:::

## The method, slowly

1. **Write the characteristic equation.** With unity feedback it is simply *bottom of G + top of G = 0*.
2. **Look first.** Is a power missing? Is a sign different? Then it is not stable, stop.
3. **Second order:** all signs the same means stable. **Third order:** inner product > outer product.
4. **Fourth order or more:** build the table. Each new number is a small cross calculation:

$$\frac{(\text{left below})\times(\text{right above})-(\text{left above})\times(\text{right below})}{\text{left below}}$$

5. **Read only the first column** and count how often the sign **changes**.

## More solved examples

::: try a table for the fourth order
$s^4+2s^3+3s^2+4s+5=0$.
---
**Row 1:** 1, 3, 5. **Row 2:** 2, 4.

**Row 3:** $\dfrac{2\times3-1\times4}2=1$, and then 5.

**Row 4:** $\dfrac{1\times4-2\times5}1=-6$.

**Row 5:** 5.

**First column:** 1, 2, 1, −6, 5. The signs are +, +, +, −, +: **two changes**.

**Answer.** **Unstable**, with 2 poles on the right.
:::

::: try phase margin
$G(s)=\dfrac1{s(s+1)}$ with unity feedback. Find the phase margin.
---
**Step 1. Where is the size 1?** $\omega\sqrt{\omega^2+1}=1$. Square it: $\omega^4+\omega^2-1=0$, so $\omega^2=0.618$ and $\omega=0.786$ rad/s.

**Step 2. Phase there:** $-90°-\tan^{-1}(0.786)=-90°-38.2°=-128.2°$.

**Step 3.** Phase margin $=180°-128.2°=\mathbf{51.8°}$. Positive, so it is stable, and well damped.
:::

::: try the root locus in five lines
$G(s)=\dfrac K{s(s+2)(s+4)}$. Sketch it in words.
---
**1.** Three poles: 0, −2, −4. No zeros. So three branches, and all go to infinity.

**2.** On the real axis: between 0 and −2, and to the left of −4.

**3.** Asymptotes: angles $60°,180°,300°$. Centre: $(0-2-4)/3=-2$.

**4.** Break-away: $K=-(s^3+6s^2+8s)$. $dK/ds=0$ gives $3s^2+12s+8=0$, so $s=-0.85$. (The other root, −3.15, is not on the locus.)

**5.** It crosses the $j\omega$ axis at $\pm j2.83$ with $K=48$, as Routh told us.
:::

## Also asked in the exam

**Root locus: drawing rules**

- Number of loci = number of poles P (when P ≥ Z). They start at open-loop poles ($K=0$) and end at zeros ($K=\infty$).
- $P-Z$ loci go to infinity, along $P-Z$ **asymptotes**.
- Angles of the asymptotes: $\dfrac{(2q+1)180°}{P-Z}$, with $q=0,1,2...$
- **Centroid** (where the asymptotes meet) $=\dfrac{\text{sum of poles}-\text{sum of zeros}}{P-Z}$
- A point on the real axis is on the locus if the number of poles and zeros to its **right is odd**.
- **Break-away point:** solve $dK/ds=0$.
- **Angle of departure** from a complex pole $=180°-$ (angles from the other poles) $+$ (angles from the zeros).

*Example:* poles at $-1\pm j\sqrt3$ and a zero at $-2$. There are 2 loci and 1 asymptote. The centroid is $(-2+2)/1=0$. At the upper pole, the other pole is at 90° and the zero at 60°, so the angle of departure is $180-90+60=150°$.

**Practical damping:** ζ between about 0.28 and 0.7.

**Row of zeros in the Routh table:** use the auxiliary equation. $s^6+2s^5+8s^4+12s^3+20s^2+16s+16$ gives $s^4+6s^2+8=0$: roots ±j√2 and ±j2, so *limitedly (marginally) stable*.

**Routh works** only for polynomials with a finite number of terms. Dead time $e^{-sT}$ is not such a polynomial.

**Nyquist plot on the real axis:** far from −1: well damped. Near −1: oscillatory. On −1: marginal. Left of −1: unstable.

**Sensitivity to G:** closed loop $S=\dfrac{1}{1+GH}$, open loop S = 1.

::: shortcut
- **Cubic $as^3+bs^2+cs+d$:** stable if all positive and $bc>ad$.
- **A coefficient missing or negative → not stable.** Done in a second.
- **Limit case $bc=ad$:** $\omega=\sqrt{\dfrac db}$.
- **Root locus:** asymptotes $=P-Z$, centre $\dfrac{\sum p-\sum z}{P-Z}$.
:::

::: mistake
- **"All positive means stable."** True only up to second order.
- **Testing $G(s)$ instead of $1+G(s)H(s)$.**
- **Counting negative numbers** instead of sign **changes**.
- **Forgetting $K>0$** in the range.
- **Finding steady-state error of an unstable system.**
:::

::: summary
- Stable: every closed-loop pole on the left.
- Sign changes in the first column = poles on the right.
- Cubic: inner product > outer product.
- Row of zeros: use the auxiliary equation.
- Type 1 with a ramp: error $1/K_v$.
:::
