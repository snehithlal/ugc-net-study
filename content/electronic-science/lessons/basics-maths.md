## The story

::: story The toolbox in the kitchen drawer
Nobody loves a screwdriver, but without one the shelf stays on the floor. Maths in electronics is like that drawer. You do not need all of it. You need about six tools, and you need to know which one to pull out.

After five or six years they feel rusty. They come back quickly. Go through this page slowly once with a pen. When a later lesson uses one of them, come back here.
:::

## Powers of ten

Electronics runs from very tiny to very large numbers, so we use powers of ten and short names.

| Name | Symbol | Value |
|---|---|---|
| tera | T | $10^{12}$ |
| giga | G | $10^{9}$ |
| mega | M | $10^{6}$ |
| kilo | k | $10^{3}$ |
| milli | m | $10^{-3}$ |
| micro | µ | $10^{-6}$ |
| nano | n | $10^{-9}$ |
| pico | p | $10^{-12}$ |
| femto | f | $10^{-15}$ |

Rules: when you **multiply, add** the powers. When you **divide, subtract** them.

$$10^5\times10^{-3}=10^2\qquad\frac{10^4}{10^{-6}}=10^{10}$$

- **Multiply:** the powers are 5 and −3. Add them: $5+(-3)=2$. Check: $100000\times0.001=100$.
- **Divide:** the powers are 4 and −6. Subtract the lower one: $4-(-6)=4+6=10$. Minus and minus become plus.

::: example quick time constant
**Question.** R = 10 kΩ and C = 100 nF. Find τ = RC.

**Step 1.** *Into basic units.* 10 kΩ $=10^4$ Ω, 100 nF $=10^{-7}$ F.

**Step 2.** *Multiply: the exponents add.* $10^4\times10^{-7}=10^{-3}$ s $=\mathbf{1\ ms}$.

**Shortcut.** Pairs worth remembering: kΩ × µF = ms, kΩ × nF = µs, V ÷ kΩ = mA.
:::

## Logarithms

::: define Logarithm
Definition: The logarithm of a number to a given base is the power to which the base must be raised to give that number.
Explanation: $\log_{10}x=y$ means $10^y=x$. Products become sums: $\log(ab)=\log a+\log b$.
Simple example: "How many zeros has 1000?" Three. So its logarithm is 3.
Scientific example: $\log_{10}100=2$, $\log_28=3$, $\ln e=1$.
:::

A logarithm asks: **"10 to what power gives this number?"** $\log_{10}1000=3$ because $10^3=1000$.

- $\log(ab)=\log a+\log b$
- $\log(a/b)=\log a-\log b$
- $\log(a^n)=n\log a$

Remember these: $\log2=0.3$, $\log3=0.477$, $\log5=0.7$, $\log10=1$, $\log1=0$.

The **natural log** $\ln$ uses $e=2.718$ in place of 10: $\ln x=2.303\log_{10}x$. Remember $\ln2=0.693$ and $\ln10=2.303$.

For information theory you need base 2: $\log_2x=\log_{10}x/0.301$. So $\log_28=3$.

## Decibels

::: define Decibel
Definition: The decibel (dB) is ten times the logarithm to the base 10 of the ratio of two powers.
Explanation: For powers $10\log\dfrac{P_2}{P_1}$. For voltages (same resistance) $20\log\dfrac{V_2}{V_1}$, because power goes with the square. **dBm** compares with 1 mW.
Simple example: The ear also counts in steps of "times", not of "plus".
Scientific example: An amplifier turns 1 mW into 100 mW: $10\log100=20$ dB.
:::

Our ears judge loudness in steps, not in straight numbers. The **decibel** does the same.

$$\text{Power: }10\log_{10}\frac{P_2}{P_1}\qquad\text{Voltage: }20\log_{10}\frac{V_2}{V_1}$$

| dB | Power ratio | Voltage ratio |
|---|---|---|
| 0 | 1 | 1 |
| 3 | 2 | 1.41 |
| 6 | 4 | 2 |
| 10 | 10 | 3.16 |
| 20 | 100 | 10 |
| −3 | ½ | 0.707 |

When stages follow each other, gains **multiply** but decibels simply **add**. **dBm** is power compared with 1 mW: 0 dBm = 1 mW, 30 dBm = 1 W.

::: check A stage of 20 dB is followed by a loss of 6 dB. What is the total voltage gain?
**Idea.** Gains in dB are **added**, losses are subtracted.

**Step 1.** Total: $20-6=14$ dB.

**Step 2.** Back to times, for voltages: $14=20\log_{10}A$, so $\log_{10}A=0.7$.

**Step 3.** $A=10^{0.7}=5$.

[[14 dB, 5 times]]

**Shortcut.** Learn a few pairs for **voltage**: 6 dB = ×2, 20 dB = ×10. So 20 dB − 6 dB = 10 ÷ 2 = 5. For **power** the same dB mean: 3 dB = ×2, 10 dB = ×10.
:::

## Exponential growth and decay

$e^{-t/\tau}$ is the shape of anything that fades: a discharging capacitor, light entering a fibre, a cooling cup of tea.

| $t$ | left |
|---|---|
| $0$ | 100% |
| $\tau$ | 36.8% |
| $2\tau$ | 13.5% |
| $3\tau$ | 5% |
| $5\tau$ | 0.7% |

## Slope and area (the only calculus idea you need)

