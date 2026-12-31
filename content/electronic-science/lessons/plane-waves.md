## The story

::: story The Mexican wave
In a stadium people stand up and sit down one after another, and a wave runs round the ground. Nobody left his seat. Only the **movement** travelled.

An electromagnetic wave is like this. At each place E grows and falls, H grows and falls, and the pattern runs forward at the speed of light. When the wave enters the sea or a sheet of metal, it is like a crowd that becomes tired: each person stands a little less high than the one before, and soon the wave is gone. That is why a submarine cannot use Wi-Fi, and why there is no signal in a lift.
:::

## A uniform plane wave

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

$\delta\propto1/\sqrt f$: $66/\sqrt{100}=\mathbf{6.6\ \mu m}$.
:::

## Reflection at a boundary (straight on)

$$\Gamma=\frac{\eta_2-\eta_1}{\eta_2+\eta_1}\qquad T=1+\Gamma=\frac{2\eta_2}{\eta_2+\eta_1}$$

For two non-magnetic dielectrics: $\Gamma=\dfrac{\sqrt{\varepsilon_1}-\sqrt{\varepsilon_2}}{\sqrt{\varepsilon_1}+\sqrt{\varepsilon_2}}$. Reflected power $=|\Gamma|^2$. A **perfect conductor**: $\Gamma=-1$, everything returns and a **standing wave** appears.

::: example air to glass
**Question.** Light goes from air to glass with $\varepsilon_r=2.25$. How much power is reflected?

$\Gamma=\dfrac{1-1.5}{1+1.5}=-0.2$. $|\Gamma|^2=\mathbf{4\%}$.
:::

## Two speeds

- **Phase velocity** $v_p=\omega/\beta$: speed of a point of constant phase.
- **Group velocity** $v_g=d\omega/d\beta$: speed of energy and information.
- If $v_p$ changes with frequency the medium is **dispersive**, and pulses spread. A good conductor is dispersive.

::: check A wave has $E=5\hat x$ and travels in +z. In which direction is H?
**+y**, because $\hat x\times\hat y=\hat z$.
:::

## Also asked in the exam

**Loss tangent:** $\tan\delta=\dfrac{\sigma}{\omega\varepsilon}$, so $\sigma=\omega\varepsilon\tan\delta$.

**Impedance of any medium:** $\eta=\sqrt{\dfrac{j\omega\mu}{\sigma+j\omega\varepsilon}}$.

**Power of an elliptically polarised wave:** $P=\dfrac{E_1^2+E_2^2}{2\eta}$. The phase between the two parts does not matter. For 1 and 2 V/m in air: 6.63 mW/m².

**Brewster angle:** $\sin\theta_B=\sqrt{\dfrac{\varepsilon_2/\varepsilon_1}{1+\varepsilon_2/\varepsilon_1}}$, the same as $\tan\theta_B=\sqrt{\varepsilon_2/\varepsilon_1}$.

A **perfect dielectric** is lossless, isotropic and homogeneous.

::: exam
Free-space impedance, skin depth and its $1/\sqrt f$ rule, matching $\beta$ for each medium, conductor or dielectric test.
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
