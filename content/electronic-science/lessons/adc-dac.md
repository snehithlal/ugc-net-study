## The story

::: story The staircase beside the slide
The world is a smooth **slide**: temperature, sound and light can take any value. A computer lives on a **staircase**: only step 3 or step 4, never 3.4.

To bring the world into the computer we need someone who looks at the slide and says "that is nearest to step 3". That is an **analog to digital converter (ADC)**. To send music from the computer to your ear, someone must turn step numbers back into height. That is a **digital to analog converter (DAC)**. The more steps we have, the closer the staircase is to the slide.
:::

## Resolution

::: define Resolution
Definition: The resolution of a converter is the smallest change of the analog value that corresponds to one step (one LSB) of the digital number.
Explanation: $\dfrac{V_{FS}}{2^n}$ (some books: $2^n-1$). In per cent $\dfrac1{2^n}\times100$. Largest rounding error: ±½ LSB.
Simple example: The smallest marks on a ruler.
Scientific example: 8 bits and 5.12 V: 20 mV, 0.39%.
:::

For $n$ bits there are $2^n$ levels and $2^n-1$ steps.

$$\text{Step (LSB)}=\frac{V_{FS}}{2^n-1}\qquad\text{often taken as }\frac{V_{ref}}{2^n}\qquad\%\text{ resolution}=\frac{100}{2^n-1}$$

- **Quantisation error:** at most ±½ LSB.
- Best SNR $=6.02n+1.76$ dB: each bit adds about 6 dB.

::: example one step
**Question.** A 10-bit converter has a reference of 5.12 V. How large is one step?

**Step 1.** *How many steps?* $2^{10}=1024$.

**Step 2.** *Formula.* One step = reference ÷ number of steps.

**Step 3.** *Put in.* $\dfrac{5.12}{1024}=0.005$ V $=\mathbf{5\ mV}$.
:::

## DAC

::: define Digital to analog converter
Definition: A digital to analog converter (DAC) gives an analog voltage or current proportional to a digital number.
Explanation: **Weighted resistor**: needs many different, exact values. **R-2R ladder**: only two values.
Simple example: Coins of ₹8, ₹4, ₹2 and ₹1: choose some and add.
Scientific example: 4 bits, step 0.5 V, input 1010: $10\times0.5=5$ V.
:::

**1. Weighted resistor:** resistors $R,2R,4R,8R\dots$ into a summing amplifier. Simple, but for 12 bits the largest resistor is 2048 times the smallest: hard to make exactly.

**2. R-2R ladder:** only **two values**, R and 2R. Easy to make on a chip. The most common. $n$ bits need about $2n$ resistors.

$$V_o=-V_{ref}\frac{R_f}{R}\left(\frac{b_1}2+\frac{b_2}4+\frac{b_3}8+\dots\right)$$

{{fig:r2r}}

Shortcut: $V_o=\text{(number)}\times\text{(step)}$.

::: example DAC output
**Question.** A 4-bit DAC has a step of 0.5 V. What does it give for 1011?

**Step 1.** *Change the number to decimal.* 1011 = $8+0+2+1=11$.

**Step 2.** *Multiply by one step.* $11\times0.5=\mathbf{5.5\ V}$.
:::

Words: **settling time**, **monotonic** (output never goes down when the number goes up), **linearity**, **glitch** (a short wrong output when many bits change). IC: **DAC0808**.

## ADC: five kinds

::: define Analog to digital converter
Definition: An analog to digital converter (ADC) changes an analog value into the digital number nearest to it.
Explanation: Conversion time for $n$ bits: flash 1 clock ($2^n-1$ comparators), SAR $n$ clocks, counter up to $2^n$, dual slope up to $2^{n+1}$.
Simple example: Guessing a number: by halving you need few questions.
Scientific example: Dual slope is slow, but it averages out 50 Hz noise: for digital voltmeters.
:::

Before converting, a **sample and hold** circuit keeps the voltage still.

| Type | Conversion time | Note |
|---|---|---|
| **Flash (parallel)** | about 1 clock | **fastest**; $2^n-1$ comparators; costly |
| **Successive approximation (SAR)** | $n$ clocks, always the same | good balance; most used; ADC0804/0808 |
| **Counter (ramp)** | up to $2^n-1$ clocks | slow; depends on input |
| **Tracking (servo)** | follows small changes quickly | up/down counter |
| **Dual slope** | up to $2^{n+1}$ clocks | **slowest, very accurate**; digital multimeters |
| **Sigma-delta** | oversampling | very high resolution (16 to 24 bits); audio |

**Flash:** each comparator watches one level. 8 bits need 255 comparators.

**SAR:** a guessing game. "Is it above half? Then is it above three quarters?" It decides one bit at a time, beginning with the **MSB**. For 10 bits: 10 questions.

::: example SAR by hand
**Question.** A 4-bit SAR with a 16 V full scale (1 V steps) measures 10.4 V. Follow it.

**Step 1.** *Try 8 V.* $10.4\ge8$: keep it, bit = 1.

**Step 2.** *Try 8 + 4 = 12 V.* Too large: take it away, bit = 0.

**Step 3.** *Try 8 + 2 = 10 V.* $10.4\ge10$: keep it, bit = 1.

