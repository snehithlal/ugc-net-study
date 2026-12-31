## The story

::: story The lecture that joined two worlds
In April 1820 the Danish teacher Hans Christian Ørsted was giving an evening lecture. He switched on a current in a wire. A compass lying nearby **moved**. For the first time someone saw that electricity and magnetism are related.

Eleven years later Michael Faraday, who had never studied at a university, asked the opposite question: if electricity makes magnetism, can magnetism make electricity? He pushed a magnet into a coil, and the needle jumped, **but only while the magnet was moving**. Every power station in the world today works by that jump.
:::

## The quantities

- **H** (A/m): magnetic field strength, made by currents.
- **B** (tesla = Wb/m²): flux density. $\vec B=\mu\vec H$, $\mu=\mu_r\mu_0$, $\mu_0=4\pi\times10^{-7}$ H/m.
- **Flux** $\phi=\int\vec B\cdot d\vec s$ (weber).

**No single magnetic poles exist.** Cut a magnet and you get two magnets. So the lines of B are always closed loops:

$$\oint\vec B\cdot d\vec s=0\qquad\nabla\cdot\vec B=0$$

## Biot-Savart law

A small piece of current gives a small field:

$$d\vec H=\frac{I\,d\vec l\times\hat R}{4\pi R^2}$$

It is like Coulomb's law ($1/R^2$), but the direction is perpendicular to both current and distance. **Right-hand rule:** thumb along the current, fingers curl along H.

## Ampere's law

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

$H=\dfrac{10}{2\pi\times0.05}=\mathbf{31.8\ A/m}$. $B=4\pi\times10^{-7}\times31.8=\mathbf{40\ \mu T}$, about as strong as the earth's field.
:::

## Forces

- On a moving charge: $\vec F=Q(\vec E+\vec v\times\vec B)$ (**Lorentz**). The magnetic part does **no work**, because it is perpendicular to the motion.
- On a wire: $F=BIL\sin\theta$.
- Between two parallel wires: $\dfrac FL=\dfrac{\mu_0I_1I_2}{2\pi d}$. **Same direction: attract. Opposite: repel.**
- Torque on a loop: $T=BIAN\sin\theta$. This is a motor.

**Vector potential:** because $\nabla\cdot\vec B=0$, we can write $\vec B=\nabla\times\vec A$. It is used for antennas.

## Magnetic materials

| Type | $\mu_r$ | Example |
|---|---|---|
| Diamagnetic | slightly below 1 | copper, water, bismuth |
| Paramagnetic | slightly above 1 | aluminium, platinum |
| **Ferromagnetic** | very large | iron, cobalt, nickel |

Ferromagnets show **hysteresis**: B lags behind H. Area of the loop = energy lost in each cycle. *Soft* iron (thin loop) for transformers; *hard* steel (fat loop) for permanent magnets. Above the **Curie temperature** they lose ferromagnetism (iron: 770 °C).

Boundary: **normal B** and **tangential H** (no surface current) are continuous.

## Induction: Faraday and Lenz

$$e=-N\frac{d\phi}{dt}\qquad\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$$

**Lenz's law:** the induced current **opposes the change** that made it. That is the minus sign, and it is only conservation of energy.

- **Transformer EMF:** B changes. **Motional EMF:** the wire moves, $e=Blv$.

**Inductance:** $L=\dfrac{N\phi}I$. Solenoid: $L=\dfrac{\mu N^2A}l$. **Mutual:** $M=k\sqrt{L_1L_2}$, $0\le k\le1$.

Series coils: $L_1+L_2\pm2M$. **Energy:** $\frac12LI^2$, density $\frac12\mu H^2=\dfrac{B^2}{2\mu}$.

::: example induced voltage
**Question.** The flux in a 100-turn coil falls from 5 mWb to 1 mWb in 20 ms. Find the voltage.

$e=100\times\dfrac{4\times10^{-3}}{20\times10^{-3}}=\mathbf{20\ V}$.
:::

::: check Drop a strong magnet through a copper pipe. It falls slowly, although copper is not magnetic. Why?
The moving magnet induces **eddy currents** in the pipe. By Lenz's law, their field opposes the motion.
:::

## Also asked in the exam

**Conductivity from low to high:** sea water (about 4 S/m), graphite, bronze (about $10^7$), tungsten ($1.8\times10^7$), then copper and silver.

**Magnetic and electric circuit:** Ni is like V, flux like current, reluctance Ni/φ like resistance, μ like conductivity.

::: exam
Field of a wire and a solenoid, $\nabla\cdot B=0$ and its meaning, Lenz's law, force between parallel wires.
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
