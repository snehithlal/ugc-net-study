## The story

::: story The report card of an amplifier
You buy a music system. The seller says "very good sound". But what does that mean? Does it play the deep drum? Does it play the high flute? Does it delay some notes more than others?

An engineer answers with two graphs. The first shows **how loud** each frequency comes out. The second shows **how late** it comes. Together they are the **Bode plot**, the report card of any amplifier, filter or control system. Hendrik Bode found in the 1930s that these curves can be drawn with straight lines and a ruler in one minute. You will learn that trick now.
:::

## Transfer function, poles and zeros

::: define Transfer function
Definition: The transfer function of a linear time-invariant system is the ratio of the Laplace transform of the output to that of the input, with all initial conditions zero.
Explanation: **Zeros** are the values of $s$ where it is 0, **poles** where it is infinite. It does not depend on the input.
Simple example: A recipe: tell me what goes in, and I tell you what comes out.
Scientific example: RC low pass: $H=\dfrac1{1+sRC}$, pole at $-\dfrac1{RC}$, no finite zero.
:::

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

::: define Bode plot
Definition: A Bode plot consists of two graphs of a transfer function over the logarithm of frequency: the magnitude in decibels and the phase in degrees.
Explanation: Each simple pole bends the line by −20 dB per decade and gives −90° in the end. Each zero gives +20 dB per decade and +90°.
Simple example: The height profile of a walk: at each corner the path becomes steeper.
Scientific example: $\dfrac{100}{s(s+10)}$ begins with −20 and goes on with −40 dB/decade after 10 rad/s.
:::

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

**Step 1.** *Formula.* Size of the bottom: $\sqrt{1+(\omega/100)^2}$.

**Step 2.** *Put in.* $\omega/100=1000/100=10$. So $\sqrt{1+100}=10.05$.

**Step 3.** *Divide.* $|H|=\dfrac{10}{10.05}=0.995$, about 1.

**Step 4.** *In dB.* $20\log1=\mathbf{0\ dB}$.

**Check.** With straight lines: start at 20 dB, one decade after the corner: −20 dB. $20-20=0$ dB. The ruler method works.
:::

## Stability from the plot

::: define Gain margin and phase margin
Definition: The gain margin is the amount of gain, in decibels, that can be added before the closed loop becomes unstable. The phase margin is the additional phase lag that would make it unstable.
Explanation: $GM=-|G|_{dB}$ at the phase crossover ($-180°$). $PM=180°+\angle G$ at the gain crossover (0 dB). Both must be positive.
Simple example: The distance to the edge of a cliff, measured in two directions.
Scientific example: Phase at 0 dB is −135°: $PM=45°$. Gain at −180° is −8 dB: $GM=8$ dB. Stable.
:::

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
**Idea.** Each pole bends the line by −20 dB/decade, each zero by +20.

**Step 1.** Final slope = $-20\times(\text{poles}-\text{zeros})$.

**Step 2.** $-60=-20\times3$.

**Answer.** There are **three more poles than zeros**. Not simply "three poles".

**Shortcut.** Final phase of a minimum phase system: $-90°\times3=-270°$. And at the **start**, a slope of −20 dB/decade means one pole at the origin (type 1).
:::

## The method, slowly

1. **Write every bracket as $(1+s/\omega)$.** So $(s+20)$ becomes $20(1+s/20)$. Collect all numbers in front.
2. **Number in front to dB:** $20\log K$. Learn these: 2 = 6 dB, 10 = 20 dB, 100 = 40 dB, half = −6 dB.
3. **Mark the corners** on the frequency line: each bracket turns at its own $\omega$.
4. **Walk from left to right.** Each bracket **below** (a pole) turns the line **down** by 20 dB for each decade. Each bracket **on top** (a zero) turns it **up** by 20.
5. A free $s$ below means the line falls already from the start. Its height at $\omega=1$ is $20\log K$.

**Decade** = 10 times. **Octave** = 2 times. −20 dB per decade is the same as −6 dB per octave.

## More solved examples

::: try from the plot to H(s)
The line is flat at 20 dB up to 10 rad/s, then falls with 20 dB per decade up to 100 rad/s, then it is flat again. Find $H(s)$.
---
**Step 1.** 20 dB is a gain of 10. So $K=10$.

**Step 2.** The line bends down at 10: a **pole** at 10.

**Step 3.** It bends up again at 100: a **zero** at 100.

**Answer.** $H(s)=\mathbf{10\,\dfrac{1+s/100}{1+s/10}}$. Check: after one decade of falling, $20-20=0$ dB, a gain of 1. And for large $s$: $10\times10/100=1$. Good.
:::

::: try with an integrator
$H(s)=\dfrac{50}{s(1+s/5)}$. Find the gain at $\omega=1$ and at $\omega=10$ from the straight lines.
---
**Step 1.** At $\omega=1$: $20\log50=\mathbf{34\ dB}$. The line falls with 20 dB per decade.

**Step 2.** At $\omega=5$: $34-20\log5=34-14=20$ dB. Here the second pole starts: now 40 dB per decade.

**Step 3.** From 5 to 10 is one octave: −12 dB. So $20-12=\mathbf{8\ dB}$.

**Exact:** $\dfrac{50}{10\sqrt{1+4}}=2.24$, which is 7 dB. The straight lines are only a little wrong.
:::

::: try two equal poles
$H(s)=\dfrac1{(1+s/10)^2}$. Find size and phase at $\omega=10$.
---
**Step 1.** *One pole at its corner frequency:* $\left|\dfrac1{1+j}\right|=\dfrac1{\sqrt2}$. That is −3 dB, and the angle is −45°.

**Step 2.** *Two of them:* the sizes multiply, the angles add.

**Step 3.** *Size.* $\dfrac1{\sqrt2}\times\dfrac1{\sqrt2}=\dfrac12$, that is $\mathbf{-6\ dB}$.

**Step 4.** *Phase.* $-45°-45°=\mathbf{-90°}$.

**Shortcut.** n equal poles at the corner: −3n dB and −45n degrees.
:::

::: try gain margin with numbers
$G(s)=\dfrac{10}{s(s+1)(s+5)}$. Find the gain margin.
---
**Step 1. Where is the phase −180°?** The free $s$ gives −90°. So the other two must give −90° together: $\omega^2=1\times5$, $\omega=2.24$ rad/s.

**Step 2. Size there:** $\dfrac{10}{2.24\times\sqrt{1+5}\times\sqrt{25+5}}=\dfrac{10}{30}=0.333$.

**Step 3.** Gain margin $=1/0.333=3$, that is $20\log3=\mathbf{9.5\ dB}$.

**Meaning.** The gain can become 3 times larger before the system swings. The Routh test says the same: $K<30$.
:::

## Also asked in the exam

**Octaves between two frequencies:** $\log_2\dfrac{\omega_2}{\omega_1}=\dfrac{1}{0.301}\log_{10}\dfrac{\omega_2}{\omega_1}$. **Decades:** $\log_{10}\dfrac{\omega_2}{\omega_1}$.

**First line of the plot, type n:** it cuts 0 dB at $\omega=K^{1/n}$. **Dead time** changes only the phase (−ωT), not the magnitude.

::: exam
Slopes, the phase at a corner, "what is a Bode plot not used for", margins, and the definition of the transfer function (Laplace, zero initial conditions).
:::

::: shortcut
- **Slope at the start:** −20 × type.
- **Break = pole at $\dfrac1T$** for $(1+sT)$. At the break the real curve is 3 dB lower.
- **ζ ≈ $\dfrac{PM}{100}$.** PM 45°: ζ about 0.45.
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
