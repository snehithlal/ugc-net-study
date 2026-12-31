## The story

::: story Four kinds of messenger
A king needs messengers. **ECL** is the runner who never sits down: the fastest, but he eats a mountain of food. **TTL** is the old reliable postman: quite fast, eats a normal meal. **RTL** and **DTL** are the retired ones we meet only in history books. And **CMOS** is the wise one: he sleeps whenever there is no message, so he hardly eats anything.

When the king had ten messengers, food did not matter. When he needed **ten billion**, only the one who sleeps could be chosen. That is why every phone and computer today is made of CMOS.
:::

## Words on the data sheet

::: define Fan-out
Definition: Fan-out is the maximum number of inputs of the same family that one output can drive without leaving its specified voltage levels.
Explanation: The smaller of $\dfrac{I_{OH}}{I_{IH}}$ and $\dfrac{I_{OL}}{I_{IL}}$. Fan-in is the number of inputs of a gate.
Simple example: How many lamps can hang on one socket?
Scientific example: Standard TTL: $\dfrac{400\ \mu A}{40\ \mu A}=10$ and $\dfrac{16}{1.6}=10$: fan-out 10.
:::

::: define Noise margin
Definition: The noise margin is the largest noise voltage that can be added to a signal without changing the logic value that the next gate reads.
Explanation: $NM_H=V_{OH}-V_{IH}$ and $NM_L=V_{IL}-V_{OL}$.
Simple example: Free space between the lanes of a road.
Scientific example: TTL: $2.4-2.0=0.4$ V and $0.8-0.4=0.4$ V.
:::

::: define Propagation delay
Definition: The propagation delay is the time between a change at the input of a gate and the resulting change at its output, measured at 50% of the levels.
Explanation: $t_p=\dfrac{t_{PHL}+t_{PLH}}2$. Power × delay is the **figure of merit** (in pJ); small is good.
Simple example: The time between the question and the answer.
Scientific example: 10 mW and 9 ns: 90 pJ for standard TTL.
:::

- **Propagation delay** $t_p=\dfrac{t_{PHL}+t_{PLH}}2$: how late the output follows.
- **Power dissipation** per gate.
- **Speed-power product** = delay × power (in pJ). Smaller is better.
- **Fan-out:** how many similar gates one output can drive.

$$\text{Fan-out}=\min\left(\frac{I_{OH}}{I_{IH}},\frac{I_{OL}}{I_{IL}}\right)$$

- **Fan-in:** number of inputs.
- **Noise margin:** how much noise is allowed:

$$NM_H=V_{OH}-V_{IH}\qquad NM_L=V_{IL}-V_{OL}$$

{{fig:noise-margin}}

::: example TTL numbers
**Question.** Standard TTL: $V_{OH}=2.4$, $V_{IH}=2.0$, $V_{IL}=0.8$, $V_{OL}=0.4$ V; $I_{OL}=16$ mA, $I_{IL}=1.6$ mA, $I_{OH}=400$ µA, $I_{IH}=40$ µA. Find the noise margins and fan-out.

**Step 1.** *High noise margin.* $V_{OH}-V_{IH}=2.4-2.0=0.4$ V.

**Step 2.** *Low noise margin.* $V_{IL}-V_{OL}=0.8-0.4=0.4$ V.

**Step 3.** *Fan-out at low level.* $\dfrac{I_{OL}}{I_{IL}}=\dfrac{16}{1.6}=10$.

**Step 4.** *Fan-out at high level.* $\dfrac{I_{OH}}{I_{IH}}=\dfrac{400}{40}=10$.

**Step 5.** *Take the smaller one.* Fan-out $=\mathbf{10}$.
:::

## Saturated or not?

::: define Saturated and non-saturated logic
Definition: In saturated logic the transistors are driven into saturation when they are on. In non-saturated logic they stay in the active region.
Explanation: Saturation stores charge in the base, and removing it costs time (**storage time**). So non-saturated families (ECL, Schottky TTL) are faster.
Simple example: A soaked sponge needs longer to dry than a moist one.
Scientific example: RTL, DTL and TTL are saturated. ECL (about 1 to 2 ns) is not.
:::

A saturated BJT stores charge, and clearing it takes time. So:

- **Saturated families:** RTL, DTL, TTL, I²L, HTL. Slower.
- **Non-saturated:** **Schottky TTL**, **ECL**. Faster.

## TTL

The input is a **multi-emitter transistor**. The output is a **totem pole**: one transistor pulls up and one pulls down, so it is fast both ways.

