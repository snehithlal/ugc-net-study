## The story

::: story Listening in a crowded wedding hall
You can hear a friend whisper in an empty room. In a wedding hall with a brass band you cannot, even if he shouts a little. What matters is not how loud he is, but **how loud compared with the noise.**

In 1964 two engineers, Penzias and Wilson, had a horn antenna with a strange hiss. They cooled the parts. They even cleaned out the pigeons that lived in it. The hiss stayed, the same in every direction, day and night, equal to a warmth of 3 kelvin. It was the leftover heat of the **Big Bang**. They got a Nobel Prize for noise that they could not remove.
:::

## Where noise comes from

::: define Noise
Definition: Noise is any unwanted random signal that disturbs the wanted signal.
Explanation: External: atmosphere, sun, machines. Internal: **thermal**, **shot**, **flicker** (1/f), partition, transit time noise.
Simple example: Voices in the next room while you listen.
Scientific example: **White** noise has the same power at all frequencies.
:::

**External:** atmosphere (lightning; below 30 MHz), sun and stars, machines.

**Internal:**

| Noise | Reason | Behaviour |
|---|---|---|
| **Thermal (Johnson)** | random motion of electrons in a resistor | **white**: the same at all frequencies |
| **Shot** | current is made of single charges crossing a junction | white, $I_n=\sqrt{2qI_{dc}B}$ |
| **Flicker (1/f)** | surface traps | large at **low** frequency |
| **Transit time** | electrons take time to cross | grows at very high frequency |
| Burst (popcorn) | defects | random jumps |

## Thermal noise

::: define Thermal noise
Definition: Thermal (Johnson) noise is the random voltage across a resistor caused by the thermal movement of its electrons.
Explanation: $P=kTB$ and $V_{rms}=\sqrt{4kTRB}$. Available power does **not** depend on R.
Simple example: A pot of water that never stands quite still when warm.
Scientific example: 290 K and 1 Hz: $4\times10^{-21}$ W = −174 dBm.
:::

$$P_n=kTB\qquad V_n=\sqrt{4kTRB}$$

$k=1.38\times10^{-23}$ J/K, $T$ in **kelvin**, $B$ in Hz. At 290 K, $kT=4\times10^{-21}$ W/Hz. That is **−174 dBm/Hz**.

The available power does **not** depend on R. Resistors in series: add R. Voltages of independent noise: $V=\sqrt{V_1^2+V_2^2}$.

::: example noise voltage
**Question.** Find the noise voltage of 10 kΩ at 300 K in a bandwidth of 10 kHz.

**Step 1.** *Formula.* $V=\sqrt{4kTRB}$.

**Step 2.** *Everything in basic units.* $k=1.38\times10^{-23}$, $T=300$ K, $R=10^4$ Ω, $B=10^4$ Hz.

**Step 3.** *Multiply the numbers.* $4\times1.38\times300=1656$.

**Step 4.** *Add the powers of ten.* $10^{-23}\times10^4\times10^4=10^{-15}$. Together $1656\times10^{-15}=1.656\times10^{-12}$.

**Step 5.** *Take the root.* $\sqrt{1.656\times10^{-12}}=1.29\times10^{-6}$ V $=\mathbf{1.29\ \mu V}$.
:::

## Noise figure and noise temperature

::: define Noise factor and noise figure
Definition: The noise factor is the ratio of the signal-to-noise ratio at the input to that at the output. The noise figure is the noise factor in decibels.
Explanation: $F=\dfrac{SNR_{in}}{SNR_{out}}$ and $T_e=(F-1)T_0$, with $T_0=290$ K. Ideal: $F=1$, 0 dB.
Simple example: How much worse a photo becomes when it is copied.
Scientific example: $F=2$: 3 dB, 290 K.
:::

**Noise factor:**

$$F=\frac{(S/N)_{in}}{(S/N)_{out}}\ge1\qquad NF=10\log_{10}F\text{ (dB)}$$

A perfect amplifier has $F=1$ (0 dB): it amplifies the noise that comes in but adds none.

**Equivalent noise temperature:** how hot a resistor at the input would have to be to make the added noise.

$$T_e=(F-1)T_0,\qquad T_0=290\text{ K}$$

