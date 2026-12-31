## The story

::: story The toaster and the cook
A toaster toasts for two minutes. If the bread is thin, it burns; if it is frozen, it stays white. The toaster **never looks**. It is an **open loop**.

A cook making the same toast looks at the colour, and turns the flame up or down. She compares *what is* with *what should be* and corrects. She is a **closed loop**. In 1788 James Watt fixed two spinning balls to his steam engine. When the engine ran too fast, the balls flew outwards and closed the steam valve a little; too slow, and they fell and opened it. The engine controlled **itself**. From that day machines began to look at their own work.
:::

## Open or closed?

::: define Open loop and closed loop system
Definition: In an open loop system the output has no effect on the control action. In a closed loop system the output is measured, compared with the desired value, and used to correct the input.
Explanation: Closed: accurate, less sensitive, but it may oscillate. $T=\dfrac G{1+GH}$.
Simple example: A toaster with a timer, and an air conditioner with a thermostat.
Scientific example: $G=100$, $H=1$: if G falls by 10%, T falls only by about 0.1%.
:::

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

**Step 1.** *Formula.* $T=\dfrac G{1+GH}$.

**Step 2.** *Put in.* $T=\dfrac{10/(s+2)}{1+10/(s+2)}$.

**Step 3.** *Multiply top and bottom by $(s+2)$.* $T=\dfrac{10}{s+2+10}=\mathbf{\dfrac{10}{s+12}}$.

**What does it mean?** The time constant was $\frac12=0.5$ s and is now $\frac1{12}=0.083$ s. Feedback made it faster.
:::

**What feedback does:** gain ÷$(1+GH)$, **sensitivity** ÷$(1+GH)$, disturbances and distortion less, bandwidth more.

**Sensitivity** $S^T_G=\dfrac{\partial T/T}{\partial G/G}$: open loop **1**; closed loop $\dfrac1{1+GH}$ to G, but nearly **−1** to H. So H must be accurate.

## Block diagram rules

- **In series:** multiply. **In parallel:** add. **Loop:** $G/(1\pm GH)$.
- **Take-off point** moved to **after** a block G: put $1/G$ in its branch. Moved to **before**: put $G$.
- **Summing point** moved to **after** a block G: put $G$ in the other input. Moved to **before**: put $1/G$.

## Signal flow graph and Mason's rule

::: define Mason's gain formula
Definition: Mason's gain formula gives the overall transfer function of a signal flow graph directly from its forward paths and loops.
Explanation: $T=\dfrac{\sum P_k\Delta_k}\Delta$, $\Delta=1-\sum L_i+\sum L_iL_j-\dots$ (products of non-touching loops).
Simple example: All roads from A to B, corrected for all roundabouts.
Scientific example: One path $G$ and one loop $-GH$: $\dfrac G{1+GH}$.
:::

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

::: define Time response specifications
Definition: The rise time is the time from 10% to 90% of the final value. The peak overshoot is the largest excess over the final value. The settling time is the time after which the response stays within 2% (or 5%) of the final value.
Explanation: $M_p=e^{-\pi\zeta/\sqrt{1-\zeta^2}}$, $t_p=\dfrac\pi{\omega_d}$, $t_s\approx\dfrac4{\zeta\omega_n}$ (2%).
Simple example: How quickly a scale needle comes near, how far it overshoots, when it rests.
Scientific example: ζ = 0.5, $\omega_n=4$: $t_s=2$ s, $M_p=16.3\%$.
:::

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

**Step 1.** *Compare with* $\dfrac{\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2}$.

**Step 2.** *Last number.* $\omega_n^2=25$, so $\omega_n=\mathbf5$ rad/s.

**Step 3.** *Middle number.* $2\zeta\omega_n=6$, so $\zeta=\dfrac6{2\times5}=\mathbf{0.6}$.

**Step 4.** *Overshoot.* $M_p=e^{-\pi\zeta/\sqrt{1-\zeta^2}}$. The root: $\sqrt{1-0.36}=0.8$, and $0.6/0.8=0.75$.

**Step 5.** *Put in.* $e^{-3.14\times0.75}=e^{-2.36}=0.095=\mathbf{9.5\%}$.
:::

::: check A traffic light changes every 60 seconds, whatever the traffic. Open or closed loop?
**Idea.** Ask one question: does anybody **measure** the output and use it?

**Step 1.** The output is the flow of cars. The timer does not look at it.

**Answer.** **Open loop.** With a camera that counts the cars and changes the times, it would be closed loop.

**Remember.** Open: toaster, washing machine with a timer, fan regulator. Closed: refrigerator, air conditioner, human body temperature.
:::

## The method, slowly

**Blocks**

1. Look for the **innermost** loop. Replace it by one block: $\dfrac{G}{1+GH}$.
2. Blocks in a row multiply. Blocks side by side add.
3. Go one loop further out. Repeat until one block is left.

**Mason, when the picture is tangled**

