## The story

::: story The speaking tube
In old ships the captain spoke into a brass tube, and the engineer deep below heard him clearly. The tube held the sound and guided it round corners. In open air the voice would have been lost.

A **waveguide** is a speaking tube for microwaves: just a hollow metal pipe, with **no wire inside**. At several gigahertz, ordinary cables become hot and lossy, but the pipe carries even megawatts. It has one strange rule: **waves that are too long cannot enter at all.** A low note simply does not fit. This limit is the **cut-off**.
:::

## Why there is no TEM in a hollow pipe

A TEM wave needs a voltage between two separate conductors. A hollow pipe is only one conductor. So the wave must have a part of E or H **along** the direction of travel:

- **TE** (H-wave): $E_z=0$, $H_z\ne0$.
- **TM** (E-wave): $H_z=0$, $E_z\ne0$.

The numbers $m,n$ in TE$_{mn}$ count the half-waves of the field along the wide side $a$ and the narrow side $b$.

## Cut-off frequency (rectangular)

$$f_c=\frac c2\sqrt{\left(\frac ma\right)^2+\left(\frac nb\right)^2}$$

- $f>f_c$: travels. $f<f_c$: dies out quickly (**evanescent**). So a waveguide is a **high-pass filter**.
- **TE₁₀** has the lowest $f_c$: it is the **dominant mode**.

$$f_{c10}=\frac c{2a}\qquad\lambda_c=2a$$

- TE modes: $m$ or $n$ may be zero (not both). **TM modes: neither may be zero**, so the lowest is **TM₁₁**.
- Modes with the same $f_c$ (TE$_{11}$ and TM$_{11}$) are **degenerate**.
- Usually $a=2b$, so only TE₁₀ travels between $f_c$ and $2f_c$.

{{fig:te10}}

::: example a common guide
**Question.** An X-band guide has $a=2.286$ cm. Find $f_c$ of the TE₁₀ mode.

**Step 1.** *Formula.* $f_c=\dfrac c{2a}$.

**Step 2.** *Units first.* 2.286 cm = 0.02286 m.

**Step 3.** *Put in.* $f_c=\dfrac{3\times10^8}{2\times0.02286}=6.56\times10^9$ Hz.

**Step 4.** *Change Hz into GHz.* 1 GHz = $10^9$ Hz: $\mathbf{6.56\ GHz}$.

**What does it mean?** Below 6.56 GHz nothing passes. The guide is used from 8.2 to 12.4 GHz.
:::

## Speed and wavelength inside

Let $F=\sqrt{1-(f_c/f)^2}$, a number below 1.

$$\lambda_g=\frac\lambda F\qquad v_p=\frac cF\ (>c)\qquad v_g=cF\ (<c)\qquad v_pv_g=c^2$$

$$\frac1{\lambda^2}=\frac1{\lambda_g^2}+\frac1{\lambda_c^2}$$

The phase velocity is larger than light, but nothing real moves so fast. **Energy moves with $v_g$.**

**Picture:** the wave zigzags between the walls. Near cut-off it bounces almost straight up and down and hardly moves forward.

**Wave impedance:** $Z_{TE}=\dfrac{377}F$ (above 377), $Z_{TM}=377F$ (below 377).

::: example inside a guide
**Question.** $f_c=6$ GHz and $f=10$ GHz. Find $\lambda_g$, $v_g$ and $Z_{TE}$.

**Step 1.** $F=\sqrt{1-0.36}=0.8$.

**Step 2.** $\lambda=3$ cm, so $\lambda_g=3/0.8=\mathbf{3.75\ cm}$.

**Step 3.** $v_g=0.8c=\mathbf{2.4\times10^8\ m/s}$.

**Step 4.** $Z_{TE}=377/0.8=\mathbf{471\ \Omega}$.
:::

## Circular waveguide

$$f_c=\frac{c\,x}{2\pi a}\qquad k_c=\frac xa$$

| Mode | $x$ |
|---|---|
| **TE₁₁ (dominant)** | **1.841** |
| TM₀₁ | 2.405 |
| TE₂₁ | 3.054 |
| TE₀₁ | 3.832 |

Used in rotating joints of radar. **TE₀₁** has a loss that falls with frequency.

## Cavity resonator

Close both ends of a guide and it becomes a resonator with a very high Q (thousands):

$$f=\frac c2\sqrt{\left(\frac ma\right)^2+\left(\frac nb\right)^2+\left(\frac pd\right)^2}$$

The dominant mode is TE₁₀₁ (for $b<a<d$). Your microwave oven is a large cavity.

## Good and bad

