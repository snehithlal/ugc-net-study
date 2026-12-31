## The story

::: story The staircase beside the slide
The world is a smooth **slide**: temperature, sound and light can take any value. A computer lives on a **staircase**: only step 3 or step 4, never 3.4.

To bring the world into the computer we need someone who looks at the slide and says "that is nearest to step 3". That is an **analog to digital converter (ADC)**. To send music from the computer to your ear, someone must turn step numbers back into height. That is a **digital to analog converter (DAC)**. The more steps we have, the closer the staircase is to the slide.
:::

## Resolution

For $n$ bits there are $2^n$ levels and $2^n-1$ steps.

$$\text{Step (LSB)}=\frac{V_{FS}}{2^n-1}\qquad\text{often taken as }\frac{V_{ref}}{2^n}\qquad\%\text{ resolution}=\frac{100}{2^n-1}$$

- **Quantisation error:** at most ±½ LSB.
- Best SNR $=6.02n+1.76$ dB: each bit adds about 6 dB.

::: example one step
**Question.** A 10-bit converter has a reference of 5.12 V. How large is one step?

$5.12/2^{10}=5.12/1024=\mathbf{5\ mV}$.
:::

## DAC

**1. Weighted resistor:** resistors $R,2R,4R,8R\dots$ into a summing amplifier. Simple, but for 12 bits the largest resistor is 2048 times the smallest: hard to make exactly.

**2. R-2R ladder:** only **two values**, R and 2R. Easy to make on a chip. The most common. $n$ bits need about $2n$ resistors.

$$V_o=-V_{ref}\frac{R_f}{R}\left(\frac{b_1}2+\frac{b_2}4+\frac{b_3}8+\dots\right)$$

{{fig:r2r}}

Shortcut: $V_o=\text{(number)}\times\text{(step)}$.

::: example DAC output
**Question.** A 4-bit DAC has a step of 0.5 V. What does it give for 1011?

The number is $1011_2=11$. So the output is $11\times0.5=\mathbf{5.5\ V}$.
:::

Words: **settling time**, **monotonic** (output never goes down when the number goes up), **linearity**, **glitch** (a short wrong output when many bits change). IC: **DAC0808**.

## ADC: five kinds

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

Try 8: 10.4 ≥ 8, keep: 1. Try 12: too big: 0. Try 10: keep: 1. Try 11: too big: 0. Result **1010** = 10.
:::

**Dual slope:** charge an integrator with the input for a **fixed time**, then discharge it with a reference and measure the time:

$$V_{in}=V_{ref}\frac{t_2}{t_1}$$

R, C and the clock frequency **cancel**, so it is accurate. If $t_1$ is a multiple of 20 ms, mains hum disappears.

## Sampling

**Nyquist:** $f_s\ge2f_m$. Otherwise **aliasing**: a high frequency appears as a false low one, like the wheel of a car in a film that seems to turn backwards. An **anti-aliasing low-pass filter** is put before the ADC.

False frequency $=|f_m-kf_s|$. A 7 kHz tone sampled at 10 kHz appears as 3 kHz.

::: check A digital voltmeter must be accurate and reject hum, and one reading in a second is enough. Which ADC?
**Dual slope.**
:::

## Also asked in the exam

**Tracking ADC:** up/down counter. **Dual slope:** integrator, comparator, control, counter. Integrating for a whole mains period removes the hum. **Dynamic range:** 6 dB for each bit.

::: exam
Number of comparators ($2^n-1$), which is fastest or most accurate, resolution, blocks of the dual slope type (integrator, comparator, counter; no differentiator).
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
