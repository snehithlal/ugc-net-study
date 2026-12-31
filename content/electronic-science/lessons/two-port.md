## The story

::: story The sealed box with four screws
A technician gives you a black box. It is sealed. There are two screws on the left and two on the right. He says: "You may not open it. Tell me how it will behave in any circuit."

It sounds impossible, but it is easy. You need only **four numbers**. You apply a voltage here, a current there, keep one side open or shorted, and write down four readings. These four numbers describe the box completely, whether it holds one resistor or a thousand transistors. That is the idea of a **two-port network**. The data sheet of every transistor is written in this way.
:::

## The four variables

::: define Two-port network
Definition: A two-port network is an electrical network with two pairs of terminals, one used as input and one as output, described by two voltages and two currents.
Explanation: Two of the four quantities are chosen as independent, the other two follow. This gives six sets of parameters. Both currents are counted **into** the box.
Simple example: A black box with a door in front and a door at the back.
Scientific example: Amplifiers, filters, transformers and transmission lines are two-ports.
:::

Left side (input): $V_1, I_1$. Right side (output): $V_2, I_2$. **Both currents are drawn entering the box.**

Choose any two as "causes" and the other two become "effects". That is why there are several sets of parameters.

{{fig:two-port-box}}

## The sets

**Z (impedance, open circuit):**
$$V_1=Z_{11}I_1+Z_{12}I_2\qquad V_2=Z_{21}I_1+Z_{22}I_2$$

**Y (admittance, short circuit):**
$$I_1=Y_{11}V_1+Y_{12}V_2\qquad I_2=Y_{21}V_1+Y_{22}V_2$$

**h (hybrid):**
$$V_1=h_{11}I_1+h_{12}V_2\qquad I_2=h_{21}I_1+h_{22}V_2$$

**ABCD (transmission):**
$$V_1=AV_2-BI_2\qquad I_1=CV_2-DI_2$$

(The minus sign appears because in a chain we want the current **leaving** the output.)

**How to find any one of them:** look at its equation and make the other term zero.

- $Z_{11}=V_1/I_1$ with $I_2=0$: **output open**.
- $Y_{21}=I_2/V_1$ with $V_2=0$: **output shorted**.

| h-parameter | Meaning | Condition |
|---|---|---|
| $h_{11}$ ($h_i$) | input impedance | output shorted |
| $h_{12}$ ($h_r$) | reverse voltage ratio | input open |
| $h_{21}$ ($h_f$) | forward current gain | output shorted |
| $h_{22}$ ($h_o$) | output admittance | input open |

They have mixed units (Ω, none, none, S): that is why they are called **hybrid**. They suit the BJT, because its input is easily opened and its output easily shorted for AC.

## The T and π shortcuts

**T network** ($Z_a$ left arm, $Z_b$ right arm, $Z_c$ stem):

$$Z_{11}=Z_a+Z_c\qquad Z_{22}=Z_b+Z_c\qquad Z_{12}=Z_{21}=Z_c$$

**π network** ($Y_a$ left leg, $Y_b$ right leg, $Y_c$ bridge):

$$Y_{11}=Y_a+Y_c\qquad Y_{22}=Y_b+Y_c\qquad Y_{12}=Y_{21}=-Y_c$$

::: example a T network
**Question.** A T network has arms 2 Ω and 3 Ω and a stem of 4 Ω. Find the Z-parameters.

**Step 1.** *Rule for a T.* $Z_{11}$ = left arm + stem. $Z_{22}$ = right arm + stem. $Z_{12}=Z_{21}$ = stem alone.

**Step 2.** *Put in.* $Z_{11}=2+4=\mathbf6$ Ω.

**Step 3.** $Z_{22}=3+4=\mathbf7$ Ω.

**Step 4.** $Z_{12}=Z_{21}=\mathbf4$ Ω.
:::

## Reciprocal and symmetrical

::: define Reciprocal and symmetrical network
Definition: A two-port is reciprocal if its transfer from port 1 to port 2 equals that from port 2 to port 1. It is symmetrical if its ports can be exchanged without changing the voltages and currents.
Explanation: Reciprocal: $Z_{12}=Z_{21}$, $Y_{12}=Y_{21}$, $h_{12}=-h_{21}$, $AD-BC=1$. Symmetrical: $Z_{11}=Z_{22}$, $A=D$, $\Delta h=1$.
Simple example: A road that is equally good both ways, and a dumbbell that looks the same from both sides.
Scientific example: T network with arms 2, 3 and stem 4 Ω: $Z_{12}=Z_{21}=4$ (reciprocal), $Z_{11}=6\ne Z_{22}=7$ (not symmetrical).
:::

