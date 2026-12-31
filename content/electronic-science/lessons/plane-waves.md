## The story

::: story The Mexican wave
In a stadium people stand up and sit down one after another, and a wave runs round the ground. Nobody left his seat. Only the **movement** travelled.

An electromagnetic wave is like this. At each place E grows and falls, H grows and falls, and the pattern runs forward at the speed of light. When the wave enters the sea or a sheet of metal, it is like a crowd that becomes tired: each person stands a little less high than the one before, and soon the wave is gone. That is why a submarine cannot use Wi-Fi, and why there is no signal in a lift.
:::

## A uniform plane wave

::: define Uniform plane wave
Definition: A uniform plane wave is an electromagnetic wave whose electric and magnetic fields have the same value and phase everywhere on a plane at right angles to the direction of travel.
Explanation: $\vec E\perp\vec H\perp$ direction (**TEM**). $\dfrac EH=\eta=\sqrt{\dfrac\mu\varepsilon}$, in free space 377 Ω. $v=\dfrac c{\sqrt{\mu_r\varepsilon_r}}$.
Simple example: Wide, straight sea waves far from the shore.
Scientific example: $\varepsilon_r=4$: $v=1.5\times10^8$ m/s, $\eta=188.5$ Ω, wavelength half.
:::

- E, H and the direction of travel are all **perpendicular** to each other (**TEM**).
- $\vec E\times\vec H$ points in the direction of travel.
- In a lossless medium E and H are **in phase**.
- E and H have a fixed ratio: the **intrinsic impedance**

$$\eta=\frac EH=\sqrt{\frac\mu\varepsilon}\qquad\eta_0=120\pi=377\ \Omega\qquad\eta=\frac{377}{\sqrt{\varepsilon_r}}\ (\mu_r=1)$$

{{fig:em-wave}}

A wave moving in +z: $E=E_0\cos(\omega t-\beta z)$. If the sign is plus, $(\omega t+\beta z)$, it moves in −z.

$$\beta=\frac{2\pi}\lambda=\frac\omega v=\omega\sqrt{\mu\varepsilon}\qquad v=\frac\omega\beta=f\lambda$$

::: example read a wave
**Question.** $E=50\cos(6\pi\times10^8t-4\pi z)$ V/m. Find the frequency, wavelength, speed and $\varepsilon_r$.

**Step 1.** $\omega=6\pi\times10^8$, so $f=\mathbf{300\ MHz}$.

**Step 2.** $\beta=4\pi$, so $\lambda=2\pi/4\pi=\mathbf{0.5\ m}$.

**Step 3.** $v=f\lambda=\mathbf{1.5\times10^8\ m/s}$.

**Step 4.** $v=c/2$, so $\sqrt{\varepsilon_r}=2$ and $\varepsilon_r=\mathbf4$.
:::

## Waves with loss

$$\gamma=\alpha+j\beta=\sqrt{j\omega\mu(\sigma+j\omega\varepsilon)}\qquad E=E_0e^{-\alpha z}\cos(\omega t-\beta z)$$

- $\alpha$ (Np/m): **attenuation constant**; how fast it dies. 1 Np = 8.686 dB.
- $\beta$ (rad/m): **phase constant**.

| | Lossless | Good dielectric | Good conductor |
|---|---|---|---|
| Test | $\sigma=0$ | $\sigma\ll\omega\varepsilon$ | $\sigma\gg\omega\varepsilon$ |
| $\alpha$ | 0 | $\dfrac\sigma2\sqrt{\dfrac\mu\varepsilon}$ | $\sqrt{\pi f\mu\sigma}$ |
| $\beta$ | $\omega\sqrt{\mu\varepsilon}$ | $\approx\omega\sqrt{\mu\varepsilon}$ | $\sqrt{\pi f\mu\sigma}$ |
| $\eta$ | $\sqrt{\mu/\varepsilon}$, real | almost real | $\sqrt{\dfrac{\omega\mu}\sigma}\angle45°$ |

In a good conductor $\alpha=\beta$ and **E leads H by 45°**.

The general formula: $\beta=\omega\sqrt{\dfrac{\mu\varepsilon}2\left[\sqrt{1+\left(\dfrac\sigma{\omega\varepsilon}\right)^2}+1\right]}$; for $\alpha$ use $-1$ in place of $+1$.

## Skin depth

::: define Skin depth
Definition: The skin depth is the distance into a conductor at which the amplitude of the wave has fallen to 1/e (36.8%) of its value at the surface.
Explanation: $\delta=\dfrac1{\sqrt{\pi f\mu\sigma}}$. High frequency current flows only near the surface: **skin effect**.
Simple example: Sunlight in muddy water: only the top is bright.
Scientific example: Copper: 9.3 mm at 50 Hz, 66 µm at 1 MHz, 2 µm at 1 GHz.
:::

$$\delta=\frac1\alpha=\frac{1}{\sqrt{\pi f\mu\sigma}}$$

