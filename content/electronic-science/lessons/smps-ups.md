## The story

::: story Watering plants with a tap
You must give a plant exactly one litre per minute, but your tap gives ten. You could open it fully and let nine litres run into the drain. It works, but what a waste. Or you open and close the tap quickly: 10% of the time open, 90% closed. The plant gets one litre and **nothing is lost**.

An old power supply is the first way: extra voltage becomes **heat**. A **switched mode power supply** is the second. A transistor opens and closes 100,000 times a second, and a coil and capacitor smooth the flow. That is why your phone charger today is light and cool, while chargers of the 1990s were heavy and hot like bricks.
:::

## Linear or switched?

| | Linear | **SMPS** |
|---|---|---|
| Transistor | always half on | fully on or fully off |
| Efficiency | 30 to 60% | **70 to 95%** |
| Size | big 50 Hz transformer | small high-frequency transformer |
| Noise | **very low** | **switching noise (EMI)**, needs filters |
| Circuit | simple | complex |
| Use | audio, precision | computers, chargers, TV |

**Why small?** $E=4.44fN\phi$: at 100 kHz the core can be hundreds of times smaller than at 50 Hz.

**Block diagram:** mains → EMI filter → rectifier + capacitor → **high frequency switch** → transformer → fast rectifier → LC filter → output. Feedback → **PWM controller** (through an opto-coupler) → switch.

## The three basic choppers

$D=\dfrac{t_{on}}T$ is the **duty cycle**.

{{fig:choppers}}

| Name | Output | |
|---|---|---|
| **Buck** (step down) | $V_o=DV_i$ | smaller |
| **Boost** (step up) | $V_o=\dfrac{V_i}{1-D}$ | larger |
| **Buck-boost** | $V_o=-\dfrac{D\,V_i}{1-D}$ | smaller or larger, **reversed** |
| Cuk | $-\dfrac D{1-D}V_i$ | smooth currents |

**Where the formulas come from:** in steady state the average voltage of an **inductor** is zero. Buck: $(V_i-V_o)D=V_o(1-D)$ → $V_o=DV_i$.

No power is lost in the ideal case: $V_iI_i=V_oI_o$. So a boost converter gives more voltage and **less** current.

::: example boost converter
**Question.** 12 V must become 48 V. Find D.

**Step 1.** *Formula.* $V_o=\dfrac{V_i}{1-D}$.

**Step 2.** *Bring $1-D$ alone.* $1-D=\dfrac{V_i}{V_o}=\dfrac{12}{48}=0.25$.

**Step 3.** *So* $D=1-0.25=\mathbf{0.75}$.

**What does it mean?** The switch is on for 75% of the time.
:::

**Buck ripple:** $\Delta I=\dfrac{V_oD'}{Lf}$ with $D'=1-D$.

## With a transformer (isolated)

- **Flyback:** one switch, stores energy in the transformer; below ~150 W; chargers.
- **Forward:** 100 to 300 W.
- **Push-pull, half bridge, full bridge:** higher power.

**Control:** PWM (fixed frequency) or PFM.

## Inverter

DC → AC. Square wave, or **sinusoidal PWM** (fewer harmonics). Single-phase full bridge: square output with rms $V_{dc}$; first harmonic (rms) $=0.9V_{dc}$.

**Cycloconverter:** AC → AC of lower frequency, without a DC step.

## UPS: when the mains fails

{{fig:ups}}

| Type | How | Transfer time |
|---|---|---|
| **Offline (standby)** | mains feeds the load; the inverter starts on failure | 4 to 10 ms |
| **Line interactive** | like offline + voltage correction | 2 to 4 ms |
| **Online (double conversion)** | mains → DC → AC all the time; the battery hangs on the DC link | **zero** |

Online: best protection, but costs more, with more loss. Hospitals and servers use it.

$$\text{Backup time}=\frac{\text{battery V}\times\text{Ah}\times\eta}{\text{load (W)}}$$

::: example backup time
**Question.** 12 V, 150 Ah, efficiency 0.8, load 300 W. How long?

**Step 1.** *Energy in the battery.* $12\times150=1800$ Wh.

**Step 2.** *What really comes out.* 80%: $1800\times0.8=1440$ Wh.

**Step 3.** *Divide by the load.* $\dfrac{1440}{300}=\mathbf{4.8\text{ hours}}$.
:::

::: check A buck converter has 20 V in and D = 0.25. What is the output?
**5 V.**
:::

## Also asked in the exam

**VSI:** small source impedance, forced commutation with SCRs. **CSI:** large source impedance.

**60° PWM:** the devices are held on for one third of the cycle. Line voltage $V_s$, phase voltage $0.577V_s$.

**Filter of a chopper:** the chopper frequency must be at least 2 to 3 times the resonant frequency of the filter.

**Heat and electricity:** °C/W is like V/A. Heat flow (W) is like current, temperature like voltage.

::: exam
The three duty cycle formulas, linear against SMPS, online UPS has no transfer time, reason for high frequency.
:::

::: mistake
- **$V_i\,(1-D)$ for boost.** Divide, do not multiply.
- **"SMPS is quieter."** It is noisier electrically.
- **"Boost gives more power."** Only more voltage.
:::

::: summary
- Buck $D$; boost $\frac1{1-D}$; buck-boost $-\frac D{1-D}$.
- SMPS: efficient, small, noisy. Linear: quiet, hot.
- High frequency → small transformer.
- Flyback for small power, full bridge for large.
- Online UPS: zero transfer time.
:::
