## The story

::: story The apartment with two floors
Imagine a building with only two floors. The ground floor is packed with people, shoulder to shoulder. Nobody can move, because there is no empty space. The upper floor is completely empty. Nobody moves there either, because nobody is there.

Now one person takes the stairs. Upstairs he can run freely. Downstairs he left a gap, so his neighbours can shuffle into it. Suddenly both floors have movement.

That is a semiconductor. The ground floor is the **valence band**, the upper floor is the **conduction band**, and the height of the stairs is the **band gap**.
:::

## From single atoms to bands

::: define Energy band
Definition: An energy band is a range of very closely spaced energy levels that electrons in a solid may occupy.
Explanation: In a crystal each atomic level splits into as many levels as there are atoms, because by **Pauli's exclusion principle** no two electrons may have the same set of quantum numbers. The **valence band** is the highest band that is filled at 0 K. The **conduction band** is the next higher one, where electrons are free to move. The **band gap** is the energy difference between the lower edge of the conduction band and the upper edge of the valence band.
Simple example: From far away the steps of a long staircase look like a ramp.
Scientific example: Silicon has about $5\times10^{22}$ atoms in each cm³. So a band a few eV wide holds some $10^{22}$ levels: practically continuous.
:::

An electron in a single atom can have only certain energies, like the steps of a ladder. These are **energy levels**.

Bring two atoms close together. Each level splits into two slightly different levels, because of **Pauli's rule**: no two electrons may be in exactly the same state. Think of the seats in a cinema: one seat, one person. When a seat is taken, the next person needs another seat. So the levels must move a little apart. Bring $10^{22}$ atoms together and each level becomes so many levels that they form a continuous **band**.

- **Valence band:** the highest band that is full at 0 K. These electrons hold the atoms together.
- **Conduction band:** the next band above. Electrons here are free to move.
- **Band gap $E_g$:** the forbidden zone between them. No electron can stay there in a pure crystal.

{{fig:bands}}

## Conductor, semiconductor, insulator

::: define Semiconductor
Definition: A semiconductor is a material whose conductivity lies between that of a conductor and an insulator, and rises with temperature and with added impurities. Its band gap is small, roughly up to 3 eV.
Explanation: At 0 K its valence band is full and its conduction band empty, so it insulates. Heat lifts a few electrons across the gap, and each leaves a **hole**.
Simple example: A shop with a locked upper floor: on hot days somebody opens the door a little.
Scientific example: Resistivity at 300 K: copper about $10^{-6}$ Ω·cm, pure silicon about $2.3\times10^5$ Ω·cm, SiO₂ about $10^{14}$ Ω·cm or more.
:::

| Material | Gap | What happens |
|---|---|---|
| Conductor (copper) | none, bands overlap | always many free electrons |
| Semiconductor (silicon, Si) | small, about 1 eV | a few electrons can jump |
| Insulator (diamond, SiO₂) | large, above about 4 to 5 eV | almost none can jump |

At 300 K the heat energy is only $kT=0.026$ eV. That is far less than 1.12 eV. But a very small fraction of electrons still get enough energy, and that fraction rises quickly with temperature.

So when temperature rises, a **semiconductor conducts better** and a **metal conducts worse**. In the metal the number of electrons is fixed, and the shaking atoms get in their way.

::: check At 0 K, what is a pure semiconductor like?
**Idea.** A current needs free places for the electrons to move into, or free electrons.

**Step 1.** At 0 K there is no heat energy: $kT=0$. No electron can cross the gap.

**Step 2.** The valence band is completely **full**: no free place. The conduction band is completely **empty**: no electron.

**Answer.** No carriers, so a perfect **insulator**.

**Remember.** Exam pair: semiconductor at 0 K → insulator. Metal at low temperature → **better** conductor.
:::

## Direct and indirect gap

::: define Direct and indirect band gap
Definition: A semiconductor has a direct band gap if the minimum of the conduction band and the maximum of the valence band occur at the same wave number k. If they occur at different values of k, the gap is indirect.
Explanation: When an electron falls across the gap, energy **and** momentum must be conserved. A photon has much energy but almost no momentum. So in a direct material one photon is enough. In an indirect material a **phonon** must take the momentum, which is unlikely.
Simple example: The two cases of jumping down that follow show the same idea.
Scientific example: GaAs (direct, 1.42 eV) is used for LEDs and lasers. Silicon (indirect, 1.12 eV) gives practically only heat.
:::

