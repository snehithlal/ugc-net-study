## The story

::: story The car that hugs you in 30 milliseconds
A car hits a tree. After 15 milliseconds a tiny chip decides: *this is a crash, not a pothole*. After 30 milliseconds the airbag is full. You need 100 milliseconds only to blink.

On that chip is a comb of silicon, thinner than a hair, hanging on silicon springs. In the crash it moves by less than a thousandth of a millimetre, and the circuit beside it notices. In the 1980s such a sensor was a box that cost hundreds of dollars. By carving it out of silicon with the same methods as computer chips, it became a grain that costs less than a cup of coffee. This is **MEMS**.
:::

## What MEMS are

::: define MEMS
Definition: Micro electro-mechanical systems (MEMS) are devices with mechanical and electrical parts of about 1 to 1000 micrometres, made with the methods of chip production.
Explanation: Surface forces are stronger than weight at this size: volume falls with $L^3$, area only with $L^2$.
Simple example: An ant carries many times its weight.
Scientific example: Accelerometer for airbags, pressure sensor in tyres, ink jet nozzle, micro mirrors.
:::

**Micro-Electro-Mechanical Systems:** moving parts of 1 µm to 1 mm together with electronics, made by chip technology. (Nano: **NEMS**. In Europe: microsystems, MST.)

**Why silicon?** Strong like steel, light, almost no fatigue, well known, cheap in large numbers, and electronics fit on the same chip.

**Why small is different:** volume shrinks faster ($L^3$) than surface ($L^2$). So gravity hardly matters, while **surface forces** (friction, sticking, static electricity) win. Small things are also fast and use little power.

## How they are made

::: define Bulk and surface micromachining
Definition: In bulk micromachining the structure is etched out of the silicon wafer itself. In surface micromachining it is built from thin layers on the wafer, and a sacrificial layer is removed at the end.
Explanation: Bulk: KOH or **DRIE**. Surface: polysilicon with SiO₂ as the **sacrificial** layer, dissolved by HF. **LIGA**: high, narrow parts.
Simple example: Carving a statue, or building a house and taking away the scaffold.
Scientific example: KOH in (100) silicon leaves walls at 54.7°.
:::

{{fig:micromachining}}

| Method | How | Notes |
|---|---|---|
| **Bulk micromachining** | cut **into** the wafer | KOH etching (anisotropic, 54.7° walls) or **DRIE** (Bosch process: deep, straight walls); membranes of pressure sensors |
| **Surface micromachining** | build layers **on** the wafer, then remove a **sacrificial layer** (SiO₂ with HF) | thin polysilicon parts; accelerometers; fits with CMOS |
| **LIGA** | X-ray lithography + electroplating + moulding | very tall metal parts; costly |
| Wafer bonding | join wafers | anodic (glass-silicon), fusion |

**Stiction:** parts stick after wet etching. Cure: critical point drying, coatings, HF vapour.

## How they feel and move

::: define Capacitive and piezoresistive sensing
Definition: A capacitive sensor detects movement as a change of capacitance between two plates. A piezoresistive sensor detects stress as a change of electrical resistance.
Explanation: Capacitive: small power, hardly any temperature effect. Piezoresistive: simple circuit, but sensitive to temperature.
Simple example: Seeing how near something is, or feeling how hard it presses.
Scientific example: Gap 2 µm to 1.9 µm: capacitance rises by about 5%.
:::

**Sensing**

- **Capacitive:** the gap changes; low power, no temperature problem.
- **Piezoresistive:** silicon's resistance changes with strain; gauge factor up to 100 to 200 (metal: 2).
- **Piezoelectric, resonant, thermal, optical.**

**Actuators**

- **Electrostatic:** $F=\dfrac{\varepsilon AV^2}{2d^2}$. Comb drive. **Pull-in:** at $V$ large, when the plate has moved by **one third of the gap**, it snaps down.
- **Thermal** (strong, slow), **piezoelectric**, magnetic.

## Applications

