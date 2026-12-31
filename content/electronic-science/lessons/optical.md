## The story

::: story A glass so clear that you could see the sea floor
In the 1960s light died in glass within a few metres. The best glass lost 1000 dB per kilometre. Everybody said: light in glass cannot carry telephone calls.

Charles Kao looked closely and said something simple: *the fault is not in glass, but in the **dirt** in it.* Remove the impurities and light will travel for kilometres. People laughed. In 1970 a company made his glass. Today's fibre is so clear that if the ocean were made of it, you could see the bottom. Kao received the Nobel Prize in 2009. This page probably reached you as flashes of light in a hair of glass.
:::

## How light stays inside

::: define Numerical aperture
Definition: The numerical aperture (NA) of a fibre is the sine of the largest angle to the axis at which light can enter and still be guided.
Explanation: $NA=\sqrt{n_1^2-n_2^2}\approx n_1\sqrt{2\Delta}$. Guiding by **total internal reflection**, because the core has the larger index.
Simple example: A funnel: a wide one catches more rain.
Scientific example: 1.50 and 1.48: $\sqrt{0.0596}=0.244$, 14.1°.
:::

{{fig:fibre}}

The **core** ($n_1$) has a slightly larger index than the **cladding** ($n_2$). Total internal reflection keeps the light in.

$$NA=\sin\theta_a=\sqrt{n_1^2-n_2^2}\approx n_1\sqrt{2\Delta}\qquad\Delta=\frac{n_1-n_2}{n_1}$$

$\theta_a$ = **acceptance angle**: light within this cone is caught. $\sin\theta_c=n_2/n_1$.

::: example acceptance angle
**Question.** $n_1=1.50$, $n_2=1.47$. Find NA and $\theta_a$.

**Step 1.** *Formula.* $NA=\sqrt{n_1^2-n_2^2}$.

**Step 2.** *Squares.* $1.50^2=2.25$ and $1.47^2=2.1609$.

**Step 3.** *Subtract, then root.* $\sqrt{0.0891}=\mathbf{0.298}$.

**Step 4.** *Angle.* $\theta_a=\sin^{-1}0.298=\mathbf{17.4°}$.
:::

## Kinds of fibre

::: define Single mode and multimode fibre
Definition: A single mode fibre allows only one mode to travel; a multimode fibre allows many.
Explanation: $V=\dfrac{2\pi a}\lambda NA$. Single mode: $V<2.405$. Number of modes: $\dfrac{V^2}2$ (step index), $\dfrac{V^2}4$ (graded index).
Simple example: A path for one person, and a broad road.
Scientific example: $V=20$: 200 modes in a step index fibre.
:::

$$V=\frac{2\pi a}\lambda NA$$

- **Single mode:** $V<2.405$; core 8 to 10 µm; long distance; laser needed.
- **Multimode step index:** core 50 µm or more; number of modes $\approx V^2/2$.
- **Multimode graded index:** the index falls smoothly from the centre; modes $\approx V^2/4$. Outer rays go further but faster, so all arrive nearly together.

## Loss (attenuation)

::: define Attenuation
Definition: Attenuation is the reduction of the optical power along a fibre, usually given in decibels per kilometre.
Explanation: $\alpha=\dfrac{10}L\log\dfrac{P_{in}}{P_{out}}$. Causes: **Rayleigh scattering** ($\dfrac1{\lambda^4}$), absorption (OH⁻ at 1380 nm), bending.
Simple example: A torch in fog.
Scientific example: Lowest loss at **1550 nm**, about 0.2 dB/km. 50 km: 10 dB.
:::

$$\alpha=\frac{10}L\log_{10}\frac{P_{in}}{P_{out}}\text{ dB/km}$$

- **Rayleigh scattering** $\propto1/\lambda^4$: tiny density changes. The main loss at short wavelengths.
- **Absorption:** OH⁻ (water) at 1380 nm; infrared above 1600 nm.
- **Bending**, joints (splices), connectors.

