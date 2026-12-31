## The story

::: story The garden hose under your foot
Water flows in a garden hose. Put your foot on it gently and the flow becomes less. Press hard and it stops. Your foot never touches the water, and holding it there costs no water at all.

A **JFET** is this hose. The current flows in a **channel**. The **gate** is the foot. The gate does not take part in the flow; it only squeezes. That is the difference from a BJT, where you must keep feeding a base current.
:::

## Structure

::: define Field effect transistor
Definition: A field effect transistor (FET) is a transistor in which an electric field, set by the gate voltage, controls the conductance of a channel between source and drain.
Explanation: It is **unipolar**: only one kind of carrier takes part. In a **JFET** the gate is a reverse biased PN junction whose depletion region narrows the channel.
Simple example: You squeeze a garden hose with your foot, and less water comes.
Scientific example: The input resistance is above $10^8$ Ω, because the gate junction is reverse biased.
:::

Take a bar of n-type silicon. One end is the **source** (carriers enter). The other is the **drain** (carriers leave). On the sides are p⁺ regions joined together: the **gate**.

The gate and the channel form a PN junction, and we always keep it **reverse biased**. Its depletion layer grows into the channel, because the channel is lightly doped, and squeezes it.

- Only one kind of carrier flows, so it is **unipolar**. BJT is bipolar.
- The gate current is almost zero, so the input resistance is very high, about $10^8$ to $10^{10}$ Ω.
- It is **voltage controlled** and **normally on**. With no gate voltage it conducts fully. So it works only in **depletion mode**.

## Drain curves

::: define Pinch-off voltage
Definition: The pinch-off voltage is the voltage between gate and channel at which the depletion regions meet and the channel is just closed at the drain end.
Explanation: For $V_{DS}\ge V_{GS}-V_P$ the drain current no longer rises with $V_{DS}$: **saturation**.
Simple example: The hose is squeezed to a thin slit. Pushing harder does not bring more water.
Scientific example: $V_P=-4$ V and $V_{GS}=-1$ V: saturation begins at $V_{DS}=-1-(-4)=3$ V.
:::

Keep $V_{GS}=0$ and raise $V_{DS}$:

1. **Ohmic region:** small $V_{DS}$. The channel is a plain resistor and the current rises in a straight line. The gate voltage sets the resistance, so it can be a **voltage controlled resistor**.
2. **Pinch-off:** near the drain the reverse voltage is largest, so the channel is narrowest there. At $V_{DS}=|V_P|$ it almost closes.
3. **Saturation (active):** above that, the current stays nearly **constant** at $I_{DSS}$. This region is used for amplifying.
4. **Breakdown:** at a very high voltage the gate junction breaks down.

"Pinched off" does not mean that the current stops. Carriers are swept through the narrow part by the strong field, like water rushing through a nearly closed gap.

$I_{DSS}$ is the drain current with the gate **shorted** to the source. $V_P$ (or $V_{GS(off)}$) is the gate voltage that stops the current completely.

{{fig:jfet-curve}}

## Shockley's equation

In saturation:

$$I_D=I_{DSS}\left(1-\frac{V_{GS}}{V_P}\right)^2$$

For an n-channel device both $V_{GS}$ and $V_P$ are **negative**, so their ratio is positive.

The edge of saturation for any gate voltage is $V_{DS}=V_{GS}-V_P$.

::: example drain current
**Question.** $I_{DSS}=8$ mA, $V_P=-4$ V, $V_{GS}=-2$ V. Find $I_D$.

**Step 1.** $V_{GS}/V_P=-2/-4=0.5$.

**Step 2.** $1-0.5=0.5$, and squared it is 0.25.

**Step 3.** $I_D=8\times0.25=\mathbf{2\ mA}$.

Remember: at half of $V_P$, the current is a **quarter** of $I_{DSS}$.
:::

## Three small-signal numbers

::: define Transconductance
Definition: Transconductance is the ratio of a small change of the output current to the small change of the input voltage that causes it, at constant output voltage. Its unit is the siemens (S).
Explanation: $g_m=\dfrac{\partial I_D}{\partial V_{GS}}$. With the drain resistance $r_d$ it gives the amplification factor $\mu=g_mr_d$.
Simple example: How much faster does the car go for one centimetre more on the pedal?
Scientific example: If 0.5 V more at the gate give 2 mA more: $g_m=\dfrac{2\text{ mA}}{0.5\text{ V}}=4$ mS.
:::

