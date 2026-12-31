## The story

::: story The slow idea that won
The idea of controlling a current by an electric field was patented in 1926. It did not work for more than thirty years, because the surface of silicon was dirty and trapped the electrons. In 1959 Mohamed Atalla and Dawon Kahng at Bell Labs covered it with clean glass, and the **MOSFET** worked. Their bosses were not impressed: it was slow.

Then Frank Wanlass joined two opposite kinds, so that one always sleeps while the other works. This **CMOS** pair used almost no power at rest. Today more MOSFETs have been made than any other object in human history. Your phone has billions, and most of them work in the circuit of this lesson.
:::

## The big idea

::: idea
A MOSFET is a **tap for electrons**. The gate is the handle. Turn it past a certain point, the **threshold voltage**, and electrons flow from source to drain.

A CMOS inverter uses two taps. One connects the output to the supply, the other to ground. The input opens one and shuts the other, so the output is always the opposite of the input.
:::

::: recall what the letters mean
**M**etal, **O**xide, **S**emiconductor: a gate, a thin glass (SiO₂) layer, and silicon. The glass stops DC current entering the gate, so the gate acts only through its electric field.

An **nMOS** has N-type source and drain in a P-type body and turns on with a **high** gate. A **pMOS** is the reverse and turns on with a **low** gate.
:::

## How the channel forms (nMOS)

Raise the gate voltage slowly and watch the P-type surface under it:

1. **Accumulation** ($V_G<0$): holes gather at the surface. No path for electrons.
2. **Depletion** (small positive $V_G$): holes are pushed away. Only fixed negative ions remain.
3. **Strong inversion** ($V_G\ge V_T$): electrons are pulled to the surface. The P-type surface now behaves like N-type. This thin layer is the **channel**.

Strong inversion begins when the surface potential reaches $2\phi_F$, where $\phi_F = V_{th}\ln(N_A/n_i)$ and $V_{th}=kT/q$.

## Threshold voltage

::: define Threshold voltage
Definition: The threshold voltage of a MOSFET is the gate voltage at which strong inversion begins and a conducting channel forms between source and drain.
Explanation: $V_T=\phi_{ms}-\dfrac{Q_{ox}}{C_{ox}}+2\phi_F+\dfrac{|Q_d|}{C_{ox}}$. The body effect adds $\gamma(\sqrt{2\phi_F+V_{SB}}-\sqrt{2\phi_F})$.
Simple example: The step that you must climb before you enter the shop.
Scientific example: A thinner oxide (larger $C_{ox}$) lowers it. Implanting boron into an nMOS raises it.
:::

$$V_T = \phi_{ms} - \frac{Q_{ox}}{C_{ox}} + 2\phi_F + \frac{\sqrt{2\varepsilon_s q N_A(2\phi_F)}}{C_{ox}}$$

Read it as four small payments:

- $\phi_{ms}$: difference between gate and silicon work functions
- $Q_{ox}/C_{ox}$: cancels charge trapped in the oxide
- $2\phi_F$: bends the bands enough to invert the surface
- last term: supports the depletion charge

The oxide capacitance per area is $C_{ox}=\varepsilon_{ox}/t_{ox}$, with $\varepsilon_{ox}=3.9\varepsilon_0$.

**What lowers $V_T$ for nMOS?** A thinner oxide and lighter body doping. **What raises it?** Heavier body doping, thicker oxide, or a reverse source-to-body voltage. That last one is the **body effect**:

$$V_T = V_{T0}+\gamma\left(\sqrt{2\phi_F+V_{SB}}-\sqrt{2\phi_F}\right)$$

::: example oxide capacitance
**Question.** Find $C_{ox}$ for a 20 nm oxide.

**Step 1.** *Formula.* $C_{ox}=\dfrac{\varepsilon_{ox}}{t_{ox}}$.

**Step 2.** *Permittivity of SiO₂.* $\varepsilon_{ox}=3.9\times8.85\times10^{-14}=3.45\times10^{-13}$ F/cm.

**Step 3.** *Units first.* 1 nm = $10^{-7}$ cm, so 20 nm = $2\times10^{-6}$ cm.

**Step 4.** *Divide.* $C_{ox}=\dfrac{3.45\times10^{-13}}{2\times10^{-6}}=1.726\times10^{-7}$ F/cm².

**Step 5.** *Change F into nF.* 1 F = $10^9$ nF: $\mathbf{172.6\ nF/cm^2}$.

This exact number was asked in November 2017.
:::

## Three regions of operation