::: example noise temperature
**Question.** An amplifier has a noise figure of 3 dB. Find $T_e$.

**Step 1.** *Decibels into a number.* $F=10^{3/10}=2$.

**Step 2.** *Formula.* $T_e=(F-1)T_0$, with $T_0=290$ K.

**Step 3.** *Put in.* $(2-1)\times290=\mathbf{290\ K}$.

**Shortcut.** 3 dB ↔ F = 2 ↔ 290 K.
:::

## Stages in a row: Friis formula

$$F=F_1+\frac{F_2-1}{G_1}+\frac{F_3-1}{G_1G_2}+\dots\qquad T_e=T_1+\frac{T_2}{G_1}+\frac{T_3}{G_1G_2}+\dots$$

**The first stage decides almost everything.** So a satellite dish has its **low noise amplifier (LNA)** directly at the antenna. Use **ratios**, not dB.

{{fig:friis}}

::: example two stages
**Question.** Stage 1: $F=2$, gain 10. Stage 2: $F=6$. Find the total.

**Step 1.** *Formula (Friis).* $F=F_1+\dfrac{F_2-1}{G_1}$.

**Step 2.** *Put in.* $F=2+\dfrac{6-1}{10}=2+0.5=\mathbf{2.5}$.

**Step 3.** *In dB.* $10\log2.5=4$ dB.

**Step 4.** *Turned round* (stage 2 first, also with gain 10): $6+\dfrac{2-1}{10}=6.1$. Much worse.

**Remember.** The quiet stage must be first.
:::

A lossy cable of loss $L$ has $F=L$: a cable before the amplifier is very harmful.

## Random signals

::: define Random process
Definition: A random process is a collection of time signals, each belonging to one outcome of a random experiment. It is wide-sense stationary if its mean is constant and its autocorrelation depends only on the time difference.
Explanation: $R(\tau)=E[X(t)X(t+\tau)]$: even, largest at 0, and $R(0)$ = average power. **Wiener-Khinchine:** spectrum = Fourier transform of $R(\tau)$.
Simple example: The weather of many years on the same day.
Scientific example: $R(\tau)=25+4e^{-|\tau|}$: mean² = 25, variance 4, power 29.
:::

Noise cannot be predicted, only described by averages.

- **Mean** = DC value. **Mean square** = total power. **Variance** $\sigma^2$ = AC power $=E[x^2]-m^2$. **Standard deviation** = AC rms.
- **Gaussian:** $p(x)=\dfrac1{\sqrt{2\pi}\sigma}e^{-(x-m)^2/2\sigma^2}$. The sum of many small random effects (central limit theorem).
- **Stationary:** the averages do not change with time. **Ergodic:** time average = average over many copies.
- **Autocorrelation** $R(\tau)=E[x(t)x(t+\tau)]$: even, largest at 0, $R(0)$ = power.
- **Wiener-Khinchine theorem:** $R(\tau)$ and the **power spectral density** are a Fourier pair.
- **White noise:** flat density $N_0/2$; its autocorrelation is an **impulse**.
- Through a filter: $S_o(f)=|H(f)|^2S_i(f)$.

**Matched filter:** $h(t)=s(T-t)$; gives the largest output S/N, $2E/N_0$.

::: check You double the bandwidth of a receiver. What happens to the noise power?
**Formula.** $P=kTB$

**Step 1.** $k$ and $T$ stay. $B\to2B$, so $P\to2P$.

**Step 2.** In decibels: $10\log2=3$ dB.

[[Double, +3 dB]]

**Shortcut.** Noise **power** ∝ $B$, but noise **voltage** ∝ $\sqrt B$: it grows only 1.41 times. Read carefully which one is asked. $P(\text{dBm})=-174+10\log B$.
:::

## The method, slowly

1. **Never put dB into a formula.** Change first: $F=10^{NF/10}$. 3 dB → 2, 6 dB → 4, 10 dB → 10, 1 dB → 1.26.
2. **Noise figure or noise temperature?** $T_e=290(F-1)$. For very quiet amplifiers the temperature is easier.
3. **Several stages:** the first one counts most. Every later stage is divided by the gain before it.
4. **A lossy cable** with a loss of $L$ has the noise figure $L$ and the gain $1/L$.
5. **Noise power:** $N=kTB$. In dBm at 290 K: $-174+10\log B$.

