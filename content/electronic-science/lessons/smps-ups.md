## The story

::: story Watering plants with a tap
You must give a plant exactly one litre per minute, but your tap gives ten. You could open it fully and let nine litres run into the drain. It works, but what a waste. Or you open and close the tap quickly: 10% of the time open, 90% closed. The plant gets one litre and **nothing is lost**.

An old power supply is the first way: extra voltage becomes **heat**. A **switched mode power supply** is the second. A transistor opens and closes 100,000 times a second, and a coil and capacitor smooth the flow. That is why your phone charger today is light and cool, while chargers of the 1990s were heavy and hot like bricks.
:::

## Linear or switched?

::: define Switched mode power supply
Definition: A switched mode power supply (SMPS) is a power supply that controls its output by switching a transistor on and off at high frequency, and storing energy in an inductor or transformer.
Explanation: Efficiency 70 to 95%; a linear supply 30 to 60%. High frequency allows a **small transformer**. Disadvantage: EMI.
Simple example: Filling a bath with many quick cups instead of a half-closed tap.
Scientific example: Typical 20 kHz to 1 MHz.
:::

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

::: define Duty cycle
Definition: The duty cycle is the fraction of the switching period during which the switch is on.
Explanation: **Buck** $V_o=DV_i$. **Boost** $V_o=\dfrac{V_i}{1-D}$. **Buck-boost** $V_o=-\dfrac{DV_i}{1-D}$ (continuous current).
Simple example: A fan that runs 6 minutes in every 10: 60%.
Scientific example: 12 V, $D=0.4$: buck 4.8 V, boost 20 V, buck-boost −8 V.
:::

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

::: define Inverter
Definition: An inverter is a circuit that converts direct voltage into alternating voltage of the wanted amplitude and frequency.
Explanation: Half bridge: $\pm\dfrac{V_{dc}}2$. Full bridge: $\pm V_{dc}$. **PWM** moves the harmonics to high frequency, where a small filter removes them.
Simple example: Turning a battery round again and again.
Scientific example: Fundamental of a full bridge square wave: $\dfrac{4V_{dc}}{\pi\sqrt2}=0.9V_{dc}$ RMS.
:::

DC → AC. Square wave, or **sinusoidal PWM** (fewer harmonics). Single-phase full bridge: square output with rms $V_{dc}$; first harmonic (rms) $=0.9V_{dc}$.

**Cycloconverter:** AC → AC of lower frequency, without a DC step.

## UPS: when the mains fails

::: define Uninterruptible power supply
Definition: An uninterruptible power supply (UPS) is a system that supplies a load without interruption from a battery when the mains fails.
Explanation: **Online** (double conversion): no switching time, always through the inverter. **Offline**: switches within some ms. **Line interactive**: in between.
Simple example: A water tank on the roof for the hours without supply.
Scientific example: Servers and hospitals: online.
:::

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
**Formula.** $V_o=DV_i$

**Step 1.** $V_o=0.25\times20=5$ V.

[[5 V]]

**Step 2.** *The current goes the other way.* Without loss, $I_i=DI_o$. With 4 A at the output only 1 A flows in.

**Shortcut.** Output lower → buck, output higher → boost $\dfrac{V_i}{1-D}$. With the same numbers a boost gives $\dfrac{20}{0.75}=26.7$ V.
:::

## Also asked in the exam

**VSI:** small source impedance, forced commutation with SCRs. **CSI:** large source impedance.

**60° PWM:** the devices are held on for one third of the cycle. Line voltage $V_s$, phase voltage $0.577V_s$.

**Filter of a chopper:** the chopper frequency must be at least 2 to 3 times the resonant frequency of the filter.

**Heat and electricity:** °C/W is like V/A. Heat flow (W) is like current, temperature like voltage.

::: exam
The three duty cycle formulas, linear against SMPS, online UPS has no transfer time, reason for high frequency.
:::

::: shortcut
- **D from the voltages:** buck $\dfrac{V_o}{V_i}$, boost $1-\dfrac{V_i}{V_o}$. 12 → 24 V: 0.5.
- **Volt-seconds:** voltage × time on the coil is equal in on and off.
- **f ×2 → ripple half → smaller L and C.**
- **Battery time:** Ah × V × efficiency ÷ load.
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