**Reciprocal:** exchange the source and the meter and the reading is the same. Every network of only R, L, C and transformers is reciprocal. With a transistor or dependent source it usually is not.

**Symmetrical:** the two ends can be exchanged without any change.

| Set | Reciprocal | Symmetrical |
|---|---|---|
| Z | $Z_{12}=Z_{21}$ | $Z_{11}=Z_{22}$ |
| Y | $Y_{12}=Y_{21}$ | $Y_{11}=Y_{22}$ |
| ABCD | $AD-BC=1$ | $A=D$ |
| h | $h_{12}=-h_{21}$ | $h_{11}h_{22}-h_{12}h_{21}=1$ |

## Joining boxes

| Connection | What to do |
|---|---|
| Series-series | add **Z** |
| Parallel-parallel | add **Y** |
| Series-parallel | add **h** |
| Cascade (one after another) | multiply **ABCD** |

The ABCD order matters: first box × second box.

ABCD of a **series** impedance Z: $\begin{pmatrix}1&Z\\0&1\end{pmatrix}$. Of a **shunt** admittance Y: $\begin{pmatrix}1&0\\Y&1\end{pmatrix}$. Multiply these and you can build any ladder.

::: example cascade
**Question.** A 2 Ω series resistor is followed by a 4 Ω shunt resistor. Find ABCD.

$\begin{pmatrix}1&2\\0&1\end{pmatrix}\begin{pmatrix}1&0\\0.25&1\end{pmatrix}=\begin{pmatrix}1.5&2\\0.25&1\end{pmatrix}$. Check: $AD-BC=1.5-0.5=1$. Reciprocal, as it should be.
:::

## Changing from one set to another

- $[Y]=[Z]^{-1}$: $Y_{11}=\dfrac{Z_{22}}{\Delta Z}$, $Y_{12}=-\dfrac{Z_{12}}{\Delta Z}$, $\Delta Z=Z_{11}Z_{22}-Z_{12}Z_{21}$.
- $h_{11}=\dfrac{\Delta Z}{Z_{22}}=\dfrac1{Y_{11}}$, $h_{21}=-\dfrac{Z_{21}}{Z_{22}}$, $h_{22}=\dfrac1{Z_{22}}$.
- $A=\dfrac{Z_{11}}{Z_{21}}$, $B=\dfrac{\Delta Z}{Z_{21}}$, $C=\dfrac1{Z_{21}}$, $D=\dfrac{Z_{22}}{Z_{21}}$.

If $\Delta Z=0$, the Y-parameters do not exist. For example, a single shunt resistor has no Y-parameters, and a single series resistor has no Z-parameters.

Useful impedances: input impedance with load $Z_L$: $Z_{in}=Z_{11}-\dfrac{Z_{12}Z_{21}}{Z_{22}+Z_L}$. **Image impedance** of a symmetrical network: $Z_0=\sqrt{B/C}=\sqrt{Z_{oc}Z_{sc}}$.

::: check At microwave frequencies people use S-parameters instead of Z or Y. Why?
**Idea.** Z needs open ports, Y needs shorted ports. Is that possible at GHz?

**Step 1.** An open end radiates and has a capacitance. A short wire has an inductance. Neither is exact.

**Step 2.** A transistor with an open or shorted port may oscillate.

**Answer.** **S-parameters** need only a **matched** load (50 Ω), and they measure waves, which is easy.

**Remember.** $S_{11}$ = reflection at the input, $S_{21}$ = gain, $S_{12}$ = backward, $S_{22}$ = reflection at the output. Lossless: $|S_{11}|^2+|S_{21}|^2=1$. Reciprocal: $S_{12}=S_{21}$.
:::

## The method, slowly

A two-port question nearly always asks one of three things.

**1. Find the parameters.** Look at which letter stands on the right side of the equation and make it zero.

| Set | What you do | Then |
|---|---|---|
| **Z** | leave the other side **open** (I = 0) | voltage ÷ current |
| **Y** | **short** the other side (V = 0) | current ÷ voltage |
| **h** | short the output for $h_{11},h_{21}$; open the input for $h_{12},h_{22}$ | |
| **ABCD** | open the output for A and C; short it for B and D | input ÷ output |

**2. Change the set.** Z and Y are inverse matrices: swap the diagonal numbers, change the sign of the others, divide by the determinant.

**3. Join them.** Series: add Z. Parallel: add Y. One after the other: multiply ABCD.

## More solved examples

