## The story

::: story The door with a latch
Press a doorbell and it rings only while your finger is there. Now think of a self-locking door: one light push and it stays closed until you do something special to open it.

An ordinary transistor is the doorbell: take away the base current and it stops. The **SCR** is the locking door. A tiny pulse of a few milliamperes at its gate, for some millionths of a second, turns on **thousands of amperes**. Then the gate can go home; the SCR stays on. This small latch, born in 1957, runs electric trains, steel mills and the power lines that cross India at 800,000 volts. The fan regulator on your wall has its cousin inside.
:::

## The SCR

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

Delay the gate pulse by the **firing angle α** and you choose how much of each half-wave passes.

| Circuit (resistive load) | Average output |
|---|---|
| Half-wave | $\dfrac{V_m}{2\pi}(1+\cos\alpha)$ |
| Full-wave | $\dfrac{V_m}{\pi}(1+\cos\alpha)$ |
| Full converter, continuous current (RL) | $\dfrac{2V_m}{\pi}\cos\alpha$ |

For $\alpha>90°$ the last one becomes negative: **inverter** mode, power goes back.

::: example half-wave control
**Question.** $V_m=325$ V, α = 60°. Find the average output of a half-wave controlled rectifier.

$\dfrac{325}{2\pi}(1+0.5)=\mathbf{77.6\ V}$.
:::

::: check An SCR conducts 10 A. You disconnect the gate. What happens?
Nothing. It stays on until the current falls below $I_H$.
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

::: exam
Layers and junctions, latching or holding, which device is bidirectional, IGBT = MOSFET + BJT, which junction blocks.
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
