## The story

::: story Drawing electricity with light
In 1897 Ferdinand Braun shot a thin beam of electrons at a glass screen covered with a glowing powder. Where the beam hit, a green spot appeared. A voltage could push the spot up and down. Another voltage could pull it from left to right. For the first time in history a human being could **see** the shape of a voltage.

Braun's tube became the oscilloscope and, later, television. A doctor has the stethoscope, a cook has the spoon; an electronics engineer has the **CRO**. If something does not work, she looks.
:::

## Digital multimeter (DMM)

Measures V, I, R. Everything is first turned into a **DC voltage**, then goes to an **ADC**, usually a **dual slope** type (accurate, rejects 50 Hz noise), then to counter and display.

- Input resistance about **10 MΩ**: little loading.
- **3½ digits:** highest reading 1999. The ½ digit shows only 0 or 1. **Resolution** $=1/10^n$ ($n$ full digits): 3½ → 1 in 1000 (0.001 V on the 1 V range).
- Accuracy: ±(% of reading + digits).
- "True RMS" meters are right for any wave.

::: example accuracy of a DMM
**Question.** ±(0.5% of reading + 1 digit); reading 5.00 V on a 10 V range of a 3-digit meter (1 digit = 0.01 V). Find the error.

$0.025+0.01=\mathbf{0.035\ V}$.
:::

## Cathode ray oscilloscope (CRO)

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

$V_{pp}=\mathbf{12\ V}$. RMS $=6/\sqrt2=\mathbf{4.24\ V}$. $T=20$ µs, $f=\mathbf{50\ kHz}$.
:::

## Lissajous figures (X-Y mode)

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

A CRO shows **amplitude against time**; a spectrum analyser shows **amplitude against frequency**.

- **Swept superheterodyne** type: a local oscillator is swept by a sawtooth; IF filter = **resolution bandwidth**.
- **FFT** type: calculates; good for low frequencies and short signals.
- Uses: harmonics, distortion, modulation, interference.

**Wave analyser** measures one component at a time. **Distortion meter:** $THD=\dfrac{\sqrt{V_2^2+V_3^2+\dots}}{V_1}$. **Logic analyser:** many digital lines at once.

**Signal generators:** AF, RF, function (sine, square, triangle), sweep, pulse.

::: check You want to see a spark that happens once a day. CRO or DSO?
**DSO:** set the trigger; it stores the event.
:::

## Also asked in the exam

**Match:** mixer → spectrum analyser. **Gating error** (±1 count) → frequency counter. QRS wave → ECG. **Storage CRT:** the phosphor (bistable) type has the shorter life; the mesh type lasts longer.

**Spectrum analyser:** attenuator, mixer with tunable oscillator, fixed IF filter, detector and video amplifier. It is a superheterodyne receiver.

**Digital storage oscilloscope:** digitises, stores, and shows the signal whenever we want.

::: exam
$t_rB=0.35$, Lissajous ratio, resolution of 3½ digits, DSO's pre-trigger, spectrum analyser axes.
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
