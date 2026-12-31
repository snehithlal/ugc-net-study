## The story

::: story Painting with a stencil
You want to paint a flower on a wall. You put a stencil with a flower-shaped hole on the wall, spray the paint, and take the stencil away. Only the flower remains.

Every layer of a chip is made with a stencil. The stencil has two parts: a hard layer of **oxide** that protects the silicon, and a light-sensitive film called **photoresist** that decides where the oxide stays. The "spray" is ultraviolet light. A modern chip repeats this about 50 times, each time lining up better than a few nanometres.
:::

## Why silicon won: its oxide

Put silicon in hot oxygen and it covers itself with a perfect glass, **SiO₂**. No other semiconductor does this so well. SiO₂ is used as:

- the **gate insulator** of a MOSFET,
- a **mask** against diffusion and implantation,
- **isolation** between devices (field oxide),
- **passivation**, protecting the surface.

SiO₂: relative permittivity 3.9, gap about 9 eV, breakdown field about $10^7$ V/cm.

## Dry and wet oxidation

::: define Thermal oxidation
Definition: Thermal oxidation is the formation of silicon dioxide by the reaction of silicon with oxygen or water vapour at high temperature, usually 900 to 1200 °C.
Explanation: Dry: Si + O₂ → SiO₂. Wet: Si + 2H₂O → SiO₂ + 2H₂. The oxygen must diffuse through the oxide, so the oxide grows **at the border** to the silicon.
Simple example: Iron rusts, but here the "rust" is a perfect glass that protects.
Scientific example: Dry oxide is dense and slow: for the gate. Wet oxide is about ten times faster: for thick isolation.
:::

$$\text{Dry: }Si+O_2\to SiO_2\qquad\text{Wet: }Si+2H_2O\to SiO_2+2H_2$$

| | Dry | Wet |
|---|---|---|
| Speed | slow | fast (5 to 10 times) |
| Quality | dense, excellent | less dense |
| Use | thin gate oxide | thick field oxide, masks |

Why is wet faster? Water dissolves in SiO₂ about 1000 times better than oxygen does.

The temperature is 900 to 1200 °C. Oxygen passes **through** the oxide and reacts at the silicon surface, so new oxide grows at the bottom.

**The 0.44 rule:** an oxide of thickness $d$ uses up $0.44d$ of silicon. So 46% of the oxide is below the old surface and 54% above, roughly.

::: example silicon used
**Question.** 1 µm of oxide is grown. How much silicon is used?

**Step 1.** *Rule.* Oxide eats silicon: 0.44 µm of silicon for each 1 µm of oxide.

**Step 2.** *Put in.* $0.44\times1=\mathbf{0.44\ \mu m}$.
:::

## Deal-Grove model

$$x^2+Ax=B(t+\tau)$$

- **Thin oxide (short time):** the reaction at the surface limits the speed. $x\approx\frac BA t$: **linear**.
- **Thick oxide (long time):** oxygen must travel through the oxide, so diffusion limits the speed. $x\approx\sqrt{Bt}$: **parabolic**.

$B$ is the parabolic constant and $B/A$ the linear constant.

::: example parabolic growth
**Question.** In the parabolic region 0.5 µm grows in 1 hour. How long for 1 µm?

**Step 1.** *Formula.* For thick oxide $x^2=Bt$: the **square** of the thickness grows with time.

**Step 2.** *How many times thicker?* $1\div0.5=2$ times.

**Step 3.** *Square it.* $2^2=4$ times the time.

**Step 4.** *Put in.* $4\times1=\mathbf{4\text{ hours}}$.
:::

Oxide **grows faster** on (111) than (100), on heavily doped silicon, at higher temperature and at higher pressure.

**Colour trick:** thin oxide shows colours by interference, so the thickness can be guessed from the colour. An **ellipsometer** measures it exactly.

## Lithography step by step

::: define Photolithography
Definition: Photolithography is the transfer of a pattern from a mask to a light-sensitive layer (photoresist) on the wafer by means of light.
Explanation: **Positive** resist becomes soluble where light falls. **Negative** resist becomes hard there.
Simple example: A shadow of a leaf on paper that turns brown in the sun.
Scientific example: A modern chip needs 30 to 80 such steps, and each mask must fit the one before within some nm.
:::

1. **Clean** the wafer (RCA clean) and dry it. Add **HMDS** so that resist sticks.
2. **Spin** photoresist. Faster spinning gives a thinner film.
3. **Soft bake** (about 90 °C) to remove solvent.
4. **Align** the mask and **expose** to UV.
5. **Develop.**
6. **Hard bake** to toughen the resist.
7. **Etch** or implant.
8. **Strip** the resist.

{{fig:litho}}

- **Positive resist:** light **breaks** the chains. The exposed part washes away. The pattern is the same as the mask. Better resolution.
- **Negative resist:** light **joins** the chains (cross-linking). The exposed part **stays**. The pattern is the opposite. It swells, so it is less sharp.

Memory line: **positive: what shows, goes.**

## How small can we print?

::: define Resolution
Definition: The resolution of a lithographic system is the smallest line width that it can print reliably.
Explanation: $R=\dfrac{k_1\lambda}{NA}$. The price of a better resolution is a smaller **depth of focus**: $DOF=\dfrac{k_2\lambda}{NA^2}$.
Simple example: A thick pen cannot write small letters.
Scientific example: EUV with 13.5 nm, NA 0.33 and $k_1=0.4$: $R=\dfrac{0.4\times13.5}{0.33}=16$ nm.
:::

| Printing | Note |
|---|---|
| **Contact** | mask touches the wafer; sharp but gets damaged |
| **Proximity** | gap of about 10 to 50 µm; safer but blurred by diffraction |
| **Projection** | a lens makes a 4 or 5 times smaller image; used today (stepper, scanner) |

