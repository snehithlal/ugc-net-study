## The story

::: story The amplifier that stole from itself
In August 1927 Harold Black was on the ferry to his work in New York. For six years he had tried to make telephone amplifiers without distortion. Suddenly he saw the answer and wrote it on his newspaper: **make far too much gain, then give most of it back.** The error corrects itself.

People thought it was mad to waste gain. The patent office took nine years. But the idea, **negative feedback**, made long-distance calls possible. Later such amplifiers did mathematics, adding, subtracting and integrating, in the computers that aimed guns; so they were called **operational amplifiers**. One of them now costs a few rupees.
:::

## The big idea

::: idea
An op-amp looks at its two inputs and **shouts the difference**. Its gain is so huge (about 100,000) that a hair's difference sends the output to the limit.

That sounds useless, until we feed some output back to the − input. Now the op-amp works like a driver who keeps correcting the steering: it moves the output until both inputs are equal. The **resistors**, not the chip, decide the gain.
:::

::: recall gain in decibels
Voltage gain in dB $=20\log_{10}(V_o/V_i)$. So 10 times is 20 dB, 100 times is 40 dB, and $10^5$ times is 100 dB.
:::

## Ideal and real op-amps

::: define Operational amplifier
Definition: An operational amplifier (op-amp) is a directly coupled amplifier with very high gain, a differential input, and usually a single output.
Explanation: Ideal: infinite gain, input resistance, bandwidth, CMRR and slew rate; zero output resistance and offset. $V_o=A(V_+-V_-)$.
Simple example: A very strong judge: the smallest difference decides.
Scientific example: $A=10^5$: to give 10 V, only 0.1 mV difference is needed.
:::

| Property | Ideal | Typical 741 |
|---|---|---|
| Open-loop gain | infinite | about $2\times10^5$ (106 dB) |
| Input resistance | infinite | about 2 MΩ |
| Output resistance | 0 | about 75 Ω |
| Gain-bandwidth | infinite | about 1 MHz |
| CMRR | infinite | about 90 dB |
| Slew rate | infinite | 0.5 V/µs |

## Two golden rules

::: define Virtual ground
Definition: A virtual ground is a point of a circuit that is held at zero volts by feedback, although it is not connected to ground.
Explanation: Because of the huge gain $V_+\approx V_-$ (**virtual short**), as long as there is negative feedback and no saturation. No current flows into the inputs.
Simple example: A scale that a quick hand always keeps level.
Scientific example: Inverting amplifier: the minus input is at 0 V, so $I=\dfrac{V_{in}}{R_1}$ flows on through $R_f$.
:::

These hold when there is **negative feedback** and the output is not stuck at the supply:

1. **No current flows into the inputs.**
2. **Both inputs are at the same voltage.**

If the + input is grounded, the − input is also at 0 V, even though no wire joins it to ground. This is the **virtual ground**.

## Inverting amplifier

{{fig:opamp-inverting}}

The − input is at 0 V, so the current through $R_1$ is $V_{in}/R_1$. None enters the op-amp, so all of it flows through $R_f$:

$$V_o=-\frac{R_f}{R_1}V_{in}$$

The input resistance of this circuit is just $R_1$.

::: example inverting gain
**Question.** Inverting amplifier: $R_1=10$ kΩ, $R_f=100$ kΩ, $V_{in}=0.2$ V. Find the output.

**Step 1.** *Formula.* Gain $=-\dfrac{R_f}{R_1}$.

**Step 2.** *Put in.* $-\dfrac{100}{10}=-10$.

**Step 3.** *Output.* $V_o=-10\times0.2=\mathbf{-2\ V}$.

**Step 4.** *Is it possible?* With ±15 V supplies the output can go to about ±14 V. −2 V is fine.

**Trap.** With $V_{in}=2$ V the formula says −20 V. The op-amp stops near −14 V. This is **saturation**. Always check it.
:::

## Non-inverting amplifier

{{fig:opamp-noninverting}}

$$V_o=\left(1+\frac{R_f}{R_1}\right)V_{in}$$

- The gain is always 1 or more, and there is no sign change.
- The input resistance is very high.
- With $R_f=0$ and $R_1$ removed, the gain is exactly 1. This is the **voltage follower** or buffer. It lets a weak source drive a heavy load.

