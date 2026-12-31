## The story

::: story The door with a latch
Press a doorbell and it rings only while your finger is there. Now think of a self-locking door: one light push and it stays closed until you do something special to open it.

An ordinary transistor is the doorbell: take away the base current and it stops. The **SCR** is the locking door. A tiny pulse of a few milliamperes at its gate, for some millionths of a second, turns on **thousands of amperes**. Then the gate can go home; the SCR stays on. This small latch, born in 1957, runs electric trains, steel mills and the power lines that cross India at 800,000 volts. The fan regulator on your wall has its cousin inside.
:::

## The SCR

::: define Silicon controlled rectifier
Definition: A silicon controlled rectifier (SCR) is a four-layer, three-junction (PNPN) device with anode, cathode and gate that blocks in both directions until a gate pulse switches it on.
Explanation: Two transistors in one: $I_A=\dfrac{\alpha_2I_G+I_{CO}}{1-(\alpha_1+\alpha_2)}$. It turns on when $\alpha_1+\alpha_2\to1$, and then the gate has **no more control**.
Simple example: A mousetrap: one touch, and it stays closed.
Scientific example: Blocks thousands of volts, on-state drop about 1 to 1.5 V.
:::

::: define Latching and holding current
Definition: The latching current is the smallest anode current that keeps the SCR on immediately after firing, when the gate pulse is removed. The holding current is the smallest anode current below which it turns off.
Explanation: Latching > holding (about 2 to 3 times). Latching belongs to turn-**on**, holding to turn-**off**.
Simple example: More force to lift a door open than to keep it open.
Scientific example: Latching 40 mA, L = 1 H, 100 V: the pulse must last $\dfrac{0.04\times1}{100}=0.4$ ms.
:::

Four layers **P-N-P-N**, three junctions (J1, J2, J3), three terminals: **anode, cathode, gate**. It conducts in one direction only.

{{fig:scr-iv}}

**Two-transistor model:** a PNP and an NPN, each feeding the base of the other. Once started, each keeps the other on.

$$I_A=\frac{\alpha_2I_G+I_{CO}}{1-(\alpha_1+\alpha_2)}$$

When $\alpha_1+\alpha_2\to1$ the current jumps: **on**.

**Three states:**

| State | J1 | J2 | J3 |
|---|---|---|---|
| **Forward blocking** (anode +, no gate) | forward | **reverse** | forward |
| **Forward conducting** | on | on | on; drop 1 to 2 V |
| **Reverse blocking** | **reverse** | forward | **reverse** |

**Two currents to remember:**

- **Latching current $I_L$:** the smallest current needed to *stay on* just after the gate pulse.
- **Holding current $I_H$:** below it the SCR *turns off*.
- $I_L>I_H$ (about 2 to 3 times).

**Turning off (commutation).** The gate cannot do it. The current must fall below $I_H$, and a reverse voltage must stay for longer than the **turn-off time $t_q$**.

- **Natural (line):** the AC supply does it at each zero.
- **Forced:** in DC circuits, a capacitor pushes the current to zero.

## The family

{{fig:thyristors}}

| Device | Ways | Special |
|---|---|---|
| **SCR** | one | highest power |
| **TRIAC** | **both** | gate works with + or −; AC up to medium power: fans, lamps |
| **DIAC** | **both, no gate** | turns on at about ±32 V; triggers the TRIAC |
| **GTO** | one | a **negative** gate pulse turns it off |
| **LASCR** | one | triggered by light; high voltage lines |
| SCS | one | two gates |

**Shockley diode:** four layers, no gate, one way.

**Three rarer ones:** **RCT** (reverse conducting thyristor): SCR with a built-in antiparallel diode. **BCT** (bidirectionally controlled thyristor): two opposite thyristors in one package, each with its own gate. **ETO, MTO** (emitter / MOS turn-off): a GTO with extra MOSFETs for easy turn-off.

## Power transistors

::: define IGBT
Definition: An insulated gate bipolar transistor (IGBT) is a power switch with the insulated gate of a MOSFET at the input and the low conduction loss of a bipolar transistor at the output.
Explanation: Voltage controlled. Faster than a BJT, slower than a MOSFET (up to about 50 kHz).
Simple example: A strong man who listens to a whisper.
Scientific example: MOSFET: low voltage, high frequency. IGBT: above about 600 V, for example in electric trains.
:::

| | Power BJT | Power **MOSFET** | **IGBT** |
|---|---|---|---|
| Control | current | voltage | voltage |
| Carriers | both | majority only | both |
| Speed | slow | **fastest** (100 kHz and more) | middle (~20 kHz) |
| On loss | low | $I^2R_{on}$, high at high voltage | low |
| Heating | **second breakdown**, thermal runaway | positive temperature coefficient: easy in parallel | |
| Use | older | low voltage, SMPS | motors, trains, inverters |

**IGBT = MOSFET at the input + BJT at the output.** Its problem: a "tail" current when turning off.

