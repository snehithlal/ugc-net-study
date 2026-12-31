## The story

::: story The loudspeaker at the village fair
At a village fair a man whispers into a microphone, and the whole ground hears him. His voice did not become stronger. The amplifier took power from a **battery** and shaped it into a large copy of his small voice.

This is the most important idea here: an amplifier does not create energy. It uses the small signal as a **pattern** and the supply as the **material**. A good amplifier copies the pattern exactly, and wastes little of the material. Sadly, these two wishes fight each other, and that fight gives us the classes A, B, AB and C.
:::

## Three configurations of a BJT

| | CE | CB | CC (emitter follower) |
|---|---|---|---|
| Input / output | base / collector | emitter / collector | base / emitter |
| Voltage gain | high | high | **about 1** |
| Current gain | high ($\beta$) | **about 1** ($\alpha$) | high ($1+\beta$) |
| Power gain | **highest** | medium | low |
| Input resistance | medium (≈1 kΩ) | **lowest** (≈25 Ω) | **highest** (≈100 kΩ) |
| Output resistance | medium-high | **highest** | **lowest** |
| Phase shift | **180°** | 0° | 0° |
| Use | general gain | high frequency | buffer, impedance matching |

FETs match them: common source ↔ CE, common gate ↔ CB, common drain ↔ CC.

## Gain formulas (small signal)

$$r_e=\frac{26\text{ mV}}{I_E}\qquad g_m=\frac{I_C}{V_T}=\frac1{r_e}\qquad r_\pi=\beta r_e$$

- CE: $A_v=-\dfrac{R_C\parallel R_L}{r_e}$. With an unbypassed $R_E$: $A_v\approx-\dfrac{R_C}{r_e+R_E}$. The gain falls but becomes steady and the input resistance rises to $\beta(r_e+R_E)$.
- CC: $A_v=\dfrac{R_E}{R_E+r_e}\approx1$.
- With h-parameters: $A_i=\dfrac{-h_{fe}}{1+h_{oe}R_L}$, $A_v=\dfrac{A_iR_L}{Z_i}$.

::: example CE gain
**Question.** $I_E=1.3$ mA, $R_C=4$ kΩ, no load, emitter bypassed. Find the gain.

**Step 1.** *Small resistance of the emitter.* $r_e=\dfrac{26\text{ mV}}{I_E}=\dfrac{26}{1.3}=20$ Ω.

**Step 2.** *Formula.* $A_v=-\dfrac{R_C}{r_e}$.

**Step 3.** *Units first.* 4 kΩ = 4000 Ω.

**Step 4.** *Put in.* $A_v=-\dfrac{4000}{20}=\mathbf{-200}$.

**What does the minus mean?** The output is turned over by 180°.
:::

## Several stages

Total gain = **product** of gains, or **sum** of dB. Bandwidth becomes **smaller**:

$$f_H'=f_H\sqrt{2^{1/n}-1}\qquad f_L'=\frac{f_L}{\sqrt{2^{1/n}-1}}$$

For $n=2$: 0.644. For $n=3$: 0.51.

| Coupling | Note |
|---|---|
| RC | cheap; blocks DC; audio |
| Transformer | good matching; heavy; poor response |
| Direct | works down to DC; but drifts |

**Darlington pair:** two transistors as one; $\beta=\beta_1\beta_2$; very high input resistance; $V_{BE}=1.4$ V.
**Cascode:** CE followed by CB; wide band, because it has little **Miller effect**.
**Differential amplifier:** amplifies the difference; high CMRR; the first stage of op-amps.

## Frequency response

{{fig:amp-response}}

- **Low frequency** fall: **coupling and bypass capacitors**.
- **High frequency** fall: **transistor and stray capacitances**.
- **Bandwidth** $=f_H-f_L$, between the −3 dB points.

**Miller effect:** a capacitor between input and output of an inverting amplifier looks $(1+|A|)$ times bigger at the input: $C_{in}=C_f(1+|A|)$. It limits the CE stage at high frequency.

Transistor limits: $f_T=\beta f_\beta=\dfrac{g_m}{2\pi(C_\pi+C_\mu)}$. $f_T$ is where the CE current gain falls to 1.

## Classes of power amplifiers

The class says for how much of each cycle the transistor conducts.

| Class | Conducts | Best efficiency | Distortion |
|---|---|---|---|
| **A** | 360° | 25% (resistor load), 50% (transformer) | lowest |
| **B** | 180° | **78.5%** ($\pi/4$) | crossover |
| **AB** | a little over 180° | 50 to 78.5% | small |
| **C** | below 180° | up to near 100% | very high; needs a tuned circuit |
| **D** | works as a switch (PWM) | above 90% | low after filter |

- **Class A:** wastes power even with no signal. The transistor is **hottest with no signal**.
- **Class B push-pull:** two transistors, one for each half. Even harmonics cancel. Between the halves, both are off until 0.7 V: **crossover distortion**.
- **Class AB** gives a small bias to remove crossover distortion. Used in audio.
- **Class C:** radio transmitters; an LC circuit restores the sine wave.

