## The story

::: story Two valves that argued
In 1918 two English physicists, Eccles and Jordan, joined two valves so that each tried to switch the other off. The result was funny: one always won, and **stayed the winner** until somebody gave a push. Then the other won and stayed.

They had built the first electronic thing that could **remember**. One push: left. Next push: right. One bit. Everything a computer remembers while it works, and every clock, counter and traffic light, grew from this small quarrel that never ends in a draw.
:::

## The big idea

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
$Q=1$, $J=0$, $K=1$. Then $Q^+=0\cdot\bar Q+\bar1\cdot1=\mathbf{0}$. It resets.

Next clock with $J=K=1$: $Q^+=1\cdot1+0=\mathbf{1}$. It toggles.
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

In a **level-triggered** JK with $J=K=1$, the output toggles, feeds back and toggles again for as long as the clock is high. The final value is a matter of luck. This is **race-around**.

Three cures: a **master-slave** flip-flop, **edge triggering**, or a clock pulse shorter than the propagation delay.

## Ripple counters

Only the first flip-flop gets the clock. Each output clocks the next one. Every stage divides the frequency by 2.

{{fig:counter-waves}}

- $n$ flip-flops give up to $2^n$ states and count from 0 to $2^n-1$.
- The change **ripples** along, so delays add up: 

$$f_{max}=\frac{1}{n\,t_{pd}}$$

::: example ripple counter speed
Four flip-flops, each 25 ns. Total delay $=4\times25=100$ ns. $f_{max}=1/100\text{ ns}=\mathbf{10\ MHz}$.
:::

## Synchronous counters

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

A **mod-N** counter has N states and divides the clock by N. It needs the smallest $n$ with

$$2^n\ge N$$

::: example how many flip-flops?
For mod-10: $2^3=8$ is too few, $2^4=16$ is enough. So **4 flip-flops**, with 6 unused states.

A 1 MHz clock into a mod-10 counter gives $\mathbf{100\ kHz}$. Two counters in a row, mod-10 and mod-6, divide by $10\times6=60$.
:::

**Shift register counters:** a **ring** counter with $n$ flip-flops has $n$ states. A **Johnson** (twisted ring) counter has $2n$.

## Setup and hold time

The data must be steady for a short time **before** the clock edge (**setup**) and **after** it (**hold**). Break this rule and the output may hover between 0 and 1. That is **metastability**.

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