::: define Cut-off, linear and saturation region
Definition: In cut-off the MOSFET has no channel. In the linear region the channel reaches from source to drain. In saturation the channel is pinched off at the drain end.
Explanation: Cut-off: $V_{GS}<V_T$. Linear: $V_{DS}<V_{GS}-V_T$. Saturation: $V_{DS}\ge V_{GS}-V_T$, with $I_D=\dfrac k2(V_{GS}-V_T)^2$.
Simple example: Tap closed, tap open, and water that falls as fast as it can.
Scientific example: $V_{GS}=3$ V, $V_T=1$ V, $V_{DS}=5$ V: $5\ge2$, so saturation.
:::

Call $V_{ov}=V_{GS}-V_T$ the **overdrive**: how far past threshold the handle is turned. Let $\beta = \mu_nC_{ox}W/L$.

| Region | Condition | Current |
|---|---|---|
| Cut-off | $V_{GS}<V_T$ | about 0 |
| Triode (linear) | $V_{DS}<V_{ov}$ | $\beta[V_{ov}V_{DS}-V_{DS}^2/2]$ |
| Saturation | $V_{DS}\ge V_{ov}$ | $\frac{\beta}{2}V_{ov}^2$ |

In saturation the channel is **pinched off** at the drain end. Extra $V_{DS}$ no longer adds current (ideally).

Transconductance in saturation: $g_m=\beta V_{ov}=\sqrt{2\beta I_D}$.

::: example find the region, then the current
**Question.** $V_T=1$ V, $\beta=2$ mA/V², $V_{GS}=3$ V, $V_{DS}=5$ V.

**Step 1.** $V_{ov}=3-1=2$ V.

**Step 2.** Is $V_{DS}\ge V_{ov}$? $5\ge2$, yes. **Saturation.**

**Step 3.** $I_D=\frac{2}{2}\times2^2=\mathbf{4\ mA}$.

Now set $V_{DS}=1$ V. Then $1<2$, so it is triode: $I_D = 2[2\times1-0.5]=\mathbf{3\ mA}$.
:::

## The CMOS inverter

::: define CMOS inverter
Definition: A CMOS inverter is a logic gate made of a pMOS and an nMOS transistor in series between supply and ground, whose output is the opposite of its input.
Explanation: In both final states one transistor is off, so the **static power** is almost zero. The output swings fully from 0 to $V_{DD}$.
Simple example: Two taps on one pipe: when one opens, the other closes.
Scientific example: Input 0 V: the pMOS is on, the output is 5 V. Input 5 V: the nMOS is on, the output is 0 V.
:::

{{fig:cmos-inverter}}

- Input **low**: pMOS on, nMOS off. Output is pulled to $V_{DD}$.
- Input **high**: nMOS on, pMOS off. Output is pulled to 0 V.

At rest one transistor is always off, so no current flows from supply to ground. That is why CMOS uses so little **static** power.

{{fig:cmos-vtc}}

## Switching point

The switching threshold $V_M$ is where $V_{in}=V_{out}$. Both transistors are then in saturation, so their currents are equal:

$$V_M=\frac{V_{Tn}+r(V_{DD}-|V_{Tp}|)}{1+r},\qquad r=\sqrt{\frac{\beta_p}{\beta_n}}$$

If $\beta_n=\beta_p$ and the thresholds match, $V_M=V_{DD}/2$. Holes move about 2 to 3 times slower than electrons, so the **pMOS is made 2 to 3 times wider** to match.

::: example switching point
**Question.** $V_{DD}=5$ V, $V_{Tn}=|V_{Tp}|=1$ V, $\beta_p=\beta_n/4$. Where does the inverter switch?

**Step 1.** *Formula.* $V_M=\dfrac{V_{Tn}+r(V_{DD}-|V_{Tp}|)}{1+r}$ with $r=\sqrt{\beta_p/\beta_n}$.

**Step 2.** *Find r.* $\sqrt{1/4}=0.5$.

**Step 3.** *Top.* $1+0.5\times(5-1)=1+2=3$.

**Step 4.** *Bottom.* $1+0.5=1.5$.

**Step 5.** *Divide.* $V_M=\dfrac3{1.5}=\mathbf{2.0\ V}$.

**Remember.** A stronger nMOS pulls the switching point **down**.
:::

## Power

::: define Dynamic power
Definition: Dynamic power is the power that a logic circuit uses for charging and discharging its load capacitance when it switches.
Explanation: $P=\alpha C_LV_{DD}^2f$. The voltage counts **squared**.
Simple example: Filling and emptying a bucket again and again.
Scientific example: 1 pF, 1 V, 1 GHz, α = 1: $10^{-12}\times1\times10^9=1$ mW.
:::

Each time the output charges and discharges a load $C_L$, energy is lost as heat:

$$P_{dyn}=\alpha C_LV_{DD}^2f$$

$\alpha$ is the fraction of clock cycles in which the output charges (1 for a clock-like signal). Because of the **square**, lowering $V_{DD}$ saves the most power.

## What the papers keep asking

1. **Regions along the curve** of the CMOS inverter, from $V_{in}=0$ upwards:

