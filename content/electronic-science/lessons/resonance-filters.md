## The story

::: story The bridge that danced
Push a swing at the wrong moments and nothing happens. Push it once each time it comes back, and even a child can make it go very high. The swing has its own favourite rhythm, and your pushes match it. This is **resonance**.

It can be useful: turning the knob of a radio changes the favourite rhythm of a circuit so that it answers only one station. It can be terrible too: soldiers are told to break step on a bridge. In a circuit, resonance happens when the coil and the capacitor want to pull in opposite directions by exactly the same amount.
:::

## Series resonance

::: define Resonance
Definition: Resonance is the condition of a circuit with L and C in which the inductive and capacitive reactances cancel, so that the input impedance is purely resistive and voltage and current are in phase.
Explanation: $\omega_0=\dfrac1{\sqrt{LC}}$. **Series:** smallest impedance, largest current (acceptor). **Parallel:** largest impedance, smallest current (rejector).
Simple example: Push a swing in its own rhythm, and it goes high.
Scientific example: 1 mH and 1 µF: $f_0=\dfrac1{2\pi\sqrt{10^{-9}}}=5.03$ kHz.
:::

R, L and C are in one line. $X_L=\omega L$ grows with frequency. $X_C=\dfrac1{\omega C}$ falls. At one frequency they are equal and **cancel**:

$$f_0=\frac1{2\pi\sqrt{LC}}$$

At this frequency:

- Impedance is **smallest**: $Z=R$.
- Current is **largest**: $I=V/R$.
- Voltage and current are **in phase**: power factor 1.
- The voltage across L or C can be much larger than the supply: $V_L=V_C=QV$. So it is called **voltage magnification** (an **acceptor** circuit).

Below $f_0$ the circuit is capacitive. Above it is inductive.

{{fig:resonance}}

## Quality factor and bandwidth

::: define Quality factor
Definition: The quality factor (Q) is 2π times the ratio of the energy stored to the energy lost in one cycle at resonance.
Explanation: Series: $Q=\dfrac{\omega_0L}R$. Parallel: $Q=\dfrac R{\omega_0L}$. And $Q=\dfrac{f_0}{BW}$: large Q, narrow band.
Simple example: A good bell rings long.
Scientific example: $f_0=1$ MHz and bandwidth 10 kHz: $Q=100$. At series resonance the capacitor has 100 times the input voltage.
:::

$$Q=\frac{\omega_0L}R=\frac1{\omega_0CR}=\frac1R\sqrt{\frac LC}\qquad BW=f_2-f_1=\frac{f_0}Q=\frac R{2\pi L}$$

$Q$ tells how sharp the peak is. High $Q$ = narrow band = good **selectivity**. In words, $Q=2\pi\times\dfrac{\text{energy stored}}{\text{energy lost in one cycle}}$.

At the **half-power (−3 dB)** frequencies the current is 0.707 of its maximum. $f_0=\sqrt{f_1f_2}$. For high Q: $f_{1,2}\approx f_0\mp BW/2$.

::: example a series circuit
**Question.** R = 10 Ω, L = 1 mH, C = 1 nF. Find $f_0$, Q and bandwidth.

**Step 1.** *Units first.* L = 1 mH = $10^{-3}$ H, C = 1 nF = $10^{-9}$ F.

**Step 2.** *Resonance.* $LC=10^{-12}$, its root is $10^{-6}$. So $\omega_0=\dfrac1{10^{-6}}=10^6$ rad/s.

**Step 3.** *From ω to f.* $f_0=\dfrac{10^6}{2\pi}=159000$ Hz $=\mathbf{159\ kHz}$.

**Step 4.** *Quality.* $Q=\dfrac{\omega_0L}R=\dfrac{10^6\times10^{-3}}{10}=\mathbf{100}$.

**Step 5.** *Bandwidth.* $BW=\dfrac{f_0}Q=\dfrac{159}{100}=\mathbf{1.59\ kHz}$.
:::

## Parallel resonance

R, L and C are side by side. The coil and capacitor currents are opposite and cancel in the main line.

- Impedance is **largest**: $Z=R$ (ideal), or $\dfrac L{CR}$ for a real coil with series resistance R (**dynamic impedance**).
- Line current is **smallest**. So it is a **rejector** circuit, or **tank circuit**.
- The current going round inside L and C is $Q$ times the line current: **current magnification**.
- $Q=\dfrac R{\omega_0L}=\omega_0CR=R\sqrt{\dfrac CL}$ (upside down compared with series).

