## The story

::: story The three sieves in the kitchen
In a kitchen there are sieves. One keeps the big stones and lets the flour pass. Another keeps the flour and lets only water pass. A filter is a sieve for **frequencies**.

A passive filter (R, L, C) works like a tired sieve: some of the good flour is also lost, and low-frequency coils are as big as a brick. Put an **op-amp** inside, and the sieve becomes active. It can add strength, needs no coil, and does not care what is connected after it.
:::

## Active or passive?

::: define Active filter
Definition: An active filter is a frequency-selective circuit made of resistors, capacitors and an amplifier, without inductors.
Explanation: It can have gain, does not load the source, and is easily tuned. Limit: the bandwidth of the op-amp (about 1 MHz).
Simple example: A sieve with a helper who also lifts the flour.
Scientific example: Order $n$ gives a slope of $20n$ dB per decade.
:::

| | Active (R, C, op-amp) | Passive (R, L, C) |
|---|---|---|
| Gain | can be above 1 | never above 1 (RC) |
| Coils | not needed | often needed |
| Loading | no problem (buffer) | changes with load |
| Power supply | needed | not needed |
| High frequency | limited by the op-amp (below about 1 MHz) | good |
| Large power | no | yes |

## First order

**Low-pass:** an RC network and a non-inverting amplifier.

$$f_c=\frac1{2\pi RC}\qquad A=1+\frac{R_f}{R_1}\qquad|H|=\frac{A}{\sqrt{1+(f/f_c)^2}}$$

Exchange R and C to get a **high-pass**. Beyond $f_c$ the slope is **20 dB/decade**.

## Second order: Sallen-Key

Two RC sections and one op-amp. Slope **40 dB/decade**.

$$f_c=\frac{1}{2\pi\sqrt{R_1R_2C_1C_2}}$$

With equal R and equal C, the gain decides the shape: $A=3-\dfrac1Q$. For **Butterworth**, $Q=0.707$, so $A=\mathbf{1.586}$. If A reaches 3 it becomes an oscillator (the Wien bridge!).

**Order $n$** gives $20n$ dB/decade. Higher orders are made by cascading first and second order sections. An order of 5 = 2 + 2 + 1.

::: example how many dB?
**Question.** A third-order low-pass filter has $f_c=1$ kHz. How much does it weaken a 10 kHz signal?

**Step 1.** *Rule.* Each order weakens by 20 dB for each decade.

**Step 2.** *How many decades?* From 1 kHz to 10 kHz is 10 times: one decade.

**Step 3.** *Put in.* Order 3: $3\times20=\mathbf{60\ dB}$.

**Step 4.** *In plain numbers.* 60 dB = 1000 times. From 1 V only 1 mV is left.
:::

## Band filters

- **Band-pass:** high-pass followed by low-pass (wide), or one op-amp with multiple feedback (narrow). Wide: $Q<10$. Narrow: $Q>10$. $Q=\dfrac{f_0}{f_H-f_L}$, $f_0=\sqrt{f_Hf_L}$.
- **Band-stop (notch):** the **twin-T** network, $f_N=\dfrac1{2\pi RC}$. Used to remove 50 Hz hum.
- **All-pass:** same gain for all frequencies; changes only **phase**. Used to correct delay.

$$H=\frac{1-j\omega RC}{1+j\omega RC}\qquad\phi=-2\tan^{-1}(2\pi fRC)$$

- **State variable filter:** gives low-pass, high-pass and band-pass at the same time, with separate control of Q.

## The four famous shapes

::: define Butterworth, Chebyshev, Bessel and elliptic response
Definition: Butterworth: maximally flat pass band. Chebyshev: ripple in the pass band and a steeper edge. Bessel: nearly linear phase. Elliptic: ripple in both bands and the steepest edge.
Explanation: Butterworth: $|H|=\dfrac1{\sqrt{1+(f/f_c)^{2n}}}$. Its poles lie on a circle, Chebyshev's on an ellipse.
Simple example: A flat road, a bumpy quick road, a punctual bus, and a very steep one.
Scientific example: Butterworth, $n=2$, at $f=2f_c$: $\dfrac1{\sqrt{17}}=0.24$ = −12.3 dB.
:::

{{fig:filter-shapes}}

