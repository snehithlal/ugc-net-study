## The story

::: story Where to stand on a see-saw
A child stands at the middle of a see-saw. He can tip it left or right equally. If he stands at one end, he can move it only one way.

An amplifier must follow a signal that goes up **and** down. If the transistor rests near one end, half of the wave is cut off. So before any signal arrives, we fix the resting place, the **operating point** or **Q-point**, near the middle. This is **biasing**. And there is a second task: the see-saw must not slide when the day becomes hot. That is **bias stability**.
:::

## The BJT in five lines

::: define Bipolar junction transistor
Definition: A bipolar junction transistor (BJT) is a three-terminal device with two PN junctions, in which the base current controls the collector current. Both electrons and holes take part.
Explanation: **Active:** emitter junction forward, collector junction reverse. **Saturation:** both forward. **Cut-off:** both reverse. The base is thin and lightly doped, the emitter heavily.
Simple example: A small signal of the policeman moves a stream of cars.
Scientific example: $\alpha=\dfrac{I_C}{I_E}=0.99$ means $\beta=\dfrac{0.99}{0.01}=99$.
:::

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
**Question.** α = 0.98. Find β.

**Step 1.** *Formula.* $\beta=\dfrac\alpha{1-\alpha}$.

**Step 2.** *Bottom.* $1-0.98=0.02$.

**Step 3.** *Divide.* $\dfrac{0.98}{0.02}=\mathbf{49}$.
:::

## DC load line

::: define Load line and Q-point
Definition: The DC load line is the set of all possible pairs of collector current and collector-emitter voltage for a given supply and resistors. The Q-point (operating point) is the actual pair without a signal.
Explanation: It goes from $V_{CC}$ on the voltage axis to $\dfrac{V_{CC}}{R_C+R_E}$ on the current axis. For the largest undistorted swing Q lies in the **middle**.
Simple example: The resting place of a swing, with room on both sides.
Scientific example: 12 V, $R_C=2$ kΩ, $R_E=1$ kΩ: from 12 V to 4 mA. Good Q: 6 V, 2 mA.
:::

For a collector resistor: $V_{CC}=I_CR_C+V_{CE}$. Draw this straight line on the output curves.

- When $V_{CE}=0$: $I_C=V_{CC}/R_C$ (saturation end).
- When $I_C=0$: $V_{CE}=V_{CC}$ (cut-off end).

{{fig:load-line}}

The Q-point is where this line meets the curve of the chosen $I_B$. For the largest clean swing, take $V_{CE}\approx V_{CC}/2$. The **AC load line** is steeper, because for AC the load is $R_C\parallel R_L$.

## Four ways to bias

::: define Biasing
Definition: Biasing is the application of DC voltages and currents that set the operating point of a transistor.
Explanation: Fixed bias is the worst, **voltage divider bias** the most stable, because it hardly depends on β.
Simple example: Tuning a guitar before the concert.
Scientific example: Divider bias: $V_E=V_B-0.7$, then $I_C\approx\dfrac{V_E}{R_E}$. β does not appear.
:::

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

::: define Stability factor
Definition: The stability factor S is the rate of change of the collector current with the leakage current, with β and the base-emitter voltage constant.
Explanation: $S=\dfrac{\partial I_C}{\partial I_{CO}}$. Fixed bias: $S=1+\beta$. Divider bias: $S=\dfrac{(1+\beta)(1+R_B/R_E)}{1+\beta+R_B/R_E}$. Ideal: 1.
Simple example: How strongly a boat rocks when one person moves.
Scientific example: β = 100, fixed bias: $S=101$. The leakage current is multiplied by 101.
:::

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
**Idea.** Look at both junctions, or simply at $V_{CE}$.

**Step 1.** $V_{BE}=0.75$ V: the emitter junction is forward biased. So it is not cut off.

**Step 2.** $V_{BC}=V_{BE}-V_{CE}=0.75-0.2=0.55$ V: the collector junction is **also** forward biased.

**Answer.** Both forward: **saturation**. It works as a closed switch.

**Shortcut.** $V_{CE}\approx0.2$ V → saturation. $V_{CE}\approx V_{CC}$ → cut-off. Something in the middle → active.
:::

## The method, slowly