::: example both gains together
**Question.** $R_f=90$ kΩ and $R_1=10$ kΩ. Find the gain of the inverting and of the non-inverting circuit.

**Step 1.** *The fraction.* $\dfrac{R_f}{R_1}=\dfrac{90}{10}=9$.

**Step 2.** *Inverting.* $-\dfrac{R_f}{R_1}=\mathbf{-9}$.

**Step 3.** *Non-inverting.* $1+\dfrac{R_f}{R_1}=1+9=\mathbf{10}$.

**Trap.** Forgetting the 1 is the most common slip.
:::

## Doing maths with op-amps

- **Summing (inverting) amplifier:** $V_o=-R_f\left(\dfrac{V_1}{R_1}+\dfrac{V_2}{R_2}+\dots\right)$
- **Difference amplifier:** $V_o=\dfrac{R_f}{R_1}(V_2-V_1)$ when the resistor pairs match
- **Integrator** (capacitor as feedback): $V_o=-\dfrac{1}{RC}\displaystyle\int V_{in}\,dt$. A square wave becomes a triangle.
- **Differentiator** (capacitor at the input): $V_o=-RC\,\dfrac{dV_{in}}{dt}$. A triangle becomes a square. It amplifies noise, so it is used less.
- **Log amplifier:** a diode or transistor as feedback.

::: example summing amplifier
**Question.** Summing amplifier: $R_f=20$ kΩ, $R_1=10$ kΩ, $R_2=5$ kΩ, $V_1=1$ V, $V_2=0.5$ V. Find the output.

**Step 1.** *Formula.* $V_o=-R_f\left(\dfrac{V_1}{R_1}+\dfrac{V_2}{R_2}\right)$.

**Step 2.** *First current.* $\dfrac1{10}=0.1$ mA.

**Step 3.** *Second current.* $\dfrac{0.5}5=0.1$ mA.

**Step 4.** *Add and multiply.* $V_o=-20\times(0.1+0.1)=\mathbf{-4\ V}$. (kΩ × mA = V.)
:::

## Limits of a real op-amp

::: define Slew rate
Definition: The slew rate is the maximum rate at which the output voltage of an op-amp can change, usually given in volts per microsecond.
Explanation: $SR=\dfrac{dV_o}{dt}\Big|_{max}$. A sine needs $2\pi fV_p\le SR$. It is a **large signal** limit; the gain-bandwidth product is the small signal limit.
Simple example: However hard you press, the car has a top acceleration.
Scientific example: 741 (0.5 V/µs) and 10 V peak: $f_{max}=\dfrac{0.5\times10^6}{2\pi\times10}=7.96$ kHz.
:::

**Slew rate (SR):** the fastest the output can move, in V/µs. For an undistorted sine wave of peak $V_p$:

$$f_{max}=\frac{SR}{2\pi V_p}$$

**Gain-bandwidth product (GBW):** gain × bandwidth stays constant. With 1 MHz GBW, a non-inverting gain of 100 leaves only 10 kHz.

**CMRR:** how well it ignores a signal common to both inputs: $CMRR=20\log_{10}(A_d/A_{cm})$.

**Input offset voltage:** the small voltage needed between the inputs to make the output zero.

::: example slew rate limit
**Question.** SR = 0.5 V/µs and the output peak is 10 V. Highest clean frequency?

**Step 1.** *Formula.* $f_{max}=\dfrac{SR}{2\pi V_p}$.

**Step 2.** *Units first.* 0.5 V in one µs = $0.5\times10^6$ V in one second.

**Step 3.** *Bottom.* $2\pi\times10=62.8$.

**Step 4.** *Divide.* $\dfrac{500000}{62.8}=7960$ Hz $=\mathbf{7.96\ kHz}$.

**Remember.** Halve the output, and the limit doubles.
:::

## What the papers keep asking

1. **Several inputs or strange feedback:** use the two golden rules, one node, one equation.
2. **Finite gain:** $A_f=\dfrac{A}{1+A\beta}$.
3. **Gain-bandwidth product:** gain × bandwidth stays the same.
4. **Slew rate:** $2\pi fV_m$.
5. **Blocks in order:** differential amplifier → second (gain) stage → level shifter → push-pull output.
6. **Statements:** ideal CMRR and gain are **infinite**, ideal output resistance is 0.

## More solved examples

