## The story

::: story A mistake at the exhibition
In Vienna in 1873, a worker connected the wires of two dynamos by mistake. One was being turned by an engine and made electricity. Suddenly the other one, standing quietly, **began to turn by itself**. People stared. A generator fed with electricity becomes a **motor**. It was one of the luckiest mistakes in history.

Later Nikola Tesla, walking in a park in Budapest, saw in his mind a magnetic field that **turns** without anything moving. He drew it with a stick in the sand. That was the AC induction motor: no brushes, no sparks. It runs most of the factories, pumps and fans of the world.
:::

## The principle

A wire with current in a magnetic field feels a force: $F=BIL$. **Fleming's left hand** for motors: first finger **F**ield, middle finger **C**urrent, thumb **M**otion.

## DC motor

**Parts:** stator (field poles), **armature** (rotor with windings), **commutator** (reverses the current so that the turning goes on), carbon **brushes**.

**Back EMF:** the turning armature also works as a generator and opposes the supply.

$$E_b=V-I_aR_a=\frac{P\phi ZN}{60A}\qquad T\propto\phi I_a\qquad N\propto\frac{V-I_aR_a}\phi$$

$P$ poles, $Z$ conductors, $A$ parallel paths (**lap: $A=P$**; **wave: $A=2$**).

At start $N=0$, so $E_b=0$ and the current $V/R_a$ is huge: a **starter** (3-point, 4-point) adds resistance.

::: example back EMF
**Question.** 220 V, $R_a=0.5$ Ω, $I_a=20$ A. Find $E_b$ and the starting current without a starter.

$E_b=220-10=\mathbf{210\ V}$. Starting: $220/0.5=\mathbf{440\ A}$.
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

Three windings, 120° apart, carry three-phase currents: together they make a field that **rotates** with the **synchronous speed**

$$N_s=\frac{120f}P\qquad s=\frac{N_s-N}{N_s}\qquad f_r=sf$$

The rotor is short-circuited (**squirrel cage**) or has **slip rings**. The field cuts its bars, induces a current, and pulls it along. It can **never** reach $N_s$: with no difference there is no induction and no torque.

At standstill $s=1$. At full load 2 to 5%.

::: example slip
**Question.** 4 poles, 50 Hz, speed 1440 rpm. Find the slip and the rotor frequency.

**Step 1.** $N_s=120\times50/4=1500$ rpm.

**Step 2.** $s=60/1500=\mathbf{4\%}$.

**Step 3.** $f_r=0.04\times50=\mathbf{2\ Hz}$.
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
The **DC series** motor. With little current the flux is tiny and $N\propto1/\phi$ becomes dangerous.
:::

## Also asked in the exam

**Regenerative braking:** the rotor is quicker than the field, the slip is negative.

**Drive equation:** $J\dfrac{d\omega}{dt}+\dfrac{\omega^2}{2}\dfrac{dJ}{d\alpha}=T_m-T_L$. $T_m>T_L$: the speed rises. Equal: steady state.

**Continuous armature current:** the conduction angle β − α must be at least 180° (two-quadrant, single phase).

**Single-quadrant chopper:** reverse the *field* to reverse the motor. **Linear speed of the field:** $v=2\tau f$ (τ = pole pitch).

::: exam
$N_s$ and slip, which motor for which job, speed control below and above rated speed, role of commutator and starter.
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
