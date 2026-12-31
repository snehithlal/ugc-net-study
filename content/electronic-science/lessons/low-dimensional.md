## The story

::: story The bird that lost its sky
A bird in open sky can fly left and right, forward and back, up and down. Put it in a wide but very low room and it can no longer fly up. Put it in a long pipe and it can only go forward and back. Put it in a tiny box and it can only sit.

An electron in ordinary silicon is the free bird. If we make the crystal thinner than about 10 nm in some direction, the electron loses that freedom. Its behaviour, its colour of light and its speed all change. We can then **design** a material simply by choosing its size.
:::

## Why size matters

An electron is also a wave. Its **de Broglie wavelength** in a semiconductor is about 10 to 50 nm. When the crystal is this small, the wave does not fit freely. Only certain waves fit, like the notes of a guitar string. So only certain energies are allowed. This is **quantum confinement**.

$$E_n=\frac{n^2h^2}{8m^*L^2}\qquad n=1,2,3\dots$$

- Smaller $L$ gives **higher** levels: half the width, four times the energy.
- Smaller $m^*$ also gives higher levels.
- The lowest energy is **not zero**.

## Well, wire and dot

| | Confined directions | Free directions | Density of states |
|---|---|---|---|
| Bulk (3D) | 0 | 3 | $\propto\sqrt E$ |
| **Quantum well** (2D) | 1 | 2 | staircase (constant steps) |
| **Quantum wire** (1D) | 2 | 1 | $\propto1/\sqrt E$, sharp peaks |
| **Quantum dot** (0D) | 3 | 0 | separate lines (delta functions) |

{{fig:dos}}

Memory trick: say what is **left** to move in. Well = 2D, wire = 1D, dot = 0D.

A **quantum dot** has separate levels like an atom, so it is called an **artificial atom**. Smaller dots give **bluer** light and larger dots give **redder** light, because the effective gap grows when the size shrinks. This is used in QLED televisions.

::: example first level of a well
**Question.** A GaAs well ($m^*=0.067m_0$) is 10 nm wide. Find the first level, treating the walls as infinite. (For a free electron in 1 nm, $E_1=0.376$ eV.)

**Step 1.** Width is 10 times larger, so divide by $10^2$: 0.00376 eV.

**Step 2.** Mass is 0.067 times, so divide by 0.067: $0.00376/0.067=\mathbf{0.056\ eV}$.
:::

## How a well is made: heterojunction

A **heterojunction** joins two different semiconductors with different band gaps, such as GaAs (1.42 eV) and AlGaAs (about 1.8 eV). The two crystals must have nearly the same **lattice constant**, or defects appear.

Sandwich a thin GaAs layer between two AlGaAs layers. The lower gap in the middle is a **well**, and electrons fall into it. Such thin layers are grown by **MBE** or **MOCVD**. Many wells in a row make a **superlattice**.

## HEMT: the quiet and fast transistor

Here is a problem. To have many electrons we must dope. But dopant ions scatter electrons and slow them down.

The clever answer is **modulation doping**: put the donors in one layer and let the electrons live in another.

1. Dope the wide-gap **AlGaAs** with donors.
2. Leave the **GaAs** pure.
3. Electrons fall from AlGaAs into the lower-energy GaAs and collect in a thin sheet at the junction.
4. This sheet is a **two-dimensional electron gas (2DEG)**. Its electrons are far from the donor ions, so they are hardly scattered.
5. A thin undoped **spacer** layer keeps them even further apart.

The result is very high mobility, especially when cold. The **High Electron Mobility Transistor** (also MODFET or HFET) uses the 2DEG as its channel, controlled by a Schottky gate.

- **Low noise, high gain, high frequency** (tens to hundreds of GHz).
- Used in satellite dish receivers, radar, 5G and radio telescopes.
- AlGaN/GaN HEMTs also handle high power.

::: check Why is mobility in a HEMT highest at low temperature?
Impurity scattering is already removed by the design. Only lattice scattering is left, and that becomes weak when cold. So mobility keeps rising as it cools.
:::

## Also asked in the exam

**HEMT (MODFET):** the pinch-off voltage of the doped barrier is $V_P=\dfrac{qN_Dd^2}{2\varepsilon}$. The electrons run as a **two-dimensional electron gas**, away from the donors, so their mobility is high.

::: exam
Match-the-following on well, wire and dot with 2D, 1D, 0D and the shape of the density of states. For HEMT: "low noise and high gain" is true; statements that reverse this are the trap.
:::

::: mistake
- **"Quantum well is 1D because it is confined in one direction."** Count the free directions: it is 2D.
- **"Donors are in the GaAs."** They are in the AlGaAs.
- **"Bigger dots are bluer."** Smaller ones are.
:::

::: summary
- Confinement matters when size is near the de Broglie wavelength.
- $E_n\propto n^2/(m^*L^2)$.
- Well 2D staircase, wire 1D peaks, dot 0D lines.
- Smaller dot: larger gap, bluer light.
- HEMT: donors in AlGaAs, electrons in pure GaAs, 2DEG, high mobility, low noise.
:::