$$g_m=\frac{\Delta I_D}{\Delta V_{GS}}\qquad r_d=\frac{\Delta V_{DS}}{\Delta I_D}\qquad\mu=\frac{\Delta V_{DS}}{\Delta V_{GS}}$$

They are linked by $\boxed{\mu=g_mr_d}$.

Differentiate Shockley's equation:

$$g_m=g_{m0}\left(1-\frac{V_{GS}}{V_P}\right)\qquad g_{m0}=\frac{2I_{DSS}}{|V_P|}$$

It can also be written $g_m=\dfrac{2}{|V_P|}\sqrt{I_DI_{DSS}}$.

::: example transconductance
**Question.** For the same device, find $g_m$ at $V_{GS}=-2$ V.

**Step 1.** *Formula.* $g_{m0}=\dfrac{2I_{DSS}}{|V_P|}$ and $g_m=g_{m0}\left(1-\dfrac{V_{GS}}{V_P}\right)$.

**Step 2.** *At zero gate voltage.* $g_{m0}=\dfrac{2\times8}4=4$ mS.

**Step 3.** *The bracket.* $1-\dfrac{-2}{-4}=1-0.5=0.5$.

**Step 4.** *Multiply.* $g_m=4\times0.5=\mathbf{2\ mS}$.
:::

::: check At which gate voltage is the transconductance largest?
**Formula.** $g_m=g_{m0}\left(1-\dfrac{V_{GS}}{V_P}\right)$ with $g_{m0}=\dfrac{2I_{DSS}}{|V_P|}$.

**Step 1.** $V_{GS}=0$: the bracket is 1, so $g_m=g_{m0}$, the largest value.

**Step 2.** $V_{GS}=V_P$: the bracket is 0, so $g_m=0$.

[[At $V_{GS}$ = 0]]

**Shortcut.** $g_m=g_{m0}\sqrt{\dfrac{I_D}{I_{DSS}}}$. If $I_D$ is a quarter of $I_{DSS}$, then $g_m$ is half.
:::

## Equivalent circuit

Between gate and source: an open circuit, because there is almost no gate current. Between drain and source: a current source $g_mv_{gs}$ in parallel with $r_d$. At high frequency add small capacitors $C_{gs}$, $C_{gd}$ and $C_{ds}$.

Gain of a common source amplifier: $A_v=-g_m(r_d\parallel R_D)$. With an unbypassed source resistor: $A_v=-\dfrac{g_mR_D}{1+g_mR_S}$.

## Pinch-off voltage from doping

For a channel of half width $a$:

$$V_P=\frac{qN_Da^2}{2\varepsilon_s}$$

A wider or more heavily doped channel is harder to close.

## JFET or BJT?

| | JFET | BJT |
|---|---|---|
| Control | voltage | current |
| Input resistance | very high | low |
| Carriers | one type | both |
| Noise | low | higher |
| Thermal runaway | no | possible |
| Gain-bandwidth, gain | smaller | larger |

A JFET has no thermal runaway because its current **falls** when it gets hot (mobility falls).

## What the papers keep asking

1. **Pinch-off:** $V_P=\dfrac{qN_Da^2}{2\varepsilon}$, where $a$ is **half** of the channel height.
2. **n or p channel?** n: electrons, higher mobility, larger $g_m$, **less** noise.
3. **Ohmic region:** $r_{DS}=\dfrac{V_P^2}{2I_{DSS}(V_{GS}-V_P)}$. At $V_{GS}=0$: $\dfrac{|V_P|}{2I_{DSS}}$.
4. **Kinds of bias** and their equations.
5. **Compare:** input resistance MOSFET > JFET > BJT.

## More solved examples

::: try current and transconductance
$I_{DSS}=12$ mA, $V_P=-4$ V, $V_{GS}=-2$ V. Find $I_D$ and $g_m$.
---
**Step 1.** *How far is the way to pinch-off?* $1-\dfrac{V_{GS}}{V_P}=1-\dfrac{-2}{-4}=0.5$.

**Step 2.** *Current: square it.* $I_D=I_{DSS}\times0.5^2=12\times0.25=\mathbf{3\ mA}$.

