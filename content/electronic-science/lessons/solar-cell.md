## The story

::: story The playground slide
Children wander on a playground. At one place there is a slide. Whoever wanders to its top slips down, and cannot easily climb back up. At the bottom a crowd collects.

In a **solar cell**, sunlight wakes up electrons and holes. The **junction field** is the slide. It sends electrons to the N side and holes to the P side. The two crowds make a voltage. Join a wire and they rush round the circuit to meet each other. That rush is your electricity.
:::

## How it works

::: define Photovoltaic effect
Definition: The photovoltaic effect is the generation of a voltage and a current in a material when it is exposed to light.
Explanation: Photons with $h\nu>E_g$ make electron-hole pairs. The field of the junction pulls electrons to N and holes to P before they recombine.
Simple example: Rain falls on a roof, and the slope leads it to the two gutters.
Scientific example: A silicon cell of 156 × 156 mm gives about 0.6 V and 9 A in full sun.
:::

1. A photon with energy **more than $E_g$** enters and makes an electron-hole pair.
2. Pairs made in the depletion region, or within a diffusion length of it, reach the junction.
3. The built-in field separates them: electrons to N, holes to P.
4. The P side becomes positive and the N side negative. This is the **photovoltaic effect**.

A solar cell has **no battery** attached. A photodiode is similar but works with a reverse bias, to detect light quickly.

## The I-V curve

::: define Short circuit current and open circuit voltage
Definition: The short circuit current is the current of the illuminated cell when its voltage is zero. The open circuit voltage is its voltage when the current is zero.
Explanation: $I_{sc}\approx I_L$ grows in step with the light. $V_{oc}=\dfrac{\eta kT}q\ln\left(\dfrac{I_L}{I_0}+1\right)$ grows only with its logarithm.
Simple example: The strongest flow with an open tap, and the highest pressure with a closed one.
Scientific example: $I_L=3$ A and $I_0=10^{-10}$ A: $V_{oc}=0.026\ln(3\times10^{10})=0.63$ V.
:::

A solar cell is a diode with a light current $I_L$ flowing the other way:

$$I=I_L-I_0\left(e^{V/\eta V_T}-1\right)$$

{{fig:solar-iv}}

- **Short circuit** ($V=0$): $I_{sc}=I_L$. It grows in proportion to the light.
- **Open circuit** ($I=0$):

$$V_{oc}=\eta V_T\ln\left(\frac{I_L}{I_0}+1\right)$$

It grows only slowly (as a logarithm) with light. For silicon it is about 0.6 V.

The curve lies in the **fourth quadrant** when drawn as a diode: voltage positive and current negative. That means it **gives** power.

## Fill factor and efficiency

::: define Fill factor
Definition: The fill factor is the ratio of the maximum power of a solar cell to the product of its open circuit voltage and short circuit current.
Explanation: $FF=\dfrac{V_mI_m}{V_{oc}I_{sc}}$. The efficiency is $\eta=\dfrac{V_{oc}I_{sc}FF}{P_{in}}$. Standard light: 1000 W/m², AM 1.5, 25 °C.
Simple example: How much of a box is really filled.
Scientific example: $0.5\text{ V}\times2.8\text{ A}=1.4$ W and $0.6\times3=1.8$ W: $FF=\dfrac{1.4}{1.8}=0.78$.
:::

The best working point gives the most power: $P_m=V_mI_m$. It is always less than the box $V_{oc}\times I_{sc}$.

$$FF=\frac{V_mI_m}{V_{oc}I_{sc}}\qquad\eta=\frac{P_m}{P_{in}}=\frac{FF\,V_{oc}I_{sc}}{P_{in}}$$

A good silicon cell has FF of 0.7 to 0.85. Fill factor tells how **square** the curve is.

::: example efficiency
**Question.** A cell of 100 cm² has $V_{oc}=0.6$ V, $I_{sc}=3.5$ A and FF = 0.8. Sunlight is 1000 W/m². Find the efficiency.

**Step 1.** *Largest power.* $P_m=FF\times V_{oc}\times I_{sc}=0.8\times0.6\times3.5=1.68$ W.

**Step 2.** *Area in m².* 100 cm² = 0.01 m².

**Step 3.** *Light on the cell.* $1000\times0.01=10$ W.

**Step 4.** *Efficiency.* $\dfrac{1.68}{10}=\mathbf{16.8\%}$.

**Shortcut.** Full sun = 0.1 W for each cm².
:::

## What reduces the efficiency

- Photons **below** the gap pass through and are lost.
- Photons far **above** the gap waste the extra energy as heat.
- Some light is **reflected**. An anti-reflection coat (Si₃N₄) and a rough surface help.
- Pairs **recombine** before they are collected.
- **Series resistance** (contacts, thin top layer) and **shunt resistance** (leaks): both lower the fill factor. Ideal: $R_s=0$ and $R_{sh}=\infty$.
- **Heat:** $V_{oc}$ falls by about 2 mV per °C, so cells work worse when hot.

The best gap for sunlight with a single junction is about **1.1 to 1.5 eV**. Silicon (1.12) and GaAs (1.42) are both good. The theoretical limit is about 33% (**Shockley-Queisser limit**).

::: check On a hot sunny afternoon, does a panel give more or less than the same light on a cold day?
**Idea.** Look at current and voltage separately.