## More solved examples

::: try the noise floor of a receiver
Bandwidth 200 kHz, noise figure 6 dB. How strong is the noise at the input, in dBm?
---
**Step 1.** $10\log200000=53$ dB.

**Step 2.** $-174+53=-121$ dBm.

**Step 3.** Add the noise figure: $\mathbf{-115\ dBm}$.

**Use.** If the receiver needs 9 dB more signal than noise, the smallest useful signal is −106 dBm.
:::

::: try cable first or amplifier first?
A cable loses 3 dB. An amplifier has $F=1.26$ and a gain of 100. Compare both orders.
---
**Cable first:** $F=2+\dfrac{1.26-1}{0.5}=2.52$, that is **4 dB**.

**Amplifier first:** $F=1.26+\dfrac{2-1}{100}=1.27$, that is **1 dB**.

**Lesson.** The amplifier must sit **at the antenna**, not at the end of the cable.
:::

::: try a satellite receiver
The antenna has 50 K, the amplifier 75 K. The bandwidth is 1 MHz. Find the noise power.
---
**Step 1.** Temperatures are simply added: 125 K.

**Step 2.** $N=kTB=1.38\times10^{-23}\times125\times10^6=\mathbf{1.7\times10^{-15}\ W}$.

**Step 3.** In dBm: $10\log(1.7\times10^{-12})=\mathbf{-117.6\ dBm}$.
:::

::: try signal to noise ratio
40 dB go into an amplifier with a noise figure of 6 dB. What comes out?
---
**Step 1.** *Meaning.* The noise figure tells how many dB of quality are **lost**.

**Step 2.** *Subtract.* $40-6=\mathbf{34\ dB}$.

**Remember.** Signal and noise are both larger now, but the noise has grown more.
:::

## Also asked in the exam

**Cascade of two stages (Friis):** $F=F_1+\dfrac{F_2-1}{G_1}$, with ratios and not dB. For $F_1=2.03$, $F_2=1.54$ and $G_1=62$: $F=2.04$. The first stage decides.

**Filtered white noise:** before the filter the autocorrelation is a delta function. After an ideal low pass filter it is a **sinc** function.

**Popcorn (burst) noise** comes from imperfect material. **Flicker noise** is large at *low* frequency.

**More kinds of noise by name**

| Noise | Comes from | Remember |
|---|---|---|
| **Impulse** (industrial) | motors, switches, car ignition | its voltage **grows with the bandwidth** |
| **Atmospheric** | lightning | weak above 30 MHz |
| **Transit-time** | the travel time of electrons in the device | important at **very high** frequencies |

**To compare receivers** use noise figure, noise temperature or **equivalent noise resistance** (the resistor at the input that would make the same noise). The input noise *voltage* alone is not useful, because it depends on bandwidth and source. A **mixer** is noisier than an amplifier.

::: exam
$\sqrt{4kTRB}$, NF ↔ $T_e$, Friis for two stages, and the PSD-autocorrelation pair.
:::

::: shortcut
- **−174 dBm/Hz.** 1 MHz: + 60 = −114 dBm.
- **Cascade (Friis):** $F=F_1+\dfrac{F_2-1}{G_1}+\dots$ with **numbers**, not dB. The first stage decides.
- **Lossy cable at the start: F = its loss.** 3 dB loss = 3 dB noise figure.
- **Noise voltages add as squares:** 3 µV and 4 µV: 5 µV.
:::

::: mistake
- **Celsius in place of kelvin.**
- **Putting dB into Friis.** Convert first.
- **Adding noise voltages directly.** Add the squares.
:::

::: summary
- $P=kTB$, $V=\sqrt{4kTRB}$; −174 dBm/Hz.
- Shot: $\sqrt{2qIB}$. Flicker: 1/f.
- $F=(S/N)_i/(S/N)_o$; $T_e=(F-1)290$.
- $F=F_1+(F_2-1)/G_1$: first stage matters.
- PSD ↔ autocorrelation. White noise ↔ impulse.
:::
