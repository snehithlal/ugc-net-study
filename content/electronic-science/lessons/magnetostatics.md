## The story

::: story The lecture that joined two worlds
In April 1820 the Danish teacher Hans Christian Ørsted was giving an evening lecture. He switched on a current in a wire. A compass lying nearby **moved**. For the first time someone saw that electricity and magnetism are related.

Eleven years later Michael Faraday, who had never studied at a university, asked the opposite question: if electricity makes magnetism, can magnetism make electricity? He pushed a magnet into a coil, and the needle jumped, **but only while the magnet was moving**. Every power station in the world today works by that jump.
:::

## The quantities

::: define Magnetic flux density
Definition: The magnetic flux density B is the force on a conductor of unit length that carries unit current at right angles to the field. Its unit is the tesla (Wb/m²).
Explanation: $\vec B=\mu\vec H$, with $H$ the **field intensity** in A/m. Because no single magnetic pole exists, $\nabla\cdot\vec B=0$.
Simple example: How dense the lines of iron powder lie.
Scientific example: Earth about 50 µT, a loudspeaker magnet 1 T, an MRI scanner 1.5 to 3 T.
:::

- **H** (A/m): magnetic field strength, made by currents.
- **B** (tesla = Wb/m²): flux density. $\vec B=\mu\vec H$, $\mu=\mu_r\mu_0$, $\mu_0=4\pi\times10^{-7}$ H/m.
- **Flux** $\phi=\int\vec B\cdot d\vec s$ (weber).

**No single magnetic poles exist.** Cut a magnet and you get two magnets. So the lines of B are always closed loops:

$$\oint\vec B\cdot d\vec s=0\qquad\nabla\cdot\vec B=0$$

## Biot-Savart law

::: define Biot-Savart law
Definition: Biot-Savart law: the magnetic field intensity produced by a small current element is proportional to the current, the length of the element and the sine of the angle to the point, and inversely proportional to the square of the distance.
Explanation: $d\vec H=\dfrac{I\,d\vec l\times\hat a_R}{4\pi R^2}$. Long wire $\dfrac I{2\pi r}$, centre of a loop $\dfrac I{2a}$.
Simple example: Many small lamps along a wire together light one point.
Scientific example: Loop of radius 10 cm with 2 A: $H=\dfrac2{0.2}=10$ A/m.
:::

A small piece of current gives a small field:

$$d\vec H=\frac{I\,d\vec l\times\hat R}{4\pi R^2}$$

It is like Coulomb's law ($1/R^2$), but the direction is perpendicular to both current and distance. **Right-hand rule:** thumb along the current, fingers curl along H.

## Ampere's law

::: define Ampere's circuital law
Definition: Ampere's circuital law: the line integral of the magnetic field intensity around any closed path is equal to the current enclosed by that path.
Explanation: $\oint\vec H\cdot d\vec l=I_{enc}$, or $\nabla\times\vec H=\vec J$. Long solenoid: $H=nI$. Toroid: $H=\dfrac{NI}{2\pi r}$.
Simple example: A round trip about a tree tells you that the tree is inside.
Scientific example: Solenoid with 1000 turns per metre and 2 A: $H=2000$ A/m.
:::

$$\oint\vec H\cdot d\vec l=I_{enclosed}\qquad\nabla\times\vec H=\vec J$$

It is the partner of Gauss's law: easy when there is symmetry.

| Current | Field |
|---|---|
| **Long straight wire** | $H=\dfrac I{2\pi r}$ |
| Inside a solid wire (radius $a$) | $H=\dfrac{Ir}{2\pi a^2}$ (grows with $r$) |
| **Centre of a circular loop** | $H=\dfrac I{2a}$ |
| **Long solenoid** | $H=nI$ ($n$ turns per metre) |
| Toroid | $H=\dfrac{NI}{2\pi r}$ |
| Infinite current sheet | $H=\dfrac K2$ |
| Coaxial cable, outside | 0 |

{{fig:wire-field}}

::: example field of a wire
**Question.** 10 A flows in a long wire. Find H and B at 5 cm.

**Step 1.** *Formula.* $H=\dfrac I{2\pi r}$.

**Step 2.** *Units first.* 5 cm = 0.05 m.

**Step 3.** *Put in.* $H=\dfrac{10}{2\pi\times0.05}=\dfrac{10}{0.314}=\mathbf{31.8\ A/m}$.