**Step 3.** *Largest transconductance.* $g_{m0}=\dfrac{2I_{DSS}}{|V_P|}=\dfrac{24}4=6$ mS.

**Step 4.** *Here: not squared.* $g_m=6\times0.5=\mathbf{3\ mS}$.

**Shortcut.** Half way: ¼ of the current, ½ of $g_m$.
:::

::: try as a resistor
The same JFET with small $V_{DS}$ and $V_{GS}=0$. What is its resistance? And at $V_{GS}=-2$ V?
---
**Step 1.** *Formula.* For a small $V_{DS}$ and $V_{GS}=0$: $r_{DS}=\dfrac{|V_P|}{2I_{DSS}}$.

**Step 2.** *Put in.* $\dfrac{4\text{ V}}{2\times12\text{ mA}}=\dfrac4{24}$ kΩ $=0.167$ kΩ $=\mathbf{167\ \Omega}$.

**Step 3.** *At half of the pinch-off* the channel conducts half as well, so the resistance is double: $\mathbf{333\ \Omega}$.

**What does it mean?** A JFET is a resistor that a voltage controls.
:::

::: try pinch-off from the size
$N_D=10^{16}$ cm⁻³, half channel height 0.5 µm, silicon ($\varepsilon=1.04\times10^{-12}$ F/cm).
---
**Step 1.** *Formula.* $V_P=\dfrac{qN_Da^2}{2\varepsilon}$.

**Step 2.** *Units first.* 0.5 µm = $0.5\times10^{-4}$ cm. Its square is $2.5\times10^{-9}$ cm².

**Step 3.** *Top.* $1.6\times10^{-19}\times10^{16}\times2.5\times10^{-9}=4\times10^{-12}$.

**Step 4.** *Bottom.* $2\times1.04\times10^{-12}=2.08\times10^{-12}$.

**Step 5.** *Divide.* $V_P=\dfrac4{2.08}=\mathbf{1.9\ V}$.

**Remember.** Twice the height would need **four** times the voltage, because $a$ is squared.
:::

## Also asked in the exam

**Resistance in the ohmic region** (quick estimate): $R_{DS}=\dfrac{V_P}{I_{DSS}}$. Example: 4 V and 10 mA give 400 Ω.

**N-channel against P-channel:** N-channel uses electrons, so it has a higher mobility, a larger $g_m$ and less noise.

**Physics form:** depletion width $\sqrt{2\varepsilon_s[V(x)+V_G+V_{bi}]/qN_D}$, pinch-off $V_P=\dfrac{qN_Da^2}{2\varepsilon_s}$, saturation $g_m=g_{max}\left(1-\sqrt{\dfrac{V_G+V_{bi}}{V_P}}\right)$.

**Bias:** self: $V_{GS}=-I_DR_S$. Divider: $I_D=\frac{V_G-V_{GS}}{R_S}$. Source bias: $I_D=\frac{V_{SS}-V_{GS}}{R_S}$. Current source: $I_D=\frac{V_{EE}-V_{BE}}{R_E}$.

::: exam
$\mu=g_mr_d$, $g_{m0}=2I_{DSS}/|V_P|$ and the difference quotient for $g_m$ have all appeared. Watch the units: 1 mA/V = 1 mS = 1000 µmho.
:::

::: shortcut
- **Square law in steps:** $V_{GS}=\dfrac{V_P}2$ → $I_D=\dfrac{I_{DSS}}4$, $g_m=\dfrac{g_{m0}}2$.
- **$V_{GS}=0.3V_P$ → about half of $I_{DSS}$.**
- **Saturation starts at** $V_{DS}=V_{GS}-V_P$.
:::

::: mistake
- **Losing the minus sign** of $V_P$. The ratio must be between 0 and 1.
- **Forward biasing the gate.** It must stay reverse biased.
- **"Pinch-off means zero current."** That is cut-off. At pinch-off the current is constant.
:::

::: summary
- Unipolar, voltage controlled, normally on, very high input resistance.
- $I_D=I_{DSS}(1-V_{GS}/V_P)^2$.
- $g_m=g_{m0}(1-V_{GS}/V_P)$, $g_{m0}=2I_{DSS}/|V_P|$.
- $\mu=g_mr_d$.
- Ohmic: variable resistor. Saturation: amplifier.
- Hot JFET: less current, no runaway.
:::
