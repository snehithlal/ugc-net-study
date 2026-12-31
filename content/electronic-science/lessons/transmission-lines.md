## The story

::: story The cable that died in a month
In 1858 a telegraph cable was laid across the whole Atlantic. Queen Victoria sent 98 words to the American President. It took sixteen hours. The pulses did not arrive as sharp clicks but as a long, slow smear. The chief electrician raised the voltage to 2,000 volts to push harder, and burned the cable. It had lived for less than a month.

Thomson, and later the lonely genius Oliver Heaviside, understood the mistake: a long cable is **not simply a wire**. It has capacitance and inductance at every centimetre, and a signal runs along it as a **wave**. This lesson is what they learned from the death of that cable.
:::

## The big idea

::: define Transmission line
Definition: A transmission line is a system of at least two conductors that guides electromagnetic energy from one place to another, and whose length is comparable to the wavelength.
Explanation: It is described by R, L, G, C **per unit length** (distributed parameters). Rule: longer than about $\dfrac\lambda{10}$.
Simple example: A long corridor in which you hear your own echo.
Scientific example: At 50 Hz ($\lambda=6000$ km) a wire of 10 m is just a wire. At 1 GHz (30 cm) even 5 cm is a line.
:::

::: idea
Shake one end of a rope tied to a wall. A wave runs along it and **bounces back**. Now imagine the rope ends in a perfect shock absorber: nothing returns.

A cable behaves the same way at high frequency. If the load does not suit the line, part of the wave comes back. A **matched** load absorbs everything.
:::

::: recall when is a wire a transmission line?
When its length is a fair fraction of a wavelength (often more than about $\lambda/10$). Wavelength is $\lambda=v/f$. At 50 Hz it is 6000 km, so house wiring is just wire. At 3 GHz it is 10 cm, so even a short track counts.
:::

## Line constants

::: define Characteristic impedance
Definition: The characteristic impedance is the ratio of voltage to current of a wave travelling in one direction on the line. It is the input impedance of an infinitely long line.
Explanation: $Z_0=\sqrt{\dfrac{R+j\omega L}{G+j\omega C}}$, without loss $\sqrt{\dfrac LC}$. **Distortionless:** $\dfrac RL=\dfrac GC$.
Simple example: The "feel" of a rope when you send a wave along it.
Scientific example: L = 250 nH/m, C = 100 pF/m: $Z_0=\sqrt{2500}=50$ Ω.
:::

Each metre of line has resistance $R$, inductance $L$, conductance $G$ and capacitance $C$.

$$\gamma=\alpha+j\beta=\sqrt{(R+j\omega L)(G+j\omega C)}$$

$$Z_0=\sqrt{\frac{R+j\omega L}{G+j\omega C}}$$

- $\alpha$ is the attenuation (how fast it fades), in Np/m
- $\beta=2\pi/\lambda$ is the phase change per metre
- $Z_0$ is the **characteristic impedance**

**Lossless line** ($R=G=0$): $Z_0=\sqrt{L/C}$, $\beta=\omega\sqrt{LC}$, $v=1/\sqrt{LC}$.

**Distortionless line:** $\dfrac{R}{L}=\dfrac{G}{C}$. All frequencies fade equally and travel at the same speed.

$Z_0$ does **not** depend on the length of the line.

::: example characteristic impedance
$L=0.25$ µH/m, $C=100$ pF/m.

$Z_0=\sqrt{\dfrac{0.25\times10^{-6}}{100\times10^{-12}}}=\sqrt{2500}=\mathbf{50\ \Omega}$.

Speed $=1/\sqrt{LC}=1/\sqrt{2.5\times10^{-17}}=\mathbf{2\times10^8\ m/s}$.
:::

## Reflection coefficient

$$\Gamma=\frac{Z_L-Z_0}{Z_L+Z_0}$$

| Load | $\Gamma$ | What happens |
|---|---|---|
| Matched, $Z_L=Z_0$ | 0 | no reflection |
| Short, $Z_L=0$ | −1 | all returns, voltage flipped |
| Open, $Z_L=\infty$ | +1 | all returns, not flipped |
| Pure reactance | $\lvert\Gamma\rvert=1$ | all returns, phase shifted |

Fraction of **power** reflected is $|\Gamma|^2$. Return loss is $-20\log_{10}|\Gamma|$ dB.

## VSWR

::: define Standing wave ratio
Definition: The voltage standing wave ratio (VSWR) is the ratio of the largest to the smallest voltage amplitude along a line.
Explanation: $S=\dfrac{1+|\Gamma|}{1-|\Gamma|}$, from 1 (matched) to infinity (total reflection). Neighbouring maxima are $\dfrac\lambda2$ apart.
Simple example: Calm water if nothing comes back, high and low places if waves return.
Scientific example: $Z_L=100$ Ω on 50 Ω: $\Gamma=\frac13$, $S=2$.
:::

