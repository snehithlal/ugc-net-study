## The story

::: story How does the phone know that you turned it?
Turn your phone and the picture turns too. Drop it, and some laptops park their disk before they hit the floor. Inside there is a tiny weight on tiny springs, smaller than a grain of sand. When the phone moves, the weight stays behind a little, like you in a bus that suddenly starts. A circuit measures that small shift.

This is the secret of the whole chapter: **force, speed, torque and acceleration are difficult to measure directly. So we turn each of them into a small movement or a small stretch, and measure that.**
:::

## Displacement

::: define Displacement transducer
Definition: A displacement transducer converts a change of position into an electrical signal.
Explanation: Resistive (potentiometer), inductive (LVDT), capacitive ($C=\dfrac{\varepsilon A}d$), optical (encoder).
Simple example: A finger that feels how far the drawer is open.
Scientific example: Encoder with 360 lines: 1° for each pulse.
:::

| Sensor | Idea | Note |
|---|---|---|
| **Potentiometer** | sliding contact on a resistor: $V_o=V\dfrac xL$ | cheap; wears out |
| **LVDT** | moving iron core between coils | no contact, very fine; needs AC |
| **Capacitive** | $C=\dfrac{\varepsilon A}d$ | very sensitive, very small distances |
| **Strain gauge** | resistance changes with stretch | tiny movements |
| **Encoder** | light through a slotted disk | digital; angle |
| **Synchro, RVDT** | angle to AC voltage | aircraft |
| Ultrasonic, laser | time of the echo | without touching |

**LVDT:** one primary and two secondary coils connected **in opposition**. Core in the middle: output **zero** (null). Moving it gives a voltage proportional to the distance; the **phase** (0° or 180°) tells the direction. $V_o=S\,x$. Excited at 50 Hz to 20 kHz.

::: example LVDT
**Question.** An LVDT gives 4 V for 5 mm. What is the output for 1.2 mm?

**Step 1.** *Sensitivity.* $\dfrac{4\text{ V}}{5\text{ mm}}=0.8$ V for each mm.

**Step 2.** *Put in.* $0.8\times1.2=\mathbf{0.96\ V}$.
:::

**Encoders:** incremental (counts pulses; loses its place without power), **absolute** (each position has its own **Gray code**). Resolution $=360°/2^n$.

## Velocity

::: define Tachogenerator
Definition: A tachogenerator is a small generator whose output voltage is proportional to its speed of rotation.
Explanation: $E\propto\phi N$. Digital way: count the pulses of a toothed wheel.
Simple example: A bicycle dynamo: faster, brighter.
Scientific example: 10 V per 1000 rpm: 7.5 V means 750 rpm.
:::

- **Tachogenerator:** small generator; $E\propto N$. DC (sign gives the direction) or AC.
- **Digital:** toothed wheel or slots + sensor: $N=\dfrac{60f}T$ rpm ($f$ pulses per second, $T$ teeth).
- **Stroboscope:** flashes make a turning wheel seem to stand still. No contact.
- **Moving coil (electrodynamic):** $e=Blv$; vibration.
- **Doppler:** radar, laser.

::: example toothed wheel
**Question.** A wheel with 60 teeth gives 1200 pulses per second. Find the speed.

**Step 1.** *60 pulses are one turn.* $\dfrac{1200}{60}=20$ turns in one second.

**Step 2.** *In one minute.* $20\times60=\mathbf{1200\ rpm}$.

**Remember.** With 60 teeth, hertz = rpm. That is why 60 is popular.
:::

## Acceleration

::: define Seismic accelerometer
Definition: A seismic accelerometer measures acceleration by the displacement of a mass that is held by a spring and a damper inside a case.
Explanation: Far **below** $\omega_n=\sqrt{\dfrac km}$ it measures acceleration, far **above** it displacement (vibrometer). Best damping about 0.7.
Simple example: In a starting bus you are pressed into the seat.
Scientific example: $k=1000$ N/m, $m=0.1$ kg: $\omega_n=100$ rad/s = 15.9 Hz.
:::

{{fig:accel}}

A **seismic mass** $m$ on a spring $k$ with damping. Below its natural frequency

$$x=\frac{m}ka=\frac a{\omega_n^2}$$

