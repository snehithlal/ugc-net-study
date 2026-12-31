## The story

::: story Where to stand on a see-saw
A child stands at the middle of a see-saw. He can tip it left or right equally. If he stands at one end, he can move it only one way.

An amplifier must follow a signal that goes up **and** down. If the transistor rests near one end, half of the wave is cut off. So before any signal arrives, we fix the resting place, the **operating point** or **Q-point**, near the middle. This is **biasing**. And there is a second task: the see-saw must not slide when the day becomes hot. That is **bias stability**.
:::

## The BJT in five lines

$$I_E=I_B+I_C\qquad I_C=\beta I_B+(1+\beta)I_{CBO}$$

$$\alpha=\frac{I_C}{I_E}=\frac{\beta}{1+\beta}\qquad\beta=\frac{\alpha}{1-\alpha}$$

| Region | Base-emitter | Base-collector | Use |
|---|---|---|---|
| Cut-off | reverse | reverse | switch off |
| **Active** | **forward** | **reverse** | amplifier |
| Saturation | forward | forward | switch on |
| Reverse active | reverse | forward | rarely used |

In saturation $V_{CE}\approx0.2$ V and $I_C<\beta I_B$. In silicon $V_{BE}\approx0.7$ V.

**Early effect:** more $V_{CE}$ makes the base thinner, so $I_C$ rises a little.

Doping: emitter **heavy**, base **light and thin**, collector medium and largest in size (to lose heat).

**HBT (heterojunction bipolar transistor).** Its emitter is made of a material with a **larger band gap** than the base, for example AlGaAs on GaAs, or Si on SiGe. Holes from the base then cannot easily go back into the emitter. So the base can be doped heavily and made very thin, and the transistor becomes very fast. The Si/SiGe HBT is slower than GaAs and InP types, because electrons have a lower mobility in silicon.

::: example from alpha to beta
$\alpha=0.98$: $\beta=0.98/0.02=\mathbf{49}$.
:::

## DC load line

For a collector resistor: $V_{CC}=I_CR_C+V_{CE}$. Draw this straight line on the output curves.

- When $V_{CE}=0$: $I_C=V_{CC}/R_C$ (saturation end).
- When $I_C=0$: $V_{CE}=V_{CC}$ (cut-off end).

{{fig:load-line}}

The Q-point is where this line meets the curve of the chosen $I_B$. For the largest clean swing, take $V_{CE}\approx V_{CC}/2$. The **AC load line** is steeper, because for AC the load is $R_C\parallel R_L$.

## Four ways to bias

**1. Fixed bias.** One resistor from supply to base.

$$I_B=\frac{V_{CC}-V_{BE}}{R_B}\qquad I_C=\beta I_B$$

Simple, but $I_C$ follows $\beta$. Change the transistor and the Q-point runs away. **Worst stability.**

**2. Collector-to-base (feedback) bias.** $R_B$ goes to the collector. If $I_C$ rises, $V_C$ falls, $I_B$ falls, and $I_C$ comes back.

$$I_B=\frac{V_{CC}-V_{BE}}{R_B+(1+\beta)R_C}$$

**3. Voltage divider (self) bias.** The most used. $R_1$ and $R_2$ fix the base voltage; $R_E$ gives feedback.

$$V_B\approx V_{CC}\frac{R_2}{R_1+R_2}\qquad I_E=\frac{V_B-V_{BE}}{R_E}$$

$\beta$ is not in the formula! It holds if $(1+\beta)R_E\gg R_1\parallel R_2$. **Best stability.**

**4. Emitter bias** with two supplies: $I_E\approx\dfrac{V_{EE}-V_{BE}}{R_E}$.

::: example divider bias
**Question.** $V_{CC}=12$ V, $R_1=47$ kΩ, $R_2=10$ kΩ, $R_E=1$ kΩ, $R_C=3$ kΩ, large β. Find $I_C$ and $V_{CE}$.

**Step 1.** $V_B=12\times10/57=2.1$ V.

**Step 2.** $V_E=2.1-0.7=1.4$ V.

**Step 3.** $I_E=1.4$ mA $\approx I_C$.

**Step 4.** $V_{CE}=12-1.4\times(3+1)=\mathbf{6.4\ V}$. Near the middle: good.
:::

## Why the Q-point moves

When the temperature rises:

- $I_{CBO}$ **doubles every 10 °C**,
- $V_{BE}$ **falls about 2 to 2.5 mV per °C**,
- $\beta$ **increases**.

All three push $I_C$ up. More $I_C$ means more heat, more heat means more $I_C$. This circle can destroy the transistor: **thermal runaway**. It is prevented when $V_{CE}<V_{CC}/2$, and by $R_E$ and a heat sink.

**Stability factor:**

$$S=\frac{\partial I_C}{\partial I_{CBO}}=\frac{1+\beta}{1-\beta\,(\partial I_B/\partial I_C)}$$

Ideal is **1**. Smaller is better.

| Circuit | S |
|---|---|
| Fixed bias | $1+\beta$ |
| Collector feedback | $\dfrac{1+\beta}{1+\beta\frac{R_C}{R_C+R_B}}$ |
| Divider bias | $(1+\beta)\dfrac{1+R_B/R_E}{1+\beta+R_B/R_E}$, $R_B=R_1\parallel R_2$ |

**Stabilisation** uses resistors (feedback). **Compensation** uses temperature-sensitive parts: a diode, a thermistor (its resistance falls when hot) or a sensistor (rises when hot).

## Biasing FETs

- **JFET self-bias:** a source resistor. The gate is at 0 V, so $V_{GS}=-I_DR_S$. No second supply.
- **Voltage divider bias:** for enhancement MOSFETs, which need a positive gate voltage.
- **Drain feedback bias:** a large resistor from drain to gate, so $V_{GS}=V_{DS}$ and the device is always in saturation.

Solve $V_{GS}=V_G-I_DR_S$ together with the square law.

**Current mirror:** on a chip, two matched transistors share the same $V_{BE}$ (or $V_{GS}$), so their currents are equal: $I_o=\dfrac{I_{ref}}{1+2/\beta}$. This is how all ICs are biased, because large resistors take too much area.

::: check In a circuit you measure $V_{CE}=0.2$ V and $V_{BE}=0.75$ V. In which region is the transistor?
**Saturation.** It is a closed switch.
:::

## Also asked in the exam

**Stability for $V_{BE}$:** fixed bias $-\beta/R_B$, emitter bias $\dfrac{-\beta/R_E}{\beta+R_B/R_E}$, divider the same with $R_{Th}$, collector feedback $\dfrac{-\beta/R_C}{\beta+R_B/R_C}$. A small S is good.

**Quiescent:** bias, but no signal.

::: exam
Region from bias of the two junctions, α and β, values with β "very large", S of fixed bias, and what happens when hot.
:::

::: mistake
- **Using $I_C=\beta I_B$ in saturation.** It holds only in the active region. Check $V_{CE}>0.2$ V.
- **Forgetting $V_{BE}$.**
- **"A large S is good."** Small is good.
:::

::: summary
- Active: BE forward, BC reverse.
- $\alpha=\beta/(1+\beta)$, $\beta=\alpha/(1-\alpha)$.
- Load line: ends at $V_{CC}/R_C$ and $V_{CC}$. Q near the middle.
- Divider bias: $I_E=(V_B-0.7)/R_E$, independent of β.
- Hot: $I_{CBO}$ doubles per 10 °C, $V_{BE}$ falls 2 mV/°C, β rises.
- $S=1+\beta$ for fixed bias; ideal 1.
:::
