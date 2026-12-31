## The story

::: story A cup of tea in a factory
Making good tea needs the right water **temperature**, the right **amount**, the right time. A tea *factory* must do this for ten tonnes: how hot is the dryer, how much steam flows, what is the pressure in the boiler, how damp is the leaf? A few degrees too much, and the whole day's work tastes burnt.

Nobody can put a finger into a boiler. So for each of these there is a sensor that changes it into resistance, voltage or movement. This lesson is a tour through the control room.
:::

## Temperature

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

$8200/41=200$ °C difference. $200+25=\mathbf{225\ °C}$.
:::

## Pressure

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

$\sqrt4=\mathbf2$ times.
:::

**Level:** float, capacitive, ultrasonic, pressure at the bottom, gamma rays.

## Humidity

$$RH=\frac{\text{vapour present}}{\text{the most possible at that temperature}}\times100\%$$

**Psychrometer:** dry and wet bulb thermometers. The drier the air, the larger the difference; at 100% it is zero. **Hygrometer:** hair, **capacitive** (polymer film), resistive (LiCl). **Dew point** meter.

## Thickness and pH

**Thickness:** beta or gamma rays ($I=I_0e^{-\mu x}$: moving paper, steel), ultrasonic echo ($d=vt/2$), capacitive, eddy current.

**pH** $=-\log_{10}[H^+]$: 7 neutral, below acid. **Glass electrode + reference electrode**: **59 mV per pH** at 25 °C (Nernst). The glass has a huge resistance (~100 MΩ), so an amplifier with very high input impedance and temperature correction are needed.

::: check Why do doctors measure blood flow in an opened vessel with an electromagnetic meter?
Blood conducts, and nothing stands in its way.
:::

## Also asked in the exam

**Instruments by name:** hygrometer (hair, humister): humidity. pH meter: acidity. Chromatograph: separates a mixture. Air bubbler: liquid level.

**Highest temperature of thermocouples (about):** chromel-alumel 1260 °C, then chromel-constantan and iron-constantan (below 1000 °C, tables differ), then copper-constantan 370 °C.

**Manometer liquid:** low viscosity, not corrosive, no capillary effect. **Specific gravity:** transformer oil 0.86, water 1.00, dibutyl phthalate 1.05, carbon tetrachloride 1.60, mercury 13.6.

**Electromagnetic flow meter:** the fluid must conduct. Good for liquids with solid particles, not for gases.

**pH** = −log h. The glass electrode measures, the calomel electrode is the reference. The colour method is only approximate.

**Cost of temperature sensors, low to high:** thermistor, thermocouple, RTD, IR sensor. IR needs no contact, good for moving and dangerous objects. A **thermostat** uses a bimetal: metals expand differently.

**Korotkoff sounds** are heard between systolic and diastolic pressure. A **chromatograph** finds the parts of a gas.

::: exam
Matching sensor with quantity and range; $Q\propto\sqrt{\Delta P}$; vacuum gauges; 59 mV per pH; which temperature sensor is active.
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
