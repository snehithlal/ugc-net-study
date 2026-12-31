## The story

::: story The missing term that lit up the world
By 1860, four people had found four laws. Gauss knew how charges make fields. Another law said that magnets have no single poles. Faraday knew that changing magnetism makes electricity. Ampere knew that currents make magnetism.

James Clerk Maxwell, a quiet Scotsman, wrote them side by side and noticed something ugly: they did not agree with each other. In the gap of a capacitor no charge flows, yet a magnetic field exists. So he added **one small term**. Suddenly the equations said: *a changing E makes B, a changing B makes E, and the two can run through empty space together.* He calculated their speed. It was the speed of light. **Light itself was an electromagnetic wave.** Radio, Wi-Fi and X-rays were hiding in that one term.
:::

## The four equations

::: define Maxwell's equations
Definition: Maxwell's equations are the four fundamental equations that describe how electric and magnetic fields are produced by charges, currents and each other's change.
Explanation: $\nabla\cdot\vec D=\rho_v$ (Gauss), $\nabla\cdot\vec B=0$ (no magnetic poles), $\nabla\times\vec E=-\dfrac{\partial\vec B}{\partial t}$ (Faraday), $\nabla\times\vec H=\vec J+\dfrac{\partial\vec D}{\partial t}$ (Ampere, with Maxwell's term).
Simple example: Four rules of one game, from which every wave follows.
Scientific example: In empty space ($\rho=0$, $J=0$) they give a wave with the speed $\dfrac1{\sqrt{\mu_0\varepsilon_0}}=3\times10^8$ m/s.
:::

| Law | Point form | Integral form | In words |
|---|---|---|---|
| **Gauss (E)** | $\nabla\cdot\vec D=\rho_v$ | $\oint\vec D\cdot d\vec s=Q$ | charges are the source of E |
| **Gauss (B)** | $\nabla\cdot\vec B=0$ | $\oint\vec B\cdot d\vec s=0$ | no single magnetic poles |
| **Faraday** | $\nabla\times\vec E=-\dfrac{\partial\vec B}{\partial t}$ | $\oint\vec E\cdot d\vec l=-\dfrac{d}{dt}\int\vec B\cdot d\vec s$ | changing B makes E |
| **Ampere-Maxwell** | $\nabla\times\vec H=\vec J+\dfrac{\partial\vec D}{\partial t}$ | $\oint\vec H\cdot d\vec l=\int(\vec J+\dfrac{\partial\vec D}{\partial t})\cdot d\vec s$ | current **and** changing E make H |

**How to change the form:** divergence ↔ closed **surface** integral. Curl ↔ closed **line** integral.

Helpers: $\vec D=\varepsilon\vec E$, $\vec B=\mu\vec H$, $\vec J=\sigma\vec E$.

**Special cases:**

- **Static fields:** all $\partial/\partial t=0$. E and H become independent.
- **Free space without charges:** $\rho=0$, $\vec J=0$.
- **Sine waves:** replace $\partial/\partial t$ by $j\omega$: $\nabla\times\vec E=-j\omega\mu\vec H$, $\nabla\times\vec H=(\sigma+j\omega\varepsilon)\vec E$.
- **Good conductor:** $\vec J\gg\partial\vec D/\partial t$.

## Displacement current

::: define Displacement current
Definition: The displacement current density is the rate of change of the electric flux density with time. It produces a magnetic field exactly like a conduction current.
Explanation: $\vec J_d=\dfrac{\partial\vec D}{\partial t}$. The ratio to the conduction current is $\dfrac{\omega\varepsilon}\sigma$ (inverse of the **loss tangent**).
Simple example: Between the plates of a capacitor no charge passes, but the "effect" passes.
Scientific example: Without it, KCL would fail at a capacitor plate.
:::

{{fig:displacement}}

Charge a capacitor. In the wire a conduction current flows. Between the plates no charge crosses, but E is growing. Maxwell's term

$$\vec J_d=\frac{\partial\vec D}{\partial t}=\varepsilon\frac{\partial\vec E}{\partial t}$$

acts exactly like a current. In the capacitor, **displacement current = conduction current of the wire**: $I_d=C\dfrac{dV}{dt}$.

Without it, $\nabla\cdot(\nabla\times\vec H)=0$ would give $\nabla\cdot\vec J=0$, which breaks the conservation of charge ($\nabla\cdot\vec J=-\partial\rho/\partial t$).

**Compare the two currents:**

$$\frac{|J_c|}{|J_d|}=\frac{\sigma}{\omega\varepsilon}=\tan\delta\ \text{(loss tangent)}$$

Much above 1: **good conductor**. Much below 1: **good dielectric**. It depends on frequency: sea water is a conductor for low radio waves and a dielectric for light.

::: example displacement current
**Question.** The voltage on a 10 pF capacitor is $100\sin(10^7t)$ V. Find the peak displacement current.

**Step 1.** *Formula.* $I=C\,\dfrac{dV}{dt}$.

**Step 2.** *Fastest change of the voltage.* Peak × ω: $100\times10^7=10^9$ V/s.

**Step 3.** *Units first.* 10 pF = $10^{-11}$ F.

**Step 4.** *Put in.* $I=10^{-11}\times10^9=0.01$ A $=\mathbf{10\ mA}$.
:::

## The wave equation

Take the curl of Faraday's law, put in Ampere's law, with no charges and no conduction:

$$\nabla^2\vec E=\mu\varepsilon\frac{\partial^2\vec E}{\partial t^2}$$

This describes a wave with speed

$$v=\frac1{\sqrt{\mu\varepsilon}}=\frac c{\sqrt{\mu_r\varepsilon_r}}\qquad c=\frac1{\sqrt{\mu_0\varepsilon_0}}=3\times10^8\text{ m/s}$$

For one frequency it becomes the **Helmholtz equation**: $\nabla^2\vec E+k^2\vec E=0$, $k=\omega\sqrt{\mu\varepsilon}$.

## Poynting theorem: where does the energy go?

::: define Poynting vector
Definition: The Poynting vector is the power flow of an electromagnetic wave for each unit area. It points in the direction of propagation. Its unit is W/m².
Explanation: $\vec S=\vec E\times\vec H$. Average for a plane wave: $\dfrac{E_0^2}{2\eta}$.
Simple example: The strength and direction of the rain on one square metre.
Scientific example: $E_0=100$ V/m in air: $\dfrac{10^4}{2\times377}=13.3$ W/m².
:::

$$\vec S=\vec E\times\vec H\quad(\text{W/m}^2)$$

The **Poynting vector** shows the size and direction of the power flow.

$$-\oint\vec S\cdot d\vec s=\frac{\partial}{\partial t}\int\left(\tfrac12\varepsilon E^2+\tfrac12\mu H^2\right)dv+\int\sigma E^2\,dv$$

In words: **power entering = increase of stored energy + ohmic loss.** It is simply conservation of energy.

Average for a sine wave: $S_{av}=\frac12\text{Re}(\vec E\times\vec H^*)=\dfrac{E_0^2}{2\eta}$.

::: example power density
**Question.** A wave in air has a peak E of 30 V/m. Find the average power density.

**Step 1.** *Formula.* $S=\dfrac{E_0^2}{2\eta}$, with $\eta=377$ Ω in air.

**Step 2.** *Top.* $30^2=900$. **Bottom.** $2\times377=754$.

**Step 3.** *Divide.* $S=\dfrac{900}{754}=\mathbf{1.19\ W/m^2}$.
:::

::: check A battery feeds a lamp through two wires. Does the energy travel inside the copper?
**Formula.** $\vec S=\vec E\times\vec H$: the power flows at right angles to both fields.

**Step 1.** Between the two wires there is a voltage, so an electric field $\vec E$ from one to the other.

**Step 2.** Around the wires there is a magnetic field $\vec H$.

**Step 3.** $\vec E\times\vec H$ points **along** the wires, from battery to lamp, in the space between and around them.

**Answer.** The energy travels in the **space around the wires**. Only the part that heats the wire goes into the copper.

**Remember.** The electrons themselves drift slower than 1 mm in a second. The field is fast.
:::

## Boundary conditions

::: define Boundary conditions
Definition: Boundary conditions are the relations that the fields on the two sides of a surface between two media must satisfy.
Explanation: Tangential $E$ is continuous; tangential $H$ is continuous without surface current; normal $B$ is continuous; normal $D$ jumps by the surface charge. On a **perfect conductor**: tangential $E=0$, normal $B=0$.
Simple example: Rules at the border between two countries.
Scientific example: $E_n=6$ V/m in air, at a material with $\varepsilon_r=3$ (no charge): inside $E_n=\dfrac63=2$ V/m.
:::

| Quantity | Rule |
|---|---|
| Tangential E | continuous |
| Tangential H | differs by the surface current |
| Normal D | differs by the surface charge |
| Normal B | continuous |

At a **perfect conductor**: tangential E = 0 and normal B = 0.

## The method, slowly

**Read the four equations as sentences**

1. *$\nabla\cdot D=\rho$*: electric field lines **begin and end** on charges.
2. *$\nabla\cdot B=0$*: magnetic lines have **no beginning and no end**.
3. *$\nabla\times E=-\partial B/\partial t$*: a changing **magnetic** field makes a **ring** of electric field.
4. *$\nabla\times H=J+\partial D/\partial t$*: a current **or** a changing **electric** field makes a ring of magnetic field.

Numbers 3 and 4 feed each other. Changing E makes H, changing H makes E, and so on through space. That is a radio wave.

**For number questions**

- Which current is larger? Calculate $\dfrac\sigma{\omega\varepsilon}$.
- Speed? $\dfrac{3\times10^8}{\sqrt{\varepsilon_r\mu_r}}$.
- Power? $\dfrac{E^2}{2\eta}$ with the peak value, $\dfrac{E^2}\eta$ with the RMS value.

## More solved examples

::: try when does sea water change its nature?
$\sigma=4$ S/m, $\varepsilon_r=81$. At which frequency are the two currents equal?
---
**Step 1.** Equal means $\sigma=\omega\varepsilon$, so $f=\dfrac\sigma{2\pi\varepsilon}$.

**Step 2.** $\varepsilon=81\times8.85\times10^{-12}=7.17\times10^{-10}$ F/m.

**Step 3.** $f=\dfrac4{2\pi\times7.17\times10^{-10}}=\mathbf{888\ MHz}$.

**Meaning.** Far below this it behaves like a conductor, far above like a dielectric.
:::

::: try find H from E
In air, $E_x=100\cos(\omega t-\beta z)$ V/m. Find H and the average power density.
---
**Step 1.** Direction: $\vec E\times\vec H$ must point to $+z$. $\hat x\times\hat y=\hat z$, so H is along $\hat y$.

**Step 2.** Size: $H=E/\eta=100/377=\mathbf{0.265\ A/m}$, in the same phase.

**Step 3.** $S_{av}=\frac12\times100\times0.265=\mathbf{13.3\ W/m^2}$.
:::

::: try a transmitter far away
1 kW is radiated equally in all directions. Find the power density and the peak E at 1 km.
---
**Step 1.** The power spreads over a ball: $4\pi r^2=1.26\times10^7$ m².

**Step 2.** $S=\dfrac{1000}{1.26\times10^7}=\mathbf{79.6\ \mu W/m^2}$.

**Step 3.** $S=\dfrac{E^2}{2\eta}$, so $E=\sqrt{2\times377\times79.6\times10^{-6}}=\mathbf{0.245\ V/m}$.
:::

::: try crossing a surface
In air, close to a dielectric with $\varepsilon_r=4$ and no surface charge, E has a tangential part of 3 V/m and a normal part of 8 V/m. Find E inside.
---
**Step 1.** Tangential E goes through unchanged: **3 V/m**.

**Step 2.** Normal **D** is unchanged: $\varepsilon_0\times8=4\varepsilon_0\times E_n$, so $E_n=\mathbf{2\ V/m}$.

**Step 3.** Size: $\sqrt{9+4}=\mathbf{3.6\ V/m}$.
:::

::: exam
Match point and integral forms, Maxwell's addition (displacement current), the terms of Poynting's theorem, and boundary conditions.
:::

::: shortcut
- **Static fields:** $\nabla\times\vec E=0$ and $\nabla\times\vec H=\vec J$. No change in time, no wave.
- **$\nabla\cdot B=0$ always.** If an option field has a divergence, it is not a magnetic field.
- **Conductor or dielectric?** $\dfrac\sigma{\omega\varepsilon}\gg1$ conductor, $\ll1$ dielectric.
:::

::: mistake
- **"Displacement current is moving charge."** It is a changing field.
- **Losing the minus sign** in Faraday's law.
- **Poynting vector as E·H.** It is a cross product.
:::

::: summary
- $\nabla\cdot D=\rho$, $\nabla\cdot B=0$, $\nabla\times E=-\dot B$, $\nabla\times H=J+\dot D$.
- Maxwell added $\partial D/\partial t$.
- $\sigma/\omega\varepsilon$ decides conductor or dielectric.
- $v=1/\sqrt{\mu\varepsilon}$.
- $S=E\times H$; average $E_0^2/2\eta$.
- Tangential E and normal B are continuous.
:::
