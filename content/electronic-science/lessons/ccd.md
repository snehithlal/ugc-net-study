## The story

::: story Buckets of rain in a row of people
Rain falls on a field where many people stand in rows, each holding a bucket. After a while each bucket has some water. How do we measure the rain at every place with only **one** measuring jug?

Easy. Everybody pours their bucket into the neighbour's bucket, again and again, in step. The person at the end pours into the jug. By noting the order, we know how much rain fell at each place.

Replace rain with **light**, water with **electrons**, and buckets with **potential wells**. You have a **charge-coupled device (CCD)**. Willard Boyle and George Smith invented it at Bell Labs in 1969 and won the Nobel Prize in 2009. Most pictures from the Hubble telescope came from CCDs.
:::

## Structure

::: define Charge coupled device
Definition: A charge coupled device (CCD) is a row of closely spaced MOS capacitors that store packets of charge and pass them on from one to the next under clock pulses.
Explanation: The packets sit in **potential wells** under the gates, in **deep depletion**.
Simple example: A line of people hands on buckets of water.
Scientific example: With three clock phases ($\phi_1,\phi_2,\phi_3$) one pixel needs three gates.
:::

A CCD is a row of **MOS capacitors** placed very close together on one piece of silicon (usually p-type), with thin oxide between the gates and the silicon. The gaps are so small that neighbouring depletion regions touch.

## Storing charge

1. Put a positive voltage on one gate. Holes are pushed away and a **deep depletion** region forms.
2. For a short time there are no electrons to form an inversion layer. The place under the gate is an empty **potential well**. A higher gate voltage makes a deeper well.
3. Electrons that come (from light or from an input) collect in the well. **The amount of charge is the signal**, so a CCD is an **analog** memory.

It is a **dynamic** device. Heat also makes electrons slowly, and they fill the wells. This is the **dark current**. So charge must be moved out before the wells fill by themselves. Astronomers **cool** their CCDs for this reason.

The largest charge a well can hold:

$$Q_{max}\approx C_{ox}A(V_G-V_T)$$

This is the **full well capacity**.

## Moving charge

Suppose the charge is under gate 1.

1. Give gate 2 the same high voltage. The two wells join and the charge spreads over both.
2. Slowly lower gate 1. Its well becomes shallow and all charge moves under gate 2.
3. Repeat with gate 3.

{{fig:ccd}}

Three gates make one cell (pixel) in a **three-phase** CCD, with three clock lines. The third gate is a wall that stops charge from going backwards. **Two-phase** CCDs use a stepped oxide or implant to fix the direction.

Three things move the charge: **self-induced drift** (electrons push each other; fast, at the beginning), **thermal diffusion**, and **fringing field drift** (the last few electrons).

## Transfer efficiency

::: define Charge transfer efficiency
Definition: The charge transfer efficiency is the fraction of the charge that is moved from one well to the next in a single transfer.
Explanation: After $n$ transfers $\eta^n$ is left. The lost part $\epsilon=1-\eta$ is the **transfer inefficiency**.
Simple example: At each hand-over some drops of water fall.
Scientific example: $\eta=0.99999$ and 3000 transfers: $0.99999^{3000}=0.97$: 97% arrive.
:::

A little charge is left behind at each step. If the efficiency of one transfer is $\eta$, after $n$ transfers the remaining part is

$$\frac{Q_n}{Q_0}=\eta^n\approx1-n\epsilon\qquad\epsilon=1-\eta$$

::: example why 99.9% is not good enough
**Question.** $\eta=0.999$. What part of the charge is left after 1000 transfers?

**Step 1.** *Formula.* Charge that is left $=\eta^n$.

**Step 2.** *Put in.* $0.999^{1000}$. For a calculator: 0.37. (Close to $e^{-1}$, because $1000\times0.001=1$.)

**Answer.** Only **37%** arrives. Two thirds are lost!

**Remember.** So real CCDs need $\eta$ above 0.99999.
:::

**Why is charge left behind?** Not enough time (clock too fast), and **traps** at the oxide interface. Two cures:

- **Fat zero:** keep a small charge always in the wells, so the traps stay filled.
- **Buried channel CCD:** an n-layer keeps the charge about 0.5 µm below the surface, away from the traps. Higher efficiency and speed, but less charge capacity.

**Clock limits.** Too slow: dark current fills the wells. Too fast: charge cannot follow. So the clock has both a lower and an upper limit.

## Reading out

At the end, the charge falls on a small capacitor (**floating diffusion**), and a transistor reads the voltage $V=Q/C$.

## Uses

- **Imaging:** cameras, telescopes, scanners (line CCD), medical X-ray.
  - *Frame transfer*, *interline transfer* and *full frame* are ways of arranging the storage.
- **Analog delay line:** delay $=n/f_c$.
- **Signal filters** and (earlier) serial memory.

| | CCD | CMOS image sensor |
|---|---|---|
| Charge to voltage | at one output | in every pixel |
| Noise | very low | a little higher (now nearly equal) |
| Power | high | low |
| Speed | slower | faster |
| Cost | higher | low; same process as chips |
| Seen in | telescopes, science | phones |

::: check A CCD delay line has 500 stages and a 1 MHz clock. What is the delay?
**Idea.** The packet moves one stage in each clock period.

**Step 1.** One clock period: $T=\dfrac1{10^6}=1$ µs.

**Step 2.** 500 stages: $500\times1\ \mu s=500$ µs.

[[0.5 ms]]

**Shortcut.** Delay = number of stages ÷ clock frequency. Slower clock, longer delay: so it can be **set by the clock**.
:::

## Also asked in the exam

A CCD works in a line: shift register and image sensor. It is a linear scanning system.

::: exam
"Charge is stored in potential wells", deep depletion, the $\eta^n$ calculation, and why a buried channel is better.
:::

::: shortcut
- **Three phases = three gates for each pixel.**
- **Output:** $V=\dfrac{Nq}C$. 10,000 electrons on 0.1 pF: 16 mV.
- **Loss for small ε:** total ≈ $n\epsilon$. 1000 transfers × $10^{-5}$ = 1%.
:::

::: mistake
- **"A CCD stores 0 and 1."** It stores an analog amount of charge.
- **"It works in inversion at equilibrium."** It works in deep depletion, which is not equilibrium.
- **Multiplying $\eta$ by $n$.** Raise it to the power $n$.
:::

::: summary
- A row of MOS capacitors that passes packets of charge.
- Deep depletion makes the well; charge is analog.
- Three-phase clock: join, then squeeze.
- Left after $n$ transfers: $\eta^n$.
- Fat zero and buried channel fight traps.
- Dark current sets the lowest clock. Delay = $n/f_c$.
:::