1. Write all **forward paths** from input to output: $P_1,P_2$...
2. Write all **loops** with their signs: $L_1,L_2$...
3. Which loops do **not touch** each other (no common point)? Write their products.
4. $\Delta=1-(\text{sum of loops})+(\text{products of two that do not touch})$.
5. $\Delta_k$ is $\Delta$ again, but only with the loops that do not touch path $k$.

## More solved examples

::: try one loop inside another
The inner loop has $G_2=\dfrac5{s+1}$ and $H_2=2$. A block of 4 stands before it. The outer loop has unity feedback. Find $T$.
---
**Step 1.** Inner loop: $\dfrac{5/(s+1)}{1+10/(s+1)}$. Multiply top and bottom by $(s+1)$: $\dfrac5{s+1+10}=\dfrac5{s+11}$.

**Step 2.** With the block of 4: $\dfrac{20}{s+11}$.

**Step 3.** Outer loop: $\dfrac{20}{s+11+20}=\mathbf{\dfrac{20}{s+31}}$.

**Short way.** For unity feedback: top ÷ (bottom + top).
:::

::: try Mason with two paths
Path 1 is $2\times3=6$. Path 2 is 4. There is one loop, $L=-1$. It touches path 1 but not path 2. Find $T$.
---
**Step 1.** $\Delta=1-(-1)=2$.

**Step 2.** Path 1 touches the loop: $\Delta_1=1$. Path 2 does not: $\Delta_2=1-(-1)=2$.

**Step 3.** $T=\dfrac{6\times1+4\times2}2=\dfrac{14}2=\mathbf7$.
:::

::: try from wishes to numbers
We want about 9.5% overshoot and a settling time of 2 s (2% rule). Find ζ and $\omega_n$.
---
**Step 1.** An overshoot of 9.5% belongs to $\zeta=0.6$. (Good to know: 0.5 → 16%, 0.6 → 9.5%, 0.7 → 4.6%.)

**Step 2.** $t_s=\dfrac4{\zeta\omega_n}=2$, so $\zeta\omega_n=2$.

**Step 3.** $\omega_n=2/0.6=\mathbf{3.33\ rad/s}$.
:::

::: try why feedback makes things steady
$G=100$, $H=0.09$. Because of heat G falls by 10%. How much does the closed loop change?
---
**Step 1.** $1+GH=1+9=10$. $T=100/10=10$.

**Step 2.** The change is divided by $1+GH$: $10\%/10=\mathbf{1\%}$ (about).

**Check.** New G = 90: $T=90/(1+8.1)=9.89$. That is 1.1% less. Good.
:::

::: try the error that stays
$G(s)=\dfrac{20}{s+4}$ with unity feedback and a unit step. Find the steady-state error.
---
**Step 1.** $K_p=G(0)=20/4=5$.

**Step 2.** Error $=\dfrac1{1+K_p}=\dfrac16=\mathbf{16.7\%}$.

**How to remove it?** Add an integrator ($1/s$). Then $K_p$ becomes infinite and the error is zero.
:::

## Also asked in the exam

**Signal flow graph:** signals go only with the arrow. A node adds the signals that *enter* and sends the sum into the branches that *leave*.

**Four kinds of damping**

| ζ | Name | Poles | Step response |
|---|---|---|---|
| 0 | **undamped** | $\pm j\omega_n$ | swings for ever, never settles |
| 0 to 1 | **underdamped** | complex pair | overshoots, then settles |
| 1 | **critically damped** | two equal, real | quickest without overshoot |
| above 1 | **overdamped** | two different, real | slow, no overshoot |

ζ below 0 means unstable. **From the equation** $s^2+a_1s+a_2=0$: compare $a_1^2$ with $4a_2$. Larger: overdamped. Equal: critical. Smaller: underdamped.

**Adding a pole** in the forward path makes the system slower and usually **raises the overshoot**. **Adding a zero** on the left makes it quicker and steadier.

**Order and type are different things.** **Order** = the highest power of $s$ in the denominator of the **closed loop** = number of poles. **Type** = the number of poles at $s=0$ of the **open loop** $G(s)H(s)$. *Example:* $GH=\dfrac{10}{s(s+2)}$ is type 1, and its closed loop $s^2+2s+10$ is of order 2.

**A closed loop is a low pass filter.** Machines have mass and friction, so they follow slow commands and lose very quick ones. **Feedback makes the time constant smaller:** $\dfrac K{1+sT}$ becomes a system with $\dfrac T{1+K}$. So the transient dies out faster. **Weak point of electronic control:** its parts drift with temperature.

::: exam
Closed loop T, Mason with two loops, comparison of ζ with 1, open or closed loop examples.
:::

::: shortcut
- **Unity feedback, $G=\dfrac K{s(s+a)}$:** $\omega_n=\sqrt K$, $2\zeta\omega_n=a$.
- **Move a take-off point behind a block → ÷G in the branch. Move a summing point behind a block → ×G.**
- **ζ = 0.5 → 16% overshoot, 0.7 → 5%, 1 → 0.**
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