| Type | Special quality | Weakness |
|---|---|---|
| **Butterworth** | **flattest** pass band | medium sharpness |
| **Chebyshev** | sharper cut | ripple in the pass band |
| Inverse Chebyshev | flat pass band | ripple in the stop band |
| **Elliptic (Cauer)** | **sharpest** for its order | ripple in both bands |
| **Bessel** | **most linear phase**, keeps pulse shape | slowest cut |

Butterworth of order $n$: $|H|=\dfrac1{\sqrt{1+(f/f_c)^{2n}}}$. At $f_c$ it is always −3 dB, whatever the order.

::: example order needed
**Question.** A Butterworth low-pass must reduce a signal at $4f_c$ by at least 40 dB. Find the order.

**Step 1.** *Rule.* Attenuation $=20n\log_{10}\dfrac f{f_c}$.

**Step 2.** *For $4f_c$.* $\log_{10}4=0.602$, so each order gives $20\times0.602=12.04$ dB.

**Step 3.** *We need 40 dB.* $\dfrac{40}{12.04}=3.3$.

**Step 4.** *Only whole numbers exist.* 3 is too few, so $n=\mathbf4$.
:::

## Switched capacitor filters

On a chip, large and exact resistors are hard to make. A small capacitor switched to and fro by a clock moves a little charge each time. It behaves like a resistor:

$$R_{eq}=\frac{1}{f_{clk}C}$$

The cut-off depends on a **ratio of capacitors** and the clock, both very exact. Change the clock and you tune the filter.

::: example switched capacitor
**Question.** A switched capacitor has $C=1$ pF and $f_{clk}=100$ kHz. Which resistor does it replace?

**Step 1.** *Formula.* $R=\dfrac1{f_{clk}C}$.

**Step 2.** *Units first.* 100 kHz = $10^5$ Hz, 1 pF = $10^{-12}$ F.

**Step 3.** *Put in.* $R=\dfrac1{10^5\times10^{-12}}=\dfrac1{10^{-7}}=10^7$ Ω $=\mathbf{10\ M\Omega}$, on a tiny area.
:::

::: check An ECG pulse must keep its exact shape. Which filter type would you choose?
**Idea.** A pulse is a sum of many frequencies. Its shape stays only if **all** of them are delayed by the same time. That needs a phase that falls in a straight line with frequency.

**Answer.** **Bessel**: nearly linear phase, constant delay.

**Easy way to remember.** **B**utterworth = **b**est flatness. **Ch**ebyshev = ripple, steep. **Be**ssel = **be**st pulse. Elliptic = steepest, ripple in both bands.
:::

## Also asked in the exam

**Chebyshev:** steeper slope, but ripple, ringing and a worse phase. **Butterworth:** flattest pass band, $f_{3dB}=f_c$. **All-pass:** $\dfrac{V_o}{V_{in}}=-1+\dfrac{2}{1+j2\pi fRC}$.

**Band pass:** multiple feedback for Q ≤ 10, state variable for Q > 10.

**Band pass and Q.** The middle frequency is the **geometric** mean of the two cut-off frequencies: $f_c=\sqrt{f_Lf_H}$, and $Q=\dfrac{f_c}{f_H-f_L}$. Only for large Q does it nearly equal the ordinary average. Larger Q = narrower band = more selective. For Q up to 10 the multiple feedback circuit is good. Above that, take the state variable filter.

::: exam
Slope per order, matching each type with its quality, advantages over passive filters, and $f_c$.
:::

::: shortcut
- **Order × 20 dB per decade = order × 6 dB per octave.** 80 dB/decade: order 4.
- **Sallen-Key, equal parts, Butterworth:** gain 1.586.
- **Band pass wide:** high pass + low pass in a chain. **Band stop:** both parallel, added.
:::

::: mistake
- **"Active filters use inductors."** Avoiding them is the main reason to use active filters.
- **Butterworth has ripple.** No; Chebyshev has.
- **Counting sections as orders.** Count the poles.
:::

::: summary
- $f_c=1/2\pi RC$; $20n$ dB/decade for order $n$.
- Butterworth flat, Chebyshev ripple but sharp, elliptic sharpest, Bessel linear phase.
- Sallen-Key equal parts: $A=3-1/Q=1.586$ for Butterworth.
- All-pass changes phase only; twin-T makes a notch.
- Switched capacitor: $R=1/(fC)$.
:::
