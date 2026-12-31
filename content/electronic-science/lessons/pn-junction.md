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

::: define PN junction
Definition: A PN junction is the boundary between a p-type and an n-type region inside one single crystal of a semiconductor.
Explanation: Electrons diffuse to the P side and holes to the N side. They leave fixed ions behind: negative on the P side, positive on the N side.
Simple example: Two crowded rooms with a door between them: people mix near the door.
Scientific example: It is the core of diodes, transistors, LEDs and solar cells.
:::

::: define Depletion region
Definition: The depletion region is the zone around a junction that contains no free carriers, only the fixed ionised dopant atoms.
Explanation: The ions make an electric field that points from N to P and stops further diffusion.
Simple example: Between two quarrelling groups an empty strip forms.
Scientific example: With doping of $10^{16}$ cm⁻³ on both sides it is about 0.4 µm wide at zero voltage.
:::

{{fig:pn-structure}}

Follow the story step by step:

1. We join P and N. Electrons are crowded on the N side, so they **diffuse** to the P side, like perfume spreading in a room. Holes diffuse the other way.
2. They meet and **recombine**. The free carriers near the junction vanish.
3. The atoms they left behind cannot move. The N side near the junction now has fixed **positive** donor ions. The P side has fixed **negative** acceptor ions.
4. These ions make an **electric field from N to P**. The field pushes back anything still trying to diffuse.
5. Soon the push of the field (**drift**) equals the spread of the crowd (**diffusion**). The net current is zero. This is **equilibrium**.

The empty zone is called the **depletion region** or **space charge region**.

## Built-in potential

::: define Built-in potential
Definition: The built-in potential is the potential difference across the depletion region of a junction in thermal equilibrium, without any applied voltage.
Explanation: It is just large enough that drift and diffusion cancel: $V_{bi}=\dfrac{kT}q\ln\dfrac{N_AN_D}{n_i^2}$.
Simple example: The height of a dam that the water has built itself.
Scientific example: $N_A=N_D=10^{16}$: $V_{bi}=0.026\ln\dfrac{10^{32}}{2.25\times10^{20}}=0.70$ V. You cannot measure it with a voltmeter, because the contacts cancel it.
:::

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

**Step 1.** *Rule.* Both sides hold the same charge: $N_Ax_p=N_Dx_n$.

**Step 2.** *Bring the widths together.* $\dfrac{x_n}{x_p}=\dfrac{N_A}{N_D}$.

**Step 3.** *Put in.* $\dfrac{10^{18}}{10^{16}}=100$.

**Answer.** The N side is 100 times wider: it holds about 99% of the whole width. It is the **weakly** doped side, so the rule is right.
:::

## Forward and reverse bias

::: define Forward and reverse bias
Definition: A junction is forward biased when the P side is connected to the higher potential, and reverse biased when the N side is connected to the higher potential.
Explanation: Forward bias lowers the barrier to $V_{bi}-V$, and the current rises exponentially. Reverse bias raises it to $V_{bi}+V_R$, and only a tiny leakage current flows.
Simple example: Pushing a door in the direction in which it opens, or against it.
Scientific example: At +0.7 V a small silicon diode carries some mA. At −5 V it carries some nA.
:::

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

::: define Static and dynamic resistance
Definition: The static resistance of a diode is the ratio of voltage to current at one point of its curve. The dynamic resistance is the ratio of a small change of voltage to the resulting small change of current.
Explanation: Dynamic resistance is the inverse of the slope: $r_d=\dfrac{dV}{dI}=\dfrac{\eta V_T}I$.
Simple example: The average steepness of a whole hill, and the steepness exactly under your feet.
Scientific example: At 0.7 V and 10 mA: static $\dfrac{0.7}{0.01}=70$ Ω, dynamic $\dfrac{26}{10}=2.6$ Ω.
:::

- **Static resistance** is $V/I$ at one point.
- **Dynamic (AC) resistance** is the slope for small signals:

$$r_d = \frac{\eta V_T}{I}$$

::: example dynamic resistance
**Question.** A silicon diode carries 2 mA ($\eta=1$, 300 K). Find its dynamic resistance.

**Step 1.** *Formula.* $r_d=\dfrac{\eta V_T}I$, with $V_T=26$ mV.

**Step 2.** *Put in.* $r_d=\dfrac{26\text{ mV}}{2\text{ mA}}=\mathbf{13\ \Omega}$. (mV ÷ mA = Ω.)

**Remember.** Double the current and the resistance halves.
:::

## Two capacitances

::: define Junction and diffusion capacitance
Definition: Junction capacitance arises from the change of the fixed charge in the depletion region with voltage. Diffusion capacitance arises from the change of the stored minority carriers with voltage.
Explanation: Reverse bias: junction capacitance $C_j=\dfrac{\varepsilon A}W$ rules. Forward bias: diffusion capacitance $C_D=\tau g$ rules, and it is much larger.
Simple example: A folding door (its width changes), and people waiting in a hall (their number changes).
Scientific example: A **varactor** uses $C_j$: from 0 to 10 V reverse it may fall from 30 pF to 8 pF and tune a radio.
:::

A junction stores charge in two different ways.

**1. Junction (depletion) capacitance**, important in **reverse** bias. The depletion region is an insulator between two conducting blocks, so it is a capacitor:

$$C_j = \frac{\varepsilon_s A}{W} = \frac{C_{j0}}{(1+V_R/V_{bi})^{m}}$$

$m = 1/2$ for an abrupt junction and $1/3$ for a linearly graded one. More reverse voltage means a wider gap and **less** capacitance. A **varactor diode** uses this to tune radios.