| Good | Bad |
|---|---|
| no radiation, low loss | large and stiff |
| handles very high power | only above $f_c$ |
| no dielectric needed | dispersive |

**Exciting it:** a small **probe** in the wide wall (for E) or a **loop** (for H). Parts: directional coupler, **magic tee**, circulator and **isolator** (ferrite), attenuator, matched load.

::: check Why are waveguides not used for 100 MHz FM radio?
$a$ must be more than $c/2f=1.5$ m. The pipe would be wider than a door.
:::

## The method, slowly

1. **Which modes can travel?** Only those with a cut-off **below** your frequency. The lowest is TE₁₀ with $f_c=\dfrac c{2a}$. In centimetres and GHz: $f_c=15/a$.
2. **Calculate the helper number** $F=\sqrt{1-(f_c/f)^2}$. It is always less than 1.
3. **Everything else follows from F:**

| | Inside the guide |
|---|---|
| wavelength | $\lambda/F$ (longer) |
| phase velocity | $c/F$ (more than $c$) |
| group velocity | $cF$ (less than $c$) |
| $Z_{TE}$ | $377/F$ |
| $Z_{TM}$ | $377\times F$ |

4. If $f<f_c$ there is no wave. The field only dies away.

## More solved examples

::: try which modes travel?
A guide has $a=2.286$ cm and $b=1.016$ cm. Which modes can travel at 10 GHz?
---
**TE₁₀:** $15/2.286=6.56$ GHz. Below 10: **yes**.

**TE₂₀:** twice as much: 13.1 GHz. No.

**TE₀₁:** $15/1.016=14.8$ GHz. No.

**TE₁₁ and TM₁₁:** $\sqrt{6.56^2+14.8^2}=16.2$ GHz. No.

**Answer.** Only **TE₁₀**. That is how a guide is normally used.
:::

::: try all values at 10 GHz
Use the same guide.
---
**Step 1.** $F=\sqrt{1-(6.56/10)^2}=\sqrt{0.57}=0.755$.

**Step 2.** In air $\lambda=3$ cm. $\lambda_g=3/0.755=\mathbf{3.97\ cm}$.

**Step 3.** $v_p=3\times10^8/0.755=\mathbf{3.97\times10^8\ m/s}$. $v_g=\mathbf{2.26\times10^8\ m/s}$.

**Step 4.** $Z_{TE}=377/0.755=\mathbf{499\ \Omega}$.

**Check.** $v_pv_g=8.99\times10^{16}=c^2$ (nearly). Good.
:::

::: try below cut-off
A guide has a cut-off of 5 GHz. We send 3 GHz. How wide is it, and how quickly does the field die?
---
**Step 1.** $a=15/5=\mathbf{3\ cm}$, and $\lambda_c=2a=6$ cm.

**Step 2.** $\alpha=\dfrac{2\pi}{\lambda_c}\sqrt{1-(f/f_c)^2}=\dfrac{2\pi}6\times0.8=0.838$ Np/cm.

**Step 3.** In dB: $0.838\times8.69=\mathbf{7.3\ dB}$ for each centimetre.

**Use.** This is how a waveguide attenuator works.
:::

::: try a cavity
A box has $a=d=3$ cm (and $b$ is smaller). Find the lowest resonance, TE₁₀₁.
---
**Step 1.** $f=15\sqrt{\left(\dfrac1a\right)^2+\left(\dfrac1d\right)^2}$ GHz, with centimetres.

**Step 2.** $=15\times\dfrac{\sqrt2}3=\mathbf{7.07\ GHz}$.
:::

## Also asked in the exam

**Attenuation comes from** reflections at bad joints and obstacles, currents in the walls, and loss in the dielectric. **TEM waves** have no cut-off (zero), but a hollow guide cannot carry them.

::: exam
$f_c$ and the dominant mode, $v_pv_g=c^2$, the circular TE₁₁ numbers, "TEM cannot exist".
:::

::: mistake
- **TM₁₀ or TM₀₁ in a rectangular guide.** They do not exist.
- **"$v_p>c$ breaks relativity."** Energy moves with $v_g$.
- **Using diameter for $a$** in a circular guide. It is the radius.
:::

::: summary
- No TEM. TE: $E_z=0$. TM: $H_z=0$.
- $f_c=\frac c2\sqrt{(m/a)^2+(n/b)^2}$; TE₁₀: $c/2a$.
- High-pass filter. $F=\sqrt{1-(f_c/f)^2}$.
- $\lambda_g=\lambda/F$, $v_p=c/F$, $v_g=cF$.
- $Z_{TE}=377/F$, $Z_{TM}=377F$.
- Circular: TE₁₁, $k_c=1.841/a$.
:::