**Power diodes:** have an n⁻ drift layer for high voltage. General purpose, **fast recovery**, **Schottky** (0.3 V, no stored charge, below ~200 V).

**Order of power:** SCR > GTO > IGBT > BJT > MOSFET. **Order of speed:** the reverse.

## Phase control

::: define Firing angle
Definition: The firing angle is the angle from the moment when the SCR becomes forward biased to the moment when the gate pulse fires it.
Explanation: Half wave: $V_{dc}=\dfrac{V_m}{2\pi}(1+\cos\alpha)$. Full wave, resistive load: $\dfrac{V_m}\pi(1+\cos\alpha)$. The **conduction angle** is $180°-\alpha$.
Simple example: Opening a gate late: fewer people get in.
Scientific example: α = 0: most power. α = 180°: none.
:::

Delay the gate pulse by the **firing angle α** and you choose how much of each half-wave passes.

| Circuit (resistive load) | Average output |
|---|---|
| Half-wave | $\dfrac{V_m}{2\pi}(1+\cos\alpha)$ |
| Full-wave | $\dfrac{V_m}{\pi}(1+\cos\alpha)$ |
| Full converter, continuous current (RL) | $\dfrac{2V_m}{\pi}\cos\alpha$ |

For $\alpha>90°$ the last one becomes negative: **inverter** mode, power goes back.

::: example half-wave control
**Question.** $V_m=325$ V, α = 60°. Find the average output of a half-wave controlled rectifier.

**Step 1.** *Formula.* $V_{dc}=\dfrac{V_m}{2\pi}(1+\cos\alpha)$.

**Step 2.** *The angle.* $\cos60°=0.5$.

**Step 3.** *Put in.* $\dfrac{325}{6.28}\times1.5=51.7\times1.5=\mathbf{77.6\ V}$.
:::

::: check An SCR conducts 10 A. You disconnect the gate. What happens?
**Idea.** The SCR is two transistors that feed each other's base.

**Step 1.** Once on, each keeps the other on. The gate is no longer needed.

**Answer.** **Nothing happens.** It conducts until the anode current falls below the **holding current** $I_H$.

**How to turn it off?** AC: by itself at the zero crossing (natural commutation). DC: by a capacitor that pushes the current back (forced commutation).

**Remember.** SCR: gate turns on only. **GTO**, IGBT, MOSFET: gate turns on and off.
:::

## What the papers keep asking

Power devices came in **every** paper since 2020. The same things return:

| Asked | Remember |
|---|---|
| Structure | SCR: 4 layers, 3 junctions, one way. TRIAC: both ways, with gate. DIAC: both ways, **no** gate |
| Which junction blocks? | Forward (anode +): **J2** blocks. Reverse: **J1 and J3** block |
| Speed, slow to fast | SCR/TRIAC < BJT (Darlington) < IGBT < MOSFET < Schottky |
| Control | BJT: current. MOSFET, IGBT: **voltage** |
| Two-transistor model | switches on when $\alpha_1+\alpha_2\to1$ |
| Converters | average voltage with the firing angle α |
| Ratings | surge current, $I^2t$, dv/dt, di/dt |

**IGBT in one sentence:** the input of a MOSFET with the low on-voltage of a BJT.

## More solved examples

::: try the two-transistor model
$\alpha_1=0.35$, $\alpha_2=0.45$, gate current 10 mA, leakage nearly zero. Find the anode current. What happens if the alphas grow to 0.5 and 0.5?
---
**Step 1.** $I_A=\dfrac{\alpha_2I_G+I_{CO}}{1-(\alpha_1+\alpha_2)}$.

**Step 2.** $I_A=\dfrac{0.45\times10}{1-0.8}=\dfrac{4.5}{0.2}=\mathbf{22.5\ mA}$.

**Step 3.** With a sum of 1 the bottom is zero: the current grows without limit. The SCR **has switched on**, and only the outer circuit limits the current.
:::

::: try average output for three circuits
Mains: 230 V RMS. Firing angle 60°, resistive load. Find the average output of the half-wave circuit and of the full-wave circuit. And find it for a full converter with a large coil.
---
**Step 1.** $V_m=230\sqrt2=325$ V. $\cos60°=0.5$.

**Step 2. Half wave:** $\dfrac{325}{2\pi}(1+0.5)=\mathbf{77.6\ V}$.

**Step 3. Full wave, R load:** twice as much: $\mathbf{155\ V}$.

**Step 4. Full converter, continuous current:** $\dfrac{2\times325}\pi\times0.5=\mathbf{103.5\ V}$. It is less than in step 3, because the coil pulls the voltage negative for a while.
:::

::: try half power with a triac
A 2 kW heater for 230 V is connected through a triac. Which power does it take with α = 90°?
---
**Step 1.** At 90° exactly half of every half wave is cut off.

**Step 2.** The power is the average of $v^2$, and by symmetry the second quarter holds as much as the first. So half is left: $\mathbf{1\ kW}$.

**Trap.** The RMS voltage is not half: it is $230/\sqrt2=163$ V.
:::

