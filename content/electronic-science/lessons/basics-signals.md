## The story

::: story The swing in the park
Push a child on a swing. It goes forward, slows, stops, comes back, and goes forward again. It repeats without your thinking about it. The voltage in your wall socket does exactly this, 50 times every second.

Anything that repeats can be described by just three numbers: **how far** it goes (amplitude), **how often** it repeats (frequency) and **where it is right now** (phase). Radio, sound, mains power and light are all this same swing, only at different speeds.
:::

## DC and AC

- **DC** keeps one direction. A battery gives DC.
- **AC** keeps changing direction. The mains gives AC.

The most basic AC shape is the **sine wave**:

$$v(t)=V_m\sin(\omega t+\phi)$$

- $V_m$ is the **peak** (amplitude).
- $\omega$ is the **angular frequency** in rad/s.
- $\phi$ is the **phase**, the starting angle.

## Frequency, period and wavelength

**Period** $T$ is the time of one full cycle. **Frequency** $f$ is the number of cycles in one second, in **hertz (Hz)**.

$$f=\frac1T\qquad\omega=2\pi f$$

If the wave travels, one cycle covers a distance called the **wavelength**:

$$\lambda=\frac{c}{f}\qquad c=3\times10^8\text{ m/s}$$

| Signal | Frequency |
|---|---|
| Indian mains | 50 Hz |
| Sound we hear | 20 Hz to 20 kHz |
| AM radio | about 0.5 to 1.6 MHz |
| FM radio | 88 to 108 MHz |
| Wi-Fi | 2.4 and 5 GHz |
| Visible light | about $4$ to $7.5\times10^{14}$ Hz |

::: example radio wavelength
**Question.** What is the wavelength of 100 MHz FM radio?

**Step 1.** *Formula.* $\lambda=\dfrac cf$, with $c=3\times10^8$ m/s.

**Step 2.** *Units first.* 100 MHz = $100\times10^6$ Hz = $10^8$ Hz.

**Step 3.** *Put in.* $\lambda=\dfrac{3\times10^8}{10^8}=\mathbf{3\ m}$.

**What does it mean?** One wave is 3 m long. A quarter of it is 75 cm, about the length of a car aerial.
:::

## Peak, peak-to-peak, average and RMS

- **Peak-to-peak** $=2V_m$.
- **Average** over a full sine cycle $=0$, because the two halves cancel.
- Average of a **rectified** sine $=2V_m/\pi=0.637V_m$.
- **RMS** is the DC voltage that would give the same heat:

$$V_{rms}=\frac{V_m}{\sqrt2}=0.707V_m$$

RMS means *root of the mean of the square*. Do it backwards: square the wave, take the mean, then take the root.

::: example the wall socket
**Question.** Indian mains is 230 V. What is its peak?

**Step 1.** *What is given?* "230 V" is the **RMS** value.

**Step 2.** *Formula.* $V_m=\sqrt2\times V_{rms}$, and $\sqrt2=1.414$.

**Step 3.** *Put in.* $V_m=1.414\times230=\mathbf{325\ V}$.

**Remember.** Parts in mains circuits need ratings well above 230 V.
:::

::: check What is the RMS value of a square wave that switches between +5 V and −5 V?
**5 V.** Its square is always 25, the mean is 25 and the root is 5. For a square wave, RMS equals the peak.
:::

RMS of other shapes: **square** $V_m$, **sine** $V_m/\sqrt2$, **triangle** $V_m/\sqrt3$.

If there is DC as well as AC, add the squares: $V=\sqrt{V_{dc}^2+V_{ac}^2}$.

## Phase: who comes first

Two friends run round the same track at the same speed. If one is a quarter lap ahead, the phase difference is 90°.

- **Resistor:** voltage and current move together.
- **Capacitor:** **current leads** voltage by 90°.
- **Inductor:** **voltage leads** current by 90°.

The memory word is **CIVIL**: in a **C**, **I** comes before **V**; **V** comes before **I** in an **L**.

## Reactance and impedance

Capacitors and inductors also oppose AC, but the amount depends on frequency. This is **reactance**:

$$X_L=2\pi fL\qquad X_C=\frac1{2\pi fC}$$

**Impedance** joins resistance and reactance. They are 90° apart, so we use Pythagoras:

$$Z=\sqrt{R^2+(X_L-X_C)^2}$$

::: example 3, 4, 5 again
**Question.** 30 Ω of resistance is in series with 40 Ω of inductive reactance. Find $Z$.

**Step 1.** *Formula.* $Z=\sqrt{R^2+X^2}$.

**Step 2.** *Squares.* $30^2=900$ and $40^2=1600$.

**Step 3.** *Add, then take the root.* $900+1600=2500$, and $\sqrt{2500}=\mathbf{50\ \Omega}$.

**Trap.** It is not $30+40=70$ Ω, because R and X stand at a right angle to each other.
:::

## Power in AC

Only resistance uses up power. Coils and capacitors borrow energy and give it back.

$$P=V_{rms}I_{rms}\cos\phi$$

$\cos\phi=R/Z$ is the **power factor**. It is 1 for a pure resistor and 0 for a pure coil or capacitor.

## Analog and digital

An **analog** signal can take any value, like a mercury thermometer. A **digital** signal takes only fixed values, usually 0 and 1. Digital signals survive noise well because we only need to tell high from low.

## Also asked in the exam

**Linear or not?** y = 2x + 3 is *not* linear: zero input gives 3. A linear system must be additive and homogeneous.

**The ladder of test signals.** Each one is the integral of the one before: impulse → **step** → **ramp** $t$ → **parabola** $t^2/2$. Going back is differentiation. The derivative of the impulse is called the **doublet**.

::: exam
RMS, wavelength and CIVIL are used in almost every AC, communication and instrument question. The mix of DC and AC in one RMS value is a favourite trap.
:::

::: mistake
- **Treating 230 V as the peak.** It is the RMS value.
- **Adding R and X directly.** Use the square root of the squares.
- **Forgetting $2\pi$.** $\omega$ and $f$ are different numbers.
:::

::: summary
- $f=1/T$, $\omega=2\pi f$, $\lambda=c/f$.
- RMS: square $V_m$, sine $0.707V_m$, triangle $0.577V_m$.
- Full sine average is 0; rectified average is $0.637V_m$.
- CIVIL tells who leads.
- $X_L=\omega L$, $X_C=1/\omega C$, $Z=\sqrt{R^2+X^2}$.
- $P=VI\cos\phi$.
:::
