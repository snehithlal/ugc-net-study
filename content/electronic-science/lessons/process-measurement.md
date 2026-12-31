## The story

::: story A cup of tea in a factory
Making good tea needs the right water **temperature**, the right **amount**, the right time. A tea *factory* must do this for ten tonnes: how hot is the dryer, how much steam flows, what is the pressure in the boiler, how damp is the leaf? A few degrees too much, and the whole day's work tastes burnt.

Nobody can put a finger into a boiler. So for each of these there is a sensor that changes it into resistance, voltage or movement. This lesson is a tour through the control room.
:::

## Temperature

::: define Temperature scales and pyrometer
Definition: A pyrometer measures the temperature of a body from its thermal radiation, without touching it.
Explanation: **Stefan-Boltzmann:** $W=\sigma T^4$. For contact: RTD, thermocouple, thermistor, bimetal.
Simple example: You feel the warmth of a fire from afar.
Scientific example: Double the kelvin temperature: 16 times the radiation. For molten steel.
:::

| | **RTD (Pt100)** | **Thermistor (NTC)** | **Thermocouple** | IC (LM35) |
|---|---|---|---|---|
| Idea | metal resistance **rises** | oxide resistance **falls** strongly | two metals make a voltage | $V_{BE}$ of a transistor |
| Range | −200 to 850 °C | −50 to 150 °C | **−200 to 2300 °C** | −55 to 150 °C |
| Best at | **accuracy, linear** | **sensitivity** | high heat, fast, rugged | 10 mV/°C, easy |
| Weak | slow, costly | **not linear** | µV signals, needs cold junction | range |
| Supply | needed | needed | **none** | needed |

- **RTD:** $R=R_0(1+\alpha T)$, $\alpha=0.00385$/°C. **Three or four wires** cancel the lead resistance.
- **Thermistor:** $R=R_0e^{\beta(1/T-1/T_0)}$, T in kelvin.
- **Thermocouple (Seebeck effect):** $E=\alpha(T_h-T_c)$. Types: **K** (Chromel-Alumel, 41 µV/°C), **J** (Iron-Constantan), T (Copper-Constantan), **S, R** (Platinum-Rhodium, to 1600 °C). A cold junction correction is needed.
- **Peltier:** current heats or cools a junction. **Thomson:** along one wire.
- **Pyrometer:** heat radiation, without contact, $\propto T^4$. For molten steel.

::: example thermocouple
**Question.** A K type (41 µV/°C) has its cold junction at 25 °C and gives 8.2 mV. Find the hot temperature.

**Step 1.** *Units first.* 8.2 mV = 8200 µV.

**Step 2.** *Difference of temperature.* $\dfrac{8200}{41}=200$ °C.

**Step 3.** *Add the cold end.* $200+25=\mathbf{225}$ °C.

**Remember.** A thermocouple measures only the **difference** between its two ends.
:::

## Pressure

::: define Pressure
Definition: Pressure is the force for each unit of area. Its SI unit is the pascal (N/m²).
Explanation: $P=\rho gh$. **Absolute** = gauge + atmospheric. Elastic: **Bourdon tube**, bellows, diaphragm. Vacuum: **McLeod**, **Pirani**, ionisation gauge.
Simple example: High heels press deeper into the ground than flat shoes.
Scientific example: 1 atm = 101.3 kPa = 760 mm Hg. Bourdon: high pressure.
:::

1 atm = 101.3 kPa = 1.013 bar = **760 mm Hg (torr)** = 14.7 psi. Absolute = gauge + atmospheric.

- **Manometer:** $P=\rho gh$.
- **Elastic elements:** **Bourdon tube** (curved tube straightens; high pressure), **diaphragm**, **bellows** (low). + LVDT or strain gauge.
- **Piezoresistive** silicon.

**Vacuum:**

| Gauge | Range (torr) | Idea |
|---|---|---|
| **McLeod** | to $10^{-4}$ | squeezes a known volume (Boyle); **standard** for calibrating |
| **Pirani**, thermocouple gauge | $10^{-3}$ to 1 | less gas carries less **heat** |
| **Ionisation** | $10^{-3}$ to $10^{-11}$ | counts gas ions |

## Flow

::: define Flow rate
Definition: The volume flow rate is the volume of a fluid that passes a cross-section in one second.
Explanation: Differential pressure: $Q\propto\sqrt{\Delta P}$ (orifice, venturi, nozzle). **Electromagnetic:** $e=BDv$, linear, only for conducting liquids.
Simple example: Buckets filled in a minute.
Scientific example: Four times the pressure difference: twice the flow.
:::

