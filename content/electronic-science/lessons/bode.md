## The story

::: story The report card of an amplifier
You buy a music system. The seller says "very good sound". But what does that mean? Does it play the deep drum? Does it play the high flute? Does it delay some notes more than others?

An engineer answers with two graphs. The first shows **how loud** each frequency comes out. The second shows **how late** it comes. Together they are the **Bode plot**, the report card of any amplifier, filter or control system. Hendrik Bode found in the 1930s that these curves can be drawn with straight lines and a ruler in one minute. You will learn that trick now.
:::

## Transfer function, poles and zeros

$$H(s)=\frac{\text{output}(s)}{\text{input}(s)}\bigg|_{\text{initial conditions}=0}=K\frac{(s+z_1)(s+z_2)\dots}{(s+p_1)(s+p_2)\dots}$$

- **Zeros:** values of $s$ that make $H=0$. Marked **o**.
- **Poles:** values of $s$ that make $H$ infinite. Marked **×**.
- **Order** = highest power of $s$ in the denominator = number of poles.
- **Type** = number of poles at the **origin**.

What a pole's place tells about the natural response:

| Pole position | Response |
|---|---|
| Left, on the real axis | dies smoothly |
| Left, complex pair | swings and dies |
| On the $j\omega$ axis (single pair) | swings for ever |
| Right side | grows: **unstable** |

The further a pole is to the left, the faster its part dies. The poles nearest to the axis are the **dominant poles**.

$H(s)$ depends only on the system, not on the input. It is the Laplace transform of the **impulse response**.

## Frequency response

Put $s=j\omega$. Then $|H(j\omega)|$ is the gain and $\angle H(j\omega)$ is the phase for a steady sine wave.

## Drawing the Bode plot

Horizontal axis: frequency on a **log** scale. A **decade** is 10 times; an **octave** is 2 times. Vertical: $20\log_{10}|H|$ in dB, and the phase in degrees.

Why logs? Because multiplication becomes **addition**. Draw each part alone and add them.

| Part | Magnitude | Phase |
|---|---|---|
| Constant $K$ | flat at $20\log K$ | 0° |
| Pole at origin $1/s$ | −20 dB/dec everywhere, 0 dB at $\omega=1$ | −90° |
| Zero at origin $s$ | +20 dB/dec | +90° |
| Simple pole $\dfrac1{1+s/\omega_c}$ | 0 dB, then −20 dB/dec after $\omega_c$ | 0° → −45° at $\omega_c$ → −90° |
| Simple zero $1+s/\omega_c$ | 0 dB, then +20 dB/dec | 0° → +45° → +90° |
| Complex pole pair | −40 dB/dec after $\omega_n$, with a peak if $\zeta<0.707$ | 0° → −180° |

{{fig:bode-one}}

**Steps:**

1. Write every factor in the form $(1+s/\omega_c)$.
2. Mark all corner frequencies.
3. Start with the constant and the poles or zeros at the origin.
4. Move right. At each pole bend **down** by 20 dB/dec. At each zero bend **up** by 20 dB/dec.
5. The real curve is **3 dB** below the corner for a simple pole (1 dB below one octave away).

::: example corners and slopes
**Question.** $H(s)=\dfrac{100}{(1+s/10)(1+s/1000)}$. Describe the magnitude plot.

**Start:** $20\log100=40$ dB, flat.

**After 10 rad/s:** slope −20. In two decades it falls by 40 dB, so it reaches **0 dB** at 1000.

**After 1000 rad/s:** slope −40 dB/decade.
:::

Slope change: **−20 dB/decade = −6 dB/octave**. The final slope is $-20\times(\text{poles}-\text{zeros})$ dB/decade.

::: example gain at one frequency
**Question.** $H(s)=\dfrac{10}{1+s/100}$. Find the gain at $\omega=1000$ rad/s.

$|H|=\dfrac{10}{\sqrt{1+100}}=0.995$, about **0 dB**. By the straight lines: 20 dB − 20 dB = 0 dB. The ruler method works.
:::

## Stability from the plot

For the open-loop function $GH$ of a feedback system:

- **Gain crossover** $\omega_{gc}$: where the gain is 0 dB.
- **Phase crossover** $\omega_{pc}$: where the phase is −180°.
- **Phase margin** $PM=180°+\angle GH(\omega_{gc})$.
- **Gain margin** $GM=-20\log|GH(\omega_{pc})|$ dB.

**Both positive: stable.** Good design: PM 30° to 60°, GM above 6 dB. For PM up to about 60°, $\zeta\approx PM/100$. At the edge of stability, both are zero.

A **time delay** $e^{-sT}$ does not change the gain but adds phase lag $-\omega T$, so it reduces the phase margin.

**Minimum phase system:** all poles and zeros are in the left half plane. Its phase can be found from its gain alone. A right-half-plane zero makes it non-minimum phase. An **all-pass** filter has flat gain and changes only the phase.

## What a Bode plot cannot show directly

It shows the **steady** response to sine waves. It does not directly show the transient: rise time, overshoot, settling time. There are rough links: a wider bandwidth means a faster rise ($t_r\approx0.35/BW$), and a higher peak in the gain means more overshoot.

::: check A Bode magnitude plot ends with a slope of −60 dB/decade. What do you know?
The system has **three more poles than zeros**.
:::

## Also asked in the exam

**Octaves between two frequencies:** $\log_2\dfrac{\omega_2}{\omega_1}=\dfrac{1}{0.301}\log_{10}\dfrac{\omega_2}{\omega_1}$. **Decades:** $\log_{10}\dfrac{\omega_2}{\omega_1}$.

**First line of the plot, type n:** it cuts 0 dB at $\omega=K^{1/n}$. **Dead time** changes only the phase (−ωT), not the magnitude.

::: exam
Slopes, the phase at a corner, "what is a Bode plot not used for", margins, and the definition of the transfer function (Laplace, zero initial conditions).
:::

::: mistake
- **Using $10\log$ for gain.** Voltage gain uses 20 log.
- **"Transfer function depends on the input."** It does not.
- **Reading −3 dB as half voltage.** It is half **power**, 0.707 of the voltage.
:::

::: summary
- $H(s)$: output/input in Laplace, zero start. Depends only on the system.
- Pole: −20 dB/dec, −45° at the corner, −90° finally. Zero: the opposite.
- −20 dB/dec = −6 dB/oct.
- Final slope: −20 × (poles − zeros).
- $PM=180°+\angle GH$ at 0 dB; $GM=-|GH|_{dB}$ at −180°. Both positive: stable.
:::