| Region | nMOS | pMOS |
|---|---|---|
| A | off | linear |
| B | **saturated** | linear |
| C (middle) | **saturated** | **saturated** |
| D | linear | saturated |
| E | linear | off |

2. **Pass transistors:** an nMOS passes at most $V_G-V_T$. If its output drives another **gate**, the loss adds up. If it passes through another **drain**, it does not.
3. **Threshold voltage** from its parts, and the depletion charge $Q_d=qN_AW$.
4. **Read the function** of an nMOS network (series = AND, parallel = OR, bar over all).

## More solved examples

::: try pass transistors in a row
$V_{DD}=3$ V, $V_T=0.6$ V. (a) Three nMOS in series, all gates at 3 V, 3 V at the input. What comes out? (b) The output of the first drives the gate of a second one, whose drain is at 3 V.
---
**(a)** Each one can pass up to $3-0.6=2.4$ V. The second gets 2.4 V and passes it on unchanged. Output $\mathbf{2.4\ V}$: one loss only.

**(b)** The second has only 2.4 V at its gate: $2.4-0.6=\mathbf{1.8\ V}$: two losses.
:::

::: try threshold voltage from its parts
Oxide 10 nm, flat-band −0.9 V, surface potential 0.7 V, depletion charge $5\times10^{-8}$ C/cm². Find $V_T$.
---
**Step 1.** $C_{ox}=\dfrac{3.45\times10^{-13}}{10^{-6}}=3.45\times10^{-7}$ F/cm².

**Step 2.** Charge ÷ capacitance: $\dfrac{5\times10^{-8}}{3.45\times10^{-7}}=0.145$ V.

**Step 3.** $V_T=-0.9+0.7+0.145=\mathbf{-0.055\ V}$. Nearly zero. A small boron implant is needed to raise it.
:::

::: try switching point
A CMOS inverter has $V_{DD}=5$ V, thresholds 1 V and −1 V. Where does it switch if both transistors are equally strong? And if the nMOS is four times stronger?
---
**Step 1.** Both saturated: $\sqrt{k_n}(V-1)=\sqrt{k_p}(5-V-1)$.

**Step 2.** Equal: $V-1=4-V$, so $V=\mathbf{2.5\ V}$.

**Step 3.** Four times: $2(V-1)=4-V$, so $3V=6$ and $V=\mathbf{2\ V}$. The stronger nMOS pulls the point down.
:::

::: try power of a chip
A chip switches 2 nF in all at 500 MHz with 1 V. How much power is it? What does 0.8 V save?
---
**Step 1.** *Formula.* $P=CV^2f$.

**Step 2.** *Put in.* $2\times10^{-9}\times1^2\times5\times10^8=\mathbf{1\ W}$.

**Step 3.** *0.8 V: only the voltage changes, and it counts squared.* $0.8^2=0.64$. So 0.64 W, **36% less**.

**Lesson.** Voltage is the best place to save.
:::

## Also asked in the exam

**Loads of a CMOS cascode amplifier, from small to large output swing:** simple cascode current source (needs $V_T+2V_{ov}$), low-voltage cascode ($2V_{ov}$), simple current source ($V_{ov}$), ideal current source.

**NMOS as a pass switch:** the output is the smaller of the input and $V_G-V_T$. So a weak "1" passes.

**nMOS inverter with depletion load:** $V_{inv}=V_t-\dfrac{V_{td}}{\sqrt{Z_{pu}/Z_{pd}}}$. Usual ratio 4 : 1. **Resistive load:** $V_{OH}=V_{DD}$.

::: shortcut
- **Which region?** Compare $V_{DS}$ with $V_{GS}-V_T$. Larger: saturation.
- **Gate joined to drain → always saturation** (if on).
- **Equal rise and fall:** $W_p\approx2.5W_n$, because holes are slower. Then the switching point is $\dfrac{V_{DD}}2$.
- **Voltage half → dynamic power a quarter.**
:::

::: mistake
- **Mixing the two conditions.** Saturation needs $V_{DS}\ge V_{GS}-V_T$, not $V_{DS}\ge V_{GS}$.
- **Forgetting the 1/2** in the saturation formula.
- **"MOSFET saturation is like BJT saturation."** It is the opposite. A MOSFET amplifies in saturation; a BJT amplifies in the active region.
- **"CMOS uses no power."** It uses little static power, but switching power grows with frequency.
:::

::: summary
- Gate above $V_T$ makes an electron channel in an nMOS.
- Thin oxide and light body doping lower $V_T$; body bias raises it.
- Saturation: $I_D=\frac{\beta}{2}(V_{GS}-V_T)^2$ when $V_{DS}\ge V_{GS}-V_T$.
- Equal strengths give $V_M=V_{DD}/2$; make the pMOS wider.
- $P_{dyn}=\alpha C_LV_{DD}^2f$.
:::