{{fig:orifice}}

A narrow place makes the fluid faster and the pressure lower (Bernoulli):

$$Q\propto\sqrt{\Delta P}$$

- **Orifice** (cheap, large loss), **Venturi** (small loss, costly), **Pitot tube** (speed at one point).
- **Rotameter:** a float in a widening tube; variable **area**, constant pressure drop; must stand upright.
- **Electromagnetic:** $E=BDv$; only **conducting** liquids; no obstacle (blood, dirty water).
- **Turbine:** pulses. **Ultrasonic:** time or Doppler; from outside the pipe.
- **Hot wire anemometer:** gas speed from cooling.
- **Coriolis:** **mass** flow.

::: example flow and pressure
**Question.** The pressure difference at an orifice rises 4 times. What happens to the flow?

**Step 1.** *Rule.* Flow goes with the **root** of the pressure difference.

**Step 2.** *Put in.* $\sqrt4=\mathbf2$ times.
:::

**Level:** float, capacitive, ultrasonic, pressure at the bottom, gamma rays.

## Humidity

::: define Relative humidity
Definition: The relative humidity is the ratio of the water vapour present in the air to the largest amount it can hold at the same temperature, in per cent.
Explanation: Measured by a hygrometer or by the wet and dry bulb **psychrometer**.
Simple example: How full the sponge is.
Scientific example: Dry and wet bulb equal: 100%.
:::

$$RH=\frac{\text{vapour present}}{\text{the most possible at that temperature}}\times100\%$$

**Psychrometer:** dry and wet bulb thermometers. The drier the air, the larger the difference; at 100% it is zero. **Hygrometer:** hair, **capacitive** (polymer film), resistive (LiCl). **Dew point** meter.

## Thickness and pH

::: define pH value
Definition: The pH value is the negative logarithm to the base 10 of the hydrogen ion concentration in moles per litre.
Explanation: Glass electrode: **59 mV** for each pH at 25 °C, with a very high source resistance, so the amplifier needs a FET input.
Simple example: A scale from sour to soapy.
Scientific example: $10^{-3}$: pH 3, acid. 7: neutral.
:::

**Thickness:** beta or gamma rays ($I=I_0e^{-\mu x}$: moving paper, steel), ultrasonic echo ($d=vt/2$), capacitive, eddy current.

**pH** $=-\log_{10}[H^+]$: 7 neutral, below acid. **Glass electrode + reference electrode**: **59 mV per pH** at 25 °C (Nernst). The glass has a huge resistance (~100 MΩ), so an amplifier with very high input impedance and temperature correction are needed.

::: check Why do doctors measure blood flow in an opened vessel with an electromagnetic meter?
**Formula.** $e=BDv$: a conductor that moves through a magnetic field gives a voltage.

**Step 1.** Blood contains salt, so it **conducts**.

**Step 2.** The magnet and electrodes stay outside or at the wall: nothing stands in the flow.

**Step 3.** The voltage is proportional to the speed, without a root.

**Example.** $B=0.1$ T, $D=5$ mm, $v=0.4$ m/s: $e=0.1\times0.005\times0.4=0.2$ mV.

**Remember.** Works for water, acid, blood, milk. Not for oil, petrol or gas.
:::

## What the papers keep asking

1. **Thermocouples by highest temperature:** S (platinum) 1500 °C or more > K (chromel-alumel) 1200 > E 900 to 1000 ≈ J (iron-constantan) 750 to 1000 > T (copper-constantan) 350.
2. **RTD:** $R=R_0[1+\alpha(T-T_0)]$. Look at which temperature $R_0$ belongs.
3. **NOT-questions:** electromagnetic flow meter: the liquid must **conduct**. Manometer liquid: should **not** evaporate or stick. Glass electrode: it is the **measuring** electrode, calomel is the reference.
4. **Low pressure:** Pirani and ionisation gauge. **High pressure:** Bourdon, bellows.
5. **pH:** 59 mV for one unit at 25 °C.

| | Thermocouple | RTD | Thermistor |
|---|---|---|---|
| Range | widest | middle | small |
| Linear | fairly | **best** | poor |
| Sensitivity | low | middle | **highest** |
| Price | low | high | lowest |

## More solved examples