- **Accelerometer:** **high** natural frequency (stiff, light); used below about $0.4\omega_n$; damping 0.7.
- **Vibrometer / seismometer:** **low** natural frequency; the mass stays still in space and shows displacement.
- **Piezoelectric:** $F=ma$ on a crystal: charge $q=dF$. High frequencies, shock. **Cannot measure steady** acceleration, because the charge leaks. Needs a **charge amplifier**.
- **MEMS capacitive:** phones, airbags; can measure steady gravity.

Integrate acceleration → velocity → displacement.

## Force

::: define Load cell
Definition: A load cell is a transducer that converts a force into an electrical signal, usually by strain gauges on an elastic body.
Explanation: Four gauges in a full bridge: four times the output, and temperature is compensated. **Piezoelectric** cells: only for changing forces.
Simple example: A kitchen scale.
Scientific example: 2 mV/V, 10 V supply: 20 mV at full load.
:::

- **Load cell:** strain gauges (4 in a full bridge) on a metal block. Electronic scales.
- **Elastic elements:** spring, **proving ring** (+ LVDT).
- **Hydraulic, pneumatic** load cells: large loads.
- **Piezoelectric:** quick forces.
- Balance: compare with known weights.

**Strain:** stress $\sigma=F/A$, strain $\varepsilon=\sigma/E$, $\dfrac{\Delta R}R=G_f\varepsilon$.

## Torque

::: define Torque
Definition: Torque is the turning effect of a force: the product of the force and its perpendicular distance from the axis. Its unit is N·m.
Explanation: $P=\omega T=\dfrac{2\pi NT}{60}$. Measured by strain gauges at 45° on a shaft, or by the angle of twist.
Simple example: A long spanner makes it easier.
Scientific example: 10 N·m at 3000 rpm: 3.14 kW.
:::

A shaft under torque **twists**:

$$\theta=\frac{TL}{GJ}\qquad J=\frac{\pi d^4}{32}$$

- **Strain gauges at 45°** to the axis (there the strain is largest); signals leave through **slip rings** or radio.
- Two toothed wheels: phase difference = twist.
- **Magnetostrictive (magnetoelastic)**.
- **Dynamometer:** torque of motors. **Power** $P=2\pi NT/60$.

::: example power of a shaft
**Question.** 50 N·m at 1500 rpm. Find the power.

**Step 1.** *Formula.* $P=\dfrac{2\pi NT}{60}$. (60 changes minutes into seconds.)

**Step 2.** *Put in.* $\dfrac{2\pi\times1500\times50}{60}=7850$ W.

**Step 3.** *Change W into kW.* $\mathbf{7.85\ kW}$.
:::

::: check Can a piezoelectric sensor be used in a bathroom scale where you stand still?
**Idea.** A piezo crystal gives a **charge**, not a steady current.

**Step 1.** Force → charge → voltage on the small capacitance of the crystal.

**Step 2.** The charge leaks away through the resistance of crystal and amplifier with $\tau=RC$, often less than a few seconds.

**Step 3.** You stand still, the force is steady, but the reading falls to 0.

**Answer.** **No.** Scales use strain gauges.

**Remember.** Piezo: dynamic forces, vibration, pressure in engines. Strain gauge: static and dynamic.
:::

## Also asked in the exam

**Force-summing devices:** diaphragm, bellows, Bourdon tube. They turn a pressure into one movement.

**Gear dynamometer:** $\tau_i=\dfrac{mgR}{\eta\frac{N_i}{N_o}-1}$. **Accelerometers:** the LVDT type is better than the potentiometer type, it has no friction and a finer resolution.

**Seismic instruments** need a damping ratio near 0.7. An **interferometer** measures extremely small motions.

::: exam
Match quantity and sensor, LVDT null and phase, piezo is only dynamic, accelerometer against vibrometer natural frequency.
:::

::: shortcut
- **Encoder:** rpm = $\dfrac{60f}{\text{pulses per turn}}$.
- **Capacitive:** distance half → C ×2. Area half → C ½.
- **Seismic:** large mass, soft spring → displacement. Small mass, stiff spring → acceleration.
:::

::: mistake
- **LVDT secondaries in series aiding.** They oppose.
- **"LVDT works on DC."** It needs AC.
- **Torque gauges along the axis.** 45°.
:::

::: summary
- LVDT: zero at the centre, linear, no contact.
- Encoder resolution $360/2^n$; $N=60f/T$.
- Accelerometer: $x=a/\omega_n^2$, high $\omega_n$.
- Load cell: strain gauges. Torque: gauges at 45°.
- Piezo: changing forces only, charge amplifier.
:::
