## The story

::: story The dam that is allowed to overflow
A dam holds back water. If the water rises too high, an ordinary wall breaks and the town floods. But a clever engineer builds a **spillway**. When the water reaches exactly that height, the extra flows out safely, and the level stays fixed.

An ordinary diode in reverse is the plain wall. A **Zener diode** is the dam with a spillway. We *want* it to break down, at a voltage we choose, and the voltage stays steady there.

The **tunnel diode** is stranger still. Its wall is so thin that electrons do not climb over it. They simply appear on the other side.
:::

## What is breakdown?

::: define Breakdown
Definition: Breakdown is the sharp increase of the reverse current of a junction when the reverse voltage reaches a critical value.
Explanation: The voltage then stays almost constant. The junction is not destroyed, as long as the current, and so the heat, is limited.
Simple example: A dam that opens a spillway when the water is too high.
Scientific example: A 1N4007 diode is made to withstand 1000 V. A Zener diode is made to break down at an exact low voltage.
:::

In reverse bias only a tiny leakage current flows. Raise the reverse voltage and, at one point, the current suddenly shoots up. This is **breakdown**. It does not harm the diode if a resistor limits the current. Only heat kills it.

There are two different reasons for breakdown.

## Zener breakdown

::: define Zener breakdown
Definition: Zener breakdown is the direct tunnelling of valence electrons through the thin barrier of a heavily doped junction under a very strong electric field.
Explanation: Needs a field of about $10^6$ V/cm. Typical below 5 V. Its breakdown voltage **falls** with temperature (negative coefficient).
Simple example: A wall so thin that one can go straight through.
Scientific example: A 3.3 V Zener diode works this way.
:::

The diode is **heavily doped** on both sides, so the depletion layer is very thin. Even a small voltage across a thin layer makes a huge field, about $10^6$ V/cm. The field pulls electrons straight out of their bonds, and they **tunnel** across.

- Happens **below about 5 V**.
- When hot, the gap shrinks and tunnelling becomes easier. So the breakdown voltage **falls**: a **negative** temperature coefficient.

## Avalanche breakdown

::: define Avalanche breakdown
Definition: Avalanche breakdown is the multiplication of carriers in which accelerated electrons knock further electrons out of the lattice atoms (impact ionisation).
Explanation: Typical above 6 V, in lightly doped junctions. Its breakdown voltage **rises** with temperature (positive coefficient), because hot atoms stop the electrons earlier.
Simple example: One stone starts two, two start four: a landslide.
Scientific example: A 12 V "Zener" diode really works by avalanche. Near 5.6 V both effects cancel, and the voltage hardly depends on temperature.
:::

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
**Idea.** Compare the temperature behaviour of the two effects.

**Step 1.** Below about 5 V: Zener effect. Hot → smaller gap → easier tunnelling → voltage **falls**.

**Step 2.** Above about 6 V: avalanche. Hot → more collisions → electrons gain less energy → voltage **rises**.

**Step 3.** Between them both cancel.

**Answer.** About **5 to 6 V** (5.6 V is typical).

**Remember.** Zener: negative, avalanche: positive temperature coefficient. Another trick: a 6.8 V Zener (+2 mV/°C and more) in series with a forward diode (−2 mV/°C).
:::

## Zener diode as a regulator

::: define Voltage regulator
Definition: A voltage regulator is a circuit that keeps its output voltage constant although the input voltage or the load current changes.
Explanation: A Zener diode in breakdown is put **parallel** to the load. A series resistor takes the rest of the voltage. If the load takes less, the Zener takes more.
Simple example: An overflow pipe keeps the tank at one height.
Scientific example: 12 V input, 5 V Zener, $R_S=100$ Ω: total current $\dfrac{12-5}{100}=70$ mA. If the load takes 50 mA, 20 mA flow through the Zener.
:::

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

::: define Tunnelling
Definition: Tunnelling is the passage of a particle through a potential barrier that is higher than its energy. It is a quantum mechanical effect.
Explanation: The probability falls exponentially with the thickness of the barrier. In a **tunnel diode** both sides are degenerately doped (about $10^{19}$ to $10^{20}$ cm⁻³), so the barrier is only about 10 nm wide.
Simple example: A ball never rolls through a hill. An electron, which is also a wave, sometimes does.
Scientific example: Between peak and valley the current of a tunnel diode **falls** when the voltage rises: negative resistance, used in oscillators at GHz.
:::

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

::: shortcut
- **Is the Zener on?** Take it out, find the voltage at its place. Above $V_Z$: on. Below: treat it as open.
- **Order of currents:** first $I_S$, then $I_L$, and $I_Z=I_S-I_L$.
- **Heaviest doping:** tunnel diode > Zener > ordinary diode.
- **Negative resistance:** tunnel, Gunn, IMPATT, UJT, SCR.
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
