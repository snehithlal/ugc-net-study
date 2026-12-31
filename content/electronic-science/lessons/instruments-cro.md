## The story

::: story Drawing electricity with light
In 1897 Ferdinand Braun shot a thin beam of electrons at a glass screen covered with a glowing powder. Where the beam hit, a green spot appeared. A voltage could push the spot up and down. Another voltage could pull it from left to right. For the first time in history a human being could **see** the shape of a voltage.

Braun's tube became the oscilloscope and, later, television. A doctor has the stethoscope, a cook has the spoon; an electronics engineer has the **CRO**. If something does not work, she looks.
:::

## Digital multimeter (DMM)

::: define Digital multimeter
Definition: A digital multimeter (DMM) measures voltage, current and resistance by converting them into a DC voltage, digitising it and showing it as a number.
Explanation: "3½ digits": three full digits (0–9) and one half digit (0 or 1), so up to **1999**. Input resistance about 10 MΩ.
Simple example: A clock with numbers instead of hands.
Scientific example: 3½ digits on the 2 V range: resolution 1 mV.
:::

Measures V, I, R. Everything is first turned into a **DC voltage**, then goes to an **ADC**, usually a **dual slope** type (accurate, rejects 50 Hz noise), then to counter and display.

- Input resistance about **10 MΩ**: little loading.
- **3½ digits:** highest reading 1999. The ½ digit shows only 0 or 1. **Resolution** $=1/10^n$ ($n$ full digits): 3½ → 1 in 1000 (0.001 V on the 1 V range).
- Accuracy: ±(% of reading + digits).
- "True RMS" meters are right for any wave.

::: example accuracy of a DMM
**Question.** ±(0.5% of reading + 1 digit); reading 5.00 V on a 10 V range of a 3-digit meter (1 digit = 0.01 V). Find the error.

**Step 1.** *Part 1: 0.5% of the reading.* $0.005\times5=0.025$ V.

**Step 2.** *Part 2: one digit.* 0.01 V.

**Step 3.** *Add.* $0.025+0.01=\mathbf{0.035\ V}$.
:::

## Cathode ray oscilloscope (CRO)

::: define Cathode ray oscilloscope
Definition: A cathode ray oscilloscope (CRO) is an instrument that shows the waveform of a voltage over time by a moving electron beam on a fluorescent screen.
Explanation: Deflection $D=\dfrac{Ll_dE_d}{2dE_a}$. Vertical: signal; horizontal: **sawtooth** (time base). Rise time $t_r=\dfrac{0.35}{BW}$.
Simple example: A pencil that moves evenly while the hand trembles.
Scientific example: 35 MHz: $t_r=10$ ns.
:::

{{fig:crt}}

**Parts:** electron gun (cathode, **grid = brightness**, anodes = **focus** and speed), **vertical and horizontal plates**, phosphor screen, **aquadag** coating (collects electrons).

$$\text{Deflection }D=\frac{L\,l_d\,E_d}{2\,d\,E_a}$$

($L$ to the screen, $l_d$ plate length, $d$ distance between plates, $E_d$ deflecting voltage, $E_a$ accelerating voltage.)

- **Vertical channel:** attenuator, amplifier, **delay line** (so that the start of the wave is seen).
- **Horizontal:** **sawtooth** time base; **trigger** starts it always at the same point, so the picture stands still.

**Deflection sensitivity** $S=\dfrac D{E_d}=\dfrac{L\,l_d}{2\,d\,E_a}$ (metres per volt): how far one volt moves the spot. A higher accelerating voltage gives a **brighter** spot but **less** sensitivity. The **deflection factor** is $1/S$ (volts per metre).

**Reading:** voltage = divisions × V/div. Period = divisions × time/div.

$$t_r\times BW=0.35$$

A 35 MHz scope cannot show edges faster than 10 ns. Measured: $t=\sqrt{t_{signal}^2+t_{scope}^2}$.

**Probe ×10:** 10 MΩ, small capacitance, signal ÷ 10. Adjust it with a square wave.

**Two traces with one beam:** **alternate** (high frequencies), **chop** (low). **Dual beam** has two guns.

