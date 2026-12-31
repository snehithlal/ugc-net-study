## The story

::: story Christmas Eve, 1906
On Christmas Eve 1906, ship operators near the American coast sat with their headphones, listening for the usual dots and dashes. Suddenly they heard a **human voice**, then a violin. Some called their captains; they thought it was magic. It is told that Reginald Fessenden had put his voice on a radio wave by changing its strength: **AM**.

But thunderstorms change the strength too, so AM crackled. In 1933 Edwin Armstrong said: leave the strength alone and change the **frequency**. In his demonstration a glass of water was poured and paper was torn, and listeners heard each sound as if they were in the room. That was **FM**.
:::

## The big idea

::: define Modulation
Definition: Modulation is the process of varying a property (amplitude, frequency or phase) of a high frequency carrier in step with the message signal.
Explanation: Reasons: practical **antenna size** ($\dfrac\lambda4$), many stations side by side (multiplexing), less noise, longer range.
Simple example: A letter alone does not fly; the pigeon carries it.
Scientific example: For 3 kHz an antenna of $\dfrac\lambda4$ would be 25 km long; for 100 MHz it is 75 cm.
:::

::: idea
Your voice cannot travel far as a radio wave by itself. So we load it on a fast wave called the **carrier**, like putting a letter on a train.

In **AM** the voice changes the carrier's **height**. In **FM** it changes how **tightly packed** the waves are.
:::

::: recall why modulate at all?
- **Antenna size:** a useful antenna is about $\lambda/4$. At 3 kHz that is 25 km. At 100 MHz it is 75 cm.
- **Sharing:** each station uses its own carrier frequency.
- **Range and noise:** some methods survive noise better.
:::

{{fig:am-fm-waves}}

## Amplitude modulation

::: define Amplitude modulation
Definition: Amplitude modulation (AM) is the modulation in which the amplitude of the carrier varies in proportion to the instantaneous value of the message, while its frequency and phase stay constant.
Explanation: $s(t)=A_c(1+m\cos\omega_mt)\cos\omega_ct$. $m=\dfrac{A_m}{A_c}$. Bandwidth $2f_m$. $P_t=P_c\left(1+\dfrac{m^2}2\right)$.
Simple example: The loudness of a tone changes, not its height.
Scientific example: $m=1$: only one third of the power is in the sidebands (33.3%).
:::

$$s(t)=A_c[1+m\cos\omega_mt]\cos\omega_ct$$

$m$ is the **modulation index** (0 to 1):

$$m=\frac{A_m}{A_c}=\frac{V_{max}-V_{min}}{V_{max}+V_{min}}$$

If $m>1$ the envelope folds over and the sound is distorted. This is **overmodulation**.

**Spectrum:** carrier at $f_c$, lower sideband at $f_c-f_m$, upper sideband at $f_c+f_m$.

$$BW=2f_m$$

::: example index from a picture
**Question.** The envelope of an AM wave swings between 15 V and 5 V. Find m and the carrier.

**Step 1.** *Formula.* $m=\dfrac{V_{max}-V_{min}}{V_{max}+V_{min}}$.

**Step 2.** *Put in.* $m=\dfrac{15-5}{15+5}=\dfrac{10}{20}=\mathbf{0.5}$.

**Step 3.** *The carrier is the middle.* $\dfrac{15+5}2=\mathbf{10\ V}$.
:::

## Power in AM

$$P_t=P_c\left(1+\frac{m^2}{2}\right)$$

The information is only in the sidebands. The useful fraction is

$$\eta=\frac{m^2}{2+m^2}$$

Even at $m=1$ this is only **33.3%**. Two thirds of the power goes into a carrier that says nothing.

For several tones: $m_t=\sqrt{m_1^2+m_2^2+\dots}$.

::: example AM power
**Question.** $P_c=100$ W, $m=0.6$. Find the total power and the power of each sideband.

**Step 1.** *Formula.* $P_t=P_c\left(1+\dfrac{m^2}2\right)$.

**Step 2.** *Square of m.* $0.6^2=0.36$, and half of it is 0.18.

**Step 3.** *Put in.* $P_t=100\times1.18=\mathbf{118\ W}$.

**Step 4.** *Sidebands.* $118-100=18$ W, so **9 W** each.
:::

## The AM family

| Type | Sends | Bandwidth | Note |
|---|---|---|---|
| AM (DSB-FC) | carrier + 2 sidebands | $2f_m$ | cheap envelope detector |
| DSB-SC | 2 sidebands | $2f_m$ | made by a **balanced (product) modulator** |
| SSB | 1 sideband | $f_m$ | least power and bandwidth |
| VSB | 1 sideband + a trace of the other | a little over $f_m$ | analog TV picture |

DSB-SC and SSB need **coherent detection**: the receiver must recreate the carrier in the right phase.

::: example SSB power saving
**Question.** How much power does SSB save, compared with AM at $m=1$?

**Step 1.** *AM sends* carrier + two sidebands: $1+0.25+0.25=1.5\,P_c$.

