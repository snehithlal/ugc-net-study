## The story

::: story The water tank on the roof
Think of the water tank on top of your building. Water wants to come down because the tank is high. Open a tap and it flows. A thin pipe gives a slow stream and a wide pipe gives a fast one.

Electricity behaves the same way. The **height of the tank** is voltage. The **flow of water** is current. The **narrow pipe** is resistance. If you hold on to this one picture, half of circuit theory is already yours.
:::

## Charge: the thing that moves

Everything is made of atoms, and atoms contain tiny charged particles. **Electrons** are negative. **Protons** are positive. In a metal some electrons are loose and can wander, so they carry the electricity.

Charge is measured in **coulombs (C)**. One electron has $1.6\times10^{-19}$ C. That is so small that 1 C needs about $6.25\times10^{18}$ electrons.

- Same charges push each other away.
- Opposite charges pull each other.

## Current: how fast charge flows

**Current** is charge passing a point every second:

$$I=\frac{Q}{t}$$

The unit is the **ampere (A)**: 1 A means 1 coulomb every second.

Here is a historical muddle that confuses many people. Scientists chose the direction of current before electrons were known. So **current is drawn from + to −**, while **electrons really move from − to +**. Every formula uses the first one.

::: example charge from current
**Question.** A phone charges at 2 A for 30 minutes. How much charge goes in?

**Step 1.** Change minutes to seconds: $30\times60=1800$ s.

**Step 2.** $Q=It=2\times1800=\mathbf{3600\ C}$.
:::

## Voltage: the push

**Voltage** (potential difference) is the energy given to each coulomb:

$$V=\frac{W}{Q}$$

1 volt = 1 joule per coulomb. Voltage is always **between two points**, like a height difference. We often call one point **ground** and say it is at 0 V.

A bird on a single high-voltage wire is safe for this reason. Both its feet are at nearly the same voltage, so there is no difference to push current through it.

## Resistance and Ohm's law

**Resistance** is how hard it is for current to pass. The unit is the **ohm (Ω)**.

$$V=IR$$

The resistance of a wire depends on its shape and its material:

$$R=\frac{\rho L}{A}$$

A long wire has more resistance. A thick wire has less. $\rho$ is the **resistivity**, which belongs to the material and not to the shape. **Conductivity** is its opposite: $\sigma=1/\rho$.

::: check A wire is stretched to twice its length. What happens to its resistance?
It becomes **4 times** larger. The volume stays the same, so double the length means half the area. $R=\rho(2L)/(A/2)=4R$.
:::

## Power and energy

**Power** is energy used per second, in **watts (W)**:

$$P=VI=I^2R=\frac{V^2}{R}$$

**Energy** is power × time. Your electricity bill counts **units**: 1 unit = 1 kWh = 1000 W for one hour = $3.6\times10^6$ J.

::: example the room heater
**Question.** A heater is marked 1000 W, 250 V. Find its current and resistance.

**Step 1.** *Formula.* $P=VI$, so $I=\dfrac PV$.

**Step 2.** *Put in.* $I=\dfrac{1000}{250}=\mathbf{4\ A}$.

**Step 3.** *Ohm.* $R=\dfrac VI=\dfrac{250}4=\mathbf{62.5\ \Omega}$.
:::

## Series and parallel

**Series** means one single path. The **current is the same** everywhere and the voltage is shared.

$$R=R_1+R_2+\dots$$

**Parallel** means several paths between the same two points. The **voltage is the same** and the current is shared.

$$\frac1R=\frac1{R_1}+\frac1{R_2}+\dots\qquad\text{for two: }R=\frac{R_1R_2}{R_1+R_2}$$

Your home is wired in parallel. Each lamp gets the full voltage, and switching one off does not affect the others.

**Useful shortcut:** $n$ equal resistors of $R$ in parallel give $R/n$. A parallel result is always **smaller than the smallest** resistor.

## Two laws of Kirchhoff

- **Current law (KCL):** current entering a junction = current leaving it. Charge does not pile up.
- **Voltage law (KVL):** go round any closed loop and the voltage rises equal the voltage drops. If you climb a hill and return home, your net climb is zero.

::: example voltage divider
**Question.** 12 V feeds 4 Ω and 8 Ω in series. What is the voltage across the 8 Ω?

**Step 1.** *In series the resistances add.* $4+8=12$ Ω.

**Step 2.** *Current.* $I=\dfrac{12\text{ V}}{12\ \Omega}=1$ A. It is the same in both.

**Step 3.** *Voltage on the 8 Ω.* $V=IR=1\times8=\mathbf{8\ V}$.

**Check.** The 4 Ω gets 4 V, and $4+8=12$ V. Right.

**The short way (voltage divider):** $V=12\times\dfrac8{4+8}=8$ V. The larger resistor always takes the larger share. You will meet it in almost every topic.
:::

::: check Which is brighter in series, a 100 W bulb or a 60 W bulb of the same voltage rating?
The **60 W** bulb. It has the larger resistance ($R=V^2/P$). In series the current is the same, so $I^2R$ is larger for it. At home, in parallel, the 100 W bulb wins.
:::

::: exam
UGC NET rarely asks these directly. It hides them inside bigger questions. Divider, parallel resistance and $P=I^2R$ appear in network theorems, op-amps, biasing and bridges.
:::

::: mistake
- **Mixing units.** Change mA to A and kΩ to Ω first. A handy pair: V ÷ kΩ gives mA.
- **Adding parallel resistors directly.** Add $1/R$, then turn it upside down.
- **"The battery always gives the same current."** It gives the same voltage. The circuit decides the current.
:::

::: summary
- $I=Q/t$, $V=W/Q$, $V=IR$.
- $R=\rho L/A$ and $\sigma=1/\rho$.
- $P=VI=I^2R=V^2/R$. One unit = 1 kWh = $3.6\times10^6$ J.
- Series: same current, resistances add. Parallel: same voltage, $1/R$ adds.
- KCL is about junctions. KVL is about loops.
- Divider: $V_2=V\,R_2/(R_1+R_2)$.
:::
