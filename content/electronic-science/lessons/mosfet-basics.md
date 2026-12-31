## The story

::: story The bridge that appears when you call it
Two islands stand apart in a river. There is no bridge, so nobody crosses. A guard on a tower raises a flag. The higher he raises it, the more people swim up and join hands on the water, until they form a bridge. Now others can walk across. He lowers the flag and the bridge melts away.

The islands are the **source** and the **drain**. The flag is the **gate voltage**. The bridge of people is the **channel**. The guard never touches anyone: there is glass between him and the river. That glass is the **gate oxide**.
:::

## Structure

::: define MOSFET
Definition: A MOSFET is a field effect transistor whose gate is separated from the channel by a thin insulating oxide layer.
Explanation: Gate, oxide and silicon form a capacitor. The gate voltage draws carriers to the surface and so makes the channel. Practically no DC current flows into the gate.
Simple example: A magnet under the table moves iron powder, without touching it.
Scientific example: The input resistance is $10^{12}$ Ω and more. That is why a chip can hold billions of them.
:::

An n-channel MOSFET starts with p-type silicon. Two n⁺ islands are made in it: source and drain. Between them, on the surface, lies a very thin layer of SiO₂, and on top of it the gate.

**M-O-S** = Metal, Oxide, Semiconductor. The gate is insulated, so the gate current is practically zero and the input resistance is $10^{12}$ Ω or more. The fourth terminal is the **body** (substrate).

## Three things the surface can do

::: define Accumulation, depletion and inversion
Definition: These are the three states of the surface under the gate. Accumulation: majority carriers gather there. Depletion: free carriers are pushed away. Inversion: minority carriers become more numerous at the surface than the majority carriers in the bulk.
Explanation: Strong inversion begins when the surface potential is $2\phi_F$. The gate voltage needed for it is the **threshold voltage**.
Simple example: First the locals fill the square, then they are sent away, then strangers fill it.
Scientific example: On p-type silicon with $10^{16}$ cm⁻³: $\phi_F=0.026\ln\dfrac{10^{16}}{1.5\times10^{10}}=0.35$ V, so inversion begins at a surface potential of 0.70 V.
:::

Raise the gate voltage slowly from negative to positive (p-type body):

1. **Accumulation** ($V_G<0$): holes are pulled to the surface.
2. **Depletion** (small $V_G>0$): holes are pushed away and negative ions remain.
3. **Inversion** ($V_G>V_T$): electrons gather at the surface. The surface has become n-type. This is the channel.

The gate voltage at which strong inversion begins is the **threshold voltage** $V_T$.

## Four kinds of MOSFET

::: define Enhancement and depletion mode
Definition: In an enhancement mode MOSFET no channel exists at zero gate voltage; the gate voltage must create it. In a depletion mode MOSFET a channel exists already at zero gate voltage; the gate voltage can remove it.
Explanation: So the first is normally **off**, the second normally **on**.
Simple example: A door that is closed until you push, and one that is open until you close it.
Scientific example: All modern CMOS chips use enhancement mode transistors.
:::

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

**Step 1.** *Formula.* $g_m=\dfrac{2I_D}{V_{ov}}$.

**Step 2.** *Put in.* $g_m=\dfrac{2\times4\text{ mA}}{2\text{ V}}=\mathbf{4\ mS}$. (mA ÷ V = mS.)
:::

::: check Why must you never touch the gate pin of a bare MOSFET?
**Idea.** The gate is a tiny capacitor: $V=\dfrac QC$. A very small $C$ means a large $V$ from a small charge.

**Step 1.** Numbers: 0.1 nC on 1 pF gives $V=\dfrac{10^{-10}}{10^{-12}}=100$ V.

**Step 2.** SiO₂ breaks at about 10 MV/cm = 1 V for each nm. An oxide of 5 nm dies at 5 V.

**Answer.** **Static charge** from your finger punches through the oxide for ever.

**Remember.** So chips have protection diodes, and are sold in conducting foam. The high input resistance is the reason: the charge cannot leak away.
:::

## What the papers keep asking

Four papers in one year asked 23 questions about this device. They are mostly **formulas**. So learn the family as one story:

