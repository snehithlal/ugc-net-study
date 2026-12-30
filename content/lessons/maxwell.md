## The story

::: story The missing term that lit up the world
By 1860, four people had found four laws. Gauss knew how charges make fields. Another law said that magnets have no single poles. Faraday knew that changing magnetism makes electricity. Ampere knew that currents make magnetism.

James Clerk Maxwell, a quiet Scotsman, wrote them side by side and noticed something ugly: they did not agree with each other. In the gap of a capacitor no charge flows, yet a magnetic field exists. So he added **one small term**. Suddenly the equations said: *a changing E makes B, a changing B makes E, and the two can run through empty space together.* He calculated their speed. It was the speed of light. **Light itself was an electromagnetic wave.** Radio, Wi-Fi and X-rays were hiding in that one term.
:::

## The four equations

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

$I=C\,dV/dt=10^{-11}\times100\times10^7=\mathbf{10\ mA}$.
:::

## The wave equation

Take the curl of Faraday's law, put in Ampere's law, with no charges and no conduction:

$$\nabla^2\vec E=\mu\varepsilon\frac{\partial^2\vec E}{\partial t^2}$$

This describes a wave with speed

$$v=\frac1{\sqrt{\mu\varepsilon}}=\frac c{\sqrt{\mu_r\varepsilon_r}}\qquad c=\frac1{\sqrt{\mu_0\varepsilon_0}}=3\times10^8\text{ m/s}$$

For one frequency it becomes the **Helmholtz equation**: $\nabla^2\vec E+k^2\vec E=0$, $k=\omega\sqrt{\mu\varepsilon}$.

## Poynting theorem: where does the energy go?

$$\vec S=\vec E\times\vec H\quad(\text{W/m}^2)$$

The **Poynting vector** shows the size and direction of the power flow.

$$-\oint\vec S\cdot d\vec s=\frac{\partial}{\partial t}\int\left(\tfrac12\varepsilon E^2+\tfrac12\mu H^2\right)dv+\int\sigma E^2\,dv$$

In words: **power entering = increase of stored energy + ohmic loss.** It is simply conservation of energy.

Average for a sine wave: $S_{av}=\frac12\text{Re}(\vec E\times\vec H^*)=\dfrac{E_0^2}{2\eta}$.

::: example power density
**Question.** A wave in air has a peak E of 30 V/m. Find the average power density.

$\dfrac{30^2}{2\times377}=\mathbf{1.19\ W/m^2}$.
:::

::: check A battery feeds a lamp through two wires. Does the energy travel inside the copper?
According to Poynting, it travels in the **space around the wires**, where E and H are. The wires only guide it.
:::

## Boundary conditions

| Quantity | Rule |
|---|---|
| Tangential E | continuous |
| Tangential H | differs by the surface current |
| Normal D | differs by the surface charge |
| Normal B | continuous |

At a **perfect conductor**: tangential E = 0 and normal B = 0.

::: exam
Match point and integral forms, Maxwell's addition (displacement current), the terms of Poynting's theorem, and boundary conditions.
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
