## The story

::: story From a wild river to a calm tap
The mains is a wild river that changes direction 50 times a second. Your phone needs a calm tap that always flows one way at the same pressure.

Four workers do the job, one after another. The **transformer** brings the height down. The **rectifier** is a one-way gate that stops the backward flow. The **filter** is a pond that smooths the waves. The **regulator** is a careful person who keeps the level fixed whatever happens. Open any charger and you will find these four.
:::

{{fig:psu-chain}}

## Half wave rectifier

::: define Rectifier
Definition: A rectifier is a circuit that converts alternating voltage into pulsating direct voltage by means of diodes.
Explanation: **Ripple factor** $r=\dfrac{V_{ac}}{V_{dc}}$: 1.21 (half wave), 0.482 (full wave). **Efficiency** at most 40.6% and 81.2%. **PIV**: $V_m$ (half wave, bridge), $2V_m$ (centre tap).
Simple example: A door that lets people in, but never out.
Scientific example: 12 V RMS in a bridge: $V_m=17$ V, $V_{dc}=\dfrac{2V_m}\pi=10.8$ V (ideal diodes).
:::

One diode. Only one half of each cycle passes.

$$V_{dc}=\frac{V_m}{\pi}=0.318V_m\qquad V_{rms}=\frac{V_m}2$$

- Efficiency 40.6%. **Ripple factor 1.21** (more ripple than DC!).
- Ripple frequency = $f$ (50 Hz).
- PIV = $V_m$.
- The transformer core may saturate, because DC flows in it.

## Full wave rectifiers

**Centre-tap:** two diodes and a centre-tapped transformer.
**Bridge:** four diodes and an ordinary transformer.

$$V_{dc}=\frac{2V_m}\pi=0.637V_m\qquad V_{rms}=\frac{V_m}{\sqrt2}$$

| | Half wave | Centre-tap | Bridge |
|---|---|---|---|
| Diodes | 1 | 2 | 4 |
| $V_{dc}$ | $V_m/\pi$ | $2V_m/\pi$ | $2V_m/\pi$ |
| Ripple factor | 1.21 | 0.48 | 0.48 |
| Efficiency | 40.6% | 81.2% | 81.2% |
| Ripple frequency | $f$ | $2f$ | $2f$ |
| **PIV** | $V_m$ | **$2V_m$** | $V_m$ |
| Diode drops | 1 | 1 | **2** |
| TUF | 0.287 | 0.693 | 0.812 |

**PIV** (peak inverse voltage) is the largest reverse voltage a diode must stand. $V_m$ of the centre-tap is the peak of **one half** of the winding.

- **Ripple factor** $=\dfrac{\text{RMS of AC part}}{\text{DC}}=\sqrt{\left(\dfrac{V_{rms}}{V_{dc}}\right)^2-1}$. Smaller is better.
- **Efficiency** = DC power out ÷ AC power in.
- **Form factor** = RMS/average: 1.57 half wave, 1.11 full wave.

If the resistances of source and diode are included: $I_m=\dfrac{V_m}{R_S+R_f+R_L}$ (in a bridge, $2R_f$).

::: example a bridge
**Question.** A bridge rectifier gets 12 V RMS. Find the average output (ideal diodes) and the PIV.

**Step 1.** *RMS into peak.* $V_m=12\times1.414=17$ V.

**Step 2.** *Average of a full wave.* $V_{dc}=\dfrac{2V_m}\pi=0.637\times17=\mathbf{10.8\ V}$.

**Step 3.** *PIV of a bridge.* A blocking diode sees the full peak once: $V_m=\mathbf{17\ V}$. (Centre tap: twice.)

**Shortcut.** Full wave: DC = 0.9 × RMS.
:::

## Filters

::: define Ripple
Definition: Ripple is the remaining alternating component in the output voltage of a rectifier.
Explanation: With a capacitor $V_{r(pp)}\approx\dfrac I{f_rC}$, with $f_r=100$ Hz for full wave in India. A choke filter suits **large** currents, a capacitor filter small ones.
Simple example: Small waves on a lake that should be flat.
Scientific example: 100 mA, 1000 µF, 100 Hz: $\dfrac{0.1}{100\times10^{-3}}=1$ V.
:::

