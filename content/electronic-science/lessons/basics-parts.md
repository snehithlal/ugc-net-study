## The story

::: story Five workers in one small factory
Open an old radio and you will see a small crowd of parts. Think of them as workers. The **resistor** is the strict one who limits everybody. The **capacitor** is the water pot, filling and emptying. The **inductor** is the heavy flywheel that hates any sudden change. The **diode** is the gatekeeper who lets people pass one way only. The **transistor** is the clever one: a small touch on its handle controls a big flow.

Every circuit in this syllabus, even a computer chip, is made by these five working together.
:::

## Resistor: the limiter

::: define Resistor
Definition: A resistor is a passive two-terminal component with a fixed resistance. It limits the current and converts electrical energy into heat.
Explanation: It obeys $V=IR$ and uses the power $P=I^2R$. It cannot store energy.
Simple example: A half-closed tap limits the water.
Scientific example: 100 Ω at 5 V: $I=\dfrac5{100}=50$ mA and $P=5\times0.05=0.25$ W. So a ¼ W resistor is just enough.
:::

It turns electrical energy into heat. $V=IR$ holds at every moment. A resistor **stores nothing**, so it has no memory.

## Capacitor: the store of charge

::: define Capacitance
Definition: Capacitance is the ability of a system of conductors to store electric charge. It is the ratio of the stored charge to the potential difference between the conductors. Its SI unit is the farad (F): 1 farad is 1 coulomb per volt.
Explanation: In symbols $C=\dfrac QV$. For two plates $C=\dfrac{\varepsilon A}d$: large plates, close together, store more. The energy sits in the **electric field**.
Simple example: A wide vessel holds more water for the same height.
Scientific example: 10 µF at 5 V stores $Q=CV=10\times10^{-6}\times5=50$ µC.
:::

Put two metal plates close together with an insulator between them. That is a capacitor.

$$Q=CV\qquad C=\frac{\varepsilon A}{d}$$

- Bigger plates or a smaller gap mean more capacitance.
- The unit is the **farad (F)**. Real parts are µF, nF or pF.
- The energy is in the **electric field**: $E=\frac12CV^2$.

The current depends on how fast the voltage changes:

$$i=C\frac{dv}{dt}$$

This gives two facts that are used everywhere:

1. **Steady DC does not pass.** When the voltage stops changing, the current is zero. The capacitor is an **open circuit** for DC.
2. **The voltage across it cannot jump.** A sudden jump would need infinite current.

## Inductor: the flywheel

::: define Inductance
Definition: Inductance is the property of a conductor by which a change of the current through it induces a voltage that opposes this change. Its SI unit is the henry (H).
Explanation: In symbols $v=L\,\dfrac{di}{dt}$. The energy $\frac12LI^2$ sits in the **magnetic field**. The current through an inductor cannot jump.
Simple example: A heavy wheel is hard to start and hard to stop.
Scientific example: The current through 10 mH rises by 2 A in 1 ms: $v=0.01\times\dfrac2{0.001}=20$ V.
:::

Wind a wire into a coil. Current in it makes a magnetic field, and the field fights any change of the current.

$$v=L\frac{di}{dt}\qquad E=\tfrac12LI^2$$

- The unit is the **henry (H)**.
- For steady DC it is just a wire: a **short circuit**.
- **The current through it cannot jump.** That is why you see a spark when you switch off a motor. The coil tries to keep its current going.

| | Capacitor | Inductor |
|---|---|---|
| Stores energy in | electric field | magnetic field |
| Energy | $\frac12CV^2$ | $\frac12LI^2$ |
| Cannot jump | voltage | current |
| For DC, finally | open | short |
| For very high frequency | short | open |
| Series | $\frac1C=\frac1{C_1}+\frac1{C_2}$ | $L_1+L_2$ |
| Parallel | $C_1+C_2$ | $\frac1L=\frac1{L_1}+\frac1{L_2}$ |

Notice that inductors add like resistors, and capacitors do the opposite.

::: check A capacitor and a bulb are in series with a battery. What do you see?
**Idea.** The voltage of a capacitor cannot jump. Current flows only while the voltage changes: $i=C\,\dfrac{dv}{dt}$.

**Step 1.** *At the first moment* the capacitor is empty: 0 V. It acts like a **short circuit**. The whole battery voltage is on the bulb: a flash.

**Step 2.** *Meanwhile* the capacitor fills. Its voltage rises, the current falls.

**Step 3.** *After about $5RC$* the capacitor has the full battery voltage. $\dfrac{dv}{dt}=0$, so $i=0$: **open circuit**.

**Answer.** A short flash, then darkness.

**Shortcut.**

| Part | at the first moment | after a long time (DC) |
|---|---|---|
| Capacitor (empty) | short | open |
| Coil (without current) | open | short |
:::

::: example energy in a camera flash
**Question.** A 100 µF capacitor is charged to 300 V. Find its energy.

**Step 1.** *Formula.* Energy in a capacitor: $E=\frac12CV^2$.

