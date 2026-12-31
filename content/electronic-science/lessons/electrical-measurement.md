## The story

::: story Measuring without disturbing
A thermometer that is colder than the soup cools the soup a little. A tyre gauge lets out a little air. **Each measurement changes what it measures.** A good instrument changes it as little as possible.

So a voltmeter, connected **across**, must have a huge resistance and take almost no current. An ammeter, connected **in series**, must have almost no resistance and cause almost no drop. Mix them up, an ammeter across a battery, and you will see smoke. Every student does it once.
:::

## Meters with a pointer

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

{{fig:meter-range}}

$n=I/I_m$ or $V/V_m$:

$$R_{sh}=\frac{R_m}{n-1}\ \text{(parallel, ammeter)}\qquad R_s=R_m(n-1)\ \text{(series, voltmeter)}$$

**Ayrton (universal) shunt:** several shunt resistors in series stay connected across the meter all the time, and a switch chooses the tap. The meter is never without a shunt, even while the range is being changed. In the lower ranges, a part of the shunt lies in series with the meter.

::: example shunt and multiplier
**Question.** A meter: 1 mA, 100 Ω. Make it (a) 100 mA, (b) 10 V.

(a) $n=100$: $R_{sh}=100/99=\mathbf{1.01\ \Omega}$.

(b) $R_s=\dfrac{10}{1\text{ mA}}-100=\mathbf{9.9\ k\Omega}$.
:::

**Sensitivity of a voltmeter** $=1/I_{fs}$ in Ω/V. 50 µA gives 20 kΩ/V. Higher is better: less **loading**.

For large AC: **current transformer** (secondary must **never be open**) and **potential transformer**.

## Power and energy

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

Energy $=5/600$ kWh in $30/3600$ h. $P=\dfrac{5/600}{1/120}=\mathbf{1\ kW}$.
:::

## Frequency, time and phase

**Digital frequency counter:** count the pulses during an exact **gate time** from a quartz crystal: $f=N/t$. For low frequencies measure the **period** instead: more accurate. Error: ±1 count + time base.

**Phase:** Lissajous figure, $\sin\phi=\dfrac{\text{y at }x=0}{y_{max}}$; or time shift: $\phi=\dfrac{\Delta t}T\times360°$; digital phase meter with zero crossing and XOR.

## Errors

- **Accuracy:** near the truth. **Precision:** repeats itself. **Resolution:** smallest change shown.
- **Gross** (human), **systematic** (instrument, environment), **random** (statistics).
- Error given as **% of full scale**: at low readings it is relatively large.

::: example full scale error
**Question.** A 100 V meter with 1% accuracy reads 25 V. What is the largest error in per cent of the reading?

1% of 100 = 1 V. $1/25=\mathbf{4\%}$. So choose a range in which the pointer is far to the right.
:::

**Combining errors:** products and quotients: relative errors add. Power $x^n$: $n$ times.

::: check A PMMC voltmeter is connected to 230 V AC mains. What does it show?
**Zero** (the pointer shivers): the average of a sine wave is zero.
:::

## Also asked in the exam

**Precision of one reading:** $1-\left\lvert\dfrac{x_n-\bar x}{\bar x}\right\rvert$, where $\bar x$ is the mean of all readings.

**Range of an ammeter with a shunt:** $I=I_m\left(1+\dfrac{R_m}{R_{sh}}\right)$. Example: 1 mA meter, $R_m=100$ Ω and $R_{sh}=1.01$ Ω give 100 mA.

**Q-meter:** series: $Q_s=\dfrac{(C_1-C_2)Q_1Q_2}{C_1Q_1-C_2Q_2}$. Parallel: $Q_p=\dfrac{(C_1-C_2)Q_1Q_2}{C_1(Q_1-Q_2)}$.

**Words:** correction = −error. Accuracy: near the true value. Precision: how finely and how equally. Reproducibility: same value under other conditions. Resolution: smallest change that is seen. Calibration: adjusting to a standard.

::: exam
What each meter reads, shunt and multiplier values, two-wattmeter readings at pf 0.5, full-scale error.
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