**Momentum** is "how much movement" a thing has: mass × speed. A rolling lorry has much of it, a rolling ball little. An electron has energy **and** momentum. In the drawings energy goes up, and momentum goes to the right. For momentum we write the **wave number** $k$ (momentum is $\hbar k$).

Think of a person who jumps from the upper floor to the ground floor:

- **Direct:** the free place is exactly below. He just jumps down.
- **Indirect:** the free place is below, but some steps to the side. He must also go sideways, and somebody must push him.

- **Direct gap** (gallium arsenide **GaAs**, gallium nitride **GaN**): the lowest point of the conduction band is exactly above the highest point of the valence band. An electron can drop straight down and give out **light**.
- **Indirect gap** (silicon **Si**, germanium **Ge**): the two points are at different $k$. The electron must also change momentum with the help of a lattice vibration (**phonon**). The energy mostly becomes **heat**.

This one fact decides that LEDs and lasers are made from GaAs and GaN, and not from silicon.

**A word that comes again and again: photon.** Light comes in small packets. One packet is a **photon**. When an electron falls down across the gap, its energy leaves as one photon.

## Band gaps to remember

First the names. Most of these materials are two elements together, one from group III and one from group V of the periodic table.

| Short | Full name | Made of |
|---|---|---|
| **InSb** | indium antimonide | indium + antimony (Sb) |
| **Ge** | germanium | one element |
| **Si** | silicon | one element |
| **GaAs** | gallium arsenide | gallium + arsenic |
| **SiC** | silicon carbide | silicon + carbon |
| **ZnO** | zinc oxide | zinc + oxygen |
| **GaN** | gallium nitride | gallium + nitrogen |

*Direct* and *indirect* were explained in the part before this one.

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

## Which light belongs to a gap?

A large gap gives a photon with **much** energy. Much energy means a **short** wave. There is one small formula for it:

$$\lambda(\mu m)=\frac{1.24}{E_g(eV)}$$

The answer comes in **µm** (micrometres). Light is usually given in **nm** (nanometres). So there is always one more step: **µm × 1000 = nm**.

{{fig:light-ranges}}

| Wavelength | Kind of light | Can we see it? |
|---|---|---|
| **below 400 nm** | **ultraviolet** (UV) | no |
| **400 to 700 nm** | **visible**: violet 400, blue 450, green 530, yellow 580, red 650 | yes |
| **above 700 nm** | **infrared** (IR) | no, we feel it as warmth |

::: idea
Four steps, always the same: **1.** divide 1.24 by the gap, **2.** multiply by 1000, **3.** compare with 400 and 700, **4.** say the name.
:::

::: check An LED gives light of 550 nm. Which kind of light is it?
**Idea.** Compare the wavelength with the limits of the ranges.

**Step 1.** Visible light: 400 nm (violet) to 700 nm (red).

**Step 2.** $400<550<700$.

[[Visible: green]]

**Step 3.** *Which gap?* $E_g=\dfrac{1240}{550}=2.25$ eV.

**Shortcut.** $E_g(\text{eV})\times\lambda(\text{nm})=1240$. Gap above 3.1 eV → ultraviolet. Below 1.77 eV → infrared. Between them → visible.
:::

**One line for the exam:** *small gap → long wave → infrared. Large gap → short wave → ultraviolet.*

## Effective mass

::: define Effective mass
Definition: The effective mass is the mass that a carrier in a crystal appears to have when it responds to an external force.
Explanation: It contains the effect of the periodic potential of the atoms and depends on the curvature of the band: $m^*=\hbar^2\Big/\dfrac{d^2E}{dk^2}$.
Simple example: In water you feel lighter than you are, because the water also pushes.
Scientific example: In GaAs $m^*=0.067\,m_0$. In the same field its electron gains speed about 15 times faster than a free electron would.
:::

An electron inside a crystal is not alone. The atoms pull and push it all the time. Doing the maths for every atom is impossible. So we use a trick: keep **Newton's law** $F=ma$ (force = mass × acceleration: a heavier thing needs a stronger push), but change the mass. This corrected mass is the **effective mass** $m^*$. It hides all the pushes of the crystal inside one number.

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

