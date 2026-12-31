## The story

::: story The idea that MIT gave away
In 1938 Arthur Ruge at MIT wanted to know how a model water tank bends in an earthquake. He took a very thin wire, glued it on the tank and measured its resistance. When the tank stretched, the wire stretched, and its resistance rose. It was so simple that MIT's committee said the idea was "interesting" but not likely to be of commercial use, and gave him all the rights.

Today the **strain gauge** sits in each kitchen scale, truck weighbridge and aeroplane wing. The change is tiny, a thousandth or less, so it needs a special friend to be seen: the **bridge**. Both are in this lesson.
:::

## The big idea

::: define Transducer
Definition: A transducer is a device that converts one form of energy or physical quantity into another, usually into an electrical signal.
Explanation: **Active** (self-generating): thermocouple, piezo, photovoltaic. **Passive** (needs a supply): strain gauge, RTD, thermistor, LVDT.
Simple example: A translator from the language of heat to the language of volts.
Scientific example: A sensor feels; an **actuator** (inverse transducer) acts.
:::

::: idea
A **transducer** is a translator. It turns something physical, like heat, force or movement, into an electrical signal that a circuit can read.

Often the change is tiny, like one part in a thousand. The **Wheatstone bridge** is like a balance scale: it ignores the big common weight and shows only the small difference.
:::

::: recall resistance of a wire
$R=\rho L/A$. Stretch a wire and it becomes longer and thinner. Both make $R$ rise. That one idea explains the strain gauge.
:::

## Kinds of transducers

- **Active (self-generating):** makes its own voltage. Thermocouple, piezoelectric crystal, photovoltaic cell, tachogenerator.
- **Passive:** needs an outside supply. Strain gauge, RTD, thermistor, LVDT, capacitive sensor, LDR.
- **Primary:** senses first (a Bourdon tube turns pressure into movement). **Secondary:** converts that movement to a signal (an LVDT).

| Transducer | What changes | Measures |
|---|---|---|
| Potentiometer | resistance | displacement |
| Strain gauge | resistance | strain, force, pressure |
| RTD, thermistor | resistance | temperature |
| LVDT | magnetic coupling | displacement |
| Capacitive | capacitance | displacement, level, pressure |
| Piezoelectric | charge | **changing** force, vibration |
| Thermocouple | voltage (Seebeck effect) | temperature |
| Hall sensor | voltage | magnetic field, current |

A piezoelectric crystal cannot measure a **steady** force, because its charge leaks away.

## Strain gauge

::: define Gauge factor
Definition: The gauge factor of a strain gauge is the ratio of the relative change of its resistance to the strain that causes it.
Explanation: $G_f=\dfrac{\Delta R/R}{\Delta L/L}=1+2\nu+\dfrac{\Delta\rho/\rho}\varepsilon$. Metals about 2, semiconductors 100 to 200 (**piezoresistive** effect).
Simple example: Pull a rubber band: longer and thinner.
Scientific example: ν = 0.3 without change of ρ: $G_f=1.6$.
:::

**Strain** is the fraction by which something stretches: $\varepsilon=\Delta L/L$. It has no unit. **Microstrain** means $10^{-6}$.

$$G_f=\frac{\Delta R/R}{\varepsilon}=1+2\nu+\frac{\Delta\rho/\rho}{\varepsilon}$$

