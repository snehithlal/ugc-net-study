## The story

::: story Hearing a whisper in a storm
A doctor sticks three small pads on your chest. Your heart makes a signal of only **one thousandth of a volt**. At the same time, your whole body acts as an aerial for the 50 Hz mains and carries a noise a **thousand times larger**.

How can a machine hear the whisper in this storm? It uses one clever fact: the storm is **the same** on both pads, but the heartbeat is **different**. So take the difference. The storm cancels and the whisper remains. A circuit that does this extremely well is the **instrumentation amplifier**.
:::

## Difference and common mode

$$V_d=V_1-V_2\qquad V_{cm}=\frac{V_1+V_2}2$$

$$V_o=A_dV_d+A_{cm}V_{cm}\qquad CMRR=\left|\frac{A_d}{A_{cm}}\right|=20\log_{10}\left|\frac{A_d}{A_{cm}}\right|\text{ dB}$$

We want a large $A_d$ and $A_{cm}=0$.

## Why the simple difference amplifier is not enough

One op-amp with four resistors gives $V_o=\dfrac{R_2}{R_1}(V_2-V_1)$. Its problems:

- Input resistance is **low** (a few kΩ), so it loads a weak sensor.
- To change the gain you must change **two** resistors together.
- CMRR falls quickly if the resistors are not perfectly matched.

## Three op-amp instrumentation amplifier

{{fig:in-amp}}

**First stage:** two **non-inverting buffers** joined by one resistor $R_G$. The inputs go straight to op-amp inputs, so the input resistance is extremely high.

**Second stage:** an ordinary difference amplifier. It removes the common part.

$$\boxed{V_o=\left(1+\frac{2R}{R_G}\right)\frac{R_3}{R_2}(V_2-V_1)}$$

**Why does it work?** By the virtual short, the voltage across $R_G$ is exactly $V_2-V_1$. The current $\dfrac{V_2-V_1}{R_G}$ flows through $R$, $R_G$, $R$. So the difference at the first stage output is $(V_2-V_1)\left(1+\dfrac{2R}{R_G}\right)$. A common voltage gives **no** current in $R_G$, so it passes with a gain of only 1, and the second stage cancels it.

::: example gain
**Question.** $R=25$ kΩ, $R_G=500$ Ω, $R_3=R_2$. The input difference is 5 mV. Find the output.

**Step 1.** Gain $=1+\dfrac{2\times25000}{500}=101$.

**Step 2.** $V_o=101\times5=\mathbf{505\ mV}$.
:::

::: example finding $R_G$
**Question.** The AD620 has $G=1+\dfrac{49.4\text{ k}\Omega}{R_G}$. What $R_G$ gives a gain of 100?

**Step 1.** *Bring $R_G$ alone.* $G-1=\dfrac{49.4\text{ k}\Omega}{R_G}$, so $R_G=\dfrac{49.4\text{ k}\Omega}{G-1}$.

**Step 2.** *Put in.* $\dfrac{49400}{100-1}=\dfrac{49400}{99}=\mathbf{499\ \Omega}$.
:::

## Its good points

- Very **high input resistance** ($>10^9$ Ω)
- Very **high CMRR** (80 to 130 dB)
- Gain set by **one resistor** $R_G$, without spoiling the CMRR
- Low offset, low drift, low noise, low output resistance

## Where it is used

- **ECG, EEG, EMG** machines
- Strain gauge **bridges**, load cells, pressure sensors
- Thermocouples and RTDs
- Data acquisition systems

Common ICs: AD620, INA128, INA333, LM725 (precision op-amp).

For long wires: use **twisted pairs** and a **shield**, and drive the shield with the common voltage (**guard drive**). In ECG, the **right leg drive** feeds the inverted common signal back to the body to reduce hum. For the patient's safety, an **isolation amplifier** (optical or transformer) separates the body from the mains.

::: check A bridge gives 10 mV of difference on top of 2.5 V common voltage. With $A_d=100$ and CMRR = 100 dB, how large is the error?
$A_{cm}=100/10^5=0.001$. Error $=2.5\times0.001=$ **2.5 mV** at the output, compared with a signal of 1 V.
:::

::: exam
The gain formula, why its input resistance is high, gain control with a single resistor, and CMRR in dB.
:::

::: mistake
- **Forgetting the 2** in $1+2R/R_G$.
- **"A larger $R_G$ gives a larger gain."** It gives a smaller one.
- **Mixing it up with a difference amplifier.** That has low input resistance.
:::

::: summary
- $V_o=(1+2R/R_G)(R_3/R_2)(V_2-V_1)$.
- Two buffers + one difference amplifier.
- High input resistance, high CMRR, one gain resistor.
- CMRR $=20\log(A_d/A_{cm})$.
- Used for bridges, ECG, thermocouples.
:::