| Device | Works by | Where |
|---|---|---|
| **Accelerometer** | mass + springs + capacitance | airbag, phone |
| **Gyroscope** | **Coriolis force** on a vibrating mass | drones, phone |
| **Pressure sensor** | thin membrane + piezoresistors | tyres, blood pressure |
| **Microphone** | moving capacitor plate | phones |
| **DMD** (digital micromirror) | millions of tilting mirrors | projectors |
| **Inkjet head** | heat bubble or piezo | printers |
| **RF switch, resonator** | | clocks, phones |
| **Lab on a chip** | tiny channels | blood tests |
| Cantilever | bends when molecules land | chemical sensors |

An **IMU** = 3-axis accelerometer + 3-axis gyroscope (6 axes); + magnetometer = 9 axes.

::: example capacitive sensor
**Question.** Plates of $1$ mm², gap 2 µm. Find C, and the change if the gap shrinks by 0.1 µm.

**Step 1.** *Formula.* $C=\dfrac{\varepsilon_0A}d$.

**Step 2.** *Units first.* 1 mm² = $10^{-6}$ m², 2 µm = $2\times10^{-6}$ m.

**Step 3.** *Put in.* $C=\dfrac{8.85\times10^{-12}\times10^{-6}}{2\times10^{-6}}=4.43\times10^{-12}$ F $=\mathbf{4.43\ pF}$.

**Step 4.** *New gap.* $2-0.1=1.9$ µm. A smaller gap gives more capacitance: $4.43\times\dfrac2{1.9}=4.66$ pF.

**Step 5.** *Change.* $4.66-4.43=\mathbf{0.23\ pF}$.
:::

## Sensors for IoT

What an IoT sensor must be: **small, cheap, very low power, digital output (I²C, SPI)**, reliable, calibrated.

| Need | Sensor |
|---|---|
| temperature, humidity | DHT22, SHT |
| movement | PIR (infrared), accelerometer |
| gas, air | MOS sensor (MQ), optical dust sensor |
| light | LDR, photodiode |
| soil | capacitive moisture |
| place | GPS, magnetometer |
| level, distance | ultrasonic |

**Smart sensor** = sensor + signal conditioning + ADC + processor + communication (**IEEE 1451**, with an electronic data sheet, TEDS).

**Power tricks:** sleep mode, wake on event, **energy harvesting** (solar, vibration, heat, RF).

::: check Your phone knows which side is up even when it lies still. Accelerometer or gyroscope?
**Idea.** What does each sensor feel?

- **Accelerometer:** force on a small mass. Gravity also pulls the mass, even at rest: 1 g downwards.
- **Gyroscope:** speed of **turning**, by the Coriolis force. At rest it shows 0.

**Answer.** **Accelerometer.**

**Shortcut.** Tilt: $\sin\theta=\dfrac{a}{g}$. If the sensor shows 0.5 g, the phone is tilted by 30°.
:::

## Also asked in the exam

**Casimir effect.** Two uncharged plates less than a micrometre apart in vacuum attract each other. It is a quantum effect. In MEMS and NEMS the gaps are so small that this force can make parts stick.

**LVDT core:** nickel-iron, slotted lengthwise to reduce eddy currents. **IoT devices** are small, so they need lightweight encryption.

**Security:** integrity and authenticity of the data are a large problem at the sensor node, because it is small, weak and easy to reach.

::: exam
Bulk or surface micromachining, sacrificial layer, gyroscope = Coriolis, pull-in at one third, device-application matching.
:::

::: shortcut
- **Length ÷10 → area ÷100, volume (weight) ÷1000.**
- **Resonance:** $\dfrac1{2\pi}\sqrt{\dfrac km}$. Smaller = higher.
- **Bulk = cut away. Surface = build up, then remove the sacrificial layer.**
:::

::: mistake
- **Bulk = layers on top.** Bulk cuts into the wafer.
- **"Gyroscope measures acceleration."** It measures the rate of turning.
- **"Gravity is the main force in MEMS."** Surface forces are.
:::

::: summary
- MEMS: moving parts + electronics on silicon.
- Bulk: into. Surface: on top + sacrificial layer. LIGA: tall.
- Capacitive and piezoresistive sensing.
- Pull-in at 1/3 of the gap.
- Accelerometer: mass. Gyroscope: Coriolis. DMD: mirrors.
- IoT sensors: small, cheap, low power, digital.
:::