| Window | Loss | |
|---|---|---|
| 850 nm | ~2.5 dB/km | cheap, short |
| **1310 nm** | ~0.35 | **zero dispersion** |
| **1550 nm** | **~0.2 (lowest)** | long distance |

::: example fibre link
**Question.** 1 mW enters a 50 km fibre with 0.2 dB/km. What comes out?

**Step 1.** *Loss of the whole fibre.* $50\times0.2=10$ dB.

**Step 2.** *10 dB means one tenth.*

**Step 3.** *Output.* $\dfrac{1\text{ mW}}{10}=\mathbf{0.1\ mW}$, that is −10 dBm.
:::

## Dispersion: pulses become wide

::: define Dispersion
Definition: Dispersion is the spreading of a light pulse in time as it travels along the fibre.
Explanation: **Intermodal** (different ways, only multimode), **material** and **waveguide** dispersion (different colours). Zero dispersion of silica near **1310 nm**.
Simple example: Runners start together and arrive one after another.
Scientific example: 17 ps/nm·km, 1 nm, 100 km: 1.7 ns.
:::

- **Intermodal:** different paths; only multimode. Step index: $\Delta t=\dfrac{Ln_1\Delta}c$.
- **Chromatic = material + waveguide:** different colours have different speeds. $\Delta t=D\,L\,\Delta\lambda$.
- **Polarisation mode dispersion:** small.

Dispersion limits the bit rate: $B_{max}\approx\dfrac1{2\Delta t}$. Bandwidth × length is a constant for a fibre.

## Light sources

| | **LED** | **Laser diode** |
|---|---|---|
| Light by | **spontaneous** emission | **stimulated** emission |
| Coherent | no | yes |
| Line width | 30 to 100 nm | below 1 to 3 nm |
| Speed | up to ~200 MHz | many GHz |
| Fibre | multimode | single mode |
| Threshold | none | yes; sensitive to heat |

$\lambda(\mu m)=1.24/E_g(eV)$. **GaAs/AlGaAs** at 850 nm, **InGaAsP** at 1310 and 1550 nm. A laser needs **population inversion** and a **cavity**.

## Detectors

::: define Photodetector
Definition: A photodetector is a device that converts light into an electric current. Its responsivity is the current for each watt of light.
Explanation: $R=\dfrac{\eta\lambda}{1.24}$ A/W (λ in µm). **PIN:** no gain. **APD:** gain by avalanche.
Simple example: A letter box that counts each letter.
Scientific example: η = 0.7 at 1.3 µm: $\dfrac{0.91}{1.24}=0.73$ A/W.
:::

$$R=\frac{I_p}P=\eta\frac{q\lambda}{hc}=\frac{\eta\lambda(\mu m)}{1.24}\text{ A/W}$$

- **PIN:** wide intrinsic layer; fast, low noise, no gain, low voltage.
- **APD (avalanche):** internal gain $M$ by impact ionisation; more sensitive; high voltage, extra noise, sensitive to temperature.
- Si below 1.1 µm; InGaAs or Ge for 1.3 and 1.55 µm.

::: example responsivity
**Question.** $\eta=0.8$, $\lambda=1.55$ µm. Find R.

**Step 1.** *Formula.* $R=\dfrac{\eta\lambda}{1.24}$, with λ in µm.

**Step 2.** *Put in.* $R=\dfrac{0.8\times1.55}{1.24}=\dfrac{1.24}{1.24}=\mathbf{1\ A/W}$.

**What does it mean?** 1 mW of light gives 1 mA.
:::

## WDM and amplifiers

**WDM:** many wavelengths in one fibre, joined and separated by gratings. **CWDM:** 20 nm apart. **DWDM:** 0.8 nm (100 GHz) apart near 1550 nm. Capacity = channels × rate.

**EDFA** (erbium-doped fibre amplifier): amplifies around **1550 nm** directly as light; pumped at 980 or 1480 nm. No change to electricity.