::: define Intrinsic and extrinsic semiconductor
Definition: An intrinsic semiconductor is a pure semiconductor in which the number of electrons equals the number of holes. An extrinsic semiconductor is one whose carrier concentration is controlled by added impurities (doping).
Explanation: A **donor** (group V, such as phosphorus) gives a free electron: **n-type**. An **acceptor** (group III, such as boron) takes one and leaves a hole: **p-type**.
Simple example: A cup of plain water, and the same cup with a pinch of salt.
Scientific example: Pure silicon has $1.5\times10^{10}$ electrons in each cm³. With $10^{16}$ phosphorus atoms (one in five million) it has $10^{16}$: nearly a million times more.
:::

- **Intrinsic** = pure. Electrons and holes are made in pairs, so $n=p=n_i$.
- **n-type** = doped with **donors** (P, As, Sb; 5 outer electrons). The donor level is just **below the conduction band**, about 0.045 eV in Si.
- **p-type** = doped with **acceptors** (B, Al, Ga, In; 3 outer electrons). The acceptor level is just **above the valence band**.

The step is so small that at room temperature nearly all dopants give up their carrier.

::: example light from a gap
**Question.** What wavelength of light has just enough energy to cross the gap of silicon?

**Step 1.** *Formula.* $\lambda(\mu m)=\dfrac{1.24}{E_g(eV)}$.

**Step 2.** *Given.* Silicon has $E_g=1.12$ eV.

**Step 3.** *Put in.* $\lambda=\dfrac{1.24}{1.12}=1.11$ µm.

**Step 4.** *Change µm into nm.* 1 µm = 1000 nm, so $1.11\times1000=1110$ nm.

**Step 5.** *Compare.* 1110 nm is **more than 700 nm**. [[Infrared]]

**What does it mean?** Visible light has shorter waves (400 to 700 nm), so it has **more** energy than the gap needs. Silicon takes it in. That is why silicon looks dark and works as a solar cell.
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
**Step 1.** *Formula.* $\lambda(\mu m)=\dfrac{1.24}{E_g(eV)}$.

**Step 2.** *GaAs.* Its gap is 1.42 eV: $\lambda=\dfrac{1.24}{1.42}=0.87$ µm.

**Step 3.** *Change µm into nm.* $0.87\times1000=870$ nm.

**Step 4.** *Compare.* 870 nm is **more than 700 nm**. [[Infrared]] So GaAs gives **no** visible light.

**Step 5.** *GaN.* Its gap is 3.4 eV: $\lambda=\dfrac{1.24}{3.4}=0.365$ µm.

**Step 6.** *Change µm into nm.* $0.365\times1000=365$ nm.

**Step 7.** *Compare.* 365 nm is **less than 400 nm**. [[Ultraviolet]]

**Remember.** Small gap → long wave. Large gap → short wave. With some indium the gap of GaN becomes smaller, the wave longer (about 450 nm), and the light **blue**.
:::

::: try mass from the band
$E=\dfrac{\hbar^2k^2}{2m^*}$. Band A is curved twice as strongly as band B. In which one is the electron lighter?
---
**Step 1.** *Formula.* $m^*=\dfrac{\hbar^2}{d^2E/dk^2}$. The curvature stands at the **bottom**.

**Step 2.** *Think.* The bottom number becomes twice as large, so the result becomes **half**.

**Answer.** The electron in **A** is lighter: half the mass. It is quicker in an electric field.

**At the top of a band** the curve bends downwards: the mass is **negative**. We call the empty place there a hole, with a positive mass.
:::

::: try put in order without numbers
Arrange by rising band gap: GaP, Ge, diamond, GaAs.
---
**Step 1.** *Find the ends.* Germanium has a small gap (0.66 eV). Diamond is nearly an insulator (5.5 eV).

**Step 2.** *The two in the middle.* GaAs gives infrared light: long wave, small gap (1.42 eV). GaP gives green light: shorter wave, larger gap (2.26 eV).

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

::: shortcut
- **1240 rule.** $E_g(\text{eV})=\dfrac{1240}{\lambda(\text{nm})}$. 1.42 eV → 873 nm (infrared).
- **Direct or not?** Silicon, germanium, GaP, SiC and AlAs are **indirect**. GaAs, InP, InSb, GaN, CdS are direct.
- **n × p = n_i².** Doping $10^{16}$ in silicon: $p=\dfrac{2.25\times10^{20}}{10^{16}}=2.25\times10^4$.
- **III donor or V?** Group V gives (P, As, Sb: n). Group III takes (B, Al, Ga, In: p).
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