::: example reading a screen
**Question.** The wave is 6 divisions high at 2 V/div, and one cycle takes 4 divisions at 5 µs/div. Find $V_{pp}$, RMS and f.

**Step 1.** *Height.* $6\times2=12$ V: this is $V_{pp}$, from bottom to top.

**Step 2.** *Peak.* Half of it: 6 V.

**Step 3.** *RMS.* $\dfrac6{\sqrt2}=\mathbf{4.24\ V}$.

**Step 4.** *Time of one cycle.* $4\times5=20$ µs.

**Step 5.** *Frequency.* $f=\dfrac1{20\ \mu s}=\dfrac1{20\times10^{-6}}=50000$ Hz $=\mathbf{50\ kHz}$.
:::

## Lissajous figures (X-Y mode)

::: define Lissajous figure
Definition: A Lissajous figure is the curve on the screen of an oscilloscope when two sine voltages are applied to its horizontal and vertical inputs.
Explanation: $\dfrac{f_y}{f_x}=\dfrac{\text{horizontal tangencies}}{\text{vertical tangencies}}$. Phase: $\sin\phi=\dfrac{y_{x=0}}{y_{max}}$.
Simple example: Two swings push one pencil.
Scientific example: Line: 0° or 180°. Circle: 90° and equal amplitudes.
:::

{{fig:lissajous}}

Equal frequencies: line at 0° (or 180°), **circle** at 90° with equal sizes, otherwise ellipse:

$$\sin\phi=\frac{y_{\text{at }x=0}}{y_{max}}$$

Different frequencies:

$$\frac{f_y}{f_x}=\frac{\text{points touching a horizontal line}}{\text{points touching a vertical line}}$$

## Digital storage oscilloscope (DSO)

Input → **ADC** → **memory** → display.

- Sees **single events** and what happened **before** the trigger.
- Can keep, print and calculate (FFT).
- **Sampling rate** (GS/s): at least 2.5 times the bandwidth; memory depth = rate × time.
- Low sampling gives **aliasing**: a false slow wave.

Analog storage used special phosphor tubes.

## Spectrum analyser

::: define Spectrum analyser
Definition: A spectrum analyser shows the amplitude of a signal as a function of frequency.
Explanation: A swept superheterodyne receiver, or a digital one with FFT. The oscilloscope works in the **time** domain, the analyser in the **frequency** domain.
Simple example: It writes the notes of a chord.
Scientific example: AM with one tone: three lines, at $f_c$ and $f_c\pm f_m$.
:::

A CRO shows **amplitude against time**; a spectrum analyser shows **amplitude against frequency**.

- **Swept superheterodyne** type: a local oscillator is swept by a sawtooth; IF filter = **resolution bandwidth**.
- **FFT** type: calculates; good for low frequencies and short signals.
- Uses: harmonics, distortion, modulation, interference.

**Wave analyser** measures one component at a time. **Distortion meter:** $THD=\dfrac{\sqrt{V_2^2+V_3^2+\dots}}{V_1}$. **Logic analyser:** many digital lines at once.

**Signal generators:** AF, RF, function (sine, square, triangle), sweep, pulse.

::: check You want to see a spark that happens once a day. CRO or DSO?
**Idea.** The spark happens once and is gone.

- **CRO:** draws only while the signal is there. The picture disappears at once.
- **DSO:** samples the signal all the time, stores it, and stops at the **trigger**. It even shows what happened **before** (pre-trigger).

**Answer.** **DSO**, in single-shot mode.

**Remember.** Repeating signal: both. Single event: digital storage.
:::

## What the papers keep asking

1. **Rise time and bandwidth:** $t_r\times BW=0.35$, and $t_{shown}^2=t_{signal}^2+t_{CRO}^2$.
2. **Digits of a meter:** 3½ → 1999, 4½ → 19999. Resolution $1/10^n$.
3. **Lissajous figures:** frequency by counting the touching points.
4. **Order of blocks** in a CRO, a DSO and a spectrum analyser.

**Lissajous counting:** $\dfrac{f_y}{f_x}=\dfrac{n_h}{n_v}$. Here $n_h$ is the number of points where the figure touches a **horizontal** line, and $n_v$ the number where it touches a **vertical** line.

