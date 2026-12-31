## The story

::: story Two valves that argued
In 1918 two English physicists, Eccles and Jordan, joined two valves so that each tried to switch the other off. The result was funny: one always won, and **stayed the winner** until somebody gave a push. Then the other won and stayed.

They had built the first electronic thing that could **remember**. One push: left. Next push: right. One bit. Everything a computer remembers while it works, and every clock, counter and traffic light, grew from this small quarrel that never ends in a draw.
:::

## The big idea

::: define Flip-flop
Definition: A flip-flop is a bistable circuit with two stable states that stores one bit and changes its state only at a clock edge.
Explanation: A **latch** is sensitive to the level, a flip-flop to the **edge** of the clock.
Simple example: A light switch stays where you leave it.
Scientific example: SR: $Q^+=S+\bar RQ$ with $SR=0$. JK: $Q^+=J\bar Q+\bar KQ$. D: $Q^+=D$. T: $Q^+=T\oplus Q$.
:::

::: idea
A logic gate forgets as soon as the input changes. A **flip-flop remembers one bit**, like a light switch that stays where you left it.

Put several in a row and let each one trigger the next. Now the circuit **counts**, like the wheels of a car's odometer.
:::

::: recall sequential and combinational
**Combinational:** the output depends only on the inputs now (adder, multiplexer). **Sequential:** it also depends on what happened before (flip-flop, counter).

A **latch** listens the whole time its enable is on. A **flip-flop** listens only at the **edge** of the clock.
:::

## The four flip-flops

$Q$ is the state now and $Q^+$ is the state after the clock edge.

| Type | Equation | What it does |
|---|---|---|
| SR | $Q^+=S+\bar RQ$ (with $SR=0$) | Set, reset; $S=R=1$ is not allowed |
| JK | $Q^+=J\bar Q+\bar KQ$ | Like SR, but 11 means **toggle** |
| D | $Q^+=D$ | Copies the input |
| T | $Q^+=T\oplus Q$ | $T=1$ toggles, $T=0$ holds |

JK in full: 00 hold, 01 reset, 10 set, 11 toggle.

::: example read a JK flip-flop
**Question.** $Q=1$. The inputs are $J=0$, $K=1$, and at the next clock $J=K=1$. Follow Q.

**Step 1.** *Formula.* $Q^+=J\bar Q+\bar KQ$.

**Step 2.** *First clock.* $Q^+=0\cdot0+0\cdot1=\mathbf{0}$. It resets.

**Step 3.** *Second clock,* now Q = 0. $Q^+=1\cdot1+0\cdot0=\mathbf{1}$. It toggles.

**Shortcut.** JK: 00 hold, 01 to 0, 10 to 1, 11 change over.
:::

## Excitation table

Sometimes we know the change we want and need the inputs. $\times$ means "does not matter".

| $Q\to Q^+$ | S R | J K | D | T |
|---|---|---|---|---|
| 0 → 0 | 0 × | 0 × | 0 | 0 |
| 0 → 1 | 1 0 | 1 × | 1 | 1 |
| 1 → 0 | 0 1 | × 1 | 0 | 1 |
| 1 → 1 | × 0 | × 0 | 1 | 0 |

**Converting types:** D into T: $D=T\oplus Q$. JK into D: $J=D$, $K=\bar D$. JK into T: $J=K=T$.

## Race-around

::: define Race-around condition
Definition: The race-around condition is the uncontrolled repeated toggling of a level-triggered JK flip-flop with J = K = 1 while the clock is high.
Explanation: It happens when the clock pulse is longer than the propagation delay. Cures: **edge triggering** or **master-slave**.
Simple example: A door that swings to and fro as long as you hold the button.
Scientific example: Delay 20 ns, pulse 100 ns: about 5 changes, and nobody knows the last state.
:::

In a **level-triggered** JK with $J=K=1$, the output toggles, feeds back and toggles again for as long as the clock is high. The final value is a matter of luck. This is **race-around**.

Three cures: a **master-slave** flip-flop, **edge triggering**, or a clock pulse shorter than the propagation delay.