**2. Diffusion capacitance**, important in **forward** bias. It comes from carriers stored on their way across, and it rises with current: $C_D = \tau I/(\eta V_T)$.

## What the papers keep asking

The papers like **chains**: one junction, and then three questions about it. So practise the whole chain:

$$V_{bi}\to W\to x_n,x_p\to E_{max}\to C_j$$

- $V_{bi}=\dfrac{kT}q\ln\dfrac{N_AN_D}{n_i^2}$
- $N_Ax_p=N_Dx_n$: the region reaches **further into the weakly doped side**
- $E_{max}=\dfrac{2V_{bi}}W=\dfrac{qN_Dx_n}\varepsilon$ (the triangle: area = voltage)
- $C_j=\dfrac{\varepsilon A}W$
- $\dfrac1{C^2}$ against V straight: abrupt junction. $\dfrac1{C^3}$ straight: **linearly graded**.
- $I_0$ doubles for every 10 °C.
- Debye length $\propto\dfrac1{\sqrt N}$.

## More solved examples

::: try the whole chain
Silicon, $N_A=10^{17}$, $N_D=10^{15}$ cm⁻³, $n_i=1.5\times10^{10}$, area 10⁻³ cm², $\varepsilon=1.04\times10^{-12}$ F/cm. Find $V_{bi}$, W, $x_n$, $x_p$, $E_{max}$ and $C_j$ without bias.
---
**Step 1.** $V_{bi}=0.026\ln\dfrac{10^{32}}{2.25\times10^{20}}=0.026\times26.8=\mathbf{0.70\ V}$.

**Step 2.** One side is much weaker, so $W\approx\sqrt{\dfrac{2\varepsilon V_{bi}}{qN_D}}=\sqrt{\dfrac{2\times1.04\times10^{-12}\times0.70}{1.6\times10^{-19}\times10^{15}}}=9.5\times10^{-5}$ cm = $\mathbf{0.95\ \mu m}$.

**Step 3.** $x_p=x_n\dfrac{N_D}{N_A}=\dfrac{x_n}{100}$. So $x_n\approx0.94$ µm and $x_p\approx0.0094$ µm. Almost everything is on the n side.

**Step 4.** $E_{max}=\dfrac{2\times0.70}{0.95\times10^{-4}}=\mathbf{1.5\times10^4\ V/cm}$.

**Step 5.** $C_j=\dfrac{1.04\times10^{-12}\times10^{-3}}{0.95\times10^{-4}}=\mathbf{10.9\ pF}$.
:::

::: try reverse voltage and capacitance
A junction has 20 pF at zero bias and $V_{bi}=0.8$ V (abrupt). What is C at 7.2 V reverse?
---
**Step 1.** $C\propto\dfrac1{\sqrt{V_{bi}+V_R}}$.

**Step 2.** $V_{bi}+V_R=8$ V, ten times 0.8 V.

**Step 3.** $C=20/\sqrt{10}=\mathbf{6.3\ pF}$. This is how a varactor tunes a radio.
:::

::: try heat
$I_0=2$ nA at 27 °C. What is it at 77 °C?
---
**Step 1.** *Rule.* The leakage current doubles for each 10 °C.

**Step 2.** *How many steps of 10 °C?* $77-27=50$ °C, so 5 steps.

**Step 3.** *Double five times.* 2 → 4 → 8 → 16 → 32 → 64.

**Answer.** $\mathbf{64\ nA}$.
:::

::: try a diode in a circuit
10 V feeds 470 Ω and a silicon diode. Use the model 0.7 V + 10 Ω. Find the current and the diode voltage.
---
**Step 1.** *Replace the diode* by a 0.7 V battery and 10 Ω in series.

**Step 2.** *Voltage for the resistors.* $10-0.7=9.3$ V.

**Step 3.** *Current.* $\dfrac{9.3}{470+10}=\mathbf{19.4\ mA}$.

**Step 4.** *Diode voltage.* $0.7+0.0194\times10=\mathbf{0.89\ V}$.

**Check.** 470 Ω × 19.4 mA = 9.1 V, and 9.1 + 0.89 = 10 V.
:::

::: try two diodes
20 V feeds D1 and 2.2 kΩ in series. Then come D2 and 1 kΩ in parallel, to ground. Both are silicon. Find the current in D2.
---
**Step 1.** If D2 conducts, there are 0.7 V across it and across the 1 kΩ. That resistor takes 0.7 mA.

**Step 2.** Current from the source: $\dfrac{20-0.7-0.7}{2.2}=8.45$ mA.

**Step 3.** D2: $8.45-0.7=\mathbf{7.75\ mA}$. Positive, so the guess was right.
:::

## Also asked in the exam

**Which plot is straight?** Abrupt junction: $1/C^2$ against V. Linearly graded junction: $1/C^3$ against V.

**Built-in voltage from the bands:** $qV_{bi}=E_g-(qV_n+qV_p)$. **Debye length** is proportional to $1/\sqrt N$. For $N_A\ll N_D$: $V_{bi}=\dfrac{qN_AW^2}{2\varepsilon_s}$.

::: shortcut
- **Total potential:** forward $V_{bi}-V$, reverse $V_{bi}+V_R$.
- **W ∝ √V**, so $C\propto\dfrac1{\sqrt V}$ (abrupt junction). Total voltage ×4: width ×2, capacitance half. Linear graded: cube root.
- **Wider on the lightly doped side:** $x_nN_D=x_pN_A$.
- **$r_d=\dfrac{26\text{ mV}}I$.** At 1 mA: 26 Ω, at 2 mA: 13 Ω.
- **Reverse current doubles every 10 °C**, the forward voltage falls 2 mV for each °C.
:::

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
