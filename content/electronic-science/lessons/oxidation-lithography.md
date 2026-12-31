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

$0.44\times1=\mathbf{0.44\ \mu m}$.
:::

## Deal-Grove model

$$x^2+Ax=B(t+\tau)$$

- **Thin oxide (short time):** the reaction at the surface limits the speed. $x\approx\frac BA t$: **linear**.
- **Thick oxide (long time):** oxygen must travel through the oxide, so diffusion limits the speed. $x\approx\sqrt{Bt}$: **parabolic**.

$B$ is the parabolic constant and $B/A$ the linear constant.

::: example parabolic growth
**Question.** In the parabolic region 0.5 µm grows in 1 hour. How long for 1 µm?

$x^2\propto t$. Twice the thickness needs $2^2=\mathbf{4\ hours}$.
:::

Oxide **grows faster** on (111) than (100), on heavily doped silicon, at higher temperature and at higher pressure.

**Colour trick:** thin oxide shows colours by interference, so the thickness can be guessed from the colour. An **ellipsometer** measures it exactly.

## Lithography step by step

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

$R=0.4\times193/0.93=\mathbf{83\ nm}$.
:::

::: check Why are lithography rooms lit with yellow light?
Photoresist reacts to blue and UV light. Yellow light does not affect it, so people can work safely.
:::

Clean rooms are graded by dust: class 100 means at most 100 particles (0.5 µm or larger) in a cubic foot of air.

## Also asked in the exam

**Resist names:** the HPR series (such as HPR-206) are photoresists. **Match the step:** ion implantation → nuclear stopping; lithography → resist; metallisation → ohmic contact; packaging → TAB.

**Silicon used up:** 0.44 of the oxide thickness. **With a first oxide:** $d^2+Ad=B(t+\tau)$, thin: $d=\frac BA(t+\tau)$. **Flux in the gas:** $h_G(C_G-C_S)$.

**X-ray lithography:** PMMA resist and proximity printing. A positive resist becomes *more* soluble with light, a negative one *less*.

::: exam
Dry or wet oxide, the 0.44 rule, linear and parabolic growth, positive or negative resist, and the trap that ordinary UV "easily" prints nanometres.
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