**Step 2.** *Units first.* 100 µF = $100\times10^{-6}$ F = $10^{-4}$ F.

**Step 3.** *Square the voltage.* $300^2=90000$.

**Step 4.** *Put in.* $E=\frac12\times10^{-4}\times90000=\mathbf{4.5\ J}$.

**What does it mean?** The flash gives this energy away in 1 ms = 0.001 s. Power = energy ÷ time = $4.5\div0.001=4500$ W. That is how a small battery makes a big flash.
:::

## Time constant: how long filling takes

::: define Time constant
Definition: The time constant is the time in which the response of a first-order circuit reaches 63.2% of its total change.
Explanation: For RC circuits $\tau=RC$, for RL circuits $\tau=\dfrac LR$. After $5\tau$ the change is practically complete (99.3%).
Simple example: A cup of tea cools quickly at first and slowly later.
Scientific example: 1 kΩ and 1 µF: $\tau=10^3\times10^{-6}=1$ ms. The capacitor is full after about 5 ms.
:::

Fill a capacitor through a resistor. The voltage rises fast at first and then slowly:

$$v=V(1-e^{-t/RC})$$

$\tau=RC$ is the **time constant**. After $1\tau$ it is 63% full. After $5\tau$ it is more than 99% full. For a coil, $\tau=L/R$.

{{fig:rc-charge}}

## Diode: one-way gate

::: define Diode
Definition: A diode is a two-terminal semiconductor device that conducts current easily in one direction and blocks it in the other.
Explanation: It is a PN junction. A forward voltage lowers the barrier, a reverse voltage raises it. It is **non-ohmic**.
Simple example: A valve in a bicycle tube lets air in, but not out.
Scientific example: A silicon diode with 5 V and 1 kΩ in series: about 0.7 V stay on the diode, so $I=\dfrac{5-0.7}{1000}=4.3$ mA.
:::

A diode conducts when its P side is more positive than its N side by about **0.7 V** (silicon) or **0.3 V** (germanium). In the other direction it blocks. It is used to change AC into DC. You will study it fully in Unit 1.

## Transistor: a small signal controls a big one

::: define Transistor
Definition: A transistor is a semiconductor device with at least three terminals in which a small signal at one terminal controls a larger current between the other two.
Explanation: In a **BJT** the base **current** controls the collector current: $I_C=\beta I_B$. In a **FET** the gate **voltage** controls the drain current.
Simple example: A small turn of the tap controls a strong flow of water.
Scientific example: β = 100 and $I_B=20$ µA: $I_C=100\times20\ \mu A=2$ mA.
:::

A tap needs only a gentle turn to control a strong flow. A transistor is that tap.

- **BJT:** a small **base current** controls a larger **collector current**: $I_C=\beta I_B$. It is a *current-controlled* device.
- **MOSFET:** a **gate voltage** controls the current. The gate takes almost no current. It is a *voltage-controlled* device.

A transistor does two jobs. As a **switch** it is fully on or fully off, as in computers. As an **amplifier** it is partly on and copies a small signal into a bigger one.

::: example base current
**Question.** A transistor has $\beta=100$ and $I_C=5$ mA. Find $I_B$ and $I_E$.

**Step 1.** *Formula.* $I_C=\beta I_B$, so $I_B=\dfrac{I_C}\beta$.

**Step 2.** *Put in.* $I_B=\dfrac5{100}=0.05$ mA.

**Step 3.** *Change the unit.* 1 mA = 1000 µA, so $0.05\times1000=\mathbf{50\ \mu A}$.

**Step 4.** *The emitter carries both.* $I_E=I_C+I_B=5+0.05=\mathbf{5.05\ mA}$.
:::

::: exam
The facts "capacitor voltage cannot jump" and "inductor current cannot jump" are the key to every transient question. Series and parallel capacitors also appear inside bridge, filter and MOS questions.
:::

::: shortcut
- **Capacitors go opposite to resistors.** Parallel: add. Series: $\dfrac{C_1C_2}{C_1+C_2}$. Coils go like resistors.
- **What cannot jump?** Capacitor: voltage. Coil: current.
- **RC in kΩ and µF gives ms.** 10 kΩ × 2 µF = 20 ms.
- **5τ = finished.** After 1τ: 63%, 2τ: 86%, 3τ: 95%, 5τ: 99.3%.
:::

::: mistake
- **Adding capacitors like resistors.** In series they become smaller, not larger.
- **"A capacitor passes current through its insulator."** Charge gathers on one plate and leaves the other. Nothing crosses the gap.
- **Forgetting to square** the voltage in $\frac12CV^2$. Twice the voltage is four times the energy.
:::

::: summary
- $Q=CV$, $C=\varepsilon A/d$, $i=C\,dv/dt$, $E=\frac12CV^2$.
- $v=L\,di/dt$, $E=\frac12LI^2$.
- DC: capacitor open, inductor short.
- $\tau=RC$ or $L/R$; 63% after one, over 99% after five.
- Diode drop: 0.7 V silicon, 0.3 V germanium.
- BJT is current controlled, MOSFET is voltage controlled.
:::