$$R=k_1\frac{\lambda}{NA}\qquad DOF=k_2\frac{\lambda}{NA^2}$$

To print smaller lines, use a **shorter wavelength** or a **larger NA**. But a larger NA reduces the depth of focus.

Light sources: g-line 436 nm, i-line 365 nm, KrF 248 nm, ArF 193 nm, ArF with water (**immersion**), **EUV 13.5 nm**.

- **Electron beam lithography:** no mask, finest lines, but slow. Used to **make masks**.
- **X-ray lithography:** very short wavelength, but masks are difficult.

::: example resolution
**Question.** ArF light (193 nm), NA = 0.93, $k_1=0.4$. Find the resolution.

**Step 1.** *Formula.* $R=\dfrac{k_1\lambda}{NA}$.

**Step 2.** *Put in.* $R=\dfrac{0.4\times193}{0.93}$.

**Step 3.** *Calculate.* Top: 77.2. Then $77.2\div0.93=\mathbf{83\ nm}$.

**What does it mean?** The light has 193 nm, but it can print lines of 83 nm.
:::

::: check Why are lithography rooms lit with yellow light?
**Idea.** Compare the energy of the photons with what the resist needs.

**Step 1.** Resist reacts to short wavelengths: below about 450 nm (blue and UV).

**Step 2.** Yellow light has about 580 nm: $E=\dfrac{1240}{580}=2.1$ eV. Not enough.

**Answer.** Yellow light does **not expose** the resist, and people can still see.

**Remember.** Exposure: g-line 436, i-line 365, KrF 248, ArF 193, EUV 13.5 nm. Shorter wavelength, smaller lines.
:::

Clean rooms are graded by dust: class 100 means at most 100 particles (0.5 µm or larger) in a cubic foot of air.

## What the papers keep asking

1. **Dry or wet?** Wet is **faster**, dry is **denser** (gate oxide).
2. **Silicon used up:** 0.44 of the oxide thickness.
3. **Linear or parabolic:** thin oxide grows with $t$ (the reaction at the surface limits), thick oxide with $\sqrt t$ (diffusion through the oxide limits).
4. **Resist:** *positive*: light makes it **soluble**. *Negative*: light makes it **insoluble**.
5. **Resolution** $\dfrac{k_1\lambda}{NA}$ and **depth of focus** $\dfrac{k_2\lambda}{NA^2}$: a larger lens gives finer lines, but less depth.
6. **Masks** are written with an **electron beam**. Lithography decides the smallest size (CD).

## More solved examples

::: try how much silicon?
We grow 0.5 µm of oxide. How much silicon is used, and how far does the surface rise?
---
**Step 1.** Used: $0.44\times0.5=\mathbf{0.22\ \mu m}$.

**Step 2.** The surface rises by the rest: $0.5-0.22=\mathbf{0.28\ \mu m}$.
:::

::: try Deal-Grove
A = 0.2 µm, B = 0.3 µm²/h, no oxide at the start. How long for 0.4 µm?
---
**Step 1.** $x^2+Ax=Bt$.

**Step 2.** $0.16+0.08=0.24$.

**Step 3.** $t=0.24/0.3=\mathbf{0.8\ h}=48$ min.

**For 0.8 µm:** $0.64+0.16=0.8$, so 2.67 h. Twice as thick needs more than three times as long.
:::

::: try resolution
λ = 193 nm, NA = 0.93, $k_1=0.4$, $k_2=0.5$. Find the smallest line and the depth of focus. What does water between lens and wafer (NA = 1.35) give?
---
**Step 1.** $R=\dfrac{0.4\times193}{0.93}=\mathbf{83\ nm}$.

**Step 2.** $DOF=\dfrac{0.5\times193}{0.865}=\mathbf{112\ nm}$. (In air.)

**Step 3.** With water: $R=\dfrac{77.2}{1.35}=\mathbf{57\ nm}$. This is immersion lithography.
:::

## Also asked in the exam

**Resist names:** the HPR series (such as HPR-206) are photoresists. **Match the step:** ion implantation → nuclear stopping; lithography → resist; metallisation → ohmic contact; packaging → TAB.

**Silicon used up:** 0.44 of the oxide thickness. **With a first oxide:** $d^2+Ad=B(t+\tau)$, thin: $d=\frac BA(t+\tau)$. **Flux in the gas:** $h_G(C_G-C_S)$.

**X-ray lithography:** PMMA resist and proximity printing. A positive resist becomes *more* soluble with light, a negative one *less*.

::: exam
Dry or wet oxide, the 0.44 rule, linear and parabolic growth, positive or negative resist, and the trap that ordinary UV "easily" prints nanometres.
:::

::: shortcut
- **Silicon used = 0.44 × oxide.** 100 nm oxide eats 44 nm of silicon.
- **Thin oxide: time ×2 → thickness ×2 (linear). Thick oxide: time ×4 → thickness ×2 (parabolic).**
- **Positive resist: light goes, light area goes away.** Negative: stays.
:::

::: mistake
- **Mixing the resists.** Positive: exposed part goes.
- **"Oxide grows on top of old oxide."** It grows at the silicon interface.
- **"A larger NA is always better."** Depth of focus falls with its square.
:::

::: summary
- Dry: slow, dense, gate. Wet: fast, thick, field.
- Oxide of $d$ uses $0.44d$ of silicon.
- Thin: linear. Thick: parabolic, $x^2=Bt$.
- Positive resist: exposed part washes away.
- $R=k_1\lambda/NA$, $DOF=k_2\lambda/NA^2$.
- EUV 13.5 nm; e-beam makes masks.
:::
