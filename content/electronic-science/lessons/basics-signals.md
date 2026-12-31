## The story

::: story The swing in the park
Push a child on a swing. It goes forward, slows, stops, comes back, and goes forward again. It repeats without your thinking about it. The voltage in your wall socket does exactly this, 50 times every second.

Anything that repeats can be described by just three numbers: **how far** it goes (amplitude), **how often** it repeats (frequency) and **where it is right now** (phase). Radio, sound, mains power and light are all this same swing, only at different speeds.
:::

## DC and AC

::: define Direct and alternating current
Definition: Direct current (DC) flows in one direction only. Alternating current (AC) reverses its direction periodically.
Explanation: An ideal DC has a constant value. An AC mostly follows a sine: $v=V_m\sin\omega t$, with an average of zero over a full cycle.
Simple example: A river always flows one way (DC). The tide comes and goes (AC).
Scientific example: A battery gives 1.5 V DC. The Indian mains give 230 V AC at 50 Hz: the direction changes 100 times in a second.
:::

- **DC** keeps one direction. A battery gives DC.
- **AC** keeps changing direction. The mains gives AC.

The most basic AC shape is the **sine wave**:

$$v(t)=V_m\sin(\omega t+\phi)$$

- $V_m$ is the **peak** (amplitude).
- $\omega$ is the **angular frequency** in rad/s.
- $\phi$ is the **phase**, the starting angle.

## Frequency, period and wavelength

::: define Frequency
Definition: Frequency is the number of complete cycles of a periodic quantity in one second. Its SI unit is the hertz (Hz).
Explanation: The **period** $T$ is the time of one cycle, so $f=\dfrac1T$. The angular frequency is $\omega=2\pi f$.
Simple example: A heart that beats 60 times a minute has a frequency of 1 Hz.
Scientific example: The mains have $f=50$ Hz: $T=\dfrac1{50}=20$ ms.
:::

::: define Wavelength
Definition: Wavelength is the distance between two successive points of a wave that are in the same phase, for example from crest to crest.
Explanation: A wave moves one wavelength in one period, so $v=f\lambda$. In free space $\lambda=\dfrac cf$.
Simple example: On the sea it is the distance from one wave top to the next.
Scientific example: At 1 GHz: $\lambda=\dfrac{3\times10^8}{10^9}=0.3$ m.
:::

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

::: define RMS value
Definition: The RMS (root mean square) value of an alternating current is that steady direct current which produces the same heat in the same resistor in the same time.
Explanation: Square, take the mean, take the root: $V_{rms}=\sqrt{\dfrac1T\int_0^Tv^2dt}$. For a sine $V_{rms}=\dfrac{V_m}{\sqrt2}$. For a sine the average of a **half** cycle is $\dfrac{2V_m}\pi$.
Simple example: Two heaters boil the water equally fast, one on DC, one on AC. Then the AC has this RMS value.
Scientific example: A sine of 10 V peak has $\dfrac{10}{\sqrt2}=7.07$ V RMS. At 100 Ω it gives $\dfrac{7.07^2}{100}=0.5$ W, like 7.07 V DC.
:::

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
**Idea.** RMS = Root of the Mean of the Square. Work from the last word to the first.

**Step 1.** *Square.* $(+5)^2=25$ and $(-5)^2=25$: always 25.

**Step 2.** *Mean.* The mean of 25 and 25 is 25.

**Step 3.** *Root.* $\sqrt{25}=5$.

[[5 V]]

**Easy way to remember.**

| Wave, peak V | RMS |
|---|---|
| Square (±V) | V |
| Sine | V/√2 |
| Triangle, sawtooth | V/√3 |
| Half-wave rectified sine | V/2 |
:::

RMS of other shapes: **square** $V_m$, **sine** $V_m/\sqrt2$, **triangle** $V_m/\sqrt3$.

If there is DC as well as AC, add the squares: $V=\sqrt{V_{dc}^2+V_{ac}^2}$.