::: try RTD
A platinum sensor has 100 Ω at 0 °C, α = 0.0039. What is R at 80 °C? At which temperature is it 150 Ω?
---
**Step 1.** $R=100(1+0.0039\times80)=\mathbf{131.2\ \Omega}$.

**Step 2.** $1+0.0039T=1.5$, so $T=\mathbf{128\ °C}$.

**Trap.** If 100 Ω is given at 20 °C, you must write $T-20$.
:::

::: try thermocouple with a warm end
A type K thermocouple gives 40 µV for each °C. The meter shows 8 mV, and the cold end is at 30 °C. What is the hot temperature?
---
**Step 1.** *A thermocouple shows only the difference of its two ends.* 8 mV = 8000 µV.

**Step 2.** *Difference.* $\dfrac{8000}{40}=200$ °C.

**Step 3.** *Add the cold end.* $200+30=\mathbf{230\ °C}$. This is cold junction compensation.
:::

::: try flow with an orifice
The pressure drop is 4 kPa at 10 litres a minute. What is the flow at 9 kPa?
---
**Step 1.** *Rule.* Flow goes with the **root** of the pressure drop.

**Step 2.** *How much more pressure?* $\dfrac94=2.25$ times. Root: 1.5.

**Step 3.** *Put in.* $10\times1.5=\mathbf{15}$ litres a minute.
:::

::: try electromagnetic flow meter
Pipe 10 cm, field 0.05 T, the meter shows 5 mV. Find the speed.
---
**Step 1.** *Formula.* $e=Blv$, where $l$ is the diameter of the pipe.

**Step 2.** *Bring v alone.* $v=\dfrac e{Bl}$.

**Step 3.** *Units first.* 5 mV = 0.005 V, 10 cm = 0.1 m.

**Step 4.** *Put in.* $v=\dfrac{0.005}{0.05\times0.1}=\mathbf{1\ m/s}$.
:::

## Also asked in the exam

**Instruments by name:** hygrometer (hair, humister): humidity. pH meter: acidity. Chromatograph: separates a mixture. Air bubbler: liquid level.

**Highest temperature of thermocouples (about):** chromel-alumel 1260 °C, then chromel-constantan and iron-constantan (below 1000 °C, tables differ), then copper-constantan 370 °C.

**Manometer liquid:** low viscosity, not corrosive, no capillary effect. **Specific gravity:** transformer oil 0.86, water 1.00, dibutyl phthalate 1.05, carbon tetrachloride 1.60, mercury 13.6.

**Electromagnetic flow meter:** the fluid must conduct. Good for liquids with solid particles, not for gases.

**pH** = −log h. The glass electrode measures, the calomel electrode is the reference. The colour method is only approximate.

**Cost of temperature sensors, low to high:** thermistor, thermocouple, RTD, IR sensor. IR needs no contact, good for moving and dangerous objects. A **thermostat** uses a bimetal: metals expand differently.

**Korotkoff sounds** are heard between systolic and diastolic pressure. A **chromatograph** finds the parts of a gas.

**Dead-weight tester.** The usual instrument for **calibrating** pressure gauges. Known weights stand on a piston of known area, and oil passes the pressure on to the gauge: $P=\dfrac{W}{A}=\dfrac{mg}{A}$. *Example:* 10 kg on 1 cm²: $98.1/10^{-4}=9.81\times10^5$ Pa, nearly 10 bar. It is a primary standard, because only mass, area and $g$ are needed. For vacuum the McLeod gauge does this job.

::: exam
Matching sensor with quantity and range; $Q\propto\sqrt{\Delta P}$; vacuum gauges; 59 mV per pH; which temperature sensor is active.
:::

::: shortcut
- **Flow ∝ √ΔP.** Half the flow: a quarter of the pressure difference.
- **Level from pressure:** 10 m of water ≈ 1 bar.
- **pH: one step = ×10**, 59 mV.
- **Vacuum:** McLeod is absolute (for calibration), Pirani heat, ionisation the lowest.
:::

::: mistake
- **"RTD and thermistor both go up."** NTC thermistor goes down.
- **Forgetting the cold junction.**
- **Flow ∝ ΔP.** It is the square root.
:::

::: summary
- RTD accurate, thermistor sensitive, thermocouple wide and self-powered.
- Bourdon: high pressure. McLeod standard, Pirani heat, ionisation deepest vacuum.
- $Q\propto\sqrt{\Delta P}$. Rotameter: area. EM: conducting liquids.
- Wet and dry bulb: humidity.
- 59 mV per pH; high impedance.
:::