For a real coil: $f_0=\dfrac1{2\pi}\sqrt{\dfrac1{LC}-\dfrac{R^2}{L^2}}$.

| | Series | Parallel |
|---|---|---|
| Z at $f_0$ | minimum | maximum |
| Current | maximum | minimum |
| Magnifies | voltage | current |
| Name | acceptor | rejector |
| Q | $\omega_0L/R$ | $R/\omega_0L$ |

## Passive filters

::: define Filter
Definition: A filter is a two-port network that passes a certain range of frequencies with little loss and attenuates all others.
Explanation: Low pass, high pass, band pass, band stop, all pass (changes only the phase). The **cut-off frequency** is where the power is halved (−3 dB).
Simple example: A sieve that lets fine flour through and keeps the lumps.
Scientific example: RC low pass with 1 kΩ and 0.1 µF: $f_c=\dfrac1{2\pi RC}=1.59$ kHz.
:::

A **filter** passes some frequencies and stops others. A **passive** filter uses only R, L and C, so its gain is never more than 1.

| Type | Passes |
|---|---|
| Low-pass | below $f_c$ |
| High-pass | above $f_c$ |
| Band-pass | between $f_1$ and $f_2$ |
| Band-stop (notch) | all except between $f_1$ and $f_2$ |

**RC low-pass:** output across **C**. **RC high-pass:** output across **R**.

$$f_c=\frac1{2\pi RC}$$

At $f_c$: output = 0.707 of input (−3 dB), and phase is −45° (low-pass) or +45° (high-pass). Beyond it the slope is 20 dB per decade (6 dB per octave) for each order.

Memory trick: at high frequency a capacitor is a wire. If the output is across the wire, you get nothing. So **output across C = low-pass**.

- **RC low-pass** at high frequency works as an **integrator** ($RC\gg T$).
- **RC high-pass** at low frequency works as a **differentiator** ($RC\ll T$).

**Constant-k filters** (made of L and C, $Z_1Z_2=R_0^2$): low-pass has series L and shunt C, with $f_c=\dfrac1{\pi\sqrt{LC}}$ and $R_0=\sqrt{L/C}$. **m-derived** filters give a sharper cut near $f_c$.

**What makes a filter good?** Small loss in the pass band, large loss in the stop band, a sharp change between them, and impedance matched to the line.

::: check Your loudspeaker box has a small tweeter for high notes. Which filter goes in front of it?
**Idea.** The tweeter should get only high notes, so low ones must be stopped: **high pass**.

**Step 1.** Reactance of a capacitor: $X_C=\dfrac1{2\pi fC}$. Large for low $f$, small for high $f$.

**Step 2.** So a capacitor in **series** is the simplest high pass.

**Example.** Tweeter 8 Ω, limit 4 kHz: $C=\dfrac1{2\pi\times4000\times8}=5$ µF.

**Remember.** C in series or L in parallel: high pass. L in series or C in parallel: low pass.
:::

::: exam
"At resonance, which are maximum?" statements, the Q and bandwidth numbers, $f_c$ of RC filters, and dB per decade or octave.
:::

::: shortcut
- **Q in series:** $\dfrac1R\sqrt{\dfrac LC}$; in parallel upside down: $R\sqrt{\dfrac CL}$.
- **$f_0=\sqrt{f_1f_2}$**: the geometric mean of the half power points.
- **C ×4 → $f_0$ half.**
- **Below resonance** the series circuit is capacitive, above it inductive.
:::

::: mistake
- **Using the series Q formula for a parallel circuit.**
- **"The voltage across C cannot exceed the supply."** In series resonance it is Q times larger.
- **Averaging $f_1$ and $f_2$ exactly.** The exact centre is the geometric mean.
:::

::: summary
- $f_0=1/(2\pi\sqrt{LC})$.
- Series: Z min, I max, $V_C=QV$. Parallel: Z max, line I min.
- Series $Q=\omega_0L/R$; parallel $Q=R/\omega_0L$; $BW=f_0/Q$.
- RC: $f_c=1/2\pi RC$, 0.707, ±45°, 20 dB/decade.
- Output across C: low-pass. Across R: high-pass.
:::