**Why fibre?** Huge bandwidth, low loss, no electrical interference, light, safe from tapping. Weak: joints are difficult, bends break it.

::: check Why is long distance traffic sent at 1550 nm?
**Idea.** Look at the loss of silica over the wavelength.

**Step 1.** *Short wavelengths:* Rayleigh scattering $\propto\dfrac1{\lambda^4}$ is large.

**Step 2.** *Above about 1600 nm:* the glass itself absorbs infrared.

**Step 3.** Between them lies the lowest loss: about **0.2 dB/km at 1550 nm**. And the EDFA amplifies exactly from 1530 to 1565 nm.

**Answer.** Lowest loss and a ready optical amplifier.

**Easy way to remember.** 850 nm: first window, 1310 nm: **zero dispersion**, 1550 nm: **lowest loss**.
:::

## What the papers keep asking

1. **Numerical aperture** from the two indices, or the core index from NA. $NA^2=n_1^2-n_2^2$.
2. **Loss in dB:** $\text{dB}=\alpha\times L$. Then 10 dB = one tenth.
3. **Photodiode:** responsivity $R=\dfrac{\eta\lambda(\mu m)}{1.24}$ A/W, and what limits its speed.
4. **PIN or APD?** APD: inner gain, high voltage, more sensitive, but **more** noise.
5. **Windows:** 850, 1310 and 1550 nm. Zero dispersion of normal fibre: about **1300 nm**. Lowest loss: **1550 nm**.
6. **Number of modes:** $V=\dfrac{2\pi a}\lambda NA$. Step index: $V^2/2$. Graded index: $V^2/4$.
7. **Amplifiers:** erbium: C band (1550 nm). Thulium: S band. Praseodymium: O band (1300 nm).

## More solved examples

::: try NA and angle
Core 1.48, cladding 1.46. Find NA, the acceptance angle and the critical angle.
---
**Step 1.** $NA=\sqrt{1.48^2-1.46^2}=\sqrt{2.1904-2.1316}=\sqrt{0.0588}=\mathbf{0.242}$.

**Step 2.** $\theta_a=\sin^{-1}0.242=\mathbf{14°}$. Light inside this cone is caught.

**Step 3.** $\sin\theta_c=1.46/1.48=0.9865$, so $\theta_c=\mathbf{80.6°}$, measured from the line at a right angle to the wall.

**Quick way.** $NA^2=(n_1-n_2)(n_1+n_2)=0.02\times2.94$.
:::

::: try how many modes?
Core radius 25 µm, NA = 0.2, wavelength 1.55 µm. How many modes in a step index and in a graded index fibre? Which radius would leave only one mode?
---
**Step 1.** $V=\dfrac{2\pi\times25}{1.55}\times0.2=20.3$.

**Step 2.** Step index: $V^2/2=\mathbf{205}$. Graded: half of that, $\mathbf{103}$.

**Step 3.** One mode needs $V<2.405$: $a<\dfrac{2.405\times1.55}{2\pi\times0.2}=\mathbf{2.97\ \mu m}$. That is why a single mode fibre is so thin.
:::

::: try power at the end of the fibre
2 mW enter a fibre with 0.2 dB/km. What arrives after 50 km?
---
**Step 1.** *Loss in decibels.* $0.2\times50=10$ dB.

**Step 2.** *10 dB as a factor.* One tenth.

**Step 3.** *Output.* $2\times\dfrac1{10}=\mathbf{0.2\ mW}$.

**The same in dBm.** 2 mW = +3 dBm. $3-10=-7$ dBm = 0.2 mW.

**Shortcut.** 3 dB = half, 10 dB = a tenth, 20 dB = a hundredth.
:::

::: try responsivity
A photodiode has a quantum efficiency of 0.8 at 1.55 µm. Which current do 5 µW give?
---
**Step 1.** *Formula.* $R=\dfrac{\eta\lambda}{1.24}$ with λ in µm.