The going and returning waves add in some places and cancel in others. The pattern stands still, so it is a **standing wave**.

{{fig:standing-wave}}

$$S=\frac{V_{max}}{V_{min}}=\frac{1+|\Gamma|}{1-|\Gamma|},\qquad |\Gamma|=\frac{S-1}{S+1}$$

$S$ runs from 1 (perfect) to infinity (total reflection). Two maxima are $\lambda/2$ apart. A maximum and the next minimum are $\lambda/4$ apart.

For a purely resistive load, $S=Z_L/Z_0$ or $Z_0/Z_L$, whichever is above 1.

::: example from load to VSWR
$Z_0=50$ Ω, $Z_L=150$ Ω.

**Step 1.** $\Gamma=(150-50)/(150+50)=0.5$.

**Step 2.** $S=1.5/0.5=\mathbf{3}$. Check: $150/50=3$.

**Step 3.** Reflected power $=0.5^2=\mathbf{25\%}$. The load gets 75%.
:::

## Input impedance

For a lossless line of length $l$:

$$Z_{in}=Z_0\frac{Z_L+jZ_0\tan\beta l}{Z_0+jZ_L\tan\beta l}$$

You rarely need the full formula. Learn these cases:

- $l=\lambda/2$: $Z_{in}=Z_L$. The line repeats the load.
- $l=\lambda/4$: $Z_{in}=Z_0^2/Z_L$. The line **inverts** the load. A short looks open, and an open looks short.
- Shorted line: $Z_{in}=jZ_0\tan\beta l$, inductive when shorter than $\lambda/4$.
- Open line: $Z_{in}=-jZ_0\cot\beta l$, capacitive when shorter than $\lambda/4$.

**Finding $Z_0$ by measurement:** $Z_0=\sqrt{Z_{oc}Z_{sc}}$.

::: example quarter-wave transformer
**Question.** Match a 200 Ω load to a 50 Ω line.

Insert a $\lambda/4$ piece with $Z_{0}'=\sqrt{50\times200}=\mathbf{100\ \Omega}$.

Check: $Z_{in}=100^2/200=50$ Ω. It matches, but only near one frequency.
:::

## Matching tools

::: define Impedance matching
Definition: Impedance matching is the adjustment of a load so that its impedance equals the characteristic impedance of the line and no wave is reflected.
Explanation: **Quarter wave transformer:** $Z_T=\sqrt{Z_0Z_L}$. **Stub:** a short piece of line that cancels the reactance. The **Smith chart** shows all this.
Simple example: A soft ramp instead of a step.
Scientific example: 50 Ω to 200 Ω: $\sqrt{10000}=100$ Ω.
:::

- **Quarter-wave transformer:** for real loads
- **Stub:** a short piece of line, open or shorted, placed in parallel to cancel the reactance
- **Smith chart:** a map of impedance on the $\Gamma$ circle. The centre is a perfect match. One full turn is $\lambda/2$. Moving towards the generator is clockwise.

## The method, slowly

1. **Start at the load, never at the source.** Calculate $\Gamma=\dfrac{Z_L-Z_0}{Z_L+Z_0}$.
2. **Think before you calculate:** same as $Z_0$: nothing comes back. Larger: Γ is positive. Smaller: Γ is negative.
3. **From $|\Gamma|$ you get everything:** VSWR, reflected power, return loss.
4. **For the input impedance look at the length first.** Is it $\lambda/4$ or $\lambda/2$, or longer by a full $\lambda/2$? Then you do not need the long formula.
5. $\beta l$ in degrees $=360°\times l/\lambda$. So $\lambda/8$ is 45°, and $\tan45°=1$.

## More solved examples

::: try a complex load
$Z_0=50$ Ω, $Z_L=50+j50$ Ω. Find $|\Gamma|$ and the VSWR.
---
**Step 1.** $\Gamma=\dfrac{j50}{100+j50}=\dfrac{j}{2+j}$.

**Step 2.** Size: size of the top ÷ size of the bottom $=\dfrac1{\sqrt{4+1}}=\mathbf{0.447}$.

**Step 3.** $S=\dfrac{1.447}{0.553}=\mathbf{2.62}$.

**Step 4.** Reflected power: $0.447^2=0.2$, so **20%**.
:::

::: try a coil made from a piece of line
A 75 Ω line of length $\lambda/8$ is shorted at the end. Which part does it replace at 100 MHz?
---
**Step 1.** Shorted line: $Z_{in}=jZ_0\tan\beta l$.

