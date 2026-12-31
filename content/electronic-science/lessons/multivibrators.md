## The story

::: story Three kinds of door
A **swing door** that never rests, moving to and fro in the wind, is an **astable**. A **spring door** of a bank rests closed; push it and it opens for a few seconds and closes by itself: that is a **monostable**. An ordinary **room door** stays where you leave it, open or closed: that is a **bistable**.

Count the resting places: none, one, two. That is the full secret of multivibrators.
:::

| | Stable states | Trigger needed | Use |
|---|---|---|---|
| **Astable** (free running) | 0 | none | clock, blinking LED |
| **Monostable** (one-shot) | 1 | one per pulse | fixed time delay |
| **Bistable** (flip-flop) | 2 | one for each change | memory, counter |

## With transistors

::: define Multivibrator
Definition: A multivibrator is a two-state circuit. An astable multivibrator has no stable state, a monostable one has one, a bistable one has two.
Explanation: Astable: square wave generator. Monostable: one pulse for each trigger. Bistable: flip-flop, one bit of memory.
Simple example: A blinking light, a staircase light with a timer, and an ordinary switch.
Scientific example: Transistor astable: $T=1.38RC$. Monostable pulse: $0.69RC$.
:::

Two transistors, each driving the base of the other.

- Astable period: $T=0.69(R_1C_1+R_2C_2)=1.38RC$ if equal.
- Monostable pulse: $T=0.69RC$.

The 0.69 is $\ln2$.

## With an op-amp

**Astable:** a Schmitt trigger plus one RC. With $\beta=\dfrac{R_1}{R_1+R_2}$:

$$T=2RC\ln\frac{1+\beta}{1-\beta}$$

If $\beta=0.462$, $T=2RC$. For $R_1=R_2$: $T=2RC\ln3=2.2RC$.

**Monostable:** a diode across the capacitor. $T=RC\ln\dfrac{1}{1-\beta}$ approximately ($0.69RC$ for $\beta=0.5$).

**Triangular wave generator:** a Schmitt trigger followed by an **integrator**.

## The 555 timer

::: define 555 timer
Definition: The 555 is an integrated timer with two comparators, a flip-flop and a discharge transistor, whose thresholds lie at one third and two thirds of the supply voltage.
Explanation: Monostable: $T=1.1RC$. Astable: $f=\dfrac{1.44}{(R_A+2R_B)C}$, duty cycle always above 50% in the basic circuit.
Simple example: A bucket that fills to a mark, is emptied to a lower mark, and fills again.
Scientific example: 100 kΩ and 10 µF: $T=1.1\times10^5\times10^{-5}=1.1$ s.
:::

The most popular chip ever made (1971). Inside: three **5 kΩ** resistors (one story of its name), two comparators, a flip-flop, and a discharge transistor.

The three resistors set the levels $\frac13V_{CC}$ (trigger) and $\frac23V_{CC}$ (threshold).

{{fig:timer-555}}

| Pin | Name |
|---|---|
| 1, 8 | ground, $V_{CC}$ |
| 2 | trigger (acts below $V_{CC}/3$) |
| 3 | output |
| 4 | reset |
| 5 | control voltage |
| 6 | threshold (acts above $2V_{CC}/3$) |
| 7 | discharge |

**Astable 555:** C charges through $R_A+R_B$ and discharges through $R_B$ only.

$$t_{on}=0.69(R_A+R_B)C\qquad t_{off}=0.69R_BC$$

$$f=\frac{1.44}{(R_A+2R_B)C}\qquad D=\frac{R_A+R_B}{R_A+2R_B}$$

The duty cycle is always **above 50%**. A diode across $R_B$ allows 50% or less.

**Monostable 555:** $T=1.1RC$. Here 1.1 is $\ln3$, because C charges from 0 to $\frac23V_{CC}$.

::: example a 555 clock
**Question.** $R_A=1$ kΩ, $R_B=10$ kΩ, $C=0.1$ µF. Find $f$ and duty cycle.

**Step 1.** *Formulas.* $f=\dfrac{1.44}{(R_A+2R_B)C}$ and $D=\dfrac{R_A+R_B}{R_A+2R_B}$.

