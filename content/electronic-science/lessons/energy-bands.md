## The story

::: story The apartment with two floors
Imagine a building with only two floors. The ground floor is packed with people, shoulder to shoulder. Nobody can move, because there is no empty space. The upper floor is completely empty. Nobody moves there either, because nobody is there.

Now one person takes the stairs. Upstairs he can run freely. Downstairs he left a gap, so his neighbours can shuffle into it. Suddenly both floors have movement.

That is a semiconductor. The ground floor is the **valence band**, the upper floor is the **conduction band**, and the height of the stairs is the **band gap**.
:::

## From single atoms to bands

An electron in a single atom can have only certain energies, like the steps of a ladder. These are **energy levels**.

Bring two atoms close together. Each level splits into two slightly different levels, because no two electrons may be in exactly the same state (**Pauli's rule**). Bring $10^{22}$ atoms together and each level becomes so many levels that they form a continuous **band**.

- **Valence band:** the highest band that is full at 0 K. These electrons hold the atoms together.
- **Conduction band:** the next band above. Electrons here are free to move.
- **Band gap $E_g$:** the forbidden zone between them. No electron can stay there in a pure crystal.

{{fig:bands}}

## Conductor, semiconductor, insulator

| Material | Gap | What happens |
|---|---|---|
| Conductor (copper) | none, bands overlap | always many free electrons |
| Semiconductor (Si) | small, about 1 eV | a few electrons can jump |
| Insulator (diamond, SiO₂) | large, above about 4 to 5 eV | almost none can jump |

At 300 K the heat energy is only $kT=0.026$ eV. That is far less than 1.12 eV. But a very small fraction of electrons still get enough energy, and that fraction rises quickly with temperature.

So when temperature rises, a **semiconductor conducts better** and a **metal conducts worse**. In the metal the number of electrons is fixed, and the shaking atoms get in their way.

::: check At 0 K, what is a pure semiconductor like?
A perfect **insulator**. The valence band is completely full and the conduction band is completely empty.
:::

## Band gaps to remember

| Material | $E_g$ at 300 K (eV) | Type |
|---|---|---|
| InSb | 0.17 | direct |
| Ge | 0.66 | indirect |
| Si | 1.12 | indirect |
| GaAs | 1.42 | direct |
| SiC (4H) | about 3.2 | indirect |
| ZnO | about 3.3 | direct |
| GaN | 3.4 | direct |
| Diamond | 5.5 | indirect |

When a crystal warms up, its atoms move a little further apart and the **gap becomes slightly smaller**:

$$E_g(T)=E_g(0)-\frac{\alpha T^2}{T+\beta}$$

## Direct and indirect gap

An electron has energy **and momentum**. We draw energy against the wave number $k$ (momentum is $\hbar k$).

- **Direct gap** (GaAs, GaN): the lowest point of the conduction band is exactly above the highest point of the valence band. An electron can drop straight down and give out **light**.
- **Indirect gap** (Si, Ge): the two points are at different $k$. The electron must also change momentum with the help of a lattice vibration (**phonon**). The energy mostly becomes **heat**.

This one fact decides that LEDs and lasers are made from GaAs and GaN, and not from silicon.

## Effective mass

An electron inside a crystal is not alone. The atoms pull and push it all the time. Doing the maths for every atom is impossible. So we use a trick: keep Newton's law $F=ma$, but change the mass. This corrected mass is the **effective mass** $m^*$. It hides all the pushes of the crystal inside one number.

$$m^*=\frac{\hbar^2}{d^2E/dk^2}$$

The bottom part is the **curvature** of the band.

- **Sharply curved** band: small $m^*$, a light and fast electron. GaAs: $0.067m_0$.
- **Flat** band: large $m^*$, a heavy and slow electron.
- Near the **top** of a band the curvature is negative, so $m^*$ is **negative**. We describe this missing electron as a **hole** with positive charge and positive mass.

::: example effective mass from a formula
**Question.** Near the bottom of a band $E=\dfrac{\hbar^2k^2}{0.4\,m_0}$. Find $m^*$.

**Step 1.** Differentiate twice: $\dfrac{d^2E}{dk^2}=\dfrac{2\hbar^2}{0.4m_0}$.

**Step 2.** Put it in the formula: $m^*=\hbar^2\times\dfrac{0.4m_0}{2\hbar^2}=\mathbf{0.2\,m_0}$.
:::

**Group velocity** is the slope: $v=\frac1\hbar\frac{dE}{dk}$. At the very bottom and the very top of a band the slope is zero, so the velocity is zero.

## Intrinsic and doped semiconductors

- **Intrinsic** = pure. Electrons and holes are made in pairs, so $n=p=n_i$.
- **n-type** = doped with **donors** (P, As, Sb; 5 outer electrons). The donor level is just **below the conduction band**, about 0.045 eV in Si.
- **p-type** = doped with **acceptors** (B, Al, Ga, In; 3 outer electrons). The acceptor level is just **above the valence band**.

The step is so small that at room temperature nearly all dopants give up their carrier.

::: example light from a gap
**Question.** What wavelength of light has just enough energy to cross the gap of silicon?

$\lambda=\dfrac{1.24}{E_g}=\dfrac{1.24}{1.12}=\mathbf{1.11\ \mu m}$, which is infrared. Shorter waves (visible light) are absorbed, which is why silicon looks dark and works as a solar cell.
:::

## What the papers keep asking

Mostly **"put in order"**. So learn the lines, not single numbers:

| Order | |
|---|---|
| **Band gap**, small to large | InSb 0.17 < Ge 0.66 < Si 1.12 < GaAs 1.42 < CdSe 1.74 < AlAs 2.16 < GaP 2.26 < AlP 2.45 < SiC 3.26 < ZnO 3.37 ≈ GaN 3.4 < diamond 5.5 |
| **Electron mobility**, small to large | GaP < Si 1400 < Ge 3900 < GaAs 8500 < InAs 33,000 < InSb 77,000 < graphene |
| **Electron mass**, small to large | InSb < GaAs < AlAs < GaP |

**See the pattern:** heavier atoms (lower in the periodic table) → **smaller** gap → **lighter** electrons → **higher** mobility.

**Atomic numbers:** Ga 31, Ge 32, As 33, In 49, Sb 51. (Si 14, P 15.)

**Points in the Brillouin zone:** Γ centre (1), X (6), L (8), K (12). Conduction band minimum: Si near X, Ge at L, GaAs at **Γ** (so it is direct).

## More solved examples

::: try which light?
Which wavelength belongs to GaAs, and which to GaN? Can GaAs give visible light?
---
**Step 1.** $\lambda=\dfrac{1.24}{E_g}$ µm.

**Step 2.** GaAs: $1.24/1.42=\mathbf{0.87\ \mu m}$: infrared, **not** visible.

**Step 3.** GaN: $1.24/3.4=\mathbf{0.365\ \mu m}$: near ultraviolet. With some indium it becomes blue.
:::

::: try mass from the band
$E=\dfrac{\hbar^2k^2}{2m^*}$. Band A is curved twice as strongly as band B. In which one is the electron lighter?
---
$m^*=\dfrac{\hbar^2}{d^2E/dk^2}$: a stronger curve means a **smaller** mass. So the electron in A has **half** the mass, and it is quicker in an electric field.

**At the top of a band** the curve bends downwards: the mass is **negative**. We call the empty place there a hole, with a positive mass.
:::

::: try put in order without numbers
Arrange by rising band gap: GaP, Ge, diamond, GaAs.
---
**Step 1.** Find the ends: Ge is an old "small gap" friend, diamond is nearly an insulator.

**Step 2.** GaAs is infrared (1.42), GaP makes green light (2.26), so GaP is larger.

**Answer.** Ge < GaAs < GaP < diamond.
:::

## Also asked in the exam

**Atomic numbers:** Ga 31, Ge 32, As 33, In 49, Sn 50, Sb 51.

**Band gaps (eV):** PbTe about 0.3, Ge 0.67, Si 1.12, GaAs 1.42, CdSe 1.7 to 1.8, GaP 2.26, GaN 3.4. GaAlAs 1.4 to 1.55, InGaAsP 0.73 to 1.35 (tuned for 1300 and 1550 nm).

**Hole mobility (cm²/V·s):** InP 150, GaAs 400, Si 450, diamond 1200.

**Points of the Brillouin zone:** Γ is the centre (1), X the middle of a square face (6), L the middle of a hexagon face (8), K the middle of an edge (12).

**The E-k curve** is found by solving the **Schrödinger equation** in the periodic potential of the crystal.

::: exam
- "Arrange by increasing band gap" comes again and again. Learn the table.
- Direct or indirect, and which materials suit LEDs.
- Effective mass from curvature, or its sign near the top of a band.
:::

::: mistake
- **"The band gap grows with temperature."** It shrinks.
- **"Holes are real particles."** A hole is a missing electron that behaves like a positive particle.
- **"GaAs is better for everything."** It is fast and gives light, but silicon has a perfect natural oxide and is cheap.
:::

::: summary
- Levels become bands when atoms come together.
- Ge 0.66, Si 1.12, GaAs 1.42, GaN 3.4, diamond 5.5 eV.
- Gap falls when temperature rises.
- Direct gap: light. Indirect gap: heat.
- $m^*=\hbar^2/(d^2E/dk^2)$: sharp curve = light electron.
- $\lambda(\mu m)=1.24/E_g(eV)$.
:::