## Phase: who comes first

::: define Phase difference
Definition: Phase difference is the angle by which one periodic quantity leads or lags another of the same frequency.
Explanation: One full cycle is 360°. A time shift $\Delta t$ means $\phi=360°\times\dfrac{\Delta t}T$.
Simple example: Two runners go round the same track at the same speed, but one started earlier.
Scientific example: At 50 Hz a shift of 5 ms is $360°\times\dfrac5{20}=90°$.
:::

Two friends run round the same track at the same speed. If one is a quarter lap ahead, the phase difference is 90°.

- **Resistor:** voltage and current move together.
- **Capacitor:** **current leads** voltage by 90°.
- **Inductor:** **voltage leads** current by 90°.

The memory word is **CIVIL**: in a **C**, **I** comes before **V**; **V** comes before **I** in an **L**.

## Reactance and impedance

::: define Impedance
Definition: Impedance is the total opposition that a circuit offers to alternating current. It is the ratio of the phasor voltage to the phasor current, measured in ohms.
Explanation: In symbols $Z=R+jX$. The real part $R$ (resistance) turns energy into heat. The part $X$ (**reactance**, $\omega L$ or $\frac1{\omega C}$) only stores energy and gives it back.
Simple example: Pushing a car: friction (resistance) and the weight of the car (reactance) both make it hard.
Scientific example: $R=3$ Ω and $X_L=4$ Ω: $|Z|=\sqrt{3^2+4^2}=5$ Ω.
:::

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

::: define Power factor
Definition: The power factor is the ratio of real power to apparent power. For sine waves it is the cosine of the phase angle between voltage and current.
Explanation: Real power $P=VI\cos\phi$ (watt) does work. Reactive power $Q=VI\sin\phi$ (VAR) goes back and forth.
Simple example: In a glass of lassi you drink the liquid (real power); the foam only fills the glass (reactive power).
Scientific example: 230 V, 10 A, φ = 60°: $P=230\times10\times0.5=1150$ W, and the power factor is 0.5.
:::

Only resistance uses up power. Coils and capacitors borrow energy and give it back.

$$P=V_{rms}I_{rms}\cos\phi$$

$\cos\phi=R/Z$ is the **power factor**. It is 1 for a pure resistor and 0 for a pure coil or capacitor.

## Analog and digital

::: define Analog and digital signal
Definition: An analog signal can take any value within a range at any time. A digital signal takes only a finite number of discrete values, usually two.
Explanation: Digital signals resist noise, because the receiver only decides between 0 and 1.
Simple example: A ramp (every height) and a staircase (only certain heights).
Scientific example: A microphone gives an analog voltage. An ADC of 8 bits turns it into one of $2^8=256$ numbers.
:::

An **analog** signal can take any value, like a mercury thermometer. A **digital** signal takes only fixed values, usually 0 and 1. Digital signals survive noise well because we only need to tell high from low.

## Also asked in the exam

**Linear or not?** y = 2x + 3 is *not* linear: zero input gives 3. A linear system must be additive and homogeneous.

**The ladder of test signals.** Each one is the integral of the one before: impulse → **step** → **ramp** $t$ → **parabola** $t^2/2$. Going back is differentiation. The derivative of the impulse is called the **doublet**.

::: exam
RMS, wavelength and CIVIL are used in almost every AC, communication and instrument question. The mix of DC and AC in one RMS value is a favourite trap.
:::

::: shortcut
- **MHz → m:** $\lambda=\dfrac{300}{f(\text{MHz})}$. 100 MHz: 3 m. In GHz: $\dfrac{30}f$ cm.
- **50 Hz → 20 ms, 1 kHz → 1 ms, 1 MHz → 1 µs.**
- **3-4-5 and 5-12-13.** $R=6$, $X=8$: $Z=10$, power factor 0.6.
- **ELI the ICE man.** In L the voltage (E) leads the current (I). In C the current leads.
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
