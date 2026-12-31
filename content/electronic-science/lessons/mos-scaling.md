## The story

::: story The same house, half the size
Suppose you could shrink your house to half its size: rooms, doors, furniture, everything. Four such houses would fit on the same land. You would walk from the kitchen to the bedroom in half the time. You would need less paint and less electricity.

This is exactly what the chip industry did for fifty years. Every two or three years they shrank the transistor. It became **smaller, faster and cheaper at the same time**. Nothing else in human history has improved in that way.

But there is a limit. If you shrink a door to one centimetre, the furniture no longer fits. Small transistors also begin to misbehave. This lesson has both halves: the good news and the bad news.
:::

## Moore's law

::: define Moore's law
Definition: Moore's law is the observation that the number of transistors on a chip doubles about every two years.
Explanation: It is not a law of nature but a rule of industry, from Gordon Moore (1965).
Simple example: A sheet of paper folded again and again.
Scientific example: 1971: 2300 transistors (Intel 4004). Today: more than 50 billion.
:::

In 1965 Gordon Moore, later a founder of Intel, noticed that the number of transistors on a chip **doubles about every two years** (he first said every year). It is an observation, not a law of physics.

::: example doubling
**Question.** A chip has 1 billion transistors. By Moore's law, how many after 10 years?

**Step 1.** *Rule (Moore).* The number doubles about every 2 years.

**Step 2.** *How many times does it double?* $10\div2=5$ times.

**Step 3.** *Double 1 billion five times.* 2, 4, 8, 16, 32.

**Answer.** **32 billion**.
:::

## Constant field scaling (Dennard scaling)

::: define Scaling
Definition: Scaling is the systematic reduction of all dimensions of a MOSFET by a common factor S.
Explanation: With **constant field** the voltages also shrink by S. Then current goes down by S, delay by S, power of each gate by S², and power for each area stays the same.
Simple example: A photo made smaller: everything keeps its proportion.
Scientific example: $S=2$: four times as many gates on the same area, each twice as fast, at the same heat.
:::

Divide all sizes **and** all voltages by the same factor $S$ ($S>1$, typically 1.4). Multiply the doping by $S$. The electric field inside stays the same, so the transistor works in the same way, only smaller.

| Quantity | Change |
|---|---|
| $L,\ W,\ t_{ox},\ x_j$ | $1/S$ |
| $V_{DD},\ V_T$ | $1/S$ |
| Doping $N_A$ | $S$ |
| Electric field | 1 (no change) |
| $C_{ox}$ per area $=\varepsilon/t_{ox}$ | $S$ |
| Gate capacitance $C_{ox}WL$ | $1/S$ |
| Drain current $I_D$ | $1/S$ |
| Gate delay $CV/I$ | $1/S$ (faster) |
| Power per gate $VI$ | $1/S^2$ |
| Area | $1/S^2$ |
| **Power density** | **1 (no change)** |
| Power-delay product | $1/S^3$ |

You need not learn it by heart. Work it out: current $\propto C_{ox}\frac WL V^2$, so $S\times1\times\frac1{S^2}=\frac1S$.

## Constant voltage scaling

In practice, the supply voltage was often kept the same (5 V for many years), so that chips could work together.

| Quantity | Change |
|---|---|
| Voltage | 1 |
| Field | $S$ (stronger) |
| $I_D$ | $S$ |
| Delay | $1/S^2$ |
| Power per gate | $S$ |
| **Power density** | $S^3$ (very hot) |

So constant voltage gives more speed, but the heat and the field become dangerous. Real chips used something in between: **general scaling**, with sizes divided by $S$ and voltages by $U$.

::: check Why did processor clock speeds stop rising near 4 GHz in about 2005?
**Idea.** Follow the power: $P=CV^2f$ and leakage.

**Step 1.** As long as $V$ fell with the size, the power for each area stayed the same (Dennard scaling).

**Step 2.** To lower $V$, $V_T$ must also fall. But every 60 to 100 mV less in $V_T$ makes the leakage **10 times** larger.