**Orders to know**

- **CRO, vertical:** input → attenuator → amplifier → **delay line** → plates. **Horizontal:** trigger → sawtooth → amplifier → plates.
- **DSO:** attenuator → amplifier → sample and hold → **ADC → memory** → DAC or display.
- **Spectrum analyser:** attenuator → **mixer with a swept oscillator** → fixed IF filter → detector → screen.

## More solved examples

::: try true rise time
A 100 MHz oscilloscope shows a rise time of 6 ns. What is the real one?
---
**Step 1.** *The scope itself needs time.* $\dfrac{0.35}{100\text{ MHz}}=3.5$ ns.

**Step 2.** *Rise times add as squares.* Shown² = real² + scope².

**Step 3.** *Real.* $\sqrt{6^2-3.5^2}=\sqrt{36-12.25}=\mathbf{4.87\ ns}$.

**Shortcut.** The real one is always shorter than the shown one.
:::

::: try frequency from a figure
The horizontal plates get 1 kHz. The figure touches a horizontal line at 3 points and a vertical line at 2 points. What is the vertical frequency?
---
**Step 1.** *Rule.* $\dfrac{f_y}{f_x}=\dfrac{\text{touches of the horizontal line}}{\text{touches of the vertical line}}$.

**Step 2.** *Put in.* $\dfrac{f_y}{f_x}=\dfrac32$.

**Step 3.** $f_y=1.5\times1$ kHz $=\mathbf{1.5\ kHz}$.

**Remember.** A quicker vertical movement makes more tops, and tops touch the horizontal line.
:::

::: try digits
What is the resolution of a 4½ digit meter on its 10 V range? How does it show 12.345 V on this range?
---
**Step 1.** 4 full digits: $1/10^4=0.0001$ of the range, that is $\mathbf{1\ mV}$.

**Step 2.** With the ½ digit it can go up to 19.999, so it shows **12.345**.

On the 1 V range the same meter shows 0.6789 as 0.6789 (four places after the point).
:::

::: try accuracy at a small reading
A 0 to 300 V voltmeter has 1% accuracy at full scale. It shows 60 V. What is the possible error in per cent?
---
**Step 1.** *The accuracy belongs to the full scale.* 1% of 300 V = 3 V.

**Step 2.** *This error is the same everywhere on the scale.* So also at 60 V.

**Step 3.** *Compared with the reading.* $\dfrac3{60}\times100=\mathbf{5\%}$.

**Lesson.** Choose the range so that the pointer stands in the upper part.

**Shortcut.** Error × full scale ÷ reading: $1\%\times5$.
:::

## Also asked in the exam

**Match:** mixer → spectrum analyser. **Gating error** (±1 count) → frequency counter. QRS wave → ECG. **Storage CRT:** the phosphor (bistable) type has the shorter life; the mesh type lasts longer.

**Spectrum analyser:** attenuator, mixer with tunable oscillator, fixed IF filter, detector and video amplifier. It is a superheterodyne receiver.

**Digital storage oscilloscope:** digitises, stores, and shows the signal whenever we want.

::: exam
$t_rB=0.35$, Lissajous ratio, resolution of 3½ digits, DSO's pre-trigger, spectrum analyser axes.
:::

::: shortcut
- **$t_r=\dfrac{0.35}{BW}$.** 100 MHz: 3.5 ns.
- **Peak-to-peak = divisions × V/div; ×10 if the probe is ×10.**
- **Total rise time:** $\sqrt{t_1^2+t_2^2}$.
- **½ digit → 0 or 1.** 3½: 1999, 4½: 19999.
:::

::: mistake
- **Grid = focus.** Grid = brightness; anode = focus.
- **$V_{pp}$ as RMS.** Divide by $2\sqrt2$.
- **Lissajous upside down.** Horizontal touches belong to $f_y$.
:::

::: summary
- DMM: dual slope ADC, 10 MΩ. 3½ digits: 1999.
- CRO: gun, plates, sawtooth, trigger, delay line.
- $BW=0.35/t_r$.
- Circle: 90°, equal sizes.
- DSO: memory, single events, before the trigger.
- Spectrum analyser: amplitude against frequency.
:::