**Step 4.** *From H to B.* $B=\mu_0H=4\pi\times10^{-7}\times31.8=4\times10^{-5}$ T $=\mathbf{40\ \mu T}$.

**Compare.** About as strong as the field of the earth.
:::

## Forces

- On a moving charge: $\vec F=Q(\vec E+\vec v\times\vec B)$ (**Lorentz**). The magnetic part does **no work**, because it is perpendicular to the motion.
- On a wire: $F=BIL\sin\theta$.
- Between two parallel wires: $\dfrac FL=\dfrac{\mu_0I_1I_2}{2\pi d}$. **Same direction: attract. Opposite: repel.**
- Torque on a loop: $T=BIAN\sin\theta$. This is a motor.

**Vector potential:** because $\nabla\cdot\vec B=0$, we can write $\vec B=\nabla\times\vec A$. It is used for antennas.

## Magnetic materials

::: define Magnetic materials
Definition: Diamagnetic materials are weakly repelled by a magnetic field, paramagnetic materials weakly attracted, and ferromagnetic materials strongly attracted. Ferromagnetic materials can stay magnetised.
Explanation: $\mu_r$ slightly below 1 (copper), slightly above 1 (aluminium), much above 1 (iron). Above the **Curie temperature** a ferromagnet becomes paramagnetic.
Simple example: People who step back a little, nod, or run to you.
Scientific example: Iron: Curie temperature 770 °C. The area of the **hysteresis loop** is the energy lost in each cycle.
:::

| Type | $\mu_r$ | Example |
|---|---|---|
| Diamagnetic | slightly below 1 | copper, water, bismuth |
| Paramagnetic | slightly above 1 | aluminium, platinum |
| **Ferromagnetic** | very large | iron, cobalt, nickel |

Ferromagnets show **hysteresis**: B lags behind H. Area of the loop = energy lost in each cycle. *Soft* iron (thin loop) for transformers; *hard* steel (fat loop) for permanent magnets. Above the **Curie temperature** they lose ferromagnetism (iron: 770 °C).

Boundary: **normal B** and **tangential H** (no surface current) are continuous.

## Induction: Faraday and Lenz

::: define Faraday's law and Lenz's law
Definition: Faraday's law: the induced electromotive force in a circuit is equal to the rate of change of the magnetic flux linked with it. Lenz's law: the induced current flows in the direction that opposes the change which causes it.
Explanation: $e=-N\,\dfrac{d\phi}{dt}$. The minus sign is Lenz's law, and it follows from the conservation of energy. **Transformer** EMF: B changes. **Motional** EMF $Blv$: the conductor moves.
Simple example: Push a door, and somebody inside pushes back.
Scientific example: 100 turns, flux falls by 2 mWb in 10 ms: $100\times0.2=20$ V.
:::

$$e=-N\frac{d\phi}{dt}\qquad\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$$

**Lenz's law:** the induced current **opposes the change** that made it. That is the minus sign, and it is only conservation of energy.

- **Transformer EMF:** B changes. **Motional EMF:** the wire moves, $e=Blv$.

**Inductance:** $L=\dfrac{N\phi}I$. Solenoid: $L=\dfrac{\mu N^2A}l$. **Mutual:** $M=k\sqrt{L_1L_2}$, $0\le k\le1$.

Series coils: $L_1+L_2\pm2M$. **Energy:** $\frac12LI^2$, density $\frac12\mu H^2=\dfrac{B^2}{2\mu}$.

::: example induced voltage
**Question.** The flux in a 100-turn coil falls from 5 mWb to 1 mWb in 20 ms. Find the voltage.

**Step 1.** *Formula (Faraday).* $e=N\,\dfrac{\Delta\phi}{\Delta t}$.

**Step 2.** *Change of the flux.* $5-1=4$ mWb $=4\times10^{-3}$ Wb.

**Step 3.** *Time.* 20 ms $=20\times10^{-3}$ s.

**Step 4.** *Put in.* $e=100\times\dfrac{4\times10^{-3}}{20\times10^{-3}}=100\times0.2=\mathbf{20\ V}$.
:::

::: check Drop a strong magnet through a copper pipe. It falls slowly, although copper is not magnetic. Why?
**Step 1.** The falling magnet changes the flux through each ring of the pipe.

**Step 2.** Faraday: $e=-\dfrac{d\phi}{dt}$. A voltage appears, and copper conducts well: large **eddy currents** flow.

**Step 3.** Lenz: their magnetic field works **against** the motion.

**Answer.** The magnet is braked. It falls slowly at a steady speed, and the lost energy heats the pipe.

