## The story

::: story The stubborn street light
A street light must turn on at dusk. A simple one switches exactly when the light falls below a level. But at that moment a cloud moves, a car passes, and the lamp goes on, off, on, off. Everybody is annoyed.

A better lamp is a little **stubborn**. It turns on when it is quite dark, and then does not turn off until it is clearly bright. Small changes between the two levels are ignored. This stubbornness is **hysteresis**, and the circuit that has it is the **Schmitt trigger**. Your fridge and AC also use it.
:::

## Comparator

::: define Comparator
Definition: A comparator is a circuit that compares two voltages and gives a high or a low output, depending on which one is larger.
Explanation: An op-amp **without** feedback. The output is always in saturation.
Simple example: A balance: it only tells which side is heavier.
Scientific example: Sine at the plus input, 0 V at the minus input: a square wave (zero crossing detector).
:::

An op-amp **without feedback** compares its two inputs:

- $V_+>V_-$: output goes to $+V_{sat}$.
- $V_+<V_-$: output goes to $-V_{sat}$.

It has an **analog input and a digital output**: a one-bit A/D converter. The virtual short does **not** apply here.

- **Zero crossing detector:** reference = 0. A sine becomes a square wave.
- **Window detector:** two comparators tell if the input is between two levels.
- Real comparator ICs (**LM311, LM339**) are faster than op-amps and often have an open collector output that needs a pull-up resistor.

**Two problems:** noise near the reference causes many false switches (**chatter**), and a slow input gives a slow change.

## Schmitt trigger

::: define Hysteresis
Definition: Hysteresis is the difference between the input voltages at which the output of a circuit switches up and switches down.
Explanation: A **Schmitt trigger** uses positive feedback. $V_{UT}=+\beta V_{sat}$, $V_{LT}=-\beta V_{sat}$, so $V_H=2\beta V_{sat}$.
Simple example: The refrigerator starts at 6 °C and stops at 4 °C. Otherwise it would switch all the time.
Scientific example: $\beta=0.1$ and $V_{sat}=13$ V: thresholds ±1.3 V, hysteresis 2.6 V. Noise below 2.6 V does nothing.
:::

Add **positive feedback** from the output to the + input. Now the switching level depends on the present output. There are two levels.

**Inverting Schmitt trigger** (input at −; $R_2$ from output to +, $R_1$ from + to ground):

$$V_{UT}=+\frac{R_1}{R_1+R_2}V_{sat}\qquad V_{LT}=-\frac{R_1}{R_1+R_2}V_{sat}$$

$$V_H=V_{UT}-V_{LT}=\frac{2R_1}{R_1+R_2}V_{sat}$$

{{fig:schmitt}}

Walk through it: the output is high, so the + input is at $V_{UT}$. The input must rise **above** $V_{UT}$ to flip the output low. Now the + input jumps to $V_{LT}$. To flip back, the input must fall **below** $V_{LT}$. Noise smaller than $V_H$ can do nothing.

**Non-inverting type** (input through $R_1$ to +, $R_2$ from output): levels are $\pm\dfrac{R_1}{R_2}V_{sat}$.

If $R_1$ goes to $V_{ref}$ in place of ground, both levels move: centre $=V_{ref}\dfrac{R_2}{R_1+R_2}$. The width stays the same.

::: example thresholds
**Question.** $V_{sat}=\pm12$ V, $R_1=10$ kΩ, $R_2=50$ kΩ, inverting type. Find the levels and the hysteresis.

**Step 1.** Fraction: $10/60=1/6$.

**Step 2.** $V_{UT}=12/6=\mathbf{+2\ V}$, $V_{LT}=\mathbf{-2\ V}$.

**Step 3.** $V_H=\mathbf{4\ V}$. Noise up to 4 V peak to peak is ignored.
:::

| | Comparator | Schmitt trigger |
|---|---|---|
| Feedback | none | positive |
| Switching levels | 1 | 2 |
| Hysteresis | no | yes |
| Noise | false switching | safe |
| Edges | slow for slow input | always fast |

The positive feedback makes the change **regenerative**: once it begins, it pushes itself, so the edges are always sharp.

## Uses

- Turning a sine or a noisy, slow signal into a clean square wave
- On-off control with a gap (thermostat)
- Removing switch bounce
- With one RC, an **astable**: a square wave oscillator
- Digital chips: **7414** and **CD40106** are Schmitt inverters. Their symbol has a small loop drawn inside.

A Schmitt trigger is a **bistable** circuit: two stable states.

::: check A sine of 1 V peak is given to the example circuit above. What is the output?
**Idea.** A Schmitt trigger changes only when the input crosses a threshold.

**Step 1.** Thresholds in the example: +2 V and −2 V.

**Step 2.** The sine goes from −1 V to +1 V. It never reaches them.

**Answer.** The output **stays** where it was.

**Shortcut.** Condition for switching: peak-to-peak value of the input > hysteresis width. Here 2 V < 4 V.
:::

## Also asked in the exam

**Hysteresis:** $\dfrac{R_1}{R_1+R_2}[V_{sat}-(-V_{sat})]$. **Zero crossing detector:** a comparator with $V_{ref}=0$.

::: exam
Threshold numbers, "Schmitt uses positive feedback", its noise immunity, and square output from a sine.
:::

::: shortcut
- **Sine → square.** Triangle → square. The Schmitt trigger always gives a square.
- **Hysteresis $=2\beta V_{sat}$**, $\beta=\dfrac{R_1}{R_1+R_2}$.
- **Feedback to + → Schmitt trigger. To − → amplifier.** Look first where the resistor goes.
:::

::: mistake
- **Using the virtual short.** It holds only for negative feedback.
- **Confusing $V_H$ with $V_{UT}$.** $V_H$ is the difference.
- **"The output is a sine."** It is always a two-level wave.
:::

::: summary
- Comparator: open loop, one level, output ±$V_{sat}$.
- Schmitt: positive feedback, two levels, hysteresis.
- Inverting: $\pm\dfrac{R_1}{R_1+R_2}V_{sat}$; $V_H$ = difference.
- Ignores noise smaller than $V_H$; gives sharp edges.
- 7414 is a Schmitt inverter.
:::
