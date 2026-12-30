## The story

::: story The bus that starts and stops
When a bus starts, you fall back. When it brakes, you fall forward. Between them, while it runs smoothly, you sit still. The bus has three periods: a start, a steady ride, and a stop.

Circuits are the same. Switch something on, and for a short time the voltages and currents are changing. This is the **transient**. Then they settle: the **steady state**. A pure resistor has no transient; it reacts at once. The delay comes from **capacitors and inductors**, because they store energy, and energy cannot appear or vanish in zero time.
:::

## Two facts that solve everything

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

Steady: the coil is a wire, so $I=12/4=3$ A. On opening, the current must stop at once, so $L\,di/dt$ becomes huge and a **spark** jumps. A **freewheeling diode** across the coil gives the current a safe path.
:::

## Second order: RLC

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
The same as one coil: $2L/2R=L/R$. For different ones with the same R, it is the **average** of the two.
:::

## Time response words

- **Zero-input (natural) response:** from stored energy only.
- **Zero-state response:** from the source only, starting empty.
- Total = natural + forced.
- **Impulse response** = derivative of the **step response**.

::: exam
Initial and final conditions, τ with several resistors, critical damping, and combining time constants.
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