- Never join two totem-pole outputs. If one is high and the other low, a large current flows.
- **Open collector** outputs may be joined with one pull-up resistor: **wired-AND**.
- **Tri-state** outputs have a third state, **high impedance**, so many can share a bus.
- An open TTL input acts as **logic 1**.
- Supply 5 V ± 5%. Series 74 (0 to 70 °C), 54 (military).
- Versions: 74 (10 ns, 10 mW), 74S, **74LS** (10 ns, 2 mW), 74AS, 74ALS, 74F.

## ECL

A **differential amplifier** steers the current to one side or the other. Transistors never saturate.

- **Fastest** (1 ns or less). **Most power** (25 to 60 mW).
- Gives **OR and NOR** together.
- Negative supply (−5.2 V), small swing (0.8 V), so a **small noise margin** (about 0.25 V).
- Joining outputs gives **wired-OR**.

## CMOS

A pMOS pulls up and an nMOS pulls down. In either state one of them is off, so there is **no path** from supply to ground.

- **Static power almost zero.** Dynamic power $P=\alpha CV^2f$.
- **Largest noise margin** (about 45% of supply): output swings **rail to rail**.
- Wide supply range (3 to 15 V for the 4000 series).
- Very high input resistance, so large fan-out (50 or more), limited only by speed.
- **Never leave an input open.** It floats; the gate may take current and give random output. Protect from static electricity.

| Family | Delay (ns) | Power (mW) | Fan-out | Noise margin (V) |
|---|---|---|---|---|
| RTL | 12 | 12 to 30 | 5 | 0.2 |
| DTL | 30 | 8 to 10 | 8 | 0.7 |
| TTL | 10 | 10 | 10 | 0.4 |
| Schottky TTL | 3 | 20 | 10 | 0.3 to 0.7 |
| ECL | 1 to 2 | 25 to 60 | 25 | 0.25 |
| CMOS (4000) | about 50 to 100 | 0.01 at rest | over 50 | 0.45 $V_{DD}$ |

Values differ a little between books. Learn the **order**.

- **I²L** (integrated injection logic): bipolar, very dense, no resistors.
- **BiCMOS:** CMOS inside, bipolar outputs for driving heavy loads.
- **HTL:** high noise margin (7 V) for factories.
- **NMOS:** dense, but has static power.
- **Pass transistor logic:** fewest transistors; makes XOR and multiplexers cheaply. One nMOS loses $V_T$, so a **transmission gate** (nMOS and pMOS together) is used.

## Joining TTL and CMOS

TTL output high may be only 2.4 V, but 5 V CMOS wants 3.5 V. Add a **pull-up resistor**, or use **74HCT**, which accepts TTL levels.

::: check A CMOS chip and its battery: you double the clock frequency and halve the supply voltage. What happens to dynamic power?
**Formula.** $P=CV^2f$

**Step 1.** *Voltage.* $V\to\dfrac V2$: the square gives $\dfrac14$.

**Step 2.** *Frequency.* $f\to2f$: factor 2.

**Step 3.** $\dfrac14\times2=\dfrac12$.

[[Half of the power]]

**Shortcut.** Do not put in numbers. Write only the factors and multiply them. The voltage counts **twice**, so lowering it saves most.
:::

## What the papers keep asking

1. **Noise margins:** $NM_H=V_{OH}-V_{IH}$, $NM_L=V_{IL}-V_{OL}$.
2. **Fan-out:** divide for the high state and for the low state, take the **smaller**.
3. **Orders.** Learn these four lines:

| Order | |
|---|---|
| Speed, fast to slow | ECL > 74AS > 74S > 74ALS > 74LS > 74 > 74L > old CMOS |
| Static power, small to large | CMOS < 74L < 74LS < 74 < ECL |
| Noise margin, large to small | CMOS > TTL > ECL |
| Fan-out, large to small | CMOS > ECL > TTL > DTL > RTL |

4. **Voltages, high to low:** $V_{OH}>V_{IH}>V_{IL}>V_{OL}$.
5. **Match:** TTL: multiple-emitter transistor. ECL: emitter-coupled pair, never saturates. CMOS: least static power. NMOS and I²L: dense.
6. **Read a circuit:** transistors in series and in parallel.

**Reading the pull-down part of a CMOS or NMOS gate:** in **series** = AND, in **parallel** = OR, and at the end put a bar over everything.

## More solved examples