**Remember.** The same effect brakes trains and damps the pointer of a PMMC meter. A slit along the pipe weakens it. In transformers it is unwanted, so the core is **laminated**.
:::

## The method, slowly

1. **Straight wire, coil or loop?** The three formulas are $\dfrac I{2\pi r}$, $\dfrac{NI}l$ and $\dfrac I{2a}$. All give H in A/m.
2. **From H to B:** multiply by $\mu=\mu_0\mu_r$, with $\mu_0=4\pi\times10^{-7}$.
3. **Direction:** right hand. For a wire: thumb = current, fingers = field. For a coil: fingers = current, thumb = field.
4. **Force on a wire:** $F=BIL\sin\theta$. If wire and field are parallel, there is no force.
5. **Induced voltage:** how fast does the flux change? Times the turns. The direction always works **against** the change (Lenz).

## More solved examples

::: try the centre of a loop
A loop of radius 10 cm carries 5 A. Find H and B in the middle.
---
**Step 1.** $H=\dfrac I{2a}=\dfrac5{2\times0.1}=\mathbf{25\ A/m}$.

**Step 2.** $B=\mu_0H=4\pi\times10^{-7}\times25=\mathbf{31.4\ \mu T}$.

For comparison: the field of the earth is about 30 to 60 µT.
:::

::: try a long coil
500 turns on 25 cm, 2 A. Find H and B. What does an iron core with $\mu_r=1000$ change?
---
**Step 1.** $H=\dfrac{NI}l=\dfrac{500\times2}{0.25}=\mathbf{4000\ A/m}$.

**Step 2.** Air: $B=4\pi\times10^{-7}\times4000=\mathbf{5.03\ mT}$.

**Step 3.** With iron the formula gives 5 T. Real iron cannot do this: it **saturates** at about 1.5 to 2 T. H stays 4000 A/m.
:::

::: try a rod that moves
A 40 cm rod moves with 10 m/s across a field of 0.5 T. The circuit has 4 Ω. Find the voltage, the current, and the force you need.
---
**Step 1.** $e=Blv=0.5\times0.4\times10=\mathbf{2\ V}$.

**Step 2.** $I=2/4=\mathbf{0.5\ A}$.

**Step 3.** $F=BIl=0.5\times0.5\times0.4=\mathbf{0.1\ N}$, against the movement (Lenz).

**Check with energy.** You give $Fv=0.1\times10=1$ W. The resistor takes $I^2R=0.25\times4=1$ W. Exactly equal.
:::

::: try an electron in a field
An electron with $10^6$ m/s enters a field of 1 mT at a right angle. Find the radius of its circle.
---
**Step 1.** The magnetic force keeps it on the circle: $qvB=\dfrac{mv^2}r$.

**Step 2.** $r=\dfrac{mv}{qB}=\dfrac{9.11\times10^{-31}\times10^6}{1.6\times10^{-19}\times10^{-3}}=\mathbf{5.7\ mm}$.

**Remember.** The magnetic force turns a charge but never makes it faster. It does no work.
:::

## Also asked in the exam

**Conductivity from low to high:** sea water (about 4 S/m), graphite, bronze (about $10^7$), tungsten ($1.8\times10^7$), then copper and silver.

**Magnetic and electric circuit:** Ni is like V, flux like current, reluctance Ni/φ like resistance, μ like conductivity.

::: exam
Field of a wire and a solenoid, $\nabla\cdot B=0$ and its meaning, Lenz's law, force between parallel wires.
:::

::: shortcut
- **Wires with currents in the same direction attract**, opposite repel.
- **Force on a moving charge:** $qvB\sin\theta$, never does work. Circle: $r=\dfrac{mv}{qB}$.
- **L ∝ N².** Twice the turns: four times L.
:::

::: mistake
- **"Same currents repel."** Like charges repel, but parallel currents **attract**.
- **"A steady flux induces a voltage."** Only a changing one does.
- **Mixing B and H units.** H: A/m. B: tesla.
:::

::: summary
- Wire $H=I/2\pi r$; loop $I/2a$; solenoid $nI$.
- $\nabla\cdot B=0$ (no poles), $\nabla\times H=J$.
- $F=BIL$; parallel currents attract.
- $e=-N\,d\phi/dt$; Lenz opposes the change; $e=Blv$.
- $L=\mu N^2A/l$, $M=k\sqrt{L_1L_2}$, energy $\frac12LI^2$.
:::