## Ripple counters

::: define Asynchronous (ripple) counter
Definition: In a ripple counter only the first flip-flop gets the clock; each other flip-flop is clocked by the output of the one before.
Explanation: The delays **add**: $f_{max}=\dfrac1{n\,t_{pd}}$.
Simple example: Falling dominoes.
Scientific example: 5 flip-flops of 20 ns: $\dfrac1{100\text{ ns}}=10$ MHz.
:::

Only the first flip-flop gets the clock. Each output clocks the next one. Every stage divides the frequency by 2.

{{fig:counter-waves}}

- $n$ flip-flops give up to $2^n$ states and count from 0 to $2^n-1$.
- The change **ripples** along, so delays add up: 

$$f_{max}=\frac{1}{n\,t_{pd}}$$

::: example ripple counter speed
**Question.** A ripple counter has four flip-flops, each with 25 ns delay. Find the highest clock.

**Step 1.** *In a ripple counter the delays add.* $4\times25=100$ ns.

**Step 2.** *One clock must be at least this long.* $f_{max}=\dfrac1{100\text{ ns}}=\dfrac1{10^{-7}\text{ s}}=10^7$ Hz.

**Step 3.** *Change the unit.* $10^7$ Hz $=\mathbf{10\ MHz}$.
:::

## Synchronous counters

::: define Synchronous counter
Definition: In a synchronous counter all flip-flops get the same clock and change at the same time.
Explanation: $f_{max}=\dfrac1{t_{pd}+t_{gate}}$, independent of the number of bits.
Simple example: A dance group that moves on the same beat.
Scientific example: The same 5 flip-flops with one gate of 10 ns: $\dfrac1{30\text{ ns}}=33$ MHz.
:::

All flip-flops share the **same clock**, so they change together. A flip-flop toggles only when all lower bits are 1.

$$f_{max}=\frac{1}{t_{pd}+t_{gate}}$$

It does not get slower as you add stages (with parallel carry gates), but it needs extra gates.

| | Ripple | Synchronous |
|---|---|---|
| Clock goes to | first stage only | every stage |
| Speed | slow, delays add | fast |
| Hardware | simple | more gates |
| False states in between | yes (glitches) | largely avoided |

## Modulus: how many states?

::: define Modulus of a counter
Definition: The modulus of a counter is the number of different states through which it passes before it repeats.
Explanation: $n$ flip-flops allow at most $2^n$ states. The output frequency is clock ÷ modulus.
Simple example: A clock face has modulus 12.
Scientific example: Mod-60 needs 6 flip-flops ($2^6=64$).
:::

A **mod-N** counter has N states and divides the clock by N. It needs the smallest $n$ with

$$2^n\ge N$$

::: example how many flip-flops?
**Question.** How many flip-flops needs a mod-10 counter? What does it make of a 1 MHz clock?

**Step 1.** *Try powers of 2.* $2^3=8$: too few. $2^4=16$: enough. So **4 flip-flops**.

**Step 2.** *Unused states.* $16-10=6$.

**Step 3.** *Frequency.* A mod-10 counter divides by 10: $\dfrac{1\text{ MHz}}{10}=\mathbf{100\ kHz}$.

**Step 4.** *Two counters in a row multiply.* Mod-10 and mod-6 divide by $10\times6=60$.
:::

**Shift register counters:** a **ring** counter with $n$ flip-flops has $n$ states. A **Johnson** (twisted ring) counter has $2n$.

## Setup and hold time

The data must be steady for a short time **before** the clock edge (**setup**) and **after** it (**hold**). Break this rule and the output may hover between 0 and 1. That is **metastability**.

## What the papers keep asking

1. **What does this small circuit do?** D joined to $\bar Q$, or XOR in front of D: the output **toggles** and halves the frequency.
2. **Number of flip-flops, frequency of the last bit, highest clock.**
3. **Number of states:** 4 flip-flops: ring 4, Johnson 8, decade 10, ripple 16.
4. **Tables of RS, JK, D, T.**
5. **Follow a train of pulses.**

