## The story

::: story The sealed box with four screws
A technician gives you a black box. It is sealed. There are two screws on the left and two on the right. He says: "You may not open it. Tell me how it will behave in any circuit."

It sounds impossible, but it is easy. You need only **four numbers**. You apply a voltage here, a current there, keep one side open or shorted, and write down four readings. These four numbers describe the box completely, whether it holds one resistor or a thousand transistors. That is the idea of a **two-port network**. The data sheet of every transistor is written in this way.
:::

## The four variables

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

$Z_{11}=2+4=\mathbf6$, $Z_{22}=3+4=\mathbf7$, $Z_{12}=Z_{21}=\mathbf4$ (all in Ω).
:::

## Reciprocal and symmetrical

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
A true open or short is very hard to make at such frequencies, and it may make a transistor oscillate. **S-parameters** use matched loads and measure travelling waves.
:::

## Also asked in the exam

**g-parameters** are the inverse of h: reciprocal if $g_{12}=-g_{21}$, symmetric if Δg = 1. **Y** is always measured with a *short* circuit, **Z** with an *open* one.

::: exam
The conditions "open or short" for h-parameters, reciprocity in each set, which set to add for which connection, and T-network numbers.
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
