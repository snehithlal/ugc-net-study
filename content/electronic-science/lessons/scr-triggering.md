## The story

::: story The sleeping giant
Imagine a strong giant who sleeps in front of a gate and opens it only when you whisper the right word. But he has two weak points. If someone **bangs a door** suddenly, he wakes up by himself. And if a **whole crowd** pushes through the first small crack before the gate is fully open, he is crushed.

The SCR is this giant. A too fast rise of **voltage** ($dv/dt$) wakes it without permission. A too fast rise of **current** ($di/dt$) burns a hole in it. This lesson is about whispering correctly, and protecting the giant with two cheap parts: a **coil** and a **capacitor**.
:::

## Ways to turn on an SCR

1. **Gate triggering:** the normal way.
2. **Forward voltage** above $V_{BO}$: breakover. May damage; not used.
3. **dv/dt:** the capacitance of J2 passes $i=C_j\,dv/dt$, which acts like a gate current. Unwanted.
4. **Temperature:** leakage grows. Unwanted.
5. **Light:** LASCR.

## The gate

- More gate current → turns on at a lower anode voltage and faster.
- Work inside the safe area: above the minimum $V_g,I_g$, below $V_{gm},I_{gm}$ and $P_{gm}$.
- **Turn-on time** = delay + rise + spread time (1 to 4 µs). The gate pulse must be longer, and the current must pass $I_L$ before it ends.

## Trigger circuits

{{fig:ujt-trigger}}

| Circuit | Firing angle | Notes |
|---|---|---|
| **R** | 0 to **90°** | simple |
| **RC** | 0 to nearly **180°** | |
| **UJT relaxation oscillator** | wide, stable | sharp pulses, little power |
| **Pulse transformer / opto-coupler** | | **isolates** the control from the mains |

**UJT:** fires when the capacitor reaches $V_P=\eta V_{BB}+V_D$. Period:

$$T=RC\ln\frac1{1-\eta}$$

$\eta$ = **intrinsic stand-off ratio** (0.5 to 0.8).

::: example UJT period
**Question.** $R=10$ kΩ, $C=0.1$ µF, $\eta=0.632$. Find the period.

**Step 1.** *Formula.* $T=RC\ln\dfrac1{1-\eta}$.

**Step 2.** *The logarithm.* $1-0.632=0.368$, and $\ln\dfrac1{0.368}=1$.

**Step 3.** *RC.* $10^4\times10^{-7}=10^{-3}$ s.

**Answer.** $T=\mathbf{1\ ms}$, so 1000 pulses in one second: 1 kHz.
:::

**Which signal for the gate?**

- **DC:** the gate is heated all the time.
- **Single pulse:** little loss, but may fail with an **inductive** load, whose current grows slowly.
- **Pulse train** (high frequency carrier): sure firing, small transformer, little heat. **Preferred.**

## Protection

{{fig:snubber}}

| Danger | What it does | Protection |
|---|---|---|
| High **dv/dt** | false turn-on | **snubber**: R and C in series **across** the SCR |
| High **di/dt** | hot spot near the gate | small **inductor in series** |
| Overvoltage | breakdown | snubber, **MOV** (varistor) |
| Overcurrent | melting | **fast fuse** ($I^2t$ smaller than that of the SCR), circuit breaker |
| Heat | runaway | **heat sink** |
| Gate noise | false firing | R and C between gate and cathode, twisted wires, Zener |

**Why the R in the snubber?** C alone would empty suddenly into the SCR at turn-on: a large di/dt. R limits that current.

**Heat:** $T_j=T_a+P(\theta_{jc}+\theta_{cs}+\theta_{sa})$: just like voltage = current × resistance.

::: example di/dt inductor
**Question.** Peak voltage 300 V and allowed $di/dt=50$ A/µs. Find L.

**Step 1.** *Formula.* $V=L\,\dfrac{di}{dt}$, so $L=\dfrac V{di/dt}$.

**Step 2.** *Units first.* 50 A in one µs = $50\times10^6$ A in one second.

**Step 3.** *Put in.* $L=\dfrac{300}{50\times10^6}=6\times10^{-6}$ H $=\mathbf{6\ \mu H}$.
:::

## Series and parallel

- **Series** for more voltage. Equal resistors across each share the static voltage; RC (snubbers) share it while switching.
- **Parallel** for more current. Shared with small reactors.
- **String efficiency** $=\dfrac{\text{total rating}}{n\times\text{rating of one}}$. **Derating** = 1 − efficiency.

::: check A TRIAC fan regulator fires by itself when a motor nearby is switched. What is missing?
A **snubber**: sudden voltage steps (dv/dt) are turning it on.
:::

## Also asked in the exam

**Cosine firing (inverse cosine control).** The mains voltage is shifted by 90°, so it becomes a cosine. A comparator compares it with the control voltage. Where they cross, a pulse is made, a flip-flop sends it to the right SCR, and a pulse transformer isolates it. The good thing: the average output is then **in straight proportion** to the control voltage.

**Facts about the gate.** A resistor from gate to cathode takes away leakage current. So it **raises** the dv/dt that the SCR can bear, and it makes turn-off quicker. A small **negative** gate voltage makes false triggering **less** likely. The *gate non-trigger voltage* is the largest voltage between gate and **cathode** at which the SCR surely stays off.

**Making an SCR turn off faster.** The stored carriers must disappear by recombination. Atoms such as **gold** or platinum create **deep levels** in the middle of the band gap. There electrons and holes meet more easily. So the carrier lifetime and the turn-off time become shorter. The price: a higher voltage drop when it conducts.

::: exam
Which part protects against what, firing range of R and RC circuits, UJT period, pulse train for inductive loads.
:::

::: mistake
- **Exchanging the cures.** dv/dt → C across. di/dt → L in series.
- **"R triggering reaches 180°."** Only 90°.
- **Forgetting the latching current** with inductive loads.
:::

::: summary
- Turn on: gate, voltage, dv/dt, heat, light.
- R: 90°, RC: 180°. UJT: $T=RC\ln\frac1{1-\eta}$.
- Snubber RC across: dv/dt. L in series: di/dt.
- Fuse: overcurrent. MOV: overvoltage. Heat sink.
- Pulse train for inductive loads; pulse transformer isolates.
:::
