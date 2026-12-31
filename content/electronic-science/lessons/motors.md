## The story

::: story A mistake at the exhibition
In Vienna in 1873, a worker connected the wires of two dynamos by mistake. One was being turned by an engine and made electricity. Suddenly the other one, standing quietly, **began to turn by itself**. People stared. A generator fed with electricity becomes a **motor**. It was one of the luckiest mistakes in history.

Later Nikola Tesla, walking in a park in Budapest, saw in his mind a magnetic field that **turns** without anything moving. He drew it with a stick in the sand. That was the AC induction motor: no brushes, no sparks. It runs most of the factories, pumps and fans of the world.
:::

## The principle

::: define Electric motor
Definition: An electric motor is a machine that converts electrical energy into mechanical energy, by the force on a current-carrying conductor in a magnetic field.
Explanation: $F=BIl$ (**Fleming's left hand**). A generator works the other way round (right hand).
Simple example: A swing that is pushed by an invisible hand.
Scientific example: 0.5 T, 10 A, 0.2 m: 1 N.
:::

A wire with current in a magnetic field feels a force: $F=BIL$. **Fleming's left hand** for motors: first finger **F**ield, middle finger **C**urrent, thumb **M**otion.

## DC motor

::: define Back EMF
Definition: The back EMF is the voltage induced in the armature of a motor by its own rotation. It opposes the supply voltage.
Explanation: $E_b=V-I_aR_a=\dfrac{\phi ZNP}{60A}$. Speed $N\propto\dfrac{E_b}\phi$. Torque $T\propto\phi I_a$.
Simple example: The faster you cycle, the stronger the wind against you.
Scientific example: At the start $E_b=0$, so a **starter** must limit the current. Series motor: never without load.
:::

**Parts:** stator (field poles), **armature** (rotor with windings), **commutator** (reverses the current so that the turning goes on), carbon **brushes**.

**Back EMF:** the turning armature also works as a generator and opposes the supply.

$$E_b=V-I_aR_a=\frac{P\phi ZN}{60A}\qquad T\propto\phi I_a\qquad N\propto\frac{V-I_aR_a}\phi$$

$P$ poles, $Z$ conductors, $A$ parallel paths (**lap: $A=P$**; **wave: $A=2$**).

At start $N=0$, so $E_b=0$ and the current $V/R_a$ is huge: a **starter** (3-point, 4-point) adds resistance.

::: example back EMF
**Question.** 220 V, $R_a=0.5$ Ω, $I_a=20$ A. Find $E_b$ and the starting current without a starter.

**Step 1.** *Formula.* $E_b=V-I_aR_a$.

**Step 2.** *Drop in the armature.* $20\times0.5=10$ V.

**Step 3.** *Put in.* $E_b=220-10=\mathbf{210\ V}$.

**Step 4.** *At the start the motor stands still,* so $E_b=0$. Only $R_a$ limits: $\dfrac{220}{0.5}=\mathbf{440\ A}$.

**Remember.** That is 22 times the normal current. So a starter is needed.
:::

| Type | Field | Behaviour | Use |
|---|---|---|---|
| **Shunt** | parallel to the armature | nearly **constant speed** | lathes, fans |
| **Series** | in series | **very high starting torque** ($T\propto I_a^2$); **runs away without load** | trains, cranes, lifts |
| **Compound** | both | between | presses |

{{fig:dc-motors}}

**Speed control:**

- **Armature voltage:** **below** rated speed; constant torque. (Ward-Leonard; today a chopper or converter.)
- **Field weakening:** **above** rated speed; constant power.
- Reverse the direction: change armature **or** field, not both.

**Braking:** dynamic (a resistor), plugging (reverse), **regenerative** (energy back to the supply).

## AC: three-phase induction motor

::: define Slip
Definition: The slip of an induction motor is the difference between synchronous speed and rotor speed, as a fraction of the synchronous speed.
Explanation: $s=\dfrac{N_s-N}{N_s}$, $N_s=\dfrac{120f}P$, rotor frequency $sf$. Without slip no torque.
Simple example: A dog behind a cart: it pulls only while the rope is tight.
Scientific example: 50 Hz, 4 poles: 1500 rpm. At 1440 rpm: $s=4\%$, rotor frequency 2 Hz.
:::

Three windings, 120° apart, carry three-phase currents: together they make a field that **rotates** with the **synchronous speed**

$$N_s=\frac{120f}P\qquad s=\frac{N_s-N}{N_s}\qquad f_r=sf$$

The rotor is short-circuited (**squirrel cage**) or has **slip rings**. The field cuts its bars, induces a current, and pulls it along. It can **never** reach $N_s$: with no difference there is no induction and no torque.

At standstill $s=1$. At full load 2 to 5%.

::: example slip
**Question.** 4 poles, 50 Hz, speed 1440 rpm. Find the slip and the rotor frequency.

**Step 1.** *Synchronous speed.* $N_s=\dfrac{120f}P=\dfrac{120\times50}4=1500$ rpm.

**Step 2.** *Slip: how much is the rotor behind?* $s=\dfrac{1500-1440}{1500}=\dfrac{60}{1500}=\mathbf{4\%}$.

**Step 3.** *Rotor frequency = slip × mains frequency.* $0.04\times50=\mathbf{2\ Hz}$.

**Shortcut.** The next synchronous speed above 1440 is 1500, so 4 poles.
:::

**Power flow:** air gap : rotor copper loss : mechanical = $1:s:(1-s)$. **Torque** $\propto V^2$. Largest torque at $s=R_2/X_2$.

**Speed control:** **V/f constant** (inverter: keeps the flux the same; the best), changing poles, voltage, rotor resistance (slip ring).

**Starting:** direct, **star-delta** (current and torque 1/3), autotransformer.

## Other motors

- **Synchronous motor:** exactly $N_s$; not self-starting; can improve the power factor (over-excited).
- **Single-phase induction:** not self-starting (its field only swings); needs a start winding + capacitor (**capacitor start**), or **shaded pole**. Ceiling fan.
- **Universal motor:** series motor for AC and DC; very fast; mixer, drill.
- **Stepper:** moves by fixed steps. Step angle $=\dfrac{360°}{\text{steps per turn}}$; printers, robots; no feedback needed.
- **Servo:** motor + feedback. **BLDC:** magnets on the rotor, electronic commutation; drones, electric cars.

::: check Which motor would you never start without a load?
**Formula.** $N\propto\dfrac{E_b}\phi$

**Step 1.** In a series motor the field coil carries the armature current. Little load → little current → little flux $\phi$.

**Step 2.** $\phi\to0$, so $N\to\infty$: the motor runs away and may fly apart.

**Answer.** The **DC series** motor.

**Shortcut.** Series: $T\propto I^2$, great starting torque → trains, cranes, always coupled to the load. Shunt: nearly constant speed → lathes, fans.
:::

## The method, slowly

**DC motor**

1. $E_b=V-I_aR_a$. This is always the first line.
2. Speed is proportional to $E_b/\phi$. With the same flux: $\dfrac{N_2}{N_1}=\dfrac{E_{b2}}{E_{b1}}$.
3. Torque is proportional to $\phi I_a$.
4. Mechanical power: $E_bI_a$. Torque in Nm: $\dfrac{E_bI_a}{2\pi N/60}$.

**Induction motor**

1. $N_s=\dfrac{120f}P$. At 50 Hz: 2 poles 3000, 4 poles 1500, 6 poles 1000 rpm.
2. Slip $s=\dfrac{N_s-N}{N_s}$. Rotor frequency $=sf$.
3. Power that crosses the air gap: the part $s$ becomes **heat in the rotor**, the part $(1-s)$ becomes **mechanical power**.

## More solved examples

::: try speed with load
A 220 V shunt motor has $R_a=0.5$ Ω. Without load it takes 2 A in the armature at 1500 rpm. What is its speed at 40 A?
---
**Step 1.** Without load: $E_b=220-2\times0.5=219$ V.

**Step 2.** With load: $E_b=220-40\times0.5=200$ V.

**Step 3.** $N=1500\times\dfrac{200}{219}=\mathbf{1370\ rpm}$. It loses only 9%: a shunt motor keeps its speed.

**Step 4.** Torque: $\dfrac{200\times40}{2\pi\times1370/60}=\mathbf{55.8\ Nm}$.
:::

::: try where does the power go?
10 kW cross the air gap of an induction motor. The slip is 4%. Find the rotor loss and the mechanical power.
---
**Step 1.** Heat in the rotor: $0.04\times10=\mathbf{0.4\ kW}$.

**Step 2.** Mechanical: $0.96\times10=\mathbf{9.6\ kW}$.

**Lesson.** A large slip means a hot rotor. That is why the slip is kept small.
:::

::: try slower with an inverter
A 400 V, 50 Hz, 4-pole motor should run slower, at 30 Hz with the same flux. Which voltage? Which synchronous speed?
---
**Step 1.** The flux stays the same if $V/f$ stays the same: $400/50=8$ V per Hz.

**Step 2.** $8\times30=\mathbf{240\ V}$.

**Step 3.** $N_s=120\times30/4=\mathbf{900\ rpm}$.
:::

::: try from speed to poles
A motor runs at 950 rpm on 50 Hz. How many poles does it have, what is the slip, and the rotor frequency?
---
**Step 1.** The synchronous speed must be a little higher: 1000 rpm. So $P=120\times50/1000=\mathbf6$ poles.

**Step 2.** Slip: $50/1000=\mathbf{5\%}$.

**Step 3.** Rotor frequency: $0.05\times50=\mathbf{2.5\ Hz}$.
:::

## Also asked in the exam

**Regenerative braking:** the rotor is quicker than the field, the slip is negative.

**Drive equation:** $J\dfrac{d\omega}{dt}+\dfrac{\omega^2}{2}\dfrac{dJ}{d\alpha}=T_m-T_L$. $T_m>T_L$: the speed rises. Equal: steady state.

**Continuous armature current:** the conduction angle β − α must be at least 180° (two-quadrant, single phase).

**Single-quadrant chopper:** reverse the *field* to reverse the motor. **Linear speed of the field:** $v=2\tau f$ (τ = pole pitch).

**Continuous or discontinuous current?** With one-phase SCR drives the current starts at the firing angle **α** and ends at the **extinction angle β**. It flows for β − α. In a two-pulse circuit a new pulse comes every 180°. So the current is **continuous** when β − α reaches **180°**, and discontinuous (with gaps) when it is less. Gaps make the speed fall more with load. A larger inductance in series helps.

**Cycloconverter:** changes AC directly into AC of a **lower** frequency, without a DC step in between. It uses SCRs with a delayed firing angle. So its input power factor is **low** and lagging. Use: large, slow motors (cement mills, ships).

::: exam
$N_s$ and slip, which motor for which job, speed control below and above rated speed, role of commutator and starter.
:::

::: shortcut
- **$N_s=\dfrac{120f}P$ at 50 Hz:** 2 poles 3000, 4 poles 1500, 6 poles 1000, 8 poles 750.
- **Rotor speed a bit below 1500 → 4 poles.** 1440 → 4%.
- **Speed below normal: armature voltage. Above: weaker field.**
- **Stepper: steps = 360 ÷ angle.**
:::

::: mistake
- **"An induction motor runs at $N_s$."** Always below.
- **Field weakening for low speeds.** It gives higher speeds.
- **P = pole pairs.** In $120f/P$, P is the number of **poles**.
:::

::: summary
- $E_b=V-I_aR_a$; $N\propto E_b/\phi$; $T\propto\phi I_a$.
- Shunt: constant speed. Series: strong start, never without load.
- Armature: below rated. Field: above rated.
- $N_s=120f/P$, $s=(N_s-N)/N_s$, $f_r=sf$.
- V/f control. Star-delta: 1/3.
:::
