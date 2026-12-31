## The story

::: story The cracked crystal
In 1940 Russell Ohl was testing a piece of silicon at Bell Labs. It behaved strangely, and it had a **crack** down the middle. When he shone a lamp on it, the needle of his meter jumped. A piece of stone was making electricity from light!

The reason was the crack. By accident, one side had cooled with slightly different impurities from the other: one half was P, the other N. He had found the first **PN junction**. His friend Walter Brattain could hardly believe his eyes. Seven years later Brattain helped to invent the transistor. Every diode, LED, solar cell and chip began with that crack.
:::

## The big idea

::: idea
A PN junction is a **one-way gate for current**. Think of a turnstile at a metro station. Push it the right way and people pass easily. Push it the other way and it locks.

We build it from two kinds of silicon joined together. The **P side** has many *holes* (empty seats). The **N side** has many free *electrons* (people looking for seats).
:::

::: recall doping, holes and electrons
Pure silicon has very few free carriers, so it conducts poorly. We add a tiny amount of another element. This is called **doping**.

- Add phosphorus (5 outer electrons): one electron is left over and free. This makes **N-type**. Phosphorus is a **donor**.
- Add boron (3 outer electrons): one bond is missing an electron. That gap is a **hole** and acts like a positive charge. This makes **P-type**. Boron is an **acceptor**.
- At 300 K, silicon has $n_i \approx 1.5\times10^{10}$ carriers per cm³. In equilibrium $np = n_i^2$ always holds.
- The block is still electrically **neutral**. N-type is not negatively charged: every free electron leaves behind a positive donor ion.
:::

## How the depletion region forms

{{fig:pn-structure}}

Follow the story step by step:

1. We join P and N. Electrons are crowded on the N side, so they **diffuse** to the P side, like perfume spreading in a room. Holes diffuse the other way.
2. They meet and **recombine**. The free carriers near the junction vanish.
3. The atoms they left behind cannot move. The N side near the junction now has fixed **positive** donor ions. The P side has fixed **negative** acceptor ions.
4. These ions make an **electric field from N to P**. The field pushes back anything still trying to diffuse.
5. Soon the push of the field (**drift**) equals the spread of the crowd (**diffusion**). The net current is zero. This is **equilibrium**.

The empty zone is called the **depletion region** or **space charge region**.

## Built-in potential

The voltage that appears across the depletion region is the **built-in potential**:

$$V_{bi} = \frac{kT}{q}\ln\left(\frac{N_A N_D}{n_i^2}\right)$$

- $kT/q = V_T$, the thermal voltage, about **26 mV** at 300 K
- $N_A$ = acceptor doping on the P side, $N_D$ = donor doping on the N side
- $n_i$ = intrinsic carrier concentration

More doping gives a slightly larger $V_{bi}$, but only slowly, because of the logarithm.

::: example built-in potential
**Question.** $N_A = 10^{17}$ cm⁻³, $N_D = 10^{15}$ cm⁻³, $n_i = 1.5\times10^{10}$ cm⁻³, $V_T = 26$ mV. Find $V_{bi}$.

**Step 1.** Multiply the dopings: $N_AN_D = 10^{32}$.

**Step 2.** Square $n_i$: $n_i^2 = 2.25\times10^{20}$.

**Step 3.** Divide: $10^{32}/2.25\times10^{20} = 4.44\times10^{11}$.

**Step 4.** Natural log: $\ln(4.44\times10^{11}) = 26.8$.

**Step 5.** Multiply: $0.026\times26.8 = \mathbf{0.70\ V}$.

You **cannot** measure this 0.7 V with a voltmeter. The contacts at the two ends cancel it exactly.
:::

## Width of the depletion region

$$W = \sqrt{\frac{2\varepsilon_s}{q}\left(\frac{1}{N_A}+\frac{1}{N_D}\right)(V_{bi}+V_R)}$$

Here $V_R$ is the reverse voltage. For forward bias, use $V_{bi}-V_F$.

The total charge must balance on both sides, so

$$N_A x_p = N_D x_n$$

This gives a rule that is asked again and again: **the depletion region spreads more into the lightly doped side.**

::: example which side is wider?
**Question.** $N_A = 10^{18}$, $N_D = 10^{16}$ cm⁻³. How is the width shared?

$x_n/x_p = N_A/N_D = 100$. So the N side holds about 99% of the width. The N side is the lightly doped one, so the rule works.
:::

## Forward and reverse bias

