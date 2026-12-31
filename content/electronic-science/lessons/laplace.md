## The story

::: story The translator
You must solve a problem written in a language you find very hard. A friend says: "Let me translate it into an easy language. Solve it there. Then I will translate your answer back."

Differential equations are the hard language. They describe every circuit with a capacitor or a coil. The easy language is **algebra**, only adding and multiplying. The **Laplace transform** is the friend. In its language, "differentiate" becomes "multiply by $s$", and "integrate" becomes "divide by $s$".
:::

## Definition

::: define Laplace transform
Definition: The Laplace transform changes a function of time into a function of the complex frequency s by multiplying it with a decaying exponential and integrating from zero to infinity.
Explanation: $F(s)=\displaystyle\int_0^\infty f(t)e^{-st}dt$ with $s=\sigma+j\omega$. Differential equations become algebraic ones, and initial conditions are included.
Simple example: Like logarithms: a hard multiplication becomes an easy addition, then you go back.
Scientific example: $f(t)=e^{-2t}u(t)$: $F(s)=\dfrac1{s+2}$ for $\sigma>-2$.
:::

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

::: define Initial and final value theorem
Definition: The initial value theorem gives the value of a function at time zero, and the final value theorem gives its value at infinite time, both directly from its transform.
Explanation: $f(0^+)=\lim_{s\to\infty}sF(s)$ and $f(\infty)=\lim_{s\to0}sF(s)$. The final value theorem holds only if all poles of $sF(s)$ lie in the **left** half plane.
Simple example: The first and last page of a book, without reading it.
Scientific example: $F=\dfrac1{s^2+1}$ (a sine): the formula says 0, but a sine has **no** final value. The poles $\pm j$ forbid it.
:::

$$\text{Initial: }f(0^+)=\lim_{s\to\infty}sF(s)\qquad\text{Final: }f(\infty)=\lim_{s\to0}sF(s)$$

**Warning.** The final value theorem works only if the signal **settles**. All poles of $sF(s)$ must be in the **left half plane**. For $\sin\omega t$ or $e^{+at}$ it gives a wrong answer.

::: example first and last value
**Question.** $F(s)=\dfrac{10}{s(s+2)}$. Find $f(0)$ and $f(\infty)$.

**Step 1.** *First multiply by s.* $sF(s)=\dfrac{10s}{s(s+2)}=\dfrac{10}{s+2}$.

**Step 2.** *Start ($t=0$): let s become very large.* $\dfrac{10}{\text{very large}}=0$. So $f(0)=\mathbf0$.

**Step 3.** *End ($t=\infty$): put $s=0$.* $\dfrac{10}{0+2}=5$. So $f(\infty)=\mathbf5$.

**Remember.** Start and end are turned round: $t\to0$ belongs to $s\to\infty$.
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

::: define Region of convergence
Definition: The region of convergence (ROC) is the set of values of s for which the integral of the transform converges to a finite value.
Explanation: It never contains a pole. Right-sided signal: ROC to the right of the rightmost pole. A system is **stable** if the ROC contains the $j\omega$ axis.
Simple example: The area in which the radio station can be heard.
Scientific example: $e^{-2t}u(t)$ and $-e^{-2t}u(-t)$ have the same $\dfrac1{s+2}$, but the ROC is $\sigma>-2$ and $\sigma<-2$.
:::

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
**Question.** A step of $V$ volts drives R and C in series. Find $v_C(t)$.

**Step 1.** *Change the parts.* Source $\dfrac Vs$, resistor $R$, capacitor $\dfrac1{sC}$.

**Step 2.** *Voltage divider.* $V_C=\dfrac Vs\cdot\dfrac{1/sC}{R+1/sC}$.

**Step 3.** *Multiply top and bottom by $sC$.* $V_C=\dfrac V{s(1+sRC)}$.

**Step 4.** *Split it.* $V_C=\dfrac Vs-\dfrac V{s+1/RC}$.

**Step 5.** *Back to time, with the table.* $v_C=\mathbf{V(1-e^{-t/RC})}$.

**Check.** At $t=0$: 0. At the end: V. Right.
:::

::: check Can Laplace handle a circuit with a switch at t = 0 better than phasors can?
**Idea.** Compare what each method can do.

- **Phasors:** only sine waves of one frequency, only the steady state.
- **Laplace:** any input, transient **and** steady state, and the starting values $v_C(0^-)$ and $i_L(0^-)$ are put in directly.

**Answer.** **Yes**, Laplace.

**Remember.** Put $s=j\omega$ into the Laplace result and you get the phasor result: phasors are a special case.
:::

## The method, slowly

Most Laplace questions follow the same five steps.

1. **Change every part into the $s$ language.** R stays R, L becomes $sL$, C becomes $1/sC$, a step of $V$ volts becomes $V/s$.
2. **Solve it with simple algebra.** Use a divider or $V=IR$, as if everything were a resistor.
3. **Look at the bottom of the fraction.** Its roots are the poles. They tell you which shapes will come: a real root gives $e^{-at}$, a pair of complex roots gives a sine or cosine that dies away.
4. **Break the fraction into small pieces** that stand in the table.
5. **Go back and check.** Put $t=0$ and $t\to\infty$ in your answer. Do they make sense in the real circuit?