**Capacitor filter:** the capacitor charges to the peak and feeds the load between peaks.

$$V_{r(pp)}=\frac{I_{dc}}{f_rC}\qquad\text{ripple factor}=\frac1{2\sqrt3f_rR_LC}\qquad V_{dc}=V_m-\frac{V_{r(pp)}}2$$

$f_r$ is the ripple frequency (100 Hz for full wave). Larger C, larger $R_L$ or a higher frequency gives less ripple. But a very large C causes large, short current pulses in the diodes.

With a capacitor filter, the PIV of a **half wave** rectifier becomes $2V_m$.

**Inductor filter:** in series; good for **heavy** loads (large current). **Capacitor:** good for light loads. **LC** and **CLC (π)** filters are better than either. A **bleeder resistor** discharges the capacitor when power is off.

## Regulators

::: define Line and load regulation
Definition: Line regulation is the change of the output voltage for a given change of the input voltage. Load regulation is its change between no load and full load.
Explanation: In per cent: $\dfrac{V_{NL}-V_{FL}}{V_{FL}}\times100$. Ideal: 0.
Simple example: A good driver keeps his speed uphill and with passengers.
Scientific example: 12.0 V without load, 11.8 V with full load: $\dfrac{0.2}{11.8}\times100=1.7\%$.
:::

Two measures:

$$\text{Line regulation}=\frac{\Delta V_o}{\Delta V_{in}}\qquad\text{Load regulation}=\frac{V_{NL}-V_{FL}}{V_{FL}}\times100\%$$

Ideal: both zero.

- **Zener (shunt) regulator:** simple, small currents.
- **Series regulator:** a transistor in series acts as a variable resistor. An error amplifier compares a part of the output with a reference and corrects the transistor.

**Three-terminal ICs:**

| IC | Output |
|---|---|
| **78xx** | fixed **positive**: 7805 = +5 V, 7812 = +12 V |
| **79xx** | fixed **negative**: 7905 = −5 V |
| **LM317** | adjustable positive, 1.25 to 37 V |
| **LM337** | adjustable negative |
| **723** | general purpose, 2 to 37 V |

LM317: $V_o=1.25\left(1+\dfrac{R_2}{R_1}\right)+I_{adj}R_2$.

They need the input about **2 to 3 V above** the output (**dropout voltage**). An **LDO** needs much less. The lost power $(V_{in}-V_o)I$ becomes heat, so a heat sink is needed. Protections: current limit, **foldback**, thermal shutdown.

::: example LM317
**Question.** $R_1=240$ Ω, $R_2=720$ Ω. Find the output (ignore $I_{adj}$).

**Step 1.** *Formula.* $V_o=1.25\left(1+\dfrac{R_2}{R_1}\right)$.

**Step 2.** *The fraction.* $\dfrac{720}{240}=3$.

**Step 3.** *Put in.* $V_o=1.25\times(1+3)=\mathbf{5\ V}$.
:::

::: check A 7805 gets 12 V and gives 1 A. How much heat must it lose?
**Idea.** In a series regulator the same current flows through regulator and load. The regulator takes the rest of the voltage.

**Step 1.** Voltage across it: $12-5=7$ V.

**Step 2.** Heat: $P=7\times1=7$ W.

**Step 3.** Load: $5\times1=5$ W. Efficiency: $\dfrac5{12}=42\%$.

[[7 W of heat]]

**Shortcut.** Efficiency of a linear regulator = $\dfrac{V_o}{V_i}$. A 7805 needs at least about 2 V more at its input: 7 V. "78" = positive, "79" = negative, the last digits = volts.
:::

## Wave shapers from diodes

- **Voltage doubler:** output about $2V_m$. An $n$-stage multiplier gives $nV_m$.
- **Clipper** cuts a part of the wave. **Clamper** moves its DC level.

## What the papers keep asking

