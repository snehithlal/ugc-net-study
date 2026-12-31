## The story

::: story The bridge that appears when you call it
Two islands stand apart in a river. There is no bridge, so nobody crosses. A guard on a tower raises a flag. The higher he raises it, the more people swim up and join hands on the water, until they form a bridge. Now others can walk across. He lowers the flag and the bridge melts away.

The islands are the **source** and the **drain**. The flag is the **gate voltage**. The bridge of people is the **channel**. The guard never touches anyone: there is glass between him and the river. That glass is the **gate oxide**.
:::

## Structure

An n-channel MOSFET starts with p-type silicon. Two n⁺ islands are made in it: source and drain. Between them, on the surface, lies a very thin layer of SiO₂, and on top of it the gate.

**M-O-S** = Metal, Oxide, Semiconductor. The gate is insulated, so the gate current is practically zero and the input resistance is $10^{12}$ Ω or more. The fourth terminal is the **body** (substrate).

## Three things the surface can do

Raise the gate voltage slowly from negative to positive (p-type body):

1. **Accumulation** ($V_G<0$): holes are pulled to the surface.
2. **Depletion** (small $V_G>0$): holes are pushed away and negative ions remain.
3. **Inversion** ($V_G>V_T$): electrons gather at the surface. The surface has become n-type. This is the channel.

The gate voltage at which strong inversion begins is the **threshold voltage** $V_T$.

## Four kinds of MOSFET

| Type | Channel at $V_{GS}=0$? | Turns on when |
|---|---|---|
| n enhancement | no | $V_{GS}$ goes above $+V_T$ |
| n depletion | yes | already on; negative $V_{GS}$ turns it off |
| p enhancement | no | $V_{GS}$ goes below $-|V_T|$ |
| p depletion | yes | already on; positive $V_{GS}$ turns it off |

**Enhancement** = must be switched on. **Depletion** = must be switched off. In a circuit symbol, a broken line means enhancement and a solid line means depletion. Computer chips use enhancement types.

## Three regions of operation

Let $V_{ov}=V_{GS}-V_T$ (the **overdrive**).

{{fig:mos-curve}}

- **Cut-off:** $V_{GS}<V_T$. No current. (Really a tiny **subthreshold** current remains.)
- **Triode (linear, ohmic):** $V_{DS}<V_{ov}$. It acts like a resistor.

$$I_D=\mu_nC_{ox}\frac WL\left[(V_{GS}-V_T)V_{DS}-\frac{V_{DS}^2}2\right]$$

- **Saturation:** $V_{DS}\ge V_{ov}$. The channel is pinched off at the drain end and the current is nearly constant.

$$I_D=\frac12\mu_nC_{ox}\frac WL(V_{GS}-V_T)^2$$

A careful note on words. In a **BJT**, saturation means fully on, like a closed switch. In a **MOSFET**, saturation is the amplifying region. The MOSFET switch works in the triode region.

::: example which region?
**Question.** $V_T=1$ V, $k=\mu_nC_{ox}W/L=2$ mA/V², $V_{GS}=3$ V, $V_{DS}=5$ V. Find $I_D$.

**Step 1.** Is it on? $3>1$, yes.

**Step 2.** Overdrive: $3-1=2$ V.

**Step 3.** Compare: $V_{DS}=5\ge2$, so saturation.

**Step 4.** $I_D=\frac12\times2\times2^2=\mathbf{4\ mA}$.

Always do steps 1 to 3 before choosing a formula.
:::

## Small effects that appear in questions

- **Channel length modulation:** more $V_{DS}$ makes the channel slightly shorter, so current rises a little: multiply by $(1+\lambda V_{DS})$. It gives an output resistance $r_o=\dfrac{1}{\lambda I_D}$. It is like the Early effect of a BJT.
- **Body effect:** if the source is above the body voltage, $V_T$ increases:

$$V_T=V_{T0}+\gamma\left(\sqrt{2\phi_F+V_{SB}}-\sqrt{2\phi_F}\right)$$

- **Temperature:** both $\mu$ and $V_T$ fall when hot. At high current the mobility wins and the current falls. So there is no thermal runaway.

## Transconductance and equivalent circuit

$$g_m=\mu_nC_{ox}\frac WLV_{ov}=\sqrt{2\mu_nC_{ox}\frac WLI_D}=\frac{2I_D}{V_{ov}}$$

The small-signal model: the gate is open, and between drain and source there is a current source $g_mv_{gs}$ in parallel with $r_o$. At high frequency, add $C_{gs}$ and $C_{gd}$. The speed limit is

$$f_T=\frac{g_m}{2\pi(C_{gs}+C_{gd})}$$

As a switch, its **on-resistance** is $R_{on}=\dfrac{1}{\mu_nC_{ox}\frac WLV_{ov}}$.

::: example transconductance
**Question.** $I_D=4$ mA and $V_{ov}=2$ V. Find $g_m$.

$g_m=2I_D/V_{ov}=8/2=\mathbf{4\ mS}$.
:::

::: check Why must you never touch the gate pin of a bare MOSFET?
The oxide is only a few nanometres thick. **Static charge** from your finger can reach hundreds of volts and punch through it. Chips have protection diodes at their pins for this reason.
:::

## Also asked in the exam

**Threshold voltage in three parts:** $V_T=V_{FB}+\phi_s+\dfrac{|Q_d|}{C_{ox}}$. $V_{FB}$ is the **flat-band voltage**: the gate voltage at which the bands are flat. $\phi_s=2\phi_F$ at strong inversion.

**Capacitance $C_{gd}$:** linear region $\frac12C_{ox}WL+C_{ox}WL_D$, saturation only the overlap $C_{ox}WL_D$.

**Signs:** NMOS: $\phi_F$ of the p-substrate is negative, $V_{SB}$ positive. PMOS: the opposite.

**Physics form:** inversion charge $Q_n=-[V_G-\psi_s]C_i-Q_B$, resistance of a piece $\dfrac{dy}{Z\mu_n\lvert Q_n\rvert}$, highest frequency $\dfrac{\mu V_D}{2\pi L^2}$.

**Velocity:** $v=\dfrac{\mu E}{[1+(\mu E/v_s)^n]^{1/n}}$: small field μE, large field $v_s$. **Debye length:** $\sqrt{\dfrac{kT\varepsilon_s}{q^2p}}$.

**MESFET:** a metal such as tungsten on an *n-type* channel. Its transfer curve is like that of a depletion MOSFET.

::: exam
Choosing the region is half of the marks. Other favourites: enhancement or depletion type, the body effect, and why input resistance is so high. The physics of $V_T$ and the CMOS inverter are in Unit 2.
:::

::: mistake
- **Using the saturation formula everywhere.** Compare $V_{DS}$ with $V_{ov}$ first.
- **Forgetting the ½.**
- **Thinking the BJT and the MOSFET mean the same thing by "saturation".**
:::

::: summary
- Insulated gate: input resistance $\ge10^{12}$ Ω.
- Accumulation, depletion, inversion. $V_T$ marks strong inversion.
- Triode: $V_{DS}<V_{ov}$. Saturation: $V_{DS}\ge V_{ov}$, $I_D=\frac k2V_{ov}^2$.
- $g_m=kV_{ov}=2I_D/V_{ov}$, $r_o=1/\lambda I_D$.
- Body effect raises $V_T$.
- Enhancement: off at zero. Depletion: on at zero.
:::
