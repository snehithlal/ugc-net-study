## The story

::: story The bicycle rider's three thoughts
You ride along a white line. Three thoughts guide your hands.

*"How far am I from the line **now**?"* The further, the more you turn. That is **P**.
*"I have been a little to the left for a **long time**."* So you add a small extra turn until it is gone. That is **I**.
*"I am **coming quickly** towards the line; ease now or I will cross it."* That is **D**.

Now, past, future. In 1922 Nicolas Minorsky watched sailors steer a ship and saw that good ones used exactly these three thoughts. He put them into an equation. Today about nine in ten industrial controllers, in ovens, drones and power stations, are still **PID**.
:::

**Error** $e$ = set point − measured value.

## On-off control

::: define Controller
Definition: A controller is a device that compares the measured value with the set point and produces a signal that reduces the error.
Explanation: The on-off controller knows only two positions and needs a **neutral zone** (differential gap).
Simple example: Hands on the steering wheel.
Scientific example: Iron, refrigerator, water tank: on-off control.
:::

The simplest: fully on or fully off. Fridge, iron, geyser.

- The output always **swings** around the set point.
- A **differential gap (hysteresis)**, for example on at 24 °C and off at 26 °C, prevents too frequent switching.
- Good for large, slow systems.

## P: the present

::: define Proportional control
Definition: In proportional control the output of the controller is proportional to the present error.
Explanation: $u=K_pe+u_0$. It leaves an **offset**. **Proportional band** $=\dfrac{100}{K_p}\%$.
Simple example: The further from the wall, the more you turn the wheel.
Scientific example: $K_p=5$: band 20%.
:::

$$u=K_pe\qquad\text{Proportional band}=\frac{100\%}{K_p}$$

- Larger $K_p$: quicker, smaller error, but more swinging.
- Always leaves an **offset** (steady error): without an error there is no output.

For a type 0 system: offset $=\dfrac1{1+K_pK}$ for a unit step.

## I: the past

::: define Integral control
Definition: In integral control the output is proportional to the integral of the error over time.
Explanation: It removes the **offset**, but makes the loop slower and less stable. Danger: **windup**.
Simple example: A small debt that grows until somebody pays.
Scientific example: It adds a pole at the origin: the type rises by 1.
:::

$$u=K_i\int e\,dt$$

- Even a tiny error adds up until it is zero: **no offset**.
- But slow; adds a pole at the origin and phase **lag**: more overshoot, less stable.
- **Integral windup:** if the actuator is at its limit, the integral goes on growing.

## D: the future

::: define Derivative control
Definition: In derivative control the output is proportional to the rate of change of the error.
Explanation: It acts early and damps, but it amplifies **noise**, and it does nothing against a constant error. So never alone.
Simple example: You brake when the red light comes nearer quickly.
Scientific example: PID: $u=K_pe+K_i\int e\,dt+K_d\dfrac{de}{dt}$.
:::

$$u=K_d\frac{de}{dt}$$

- Sees where the error is going: adds **damping**, less overshoot, phase **lead**, more stable.
- **Amplifies noise.** Does nothing for a constant error, so **never used alone**.

## Together

{{fig:pid-response}}

$$u=K_p\left(e+\frac1{T_i}\int e\,dt+T_d\frac{de}{dt}\right)\qquad G_c(s)=K_p+\frac{K_i}s+K_ds$$

$K_i=K_p/T_i$, $K_d=K_pT_d$.

| Raise… | Rise time | Overshoot | Settling | Steady error |
|---|---|---|---|---|
| $K_p$ | shorter | **larger** | little change | smaller |
| $K_i$ | shorter | larger | longer | **zero** |
| $K_d$ | little change | **smaller** | **shorter** | no change |

**Which to use?** P: level tanks. **PI:** flow, pressure, motor speed (most common). **PD:** robots and servo positions. **PID:** temperature.

**As compensators:** PI ≈ **lag** (improves the steady state). PD ≈ **lead** (improves the transient). PID ≈ lag-lead.

PI raises the **type** of the system by one.

::: example controller output
**Question.** A P controller has $K_p=4$ and a bias of 50%. The error is 3%. Find the output.

**Step 1.** *Formula.* Output = bias + $K_p$ × error.

**Step 2.** *Put in.* $50+4\times3=\mathbf{62\%}$.

**Step 3.** *Proportional band.* $\dfrac{100}{K_p}=\dfrac{100}4=\mathbf{25\%}$.
:::

## With an op-amp

- **P:** inverting amplifier: $R_f/R_1$.
- **I:** capacitor in the feedback: $1/RC$.
- **D:** capacitor at the input: $RC$.
- **PI:** R and C in series in the feedback.

## Tuning: Ziegler-Nichols

Use only P. Raise the gain until the output swings steadily: note the **ultimate gain $K_u$** and **period $T_u$**.

| | $K_p$ | $T_i$ | $T_d$ |
|---|---|---|---|
| P | $0.5K_u$ | | |
| PI | $0.45K_u$ | $T_u/1.2$ | |
| **PID** | $0.6K_u$ | $T_u/2$ | $T_u/8$ |

::: check A room heater with P control settles at 23 °C, though 25 °C is set. What should be added?
**Idea.** Remember which weakness each part removes.

**Step 1.** P alone needs an error to give any output. At 23 °C the remaining 2 °C just keep the heater warm enough: that is the **offset**.

**Step 2.** The I part adds up the error over time. As long as an error is there, its output grows.

**Answer.** Add **I** action. It stops growing only when the error is 0.

**Easy way to remember.** P = present, I = past (removes offset), D = future (damps, reduces overshoot).
:::

## Also asked in the exam

**Ziegler-Nichols, reaction curve (T time constant, L delay):**

| Controller | $K_p$ | $T_i$ | $T_d$ |
|---|---|---|---|
| P | T/L | | |
| PI | 0.9 T/L | L/0.3 | |
| PID | 1.2 T/L | 2L | 0.5L |

**Simple to complex:** P → PD (or PI) → PID. A **rate controller** is another name for derivative control: it answers to the speed of the error and adds damping. In proportional control the output is always in proportion to the **error**.

**Can a PID controller make a stable system unstable?** Yes. The I-part adds a pole at $s=0$, so a second-order system becomes **third** order. A second-order system with positive coefficients is always stable; a third-order one must also pass Routh's test.

::: exam
Match P, I, D to effects; which removes offset; which amplifies noise; the table of effects; PI = lag, PD = lead.
:::

::: shortcut
- **PB = 100 ÷ K.** PB 20% → K = 5.
- **P leaves an offset, I kills it, D calms.**
- **Ziegler-Nichols PID:** $0.6K_u$, $\dfrac{T_u}2$, $\dfrac{T_u}8$.
:::

::: mistake
- **"D removes the steady error."** That is I.
- **"P removes the offset if large enough."** It only makes it smaller.
- **Proportional band = gain.** It is 100/gain.
:::

::: summary
- On-off swings. P: now, offset. I: past, no offset. D: future, damping, noise.
- $K_p+K_i/s+K_ds$.
- PB = 100/$K_p$.
- PI lag, PD lead.
- Z-N PID: 0.6 $K_u$, $T_u/2$, $T_u/8$.
:::
