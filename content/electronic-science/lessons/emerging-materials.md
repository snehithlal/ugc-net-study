## The story

::: story Pencil marks that won a Nobel Prize
Write a line with a pencil. You have just rubbed off thin sheets of carbon. In 2004 two scientists in Manchester pressed sticky tape on graphite, peeled it, and peeled it again, until only **one layer of atoms** was left. This was **graphene**. In 2010 they won the Nobel Prize for it.

Silicon has served us for sixty years. But for very small, very hot, very high voltage or bendable devices, people look for other materials. Meet four of them here. For each one ask three questions: *what is its gap, what is it good at, and what is its problem?*
:::

## Graphene

::: define Graphene
Definition: Graphene is a single layer of carbon atoms arranged in a hexagonal (honeycomb) lattice.
Explanation: Conduction and valence band touch at the **Dirac points**, so the gap is zero, and near them energy grows **linearly** with $k$. The electrons behave as if they had no mass.
Simple example: One single sheet of a thick pad of paper (graphite).
Scientific example: Mobility up to about 200,000 cm²/V·s, thickness 0.34 nm. Without a gap a transistor cannot be switched off well.
:::

One layer of carbon atoms in a **honeycomb**. Each carbon joins three neighbours with strong **sp²** bonds. The fourth electron is free to move.

- **Zero band gap.** The two bands touch at the **Dirac points**. It is called a semimetal.
- Near these points $E$ is a **straight line** in $k$, not a parabola. So electrons behave as if they have **no mass** and move at about $10^6$ m/s.
- **Mobility** up to about 200,000 cm²/V·s (silicon: 1350).
- Conducts heat better than copper; stronger than steel for its weight; bendable; absorbs only 2.3% of light.
- **Problem:** with no gap, a transistor cannot be turned **off** well. Cutting it into narrow **nanoribbons**, or using two layers, opens a small gap.
- **Uses:** transparent electrodes, sensors, very high frequency transistors, batteries, supercapacitors.
- **Made by:** peeling (exfoliation), CVD on copper, heating SiC.

::: recall graphite, diamond and graphene are all carbon
Diamond: every carbon joins four others (sp³). Very hard, insulator, gap 5.5 eV. Graphite: many graphene sheets lying loosely on each other. The sheets slide, so it writes.
:::

## Carbon nanotubes (CNT)

::: define Carbon nanotube
Definition: A carbon nanotube is a hollow cylinder formed by a rolled sheet of graphene, with a diameter of about one to some tens of nanometres.
Explanation: The **chiral vector** $(n,m)$ says how it is rolled. If $n-m$ is a multiple of 3 it is metallic, otherwise semiconducting.
Simple example: Roll a sheet of squared paper straight or slanted: the pattern becomes different.
Scientific example: (9, 0): $9-0=9$, a multiple of 3: metallic. (8, 0): semiconducting.
:::

Roll a sheet of graphene into a tube about 1 nm wide.

- **SWCNT:** single wall. **MWCNT:** many tubes inside each other.
- The way it is rolled is given by the **chiral vector** $(n,m)$.

| Type | Condition | Behaviour |
|---|---|---|
| Armchair | $n=m$ | always metallic |
| Zigzag | $m=0$ | metallic only if $n$ is a multiple of 3 |
| Chiral | others | metallic if $n-m$ is a multiple of 3 |

**One rule covers all:** if $(n-m)$ is divisible by 3 it is **metallic**; otherwise it is a **semiconductor**. So about 1/3 are metallic and 2/3 are semiconducting. The gap is roughly $0.8/d$ eV with the diameter $d$ in nm: a thinner tube has a larger gap.

- Current can flow with almost no scattering (**ballistic transport**).
- Carries very large current density, about $10^9$ A/cm².
- **Uses:** CNT transistors, wiring, field emission tips, gas sensors, AFM tips, strong composites.
- **Problem:** metallic and semiconducting tubes grow mixed together and are hard to separate and place.
- **Made by:** arc discharge, laser ablation, CVD.

::: example metallic or not?
**Question.** Are the tubes (10, 4) and (10, 0) metallic?

**Step 1.** *Rule.* Take $n-m$. If 3 divides it without a rest, the tube is metallic.

**Step 2.** *(10, 4):* $10-4=6$, and $6\div3=2$ without a rest. [[Metallic]]