- $1$ comes from the wire getting longer
- $2\nu$ comes from it getting thinner ($\nu$ is Poisson's ratio)
- the last term comes from resistivity changing: the **piezoresistive** effect

Metal gauges have $G_f\approx2$. **Semiconductor gauges reach 100 or more**, but they are sensitive to temperature and less linear.

::: example resistance change
**Question.** $R=120$ Ω, $G_f=2$, strain = 500 microstrain. Find $\Delta R$.

**Step 1.** *Formula.* $\Delta R=G_f\,\varepsilon\,R$.

**Step 2.** *Units first.* 500 microstrain = $500\times10^{-6}$ = 0.0005.

**Step 3.** *Put in.* $\Delta R=2\times0.0005\times120=\mathbf{0.12\ \Omega}$.

**What does it mean?** From 120 to 120.12 Ω. An ordinary ohmmeter would miss this. We need a bridge.
:::

## Wheatstone bridge

::: define Wheatstone bridge
Definition: A Wheatstone bridge is a circuit of four resistors in a square that measures an unknown resistance by comparison, with zero current through the detector at balance.
Explanation: $\dfrac{R_1}{R_2}=\dfrac{R_3}{R_4}$. The balance does **not** depend on the supply. Range about 1 Ω to 1 MΩ.
Simple example: A pair of scales.
Scientific example: For less than 1 Ω: **Kelvin** double bridge. Very high: megger.
:::

{{fig:bridge}}

Balanced when

$$\frac{R_1}{R_2}=\frac{R_3}{R_4}$$

At balance the meter reads zero, and the supply voltage does **not** matter.

::: example find the unknown
**Question.** A bridge is balanced with $R_1=100$ Ω, $R_2=250$ Ω, $R_3=40$ Ω. Find $R_4$.

**Step 1.** *Rule of balance.* $\dfrac{R_1}{R_2}=\dfrac{R_3}{R_4}$.

**Step 2.** *Multiply crosswise.* $R_1R_4=R_2R_3$, so $R_4=\dfrac{R_2R_3}{R_1}$.

**Step 3.** *Put in.* $\dfrac{250\times40}{100}=\mathbf{100\ \Omega}$.
:::

**Off balance**, with four equal arms and small changes:

| Active gauges | Output |
|---|---|
| 1 (quarter bridge) | $V_o\approx\dfrac{E}{4}G_f\varepsilon$ |
| 2 (half bridge) | $\dfrac{E}{2}G_f\varepsilon$ |
| 4 (full bridge) | $E\,G_f\varepsilon$ |

In half and full bridges, gauges that stretch and gauges that shrink are put in neighbouring arms so that their effects add. Temperature affects all of them alike, so it **cancels**. A **dummy gauge** does the same job in a quarter bridge.

::: example bridge output
**Question.** A bridge with 10 V has one active strain gauge, $G_f=2$, strain 1000 microstrain. Find the output.

**Step 1.** *Formula.* $V_o=\dfrac E4\,G_f\,\varepsilon$.

**Step 2.** *Units first.* 1000 microstrain = $10^{-3}$.

**Step 3.** *Put in.* $\dfrac{10}4\times2\times10^{-3}=5\times10^{-3}$ V $=\mathbf{5\ mV}$.

**Remember.** With four active gauges it is 20 mV. An **instrumentation amplifier** then boosts it.
:::

## LVDT

::: define LVDT
Definition: A linear variable differential transformer (LVDT) is an inductive transducer that converts a linear displacement into an alternating voltage, by a movable core between one primary and two secondary coils.
Explanation: The secondaries are in series **opposition**: $V_o=V_{s1}-V_{s2}$, zero in the middle (**null**). The phase turns by 180° when the core crosses the middle.
Simple example: Two people pull a rope; in the middle nobody wins.
Scientific example: No friction, long life, range from µm to some 25 cm.
:::

A **linear variable differential transformer** has one primary coil, two secondary coils and a moving iron core.

- The secondaries are joined in **series opposition**, so the output is $V_{s1}-V_{s2}$.
- Core at the centre: output is (nearly) zero. This is the **null position**.
- Core moves: output grows **linearly**, and its **phase** tells the direction.
- No rubbing contact, so it lasts long and resolves very fine movement.
- It needs AC and is affected by stray magnetic fields.

::: example LVDT sensitivity
**Question.** An LVDT gives 6 V for a movement of 3 mm. Find the sensitivity. What movement gives 0.5 V?

**Step 1.** *Sensitivity = output ÷ input.* $\dfrac63=\mathbf{2\ V/mm}$.

**Step 2.** *Back from volts to mm.* $\dfrac{0.5}2=\mathbf{0.25\ mm}$.
:::

## Temperature sensors

::: define RTD, thermistor and thermocouple
Definition: An RTD is a metal whose resistance rises with temperature. A thermistor is a semiconductor whose resistance changes strongly, mostly falling, with temperature. A thermocouple gives a voltage from the temperature difference of two junctions of different metals.
Explanation: RTD: linear, exact (platinum). Thermistor: very sensitive, not linear. Thermocouple: widest range, needs **cold junction compensation**.
Simple example: A calm teacher, an excited child, and a traveller who has been everywhere.
Scientific example: Pt100 at 100 °C: 138.5 Ω. Type K: 41 µV/°C.
:::

| | RTD | Thermistor | Thermocouple |
|---|---|---|---|
| Material | platinum | metal oxides | two different metals |
| Resistance with heat | rises | usually falls (NTC) | not used |
| Strength | accurate, stable, linear | very sensitive | widest range, no supply |
| Weakness | costly, slow | very nonlinear, small range | small voltage, needs a reference junction |

RTD: $R_T=R_0(1+\alpha T)$. **Pt100** is 100 Ω at 0 °C with $\alpha\approx0.00385$ per °C.

::: example Pt100
**Question.** What is the resistance of a Pt100 at 50 °C? (α = 0.00385)

**Step 1.** *Formula.* $R=R_0(1+\alpha T)$, with $R_0=100$ Ω.

**Step 2.** *The bracket.* $0.00385\times50=0.1925$, so 1.1925.

**Step 3.** *Put in.* $100\times1.1925=\mathbf{119.25\ \Omega}$.
:::

## What the papers keep asking

1. **Active or passive?** *Active* (makes its own voltage): thermocouple, piezoelectric crystal, photovoltaic cell, moving coil. *Passive* (needs a supply): strain gauge, RTD, thermistor, LVDT, LDR, potentiometer.
2. **Inverse transducer:** electrical in, mechanical out. A **piezoelectric crystal** works both ways.
3. **Gauge factor:** $G=\dfrac{\Delta R/R}{\Delta l/l}=1+2\nu$, where $\nu=\dfrac{\Delta D/D}{\Delta l/l}$.
4. **Piezoelectric numbers:** voltage, force, g and d.
5. **Match** a gauge with what it measures.

**Piezo in four lines**

- Pressure $P=F/A$.
- Voltage sensitivity $g=\dfrac{E}{P}=\dfrac{V/t}{F/A}$ (Vm/N).
- Charge sensitivity $d=\varepsilon_0\varepsilon_r\,g$ (C/N).
- Charge $Q=dF$, capacitance $C=\varepsilon_0\varepsilon_rA/t$, $V=Q/C$.

## More solved examples

::: try strain gauge and bridge
A 120 Ω gauge with G = 2 is stretched by 500 microstrain. Find ΔR, and the output of a bridge with 5 V and one active gauge.
---
**Step 1.** $\dfrac{\Delta R}R=2\times500\times10^{-6}=10^{-3}$. $\Delta R=\mathbf{0.12\ \Omega}$.

**Step 2.** $V_o=\dfrac54\times10^{-3}=\mathbf{1.25\ mV}$. With four active gauges: 5 mV.
:::

::: try Poisson and gauge factor
A wire of 20 mm length and 2 mm diameter becomes 0.5 mm longer and 0.015 mm thinner. Find ν and G.
---
**Step 1.** Length: $0.5/20=0.025$. Diameter: $0.015/2=0.0075$.

**Step 2.** $\nu=0.0075/0.025=\mathbf{0.3}$.

**Step 3.** $G=1+2\times0.3=\mathbf{1.6}$.
:::

::: try a piezoelectric crystal
A crystal of 10 mm × 10 mm and 2 mm thickness has g = 0.05 Vm/N and $\varepsilon_r=1000$. A force of 20 N presses on it. Find the voltage, d and the charge.
---
**Step 1.** $P=\dfrac{20}{10^{-4}}=2\times10^5$ N/m².

**Step 2.** $V=g\,t\,P=0.05\times0.002\times2\times10^5=\mathbf{20\ V}$.

**Step 3.** $d=\varepsilon_0\varepsilon_rg=8.85\times10^{-12}\times1000\times0.05=\mathbf{443\ pC/N}$.

**Step 4.** $Q=dF=443\times20=\mathbf{8.9\ nC}$.
:::

::: try sort them
Thermocouple, LVDT, photovoltaic cell, strain gauge, moving coil generator, RTD: which are active?
---
Ask: "Does it give a voltage with no battery?"

**Active:** thermocouple, photovoltaic cell, moving coil generator.

**Passive:** LVDT, strain gauge, RTD.
:::

## Also asked in the exam

**Hall coefficient:** $K_H=\dfrac{1}{nq}$. Few carriers give a large value. So: silicon, then tellurium, then iron, then arsenic.

**Piezoelectric materials:** quartz, Rochelle salt, barium titanate, lead zirconate titanate (PZT), **lithium sulphate**. They also work in reverse: a voltage makes them move.

**Pirani gauge:** a hot wire cooled by gas (vacuum, gas flow). **Dielectric gauge:** liquid level, thickness. **Resistance hygrometer:** humidity. **Moving coil:** velocity.

**Piezoelectric** transducers cannot measure static values, because the charge leaks away. **Strain gauges** for quick signals need no temperature compensation.

**Ionisation chamber:** $I_s=N_0SLPe$. **Capacitor microphone:** good frequency response, linear, large range.

**Three light sensors compared**

| | Works by | Speed | Current |
|---|---|---|---|
| **LDR** | light makes carriers, so the resistance **falls** (photoconductive) | slow | changes much |
| **Photodiode** | carriers made in a reverse-biased junction | **fastest** | small (µA) |
| **Phototransistor** | the same, then multiplied by β | slower than the photodiode | large (mA) |

A photodiode has two ways of working: **photoconductive** (reverse bias, fast) and **photovoltaic** (no bias, like a solar cell).

::: shortcut
- **Quarter bridge:** $V_o=\dfrac{V\,G_f\varepsilon}4$. Half bridge ×2, full bridge ×4.
- **Pt100:** +0.385 Ω for each °C. 119 Ω → about 50 °C.
- **Self-generating?** Thermocouple, piezo, solar cell. All others need a supply.
:::

::: mistake
- **Calling a strain gauge active.** It needs a supply, so it is passive.
- **Forgetting that microstrain is $10^{-6}$.**
- **Using a piezo sensor for a steady load.**
- **Confusing the words:** *active gauge* in a bridge means "the one being strained", not "self-generating".
- **"The supply voltage changes the balance point."** It does not.
:::

::: summary
- Active makes its own voltage; passive needs a supply.
- $G_f=(\Delta R/R)/\varepsilon$: about 2 for metal, over 100 for semiconductor.
- Balance: $R_1/R_2=R_3/R_4$.
- Output: quarter $E/4$, half $E/2$, full $E$, each times $G_f\varepsilon$.
- LVDT: series opposition, null at the centre, phase gives direction.
:::
