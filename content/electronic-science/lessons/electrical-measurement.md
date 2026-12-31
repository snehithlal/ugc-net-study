## The story

::: story Measuring without disturbing
A thermometer that is colder than the soup cools the soup a little. A tyre gauge lets out a little air. **Each measurement changes what it measures.** A good instrument changes it as little as possible.

So a voltmeter, connected **across**, must have a huge resistance and take almost no current. An ammeter, connected **in series**, must have almost no resistance and cause almost no drop. Mix them up, an ammeter across a battery, and you will see smoke. Every student does it once.
:::

## Meters with a pointer

::: define PMMC instrument
Definition: A permanent magnet moving coil (PMMC) instrument measures direct current by the torque on a coil in the field of a permanent magnet.
Explanation: $T=NBAI$, scale **uniform**. It shows the average, so 0 for pure AC. **Moving iron** meters show RMS, with a crowded scale, for AC and DC.
Simple example: A compass needle turned by the current.
Scientific example: Sensitivity $\dfrac1{I_{fs}}$: 50 µA gives 20 kΩ/V.
:::

| Type | Reads | Scale | For |
|---|---|---|---|
| **PMMC (d'Arsonval)** | **average** | **even** | **DC only**; most accurate |
| **Moving iron** | **RMS** | crowded at the start | AC and DC; cheap |
| **Electrodynamometer** | RMS | square | AC and DC; **wattmeter**; transfer standard |
| **Rectifier type** | average, marked as RMS (**× 1.11**) | even | AC multimeter; only right for sine |
| **Thermocouple** | RMS | square | **high frequency** |
| **Electrostatic** | RMS | square | high voltage |
| **Induction** | | | AC only; **energy meter** |

PMMC torque: $T=NBAI$. Three torques: **deflecting, controlling** (spring), **damping** (eddy currents, air).

## Making the range larger

::: define Shunt and multiplier
Definition: A shunt is a low resistance in parallel with a meter that extends its current range. A multiplier is a high resistance in series that extends its voltage range.
Explanation: $R_{sh}=\dfrac{R_m}{n-1}$ and $R_s=(n-1)R_m$, where $n$ is how many times the range grows.
Simple example: A side road for most of the cars.
Scientific example: 100 Ω, 1 mA to 10 mA: $\dfrac{100}9=11.1$ Ω.
:::

{{fig:meter-range}}

$n=I/I_m$ or $V/V_m$:

$$R_{sh}=\frac{R_m}{n-1}\ \text{(parallel, ammeter)}\qquad R_s=R_m(n-1)\ \text{(series, voltmeter)}$$

**Ayrton (universal) shunt:** several shunt resistors in series stay connected across the meter all the time, and a switch chooses the tap. The meter is never without a shunt, even while the range is being changed. In the lower ranges, a part of the shunt lies in series with the meter.

::: example shunt and multiplier
**Question.** A meter: 1 mA, 100 Ω. Make it (a) 100 mA, (b) 10 V.

**(a) From 1 mA to 100 mA: a small resistor beside the meter.**

**Step 1.** The range grows $n=\dfrac{100}1=100$ times.

**Step 2.** $R_{sh}=\dfrac{R_m}{n-1}=\dfrac{100}{99}=\mathbf{1.01\ \Omega}$.

**(b) 10 V: a large resistor in line with the meter.**

**Step 3.** At 10 V only 1 mA may flow. All resistance: $\dfrac{10\text{ V}}{1\text{ mA}}=10000$ Ω.

**Step 4.** The meter itself has 100 Ω: $10000-100=\mathbf{9900\ \Omega}$.
:::

**Sensitivity of a voltmeter** $=1/I_{fs}$ in Ω/V. 50 µA gives 20 kΩ/V. Higher is better: less **loading**.

For large AC: **current transformer** (secondary must **never be open**) and **potential transformer**.

## Power and energy

::: define Two wattmeter method
Definition: The two wattmeter method measures the total power of a three-phase load with only two wattmeters.
Explanation: $P=W_1+W_2$ and $\tan\phi=\sqrt3\,\dfrac{W_1-W_2}{W_1+W_2}$.
Simple example: Three children on the scale, but two weighings are enough.
Scientific example: Power factor 0.5: one shows 0. Below 0.5: one shows negative.
:::

$$P=VI\cos\phi\quad Q=VI\sin\phi\ (\text{VAR})\quad S=VI\ (\text{VA})$$

**Wattmeter:** current coil in series, voltage coil across.

**Three-phase power with two wattmeters:**

$$P=W_1+W_2\qquad\tan\phi=\sqrt3\,\frac{W_1-W_2}{W_1+W_2}$$

| Power factor | Readings |
|---|---|
| 1 | equal |
| **0.5** | **one reads zero** |
| below 0.5 | one is negative |
| 0 | equal and opposite |

**Energy meter:** a turning aluminium disc; turns ∝ energy. 1 unit = **1 kWh** = $3.6\times10^6$ J. Meter constant: turns per kWh. **Creeping:** turns without load; cured by two holes in the disc.

::: example energy meter
**Question.** 600 rev/kWh. The disc makes 5 turns in 30 s. Find the load.

**Step 1.** *Energy.* 600 turns are 1 kWh, so 5 turns are $\dfrac5{600}=0.00833$ kWh.

**Step 2.** *Time in hours.* 30 s $=\dfrac{30}{3600}=0.00833$ h.

**Step 3.** *Power = energy ÷ time.* $\dfrac{0.00833}{0.00833}=\mathbf{1\ kW}$.
:::

## Frequency, time and phase

**Digital frequency counter:** count the pulses during an exact **gate time** from a quartz crystal: $f=N/t$. For low frequencies measure the **period** instead: more accurate. Error: ±1 count + time base.

**Phase:** Lissajous figure, $\sin\phi=\dfrac{\text{y at }x=0}{y_{max}}$; or time shift: $\phi=\dfrac{\Delta t}T\times360°$; digital phase meter with zero crossing and XOR.

## Errors

::: define Accuracy and precision
Definition: Accuracy is the closeness of a measured value to the true value. Precision is the closeness of repeated measurements to each other.
Explanation: **Gross**, **systematic** (can be corrected) and **random** errors (mean and standard deviation). Resolution = smallest change that is shown.
Simple example: Arrows near the centre, and arrows near each other.
Scientific example: True 100 V, readings 103.1, 103.0, 103.1: precise, not accurate.
:::

- **Accuracy:** near the truth. **Precision:** repeats itself. **Resolution:** smallest change shown.
- **Gross** (human), **systematic** (instrument, environment), **random** (statistics).
- Error given as **% of full scale**: at low readings it is relatively large.

::: example full scale error
**Question.** A 100 V meter with 1% accuracy reads 25 V. What is the largest error in per cent of the reading?

**Step 1.** *The error belongs to the full scale.* 1% of 100 V = 1 V, everywhere.

**Step 2.** *Compare with the reading.* $\dfrac1{25}\times100=\mathbf{4\%}$.

**Remember.** Choose a range in which the pointer is far to the right.
:::

**Combining errors:** products and quotients: relative errors add. Power $x^n$: $n$ times.

::: check A PMMC voltmeter is connected to 230 V AC mains. What does it show?
**Idea.** In a PMMC meter the torque is proportional to the current **at each moment**. The heavy pointer shows the average.

**Step 1.** In the positive half the coil is pushed to the right, in the negative half to the left, 50 times in a second.

**Step 2.** The average of a full sine is 0.

[[It shows 0]]

**Easy way to remember.** PMMC: **average**, only DC. Moving iron, dynamometer, thermocouple, electrostatic: **RMS**, AC and DC. PMMC with a full-wave rectifier: shows $1.11\times$ average, right only for a sine.
:::

## What the papers keep asking

1. **Shunt and multiplier.** $R_{sh}=\dfrac{I_mR_m}{I-I_m}$, $R_s=\dfrac V{I_m}-R_m$.
2. **Ayrton shunt** (universal shunt).
3. **Two wattmeters.** Both equal: power factor 1. One zero: 0.5. One negative: below 0.5.
4. **Words:** accuracy, precision, resolution, correction (= true − measured).
5. **Precision of one reading:** $1-\left|\dfrac{x-\bar x}{\bar x}\right|$.
6. **Q meter:** $Q=\dfrac{V_C}V$ at resonance.

## More solved examples

::: try make an ammeter and a voltmeter
A meter has 50 Ω and 2 mA full scale. Make (a) an ammeter for 1 A, (b) a voltmeter for 10 V.
---
**(a)** Voltage at full scale: $2\times50=100$ mV. The shunt takes $1-0.002=0.998$ A. $R_{sh}=0.1/0.998=\mathbf{0.1002\ \Omega}$.

**(b)** Total: $10/0.002=5000$ Ω. Minus the meter: $\mathbf{4950\ \Omega}$.

**Check the size:** a shunt is always very small, a multiplier large.
:::

::: try Ayrton shunt
A meter with 1 mA and 90 Ω has a universal shunt of 10 Ω in all, across it. Which current gives full scale if the input is across all 10 Ω? And if it is across only 1 Ω of it?
---
**Step 1.** Across all: the meter has $1\times90=90$ mV. The shunt takes $90/10=9$ mA. Total $\mathbf{10\ mA}$.

**Step 2.** Across 1 Ω: now 9 Ω are in series with the meter: 99 Ω. Voltage 99 mV, the 1 Ω takes 99 mA. Total $\mathbf{100\ mA}$.

**Good to see:** ten times smaller tap, ten times larger range.
:::

::: try two wattmeters
$W_1=5$ kW, $W_2=2$ kW. Find the power and the power factor.
---
**Step 1.** *Total power: simply add.* $5+2=\mathbf{7\ kW}$.

**Step 2.** *Angle.* $\tan\phi=\sqrt3\,\dfrac{W_1-W_2}{W_1+W_2}=\sqrt3\times\dfrac37=0.742$.

**Step 3.** $\phi=\tan^{-1}0.742=36.6°$.

**Step 4.** *Power factor.* $\cos36.6°=\mathbf{0.80}$.

**Shortcut.** One reading zero → 0.5. One half of the other → 0.866. Equal → 1. Here 2 : 5 lies between 0.5 and 0.866.
:::

::: try precision of a reading
Five readings: 49, 51, 50, 52, 48. What is the precision of the fourth?
---
**Step 1.** *Average.* $\dfrac{49+51+50+52+48}5=50$.

**Step 2.** *Distance of the fourth reading.* $52-50=2$.

**Step 3.** *Compared with the average.* $\dfrac2{50}=0.04$.

**Step 4.** *Precision.* $1-0.04=\mathbf{0.96}$.
:::

::: try loading by a voltmeter
Two 100 kΩ resistors are in series on 100 V. A voltmeter of 1 kΩ/V on its 50 V range is put across one of them. What does it show?
---
**Step 1.** The meter has $1\times50=50$ kΩ.

**Step 2.** 100 kΩ ∥ 50 kΩ = 33.3 kΩ.

**Step 3.** $100\times\dfrac{33.3}{133.3}=\mathbf{25\ V}$ in place of the true 50 V. The meter has disturbed the circuit.
:::

## Also asked in the exam

**Precision of one reading:** $1-\left\lvert\dfrac{x_n-\bar x}{\bar x}\right\rvert$, where $\bar x$ is the mean of all readings.

**Range of an ammeter with a shunt:** $I=I_m\left(1+\dfrac{R_m}{R_{sh}}\right)$. Example: 1 mA meter, $R_m=100$ Ω and $R_{sh}=1.01$ Ω give 100 mA.

**Q-meter:** series: $Q_s=\dfrac{(C_1-C_2)Q_1Q_2}{C_1Q_1-C_2Q_2}$. Parallel: $Q_p=\dfrac{(C_1-C_2)Q_1Q_2}{C_1(Q_1-Q_2)}$.

**Words:** correction = −error. Accuracy: near the true value. Precision: how finely and how equally. Reproducibility: same value under other conditions. Resolution: smallest change that is seen. Calibration: adjusting to a standard.

::: exam
What each meter reads, shunt and multiplier values, two-wattmeter readings at pf 0.5, full-scale error.
:::

::: shortcut
- **Range ×n:** shunt $\dfrac{R_m}{n-1}$, multiplier $(n-1)R_m$.
- **Series resistance quickly:** (Ω/V) × range. 20 kΩ/V × 10 V = 200 kΩ in total.
- **Limiting error at a smaller reading grows:** 1% of 100 V at 50 V: 2%.
- **Product or quotient → add the % errors.** Square → double it.
:::

::: mistake
- **Shunt in series, multiplier in parallel.** The reverse.
- **CT secondary open:** dangerous high voltage.
- **Precision = accuracy.** A clock five minutes fast is precise, not accurate.
:::

::: summary
- PMMC: average, DC. Moving iron: RMS. Electrodynamic: wattmeter.
- $R_{sh}=R_m/(n-1)$, $R_s=R_m(n-1)$.
- $P=W_1+W_2$; pf 0.5 → one zero.
- 1 unit = 1 kWh.
- Counter: $f=N/t$; period for low f.
- Error in % of full scale grows at low readings.
:::