**Four tables in one:** set, reset, hold, toggle.

| | hold | reset | set | toggle |
|---|---|---|---|---|
| **RS** | 0 0 | R = 1 | S = 1 | (1 1 forbidden) |
| **JK** | 0 0 | 0 1 | 1 0 | 1 1 |
| **D** | | 0 | 1 | $D=\bar Q$ |
| **T** | 0 | | | 1 |

**Delay:** ripple counter: the delays **add up**, $f\le\dfrac1{n\,t_{pd}}$. Synchronous counter: only **one** flip-flop delay (+ gates), whatever the number of bits.

## More solved examples

::: try how many flip-flops, which frequency?
A ripple counter counts up to 1023. The clock is 2.048 MHz. How many flip-flops? What is the frequency of the last bit?
---
**Step 1.** *How many states?* From 0 to 1023: 1024.

**Step 2.** *Which power of 2?* $1024=2^{10}$: $\mathbf{10}$ flip-flops.

**Step 3.** *Each flip-flop halves the frequency.* Ten times: ÷ 1024.

**Step 4.** $\dfrac{2.048\text{ MHz}}{1024}=\dfrac{2048\text{ kHz}}{1024}=\mathbf{2\ kHz}$.
:::

::: try the highest clock
Four flip-flops with 25 ns each. Highest clock as a ripple counter? And as a synchronous counter with one gate of 10 ns?
---
**Ripple counter.** The change runs from one flip-flop to the next, so the delays **add**: $4\times25=100$ ns. $f=\dfrac1{100\text{ ns}}=\mathbf{10\ MHz}$.

**Synchronous counter.** All change together. Only one flip-flop and one gate count: $25+10=35$ ns. $f=\dfrac1{35\text{ ns}}=\mathbf{28.6\ MHz}$.

**Shortcut.** 1000 ÷ ns = MHz.
:::

::: try follow the pulses
A JK flip-flop starts with Q = 0. In five clock pulses JK is 10, 00, 11, 11, 01. Find Q after each pulse.
---
10: set → **1**. 00: hold → **1**. 11: toggle → **0**. 11: toggle → **1**. 01: reset → **0**.

**Answer.** 1, 1, 0, 1, 0.
:::

::: try J = Q̄, K = 1
What does a JK flip-flop do when J is joined to $\bar Q$ and K = 1?
---
**Q = 0:** J = 1, K = 1: toggle → 1.

**Q = 1:** J = 0, K = 1: reset → 0.

So it goes 0, 1, 0, 1...: it **divides by 2**. Use this way of thinking for every strange connection: try Q = 0, then Q = 1.
:::

::: try a chain of counters
A 10 MHz clock goes through a mod-10, a mod-16 and a mod-5 counter. What comes out?
---
Counters in a chain multiply: $10\times16\times5=800$. $10\text{ MHz}/800=\mathbf{12.5\ kHz}$.
:::

::: shortcut
- **T = 1 → frequency ÷2.** $n$ of them ÷$2^n$.
- **mod M needs $n$ with $2^n\ge M$.** mod-100 → 7.
- **Cascade: moduli multiply.** mod-6 × mod-10 = mod-60.
- **JK → T: join J and K. JK → D: K = $\bar J$.**
:::

::: mistake
- **Mod number and maximum count are different.** Mod-16 counts up to 15.
- **"D flip-flop toggles."** Only if you wire $D=\bar Q$.
- **Adding delays for a synchronous counter.** Only ripple counters add them.
- **Multiplying the frequency.** Counters divide.
- **Ring and Johnson mixed up.** Ring $n$, Johnson $2n$.
:::

::: summary
- $Q^+$: JK is $J\bar Q+\bar KQ$, D is $D$, T is $T\oplus Q$.
- Race-around: level-triggered JK with $J=K=1$. Cure: master-slave or edge triggering.
- Mod-N needs $2^n\ge N$ and divides by N.
- Ripple: $f_{max}=1/(nt_{pd})$. Synchronous: $1/(t_{pd}+t_{gate})$.
- Ring $n$ states, Johnson $2n$.
:::