**Step 1.** *Current.* $I_{sc}$ depends on the light: about the same (it even rises a little).

**Step 2.** *Voltage.* $V_{oc}$ falls by about **2 mV for each °C** in each cell, because $I_0$ grows quickly.

**Example.** 60 cells, 40 °C hotter: $60\times2\text{ mV}\times40=4.8$ V less, of about 37 V: 13%.

**Answer.** **Less** power on the hot day.

**Remember.** Hot → voltage down, power about −0.4% for each °C. More light → current up.
:::

## Kinds of solar cell

- **Crystalline silicon:** the most common, about 20% or more.
- **Thin film:** amorphous silicon, CdTe, CIGS. Cheap and flexible.
- **Multi-junction (tandem):** several gaps stacked, each catching a part of the spectrum. The most efficient; used in satellites.
- **Dye-sensitised, organic, perovskite:** newer types.

Cells in **series** add voltage. Cells in **parallel** add current. If one cell of a series is shaded it can overheat (a hot spot), so **bypass diodes** are added.

## What the papers keep asking

1. **Power:** $P_m=V_{oc}I_{sc}FF$. **Fill factor** is $\dfrac{V_mI_m}{V_{oc}I_{sc}}$, not upside down.
2. **Open-circuit voltage:** $V_{oc}=V_T\ln\left(\dfrac{I_L}{I_0}+1\right)$.
3. **More light:** $I_{sc}$ rises **in proportion**, $V_{oc}$ only with the **logarithm**.
4. **Best gap:** 1 to 1.7 eV (about 1.4 is ideal).
5. **Several junctions, top to bottom:** largest gap on top: GaInP → GaInAs (GaAs) → Ge.
6. **CIGS, CdTe, a-Si:** thin-film cells.

## More solved examples

::: try fill factor and efficiency
$V_{oc}=0.6$ V, $I_{sc}=3.5$ A, best point 0.5 V and 3.2 A. The cell has 100 cm², the light 1000 W/m². Find FF and the efficiency.
---
**Step 1.** *Largest power (best point).* $P_m=0.5\times3.2=1.6$ W.

**Step 2.** *Fill factor: compare with the box $V_{oc}\times I_{sc}$.* $\dfrac{1.6}{0.6\times3.5}=\dfrac{1.6}{2.1}=\mathbf{0.76}$.

**Step 3.** *Light.* $1000\text{ W/m}^2\times0.01\text{ m}^2=10$ W.

**Step 4.** *Efficiency.* $\dfrac{1.6}{10}=\mathbf{16\%}$.
:::

::: try open-circuit voltage
$I_L=50$ mA, $I_0=0.5$ nA, 300 K. Find $V_{oc}$. What happens with ten times more light?
---
**Step 1.** *Formula.* $V_{oc}=\dfrac{kT}q\ln\dfrac{I_L}{I_0}$.

**Step 2.** *Ratio.* $\dfrac{50\times10^{-3}}{0.5\times10^{-9}}=10^8$.

**Step 3.** *Logarithm.* $\ln10^8=18.4$.

**Step 4.** $0.026\times18.4=\mathbf{0.48\ V}$.

**Step 5.** *Ten times the light.* Only $0.026\ln10=0.06$ V more: 0.54 V. But the current is ten times larger.

**Shortcut.** 60 mV for each power of ten: 8 × 60 = 480 mV.
:::

::: try cells for a battery
A 12 V battery needs about 18 V to charge. One cell gives 0.5 V and 3 A at its best point. How many cells, and which power?
---
**Step 1.** In series the voltages add: $18/0.5=\mathbf{36}$ cells.

**Step 2.** The current stays 3 A: $18\times3=\mathbf{54\ W}$. This is why old panels had 36 cells.
:::

## Also asked in the exam

**Multijunction cell, top to bottom:** the largest band gap is on top. GaInP (1.9 eV) → AlGaAs or GaAs → GaInAs → Ge (0.67 eV).

::: exam
Direct number problems on $P_m$, FF and efficiency come often. So does "what happens to $V_{oc}$ and $I_{sc}$ when light or temperature changes".
:::

::: shortcut
- **Light ×2:** $I_{sc}$ ×2, $V_{oc}$ only +18 mV ($0.026\ln2$).
- **Series cells add voltage, parallel cells add current.** 36 cells × 0.5 V = 18 V.
- **Light area:** 1000 W/m² = 100 mW/cm². 100 cm² gets 10 W; 1.5 W out = 15%.
:::

::: mistake
- **Forgetting the area** when finding the input power.
- **"Double light doubles $V_{oc}$."** It doubles $I_{sc}$. $V_{oc}$ rises by only about 18 mV.
- **Adding a battery to the picture.** A solar cell *is* the source.
:::

::: summary
- $I=I_L-I_0(e^{V/\eta V_T}-1)$.
- $I_{sc}\propto$ light. $V_{oc}\propto\ln$(light).
- $FF=V_mI_m/V_{oc}I_{sc}$, $\eta=FF\,V_{oc}I_{sc}/P_{in}$.
- Hot: $V_{oc}$ falls. Ideal: $R_s=0$, $R_{sh}=\infty$.
- Best gap 1.1 to 1.5 eV. Fourth quadrant = gives power.
:::