**Step 2.** $\beta l=360°/8=45°$, $\tan45°=1$. $Z_{in}=\mathbf{+j75\ \Omega}$: a **coil**.

**Step 3.** $L=\dfrac{75}{2\pi\times10^8}=\mathbf{119\ nH}$.
:::

::: try measuring with a slotted line
$V_{max}=6$ V, $V_{min}=2$ V, two minima are 20 cm apart, and there is a minimum exactly at the load. $Z_0=50$ Ω, speed $2\times10^8$ m/s. Find the VSWR, the frequency and the load.
---
**Step 1.** $S=6/2=\mathbf3$.

**Step 2.** Two minima are half a wavelength apart: $\lambda=40$ cm. $f=\dfrac{2\times10^8}{0.4}=\mathbf{500\ MHz}$.

**Step 3.** A voltage **minimum** at the load means that the load is **smaller** than $Z_0$ and real: $Z_L=50/3=\mathbf{16.7\ \Omega}$.
:::

::: try Z₀ from two measurements, and loss
A line shows 100 Ω with an open end and 25 Ω with a shorted end. Find $Z_0$. Another cable loses 3 dB in 100 m. How much of 10 W arrives after 50 m?
---
**Step 1.** $Z_0=\sqrt{Z_{oc}Z_{sc}}=\sqrt{100\times25}=\mathbf{50\ \Omega}$.

**Step 2.** 50 m lose 1.5 dB. $10^{-0.15}=0.708$.

**Answer.** $\mathbf{7.1\ W}$ arrive.
:::

## Also asked in the exam

**Frequency capability from low to high:** open parallel wire, flexible coax, rigid coax, waveguide.

**Coaxial line:** $Z_0=\dfrac{138}{\sqrt{\varepsilon_r}}\log\dfrac ba$. **Two wires:** 276 in place of 138.

**Parallel plates (width b, distance d):** $L=\mu\dfrac db$, $C=\varepsilon\dfrac bd$, $G=\sigma\dfrac bd$, $Z_0=\sqrt{\dfrac\mu\varepsilon}\dfrac db$.

**Open end:** Γ = +1. A pulse from a gate gives overshoot and ringing. A matching resistor stops it.

**Coaxial cable, inner radius $a$, outer radius $b$** (per metre):

| Quantity | Formula |
|---|---|
| Capacitance $C$ | $\dfrac{2\pi\varepsilon}{\ln(b/a)}$ |
| Inductance $L$ | $\dfrac{\mu}{2\pi}\ln\dfrac ba$ |
| Leakage $G$ | $\dfrac{2\pi\sigma}{\ln(b/a)}$ |
| Impedance $Z_0$ | $\dfrac1{2\pi}\sqrt{\dfrac\mu\varepsilon}\ln\dfrac ba=\dfrac{138}{\sqrt{\varepsilon_r}}\log\dfrac ba$ |

**How to remember:** C and G look alike (ε and σ on top, ln below). L is the other way round. For a two-wire line with distance $d$ and wire radius $r$: $Z_0=\dfrac{276}{\sqrt{\varepsilon_r}}\log\dfrac dr$.

::: shortcut
- **λ/2 repeats the load. λ/4 turns it upside down:** $\dfrac{Z_0^2}{Z_L}$. Short → open.
- **Real load:** $S=\dfrac{Z_L}{Z_0}$ or $\dfrac{Z_0}{Z_L}$, whichever is above 1.
- **$Z_0=\sqrt{Z_{oc}Z_{sc}}$.**
- **S = 3 → |Γ| = 0.5 → 25% comes back.**
:::

::: mistake
- **Swapping the terms in $\Gamma$.** The load comes first: $Z_L-Z_0$.
- **Using $\Gamma$ for power.** Power needs $|\Gamma|^2$.
- **"One turn of the Smith chart is $\lambda$."** It is $\lambda/2$.
- **"VSWR can be below 1."** Never.
- **"A longer cable has a bigger $Z_0$."** Length does not matter.
:::

::: summary
- $Z_0=\sqrt{L/C}$ for a lossless line, not affected by length.
- $\Gamma=(Z_L-Z_0)/(Z_L+Z_0)$: short −1, open +1, matched 0.
- $S=(1+|\Gamma|)/(1-|\Gamma|)$; reflected power $|\Gamma|^2$.
- $\lambda/2$ repeats, $\lambda/4$ inverts: $Z_0^2/Z_L$.
- Match with $\sqrt{Z_0Z_L}$. Distortionless: $R/L=G/C$.
:::