1. **First guess: the transistor is active.** Then $V_{BE}=0.7$ V and $I_C=\beta I_B$.
2. **Walk through the base side** and find $I_B$ (or $I_E$).
3. **Multiply** and get $I_C$.
4. **Walk through the collector side:** $V_{CE}=V_{CC}-I_CR_C-I_ER_E$.
5. **Test the guess.** $V_{CE}$ more than about 0.2 V: the guess was right. Zero or negative: the transistor is **saturated**. Then use $V_{CE}=0.2$ V and forget β.

**With a voltage divider at the base** the shortest way is: base voltage → minus 0.7 → emitter voltage → divided by $R_E$ → emitter current. β is not even needed, if the divider is strong.

## More solved examples

::: try fixed bias, and why nobody likes it
$V_{CC}=12$ V, $R_B=565$ kΩ, $R_C=3$ kΩ, β = 100. Find $I_C$ and $V_{CE}$. What happens with β = 200?
---
**Step 1.** $I_B=\dfrac{12-0.7}{565\text{ k}}=20$ µA.

**Step 2.** $I_C=100\times20\ \mu A=\mathbf{2\ mA}$. $V_{CE}=12-2\times3=\mathbf{6\ V}$. Perfect, in the middle.

**Step 3.** With β = 200: $I_C$ would be 4 mA and $V_{CE}=0$. The transistor is **saturated**.

**Lesson.** The working point depends completely on β. Two transistors from the same box behave differently.
:::

::: try a resistor from collector to base
$V_{CC}=10$ V, $R_C=2$ kΩ, $R_B=100$ kΩ from collector to base, β = 100.
---
**Step 1.** Through $R_C$ flows $I_C+I_B=101I_B$.

**Step 2.** Walk: $10=101I_B\times2\text{ k}+I_B\times100\text{ k}+0.7$.

**Step 3.** $I_B=\dfrac{9.3}{302\text{ k}}=30.8$ µA. $I_C=\mathbf{3.08\ mA}$.

**Step 4.** $V_{CE}=10-3.11\times2=\mathbf{3.8\ V}$.

**Why better?** If $I_C$ grows, the collector voltage falls, so $I_B$ falls too. It corrects itself.
:::

::: try active or saturated?
$V_{CC}=5$ V, $R_C=1$ kΩ, $R_B=10$ kΩ, the input is 5 V, β = 100.
---
**Step 1.** $I_B=(5-0.7)/10\text{ k}=0.43$ mA.

**Step 2.** β would allow $43$ mA. But the circuit can give at most $(5-0.2)/1\text{ k}=4.8$ mA.

**Answer.** **Saturated.** $I_C=4.8$ mA. It works as a closed switch.
:::

::: try self bias of a JFET
$I_{DSS}=8$ mA, $V_P=-4$ V, $R_S=1$ kΩ, the gate is at 0 V. Find $I_D$.
---
**Step 1.** $V_{GS}=-I_DR_S$. With mA and kΩ: $V_{GS}=-I_D$.

**Step 2.** $I_D=8\left(1-\dfrac{I_D}4\right)^2$.

**Step 3.** Try whole numbers. $I_D=2$: $8\times0.5^2=2$. It fits.

**Answer.** $I_D=\mathbf{2\ mA}$, $V_{GS}=\mathbf{-2\ V}$. (The equation has a second answer, 8 mA. There $V_{GS}=-8$ V would be beyond pinch-off, so it is impossible.)
:::

## Also asked in the exam

**Stability for $V_{BE}$:** fixed bias $-\beta/R_B$, emitter bias $\dfrac{-\beta/R_E}{\beta+R_B/R_E}$, divider the same with $R_{Th}$, collector feedback $\dfrac{-\beta/R_C}{\beta+R_B/R_C}$. A small S is good.

**Quiescent:** bias, but no signal.

**Punch-through** (reach-through) in a BJT: a large $V_{CB}$ makes the depletion layer of the collector so wide that it reaches the emitter. The base is gone, and a large current flows. **Pinch-off** belongs to the FET, **negative resistance** to the tunnel diode.

::: exam
Region from bias of the two junctions, α and β, values with β "very large", S of fixed bias, and what happens when hot.
:::

::: shortcut
- **Saturated?** Compare $\beta I_B$ with $I_{C(sat)}=\dfrac{V_{CC}-0.2}{R_C}$. Larger: saturated.
- **$\alpha\to\beta$:** 0.98 → 49, 0.99 → 99, 0.995 → 199.
- **$I_{CEO}=(1+\beta)I_{CBO}$.**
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
