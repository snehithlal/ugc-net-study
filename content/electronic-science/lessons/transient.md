## The story

::: story The bus that starts and stops
When a bus starts, you fall back. When it brakes, you fall forward. Between them, while it runs smoothly, you sit still. The bus has three periods: a start, a steady ride, and a stop.

Circuits are the same. Switch something on, and for a short time the voltages and currents are changing. This is the **transient**. Then they settle: the **steady state**. A pure resistor has no transient; it reacts at once. The delay comes from **capacitors and inductors**, because they store energy, and energy cannot appear or vanish in zero time.
:::

## Two facts that solve everything

::: define Transient and steady state
Definition: The transient response is the part of the response that dies out with time after a sudden change. The steady state response is the part that remains.
Explanation: Transient = **natural** response, set by the circuit. Steady state = **forced** response, set by the source.
Simple example: The swinging of a lamp after a push, and its rest afterwards.
Scientific example: $v_C=10-10e^{-t/\tau}$: 10 V is the steady state, $-10e^{-t/\tau}$ the transient.
:::

1. **Capacitor voltage cannot jump:** $v_C(0^+)=v_C(0^-)$.
2. **Inductor current cannot jump:** $i_L(0^+)=i_L(0^-)$.

Everything else (resistor voltage, capacitor **current**, inductor **voltage**) may jump.

| | At $t=0^+$ if empty | At $t=\infty$ (DC) |
|---|---|---|
| Capacitor | **short** (0 V) | **open** |
| Inductor | **open** (0 A) | **short** |

A charged capacitor at $0^+$ is a battery of $V_0$. An inductor carrying current is a current source of $I_0$.

## One formula for every first-order circuit

$$x(t)=x(\infty)+[x(0^+)-x(\infty)]\,e^{-t/\tau}$$

Read it: **final + (first − final) × fading.** It works for any voltage or current in a circuit with one C or one L and a DC source.

$$\tau=R_{th}C\qquad\tau=\frac L{R_{th}}$$

$R_{th}$ is the resistance seen by the C or L with the sources switched off.

**Three questions, always the same:** What is it just after the switch? What is it after a long time? What is $\tau$?

::: example charging
**Question.** 10 V, 2 kΩ and 5 µF in series; the switch closes at $t=0$, capacitor empty. Find $v_C$ and $i$ at $t=10$ ms.

**Step 1.** First: $v_C(0)=0$. Final: 10 V.

**Step 2.** $\tau=2\times5=10$ ms.

**Step 3.** $v_C=10+(0-10)e^{-1}=10-3.68=\mathbf{6.32\ V}$.

**Step 4.** $i=(10-6.32)/2$ kΩ $=\mathbf{1.84\ mA}$.
:::

| Time | Charged | Left when discharging |
|---|---|---|
| $\tau$ | 63.2% | 36.8% |
| $2\tau$ | 86.5% | 13.5% |
| $3\tau$ | 95% | 5% |
| $5\tau$ | 99.3% | 0.7% |

The first slope would reach the final value in exactly **one τ** if it continued straight. Rise time (10% to 90%) $t_r=2.2\tau$.

::: example a coil with a hidden trap
**Question.** 12 V feeds 4 Ω in series with 2 H for a long time. What is the current, and what happens if the switch is opened suddenly?

**Step 1.** *After a long time a coil is only a wire.* So $I=\dfrac{12}4=\mathbf{3\ A}$.

**Step 2.** *Now the switch opens.* The current must fall from 3 A to 0 at once.

**Step 3.** *Formula.* $v=L\,\dfrac{di}{dt}$. A sudden change means a **huge** voltage: a **spark** jumps.

**Remember.** A **freewheeling diode** across the coil gives the current a safe way, and the spark does not come.
:::

## Second order: RLC

