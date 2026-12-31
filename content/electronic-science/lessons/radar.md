## The story

::: story The bat's shout
A bat flies in a completely dark cave and never hits the wall. It shouts, and listens to the **echo**. A quick echo means that the wall is near. A late echo means it is far. If the echo has a higher note, the insect is coming closer.

**Radar** does the same with radio waves: **RA**dio **D**etection **A**nd **R**anging. In 1940 it told Britain about enemy aircraft 100 km away, in darkness and fog. Today it guides planes, warns of cyclones, catches fast drivers and parks cars. It answers four questions: *is something there, how far, in which direction, and how fast?*
:::

## Range

::: define Radar
Definition: Radar (radio detection and ranging) is a system that detects objects and measures their distance and speed by means of reflected radio waves.
Explanation: $R=\dfrac{ct}2$. **Range resolution** $\dfrac{c\tau}2$. **Unambiguous range** $\dfrac c{2\,PRF}$.
Simple example: A bat in the night.
Scientific example: Echo after 100 µs: 15 km. PRF 1 kHz: up to 150 km without mistake.
:::

The pulse travels to the target **and back**:

$$R=\frac{ct}2$$

**1 µs = 150 m.** (12.36 µs for one nautical mile, 1.852 km.)

::: example an echo
**Question.** An echo comes back after 200 µs. How far is the target?

**Step 1.** *Formula.* $R=\dfrac{ct}2$. Half, because the wave goes there **and** back.

**Step 2.** *Units first.* 200 µs = $200\times10^{-6}$ s.

**Step 3.** *Put in.* $R=\dfrac{3\times10^8\times200\times10^{-6}}2=30000$ m.

**Step 4.** *Change m into km.* $\mathbf{30\ km}$.

**Remember.** 1 µs = 150 m. So $200\times150=30000$ m, at once.
:::

## Pulse radar numbers

- $\tau$: pulse width. **PRF**: pulses per second. $T=1/PRF$.
- **Duty cycle** $=\tau\times PRF$. $P_{av}=P_{peak}\times\text{duty}$.
- **Maximum unambiguous range:** the echo must return before the next pulse.

$$R_{un}=\frac{c}{2\,PRF}$$

- **Range resolution** (smallest distance between two targets that can be separated) $=\dfrac{c\tau}2$. The same distance is about the **blind range** near the radar.
- **Pulse compression** (chirp): long pulse for energy, but good resolution.

{{fig:radar-pulse}}

::: example pulse radar
**Question.** Peak power 500 kW, pulse 2 µs, PRF 500 Hz. Find the average power, unambiguous range and resolution.

**Step 1.** Duty $=2\times10^{-6}\times500=0.001$. $P_{av}=\mathbf{500\ W}$.

**Step 2.** $R_{un}=\dfrac{3\times10^8}{1000}=\mathbf{300\ km}$.

**Step 3.** Resolution $=150\times2=\mathbf{300\ m}$.
:::

## The radar range equation

::: define Radar range equation
Definition: The radar range equation gives the greatest distance at which a target can be detected.
Explanation: $R_{max}=\left[\dfrac{P_tG^2\lambda^2\sigma}{(4\pi)^3P_{min}}\right]^{1/4}$. $\sigma$ is the **radar cross-section**.
Simple example: The light goes there and comes back, and becomes weaker both times: hence the fourth root.
Scientific example: 16 times the power: only 2 times the range.
:::

$$P_r=\frac{P_tG^2\lambda^2\sigma}{(4\pi)^3R^4}\qquad R_{max}=\left[\frac{P_tG^2\lambda^2\sigma}{(4\pi)^3S_{min}}\right]^{1/4}$$

$\sigma$ is the **radar cross section**: how large the target *looks*. $S_{min}$ is the weakest signal that can be detected.

**The fourth root is the important part.** The wave spreads twice, going and returning ($R^2\times R^2$).

- To **double the range**, power must be **16 times**.
- Doubling the antenna diameter (at fixed λ) makes G 4 times, $G^2$ 16 times: range **doubles**.

::: example more power
**Question.** The power of a radar is increased 3 times. By what factor does the range grow?

**Step 1.** *Rule.* Range goes with the **fourth root** of the power.

**Step 2.** *Root of 3.* $\sqrt3=1.732$.

**Step 3.** *Root again.* $\sqrt{1.732}=\mathbf{1.32}$.

**What does it mean?** Three times the power gives only 32% more range.
:::

**Stealth aircraft** have shapes and coatings that make $\sigma$ very small.

## Block diagram

Trigger → **modulator** → transmitter (**magnetron** or klystron) → **duplexer** → antenna. Echo → duplexer → low noise amplifier → mixer (with local oscillator) → IF amplifier → detector → video amplifier → display.