1. **Charge in the channel** at the place y: $Q_n=C_{ox}(V_{GS}-V_T-V(y))$ (its sign is negative for electrons).
2. **Resistance of a thin slice** dy: $dR=\dfrac{dy}{W\mu Q_n}$. Current × dR = dV. Add up from source to drain and you have
3. **the current:** $I_D=\mu C_{ox}\dfrac WL\left[(V_{GS}-V_T)V_{DS}-\dfrac{V_{DS}^2}2\right]$.
4. **Saturation** begins when the channel charge at the drain is zero: $V_{DS}=V_{GS}-V_T$. Put it in: $I_D=\dfrac12\mu C_{ox}\dfrac WL(V_{GS}-V_T)^2$.
5. **Derivatives:** $g_m=\partial I_D/\partial V_{GS}$ and $g_{ds}=\partial I_D/\partial V_{DS}$.

| | Linear region | Saturation |
|---|---|---|
| $g_m$ | $\mu C_{ox}\frac WLV_{DS}$ | $\mu C_{ox}\frac WL(V_{GS}-V_T)$ |
| $g_{ds}$ | large | nearly 0 |
| $C_{gd}$ | half of the gate capacitance | nearly 0 (only overlap) |
| $C_{gs}$ | half of the gate capacitance | $\frac23WLC_{ox}$ |

**Highest frequency:** $f_T=\dfrac{g_m}{2\pi C_G}=\dfrac{\mu(V_{GS}-V_T)}{2\pi L^2}$. A shorter channel helps with the **square**.

**Threshold of an ideal MOS:** $V_T=2\phi_F+\dfrac{\sqrt{2\varepsilon_sqN_A(2\phi_F)}}{C_{ox}}$. In a real one add the flat-band voltage $V_{FB}=\phi_{ms}-Q_{ox}/C_{ox}$.

## More solved examples

::: try which region, which current?
$\mu C_{ox}W/L=2$ mA/V², $V_T=1$ V, $V_{GS}=3$ V. Find $I_D$ for $V_{DS}=1$ V and for 5 V.
---
**Step 1.** Overdrive: $V_{GS}-V_T=2$ V. The border is $V_{DS}=2$ V.

**Step 2.** 1 V is below it: linear. $I_D=2[2\times1-0.5]=\mathbf{3\ mA}$.

**Step 3.** 5 V is above it: saturation. $I_D=\frac12\times2\times2^2=\mathbf{4\ mA}$.
:::

::: try find the constant from the sizes
μ = 500 cm²/Vs, $C_{ox}=10^{-7}$ F/cm², W = 20 µm, L = 2 µm. Find $k=\mu C_{ox}W/L$, and $g_m$ for 1 V overdrive in saturation.
---
**Step 1.** $\mu C_{ox}=500\times10^{-7}=5\times10^{-5}$ A/V² = 50 µA/V².

**Step 2.** $W/L=10$, so $k=\mathbf{0.5\ mA/V^2}$.

**Step 3.** $g_m=k(V_{GS}-V_T)=\mathbf{0.5\ mS}$.
:::

::: try sort by output conductance
Put in rising order of $g_{ds}$: triode, saturation, deep triode, edge of saturation.
---
**Think.** $g_{ds}$ is the **slope** of the output curve. At the start the curve is steep, later it becomes flat.

**Answer.** saturation < edge of saturation < triode < deep triode.
:::

::: try symbols
How do you see from the symbol whether a MOSFET is enhancement or depletion, and n or p?
---
**Step 1.** Look at the channel line. **Broken**: there is no channel yet: enhancement. **Full**: a channel is there from the start: depletion.

**Step 2.** Look at the arrow of the body. It points from p to n. **In** = the channel is n. **Out** = the channel is p.
:::

::: try how fast?
μ = 500 cm²/Vs, overdrive 1 V, L = 1 µm. Find $f_T$. What does L = 0.5 µm give?
---
**Step 1.** *Formula.* $f_T=\dfrac{\mu V_{ov}}{2\pi L^2}$.

**Step 2.** *L in cm, because μ is in cm².* 1 µm $=10^{-4}$ cm, squared $10^{-8}$ cm².

**Step 3.** *Put in.* $\dfrac{500\times1}{2\pi\times10^{-8}}=8\times10^9$ Hz $=\mathbf{8\ GHz}$.

**Step 4.** *Half the length.* L stands squared below: four times as fast, **32 GHz** (as long as the carriers do not reach their top speed).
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

::: shortcut
- **$V_{GS}-V_T$ twice as large → $I_D$ four times** in saturation, twice in the linear region.
- **nMOS on p-substrate, pMOS on n-substrate.** Channel always the opposite of the substrate.
- **C-V curve:** at high frequency the capacitance stays low in inversion; at low frequency it comes back to $C_{ox}$.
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