::: define Damping ratio
Definition: The damping ratio is the ratio of the actual damping of a second-order system to the damping at which it just does not oscillate.
Explanation: Series RLC: $\zeta=\dfrac R2\sqrt{\dfrac CL}$. $\zeta<1$ underdamped, $=1$ critically damped, $>1$ overdamped.
Simple example: A swinging door: loose hinge, right hinge, rusty hinge.
Scientific example: $L=1$ H, $C=1$ F: critical at $R=2$ Ω.
:::

Two different stores of energy (L and C) can pass energy to each other, so the circuit may **swing**. For series RLC:

$$s^2+\frac RLs+\frac1{LC}=0$$

$$\alpha=\frac R{2L}\ \text{(series)},\ \frac1{2RC}\ \text{(parallel)}\qquad\omega_0=\frac1{\sqrt{LC}}\qquad\zeta=\frac\alpha{\omega_0}$$

| Case | Condition | Response |
|---|---|---|
| **Overdamped** | $\zeta>1$ | slow, no swing |
| **Critically damped** | $\zeta=1$ | fastest without swing |
| **Underdamped** | $\zeta<1$ | swings and dies |
| Undamped | $\zeta=0$ | swings for ever |

{{fig:damping}}

For series RLC, critical resistance: $R=2\sqrt{\dfrac LC}$. Damped frequency: $\omega_d=\omega_0\sqrt{1-\zeta^2}$. $Q=\dfrac1{2\zeta}$.

A door closer is a daily example. A good one is critically damped: it closes quickly and does not bang.

**The order** of a circuit = number of **independent** energy stores. Two capacitors in series or parallel count as one.

## AC steady state

For sine waves after the transient has died, use phasors: $R$, $j\omega L$, $\dfrac1{j\omega C}$. The transient may even be zero if the switch closes at the right moment of the wave: when $\omega t+\phi=\tan^{-1}(\omega L/R)$ for an RL circuit.

::: check Two equal coils (same L and R each) are joined in series. What is the time constant?
**Formula.** $\tau=\dfrac LR$

**Step 1.** Series: inductances add: $2L$. Resistances add: $2R$.

**Step 2.** $\tau=\dfrac{2L}{2R}=\dfrac LR$.

[[The same as one coil]]

**Step 3.** *In parallel:* $\dfrac{L/2}{R/2}$: again the same.

**Shortcut.** For different coils in series: $\tau=\dfrac{L_1+L_2}{R_1+R_2}$. Only if the resistances are equal is it the average of the two.
:::

## Time response words

- **Zero-input (natural) response:** from stored energy only.
- **Zero-state response:** from the source only, starting empty.
- Total = natural + forced.
- **Impulse response** = derivative of the **step response**.

## The method, slowly

Every circuit with **one** capacitor or **one** coil has the same solution. You need only three numbers.

1. **Before the switch:** the circuit has rested for a long time. Draw C as **open** and L as a **wire**. Find $v_C$ or $i_L$.
2. **Just after the switch:** $v_C$ and $i_L$ are **still the same**. This is the start value. Everything else may jump.
3. **After a very long time:** again C open, L a wire, in the **new** circuit. This is the final value.
4. **Time constant:** switch the sources off, look from C (or L) into the circuit and find $R$. Then $\tau=RC$ or $\tau=L/R$.
5. **Write the answer:** value = final + (start − final) $e^{-t/\tau}$.

| After | of the way is done |
|---|---|
| $1\tau$ | 63% |
| $2\tau$ | 86% |
| $3\tau$ | 95% |
| $5\tau$ | 99% |

## More solved examples

::: try a capacitor empties
100 µF is charged to 20 V and then connected to 10 kΩ. Find the voltage after 2 s. When is it 5 V?
---
**Step 1.** Start 20 V. Final 0 V.

**Step 2.** $\tau=RC=10^4\times10^{-4}=1$ s.

**Step 3.** $v=20e^{-t}$. After 2 s: $20\times0.135=\mathbf{2.71\ V}$.