::: try noise margins
$V_{OH}=4.4$, $V_{OL}=0.1$, $V_{IH}=3.15$, $V_{IL}=1.35$ V. Find both margins and the noise margin of the family.
---
**Step 1.** High: $4.4-3.15=\mathbf{1.25\ V}$.

**Step 2.** Low: $1.35-0.1=\mathbf{1.25\ V}$.

**Step 3.** The family is as good as its weaker side: 1.25 V. TTL has only 0.4 V.
:::

::: try fan-out
$I_{OH}=0.4$ mA, $I_{OL}=8$ mA. Each input takes $I_{IH}=20$ µA and $I_{IL}=0.4$ mA.
---
**Step 1.** *High level, same units.* 0.4 mA = 400 µA. $\dfrac{I_{OH}}{I_{IH}}=\dfrac{400}{20}=20$.

**Step 2.** *Low level.* $\dfrac{I_{OL}}{I_{IL}}=\dfrac8{0.4}=20$.

**Step 3.** *Both must work,* so take the smaller: $\mathbf{20}$.
:::

::: try read a pull-down network
In the NMOS part of a CMOS gate A is in series with the parallel pair B and C. Find the output. How many transistors has the gate? How is the PMOS part built?
---
**Step 1.** Parallel pair: $B+C$. In series with A: $A(B+C)$.

**Step 2.** Bar over it: $Y=\overline{A(B+C)}$.

**Step 3.** Three inputs, each one needs an NMOS and a PMOS: $\mathbf6$ transistors.

**Step 4.** The PMOS part is the mirror: B and C in **series**, and A in parallel with them.
:::

::: try pass transistors
Two NMOS switches share the output Y. The first passes A when B = 1. The second passes $\bar A$ when B = 0. What is Y?
---
$Y=AB+\bar A\bar B$. This is **XNOR**: 1 when both are equal. Only two switches for it, that is why pass transistor logic is liked for XOR and XNOR.
:::

::: try speed-power product
A gate needs 2 mW and has a delay of 9 ns. Another needs 10 mW and 3 ns. Which one is better by the speed-power product?
---
**Step 1.** *Rule.* Speed-power product = power × delay. **Small** is good.

**Step 2.** *First gate.* $2\text{ mW}\times9\text{ ns}=18$ pJ.

**Step 3.** *Second gate.* $10\text{ mW}\times3\text{ ns}=30$ pJ.

**Answer.** The **first** one is better: it needs less energy for each switching.
:::

## Also asked in the exam

**Pseudo-NMOS:** a full NMOS network and only **one PMOS** that is always on. Few transistors, so a high packing density, but it uses static power when the output is low. **TTL** is known by its multiple-emitter transistor.

**Speed-power product** = delay × power, in picojoules. A small value is good.

**Fan-out:** RTL 5, DTL 8, TTL 10, ECL 25, CMOS about 50. **Speed, fast to slow:** PECL and MECL, LS-TTL, old CMOS.

**Levels, high to low:** $V_{OH}>V_{IH}>V_{IL}>V_{OL}$. For TTL: 2.4, 2.0, 0.8, 0.4 V.

**Which device is not used in digital ICs?** The **JFET**. At zero gate voltage it is on, and it needs a voltage of the opposite sign to switch off. **Highest packing density:** NMOS among TTL, ECL, NMOS and CMOS.

::: exam
"Fastest, slowest, lowest power", the reason why ECL and Schottky TTL are fast, order by power, matching special features, and gate numbers: 7400 NAND, 7402 NOR, 7404 NOT, 7408 AND, 7432 OR, 7486 XOR.
:::

::: shortcut
- **Fastest: ECL. Least power: CMOS. Largest fan-out: CMOS. Best noise margin: CMOS (and HTL).**
- **Open TTL input = 1. Open CMOS input = forbidden.**
- **Wired-AND → open collector. Bus → tri-state.**
:::

::: mistake
- **"CMOS is the fastest because it is modern."** In the classic comparison, ECL is.
- **"An open TTL input is 0."** It acts as 1.
- **Taking the larger of the two fan-out values.** Take the smaller.
:::

::: summary
- Fastest: ECL. Lowest static power, best noise margin: CMOS.
- Schottky clamp and ECL avoid saturation.
- $NM_H=V_{OH}-V_{IH}$, $NM_L=V_{IL}-V_{OL}$. TTL: 0.4 V, fan-out 10.
- Totem pole: do not join. Open collector: wired-AND. Tri-state: bus.
- CMOS: $P=CV^2f$; no floating inputs.
:::
