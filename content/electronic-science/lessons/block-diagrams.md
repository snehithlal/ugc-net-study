## The story

::: story The toaster and the cook
A toaster toasts for two minutes. If the bread is thin, it burns; if it is frozen, it stays white. The toaster **never looks**. It is an **open loop**.

A cook making the same toast looks at the colour, and turns the flame up or down. She compares *what is* with *what should be* and corrects. She is a **closed loop**. In 1788 James Watt fixed two spinning balls to his steam engine. When the engine ran too fast, the balls flew outwards and closed the steam valve a little; too slow, and they fell and opened it. The engine controlled **itself**. From that day machines began to look at their own work.
:::

## Open or closed?

| | Open loop | Closed loop (feedback) |
|---|---|---|
| Output is checked | no | **yes** |
| Accuracy | poor when things change | good |
| Cost, parts | simple, cheap | complex |
| Stability | no problem | **can become unstable** |
| Gain | large | smaller |
| Examples | toaster, timer traffic light, washing machine | AC, cruise control, the human body |

## Transfer function

$$T(s)=\frac{\text{Laplace of the output}}{\text{Laplace of the input}}\Big|_{\text{initial conditions zero}}$$

Only for **linear, time-invariant** systems. It does not depend on the input. It is the Laplace transform of the **impulse response**.

**The closed loop formula:**

{{fig:feedback}}

$$T=\frac{G}{1+GH}\ \text{(negative feedback)}\qquad\frac G{1-GH}\ \text{(positive)}$$

$GH$ = loop gain; $1+GH=0$ = **characteristic equation**.

*Why?* $E=R-HC$ and $C=GE$ → $C(1+GH)=GR$.

::: example closed loop
**Question.** $G=\dfrac{10}{s+2}$, $H=1$. Find T.

$\dfrac{10/(s+2)}{1+10/(s+2)}=\dfrac{\mathbf{10}}{\mathbf{s+12}}$. The time constant fell from 0.5 s to 0.083 s: feedback made it faster.
:::

**What feedback does:** gain ÷$(1+GH)$, **sensitivity** ÷$(1+GH)$, disturbances and distortion less, bandwidth more.

**Sensitivity** $S^T_G=\dfrac{\partial T/T}{\partial G/G}$: open loop **1**; closed loop $\dfrac1{1+GH}$ to G, but nearly **−1** to H. So H must be accurate.

## Block diagram rules

- **In series:** multiply. **In parallel:** add. **Loop:** $G/(1\pm GH)$.
- **Take-off point** moved to **after** a block G: put $1/G$ in its branch. Moved to **before**: put $G$.
- **Summing point** moved to **after** a block G: put $G$ in the other input. Moved to **before**: put $1/G$.

## Signal flow graph and Mason's rule

{{fig:sfg}}

Nodes are signals, arrows are gains.

- **Forward path:** from input to output without passing a node twice.
- **Loop:** returns to its start.
- **Non-touching loops:** no common node.

$$T=\frac{\sum P_k\Delta_k}\Delta$$

$$\Delta=1-(\text{all loops})+(\text{products of 2 non-touching loops})-(\text{3 …})$$

$\Delta_k$ = Δ using only loops that **do not touch** path $k$.

::: example Mason
**Question.** Path $G_1G_2G_3$. Loops $-G_1H_1$ and $-G_3H_3$ that do not touch each other. Find T.

**Step 1.** $\Delta=1+G_1H_1+G_3H_3+G_1H_1G_3H_3$.

**Step 2.** Both loops touch the path: $\Delta_1=1$.

**Step 3.** $T=\dfrac{G_1G_2G_3}{1+G_1H_1+G_3H_3+G_1G_3H_1H_3}$.
:::

## Time response

**First order** $\dfrac K{1+s\tau}$: 63% at τ, 98% at 4τ.

**Second order** $\dfrac{\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2}$:

| ζ | Behaviour |
|---|---|
| 0 | swings for ever |
| 0 to 1 | **underdamped**: overshoot |
| 1 | **critically damped**: fastest without overshoot |
| > 1 | overdamped: slow |

{{fig:second-order}}

$$\omega_d=\omega_n\sqrt{1-\zeta^2}\qquad t_p=\frac\pi{\omega_d}\qquad M_p=e^{-\pi\zeta/\sqrt{1-\zeta^2}}\qquad t_s=\frac4{\zeta\omega_n}\ (2\%)$$

::: example second order
**Question.** $\dfrac{25}{s^2+6s+25}$. Find $\omega_n$, ζ and $M_p$.

$\omega_n=\mathbf5$. $2\zeta\times5=6$, so $\zeta=\mathbf{0.6}$. $M_p=e^{-\pi\times0.75}=\mathbf{9.5\%}$.
:::

::: check A traffic light changes every 60 seconds, whatever the traffic. Open or closed loop?
**Open loop.** If a camera counted the cars, it would be closed.
:::

## Also asked in the exam

**Signal flow graph:** signals go only with the arrow. A node adds the signals that *enter* and sends the sum into the branches that *leave*.

::: exam
Closed loop T, Mason with two loops, comparison of ζ with 1, open or closed loop examples.
:::

::: mistake
- **Wrong sign:** negative feedback gives **+** in $1+GH$.
- **Forgetting the product** of non-touching loops.
- **Taking initial conditions** into a transfer function. They are zero.
:::

::: summary
- $T=G/(1+GH)$; characteristic equation $1+GH=0$.
- Feedback: less gain, less sensitivity, more bandwidth, risk of instability.
- Mason: $\sum P_k\Delta_k/\Delta$.
- ζ < 1 overshoot; ζ = 1 critical.
- $t_s=4/\zeta\omega_n$, $t_p=\pi/\omega_d$.
:::
