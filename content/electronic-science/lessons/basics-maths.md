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

::: example quick time constant
10 kΩ × 100 nF $=10^4\times10^{-7}=10^{-3}$ s $=\mathbf{1\ ms}$.

Pairs worth remembering: kΩ × µF = ms, kΩ × nF = µs, V ÷ kΩ = mA.
:::

## Logarithms

A logarithm asks: **"10 to what power gives this number?"** $\log_{10}1000=3$ because $10^3=1000$.

- $\log(ab)=\log a+\log b$
- $\log(a/b)=\log a-\log b$
- $\log(a^n)=n\log a$

Remember these: $\log2=0.3$, $\log3=0.477$, $\log5=0.7$, $\log10=1$, $\log1=0$.

The **natural log** $\ln$ uses $e=2.718$ in place of 10: $\ln x=2.303\log_{10}x$. Remember $\ln2=0.693$ and $\ln10=2.303$.

For information theory you need base 2: $\log_2x=\log_{10}x/0.301$. So $\log_28=3$.

## Decibels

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
$20-6=14$ dB. As voltage: 10 ÷ 2 = **5 times**.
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

AC has size **and** phase. One ordinary number cannot hold both, so we use an arrow. $j$ means **turn by 90°**, and turning twice faces backwards, so $j^2=-1$.

$$Z=R+jX=|Z|\angle\theta\qquad|Z|=\sqrt{R^2+X^2}\qquad\theta=\tan^{-1}\frac XR$$

- **Add** in the $a+jb$ form.
- **Multiply** in the angle form: multiply sizes and **add angles**.
- **Divide:** divide sizes and **subtract angles**.
- $1/j=-j$, which is why a capacitor's impedance is $-j/\omega C$.
- Euler: $e^{j\theta}=\cos\theta+j\sin\theta$.

::: example size and angle
$Z=3+j4$: size $=\sqrt{9+16}=\mathbf5$ and angle $=\tan^{-1}(4/3)=\mathbf{53.1°}$.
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
