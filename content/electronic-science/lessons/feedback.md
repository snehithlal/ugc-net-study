## The story

::: story The cook who tastes
Two cooks make sambar. The first adds a fixed spoon of salt every time and never tastes. If the salt is stronger today, the dish is spoiled. The second tastes, compares it with what he wants, and corrects. His dish is nearly the same every day, even with different salt.

The second cook uses **negative feedback**: he looks at the output and corrects the input. He works a little slower and needs more salt in his box than he uses. In the same way, a feedback amplifier gives away some **gain**, and gets back **steadiness, low distortion and wide bandwidth**. In 1927 Harold Black drew this idea on a newspaper while crossing a river by ferry.
:::

## The basic formula

::: define Feedback
Definition: Feedback is the return of a part of the output signal of a system to its input.
Explanation: Negative: opposite phase, $A_f=\dfrac A{1+A\beta}$. Positive: same phase, $A_f=\dfrac A{1-A\beta}$. The product $A\beta$ is the **loop gain**, and $1+A\beta$ the **desensitivity**.
Simple example: You taste the soup and add salt: negative feedback. A rumour that grows: positive feedback.
Scientific example: $A=1000$, $\beta=0.009$: $A_f=\dfrac{1000}{10}=100$.
:::

{{fig:feedback-loop}}

$$A_f=\frac{A}{1+A\beta}$$

- $A$: gain without feedback (**open loop**). $\beta$: part of the output returned.
- $A\beta$: **loop gain**. $1+A\beta$: **amount of feedback** (desensitivity).

If $A\beta\gg1$:

$$A_f\approx\frac1\beta$$

The gain now depends only on $\beta$, which is made of resistors. The transistor can change; the gain does not.

For **positive** feedback: $A_f=\dfrac A{1-A\beta}$. If $A\beta=1$, the gain is infinite: an **oscillator**.

::: example gain with feedback
**Question.** $A=1000$, $\beta=0.099$. Find $A_f$.

**Step 1.** *Formula.* $A_f=\dfrac A{1+A\beta}$.

**Step 2.** *Loop gain.* $A\beta=1000\times0.099=99$.

**Step 3.** *Bottom.* $1+99=100$.

**Step 4.** *Divide.* $A_f=\dfrac{1000}{100}=\mathbf{10}$.

**Remember.** $\dfrac1\beta=10.1$: almost the same. With a large loop gain only β counts.
:::

## What negative feedback does

Let $D=1+A\beta$.

| Property | With negative feedback |
|---|---|
| Gain | divided by $D$ |
| Bandwidth | multiplied by $D$ |
| Upper cut-off $f_H$ | $f_HD$ |
| Lower cut-off $f_L$ | $f_L/D$ |
| Gain × bandwidth | same |
| Change of gain $dA/A$ | divided by $D$ |
| Distortion, internal noise | divided by $D$ |
| Input, output resistance | depends on the type |

$$\frac{dA_f}{A_f}=\frac1{1+A\beta}\cdot\frac{dA}A$$

::: example steadiness
**Question.** The gain of an amplifier changes by 20%. With $1+A\beta=50$, how much does the closed-loop gain change?

**Step 1.** *Rule.* Every change of the amplifier is divided by $1+A\beta$.

**Step 2.** *Put in.* $\dfrac{20\%}{50}=\mathbf{0.4\%}$.
:::

## Four types

::: define Feedback topology
Definition: The feedback topology says which output quantity is sampled (voltage or current) and how it is mixed with the input (in series or in shunt).
Explanation: Series mixing **raises** the input resistance, shunt mixing lowers it. Voltage sampling **lowers** the output resistance, current sampling raises it. The factor is always $1+A\beta$.
Simple example: What do I measure, and where do I put it back?
Scientific example: Emitter follower: voltage-series. $R_{in}=1$ kΩ with $1+A\beta=50$ becomes 50 kΩ.
:::

Ask two questions.

**1. What is sampled at the output?** Voltage (join in **parallel/shunt**) or current (join in **series**).
**2. How is it mixed at the input?** As a voltage in **series** or as a current in **shunt**.

| Type (mixing-sampling) | Other name | $R_{in}$ | $R_{out}$ | Steadies | Example |
|---|---|---|---|---|---|
| **Voltage-series** (series-shunt) | voltage amplifier | ↑ × D | ↓ ÷ D | voltage gain | non-inverting op-amp, emitter follower |
| **Current-series** (series-series) | transconductance | ↑ | ↑ | $I_o/V_i$ | CE with unbypassed $R_E$ |
| **Current-shunt** (shunt-series) | current amplifier | ↓ | ↑ | current gain | two-stage current amplifier |
| **Voltage-shunt** (shunt-shunt) | transresistance | ↓ | ↓ | $V_o/I_i$ | inverting op-amp, collector-base bias |

**Only two rules to remember:**

- **Series mixing raises** the input resistance; **shunt mixing lowers** it.
- **Voltage sampling lowers** the output resistance; **current sampling raises** it.

The reason is simple. Voltage sampling keeps the output voltage steady, so the output acts like a good voltage source: low resistance.

::: check You want an amplifier that hardly loads its source and drives any load with a steady voltage. Which type?
**Idea.** Translate each wish into a kind of feedback.