1. **Frequency at the output:** half wave: the same. Full wave and bridge: **twice**.
2. **PIV:** half wave and bridge $V_m$, centre tap $2V_m$.
3. **Peak output:** centre tap $V_m-0.7$, bridge $V_m-1.4$.
4. **RMS current:** half wave $I_m/2$, full wave $I_m/\sqrt2$.
5. **Precision rectifiers** with an op-amp, and ripple rejection.

## More solved examples

::: try a bridge with real diodes
The transformer gives 12 V RMS to a bridge with silicon diodes and 100 Ω. Find the peak and the average output, and the PIV.
---
**Step 1.** $V_m=12\sqrt2=17$ V.

**Step 2.** Two diodes conduct: peak $17-1.4=\mathbf{15.6\ V}$.

**Step 3.** Average: $\dfrac{2\times15.6}\pi=\mathbf{9.9\ V}$, so 99 mA.

**Step 4.** PIV: about $17-0.7=\mathbf{16.3\ V}$.
:::

::: try choose the capacitor
A full-wave supply at 50 Hz gives 1 A. The ripple may be 2 V from peak to peak. Which C?
---
**Step 1.** *Ripple frequency of a full wave.* $2\times50=100$ Hz.

**Step 2.** *Between two humps the capacitor alone feeds the load.* It loses $V_r=\dfrac I{fC}$.

**Step 3.** *Make C the subject.* $C=\dfrac I{fV_r}=\dfrac1{100\times2}=0.005$ F $=\mathbf{5000\ \mu F}$. (Take 4700 µF.)
:::

::: try heat in a regulator
A 7805 gets 12 V and gives 5 V at 0.8 A. How much heat? How large is the efficiency?
---
**Step 1.** *Voltage that the regulator takes.* $12-5=7$ V.

**Step 2.** *The same current flows through it.* $7\times0.8=\mathbf{5.6\ W}$. It needs a heat sink.

**Step 3.** *Efficiency.* Out 4 W, in 9.6 W: $\dfrac4{9.6}=\mathbf{42\%}$. A switching supply would reach about 85%.

**Shortcut.** Efficiency of a linear regulator = $V_o\div V_i$ = 5/12.
:::

::: try ripple rejection
A regulator has 60 dB ripple rejection and gets 1 V ripple. What is left?
---
**Step 1.** *From dB to times.* 60 dB: $10^{60/20}=10^3=1000$ times.

**Step 2.** *Divide.* 1 V ÷ 1000 = 0.001 V.

**Answer.** $\mathbf{1\ mV}$.
:::

## Also asked in the exam

**Ripple rejection** = input ripple/output ripple. **Choke-input filter:** $X_L\gg X_C$. **Precision rectifier:** an op-amp with diodes, works for millivolts. An absolute-value circuit has the gain 1.

::: exam
The big table: ripple factor, efficiency, PIV and ripple frequency. Also 78/79 numbers, and which diode conducts for how long (each conducts for half a cycle).
:::

::: shortcut
- **Learn one line:** half wave: 0.318, 1.21, 40.6%, $V_m$. Full wave: 0.636, 0.48, 81.2%, $2V_m$ (bridge $V_m$).
- **Ripple frequency:** half wave 50 Hz, full wave 100 Hz.
- **RMS × 1.41 = peak. Peak × 0.636 = DC.** So 0.9 × RMS = DC (full wave).
- **Load ×2 → ripple ×2. C ×2 → ripple half.**
:::

::: mistake
- **Using RMS where the formula has $V_m$.** Multiply by 1.414 first.
- **PIV of a bridge as $2V_m$.** That is the centre-tap.
- **"78xx is negative."** 78 positive, 79 negative.
:::

::: summary
- Half wave: $V_m/\pi$, 1.21, 40.6%. Full wave: $2V_m/\pi$, 0.48, 81.2%.
- PIV: $V_m$, $2V_m$ (centre-tap), $V_m$ (bridge).
- Ripple frequency $f$ or $2f$. $V_r=I/(f_rC)$.
- C filter: light load. L filter: heavy load.
- 78xx positive, 79xx negative, LM317: $1.25(1+R_2/R_1)$.
:::
