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

Same box, drawn differently: a **current source in parallel with a resistor**.

$$I_N=I_{sc}=\frac{V_{TH}}{R_{TH}},\qquad R_N=R_{TH}$$

For the example above, $I_N=8/2.4=3.33$ A.

## Maximum power transfer

How big should the load be to receive the most power?

{{fig:max-power}}

- Pure resistance: $R_L=R_{TH}$
- AC, load fully adjustable: $Z_L=Z_{TH}^*$ (the **complex conjugate**)
- AC, load can only be a resistor: $R_L=|Z_{TH}|$

$$P_{max}=\frac{V_{TH}^2}{4R_{TH}}$$

At this point the **efficiency is only 50%**, because the source resistance wastes as much as the load gets. Radio and audio stages accept this. Power stations never do.

::: example maximum power
For $V_{TH}=8$ V and $R_{TH}=2.4$ Ω: choose $R_L=2.4$ Ω and get $64/9.6=\mathbf{6.67\ W}$.

**AC version.** If $Z_{TH}=3+j4$ Ω, choose $Z_L=3-j4$ Ω. If only a resistor is allowed, choose $|3+j4|=5$ Ω.
:::

## Other theorems you should recognise

- **Reciprocity:** swap the source and the ammeter, and the reading stays the same. Needs a linear, bilateral network with one independent source and no dependent sources.
- **Millman:** several voltage sources with series resistors, all in parallel: $V=\dfrac{\sum V_k/R_k}{\sum 1/R_k}$.
- **Tellegen:** the sum of all branch powers is zero. It works for **any** lumped network, even a nonlinear one.
- **Substitution:** a branch may be replaced by a source with the same voltage or current.

::: example Millman, the fast way
The superposition example above: $V_X=\dfrac{12/4+6/2+0/4}{1/4+1/2+1/4}=\dfrac{6}{1}=\mathbf{6\ V}$. Same answer in one line.
:::

## Also asked in the exam

**Symmetry and reciprocity** are often mixed up. Reciprocal: $Z_{12}=Z_{21}$. Symmetrical: $Z_{11}=Z_{22}$.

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