**Which pieces do I write?**

| Bottom has | Write |
|---|---|
| $(s+a)$ | $\dfrac A{s+a}$ |
| $(s+a)^2$ | $\dfrac A{s+a}+\dfrac B{(s+a)^2}$ |
| $s^2+bs+c$ with no real roots | complete the square, then sine and cosine |

## More solved examples

::: try a coil and a resistor
A 12 V step is connected to 4 Ω and 2 H in series. The coil is empty at the start. Find $i(t)$.
---
**Step 1.** In the $s$ language: source $12/s$, resistor 4, coil $2s$.

**Step 2.** $I=\dfrac{12/s}{4+2s}=\dfrac{12}{s(2s+4)}=\dfrac{6}{s(s+2)}$. (We divided top and bottom by 2.)

**Step 3.** The poles are $0$ and $-2$. So we expect a constant and an $e^{-2t}$.

**Step 4.** $\dfrac6{s(s+2)}=\dfrac As+\dfrac B{s+2}$. Cover $s$, put $s=0$: $A=6/2=3$. Cover $(s+2)$, put $s=-2$: $B=6/(-2)=-3$.

**Answer.** $i(t)=\mathbf{3(1-e^{-2t})\ A}$.

**Check.** At $t=0$ the current is 0, because a coil does not allow a jump. At the end it is 3 A, which is $12/4$. Good.
:::

::: try the same factor twice
Invert $F(s)=\dfrac{1}{s(s+2)^2}$.
---
**Step 1.** A repeated factor needs two pieces: $\dfrac As+\dfrac B{s+2}+\dfrac C{(s+2)^2}$.

**Step 2.** Cover $s$, put $s=0$: $A=1/4$.

**Step 3.** Cover $(s+2)^2$, put $s=-2$: $C=1/(-2)=-1/2$.

**Step 4.** $B$ cannot be found by covering. Look at the $s^2$ terms: on the left there are none, on the right $A+B$. So $B=-A=-1/4$.

**Answer.** $f(t)=\mathbf{\tfrac14-\tfrac14e^{-2t}-\tfrac12te^{-2t}}$.

**Check.** $f(0)=\frac14-\frac14=0$. And $\lim_{s\to\infty}sF(s)=0$. Good.
:::

::: try complex roots
Invert $F(s)=\dfrac{s+5}{s^2+4s+13}$.
---
**Step 1.** Has the bottom real roots? $4^2-4\times13=-36$. Negative, so no.

**Step 2.** Complete the square: half of 4 is 2, and $2^2=4$. So $s^2+4s+13=(s+2)^2+9=(s+2)^2+3^2$.

**Step 3.** The table needs $(s+2)$ on top for the cosine and 3 on top for the sine. Write $s+5=(s+2)+3$.

**Step 4.** $F=\dfrac{s+2}{(s+2)^2+3^2}+\dfrac{3}{(s+2)^2+3^2}$.

**Answer.** $f(t)=\mathbf{e^{-2t}(\cos3t+\sin3t)}$.
:::

::: try a differential equation
Solve $y''+3y'+2y=0$ with $y(0)=1$ and $y'(0)=0$.
---
**Step 1.** Change each term. $y''\to s^2Y-s\cdot1-0$. $\;y'\to sY-1$.

**Step 2.** Put them in: $(s^2Y-s)+3(sY-1)+2Y=0$.

**Step 3.** Collect $Y$: $Y(s^2+3s+2)=s+3$.

**Step 4.** $Y=\dfrac{s+3}{(s+1)(s+2)}$. By the cover-up rule: $A=\dfrac{2}{1}=2$ and $B=\dfrac{1}{-1}=-1$.

**Answer.** $y=\mathbf{2e^{-t}-e^{-2t}}$. Check: $y(0)=2-1=1$. Good.
:::

::: try a pulse
A pulse is 5 V high from $t=0$ to $t=2$ s and zero after that. Find its transform.
---
**Step 1.** Build it from two steps: switch on 5 V at $t=0$, then switch on −5 V at $t=2$.

**Step 2.** The first step is $5/s$. The second is delayed by 2, so it is $-\dfrac5se^{-2s}$.

**Answer.** $F(s)=\mathbf{\dfrac5s\left(1-e^{-2s}\right)}$.
:::

## Also asked in the exam

**Systems in a chain (cascade).** All linear → the whole is linear. All causal → causal. All time invariant → time invariant. But "all non-linear → non-linear" is **not** always true: the second one may undo the first (square, then root).

**The impulse $\delta(t-t_0)$** is zero everywhere except at $t=t_0$. There it is infinitely high, and its **area** is 1 (not its height).

::: exam
Partial fractions with a quick check, the two value theorems and when the final one fails, matching pairs with their ROC.
:::

::: shortcut
- **Final value:** set $s=0$ in $sF(s)$. First check the poles.
- **$\dfrac1{s+a}\to e^{-at}$, $\dfrac1{s^2}\to t$, $\dfrac\omega{s^2+\omega^2}\to\sin$, $\dfrac s{s^2+\omega^2}\to\cos$.**
- **$e^{-at}$ in time → replace $s$ by $s+a$. Delay $T$ → times $e^{-sT}$.**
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