::: try an adder
Inputs 1 V through 10 kΩ and −2 V through 20 kΩ, feedback 30 kΩ, plus input at ground. Find the output.
---
**Step 1.** The minus input is a virtual ground. Currents into it: $\dfrac1{10}=0.1$ mA and $\dfrac{-2}{20}=-0.1$ mA.

**Step 2.** Sum: 0. So nothing flows through the feedback resistor.

**Answer.** $V_o=\mathbf{0\ V}$. As a formula: $-30\left(\dfrac1{10}-\dfrac2{20}\right)=0$.
:::

::: try an op-amp with small gain
Non-inverting circuit, $R_f=9$ kΩ, $R_1=1$ kΩ, but the op-amp has a gain of only 90. Find the real gain.
---
**Step 1.** *Part fed back.* $\beta=\dfrac{R_1}{R_1+R_f}=\dfrac1{10}$.

**Step 2.** *Ideal gain.* $\dfrac1\beta=10$. But A is only 90, so use the full formula.

**Step 3.** $A_f=\dfrac A{1+A\beta}=\dfrac{90}{1+9}=\mathbf9$. That is 10% less than ideal.

**Shortcut.** Error ≈ $\dfrac1{1+A\beta}$ = 1/10.
:::

::: try bandwidth
An op-amp has a gain-bandwidth product of 1 MHz. Which bandwidth is left for a gain of 50? What is its open-loop bandwidth if the DC gain is 100 dB?
---
**Step 1.** *Rule.* Gain × bandwidth stays 1 MHz.

**Step 2.** *Gain 50.* $\dfrac{1\text{ MHz}}{50}=\mathbf{20\ kHz}$.

**Step 3.** *100 dB as a number.* $10^{100/20}=10^5$.

**Step 4.** *Open loop.* $\dfrac{10^6}{10^5}=\mathbf{10\ Hz}$.
:::

::: try slew rate or bandwidth?
The 741 has 0.5 V/µs. Up to which frequency can it give 10 V peak? And 1 V peak?
---
**Step 1.** $f=\dfrac{SR}{2\pi V_m}=\dfrac{0.5\times10^6}{2\pi\times10}=\mathbf{7.96\ kHz}$.

**Step 2.** For 1 V: ten times more, 79.6 kHz.

**Lesson.** Large signals are limited by the slew rate, small ones by the bandwidth.
:::

::: try offset at the output
Input offset voltage 2 mV, gain (non-inverting) 101, bias current difference 20 nA, feedback resistor 1 MΩ. What is the largest DC error at the output?
---
**Step 1.** From the voltage: $2\text{ mV}\times101=202$ mV.

**Step 2.** From the current: $20\text{ nA}\times1\text{ M}\Omega=20$ mV.

**Answer.** Up to $\mathbf{222\ mV}$.
:::

## Also asked in the exam

**Total output offset:** $\left(1+\frac{R_F}{R_1}\right)V_{io}+R_FI_B$. **Stages:** differential (balanced output), differential (one output), level shifter, push-pull. **Log amplifier** = current-to-voltage converter with a transistor. **Voltage-to-current converter:** testing LEDs and Zeners.

::: shortcut
- **Inverting $-\dfrac{R_f}{R_1}$, non-inverting $1+\dfrac{R_f}{R_1}$.** The second is always 1 more.
- **Gain × bandwidth = constant.** 1 MHz and gain 100: 10 kHz.
- **Is the output above the supply?** Then it is saturated: write ±13 V, not 50 V.
- **C in the feedback: integrator. C at the input: differentiator.**
:::

::: mistake
- **Using the golden rules for a comparator.** With no negative feedback the inputs need not be equal.
- **Forgetting the minus sign** or the **+1**.
- **Ignoring saturation.** The output cannot go beyond the supply.
- **Treating V/µs as V/s.** Multiply by $10^6$.
- **Mixing slew rate and bandwidth.** Slew rate limits **large** signals, GBW limits **small** ones.
:::

::: summary
- Golden rules: no input current, equal input voltages, only with negative feedback.
- Inverting $-R_f/R_1$; non-inverting $1+R_f/R_1$; follower 1.
- Integrator: square to triangle. Differentiator: triangle to square.
- $f_{max}=SR/(2\pi V_p)$. GBW is constant.
- $CMRR=20\log(A_d/A_{cm})$.
:::