**Step 2.** *The resistors.* $R_A+2R_B=1+20=21$ kΩ $=21000$ Ω.

**Step 3.** *Units first.* 0.1 µF = $10^{-7}$ F.

**Step 4.** *Frequency.* $21000\times10^{-7}=0.0021$, and $\dfrac{1.44}{0.0021}=\mathbf{686\ Hz}$.

**Step 5.** *Duty cycle.* $\dfrac{1+10}{21}=\dfrac{11}{21}=0.52=\mathbf{52\%}$.
:::

A voltage on **pin 5** moves both levels, so the frequency changes: a **VCO**. That is also how a 555 works as a V/F converter, a PWM and a PPM generator.

## Wave shaping

**Linear (RC, RL):**

- **High-pass with small RC = differentiator:** square wave → spikes.
- **Low-pass with large RC = integrator:** square wave → triangle.

**Non-linear (diodes):**

- **Clipper (limiter):** cuts parts above or below a level. *Series* or *shunt*, *positive* or *negative*, *biased*. Two back-to-back Zeners clip both sides.
- **Clamper (DC restorer):** diode + capacitor. Moves the whole wave up or down; the shape and the peak-to-peak value stay the same. RC must be much larger than the period.

::: example a clamper
**Question.** A 10 V peak sine goes through an ideal negative clamper (its top is held at 0 V). What are the limits of the output?

**Step 1.** *A sine of 10 V peak* goes from +10 to −10 V: 20 V from top to bottom.

**Step 2.** *A clamper moves the wave,* but it does not change its height.

**Step 3.** *The top is held at 0 V.* Then the bottom is 20 V lower.

**Answer.** The output goes from **0 to −20 V**.
:::

**Precision rectifier:** a diode inside the feedback loop of an op-amp. The 0.7 V drop is divided by the gain, so even millivolts are rectified.

::: check You press a button once and a lamp must stay on for 30 seconds. Which circuit?
**Step 1.** *Which circuit?* One press → one pulse of fixed length → **one** stable state (off): **monostable**.

**Step 2.** *Values with the 555.* $T=1.1RC=30$ s, so $RC=27.3$ s.

**Step 3.** Choose $C=100$ µF: $R=\dfrac{27.3}{10^{-4}}=273$ kΩ. Take 270 kΩ.

[[Monostable, 270 kΩ and 100 µF]]

**Remember.** Mono = 1 stable state (timer). Bi = 2 (memory). A = none (clock).
:::

## Also asked in the exam

**Commutating (speed-up) capacitors** lie across the cross-coupling resistors of a bistable. At the jump they pass the change at once and pull the stored charge out of the base, so the circuit switches **faster**. **Relaxation oscillator:** any oscillator that charges and discharges a capacitor between two levels and gives a wave that is **not** a sine. **Free-running** = astable.

::: exam
Number of stable states, 555 formulas, the duty cycle being above 50%, spikes from a differentiator, and clipper or clamper.
:::

::: shortcut
- **555 astable:** $\dfrac{1.44}{(R_A+2R_B)C}$. High: $0.69(R_A+R_B)C$, low: $0.69R_BC$.
- **555 monostable:** $1.1RC$. 1 MΩ and 1 µF: 1.1 s.
- **$R_B\gg R_A$ → duty cycle near 50%.**
- **R ×2 or C ×2 → frequency half.**
:::

::: mistake
- **1.1RC for the astable.** That is the monostable.
- **"A clamper changes the shape."** It only shifts it.
- **Forgetting the 2** in $R_A+2R_B$.
:::

::: summary
- Astable 0, monostable 1, bistable 2 stable states.
- 555 levels: 1/3 and 2/3 of $V_{CC}$.
- Astable: $1.44/[(R_A+2R_B)C]$, D above 50%. Monostable: $1.1RC$.
- Op-amp astable: $2RC\ln\frac{1+\beta}{1-\beta}$.
- Clipper cuts, clamper shifts. Differentiator: spikes. Integrator: triangle.
:::