**Step 3.** So $V$ stopped near 1 V. More $f$ now meant more heat: about 100 W/cm², the limit of cooling.

**Answer.** The **power wall**. Designers turned to several cores instead of higher clocks.

**Remember.** Constant field scaling: power density stays 1. Constant **voltage** scaling: it grows with $S^3$.
:::

## The bad news: short channel effects

::: define Short channel effect
Definition: Short channel effects are the changes in the behaviour of a MOSFET that appear when its channel length is comparable to the depletion widths of source and drain.
Explanation: Threshold falls, **DIBL**, velocity saturation, hot carriers, punch-through, larger leakage.
Simple example: In a very short corridor you hear the neighbours.
Scientific example: DIBL of 100 mV/V: 1 V more at the drain lowers the threshold by 0.1 V, and the leakage grows more than ten times.
:::

When $L$ becomes close to the depletion widths of source and drain, the gate loses full control.

1. **Threshold voltage roll-off:** source and drain help to deplete the channel, so $V_T$ becomes **smaller** as $L$ shrinks.
2. **DIBL** (drain induced barrier lowering): a high drain voltage lowers the barrier at the source. $V_T$ falls when $V_{DS}$ rises, and leakage grows.
3. **Velocity saturation:** at high field, carriers stop getting faster (about $10^7$ cm/s). Then $I_D$ grows **linearly** with $(V_{GS}-V_T)$ and not as the square.
4. **Hot carriers:** energetic electrons near the drain enter the oxide and stay there. $V_T$ slowly shifts with age. Cure: **lightly doped drain (LDD)**.
5. **Punch-through:** the depletion regions of source and drain meet, and current flows without the gate. Cure: a **halo** implant.
6. **Subthreshold leakage:** below $V_T$ the current falls only exponentially. The **subthreshold swing** is

$$SS=2.3\frac{kT}{q}\left(1+\frac{C_{dep}}{C_{ox}}\right)\ge60\text{ mV/decade at 300 K}$$

7. **Gate leakage:** an oxide thinner than about 1.5 nm lets electrons tunnel.

(**Narrow width effect:** in a narrow LOCOS device $V_T$ **increases**.)

## How engineers fought back

- **High-k dielectric + metal gate:** HfO₂ ($k\approx22$) in place of SiO₂ (3.9). It can be thicker for the same capacitance, so it does not leak.

$$EOT=t_{high-k}\times\frac{3.9}{k}$$

- **Strained silicon:** stretch or press the crystal for higher mobility.
- **SOI:** less capacitance and leakage.
- **FinFET** (from 22 nm): the channel is a thin upright fin, and the gate covers **three sides**. Much better control.
- **Gate-all-around / nanosheet** (3 to 2 nm class): the gate covers all four sides.

Today a "3 nm" name is a brand of a generation. No part of the transistor is really 3 nm long.

::: example equivalent oxide thickness
**Question.** A 5 nm HfO₂ layer has $k=19.5$. What is its EOT?

**Step 1.** *Formula.* $EOT=t\times\dfrac{3.9}k$. (3.9 is the value of SiO₂.)

**Step 2.** *Put in.* $EOT=5\times\dfrac{3.9}{19.5}$.

**Step 3.** *Calculate.* $3.9\div19.5=0.2$, and $5\times0.2=\mathbf{1\ nm}$.

**What does it mean?** It controls the channel like 1 nm of SiO₂, but it is 5 nm thick, so it leaks far less.
:::

India's SCL in Mohali makes chips mainly on a **180 nm** CMOS line, for space and strategic use.

## What the papers keep asking

Two kinds of questions: **scaling with a factor**, and **facts about modern chips**.

**Careful with S.** Some books use S > 1 and divide by it. The papers often use **S = 0.7** and multiply by it. Read first which one is meant. With S = 0.7:

| | Constant field | Constant voltage |
|---|---|---|
| L, W, $t_{ox}$ | × 0.7 | × 0.7 |
| voltage | × 0.7 | × 1 |
| $C_{ox}$ for each area | × 1.43 | × 1.43 |
| current | × 0.7 | × 1.43 |
| delay $CV/I$ | × 0.7 | × 0.49 |
| power of one gate | × 0.49 | × 1.43 |
| power for each area | × 1 | × 2.9 |