**Step 3.** *(10, 0):* $10-0=10$, and $10\div3$ leaves 1. [[Semiconducting]]
:::

## Zinc oxide (ZnO)

- **Gap 3.37 eV, direct**, II-VI compound, wurtzite crystal.
- **Exciton binding energy 60 meV**, larger than $kT$ (26 meV) at room temperature. So excitons survive at room temperature and it gives strong UV light. (GaN has about 25 meV.)
- Naturally **n-type**. A stable **p-type** is hard to make: this is its main problem.
- **Piezoelectric** and transparent.
- **Uses:** UV LEDs and detectors, transparent electrodes (Al-doped ZnO), gas sensors, varistors, piezo nanogenerators, thin film transistors.

## Silicon carbide (SiC)

- **Wide gap:** 3C 2.36 eV, 6H 3.0 eV, 4H 3.26 eV. All **indirect**. Different stackings are called **polytypes**; there are more than 200.
- **Breakdown field** about 10 times that of silicon (about 3 MV/cm).
- **Thermal conductivity** about 3 times that of silicon.
- It can work above 300 °C.
- Can grow its own SiO₂, like silicon.
- **Uses:** power MOSFETs and Schottky diodes for electric cars, trains, solar inverters.
- **Problem:** hard to grow and expensive; very hard to machine.

| | Si | 4H-SiC | GaN |
|---|---|---|---|
| Gap (eV) | 1.12 | 3.26 | 3.4 |
| Breakdown field (MV/cm) | 0.3 | about 3 | about 3.3 |
| Thermal conductivity (W/cm·K) | 1.5 | about 4.9 | about 1.3 to 2 |
| Best at | everything cheap | high power, hot | high frequency power |

::: check Why does a wide gap help in a power device?
**Idea.** Follow the chain from the gap to the resistance.

**Step 1.** Wide gap → an electron needs more energy to knock out another → a larger **breakdown field** (SiC about 10 times silicon).

**Step 2.** So for the same voltage the layer may be 10 times thinner and much more doped.

**Step 3.** Thin and well doped → much lower **on-resistance** → less heat.

**Step 4.** Wide gap → tiny $n_i$ → little leakage, works hot.

**Remember.** Wide gap = high voltage, high temperature, high frequency. SiC 3.26 eV, GaN 3.4 eV, against silicon 1.12 eV.
:::

Other names you may meet: **MoS₂** (2D, gap 1.8 eV as a single layer, direct), **perovskites** (solar cells), **organic semiconductors** (flexible displays), **Ga₂O₃** (gap about 4.8 eV).

## Also asked in the exam

**Density of states by dimension:** 3D: $\sqrt E$. 2D (well): steps. 1D (wire): $1/\sqrt E$ peaks. 0D (dot): sharp lines. **Hybridisation:** graphene is sp², diamond is sp³.

**Band gaps from small to large:** Ge 0.66 → Si 1.12 → GaAs 1.42 → SiC about 3 → GaN 3.4 → diamond 5.5 → AlN about 6.2 eV. A gap above about 3 eV is called **wide**: good for high voltage, high temperature and UV light.

::: exam
Band gap order (Ge, Si, GaAs, SiC, GaN, ZnO, diamond), "graphene has zero gap", the $(n-m)/3$ rule, and which material suits high power.
:::

::: shortcut
- **CNT (n, m):** $n=m$ armchair, always metallic. $m=0$ zigzag. Otherwise chiral.
- **Metallic if $n-m$ is a multiple of 3.** One third of all kinds.
- **Gap of a tube:** about $\dfrac{0.8}{d(\text{nm})}$ eV.
:::

::: mistake
- **"All nanotubes are metals."** Only about one third.
- **"Graphene replaces silicon in processors."** It has no gap, so it cannot switch off.
- **"SiC is good for LEDs."** Its gap is indirect; it is a power material.
:::

::: summary
- Graphene: one layer, zero gap, linear E-k, highest mobility.
- CNT: $(n-m)$ divisible by 3 means metallic; armchair always metallic.
- ZnO: 3.37 eV direct, exciton 60 meV, n-type, piezoelectric, UV.
- SiC: 3.26 eV (4H) indirect, 10 times the breakdown field, power devices.
:::
