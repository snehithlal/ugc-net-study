## The story

::: story The step at the shop door
A shopkeeper wants customers to walk in and out freely. If the floor inside is level with the street, everyone passes both ways. If there is a high step at the door, people can jump down out of the shop easily, but climbing in is hard.

Every chip must be connected to the outside world with metal. Sometimes the metal meets the semiconductor at one level: that is an **ohmic contact**. Sometimes there is a step: that is a **Schottky contact**, and it works as a diode. The same metal can do either, depending on the semiconductor under it.
:::

## Two words you need: work function and electron affinity

::: define Work function
Definition: The work function is the minimum energy needed to move an electron from the Fermi level to the vacuum level, just outside the material.
Explanation: It is written $q\phi$ and measured in eV. The **electron affinity** $q\chi$ is the energy from the lower edge of the conduction band to the vacuum level.
Simple example: The depth of a well: how high must the bucket be lifted to get it out?
Scientific example: Aluminium 4.1 eV, gold 5.1 eV. The affinity of silicon is 4.05 eV.
:::

- **Work function $\phi$:** energy to take an electron from the **Fermi level** out into free space.
- **Electron affinity $\chi$:** energy to take an electron from the **conduction band edge** out into free space.

For a metal we use $\phi_m$. For a semiconductor we use $\phi_s$, which changes with doping, and $\chi$, which does not. Silicon has $\chi=4.05$ eV.

## What happens when they touch

Electrons move from the side with the **smaller work function** to the side with the larger one, until the Fermi levels are level.

**n-type with $\phi_m>\phi_s$:** electrons leave the semiconductor for the metal. They leave behind positive donor ions, so a **depletion layer** forms in the semiconductor. The bands bend up. Now there is a barrier: a **Schottky diode**.

**n-type with $\phi_m<\phi_s$:** electrons pile up in the semiconductor. No barrier: an **ohmic contact**.

| Semiconductor | $\phi_m>\phi_s$ | $\phi_m<\phi_s$ |
|---|---|---|
| n-type | Schottky (rectifying) | ohmic |
| p-type | ohmic | Schottky (rectifying) |

Learn the first row. The second row is simply the opposite.

{{fig:schottky}}

## Barrier heights

::: define Schottky barrier
Definition: A Schottky barrier is the potential barrier for carriers at the contact of a metal and a semiconductor.
Explanation: Ideal, for n-type: $\phi_B=\phi_m-\chi$. It rectifies like a diode, but only **majority** carriers flow.
Simple example: A step at the door: you can jump down easily, but not up.
Scientific example: Gold on silicon, ideal: $5.1-4.05=1.05$ eV. Measured is about 0.8 eV, because surface states **pin** the Fermi level.
:::

Seen from the metal (n-type):

$$\phi_{B}=\phi_m-\chi$$

Seen from the semiconductor:

$$V_{bi}=\phi_m-\phi_s$$

For p-type: $\phi_{Bp}=E_g-(\phi_m-\chi)$. So the two barriers of one metal add up to the band gap: $\phi_{Bn}+\phi_{Bp}=E_g$.

::: example gold on silicon
**Question.** A metal with $\phi_m=4.75$ eV touches n-type silicon ($\chi=4.05$ eV, $\phi_s=4.25$ eV). Find the barrier height and the built-in potential.

**Step 1.** $\phi_m>\phi_s$ and it is n-type, so it is a Schottky contact.

**Step 2.** $\phi_B=4.75-4.05=\mathbf{0.70\ eV}$.

**Step 3.** $V_{bi}=4.75-4.25=\mathbf{0.50\ V}$.
:::

In real life the measured barrier differs a little. **Surface states** at the interface can fix the Fermi level at one place whatever the metal is. This is **Fermi level pinning**. The applied field also lowers the barrier slightly (**image force** or Schottky lowering).

## Current in a Schottky diode

Electrons that are hot enough jump over the barrier. This is **thermionic emission**:

$$J=A^*T^2e^{-\phi_B/kT}\left(e^{V/\eta V_T}-1\right)$$

$A^*$ is the Richardson constant. The shape is the same as a PN diode, but the reverse current is much larger.

| | Schottky diode | PN diode |
|---|---|---|
| Carriers | majority only | mainly minority (diffusion) |
| Stored charge | almost none | yes |
| Switching | very fast | slower |
| Forward drop | 0.2 to 0.3 V | 0.7 V |
| Reverse leakage | larger | small |
| Breakdown voltage | lower | higher |