It is the depth at which the wave has fallen to **37%** ($1/e$). After $5\delta$ almost nothing is left.

Copper: 50 Hz: 9.3 mm; 1 MHz: 66 µm; 1 GHz: 2.1 µm.

What follows from this:

- At high frequency, current flows only in the **skin** of a wire. AC resistance is larger than DC resistance: $R_s=\dfrac1{\sigma\delta}=\sqrt{\dfrac{\pi f\mu}\sigma}$.
- Hollow or silver-plated conductors are enough. **Litz wire** has many thin insulated strands.
- A thin metal sheet is a good shield.
- Submarines use very low frequency (3 to 30 kHz), because $\delta\propto1/\sqrt f$.

::: example skin depth at another frequency
**Question.** The skin depth is 66 µm at 1 MHz. What is it at 100 MHz?

**Step 1.** *Rule.* $\delta$ goes with $\dfrac1{\sqrt f}$.

**Step 2.** *How much higher is the frequency?* $100\div1=100$ times. Root: 10.

**Step 3.** *So the depth is 10 times smaller.* $\dfrac{66}{10}=\mathbf{6.6\ \mu m}$.
:::

## Reflection at a boundary (straight on)

::: define Reflection coefficient
Definition: The reflection coefficient is the ratio of the amplitude of the reflected wave to that of the incident wave at a boundary.
Explanation: $\Gamma=\dfrac{\eta_2-\eta_1}{\eta_2+\eta_1}$, transmission $T=1+\Gamma=\dfrac{2\eta_2}{\eta_2+\eta_1}$. Reflected **power**: $|\Gamma|^2$.
Simple example: A ball against a curtain, a wooden wall, a stone wall.
Scientific example: Air to a perfect conductor: $\eta_2=0$, $\Gamma=-1$: everything comes back.
:::

$$\Gamma=\frac{\eta_2-\eta_1}{\eta_2+\eta_1}\qquad T=1+\Gamma=\frac{2\eta_2}{\eta_2+\eta_1}$$

For two non-magnetic dielectrics: $\Gamma=\dfrac{\sqrt{\varepsilon_1}-\sqrt{\varepsilon_2}}{\sqrt{\varepsilon_1}+\sqrt{\varepsilon_2}}$. Reflected power $=|\Gamma|^2$. A **perfect conductor**: $\Gamma=-1$, everything returns and a **standing wave** appears.

::: example air to glass
**Question.** Light goes from air to glass with $\varepsilon_r=2.25$. How much power is reflected?

**Step 1.** *Refractive index.* $n=\sqrt{\varepsilon_r}=\sqrt{2.25}=1.5$. Air has 1.

**Step 2.** *Formula.* $\Gamma=\dfrac{n_1-n_2}{n_1+n_2}$.

**Step 3.** *Put in.* $\Gamma=\dfrac{1-1.5}{1+1.5}=\dfrac{-0.5}{2.5}=-0.2$.

**Step 4.** *Power is the square.* $0.2^2=0.04=\mathbf{4\%}$.

**What does it mean?** 4% comes back. That is why you see yourself weakly in a window.
:::

## Two speeds

::: define Phase velocity and group velocity
Definition: The phase velocity is the speed of a point of constant phase of a single frequency. The group velocity is the speed of the envelope of a group of waves, and so of the energy and the information.
Explanation: $v_p=\dfrac\omega\beta$ and $v_g=\dfrac{d\omega}{d\beta}$. If they differ, the medium is **dispersive**.
Simple example: A caterpillar: the waves on its back run faster than the animal.
Scientific example: In a hollow waveguide $v_pv_g=c^2$.
:::

- **Phase velocity** $v_p=\omega/\beta$: speed of a point of constant phase.
- **Group velocity** $v_g=d\omega/d\beta$: speed of energy and information.
- If $v_p$ changes with frequency the medium is **dispersive**, and pulses spread. A good conductor is dispersive.

::: check A wave has $E=5\hat x$ and travels in +z. In which direction is H?
**Idea.** The three directions belong together: $\hat E\times\hat H=\hat k$ (direction of travel).

**Step 1.** $\hat x\times\ ?=\hat z$.

**Step 2.** The circle x → y → z → x gives $\hat x\times\hat y=\hat z$.

[[H points to +y]]

**Step 3.** *Its size in air:* $H=\dfrac E\eta=\dfrac5{377}=13.3$ mA/m.

**Shortcut.** $\hat H=\hat k\times\hat E$. For a wave to **−z**: H points to −y.
:::

## The method, slowly

**Reading $E=E_0\cos(\omega t-\beta z)$**

1. The number before $t$ is $\omega$. Divide by $2\pi$: frequency.
2. The number before $z$ is $\beta$. $2\pi/\beta$: wavelength.
3. $\omega/\beta$: speed. Compare it with $3\times10^8$ to find $\varepsilon_r$.
4. **Minus** sign: the wave goes to $+z$. **Plus** sign: to $-z$.

