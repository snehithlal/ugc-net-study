## The story

::: story The water tank on the roof
Think of the water tank on top of your building. Water wants to come down because the tank is high. Open a tap and it flows. A thin pipe gives a slow stream and a wide pipe gives a fast one.

Electricity behaves the same way. The **height of the tank** is voltage. The **flow of water** is current. The **narrow pipe** is resistance. If you hold on to this one picture, half of circuit theory is already yours.
:::

## Charge: the thing that moves

::: define Electric charge
Definition: Electric charge is the basic property of matter that makes it feel a force in an electric or magnetic field. Its SI unit is the coulomb (C).
Explanation: Charge is **quantised**: it comes only in whole multiples of the charge of one electron, $q=ne$ with $e=1.6\times10^{-19}$ C. It is also **conserved**: it can move, but it is never made or destroyed.
Simple example: Rub a comb on dry hair and it picks up bits of paper. Electrons moved from one to the other, so both became charged.
Scientific example: How many electrons make 1 C? $n=\dfrac{1}{1.6\times10^{-19}}=6.25\times10^{18}$.
:::

Everything is made of atoms, and atoms contain tiny charged particles. **Electrons** are negative. **Protons** are positive. In a metal some electrons are loose and can wander, so they carry the electricity.

Charge is measured in **coulombs (C)**. One electron has $1.6\times10^{-19}$ C. That is so small that 1 C needs about $6.25\times10^{18}$ electrons.

- Same charges push each other away.
- Opposite charges pull each other.

## Current: how fast charge flows

::: define Electric current
Definition: Electric current is the rate of flow of electric charge through a cross-section of a conductor. Its SI unit is the ampere (A): 1 ampere is 1 coulomb in each second.
Explanation: In symbols $I=\dfrac Qt$, or for a changing current $I=\dfrac{dQ}{dt}$. In a metal the moving charges are electrons.
Simple example: Stand at a gate and count the people who pass in one second. Current counts the coulombs that pass in one second.
Scientific example: If 10 C pass through a wire in 5 s, then $I=\dfrac{10}5=2$ A. That is $1.25\times10^{19}$ electrons in each second.
:::

Here is a historical muddle that confuses many people. Scientists chose the direction of current before electrons were known. So **current is drawn from + to −**, while **electrons really move from − to +**. Every formula uses the first one.

::: example charge from current
**Question.** A phone charges at 2 A for 30 minutes. How much charge goes in?

**Step 1.** Change minutes to seconds: $30\times60=1800$ s.

**Step 2.** $Q=It=2\times1800=\mathbf{3600\ C}$.
:::

## Voltage: the push

::: define Potential difference (voltage)
Definition: The potential difference (voltage) between two points is the work done to move one unit of positive charge from one point to the other. Its SI unit is the volt (V): 1 volt is 1 joule per coulomb.
Explanation: In symbols $V=\dfrac WQ$. Work is needed because the electric field pushes on the charge. The word **difference** matters: a voltage always belongs to **two** points. Current flows only if there is a potential difference between them.
Simple example: Water flows between two tanks only if one is higher. The difference of height is like the difference of potential.
Scientific example: A 12 V battery gives each coulomb 12 J. If 3 C pass, the work is $W=VQ=12\times3=36$ J.
Scientific example: A bird sits with both feet on one wire of 11,000 V. The few centimetres of wire between its feet have almost no resistance, so the potential difference between the feet is nearly zero, and almost no current flows through the bird. If it touched a second wire, the full 11,000 V would act on it.
:::

In a circuit we often call one point **ground** and say it is at 0 V. "This point has 5 V" then means: 5 V more than ground.

## Resistance and Ohm's law

::: define Resistance
Definition: Resistance is the opposition that a material offers to the flow of electric current. It is measured as the ratio of the potential difference across a conductor to the current through it. Its SI unit is the ohm (Ω): 1 ohm is 1 volt per ampere.
Explanation: In symbols $R=\dfrac VI$. The free electrons collide with the vibrating atoms of the material and lose energy, which becomes heat. In a metal the atoms vibrate more when it is hot, so its resistance grows with temperature.
Simple example: Walking through an empty corridor is easy. Through a crowd you bump into people and become slow.
Scientific example: A bulb takes 0.5 A at 230 V. Its resistance is $R=\dfrac{230}{0.5}=460$ Ω.
:::

::: define Ohm's law
Definition: Ohm's law: at constant temperature and other physical conditions, the current through a conductor is directly proportional to the potential difference across its ends.
Explanation: From $V\propto I$ we get $V=IR$, where the constant $R$ is the resistance. The graph of $V$ against $I$ is a straight line through zero. Materials that obey it are **ohmic** (metals). A diode, a transistor and a filament bulb that heats up are **non-ohmic**: their graph is curved.
Simple example: Push twice as hard, and the trolley moves twice as fast, as long as the floor stays the same. "The floor stays the same" is the constant temperature.
Scientific example: A wire carries 2 A at 10 V, so $R=\dfrac{10}2=5$ Ω. At 20 V, with the same temperature, the current is $\dfrac{20}5=4$ A: double voltage, double current.
:::

::: define Resistivity
Definition: Resistivity is the resistance of a piece of material of unit length and unit cross-sectional area. It is a property of the material itself. Its SI unit is the ohm-metre (Ω·m).
Explanation: From $R=\dfrac{\rho L}A$ we get $\rho=\dfrac{RA}L$. Resistance changes with length and thickness; resistivity does not. **Conductivity** is $\sigma=\dfrac1\rho$.
Simple example: Honey is thicker than water, whatever spoon you use. That belongs to the honey, not to the spoon.
Scientific example: Copper has $1.7\times10^{-8}$ Ω·m. A copper wire of 10 m and 1 mm² has $R=\dfrac{1.7\times10^{-8}\times10}{10^{-6}}=0.17$ Ω.
:::