| | Forward bias | Reverse bias |
|---|---|---|
| P side connected to | positive | negative |
| Barrier height | $V_{bi}-V_F$, lower | $V_{bi}+V_R$, higher |
| Depletion width | shrinks | grows |
| Main current | diffusion of majority carriers | drift of minority carriers |
| Size of current | large | tiny leakage |

Forward bias pushes carriers towards the junction and lowers the wall. Many carriers have enough energy to climb it, so current flows.

Reverse bias pulls carriers away and raises the wall. Only a few **minority carriers** fall across. This is the **reverse saturation current** $I_0$. It hardly changes with voltage, but it depends strongly on **temperature**: it roughly **doubles for every 10 °C rise**.

{{fig:diode-iv}}

## The diode equation

$$I = I_0\left(e^{V/\eta V_T}-1\right)$$

- $I_0$ = reverse saturation current
- $\eta$ = ideality factor: 1 for ideal diffusion current, near 2 when recombination dominates
- $V_T$ = 26 mV at 300 K

**Useful shortcut:** for $\eta=1$, the current becomes **10 times** larger for every **60 mV** more forward voltage, because $V_T\ln10 = 60$ mV.

::: example diode current
**Question.** $I_0 = 10^{-12}$ A, $\eta=1$, $V=0.6$ V, $V_T = 26$ mV. Find $I$.

**Step 1.** $V/V_T = 0.6/0.026 = 23.08$.

**Step 2.** $e^{23.08} = 1.05\times10^{10}$. The $-1$ is too small to matter.

**Step 3.** $I = 10^{-12}\times1.05\times10^{10} = \mathbf{10.5\ mA}$.
:::

**Temperature effect:** at a fixed current, the forward voltage **falls by about 2 to 2.5 mV for each °C**. Diodes can therefore work as thermometers.

## Diode resistance

- **Static resistance** is $V/I$ at one point.
- **Dynamic (AC) resistance** is the slope for small signals:

$$r_d = \frac{\eta V_T}{I}$$

::: example dynamic resistance
At $I=2$ mA with $\eta=1$: $r_d = 26\text{ mV}/2\text{ mA} = \mathbf{13\ \Omega}$. Double the current and the resistance halves.
:::

## Two capacitances

A junction stores charge in two different ways.

**1. Junction (depletion) capacitance**, important in **reverse** bias. The depletion region is an insulator between two conducting blocks, so it is a capacitor:

$$C_j = \frac{\varepsilon_s A}{W} = \frac{C_{j0}}{(1+V_R/V_{bi})^{m}}$$

$m = 1/2$ for an abrupt junction and $1/3$ for a linearly graded one. More reverse voltage means a wider gap and **less** capacitance. A **varactor diode** uses this to tune radios.

**2. Diffusion capacitance**, important in **forward** bias. It comes from carriers stored on their way across, and it rises with current: $C_D = \tau I/(\eta V_T)$.

## Also asked in the exam

**Which plot is straight?** Abrupt junction: $1/C^2$ against V. Linearly graded junction: $1/C^3$ against V.

**Built-in voltage from the bands:** $qV_{bi}=E_g-(qV_n+qV_p)$. **Debye length** is proportional to $1/\sqrt N$. For $N_A\ll N_D$: $V_{bi}=\dfrac{qN_AW^2}{2\varepsilon_s}$.

::: mistake
- **"N-type is negatively charged."** No. It is neutral.
- **"The field points from P to N."** No. It goes from the positive ions (N side) to the negative ions (P side).
- **"More doping means a wider depletion region."** No. More doping makes it **narrower**.
- **"Reverse current depends on reverse voltage."** Ideally it does not. It depends on temperature.
- **Using $\log_{10}$ instead of $\ln$** in the $V_{bi}$ formula. Always use the natural log.
:::

::: summary
- Diffusion makes the depletion region; drift stops it growing.
- $V_{bi} = V_T\ln(N_AN_D/n_i^2)$, about 0.7 V in silicon.
- $N_Ax_p = N_Dx_n$: it spreads into the lighter side.
- $I = I_0(e^{V/\eta V_T}-1)$; 60 mV per decade at $\eta=1$.
- $I_0$ doubles every 10 °C; $V_F$ falls about 2 mV per °C.
- $r_d = \eta V_T/I$.
- Reverse bias: $C_j \propto 1/\sqrt{V}$ (abrupt). Forward bias: diffusion capacitance.
:::
