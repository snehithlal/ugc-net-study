## The story

::: story The telegraph engineer's box
Léon Charles Thévenin was a French telegraph engineer who also taught beginners. In 1883 he wanted to spare them long calculations. A telegraph network could have hundreds of wires and batteries. But the man at the end of the line has only **two terminals**. What can he know about all that is behind them?

Only two things, said Thévenin: how much it **pushes** and how much it **resists**. One battery and one resistor tell the whole story. Some engineers thought it was wrong. The academy found it not new. Today no engineer can work a single day without it.
:::

## The big idea

::: idea
Imagine a sealed box with two terminals. Inside may be a messy circuit with many batteries and resistors. From outside you cannot tell it apart from **one battery with one resistor**. Network theorems let us replace the mess with that simple pair.
:::

::: recall Ohm's law and the two divider rules
- $V=IR$.
- Series resistors add. Two in parallel: $R_1R_2/(R_1+R_2)$.
- **Voltage divider:** voltage across $R_2$ is $V\dfrac{R_2}{R_1+R_2}$.
- **Current divider:** current in $R_1$ is $I\dfrac{R_2}{R_1+R_2}$. Note that the *other* resistor is on top.
:::

## Superposition

::: define Superposition theorem
Definition: Superposition theorem: in a linear network with several independent sources, the voltage or current in any branch is the algebraic sum of those produced by each source acting alone.
Explanation: "Alone" means: the other voltage sources are replaced by short circuits, the current sources by open circuits. **Dependent sources stay.** It holds for voltage and current, **not for power**, because power goes with the square.
Simple example: Two people push a cart. The total push is the sum of both.
Scientific example: Two sources alone give 2 A and 1 A in 5 Ω. Together 3 A and $3^2\times5=45$ W, not $20+5=25$ W.
:::

**In a linear circuit with several sources, find the effect of each source alone, then add.**

While you study one source, switch the others off:

- Voltage source off = **short circuit** (0 V)
- Current source off = **open circuit** (0 A)
- **Never** switch off dependent sources. They stay.

Superposition works for voltage and current. It does **not** work for power, because power depends on the square of the current.

::: example two sources
**Question.** Node X joins to a 12 V source through 4 Ω, to a 6 V source through 2 Ω, and to ground through 4 Ω. Find the voltage at X.

**Only 12 V.** The 6 V source is a short. 2 Ω and 4 Ω are now in parallel: $8/6=1.333$ Ω. Divider: $12\times1.333/(4+1.333)=3$ V.

**Only 6 V.** The 12 V source is a short. 4 Ω and 4 Ω in parallel give 2 Ω. Divider: $6\times2/(2+2)=3$ V.

**Add:** $V_X=3+3=\mathbf{6\ V}$.
:::

## Thevenin's theorem

::: define Thevenin's theorem
Definition: Thevenin's theorem: any linear two-terminal network can be replaced by a single voltage source in series with a single impedance.
Explanation: The source $V_{TH}$ is the **open circuit voltage** at the terminals. The impedance $R_{TH}$ is seen from the terminals with all independent sources switched off.
Simple example: The wall socket: you do not see the whole power station, only 230 V and a small inner resistance.
Scientific example: 12 V, 4 Ω and 12 Ω as a divider: $V_{TH}=12\times\dfrac{12}{16}=9$ V and $R_{TH}=\dfrac{4\times12}{16}=3$ Ω.
:::

{{fig:thevenin}}

Three steps:

1. **Remove the load.**
2. $V_{TH}$ is the **open-circuit voltage** between the terminals.
3. $R_{TH}$ is the resistance seen from the terminals with independent sources switched off.

If the circuit has a **dependent source**, step 3 changes: use $R_{TH}=V_{oc}/I_{sc}$, or connect a 1 V test source and measure the current.

::: example Thevenin step by step
**Question.** A 20 V source feeds 6 Ω in series, then 4 Ω to ground. The load is across the 4 Ω. Find the equivalent, then the current in a 5.6 Ω load.

**Step 1.** Remove the load.

**Step 2.** $V_{TH}=20\times4/(6+4)=8$ V.

**Step 3.** Short the 20 V source. 6 Ω and 4 Ω are now in parallel: $R_{TH}=24/10=2.4$ Ω.

**Step 4.** Load current $=8/(2.4+5.6)=\mathbf{1\ A}$.
:::

## Norton's theorem