**Step 1.** "Hardly loads its source" = high input resistance → mix in **series**.

**Step 2.** "Steady voltage for any load" = low output resistance → sample the **voltage**.

**Answer.** **Voltage-series** (series-shunt).

**Easy way to remember.** Input: series raises, shunt lowers. Output: sampling the voltage lowers, sampling the current raises. Always by the factor $1+A\beta$.
:::

## The danger: instability

At high frequency an amplifier adds phase lag. If the extra lag reaches **180°** while $|A\beta|$ is still 1 or more, negative feedback turns into positive feedback and the amplifier **oscillates**.

- One pole: maximum lag 90°, always stable. Two poles: approaches 180° but never reaches it. **Three poles: can oscillate.**
- **Compensation:** add a **dominant pole** that brings the loop gain below 1 before the lag reaches 180°. The 741 op-amp has a 30 pF capacitor inside for this.
- **Phase margin** of 45° or more is wanted.

Negative feedback **cannot** reduce noise that enters together with the input signal. It improves only noise and distortion made inside the amplifier.

## The method, slowly

1. **Find $A$ and β.** β is the part of the output that goes back. Often it is a simple divider.
2. **Calculate the one important number:** $D=1+A\beta$.
3. **Everything is multiplied or divided by D.**

| | With negative feedback |
|---|---|
| gain, distortion, noise, changes | ÷ D |
| bandwidth (upper limit) | × D |
| lower limit | ÷ D |

4. **Input and output resistance.** Look at how the feedback is connected.
   - At the **input**: series → × D. Parallel (shunt) → ÷ D.
   - At the **output**: takes the **voltage** → ÷ D. Takes the **current** → × D.

If $A\beta$ is much larger than 1, the gain is simply $1/\beta$. The amplifier itself does not matter any more.

## More solved examples

::: try all values at once
A voltage-series amplifier has $A=1000$, $R_i=2$ kΩ, $R_o=1$ kΩ, bandwidth 20 kHz and β = 0.01.
---
**Step 1.** $D=1+1000\times0.01=11$.

**Step 2.** Gain: $1000/11=\mathbf{90.9}$.

**Step 3.** Input in series: $2\times11=\mathbf{22\ k\Omega}$.

**Step 4.** Output takes the voltage: $1000/11=\mathbf{91\ \Omega}$.

**Step 5.** Bandwidth: $20\times11=\mathbf{220\ kHz}$.

**Check.** Gain × bandwidth: $1000\times20=20000$ and $90.9\times220=20000$. The same.
:::

::: try β from two resistors
In a non-inverting op-amp circuit 9 kΩ go from the output to the minus input, 1 kΩ from there to ground. Find β and the gain.
---
**Step 1.** *β is the part of the output that comes back.* 1 kΩ and 9 kΩ divide it: $\beta=\dfrac1{1+9}=\mathbf{0.1}$.

**Step 2.** *Closed-loop gain.* $A_f=\dfrac A{1+A\beta}$. The op-amp gain A is very large, so the 1 can be left out.

**Step 3.** $A_f=\dfrac1\beta=\mathbf{10}$. It is the same as $1+\dfrac91$.
:::

::: try distortion
An amplifier has a gain of 100 and 10% distortion. We use β = 0.1. What is the distortion now? How many dB of feedback is it?
---
**Step 1.** *Desensitivity.* $D=1+A\beta=1+100\times0.1=11$.

**Step 2.** *Distortion is divided by D.* $\dfrac{10\%}{11}=\mathbf{0.91\%}$ (for the same output).

**Step 3.** *Feedback in decibels.* $20\log11=\mathbf{20.8\ dB}$.

**The price.** The gain also falls 11 times: $100\div11=9.1$.
:::

## Also asked in the exam

**All four kinds:**

| Kind | $Z_i$ | $Z_o$ |
|---|---|---|
| voltage series | × (1 + βA) | ÷ (1 + βA) |
| voltage shunt | ÷ (1 + βA) | ÷ (1 + βA) |
| current series | × (1 + βA) | × (1 + βA) |
| current shunt | ÷ (1 + βA) | × (1 + βA) |

::: exam
$A_f$ numbers, "which quantity increases or decreases", matching types with input and output resistance, and gain-bandwidth being constant.
:::

::: shortcut
- **Everything with $D=1+A\beta$.** Gain ÷D, distortion ÷D, bandwidth ×D, change of gain ÷D.
- **$A\beta\gg1$ → $A_f=\dfrac1\beta$.** β = 0.02: gain 50.
- **Gain × bandwidth stays the same.**
:::

::: mistake
- **Using $1-A\beta$ for negative feedback.** It is $1+A\beta$.
- **"Feedback improves the signal to noise ratio of the input."** It does not.
- **Mixing up sampling and mixing.** Output is sampled; input is mixed.
:::

::: summary
- $A_f=A/(1+A\beta)\approx1/\beta$.
- Gain ÷ D; bandwidth × D; distortion ÷ D; gain change ÷ D.
- Series mixing: $R_{in}$ up. Shunt mixing: down.
- Voltage sampling: $R_{out}$ down. Current sampling: up.
- Three or more poles may oscillate; use a dominant pole.
:::
