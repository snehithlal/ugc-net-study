## The story

::: story The dam that is allowed to overflow
A dam holds back water. If the water rises too high, an ordinary wall breaks and the town floods. But a clever engineer builds a **spillway**. When the water reaches exactly that height, the extra flows out safely, and the level stays fixed.

An ordinary diode in reverse is the plain wall. A **Zener diode** is the dam with a spillway. We *want* it to break down, at a voltage we choose, and the voltage stays steady there.

The **tunnel diode** is stranger still. Its wall is so thin that electrons do not climb over it. They simply appear on the other side.
:::

## What is breakdown?

In reverse bias only a tiny leakage current flows. Raise the reverse voltage and, at one point, the current suddenly shoots up. This is **breakdown**. It does not harm the diode if a resistor limits the current. Only heat kills it.

There are two different reasons for breakdown.

## Zener breakdown

The diode is **heavily doped** on both sides, so the depletion layer is very thin. Even a small voltage across a thin layer makes a huge field, about $10^6$ V/cm. The field pulls electrons straight out of their bonds, and they **tunnel** across.

- Happens **below about 5 V**.
- When hot, the gap shrinks and tunnelling becomes easier. So the breakdown voltage **falls**: a **negative** temperature coefficient.

## Avalanche breakdown

The diode is **lightly doped**, so the layer is wide. A carrier runs a long way, gains speed, and hits an atom hard enough to free a new pair. Those hit more atoms. It grows like a snow slide. This is **impact ionisation**.

- Happens **above about 6 V**.
- When hot, atoms shake more and carriers lose energy in small collisions. A higher voltage is needed: a **positive** temperature coefficient.

The multiplication factor is

$$M=\frac{1}{1-(V/V_{BR})^n}$$

| | Zener | Avalanche |
|---|---|---|
| Doping | heavy | light |
| Depletion layer | thin | wide |
| Voltage | below about 5 V | above about 6 V |
| Cause | tunnelling in a high field | impact ionisation |
| Temperature coefficient | negative | positive |
| Curve | soft knee | sharp knee |

::: check A voltage reference must not change with temperature. Which Zener voltage would you pick?
About **5 to 6 V**. Both effects are present there and their temperature changes cancel.
:::

## Zener diode as a regulator

{{fig:zener-reg}}

The Zener sits in parallel with the load, in reverse. As long as some current flows in it, the output stays at $V_Z$.

$$I_S=\frac{V_{in}-V_Z}{R_S}\qquad I_L=\frac{V_Z}{R_L}\qquad I_Z=I_S-I_L$$

If the load takes less current, the Zener takes more. The total $I_S$ stays the same.

::: example a Zener regulator
**Question.** $V_{in}=20$ V, $R_S=500$ Ω, $V_Z=10$ V, $R_L=1$ kΩ. Find the Zener current and its power.

**Step 1.** Check that it works: without the Zener the load would get $20\times\frac{1000}{1500}=13.3$ V. This is above 10 V, so the Zener is on.

**Step 2.** $I_S=(20-10)/500=20$ mA.

**Step 3.** $I_L=10/1000=10$ mA.

**Step 4.** $I_Z=20-10=\mathbf{10\ mA}$.

**Step 5.** $P_Z=V_ZI_Z=10\times10=\mathbf{100\ mW}$.
:::

## Tunnel diode

Leo Esaki made it in 1957, so it is also called the **Esaki diode**. Both sides are **extremely heavily doped** (about $10^{19}$ to $10^{20}$ cm⁻³). Two things follow:

- The depletion layer is only about **10 nm** thick, so electrons can tunnel.
- The Fermi level is **inside the bands** on both sides (degenerate).

{{fig:tunnel-iv}}

Read the curve like a story:

1. **Small forward voltage:** filled states on the N side face empty states on the P side. Electrons tunnel, and current rises to the **peak** $I_P$.
2. **More voltage:** the bands slide apart. Fewer filled states face empty ones, so current **falls**, down to the **valley** $I_V$. Voltage up and current down means **negative resistance**.
3. **Still more voltage:** ordinary diode current takes over and rises.

- Tunnelling is almost instant, so the tunnel diode is **very fast**. It is used in microwave oscillators.
- It uses **majority carriers** and is made of Ge or GaAs, because their peak to valley ratio is high.
- It also conducts well in reverse. It has no blocking direction.

::: example negative resistance
**Question.** A tunnel diode has a peak of 10 mA at 50 mV and a valley of 1 mA at 350 mV. Find the average resistance between them.

**Step 1.** *Formula.* $R=\dfrac{\Delta V}{\Delta I}$: change of voltage ÷ change of current.

**Step 2.** *Voltage.* From 50 to 350 mV: $+300$ mV.

**Step 3.** *Current.* From 10 to 1 mA: $-9$ mA. It **falls**.

**Step 4.** *Divide.* $\dfrac{300}{-9}=\mathbf{-33\ \Omega}$.

**What does it mean?** More voltage, less current. That is what "negative resistance" says.
:::

## Also asked in the exam

**Who made it:** Shockley: junction transistor (BJT). **Kilby:** first integrated circuit (1958). **Esaki:** tunnel diode. **Lilienfeld:** early idea of the field-effect transistor.

**Tunnel diode, resistive cut-off:** $f_r=\dfrac{1}{2\pi RC}\sqrt{\dfrac{R}{R_s}-1}$.

**Bar of the symbol:** p-n: straight. Zener: like a Z. Schottky: like an S. Tunnel: like a bracket.

**Width of the depletion layer:** ordinary diode about 1 µm, tunnel diode about 0.01 µm (100 Å). If the options offer only 0.1 µm, take it as the nearest.

::: exam
Assertion and reason questions love this topic. Typical traps: the tunnel diode's negative resistance comes from fewer matching states, **not** from the rise after the valley. A Zener has no negative resistance.
:::

::: mistake
- **"Breakdown destroys the diode."** Only too much heat does.
- **Swapping the temperature signs.** Zener negative, avalanche positive.
- **Forgetting to check** if the Zener is on at all.
- **"Negative resistance means negative $V/I$."** Only the **slope** is negative.
:::

::: summary
- Zener: heavy doping, thin layer, under 5 V, tunnelling, negative coefficient.
- Avalanche: light doping, over 6 V, impact ionisation, positive coefficient.
- Regulator: $I_Z=(V_{in}-V_Z)/R_S-V_Z/R_L$.
- Tunnel diode: degenerate doping, negative resistance from peak to valley, very fast.
- Three currents: tunnelling, excess, thermal.
:::