::: define Derivative and integral
Definition: The derivative of a function is the rate at which it changes: the slope of its graph. The integral of a function is the area under its graph.
Explanation: They undo each other. In circuits $i=C\,\dfrac{dv}{dt}$ and $v=\dfrac1C\int i\,dt$.
Simple example: The speedometer shows the derivative of the way. The kilometre counter shows the integral of the speed.
Scientific example: $v=5t$ volts on 2 µF: the slope is 5 V/s, so $i=2\times10^{-6}\times5=10$ µA.
:::

- **Derivative** $dy/dx$ = the **slope**, how fast something changes. Speed is the derivative of distance.
- **Integral** $\int y\,dx$ = the **area** under a curve, the running total. Distance is the integral of speed.

| Function | Derivative |
|---|---|
| $t^n$ | $nt^{n-1}$ |
| $e^{at}$ | $ae^{at}$ |
| $\sin\omega t$ | $\omega\cos\omega t$ |
| $\cos\omega t$ | $-\omega\sin\omega t$ |
| $\ln t$ | $1/t$ |

An integral goes the other way. At a **maximum or minimum the slope is zero**. That trick proves the maximum power theorem.

::: example current in a capacitor
**Question.** $v=5\sin(1000t)$ V across 2 µF. Find the peak current.

**Step 1.** *Formula.* $i=C\,\dfrac{dv}{dt}$.

**Step 2.** *How fast does the voltage change?* The slope of $5\sin(1000t)$ is $5\times1000\cos(1000t)=5000\cos(1000t)$ V/s.

**Step 3.** *Units first.* 2 µF = $2\times10^{-6}$ F.

**Step 4.** *Put in.* Peak: $2\times10^{-6}\times5000=0.01$ A.

**Step 5.** *Change the unit.* 0.01 A = **10 mA**.

**Remember.** The current is a cosine, so it is 90° ahead of the voltage.
:::

## Complex numbers: arrows with an angle

::: define Complex number
Definition: A complex number has the form a + jb, where a is the real part, b is the imaginary part, and j is the square root of −1.
Explanation: Size $\sqrt{a^2+b^2}$, angle $\tan^{-1}\dfrac ba$. Multiplying by $j$ turns the arrow by 90°. An arrow for a sine wave is called a **phasor**.
Simple example: "3 steps east and 4 steps north": two numbers, one place, 5 steps from the start.
Scientific example: $Z=3+j4$ Ω has the size 5 Ω and the angle 53°.
:::

AC has size **and** phase. One ordinary number cannot hold both, so we use an arrow. $j$ means **turn by 90°**, and turning twice faces backwards, so $j^2=-1$.

$$Z=R+jX=|Z|\angle\theta\qquad|Z|=\sqrt{R^2+X^2}\qquad\theta=\tan^{-1}\frac XR$$

- **Add** in the $a+jb$ form.
- **Multiply** in the angle form: multiply sizes and **add angles**.
- **Divide:** divide sizes and **subtract angles**.
- $1/j=-j$, which is why a capacitor's impedance is $-j/\omega C$.
- Euler: $e^{j\theta}=\cos\theta+j\sin\theta$.

::: example size and angle
**Question.** Find the size and the angle of $Z=3+j4$.

**Step 1.** *Draw it:* 3 to the right, 4 upwards. The arrow is the long side of a right triangle.

**Step 2.** *Size (Pythagoras).* $\sqrt{3^2+4^2}=\sqrt{25}=\mathbf5$.

**Step 3.** *Angle.* $\tan\theta=\dfrac43$, so $\theta=\mathbf{53.1°}$.

**Shortcut.** 3-4-5: the angles are always 36.9° and 53.1°.
:::

## A little trigonometry

| Angle | sin | cos | tan |
|---|---|---|---|
| 0° | 0 | 1 | 0 |
| 30° | 0.5 | 0.866 | 0.577 |
| 45° | 0.707 | 0.707 | 1 |
| 60° | 0.866 | 0.5 | 1.732 |
| 90° | 1 | 0 | infinite |

$180°=\pi$ radians. $\cos\omega t=\sin(\omega t+90°)$.

## Determinant and matrix product

For two equations with two unknowns:

$$\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$$

This appears in mesh analysis, two-port networks and state variables.

::: exam
You cannot bring your own calculator, so quick estimates matter. Learn the dB table, $\ln2$, $\ln10$ and the prefix table by heart.
:::

::: shortcut
- **dB by adding:** 3 dB = ×2, 10 dB = ×10 in power. 23 dB = 10 + 10 + 3 = 200 times.
- **log 2 = 0.3, log 3 = 0.48, log 5 = 0.7.** The rest follows: log 6 = 0.78, log 8 = 0.9.
- **ln x = 2.3 log x.** ln 1000 = 6.9.
- **Divide complex numbers:** sizes divide, angles subtract.
:::

::: mistake
- **Using 10 log for voltages.** Voltage and current need 20 log.
- **Putting dB into a formula** that wants a plain ratio, as in Shannon's formula.
- **Mixing ln and log.** Diode and transient formulas use ln.
:::

::: summary
- Multiply: add powers. Divide: subtract.
- 3 dB is double power, 6 dB is double voltage, 20 dB is ten times voltage.
- $\ln x=2.303\log x$; $\log2=0.3$.
- One $\tau$ leaves 37%, five leave under 1%.
- Derivative is slope, integral is area.
- $j$ is a 90° turn; $|Z|=\sqrt{R^2+X^2}$.
:::