**Step 4.** *Try 10 + 1 = 11 V.* Too large: bit = 0.

**Answer.** **1010** = 10. The rest of 0.4 V is the rounding error.

**Shortcut.** The result is the whole number of steps: 10.4 → 10 → 1010.
:::

**Dual slope:** charge an integrator with the input for a **fixed time**, then discharge it with a reference and measure the time:

$$V_{in}=V_{ref}\frac{t_2}{t_1}$$

R, C and the clock frequency **cancel**, so it is accurate. If $t_1$ is a multiple of 20 ms, mains hum disappears.

## Sampling

**Nyquist:** $f_s\ge2f_m$. Otherwise **aliasing**: a high frequency appears as a false low one, like the wheel of a car in a film that seems to turn backwards. An **anti-aliasing low-pass filter** is put before the ADC.

False frequency $=|f_m-kf_s|$. A 7 kHz tone sampled at 10 kHz appears as 3 kHz.

::: check A digital voltmeter must be accurate and reject hum, and one reading in a second is enough. Which ADC?
**Idea.** Compare the needs: accurate, no hum, slow is allowed.

**Step 1.** The dual slope ADC **integrates** the input for a fixed time.

**Step 2.** If this time is one full mains period (20 ms at 50 Hz), the positive and negative halves of the hum cancel.

**Answer.** **Dual slope.**

**Easy way to remember.** Fastest: flash. Middle, most used: SAR. Slow but exact: dual slope. Very high resolution for sound: sigma-delta.
:::

## What the papers keep asking

1. **Conversion time:** flash 1 clock, SAR n clocks (both fixed). Counter and dual slope: depends on the input.
2. **Match:** flash fastest ($2^n-1$ comparators), dual slope most exact (kills 50 Hz), sigma-delta 1-bit quantiser, SAR the usual one.
3. **DAC numbers:** step, full scale, resolution.
4. **Weighted resistors:** the **smallest** resistor has the **largest** weight.
5. **Dynamic range:** about 6 dB for each bit.

## More solved examples

::: try DAC numbers
An 8-bit DAC has steps of 20 mV. Find the full-scale output, the output for 1001 0110 and the resolution in per cent.
---
**Step 1.** Largest number: 255. $255\times20\text{ mV}=\mathbf{5.1\ V}$.

**Step 2.** 1001 0110 = 128 + 16 + 4 + 2 = 150. $150\times20=\mathbf{3\ V}$.

**Step 3.** $\dfrac1{255}=\mathbf{0.39\%}$.
:::

::: try SAR step by step
A 4-bit SAR ADC with 0 to 16 V measures 10.4 V. Show its work.
---
**8 V?** 10.4 is more: keep → 1. **8 + 4 = 12 V?** Too much → 0. **8 + 2 = 10 V?** Keep → 1. **10 + 1 = 11 V?** Too much → 0.

**Answer.** **1010** = 10. Four clocks, for every input.
:::

::: try times compared
10 bits, clock 1 MHz. How long do a counter ADC (longest case), a SAR and a flash ADC need?
---
**Step 1.** *One clock.* 1 MHz means 1 µs.

**Step 2.** *Counter ADC.* It counts through all steps: $2^{10}=1024$ clocks = 1024 µs = $\mathbf{1.02\ ms}$.

**Step 3.** *SAR.* One clock for each bit: 10 clocks = $\mathbf{10\ \mu s}$.

**Step 4.** *Flash.* All at once: 1 clock = $\mathbf{1\ \mu s}$. But it needs $2^{10}-1=1023$ comparators.
:::

::: try how many bits?
A temperature from 0 to 100 °C must be measured in steps of 0.1 °C. How many bits?
---
**Step 1.** *How many steps?* $100\div0.1=1000$.

**Step 2.** *Which power of 2 is enough?* $2^9=512$: too small. $2^{10}=1024$: enough.

**Answer.** $\mathbf{10}$ bits.
:::

## Also asked in the exam

**Tracking ADC:** up/down counter. **Dual slope:** integrator, comparator, control, counter. Integrating for a whole mains period removes the hum. **Dynamic range:** 6 dB for each bit.

::: exam
Number of comparators ($2^n-1$), which is fastest or most accurate, resolution, blocks of the dual slope type (integrator, comparator, counter; no differentiator).
:::

::: shortcut
- **Comparators in a flash:** $2^n-1$. 8 bits: 255.
- **One bit more → step half, +6 dB.**
- **SAR: n clocks**, whatever the input. Counter type: depends on the input.
- **How many bits?** $2^n\ge\dfrac{\text{range}}{\text{step}}$. 10 V in 10 mV: 1000 → 10 bits.
:::

::: mistake
- **$2^n$ comparators.** It is $2^n-1$.
- **"SAR time depends on the input."** It is always $n$ clocks.
- **Adding a differentiator to dual slope.** It uses an integrator.
:::

::: summary
- Step $=V_{FS}/(2^n-1)$; error ±½ LSB; 6 dB per bit.
- R-2R: two values only.
- Flash: $2^n-1$ comparators, fastest. SAR: $n$ clocks. Counter: up to $2^n-1$. Dual slope: slow, accurate, rejects hum.
- $f_s\ge2f_m$; anti-aliasing filter first.
:::