**Step 2.** *SSB sends* only one sideband: $0.25\,P_c$.

**Step 3.** *Saved.* $1.5-0.25=1.25\,P_c$.

**Step 4.** *In per cent.* $\dfrac{1.25}{1.5}\times100=\mathbf{83.3\%}$.
:::

## Frequency modulation

::: define Frequency modulation
Definition: Frequency modulation (FM) is the modulation in which the frequency of the carrier varies in proportion to the instantaneous value of the message, while its amplitude stays constant.
Explanation: $\beta=\dfrac{\Delta f}{f_m}$. **Carson's rule:** $BW=2(\Delta f+f_m)$. The power does not depend on β.
Simple example: A singer whose tone goes up and down, equally loud.
Scientific example: 75 kHz deviation, 15 kHz message: β = 5, 180 kHz. Noise changes mostly the amplitude, so FM is clearer.
:::

$$s(t)=A_c\cos(\omega_ct+\beta\sin\omega_mt),\qquad \beta=\frac{\Delta f}{f_m}$$

- $\Delta f$ is the **deviation**: how far the frequency swings. It depends on how **loud** the message is.
- $f_m$ is the message frequency. It sets how **often** it swings.
- The amplitude, and so the **total power, never changes**.

In theory there are endless sidebands. **Carson's rule** gives the practical bandwidth, holding about 98% of the power:

$$BW=2(\Delta f+f_m)=2f_m(\beta+1)$$

- **Narrow band FM** ($\beta\ll1$): $BW\approx2f_m$, like AM.
- **Wide band FM** ($\beta>1$): broadcast uses $\Delta f=75$ kHz.

::: example Carson's rule
**Question.** FM with $\Delta f=75$ kHz and $f_m=15$ kHz. Find β and the bandwidth.

**Step 1.** *Index.* $\beta=\dfrac{\Delta f}{f_m}=\dfrac{75}{15}=\mathbf5$.

**Step 2.** *Carson's rule.* $BW=2(\Delta f+f_m)$.

**Step 3.** *Put in.* $BW=2\times(75+15)=\mathbf{180\ kHz}$.
:::

## FM and PM

In **PM** the phase follows the message; in **FM** the frequency does. Frequency is the rate of change of phase, so:

- FM = integrate the message, then phase modulate. (**Armstrong's** method.)
- PM = differentiate the message, then frequency modulate.

If $f_m$ doubles with the same loudness: in FM $\beta$ **halves**; in PM the index **stays the same**.

## Generating and detecting FM

**Making it:** varactor or reactance modulator (direct); Armstrong (indirect, very stable carrier).

**Detecting it:** slope detector, **Foster-Seeley**, **ratio detector**, **PLL**.

- A **limiter** removes amplitude noise before a Foster-Seeley detector. The ratio detector has limiting built in, so it needs none.
- **Pre-emphasis** boosts high notes before sending. **De-emphasis** cuts them back at the receiver, along with the noise.
- **Capture effect:** an FM receiver locks on to the stronger of two stations.

## What the papers keep asking

This is the most asked topic of Unit 8. Nearly all questions are one of these five:

1. **Power of an AM wave.** $P_t=P_c(1+m^2/2)$. Two tones: $m^2=m_1^2+m_2^2$.
2. **Read the numbers out of a formula** such as $A\cos[\omega_ct+\beta\sin\omega_mt]$.
3. **Bandwidth.** AM and DSB: $2f_m$. SSB: $f_m$. VSB: a little more than $f_m$. FM: $2(\Delta f+f_m)$.
4. **Match** the kind of modulation with its formula, its sidebands or its receiver.
5. **Order of the blocks** in an FM transmitter.

**Reading an FM or PM formula**, slowly: the number in front of $\sin$ is the **largest phase deviation** β in radians. Multiply it by $f_m$ and you have the **frequency deviation** Δf. In frequency, FM and PM look the same for one tone; only the message tells which one it is.

## More solved examples

::: try power with two tones
A carrier of 5 kW is modulated by two tones with m = 0.6 and m = 0.8. Find the total power and the efficiency.
---
**Step 1.** Add the squares: $m^2=0.36+0.64=1$. So m = 1.

**Step 2.** $P_t=5(1+\frac12)=\mathbf{7.5\ kW}$.

**Step 3.** Sidebands: 2.5 kW. Efficiency $=2.5/7.5=\mathbf{33.3\%}$. This is the best that normal AM can do.

**Trap.** Do not add 0.6 + 0.8 = 1.4. Always add the **squares**.
:::

::: try find m from two powers
A transmitter gives 8 kW without modulation and 9 kW with it. Find m.
---
**Step 1.** *Formula.* $P_t=P_c\left(1+\dfrac{m^2}2\right)$. Without modulation we see $P_c=8$ kW.

**Step 2.** *Divide by $P_c$.* $1+\dfrac{m^2}2=\dfrac98=1.125$.

**Step 3.** *Take 1 away.* $\dfrac{m^2}2=0.125$, so $m^2=0.25$.

**Step 4.** *Root.* $m=\mathbf{0.5}$.

**Shortcut.** Factor 1.125 ↔ m = 0.5. Factor 1.5 ↔ m = 1.
:::

::: try read an FM wave
$x(t)=20\cos[2\pi10^8t+4\sin(2\pi\,5000t)]$ V across 50 Ω. Find the carrier, β, Δf, the bandwidth and the power.
---
**Step 1.** Carrier: $\mathbf{100\ MHz}$. Message: 5 kHz.

**Step 2.** Number before the sine: $\beta=\mathbf{4}$ rad.

**Step 3.** $\Delta f=\beta f_m=4\times5=\mathbf{20\ kHz}$.

**Step 4.** Carson: $2(20+5)=\mathbf{50\ kHz}$.

**Step 5.** The size of an FM wave never changes, so the power is that of the carrier alone: $\dfrac{20^2}{2\times50}=\mathbf{4\ W}$.
:::

::: try sidebands from three cosines
$x(t)=2\cos(2\pi\,990\,t)+10\cos(2\pi\,1000\,t)+2\cos(2\pi\,1010\,t)$, with $t$ in ms. Find the message frequency, m, and the ratio of sideband power to carrier power.
---
**Step 1.** Frequencies are 990, 1000 and 1010 kHz. The distance is $f_m=\mathbf{10\ kHz}$.

**Step 2.** Each sideband has the size $\dfrac{mA_c}2$. So $\dfrac{m\times10}2=2$ and $m=\mathbf{0.4}$.

**Step 3.** Power goes with the square: $\dfrac{2^2+2^2}{10^2}=\mathbf{0.08}$. Check: $m^2/2=0.08$.
:::

::: try the time constant of a diode detector
AM with a carrier of 1 MHz, a message of 2 kHz and m = 0.6. Between which limits must RC lie?
---
**Step 1.** RC must be much longer than one carrier cycle: 1 µs.

**Step 2.** It must be short enough to follow the message: $RC\le\dfrac{\sqrt{1-m^2}}{m\,\omega_m}=\dfrac{0.8}{0.6\times2\pi\times2000}=\mathbf{106\ \mu s}$.

**Answer.** Between about 1 µs and 106 µs, for example 50 µs. Too long gives **diagonal clipping**.
:::

::: try the order of blocks
Put in order for the indirect (Armstrong) method: frequency multiplier, integrator, message, power amplifier and antenna, phase modulator with a crystal oscillator.
---
**Think.** We want FM but have only a phase modulator. If we **integrate** the message first, PM becomes FM. The deviation is still small, so we **multiply** the frequency. The power comes last.

**Answer.** Message → integrator → phase modulator → frequency multiplier → power amplifier → antenna.
:::

## Also asked in the exam

**Costas loop:** gets the carrier back from a DSB-SC signal with two product detectors, 90° apart.

**Narrow or wide?** Narrowband FM: β much less than 1. Wideband: β more than 1. The change is taken at **β = 0.471**, where FM becomes better than AM in noise.

**Powers:** one sideband $P_c\frac{m^2}{4}$ (SSB), two $P_c\frac{m^2}{2}$ (DSB-SC), VSB: one sideband and a small part of the other. Two messages: $m=\sqrt{m_1^2+m_2^2}$.

**Bandwidth, large to small:** FM, DSB, VSB, SSB. **Linear modulation:** AM, DSB, SSB, VSB. **Not linear:** FM, PM.

**Diode detector:** $\dfrac{1}{f_c}\ll RC\le\dfrac{\sqrt{1-m^2}}{m\,\omega_m}$.

**Indirect FM transmitter:** crystal oscillator, phase modulator, frequency multiplier, power amplifier, antenna.

::: shortcut
- **m = 1:** total 1.5 $P_c$. m = 0.5: 1.125 $P_c$.
- **m from the scope:** $\dfrac{V_{max}-V_{min}}{V_{max}+V_{min}}$.
- **Several tones:** $m=\sqrt{m_1^2+m_2^2}$. 0.3 and 0.4: 0.5.
- **SSB saves 83.3%** at m = 1. DSB-SC saves 66.7%.
- **Frequency multiplier ×n:** Δf ×n, β ×n. **Mixer:** only $f_c$ changes.
:::

::: mistake
- **"FM power rises with modulation."** It is constant. AM power rises.
- **Using $2\Delta f$ as the bandwidth.** Add $f_m$ first.
- **Forgetting the square and the half** in $1+m^2/2$.
- **"Louder message, more AM bandwidth."** AM bandwidth depends only on $f_m$.
- **Adding indices directly.** Use the square root of the sum of squares.
:::

::: summary
- AM: $BW=2f_m$, $P_t=P_c(1+m^2/2)$, best efficiency 33.3%.
- SSB needs $f_m$; DSB-SC comes from a product modulator.
- FM: $\beta=\Delta f/f_m$, $BW=2(\Delta f+f_m)$, constant power.
- Ratio detector needs no limiter.
- FM resists noise better but uses more bandwidth.
:::