The resistance of a wire depends on its shape and its material:

$$R=\frac{\rho L}{A}$$

A long wire has more resistance. A thick wire has less.

::: check A wire is stretched to twice its length. What happens to its resistance?
**1. The formula.** The resistance of a wire is

$$R=\frac{\rho L}{A}$$

A longer wire has more resistance. A thicker wire has less.

**2. What happens to the length?** It is doubled: $L'=2L$.

**3. What happens to the area?** The wire is only stretched. No copper is added, so the **volume stays the same**:

$$LA=L'A'$$

$$LA=2L\times A'$$

Cancel $L$ on both sides:

$$A'=\frac A2$$

The wire becomes half as thick in area.

**4. The new resistance.**

$$R'=\frac{\rho L'}{A'}=\frac{\rho(2L)}{A/2}$$

Dividing by a half means multiplying by 2:

$$R'=\frac{4\rho L}{A}=4R$$

[[The resistance becomes 4 times]]

**5. An easy way to remember.**

| Change | Resistance |
|---|---|
| Length becomes 2L | doubles |
| Area becomes A/2 | doubles again |
| Both together | 4R |

**6. Shortcut for the exam.** Stretched to $n$ times its length: $R'=n^2R$. Three times as long: 9R. If the **radius** becomes half, the area is a quarter and the length four times: $R'=16R$.
:::

## Power and energy

::: define Electric power
Definition: Electric power is the rate at which electrical energy is used or converted into another form. Its SI unit is the watt (W): 1 watt is 1 joule per second.
Explanation: In symbols $P=\dfrac Wt$. With $W=VQ$ and $I=Q/t$ this becomes $P=VI$.
Simple example: Two people carry the same bags upstairs. The quicker one has more power, although the work is the same.
Scientific example: A motor takes 5 A at 230 V: $P=230\times5=1150$ W.
:::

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

::: define Series and parallel connection
Definition: Elements are in series if the same current flows through each of them. They are in parallel if the same potential difference acts across each of them.
Explanation: In series there is no junction between the elements, so the charge has only one way. In parallel both ends of the elements are joined to the same two nodes.
Simple example: One narrow road with two toll gates: every car passes both (series). Two gates side by side: each car takes one (parallel).
Scientific example: 6 Ω and 3 Ω: in series $6+3=9$ Ω, in parallel $\dfrac{6\times3}{6+3}=2$ Ω.
:::

**Series** means one single path. The **current is the same** everywhere and the voltage is shared.

$$R=R_1+R_2+\dots$$

**Parallel** means several paths between the same two points. The **voltage is the same** and the current is shared.

$$\frac1R=\frac1{R_1}+\frac1{R_2}+\dots\qquad\text{for two: }R=\frac{R_1R_2}{R_1+R_2}$$

Your home is wired in parallel. Each lamp gets the full voltage, and switching one off does not affect the others.

**Useful shortcut:** $n$ equal resistors of $R$ in parallel give $R/n$. A parallel result is always **smaller than the smallest** resistor.

## Two laws of Kirchhoff

::: define Kirchhoff's current law
Definition: Kirchhoff's current law (KCL): the algebraic sum of all currents meeting at a node is zero at every instant.
Explanation: It is the **conservation of charge**: a node cannot store charge, so what enters must leave.
Simple example: At a road junction without parking, as many cars leave as arrive.
Scientific example: 5 A enter a node and 2 A leave through one branch. The other branch must carry $5-2=3$ A.
:::

::: define Kirchhoff's voltage law
Definition: Kirchhoff's voltage law (KVL): the algebraic sum of all voltages around any closed loop is zero at every instant.
Explanation: It is the **conservation of energy**: a charge that returns to its starting point has the same energy as before.
Simple example: Walk up and down the hills and come home: in total you climbed zero.
Scientific example: A 9 V battery feeds two resistors. If one has 4 V, the other must have $9-4=5$ V.
:::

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
**1. The formula.** The marking tells the resistance of each bulb: $R=\dfrac{V^2}P$. The same $V$ and a smaller $P$ mean a **larger** $R$.

**2. Numbers for 230 V.**

$$R_{100}=\frac{230^2}{100}=529\ \Omega$$

$$R_{60}=\frac{230^2}{60}=882\ \Omega$$

**3. In series** the current is the same in both. So use $P=I^2R$: the larger $R$ takes more power.

[[In series the 60 W bulb is brighter]]

**4. In parallel** (your home) the voltage is the same. So use $P=\dfrac{V^2}R$: the smaller $R$ takes more. There the 100 W bulb is brighter.

**5. Shortcut.** Same **current** → use $I^2R$. Same **voltage** → use $V^2/R$. In series the "weak" bulb wins.
:::

::: exam
UGC NET rarely asks these directly. It hides them inside bigger questions. Divider, parallel resistance and $P=I^2R$ appear in network theorems, op-amps, biasing and bridges.
:::

::: shortcut
- **Ratio, not numbers.** $R\propto\dfrac LA$. Length ×3 and area ×2: $R\times\dfrac32$. You need no real values.
- **mA and kΩ.** V ÷ kΩ = mA. 10 V on 2 kΩ: 5 mA at once.
- **Two equal in parallel: half.** Three equal: a third. The result is always smaller than the smallest.
- **Voltage ×2 → power ×4** with the same $R$, because $P=\dfrac{V^2}R$. A 100 W, 230 V lamp at 115 V takes only 25 W.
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