::: define Norton's theorem
Definition: Norton's theorem: any linear two-terminal network can be replaced by a single current source in parallel with a single impedance.
Explanation: The source $I_N$ is the **short circuit current**. The impedance is the same as Thevenin's: $I_N=\dfrac{V_{TH}}{R_{TH}}$.
Simple example: The same shop, described by its flow of goods instead of its prices.
Scientific example: For $V_{TH}=9$ V and $R_{TH}=3$ Ω: $I_N=3$ A beside 3 Ω.
:::

Same box, drawn differently: a **current source in parallel with a resistor**.

$$I_N=I_{sc}=\frac{V_{TH}}{R_{TH}},\qquad R_N=R_{TH}$$

For the example above, $I_N=8/2.4=3.33$ A.

## Maximum power transfer

::: define Maximum power transfer theorem
Definition: Maximum power transfer theorem: a source delivers maximum power to a load when the load impedance is the complex conjugate of the source impedance. For DC this means equal resistances.
Explanation: $P_{max}=\dfrac{V_{TH}^2}{4R_{TH}}$. The efficiency is then only **50%**. So it is used in communication, not in power supply.
Simple example: A gear that is neither too light nor too heavy.
Scientific example: $Z_{TH}=50+j20$ Ω needs $Z_L=50-j20$ Ω.
:::

How big should the load be to receive the most power?

{{fig:max-power}}

- Pure resistance: $R_L=R_{TH}$
- AC, load fully adjustable: $Z_L=Z_{TH}^*$ (the **complex conjugate**)
- AC, load can only be a resistor: $R_L=|Z_{TH}|$

$$P_{max}=\frac{V_{TH}^2}{4R_{TH}}$$

At this point the **efficiency is only 50%**, because the source resistance wastes as much as the load gets. Radio and audio stages accept this. Power stations never do.

::: example maximum power
**Question.** $V_{TH}=8$ V and $R_{TH}=2.4$ Ω. Which load gets the most power, and how much?

**Step 1.** *Rule.* The load must be equal to $R_{TH}$: $R_L=2.4$ Ω.

**Step 2.** *Formula.* $P_{max}=\dfrac{V_{TH}^2}{4R_{TH}}$.

**Step 3.** *Put in.* $\dfrac{8^2}{4\times2.4}=\dfrac{64}{9.6}=\mathbf{6.67\ W}$.

**With AC.** If $Z_{TH}=3+j4$ Ω, choose $Z_L=3-j4$ Ω. If only a resistor is allowed, choose its size: $\sqrt{3^2+4^2}=5$ Ω.
:::

## Other theorems you should recognise

::: define Reciprocity theorem
Definition: Reciprocity theorem: in a linear, bilateral network with a single source, the ratio of response to excitation stays the same when the positions of source and response are exchanged.
Explanation: It needs passive, bilateral elements. Dependent sources or diodes break it. In two-port language: $Z_{12}=Z_{21}$.
Simple example: If I can see your eyes in the mirror, you can see mine.
Scientific example: 10 V in branch 1 give 2 A in branch 3. Then 10 V in branch 3 give 2 A in branch 1.
:::

- **Reciprocity:** swap the source and the ammeter, and the reading stays the same. Needs a linear, bilateral network with one independent source and no dependent sources.
- **Millman:** several voltage sources with series resistors, all in parallel: $V=\dfrac{\sum V_k/R_k}{\sum 1/R_k}$.
- **Tellegen:** the sum of all branch powers is zero. It works for **any** lumped network, even a nonlinear one.
- **Substitution:** a branch may be replaced by a source with the same voltage or current.

::: example Millman, the fast way
**Question.** The two-source example above once more, now in one line.

**Step 1.** *Formula.* $V_X=\dfrac{\text{sum of }V/R}{\text{sum of }1/R}$.

**Step 2.** *Top.* $\dfrac{12}4+\dfrac62+\dfrac04=3+3+0=6$.

**Step 3.** *Bottom.* $\dfrac14+\dfrac12+\dfrac14=1$.

**Step 4.** *Divide.* $V_X=\dfrac61=\mathbf{6\ V}$. The same answer.
:::

## The method, slowly

**Which theorem should I take?**

| The question says | Use |
|---|---|
| "current in the 5 Ω resistor" and only that one matters | Thevenin |
| several sources, simple resistors | superposition or Millman |
| "maximum power", "best load" | Thevenin first, then $R_L=R_{TH}$ |
| "short circuit current" | Norton |

**Thevenin without fear**