So constant voltage is quicker, but the chip becomes very hot.

**Short channel words:** *DIBL*: the drain helps to lower the barrier at the source, so $V_T$ falls. *Punch-through*: the two depletion regions meet. *Velocity saturation*: carriers cannot go faster. *Hot electrons*: they get into the oxide.

**Order of new ideas:** strained silicon (90 nm) → high-k metal gate (45 nm) → FinFET (22 nm) → gate-all-around (3 nm and 2 nm).

**Moore's law:** the number of transistors doubles about every two years. **SCL Mohali** makes chips at 180 nm.

## More solved examples

::: try derive the power, do not learn it
Constant field scaling with S = 0.7. How do current, power of one gate and power density change?
---
**Step 1. Current:** $I\propto C_{ox}\dfrac WLV^2$. $\dfrac1{0.7}\times1\times0.49=\mathbf{0.7}$.

**Step 2. Power:** $VI=0.7\times0.7=\mathbf{0.49}$.

**Step 3. Area:** $0.7\times0.7=0.49$. Power density $=0.49/0.49=\mathbf1$: unchanged.

**Lesson.** This is the beauty of constant field scaling.
:::

::: try constant voltage
The same with a constant voltage.
---
**Step 1. Current:** $\dfrac1{0.7}\times1\times1=\mathbf{1.43}$.

**Step 2. Power:** $1\times1.43=\mathbf{1.43}$: about 43% more.

**Step 3. Speed:** the delay is $\dfrac{CV}I$. Gate capacitance $C\propto\dfrac{WL}{t_{ox}}=0.7$. So $\dfrac{0.7\times1}{1.43}=0.49$: about **twice as fast**.
:::

::: try count the transistors
A chip has 2 billion transistors. How many has its follower after 6 years by Moore's law?
---
**Step 1.** *Moore: doubling every 2 years.* 6 years = 3 doublings.

**Step 2.** *Factor.* $2^3=8$.

**Step 3.** $2\times8=\mathbf{16\ billion}$.
:::

## Also asked in the exam

**Order of introduction:** strained silicon (about 2003), high-k metal gate (2007), FinFET (2011), gate-all-around (about 2022).

**When S = 0.7 (sizes become 0.7 times):**

| Quantity | Constant field | Constant voltage |
|---|---|---|
| Current | 0.7 | 1.43 |
| Speed | 1.43 | 2.04 |
| Power | 0.49 | 1.43 |
| Power density | 1 | 2.9 |

**DIBL:** drain-induced barrier lowering. The threshold falls when $V_{DS}$ rises.

**Punch-through:** the barrier near the source becomes lower and lets extra carriers in. In a long channel this barrier stays fixed.

::: exam
Tables of scaling ("what happens to delay, power, power density"), Moore's law, DIBL, and the reason for high-k. Recent papers also asked about process nodes.
:::

::: shortcut
- **Constant field, factor S:** divided by S: size, voltage, current, capacitance, delay. By S²: power of a gate, area. Multiplied by S: doping. Unchanged: field, power density.
- **0.7 rule.** Each new generation: lines × 0.7 → area × 0.5.
:::

::: mistake
- **"Power density falls in constant field scaling."** It stays the same.
- **"Doping is divided by S."** It is multiplied.
- **"$V_T$ rises when the channel gets shorter."** It falls. It rises for a narrow width.
:::

::: summary
- Moore: twice the transistors about every two years.
- Constant field: sizes and voltages $1/S$, doping $S$, delay $1/S$, power $1/S^2$, power density same.
- Constant voltage: delay $1/S^2$, power density $S^3$.
- Short channel: $V_T$ roll-off, DIBL, velocity saturation, hot carriers, punch-through.
- Swing cannot be below 60 mV/decade at 300 K.
- High-k, FinFET, gate-all-around.
:::
