## The story

::: story Filling a stadium
A stadium has seats in rows. The front rows fill first. If the crowd is calm, there is a clear line: every seat before row 50 is taken and every seat after it is empty. Row 50 is the "water level" of the crowd.

Now music starts and people get excited. A few from the front rows run up to the empty rows behind. The line becomes blurred, but its middle is still row 50.

Row 50 is the **Fermi level**. The music is **temperature**. To know how many people are in a row you need two things: **how many seats** the row has, and **how likely** each seat is to be filled. This whole topic is just those two numbers multiplied.
:::

## Seats: density of states

::: define Density of states
Definition: The density of states is the number of allowed energy states for each unit of energy and each unit of volume of the material.
Explanation: In a bulk crystal it grows with the square root of the energy above the band edge: $g(E)\propto\sqrt{E-E_c}$. It says only how many places **exist**, not how many are filled.
Simple example: The number of seats in each row of a stadium: few in the first row, more in the higher ones.
Scientific example: For silicon at 300 K all useful states together act like $N_c=2.8\times10^{19}$ places in each cm³.
:::

The **density of states** $g(E)$ is the number of available states per unit energy and volume. For an ordinary block (3D):

$$g(E)\propto\sqrt{E-E_c}$$

It is zero at the band edge and grows as you go up.

We usually replace the whole band by one number at its edge, the **effective density of states**: $N_c$ for the conduction band and $N_v$ for the valence band. For silicon at 300 K, $N_c=2.8\times10^{19}$ and $N_v\approx1.04\times10^{19}$ cm⁻³. Both grow as $T^{3/2}$.

## Chance of filling: the Fermi function

::: define Fermi level
Definition: The Fermi level is the energy at which the probability of finding an electron in a state is exactly one half, at any temperature above 0 K.
Explanation: The probability is $f(E)=\dfrac1{1+e^{(E-E_F)/kT}}$ (**Fermi-Dirac function**). In thermal equilibrium the Fermi level is **the same everywhere** in the material.
Simple example: The water level in a glass: below it full, above it empty, with small waves at the surface.
Scientific example: For a state $3kT$ above $E_F$: $f=\dfrac1{1+e^3}=0.047$. Only about 5% of such states are filled.
:::

$$f(E)=\frac{1}{1+e^{(E-E_F)/kT}}$$

- At $E=E_F$ the answer is always **1/2**, at any temperature above 0 K.
- At 0 K it is a sharp step: 1 below $E_F$ and 0 above.
- For a **hole** the chance is $1-f(E)$.

If $E$ is more than about $3kT$ above $E_F$, the 1 can be dropped: $f\approx e^{-(E-E_F)/kT}$. This is the **Boltzmann approximation**.

::: example chance at a level
**Question.** A level is 0.1 eV above $E_F$ at 300 K ($kT=0.026$ eV). What is the chance that it is filled?

**Step 1.** *Formula.* $f(E)=\dfrac1{1+e^{(E-E_F)/kT}}$.

**Step 2.** *Exponent.* $\dfrac{0.1}{0.026}=3.85$.

**Step 3.** *Exponential.* $e^{3.85}=47$.

**Step 4.** *Put in.* $\dfrac1{1+47}=\mathbf{0.021}$, about 2%.

**Shortcut.** Far above $E_F$ the 1 hardly counts: $f\approx e^{-3.85}$. Each 60 meV further: 10 times less.
:::

## Multiply them: carrier concentration

$$n=N_c\,e^{-(E_c-E_F)/kT}\qquad p=N_v\,e^{-(E_F-E_v)/kT}$$

Read it in words: the closer $E_F$ is to a band, the more carriers that band has.

Multiply the two and $E_F$ disappears. This is the **mass action law**:

$$np=n_i^2\qquad n_i=\sqrt{N_cN_v}\,e^{-E_g/2kT}$$