1. Put your finger on the load and **take it out**. Mark the two open ends A and B.
2. **Voltage between A and B:** no current flows in the open wire, so resistors that lead only to A or B have no voltage drop.
3. **Resistance between A and B:** make voltage sources a wire, cut the current sources. Stand at A and B and look in.
4. Draw the small circuit: $V_{TH}$, $R_{TH}$, load. One line of Ohm's law finishes it.

## More solved examples

::: try a bridge circuit
20 V feeds two arms. Left arm: 6 Ω on top, 4 Ω below. Right arm: 3 Ω on top, 7 Ω below. A 1.5 Ω resistor joins the two middle points. Find its current.
---
**Step 1.** Take the 1.5 Ω out. Now there are two separate dividers.

**Step 2.** Left middle: $20\times4/10=8$ V. Right middle: $20\times7/10=14$ V. So $V_{TH}=14-8=6$ V.

**Step 3.** Make the source a wire. Then 6 and 4 are in parallel: 2.4 Ω. And 3 and 7 are in parallel: 2.1 Ω. From A to B we pass both: $R_{TH}=4.5$ Ω.

**Step 4.** $I=\dfrac6{4.5+1.5}=\mathbf{1\ A}$, from the right to the left.
:::

::: try a current source inside
A 5 A source has 10 Ω in parallel. Another 10 Ω leads from there to terminal A. Find $V_{TH}$, $R_{TH}$ and $I_N$.
---
**Step 1.** A is open, so nothing flows in the second resistor. All 5 A go through the first one: $V_{TH}=5\times10=\mathbf{50\ V}$.

**Step 2.** Cut the current source. From A we see $10+10=\mathbf{20\ \Omega}$.

**Step 3.** $I_N=50/20=\mathbf{2.5\ A}$.
:::

::: try with a dependent source
12 V feeds terminal A through 4 Ω. The current in this resistor is $i_x$. A dependent source pushes $2i_x$ into A as well. Find the Thevenin equivalent.
---
**Step 1. Open circuit.** Nothing can leave A, so $i_x+2i_x=0$ and $i_x=0$. No drop on the 4 Ω: $V_{TH}=\mathbf{12\ V}$.

**Step 2. Short circuit.** A is at 0 V. $i_x=12/4=3$ A. The short carries $i_x+2i_x=9$ A.

**Step 3.** $R_{TH}=V_{oc}/I_{sc}=12/9=\mathbf{1.33\ \Omega}$.

**Notice.** Just looking in and seeing "4 Ω" would be **wrong**. A dependent source changes the resistance.
:::

::: try maximum power with AC
$V_{TH}=20$ V (RMS), $Z_{TH}=6+j8$ Ω. Find the largest power (a) with any load, (b) with only a resistor.
---
**(a)** Load $6-j8$. The two reactances cancel. $P=\dfrac{V^2}{4R}=\dfrac{400}{24}=\mathbf{16.7\ W}$.

**(b)** $R_L=|6+j8|=10$ Ω. Total impedance $16+j8$, size $\sqrt{256+64}=17.9$ Ω.

$I=20/17.9=1.118$ A. $P=1.118^2\times10=\mathbf{12.5\ W}$. Less than in (a), because the reactance is still there.
:::

## Also asked in the exam

**Symmetry and reciprocity** are often mixed up. Reciprocal: $Z_{12}=Z_{21}$. Symmetrical: $Z_{11}=Z_{22}$.

::: shortcut
- **$R_{TH}=\dfrac{V_{oc}}{I_{sc}}$**: works always, also with dependent sources.
- **Millman:** $V=\dfrac{\sum V_kG_k}{\sum G_k}$ for many branches between two nodes.
- **Maximum power:** half the open voltage on the load, 50% efficiency.
- **Star → delta, equal arms:** ×3. Delta → star: ÷3.
:::

::: mistake
- **Leaving the load connected** while finding $V_{TH}$ or $R_{TH}$.
- **Opening a voltage source** when switching it off. It must be shorted.
- **Adding powers** by superposition.
- **Using $Z_L=Z_{TH}$** for AC. It must be the conjugate.
- **"Maximum power means maximum efficiency."** No. It is only 50%.
:::

::: summary
- Off means: voltage source shorted, current source open, dependent sources left alone.
- $V_{TH}=V_{oc}$, $I_N=I_{sc}$, $R_{TH}=V_{oc}/I_{sc}$.
- Maximum power: $R_L=R_{TH}$ or $Z_L=Z_{TH}^*$; $P=V_{TH}^2/4R_{TH}$; efficiency 50%.
- Superposition: linear circuits only, never for power.
- Tellegen works for everything.
:::