**Step 2.** *Put in.* $\dfrac{0.8\times1.55}{1.24}=\mathbf{1\ A/W}$.

**Step 3.** *Current = responsivity × light power.* $1\times5=\mathbf{5\ \mu A}$.

**With an APD** of gain 20: $20\times5=100$ µA.
:::

::: try energy of photons
A material takes in one photon of 150 nm and gives out two photons. One has 250 nm. Find the other.
---
**Step 1.** *Rule.* Energy is not lost: energy in = energy out.

**Step 2.** *Energy goes with $\dfrac1\lambda$.* So $\dfrac1{150}=\dfrac1{250}+\dfrac1\lambda$.

**Step 3.** *Bring it alone.* $\dfrac1\lambda=0.006667-0.004=0.002667$.

**Step 4.** *Turn round.* $\lambda=\dfrac1{0.002667}=\mathbf{375\ nm}$.

**Step 5.** *Which light?* 375 nm is less than 400 nm. [[Ultraviolet]]

**Check.** It is longer than 150 nm, because each new photon has less energy.
:::

## Also asked in the exam

**Matching facts:** Mach-Zehnder → external (indirect) modulator. On-off keying → direct modulation of the laser. Stimulated Raman scattering → stimulated emission. Dispersion → **pulse broadening**.

**From broadening to bandwidth:** if pulses widen by $\tau$ and must not overlap, $B_{max}=\dfrac{1}{2\tau}$. A widening of 0.1 µs gives 5 MHz. Over 15 km it is $100/15=6.67$ ns/km.

**Optical amplifiers:** PDFFA (praseodymium): O band, 1310 nm. TDFA (thulium): S band. EDFA (erbium): C band, 1550 nm. Gain-shifted EDFA: L band.

**Modes of a graded index fibre (α = 2):** $M=V^2/4$. Step index: $M=V^2/2$.

**Dispersion:** $\dfrac{1}{v_g}=-\dfrac{\lambda^2}{2\pi c}\dfrac{d\beta}{d\lambda}$ and $D=-\dfrac{2\pi c}{\lambda^2}\beta_2$.

**Response time of a photodiode:** transit time $t_d=W/v_d$, diffusion time and RC time.

**In the dark** a photodiode carries only the reverse saturation current. The **photovoltaic voltage** is the voltage at which the total current is zero.

**Source:** narrow line, linear, able to follow the signal. **Single mode fibre:** core 8 to 10 µm, cladding 125 µm.

**Semiconductor lasers work at room temperature.** They do not need cooling with liquid gas. Laser light has little noise, because stimulated emission gives one phase and nearly one colour. **Loss or data rate?** Rayleigh scattering makes light *weaker* (limits the distance). **Dispersion** widens the pulses (limits the data rate).

::: exam
NA and V, the two windows, LED versus laser, PIN versus APD, scattering $1/\lambda^4$, type of dispersion in each fibre.
:::

::: shortcut
- **NA ≈ $n_1\sqrt{2\Delta}$.** 1.5 and 1%: 0.21.
- **Single mode: V < 2.405.** Longer wavelength or smaller core → fewer modes.
- **Power:** 3 dB lost = half, 10 dB = a tenth.
- **0 dBm = 1 mW.** Received (dBm) = sent (dBm) − all losses (dB).
:::

::: mistake
- **Lowest loss at 1310.** That is zero dispersion; lowest loss is 1550.
- **"Single mode has no dispersion."** It has chromatic dispersion.
- **Radius or diameter in V:** use the radius $a$.
:::

::: summary
- $NA=\sqrt{n_1^2-n_2^2}$; $V=2\pi aNA/\lambda<2.405$ for one mode.
- Loss: Rayleigh $1/\lambda^4$; 0.2 dB/km at 1550.
- Dispersion: intermodal, material, waveguide.
- LED: spontaneous. Laser: stimulated, narrow.
- $R=\eta\lambda/1.24$. APD has gain.
- WDM: many colours. EDFA at 1550 nm.
:::