**Duplexer:** one antenna for both jobs. It uses **TR** and **ATR** switches (gas tubes) and protects the receiver while the transmitter is on.

**Displays:** **A-scope** (distance only), **PPI** (map seen from above, with a turning line), B-scope, RHI (height).

## Doppler radar

::: define Doppler effect
Definition: The Doppler effect is the change of the observed frequency of a wave because source and observer move relative to each other.
Explanation: For radar $f_d=\dfrac{2v_r}\lambda$ (factor 2: there and back). **Blind speed** $\dfrac{n\lambda\,PRF}2$.
Simple example: The horn of a passing train.
Scientific example: 30 m/s at 10 GHz: 2 kHz.
:::

If the target moves towards the radar with speed $v_r$, the frequency rises:

$$f_d=\frac{2v_r}\lambda=\frac{2v_rf}c$$

Use only the part of the speed along the line of sight: $v\cos\theta$.

- **CW radar:** continuous wave; measures **speed** but not distance (police radar).
- **FM-CW:** changing frequency; measures distance too (**altimeter**).
- **MTI** (moving target indicator): removes echoes that do not move (hills, buildings: **clutter**) with a **delay line canceller**.
- **Blind speed:** the Doppler shift equals a multiple of the PRF, so the moving target looks still: $v_b=\dfrac{n\lambda\,PRF}2$. Changing the PRF (staggering) solves it.

::: example speeding car
**Question.** A 10 GHz radar sees a car coming at 30 m/s. Find the Doppler shift.

**Step 1.** *Wavelength.* $\lambda=\dfrac{3\times10^8}{10\times10^9}=0.03$ m.

**Step 2.** *Formula.* $f_d=\dfrac{2v}\lambda$.

**Step 3.** *Put in.* $f_d=\dfrac{2\times30}{0.03}=2000$ Hz $=\mathbf{2\ kHz}$.
:::

**Tracking radar:** lobe switching, conical scan, **monopulse** (one pulse is enough).

**Bands:** L for long range air watch, S for airports, X for ships and fire control, Ka and 77 GHz for cars. Weather radar: S and C.

::: check Why does a police radar not show how far your car is?
**Idea.** Distance needs a **time**: $R=\dfrac{ct}2$. For this the wave needs a mark, such as the start of a pulse.

**Step 1.** A police radar sends a continuous wave (**CW**). It has no mark.

**Step 2.** But the frequency is changed by the speed: $f_d=\dfrac{2v}\lambda$.

**Answer.** It can measure only the **speed**.

**Remember.** Pulse radar: distance. CW: speed. FM-CW: both (altimeter). MTI and pulse Doppler: moving targets among fixed ones.
:::

## Also asked in the exam

**Bands (GHz):** L 1-2, S 2-4, C 4-8, X 8-12, Ku 12-18.

**Smallest signal:** $P_{min}=kTB(F-1)$. **Doppler shift:** $f_d=2v/\lambda$. To measure it without confusion: PRF at least $2f_d$.

**How often must a Doppler radar send?** The Doppler shift is sampled by the pulses. So the sampling theorem holds: $PRF\ge2f_d$, with $f_d=\dfrac{2v}\lambda$. *Example:* 10 GHz (λ = 3 cm), wind of 60 m/s: $f_d=4$ kHz, so PRF at least 8 kHz.

**Bandwidth of a radar receiver.** Noise is $kTB$, so noise forces us to keep the band **narrow**. But a short pulse needs a wide band. The usual compromise is $B\approx\dfrac1\tau$. *Example:* a pulse of 1 µs needs about 1 MHz.

::: exam
$R=ct/2$, fourth-power law, unambiguous range, duty cycle, and what the duplexer and MTI do.
:::

::: shortcut
- **1 µs of echo time = 150 m.** 200 µs: 30 km.
- **Pulse of 1 µs → resolution 150 m.**
- **Range ×2 needs power ×16.**
- **Doppler at 10 GHz:** 67 Hz for each m/s.
:::

::: mistake
- **Forgetting the 2.** The wave goes and returns.
- **"Double the power, double the range."** Only 1.19 times.
- **Higher PRF for longer range.** Higher PRF makes the unambiguous range shorter.
:::

::: summary
- $R=ct/2$: 150 m per µs.
- $R_{un}=c/2PRF$; resolution $c\tau/2$; $P_{av}=P\tau PRF$.
- $R_{max}\propto P_t^{1/4}$.
- $f_d=2v/\lambda$; blind speed $n\lambda PRF/2$.
- Duplexer: one antenna. MTI: removes clutter. PPI: map.
:::