**What kind of material is it?** Calculate the loss tangent $\dfrac\sigma{\omega\varepsilon}$.

| Loss tangent | Material | Use |
|---|---|---|
| much less than 1 | good dielectric | $\eta=377/\sqrt{\varepsilon_r}$, little loss |
| much more than 1 | good conductor | skin depth $\delta=1/\sqrt{\pi f\mu\sigma}$ |

## More solved examples

::: try radio under water
Sea water: $\sigma=4$ S/m, $\varepsilon_r=81$, $f=1$ MHz. Is it a conductor? How deep does the wave go?
---
**Step 1.** $\omega\varepsilon=2\pi\times10^6\times81\times8.85\times10^{-12}=4.5\times10^{-3}$.

**Step 2.** Loss tangent $=4/0.0045\approx890$. Much more than 1: **good conductor**.

**Step 3.** $\delta=\dfrac1{\sqrt{\pi\times10^6\times4\pi\times10^{-7}\times4}}=\dfrac1{\sqrt{15.8}}=\mathbf{0.25\ m}$.

**Meaning.** After 25 cm only 37% is left. This is why submarines need very low frequencies.
:::

::: try how much is left?
A wave goes three skin depths into copper. What part of the field is left? How many dB is that?
---
**Step 1.** *The field falls as* $e^{-x/\delta}$. Here $\dfrac x\delta=3$.

**Step 2.** $e^{-3}=0.05$: **5%** of the field.

**Step 3.** *In decibels.* $20\log0.05=\mathbf{-26\ dB}$.

**Shortcut.** One skin depth = 8.7 dB. So three = 26 dB.
:::

::: try air to a dielectric
A wave falls straight on a material with $\varepsilon_r=4$. Find Γ, the reflected power, and the standing wave ratio in air.
---
**Step 1.** $\eta_1=377$, $\eta_2=377/2=188.5$.

**Step 2.** $\Gamma=\dfrac{188.5-377}{188.5+377}=\mathbf{-\dfrac13}$.

**Step 3.** Power: $(1/3)^2=\mathbf{11.1\%}$ comes back, 88.9% goes in.

**Step 4.** $S=\dfrac{1+1/3}{1-1/3}=\mathbf2$.
:::

## Also asked in the exam

**Loss tangent:** $\tan\delta=\dfrac{\sigma}{\omega\varepsilon}$, so $\sigma=\omega\varepsilon\tan\delta$.

**Impedance of any medium:** $\eta=\sqrt{\dfrac{j\omega\mu}{\sigma+j\omega\varepsilon}}$.

**Power of an elliptically polarised wave:** $P=\dfrac{E_1^2+E_2^2}{2\eta}$. The phase between the two parts does not matter. For 1 and 2 V/m in air: 6.63 mW/m².

**Brewster angle:** $\sin\theta_B=\sqrt{\dfrac{\varepsilon_2/\varepsilon_1}{1+\varepsilon_2/\varepsilon_1}}$, the same as $\tan\theta_B=\sqrt{\varepsilon_2/\varepsilon_1}$.

A **perfect dielectric** is lossless, isotropic and homogeneous.

**The electromagnetic spectrum, long waves to short waves:** radio → microwave → infrared → visible (red to violet, 700 to 400 nm) → ultraviolet → X-rays → gamma rays. Frequency and photon energy rise in the same order.

**Helmholtz equation:** the wave equation for one frequency, $\nabla^2\vec E+k^2\vec E=0$.

::: exam
Free-space impedance, skin depth and its $1/\sqrt f$ rule, matching $\beta$ for each medium, conductor or dielectric test.
:::

::: shortcut
- **ε_r = 4 → speed ½, wavelength ½, η ½. ε_r = 9 → ⅓.** Take the root.
- **Read the wave:** $\cos(\omega t-\beta z)$ goes to +z, $\cos(\omega t+\beta z)$ to −z. $v=\dfrac\omega\beta$.
- **Skin depth:** f ×100 → δ ÷10.
- **After 5δ practically nothing is left** (0.7%).
:::

::: mistake
- **Skin depth grows with frequency.** It shrinks.
- **Using 377 Ω in glass.** Divide by $\sqrt{\varepsilon_r}$.
- **Mixing up $\alpha$ and $\beta$.** $\alpha$ kills, $\beta$ turns the phase.
:::

::: summary
- E ⊥ H ⊥ direction; $\eta_0=377$ Ω; $\eta=377/\sqrt{\varepsilon_r}$.
- $\beta=2\pi/\lambda=\omega\sqrt{\mu\varepsilon}$, $v=c/\sqrt{\varepsilon_r}$.
- Good conductor: $\alpha=\beta=\sqrt{\pi f\mu\sigma}$, 45°.
- $\delta=1/\sqrt{\pi f\mu\sigma}$: 37%.
- $\Gamma=(\eta_2-\eta_1)/(\eta_2+\eta_1)$.
:::