**Class B numbers:** $P_{o(max)}=\dfrac{V_{CC}^2}{2R_L}$, $P_{in}=\dfrac{2V_{CC}^2}{\pi R_L}$. The largest heat in each transistor is $\approx0.2P_{o(max)}$.

::: example class B output
**Question.** A push-pull class B amplifier has ±20 V supplies and an 8 Ω load. Find the maximum output and the heat rating of each transistor.

**Step 1.** *Formula.* $P_o=\dfrac{V_{CC}^2}{2R_L}$.

**Step 2.** *Put in.* $\dfrac{20^2}{2\times8}=\dfrac{400}{16}=\mathbf{25\ W}$.

**Step 3.** *Heat rule.* Each transistor must bear 0.2 of it: $0.2\times25=\mathbf{5\ W}$.
:::

**Distortion:** harmonic (new frequencies that are multiples), intermodulation (sums and differences), phase, frequency. $THD=\sqrt{D_2^2+D_3^2+\dots}$.

::: check Your phone charger's earphone amplifier must save battery. Would class A be a good choice?
**No.** It takes full current even in silence. Class D or AB is used.
:::

## What the papers keep asking

1. **CE, CB, CC compared** (gain, resistance, phase).
2. **Classes in order.** Conduction angle: A 360° > AB > B 180° > C. Efficiency goes the other way: A < AB < B < C < D.
3. **Gain of a FET stage:** $A_v=-g_m(r_d\parallel R_D)$, output resistance $r_d\parallel R_D$.
4. **dB:** several stages: multiply the gains, or add the dB.

| | CE | CB | CC |
|---|---|---|---|
| Voltage gain | high | high | **below 1** |
| Current gain | high | **below 1** | high |
| Input resistance | medium | **low** | **high** |
| Output resistance | medium to high | high | **low** |
| Phase | **180°** | 0° | 0° |
| Used for | normal amplifier | high frequency | buffer |

CS, CG and CD of the FET behave in the same way.

## More solved examples

::: try a FET stage
$g_m=4$ mA/V, $r_d=20$ kΩ, $R_D=5$ kΩ. Find the gain and the output resistance.
---
**Step 1.** Parallel: $\dfrac{20\times5}{25}=4$ kΩ.

**Step 2.** $A_v=-4\times4=\mathbf{-16}$.

**Step 3.** $R_o=\mathbf{4\ k\Omega}$.

**If $g_{os}$ is given:** $r_d=1/g_{os}$. 50 µS means 20 kΩ.
:::

::: try gains in a chain
Three stages have 20 dB, a gain of 50, and a gain of 0.5. Find the total gain and the dB.
---
**Step 1.** 20 dB = 10 times.

**Step 2.** $10\times50\times0.5=\mathbf{250}$.

**Step 3.** $20\log250=\mathbf{48\ dB}$. Check: $20+34-6=48$.
:::

::: try efficiency
A class B amplifier gives 10 W to the load at full output (ideal). What does it take from the supply? How much heat do the transistors make?
---
**Step 1.** 78.5%: $10/0.785=\mathbf{12.7\ W}$.

**Step 2.** Heat: $\mathbf{2.7\ W}$, shared by two transistors.

A class A stage with 25% would need 40 W and make 30 W of heat.
:::

::: try the parts of class D
Put in order: low pass filter, comparator with a sawtooth, switching stage, audio input.
---
Audio → **comparator** (compares it with a sawtooth and makes pulses of different width, PWM) → **switching stage** (only on or off, so little heat) → **low pass filter** (takes the average, the music comes back) → loudspeaker.
:::

## Also asked in the exam

**Class D:** saw-tooth generator, comparator, switching amplifier, low pass filter. **Hybrid-π model** = Giacoletto model.

**Bootstrapping.** The bias resistors stand in parallel with the input and spoil a high input resistance. So the output of an emitter follower is fed back, through a capacitor, to the lower end of the bias resistor. Both ends then move together, almost no signal current flows in it, and it looks many times larger. It is used with a **Darlington pair**. The name: to pull yourself up by the straps of your own boots.

**Raising the input resistance of a CE stage, strongest first:** bootstrapping → Darlington (β²) → emitter resistor without a bypass capacitor ($\beta R_E$) → small bias current ($r_\pi=\beta V_T/I_C$).

::: exam
Which configuration has which property, order of gains, the efficiency of each class, and crossover distortion.
:::

::: mistake
- **"The emitter follower has no use because its gain is 1."** It gives current gain and matching.
- **50% for every class A.** 25% for a resistor load.
- **Adding gains.** Multiply them; add only dB.
:::

::: summary
- CE: 180°, highest power gain. CB: high frequency. CC: buffer.
- $r_e=26\text{ mV}/I_E$, $A_v=-R_C/r_e$.
- Low end: coupling capacitors. High end: internal capacitances, Miller.
- A 25/50%, B 78.5%, C near 100%, AB removes crossover.
- Class B: $V_{CC}^2/2R_L$; transistor heat $0.2P_o$.
:::
