## The story

::: story Making the perfect sugar crystal
As a child you may have hung a thread in hot sugar water. Slowly a crystal grew on the thread, each new grain copying the one before it.

Every chip in your phone began in the same way. A small **seed** of perfect silicon touches a pot of melted silicon and is pulled up very slowly. The atoms of the melt settle on the seed and copy its pattern. After a day you have a shining single crystal as tall as a person.

It all starts with sand.
:::

## From sand to pure silicon

1. **Sand (SiO₂) + carbon** in a furnace gives **metallurgical grade** silicon, about 98% pure.
2. It reacts with HCl to make **trichlorosilane (SiHCl₃)**, a liquid that can be cleaned by distillation.
3. Hydrogen turns it back into very pure **polysilicon**, called **electronic grade silicon (EGS)**. This is the **Siemens process**. Impurities are now about one part in a billion.

Polysilicon is made of many small crystals. A chip needs **one single crystal**.

## Czochralski (CZ) method

::: define Czochralski method
Definition: The Czochralski (CZ) method is the growth of a single crystal by slowly pulling a rotating seed crystal out of the melt.
Explanation: The atoms of the melt settle on the seed and copy its order. The melt stands in a **quartz crucible**, which gives some oxygen to the crystal.
Simple example: A thread hung in sugar water collects one large sugar crystal.
Scientific example: Silicon melts at 1412 °C. The method gives crystals of 300 mm diameter: more than 90% of all wafers.
:::

1. Melt the EGS at **1414 °C** in a **quartz (SiO₂) crucible**, in argon gas. Add a little dopant.
2. Dip a small **seed crystal** and rotate it.
3. Pull it up slowly. The seed and the crucible turn in **opposite directions** to mix the melt.
4. A thin **neck** is grown first (**Dash neck**) to remove defects.
5. The pull rate sets the diameter: **faster pulling gives a thinner crystal**.

The quartz crucible slowly dissolves, so CZ silicon contains **oxygen**, about $10^{18}$ cm⁻³. A little is useful: it makes the wafer stronger and traps metals (**gettering**). CZ is used for most chips because it gives large wafers (300 mm).

{{fig:cz}}

## Float zone (FZ) method

::: define Float zone method
Definition: The float zone (FZ) method is the purification and growth of a crystal by moving a narrow molten zone along a rod, without a crucible.
Explanation: Impurities prefer the melt and wander with it to the end of the rod.
Simple example: A broom that pushes the dirt to the end of the corridor.
Scientific example: Resistivity above 1000 Ω·cm, for power devices and detectors.
:::

No crucible at all. A polysilicon rod stands upright. A **heating coil** melts a narrow zone that is moved along the rod. The zone holds itself up by surface tension. Behind it, the silicon freezes as a single crystal.

- Very **pure**, little oxygen, high resistivity.
- Used for **power devices** and detectors.
- Smaller diameter and more expensive.

**Bridgman method:** the melt is cooled slowly in a boat with a seed at one end. Used for **GaAs**. **LEC** is Czochralski for GaAs, with a layer of liquid B₂O₃ on top that stops arsenic from escaping.

## Why impurities do not mix evenly: segregation

::: define Segregation coefficient
Definition: The segregation coefficient is the ratio of the impurity concentration in the solid to that in the liquid, at the boundary between both.
Explanation: $k_0=\dfrac{C_S}{C_L}$. For $k_0<1$ the melt becomes richer and richer, so the tail of the crystal is doped more: $C_S=k_0C_0(1-X)^{k_0-1}$.
Simple example: Sea ice is less salty than the sea: the salt stays in the water.
Scientific example: Boron 0.8, phosphorus 0.35, aluminium 0.002.
:::

When a melt freezes, impurities usually prefer to stay in the liquid.

$$k_0=\frac{C_S}{C_L}$$

This is the **equilibrium distribution (segregation) coefficient**. Boron 0.8, phosphorus 0.35, arsenic 0.3, oxygen about 1.25. Metals have extremely small values, so they stay in the melt.

As the crystal is pulled, the melt becomes richer in impurity, and so does the crystal. For a fraction $X$ of the melt already frozen:

$$C_S=k_0C_0(1-X)^{k_0-1}$$

In **zone refining**, a molten zone is moved along the rod again and again. It sweeps the impurities ($k_0<1$) to one end, which is cut off.

::: example doping of the melt
**Question.** We want $10^{16}$ boron atoms/cm³ in the crystal. $k_0=0.8$. What should the melt contain at the start?

**Step 1.** *Formula.* $k_0=\dfrac{C_S}{C_L}$: impurity in the solid ÷ impurity in the melt.

**Step 2.** *We want the melt.* $C_L=\dfrac{C_S}{k_0}$.