**Step 4.** For 5 V: $e^{-t}=5/20$, so $t=\ln4=\mathbf{1.39\ s}$.
:::

::: try two resistors and a capacitor
24 V feeds a node through 4 kΩ. From the node, 12 kΩ and an empty 10 µF capacitor go to ground. Find $v_C(t)$, and its value at 30 ms.
---
**Step 1.** Start: 0 V.

**Step 2.** Final: C is open, so we have a simple divider: $24\times\dfrac{12}{16}=18$ V.

**Step 3.** Source off (a wire). C sees 4 kΩ and 12 kΩ **in parallel**: $48/16=3$ kΩ.

**Step 4.** $\tau=3\text{ k}\times10\ \mu=30$ ms.

**Answer.** $v_C=\mathbf{18(1-e^{-t/30\,ms})}$. At 30 ms: $18\times0.632=\mathbf{11.4\ V}$.
:::

::: try a coil fills up
10 V, 5 Ω and 1 H in series, switch closed at $t=0$. Find the current at 0.2 s and the energy stored at the end.
---
**Step 1.** Start 0 A. Final $10/5=2$ A.

**Step 2.** $\tau=L/R=1/5=0.2$ s.

**Step 3.** At $t=0.2$ s exactly one $\tau$ has passed: $2\times0.632=\mathbf{1.26\ A}$.

**Step 4.** Energy $=\frac12Li^2=\frac12\times1\times2^2=\mathbf{2\ J}$.
:::

::: try which kind of RLC?
Series circuit: L = 0.1 H, C = 10 µF, R = 50 Ω. Does it swing? With which frequency? What R stops the swinging?
---
**Step 1.** $\omega_0=\dfrac1{\sqrt{LC}}=\dfrac1{\sqrt{10^{-6}}}=1000$ rad/s.

**Step 2.** $\alpha=\dfrac R{2L}=\dfrac{50}{0.2}=250$.

**Step 3.** $\alpha<\omega_0$: **underdamped, it swings**.

**Step 4.** $\omega_d=\sqrt{1000^2-250^2}=\mathbf{968\ rad/s}$.

**Step 5.** Critical damping: $R=2\sqrt{L/C}=2\sqrt{10^4}=\mathbf{200\ \Omega}$.
:::

::: try AC in the steady state
100 V (RMS) feeds 30 Ω in series with a reactance of 40 Ω. Find the current, the power factor and the power.
---
**Step 1.** $|Z|=\sqrt{30^2+40^2}=50$ Ω. (Not 70: R and X stand at a right angle.)

**Step 2.** $I=100/50=\mathbf{2\ A}$.

**Step 3.** Power factor $=R/|Z|=30/50=\mathbf{0.6}$, lagging, because it is a coil.

**Step 4.** $P=I^2R=4\times30=\mathbf{120\ W}$. Only the resistor uses power.
:::

::: exam
Initial and final conditions, τ with several resistors, critical damping, and combining time constants.
:::

::: shortcut
- **Any first order circuit:** $x(t)=x_\infty+(x_0-x_\infty)e^{-t/\tau}$. Find start, end, τ. Finished.
- **τ:** the R that the C or L sees, with sources switched off.
- **Half value** after $0.69\tau$, 10% to 90% in $2.2\tau$.
:::

::: mistake
- **Using the wrong R in τ.** It is the resistance seen from the C or L.
- **"Capacitor current cannot jump."** It can. The voltage cannot.
- **Mixing $\alpha$** for series and parallel RLC.
:::

::: summary
- $v_C$ and $i_L$ cannot jump.
- $x=x_\infty+(x_0-x_\infty)e^{-t/\tau}$; $\tau=RC$ or $L/R$.
- 63% in one τ, over 99% in five. $t_r=2.2\tau$.
- Series RLC: $\alpha=R/2L$; parallel: $1/2RC$; $\omega_0=1/\sqrt{LC}$.
- Critical: $R=2\sqrt{L/C}$ (series).
:::