It holds for any doping in equilibrium. If electrons go up 100 times, holes go down 100 times. At 300 K: $n_i=1.5\times10^{10}$ cm⁻³ for Si, $2.4\times10^{13}$ for Ge and about $2\times10^6$ for GaAs. **A larger gap means a smaller $n_i$.**

::: example carriers in doped silicon
**Question.** Silicon has $N_D=10^{16}$ cm⁻³. Find $n$ and $p$. ($n_i=1.5\times10^{10}$)

**Step 1.** Nearly every donor gives one electron: $n=\mathbf{10^{16}}$ cm⁻³.

**Step 2.** $p=n_i^2/n=2.25\times10^{20}/10^{16}=\mathbf{2.25\times10^4}$ cm⁻³.

If both donors and acceptors are present, use the difference: $n\approx N_D-N_A$. This is **compensation**.
:::

## Where is the Fermi level?

{{fig:fermi-pos}}

$$E_F-E_i=kT\ln\frac{N_D}{n_i}\ (\text{n-type})\qquad E_i-E_F=kT\ln\frac{N_A}{n_i}\ (\text{p-type})$$

- **Intrinsic:** near the middle of the gap. It is not exactly in the middle unless electrons and holes have equal effective masses.
- **More doping** moves it towards its own band.
- **Very heavy doping:** it goes inside the band. The material is **degenerate**.
- **High temperature** brings it back to the middle, because heat makes carriers that swamp the doping.
- In **equilibrium the Fermi level is flat** through the whole device. Junction theory starts from this.

::: check $E_F$ is 0.35 eV above the middle of the gap in silicon. Is it n-type or p-type?
**Step 1.** *Type.* The Fermi level lies **above** the middle, nearer to the conduction band: more electrons. So **n-type**.

**Step 2.** *How many electrons?* The formula is

$$n=n_ie^{(E_F-E_i)/kT}$$

**Step 3.** *The exponent.* $\dfrac{0.35}{0.026}=13.5$, and $e^{13.5}\approx7\times10^5$.

**Step 4.** $n=1.5\times10^{10}\times7\times10^5\approx10^{16}$ cm⁻³.

[[n-type, about 10¹⁶ cm⁻³]]

**Shortcut.** Every 60 meV of distance from the middle multiplies the carriers by 10. $\dfrac{350}{60}\approx6$ powers: $10^{10}\to10^{16}$.
:::

## Moving by drift

::: define Drift and mobility
Definition: Drift is the movement of charge carriers caused by an electric field. Mobility is the average drift velocity of the carriers for each unit of electric field, with the unit cm²/V·s.
Explanation: In symbols $\mu=\dfrac{v_d}E$ and $J=q(n\mu_n+p\mu_p)E$. Collisions with vibrating atoms and with ions limit the mobility.
Simple example: A leaf on a river still turns in all directions, but on average it goes with the stream.
Scientific example: Silicon electrons have $\mu_n=1350$ cm²/V·s. In a field of 100 V/cm: $v_d=1350\times100=1.35\times10^5$ cm/s.
:::

An electric field pushes carriers. Their average speed is

$$v_d=\mu E\qquad J=\sigma E\qquad\sigma=q(n\mu_n+p\mu_p)$$

$\mu$ is the **mobility**. In silicon $\mu_n\approx1350$ and $\mu_p\approx480$ cm²/V·s. Electrons win because they are lighter.

Mobility falls because of scattering:

- **Lattice scattering:** vibrating atoms. Stronger when **hot**: $\mu\propto T^{-3/2}$.
- **Impurity scattering:** charged dopants. Stronger when **cold**, because slow carriers are pulled aside easily: $\mu\propto T^{3/2}$.
- Together: $\frac1\mu=\frac1{\mu_L}+\frac1{\mu_I}$ (Matthiessen's rule).

At high fields, above about $10^4$ to $10^5$ V/cm, the speed stops rising at about $10^7$ cm/s. This is **velocity saturation**.

::: example resistivity
**Question.** n-type silicon has $n=10^{16}$ cm⁻³ and $\mu_n=1250$ cm²/V·s. Find its resistivity.

**Step 1.** *Formula.* $\rho=\dfrac1\sigma$ and $\sigma=qn\mu_n$.

**Step 2.** *Put in.* $\sigma=1.6\times10^{-19}\times10^{16}\times1250$.

**Step 3.** *Powers of ten first.* $10^{-19}\times10^{16}=10^{-3}$. Then $1.6\times1250=2000$. Together $2000\times10^{-3}=2$ S/cm.

**Step 4.** *Turn it round.* $\rho=\dfrac12=\mathbf{0.5\ \Omega\,cm}$.
:::

## Moving by diffusion

::: define Diffusion
Definition: Diffusion is the movement of particles from a region of higher concentration to a region of lower concentration, caused by their random thermal motion. It needs no electric field.
Explanation: The current is $J_n=qD_n\dfrac{dn}{dx}$. Drift and diffusion are linked by the **Einstein relation** $\dfrac D\mu=\dfrac{kT}q$.
Simple example: Perfume opened in one corner is smelled in the whole room.
Scientific example: With $\mu_n=1350$: $D_n=0.026\times1350=35$ cm²/s.
:::

Carriers also spread from a crowded place to an empty place, like the smell of cooking.

$$J_n=qD_n\frac{dn}{dx}\qquad J_p=-qD_p\frac{dp}{dx}$$

Drift and diffusion are linked by the **Einstein relation**:

$$\frac{D}{\mu}=\frac{kT}{q}=0.026\text{ V at 300 K}$$

Extra carriers live for a **lifetime** $\tau$ before they recombine. In that time they travel a **diffusion length** $L=\sqrt{D\tau}$.

## Hall effect

::: define Hall effect
Definition: The Hall effect is the appearance of a voltage across a current-carrying conductor, at right angles to both the current and an applied magnetic field.
Explanation: The **Lorentz force** pushes the carriers to one side until the electric field there balances it. $V_H=\dfrac{IB}{nqt}$, and the Hall coefficient is $R_H=-\dfrac1{nq}$ for electrons, $+\dfrac1{pq}$ for holes.
Simple example: A side wind pushes all cyclists to one edge of the road.
Scientific example: The sign tells the type (n or p), and the size tells the number of carriers. This is how a new wafer is tested.
:::

Put a current-carrying piece in a magnetic field. Carriers are pushed to one side and a voltage appears across it:

$$V_H=\frac{IB}{nqt}\qquad R_H=\frac{1}{nq}$$

The **sign** tells n-type from p-type. The size gives $n$, and with conductivity it gives mobility: $\mu=\sigma|R_H|$.

## The method, slowly

1. **Which doping wins?** More donors: n-type with $n=N_D-N_A$. More acceptors: p-type with $p=N_A-N_D$.
2. **The other carrier** comes from $np=n_i^2$.
3. **Where is the Fermi level?** Distance to the band: $kT\ln\dfrac{N_c}{n}$. More doping = nearer to the band. At room temperature $kT=0.026$ eV, and each factor of 10 moves it by **0.06 eV**.
4. **Current:** drift needs a field, $J=q\,n\,\mu E$. Diffusion needs a slope, $J=q\,D\,\dfrac{dn}{dx}$. The two are related by $D=\mu\dfrac{kT}q$.

## More solved examples

::: try both kinds of doping
Silicon has $N_A=10^{17}$ and $N_D=4\times10^{16}$ cm⁻³. Find the type, $p$ and $n$. ($n_i=1.5\times10^{10}$)
---
**Step 1.** More acceptors: **p-type**.

**Step 2.** $p=10^{17}-4\times10^{16}=\mathbf{6\times10^{16}\ cm^{-3}}$.

**Step 3.** $n=\dfrac{(1.5\times10^{10})^2}{6\times10^{16}}=\mathbf{3750\ cm^{-3}}$. Almost nothing.
:::

::: try the place of the Fermi level
$n=10^{16}$ cm⁻³ and $N_c=2.8\times10^{19}$ cm⁻³ at 300 K. How far below the conduction band is $E_F$?
---
**Step 1.** $E_c-E_F=kT\ln\dfrac{N_c}n=0.026\times\ln2800$.

**Step 2.** $\ln2800=7.94$.

**Answer.** $\mathbf{0.206\ eV}$. With ten times more doping it would be $0.206-0.06=0.146$ eV.
:::

::: try drift current
$n=10^{16}$ cm⁻³, $\mu_n=1250$ cm²/Vs, field 10 V/cm. Find the current density.
---
**Step 1.** *Formula.* $J=\sigma E$ and $\sigma=qn\mu$.

**Step 2.** *Conductivity.* $\sigma=1.6\times10^{-19}\times10^{16}\times1250=2$ S/cm.

**Step 3.** *Put in.* $J=2\times10=\mathbf{20\ A/cm^2}$.
:::

::: try diffusion current
Electrons fall from $10^{16}$ cm⁻³ to zero over 1 µm in a straight line. $\mu_n=1250$ cm²/Vs. Find the current density.
---
**Step 1.** $D=\mu\dfrac{kT}q=1250\times0.026=32.5$ cm²/s.

**Step 2.** Slope: 1 µm = $10^{-4}$ cm, so $\dfrac{10^{16}}{10^{-4}}=10^{20}$ cm⁻⁴.

**Step 3.** $J=1.6\times10^{-19}\times32.5\times10^{20}=\mathbf{520\ A/cm^2}$.

**Look:** much larger than the drift current above. This is how a diode and a bipolar transistor work.
:::

## Also asked in the exam

**Continuity:** $\dfrac{\partial n}{\partial t}=G_n-U_n+\dfrac1q\nabla\cdot J_n$ and $\dfrac{\partial p}{\partial t}=G_p-U_p-\dfrac1q\nabla\cdot J_p$.

**Ambipolar diffusion:** $D_a=\dfrac{(n+p)D_nD_p}{nD_n+pD_p}$. With n = p: $\dfrac{2D_nD_p}{D_n+D_p}$.

**Ionised acceptors:** $\dfrac{N_A}{1+4e^{(E_A-E_F)/kT}}$ (4 for acceptors, 2 for donors).

**Resistivity and heat.** Metals: rises. Semiconductors **and insulators**: falls, because heat lifts more electrons over the gap. Heat also makes the atoms vibrate more and lowers the mobility, but the extra carriers win.

::: exam
This topic gives questions in almost every paper: the Einstein relation, drift time, mass action, position of $E_F$, and "which statements about mobility are right". The four formulas $\mu E$, $qD\,dn/dx$, $\sqrt{D\tau}$ and $D/\mu=kT/q$ are often asked as a match.
:::

::: shortcut
- **60 mV = ×10.** Doping 10 times more moves $E_F$ by 60 meV at 300 K.
- **D = 0.026 µ** at room temperature. 1350 → 35 cm²/s.
- **1/2 at the Fermi level**, always. At $3kT$ above: 5%, at $3kT$ below: 95%.
- **Hall sign:** minus → n-type, plus → p-type.
:::

::: mistake
- **Using $n=p=n_i$ in doped material.** Only pure material has it. Use $np=n_i^2$.
- **"Conductivity depends on size."** Resistance does; conductivity does not.
- **Mixing cm and m.** Keep everything in cm.
- **Drawing $E_F$ bent in equilibrium.** It is flat; the bands bend.
:::

::: summary
- $f(E_F)=1/2$ always.
- $n=N_ce^{-(E_c-E_F)/kT}$, $np=n_i^2$.
- n-type: $E_F$ up. p-type: down. Hot: back to the middle.
- $v=\mu E$, $\sigma=q(n\mu_n+p\mu_p)$, $D/\mu=kT/q$, $L=\sqrt{D\tau}$.
- Cold: impurity scattering. Hot: lattice scattering.
- $R_H=1/nq$; the sign shows the carrier type.
:::