That is why it is used in fast power supplies, mixers, microwave detectors and inside **Schottky TTL**, where it keeps the transistor out of saturation.

::: check Why is a Schottky diode faster than a PN diode?
**Idea.** What must happen before a diode can block?

**Step 1.** *PN diode.* In forward direction **minority carriers** are stored on both sides. When the voltage turns, they must first be removed: reverse recovery time, from some ns to µs.

**Step 2.** *Schottky diode.* Only **majority carriers** flow from the semiconductor into the metal. Nothing is stored.

**Answer.** It turns off almost at once.

**Remember.** Schottky: fast, small forward drop (0.2 to 0.4 V), but more leakage and a lower blocking voltage.
:::

## Measuring the barrier with capacitance

The depletion layer is like that of a one-sided junction, all in the semiconductor:

$$W=\sqrt{\frac{2\varepsilon_s(V_{bi}+V_R)}{qN_D}}\qquad\frac{1}{C^2}=\frac{2(V_{bi}+V_R)}{q\varepsilon_sN_DA^2}$$

Plot $1/C^2$ against reverse voltage and you get a **straight line**.

- **Intercept** on the voltage axis gives $V_{bi}$.
- **Slope** gives the doping $N_D$. Lighter doping gives a steeper line.

## How to make a good ohmic contact

::: define Ohmic contact
Definition: An ohmic contact is a contact between metal and semiconductor whose resistance is negligible and equal for both directions of current.
Explanation: Two ways: a metal with a low barrier, or very heavy doping (above $10^{19}$ cm⁻³), so that the barrier is thin and the electrons **tunnel**.
Simple example: An open door without a step.
Scientific example: Source and drain contacts of a MOSFET are made on n⁺ or p⁺ silicon.
:::

An ohmic contact must pass current both ways with very little drop.

1. Choose a metal with the right work function. This is hard in practice.
2. **Dope the surface very heavily (n⁺ or p⁺).** The barrier is still there but becomes so thin that electrons **tunnel** through it. This is the usual method.

Aluminium is a good example. On p-type or n⁺ silicon it makes an ohmic contact. On lightly doped n-type it makes a Schottky contact. So chips always put an n⁺ region under the metal.

## Also asked in the exam

**Surface states:** with very many of them the Fermi level at the surface is **pinned** about $E_g/3$ above the valence band. Then the barrier does not depend on the metal.

**Image force (Schottky effect):** $F=\dfrac{-q^2}{16\pi\varepsilon_0x^2}$, because the image charge is 2x away. It makes the barrier a little lower.

**Cut-off frequency of a Schottky diode:** $f_{co}=\dfrac{1}{2\pi R_FC_F}$.

**Forward voltage from small to large:** tunnel diode (peak near 0.1 V) → germanium about 0.2 V → Schottky about 0.3 V → silicon 0.7 V.

::: exam
Asked again and again: the $1/C^2$ plot, which contact forms for a given work function, and why Schottky diodes are fast.
:::

::: shortcut
- **n-type:** $\phi_m>\phi_s$ → Schottky (rectifies), $\phi_m<\phi_s$ → ohmic. For p-type exactly the other way round.
- **$\phi_{Bn}+\phi_{Bp}=E_g$.** In silicon: 0.8 eV on n means 0.32 eV on p.
- **Ohmic in practice:** dope heavily, let the electrons tunnel.
:::

::: mistake
- **Using $\phi_s$ for the barrier height.** Barrier uses $\chi$; built-in potential uses $\phi_s$.
- **Forgetting that p-type is the reverse case.**
- **"An ohmic contact has no barrier at all."** Usually it has a very thin one.
:::

::: summary
- n-type: $\phi_m>\phi_s$ Schottky, $\phi_m<\phi_s$ ohmic. p-type is opposite.
- $\phi_B=\phi_m-\chi$, $V_{bi}=\phi_m-\phi_s$, $\phi_{Bn}+\phi_{Bp}=E_g$.
- Majority carriers, no storage, 0.2 to 0.3 V, fast, more leakage.
- $1/C^2$ against $V$ is straight: intercept $V_{bi}$, slope doping.
- Heavy doping + tunnelling = ohmic contact.
:::