::: try surge rating
An SCR has a surge rating of 2000 A for half a cycle at 50 Hz. Find $I^2t$ and the rating for a full cycle.
---
**Step 1.** Half a cycle is 10 ms. For half a sine: $I^2t=\dfrac{I_m^2}2\,t=\dfrac{2000^2}2\times0.01=\mathbf{20{,}000\ A^2s}$.

**Step 2.** The heat $I^2t$ must stay the same. Double the time means the current is divided by $\sqrt2$: $\mathbf{1414\ A}$.

**Use.** The fuse must have a **smaller** $I^2t$ than the SCR.
:::

::: try the highest switching frequency
An SCR needs 4 µs to turn on and 96 µs to turn off. How often can it switch in one second?
---
**Step 1.** *One full cycle* contains one turn-on and one turn-off: $4+96=100$ µs at least.

**Step 2.** *Frequency = 1 ÷ time.* $\dfrac1{100\ \mu s}=\mathbf{10\ kHz}$.

**Shortcut.** 1000 ÷ µs = kHz.
:::

::: try true or false?
(A) A TRIAC can be triggered with a positive or a negative gate pulse. (B) A power MOSFET has a second breakdown problem like a BJT. (C) An SCR in reverse bias has J2 blocking. (D) A DIAC is used to trigger a TRIAC.
---
**A: true.** It works in all four quadrants, though not equally well.

**B: false.** When it gets hot, its resistance rises, so the current spreads by itself.

**C: false.** In reverse J1 and J3 block. J2 is forward biased.

**D: true.** It gives a sharp pulse at about 30 V.

**Answer.** A and D.
:::

## Also asked in the exam

**CoolMOS:** a power MOSFET with a super-junction drift layer. It has a much lower on-resistance at high voltage. **PUT:** a programmable UJT; $V_P=\eta V_{BB}+V_D$, where outside resistors set η.

**Current ratings of an SCR:** average and RMS ratings are for normal repeated work. The **surge** rating is the largest **non-repetitive** half-sine current, allowed only a few times in a fault.

**Surge current:** $I^2t$ stays the same. Half cycle 3000 A gives one cycle $3000/\sqrt2=2121$ A. $I^2t=45000$ A²s at 50 Hz.

**Triac with 90°:** half power. $P=P_0\left(1-\dfrac\alpha\pi+\dfrac{\sin2\alpha}{2\pi}\right)$.

**Three phases:** half wave: $\dfrac{3\sqrt3V_m}{2\pi}\cos\alpha$, full bridge: twice this. Full bridge without freewheeling: displacement factor cos α, power factor $\dfrac3\pi\cos\alpha$.

**One-quadrant converter** (half-controlled or with a freewheeling diode): the voltage is never negative, no regeneration.

**Diac:** two terminals, both directions, conducts *above* the breakover voltage, fires triacs. **ASCR:** asymmetrical. **LASCR:** fired by light.

**Speed, slow to fast:** triac, Darlington, IGBT, Schottky diode. **Highest frequency of an SCR:** $\dfrac{1}{t_{on}+t_{off}}$.

**Dual converter, circulating current:** $\dfrac{2V_m}{\omega L}(1-\cos\alpha_1)$ at its peak.

**Symbols.** *DIAC:* two triangles in opposite directions, **no** gate. *TRIAC:* the same **with** a gate, ends MT1 and MT2. *SCR:* a diode with a gate at the cathode. *LASCR:* an SCR with arrows of light. *ASCR* (asymmetric): one half of the triangle is filled.

**Safe operating area (SOA).** A map in the data sheet, with voltage on one axis and current on the other. The working point of a power transistor must **always** stay inside. Four walls limit it: the largest current, the largest power (heat), **second breakdown** (only in a BJT) and the largest voltage. For short pulses the area is larger, because there is less time to heat up.

**Second breakdown:** the current crowds into one small spot of the BJT. This hot spot takes still more current, and the transistor burns. A MOSFET does not have this problem, because a hot spot there gets more resistance and pushes the current away.

::: exam
Layers and junctions, latching or holding, which device is bidirectional, IGBT = MOSFET + BJT, which junction blocks.
:::

::: shortcut
- **$V_{dc}$ of a full converter (large L):** $0.9V_{rms}\cos\alpha$. Above 90° it is negative: inverter.
- **α = 90°, half wave, R:** half of the value at 0°.
- **Order of frequency:** SCR < GTO < BJT < IGBT < MOSFET. Order of power: the other way round.
:::

::: mistake
- **"Remove the gate signal to turn it off."** No.
- **Holding current larger than latching.** The reverse.
- **"A DIAC has a gate."** It has none.
:::

::: summary
- SCR: PNPN, 3 junctions; J2 blocks forward, J1 and J3 reverse.
- $I_L>I_H$. Off only by current below $I_H$.
- TRIAC both ways; DIAC triggers it; GTO off by the gate.
- MOSFET fastest; IGBT high power and voltage control; SCR most power.
- Half-wave: $\frac{V_m}{2\pi}(1+\cos\alpha)$.
:::