**Step 3.** *Put in.* $C_L=\dfrac{10^{16}}{0.8}=\mathbf{1.25\times10^{16}}$ cm⁻³.

**Check.** The melt must hold **more** than the crystal, because boron likes the melt a little better.
:::

## Wafers, planes and defects

::: define Crystal defect
Definition: A crystal defect is an interruption of the regular arrangement of atoms in a crystal.
Explanation: **Point** defects (vacancy, interstitial), **line** defects (dislocation), **plane** defects (stacking fault), **volume** defects (precipitate).
Simple example: A missing person, a wrong row, a wrong block in a parade.
Scientific example: A missing atom (vacancy) is a **Schottky** defect. An atom that moved from its place into a gap is a **Frenkel** defect.
:::

The ingot is ground, given a flat or notch, sliced with a diamond saw, etched and polished.

Silicon has the **diamond structure**: 8 atoms per unit cell, lattice constant 0.543 nm, $5\times10^{22}$ atoms/cm³.

- **(100)** wafers: used for MOS, because the interface has fewest defects.
- **(111)** wafers: most closely packed; used earlier for bipolar.

**Miller indices** in three steps: take the intercepts, turn them upside down, clear the fractions. Intercepts 1, 2, ∞ give 1, ½, 0, which is **(210)**.

Defects: **point** (vacancy, interstitial, Frenkel, Schottky), **line** (dislocation), **plane** (stacking fault, grain boundary), **volume** (precipitate).

## Epitaxy

::: define Epitaxy
Definition: Epitaxy is the growth of a thin crystalline layer on a crystalline substrate such that the layer continues the crystal structure of the substrate.
Explanation: **Homoepitaxy**: same material. **Heteroepitaxy**: another material with nearly the same lattice constant.
Simple example: Bricks laid exactly on the pattern of the row below.
Scientific example: A lightly doped layer on a heavily doped wafer, or AlGaAs on GaAs by MBE.
:::

**Epitaxy** means growing a thin crystal layer that **copies the substrate**. The layer can have different doping, for example a light layer on a heavily doped wafer.

- **Homoepitaxy:** same material. **Heteroepitaxy:** different material (GaAs on AlGaAs).

| Method | How | Notes |
|---|---|---|
| **VPE** (CVD) | gases such as SiCl₄ or SiH₄ with H₂ at about 1000 to 1200 °C | usual for silicon |
| **LPE** | from a melted solution | old, cheap, for LEDs |
| **MBE** | beams of atoms in ultra-high vacuum | slow, low temperature (about 500 °C), atomic control |
| **MOCVD** | metal-organic gases | mass production of LEDs and lasers |

During hot epitaxy, dopants may move from the substrate into the new layer. This is **autodoping** or **out-diffusion**.

::: check Which method would you choose for a laser with layers only 5 nm thick, in a research lab?
**Idea.** 5 nm is only about 20 atomic layers. The method must be slow and cool.

**Step 1.** Czochralski and float zone give large crystals, not layers.

**Step 2.** VPE is quick and hot: layers mix at their borders.

**Step 3.** MBE works in ultra-high vacuum, about one atomic layer in a second, at 500 to 700 °C.

**Answer.** **MBE.** In the factory, where many wafers are needed, **MOCVD** is used.

**Remember.** Exact and slow: MBE. Mass production: MOCVD.
:::

## Also asked in the exam

**Number of defects at temperature T:** $N_d=A\,e^{-E_a/kT}$. More heat, more defects.

**Stacking fault:** the most common area defect in silicon. It lies on {111} planes. **Segregation coefficient:** $k_0=C_S/C_l$. **Why Czochralski?** Large diameter, low cost.

::: exam
Asked before: the definition $K=C_S/C_L$ in zone refining. Other favourites: CZ against FZ (oxygen, purity), Miller indices, and which epitaxy gives atomic control.
:::

::: shortcut
- **CZ has a crucible → oxygen. FZ has none → pure.**
- **$k_0<1$ → tail richer, $k_0>1$ → head richer.** Boron (0.8) is the most even.
- **Defects:** Schottky = gone, Frenkel = moved.
- **Flats:** the primary flat shows the direction, the secondary flat the type.
:::

::: mistake
- **Writing $k_0=C_L/C_S$.** Solid is on top.
- **"FZ uses a purer crucible."** It uses no crucible.
- **"Faster pulling gives a bigger crystal."** It gives a thinner one.
:::

::: summary
- Sand → MGS → SiHCl₃ → EGS → single crystal.
- CZ: quartz crucible, oxygen, large, cheap. FZ: no crucible, pure, power devices.
- $k_0=C_S/C_L$, usually below 1.
- $C_S=k_0C_0(1-X)^{k_0-1}$.
- MOS uses (100).
- Epitaxy copies the substrate; MBE gives atomic control.
:::
