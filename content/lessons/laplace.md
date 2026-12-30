## The story

::: story The translator
You must solve a problem written in a language you find very hard. A friend says: "Let me translate it into an easy language. Solve it there. Then I will translate your answer back."

Differential equations are the hard language. They describe every circuit with a capacitor or a coil. The easy language is **algebra**, only adding and multiplying. The **Laplace transform** is the friend. In its language, "differentiate" becomes "multiply by $s$", and "integrate" becomes "divide by $s$".
:::

## Definition

$$F(s)=\int_0^\infty f(t)\,e^{-st}\,dt\qquad s=\sigma+j\omega$$

You will almost never do this integral. You will use a small table.

## The table to learn

| $f(t)$, for $t\ge0$ | $F(s)$ |
|---|---|
| $\delta(t)$ impulse | $1$ |
| $u(t)$ step | $\dfrac1s$ |
| $t$ ramp | $\dfrac1{s^2}$ |
| $t^n$ | $\dfrac{n!}{s^{n+1}}$ |
| $e^{-at}$ | $\dfrac1{s+a}$ |
| $te^{-at}$ | $\dfrac1{(s+a)^2}$ |
| $\sin\omega t$ | $\dfrac{\omega}{s^2+\omega^2}$ |
| $\cos\omega t$ | $\dfrac{s}{s^2+\omega^2}$ |
| $e^{-at}\sin\omega t$ | $\dfrac{\omega}{(s+a)^2+\omega^2}$ |
| $e^{-at}\cos\omega t$ | $\dfrac{s+a}{(s+a)^2+\omega^2}$ |

Memory trick: **c**osine has $s$ on top; sine has only the number $\omega$ on top.

## The properties

| Property | Time | s |
|---|---|---|
| Linear | $af+bg$ | $aF+bG$ |
| Derivative | $f'(t)$ | $sF(s)-f(0)$ |
| Second derivative | $f''(t)$ | $s^2F-sf(0)-f'(0)$ |
| Integral | $\int_0^tf\,dt$ | $F(s)/s$ |
| Time delay | $f(t-T)u(t-T)$ | $e^{-sT}F(s)$ |
| Multiply by $e^{-at}$ | $e^{-at}f(t)$ | $F(s+a)$ |
| Multiply by $t$ | $tf(t)$ | $-\dfrac{dF}{ds}$ |
| Time scaling | $f(at)$ | $\frac1aF(\frac sa)$ |
| Convolution | $f*g$ | $F(s)G(s)$ |

Periodic signal of period $T$: $F(s)=\dfrac{F_1(s)}{1-e^{-sT}}$, where $F_1$ is the transform of the first cycle.

## First and last value without going back

$$\text{Initial: }f(0^+)=\lim_{s\to\infty}sF(s)\qquad\text{Final: }f(\infty)=\lim_{s\to0}sF(s)$$

**Warning.** The final value theorem works only if the signal **settles**. All poles of $sF(s)$ must be in the **left half plane**. For $\sin\omega t$ or $e^{+at}$ it gives a wrong answer.

::: example first and last value
**Question.** $F(s)=\dfrac{10}{s(s+2)}$. Find $f(0)$ and $f(\infty)$.

$sF(s)=\dfrac{10}{s+2}$. As $s\to\infty$: $f(0)=\mathbf0$. As $s\to0$: $f(\infty)=\mathbf5$.
:::

## Going back: partial fractions

Break the fraction into pieces that are in the table.

**Simple poles: the cover-up rule.** To find the number over $(s+a)$, cover that factor and put $s=-a$ in the rest.

::: example cover-up
**Question.** Invert $\dfrac{s+3}{(s+1)(s+2)}$.

**Step 1.** Write $\dfrac A{s+1}+\dfrac B{s+2}$.

**Step 2.** Cover $(s+1)$, put $s=-1$: $A=\dfrac{2}{1}=2$.

**Step 3.** Cover $(s+2)$, put $s=-2$: $B=\dfrac{1}{-1}=-1$.

**Step 4.** $f(t)=\mathbf{2e^{-t}-e^{-2t}}$.

**Check.** $f(0)=1$, and $\lim sF(s)=1$. Good.
:::

**Complex poles:** complete the square. $\dfrac{5}{s^2+2s+5}=\dfrac{5}{(s+1)^2+2^2}$ gives $2.5\,e^{-t}\sin2t$.

**If the top has the same or higher power than the bottom,** divide first. A constant left over becomes an impulse.

## Region of convergence (ROC)

The integral exists only for some values of $s$. For $e^{-at}u(t)$ the ROC is Re$(s)>-a$. The signal $-e^{-at}u(-t)$ has the **same** $F(s)$, but its ROC is Re$(s)<-a$. So $F(s)$ alone is not enough; you also need the ROC.

- Right-sided signal: ROC to the **right** of the last pole.
- Left-sided: to the **left** of the first pole.
- Two-sided: a **strip**.
- ROC never contains a pole.
- System is **stable** if the ROC contains the $j\omega$ axis.

## Circuits in the s-domain

| Part | s-domain | Start condition |
|---|---|---|
| R | $R$ | none |
| L | $sL$ | voltage source $Li(0)$ in series |
| C | $\dfrac1{sC}$ | voltage source $v(0)/s$ in series |

Then use Ohm's law, dividers, mesh and nodal exactly as for resistors.

::: example RC charging in three lines
A step of $V$ drives R and C in series. $V_C=\dfrac Vs\cdot\dfrac{1/sC}{R+1/sC}=\dfrac{V}{s(1+sRC)}$. Partial fractions: $\dfrac Vs-\dfrac V{s+1/RC}$. So $v_C=V(1-e^{-t/RC})$.
:::

::: check Can Laplace handle a circuit with a switch at t = 0 better than phasors can?
**Yes.** Phasors give only the steady state for sine waves. Laplace gives the transient and the steady state together, with initial conditions.
:::

::: exam
Partial fractions with a quick check, the two value theorems and when the final one fails, matching pairs with their ROC.
:::

::: mistake
- **Using the final value theorem on a sine.** It never settles.
- **Forgetting $-f(0)$** in the derivative.
- **Ignoring the ROC** when the signal is left-sided.
:::

::: summary
- $u\to1/s$, $e^{-at}\to1/(s+a)$, sine $\omega/(s^2+\omega^2)$, cosine $s/(s^2+\omega^2)$.
- Derivative: $sF-f(0)$. Delay: $e^{-sT}F$.
- $f(0)=\lim_{s\to\infty}sF$; $f(\infty)=\lim_{s\to0}sF$ if it settles.
- Cover-up rule for simple poles.
- L is $sL$, C is $1/sC$.
:::