::: try from measurements to Z
Output open: $V_1=10$ V, $I_1=2$ A, $V_2=6$ V. Input open: $V_2=8$ V, $I_2=2$ A, $V_1=6$ V. Find Z. Is it reciprocal? Symmetrical?
---
**Step 1.** Output open means $I_2=0$. $Z_{11}=V_1/I_1=5$ Ω and $Z_{21}=V_2/I_1=3$ Ω.

**Step 2.** Input open means $I_1=0$. $Z_{22}=V_2/I_2=4$ Ω and $Z_{12}=V_1/I_2=3$ Ω.

**Step 3.** $Z_{12}=Z_{21}$: **reciprocal**. $Z_{11}\ne Z_{22}$: **not symmetrical**.
:::

::: try from Z to Y
Use the Z values of the last example.
---
**Step 1.** Determinant: $5\times4-3\times3=11$.

**Step 2.** Swap the diagonal: $Y_{11}=Z_{22}/11=4/11=\mathbf{0.364\ S}$ and $Y_{22}=5/11=\mathbf{0.455\ S}$.

**Step 3.** Change the sign: $Y_{12}=Y_{21}=-3/11=\mathbf{-0.273\ S}$.

**Trap.** $Y_{11}$ is **not** $1/Z_{11}$. That would be 0.2.
:::

::: try input impedance with a load
The same network has 5 Ω at its output. What does the source see?
---
**Step 1.** $V_2=-5I_2$, because the current $I_2$ is counted **into** the box.

**Step 2.** $3I_1+4I_2=-5I_2$, so $I_2=-I_1/3$.

**Step 3.** $V_1=5I_1+3I_2=5I_1-I_1=4I_1$.

**Answer.** $Z_{in}=\mathbf{4\ \Omega}$. As a formula: $Z_{11}-\dfrac{Z_{12}Z_{21}}{Z_{22}+Z_L}$.
:::

::: try ABCD of a T network
Arms 2 Ω and 3 Ω, stem 4 Ω.
---
**Step 1. Output open:** $V_2$ is the voltage on the stem. $V_1=6I_1$, $V_2=4I_1$. So $A=6/4=\mathbf{1.5}$ and $C=I_1/V_2=\mathbf{0.25\ S}$.

**Step 2. Output shorted:** 3 Ω and 4 Ω are parallel, 12/7 Ω. The current out is $I_1\times4/7$. So $D=7/4=\mathbf{1.75}$.

**Step 3.** $V_1=I_1(2+12/7)=I_1\times26/7$. $B=\dfrac{26/7}{4/7}=\mathbf{6.5\ \Omega}$.

**Check.** Reciprocal means $AD-BC=1$: $1.5\times1.75-6.5\times0.25=2.625-1.625=1$. Good.
:::

::: try a transistor with h-parameters
$h_{ie}=1$ kΩ, $h_{fe}=50$, $h_{re}$ and $h_{oe}$ are nearly zero, load 2 kΩ. Find the voltage gain.
---
**Step 1.** Input: $V_1=h_{ie}I_1$.

**Step 2.** Output: $I_2=50I_1$ flows into the box, so $V_2=-50I_1\times2$ k.

**Step 3.** $A_v=-\dfrac{50\times2}{1}=\mathbf{-100}$. The minus means: turned over by 180°.
:::

## Also asked in the exam

**g-parameters** are the inverse of h: reciprocal if $g_{12}=-g_{21}$, symmetric if Δg = 1. **Y** is always measured with a *short* circuit, **Z** with an *open* one.

::: exam
The conditions "open or short" for h-parameters, reciprocity in each set, which set to add for which connection, and T-network numbers.
:::

::: shortcut
- **Cascade → multiply ABCD. Series → add Z. Parallel → add Y.** Series-parallel → add h.
- **T network:** $Z_{11}$ = left arm + stem, $Z_{12}$ = stem.
- **π network:** $Y_{11}$ = left + top, $Y_{12}$ = −top.
- **Reciprocal:** $AD-BC=1$.
:::

::: mistake
- **$h_{12}$ with the input shorted.** The input is open.
- **Adding ABCD.** They are multiplied.
- **Forgetting the minus sign** of $Y_{12}$ in a π network.
:::

::: summary
- Z: open tests. Y: short tests. h: mixed. ABCD: chain.
- T: $Z_{11}=Z_a+Z_c$, $Z_{12}=Z_c$. π: $Y_{12}=-Y_c$.
- Reciprocal: $Z_{12}=Z_{21}$, $AD-BC=1$, $h_{12}=-h_{21}$.
- Series adds Z, parallel adds Y, cascade multiplies ABCD.
- $[Y]=[Z]^{-1}$. $Z_0=\sqrt{Z_{oc}Z_{sc}}$.
:::
