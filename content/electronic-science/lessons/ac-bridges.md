## The story

::: story The honest shopkeeper's balance
Old shopkeepers used a balance with two pans. Rice on one side, iron weights on the other. When the beam stands level, the rice is right. Notice something beautiful: it does not matter how strong gravity is, or whether the beam is painted. You only look for **"no difference"**.

An electrical bridge is such a balance. The detector must show **zero**. A cheap detector is enough, and changes in the supply do not matter. In 1843 Charles Wheatstone made this method famous (he always said honestly that Samuel Christie had invented it). In this lesson we learn which balance is best for tiny resistances, huge ones, coils and capacitors.
:::

## The rule of balance

{{fig:bridge}}

$$Z_1Z_4=Z_2Z_3$$

**Opposite arms multiply to the same value.** For AC this means two conditions:

- magnitudes: $|Z_1||Z_4|=|Z_2||Z_3|$
- angles: $\theta_1+\theta_4=\theta_2+\theta_3$

So two adjustments are needed. Detectors: headphones, tuned amplifier, CRO.

## Which bridge for what?

| Bridge | Measures | Remember |
|---|---|---|
| **Wheatstone** | medium R (1 Ω to 1 MΩ) | $R_x=R_2R_3/R_1$ |
| **Kelvin double** | **very low R** (below 1 Ω) | removes lead and contact resistance |
| **Megger, loss of charge** | **very high R** (insulation) | |
| **Maxwell** (with capacitor) | L, **medium Q (1 to 10)** | $L_x=R_2R_3C_1$ |
| **Hay** | L, **high Q (> 10)** | needs the frequency |
| **Anderson** | L, **low Q** (below 1) | uses a fixed capacitor |
| **Owen** | L, wide range | two capacitors |
| **De Sauty** | C without loss | simplest |
| **Schering** | **C and dissipation factor** | high voltage, insulation |
| **Wien** | **frequency** | $f=1/2\pi RC$; oscillators |
| **Heaviside, Campbell** | mutual inductance | |

**Maxwell-Wien formulas:** $L_x=R_2R_3C_1$, $R_x=\dfrac{R_2R_3}{R_1}$, $Q=\omega C_1R_1$. They do **not** contain the frequency: good.

**Why not Maxwell for high Q?** The angles would need an enormous $R_1$. **Hay** puts $R_1$ **in series** with $C_1$.

**Schering:** $C_x=C_3\dfrac{R_4}{R_2}$ form; loss $D=\tan\delta=\omega C_xR_x$.

**Q and D:** coil $Q=\dfrac{\omega L}R$; capacitor $D=\omega CR=\dfrac1Q$.

::: example Maxwell bridge
**Question.** $R_1=10$ kΩ, $R_2=R_3=1$ kΩ, $C_1=0.1$ µF. Find $L_x$ and $R_x$.

**Step 1.** *Formulas.* $L_x=R_2R_3C_1$ and $R_x=\dfrac{R_2R_3}{R_1}$.

**Step 2.** *Units first.* 1 kΩ = $10^3$ Ω, 0.1 µF = $10^{-7}$ F.

**Step 3.** *Coil.* $L_x=10^3\times10^3\times10^{-7}=\mathbf{0.1\ H}$.

**Step 4.** *Its resistance.* $R_x=\dfrac{10^6}{10^4}=\mathbf{100\ \Omega}$.
:::

## Kelvin double bridge: the small problem of wires

To measure 0.01 Ω, wires of 0.02 Ω would spoil everything. **Four terminals:** two carry the current, two feel the voltage. The second pair of arms, with the same ratio, cancels the resistance of the joining wire.

## Potentiometer: measuring without taking anything

A known, even voltage drop along a wire is compared with the unknown EMF. At balance **no current flows**, so the source is not loaded: it reads the true EMF.

$$\frac{E_1}{E_2}=\frac{l_1}{l_2}$$

First **standardise** it with a standard cell (Weston, 1.0186 V). Uses: EMF, low resistance (compare the drops), calibrating meters. A voltmeter always draws a little current; a potentiometer does not.

## Errors and the Wagner earth

Stray capacitance, leakage, magnetic pick-up. **Wagner earth connection** brings the detector to earth potential, so that stray capacitance has no effect. Shielding, twisted wires.

**Q meter:** series resonance: $Q=\dfrac{V_C}V$. Also finds the coil's own capacitance: $C_d=\dfrac{C_1-4C_2}3$ (second reading at twice the frequency).

::: check You need the resistance of an aluminium busbar, about 50 µΩ. Which bridge?
**Kelvin double bridge.**
:::

## Also asked in the exam

**Which bridge?** Maxwell: medium Q (1 to 10). Hay: high Q. Anderson: low Q, a changed Maxwell bridge, more complex. Schering: capacitance, dielectric loss, insulation. Owen: inductance. Wien: frequency, oscillators, and a *notch* filter.

**Why is the wire of a potentiometer long?** The same voltage is spread over more centimetres. So there are fewer millivolts for each centimetre, and a small voltage moves the balance point further. **Longer wire = more sensitive and more exact.**

**Power factor of a coil:** $\cos\varphi=\dfrac rZ\approx\dfrac r{\omega L}=\dfrac1Q$. So a good coil has a large Q and a small power factor. The inductance grows with the **square** of the number of turns.

::: exam
Matching bridge with use is almost sure to come. Also both balance conditions, and formulas of Maxwell and Wien.
:::

::: mistake
- **Maxwell for high Q, Hay for medium.** The reverse.
- **Only magnitudes in AC.** Check the angles.
- **Adjacent arms multiplied.** Opposite ones.
:::

::: summary
- $Z_1Z_4=Z_2Z_3$, magnitudes and angles.
- Kelvin low, Megger high R. Maxwell medium, Hay high, Anderson low Q.
- Schering: C and loss. Wien: frequency.
- $L_x=R_2R_3C_1$.
- Potentiometer takes no current.
- Wagner earth: stray capacitance.
:::
