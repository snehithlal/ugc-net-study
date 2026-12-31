## The story

::: story Christmas Eve, 1906
On Christmas Eve 1906, ship operators near the American coast sat with their headphones, listening for the usual dots and dashes. Suddenly they heard a **human voice**, then a violin. Some called their captains; they thought it was magic. It is told that Reginald Fessenden had put his voice on a radio wave by changing its strength: **AM**.

But thunderstorms change the strength too, so AM crackled. In 1933 Edwin Armstrong said: leave the strength alone and change the **frequency**. In his demonstration a glass of water was poured and paper was torn, and listeners heard each sound as if they were in the room. That was **FM**.
:::

## The big idea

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

$$s(t)=A_c[1+m\cos\omega_mt]\cos\omega_ct$$

$m$ is the **modulation index** (0 to 1):

$$m=\frac{A_m}{A_c}=\frac{V_{max}-V_{min}}{V_{max}+V_{min}}$$

If $m>1$ the envelope folds over and the sound is distorted. This is **overmodulation**.

**Spectrum:** carrier at $f_c$, lower sideband at $f_c-f_m$, upper sideband at $f_c+f_m$.

$$BW=2f_m$$

::: example index from a picture
The envelope swings between 15 V and 5 V. $m=(15-5)/(15+5)=\mathbf{0.5}$. The carrier amplitude is the middle, 10 V.
:::

## Power in AM

$$P_t=P_c\left(1+\frac{m^2}{2}\right)$$

The information is only in the sidebands. The useful fraction is

$$\eta=\frac{m^2}{2+m^2}$$

Even at $m=1$ this is only **33.3%**. Two thirds of the power goes into a carrier that says nothing.

For several tones: $m_t=\sqrt{m_1^2+m_2^2+\dots}$.

::: example AM power
$P_c=100$ W, $m=0.6$.

$P_t=100(1+0.36/2)=\mathbf{118\ W}$. Sidebands together have 18 W, so 9 W each.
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
With full modulation, AM sends 1.5 $P_c$. SSB sends one sideband, 0.25 $P_c$. The saving is $1.25/1.5=\mathbf{83.3\%}$.
:::

## Frequency modulation

$$s(t)=A_c\cos(\omega_ct+\beta\sin\omega_mt),\qquad \beta=\frac{\Delta f}{f_m}$$

- $\Delta f$ is the **deviation**: how far the frequency swings. It depends on how **loud** the message is.
- $f_m$ is the message frequency. It sets how **often** it swings.
- The amplitude, and so the **total power, never changes**.

In theory there are endless sidebands. **Carson's rule** gives the practical bandwidth, holding about 98% of the power:

$$BW=2(\Delta f+f_m)=2f_m(\beta+1)$$

- **Narrow band FM** ($\beta\ll1$): $BW\approx2f_m$, like AM.
- **Wide band FM** ($\beta>1$): broadcast uses $\Delta f=75$ kHz.

::: example Carson's rule
$\Delta f=75$ kHz, $f_m=15$ kHz.

$\beta=75/15=5$. $BW=2(75+15)=\mathbf{180\ kHz}$.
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

## Also asked in the exam

**Costas loop:** gets the carrier back from a DSB-SC signal with two product detectors, 90° apart.

**Narrow or wide?** Narrowband FM: β much less than 1. Wideband: β more than 1. The change is taken at **β = 0.471**, where FM becomes better than AM in noise.

**Powers:** one sideband $P_c\frac{m^2}{4}$ (SSB), two $P_c\frac{m^2}{2}$ (DSB-SC), VSB: one sideband and a small part of the other. Two messages: $m=\sqrt{m_1^2+m_2^2}$.

**Bandwidth, large to small:** FM, DSB, VSB, SSB. **Linear modulation:** AM, DSB, SSB, VSB. **Not linear:** FM, PM.

**Diode detector:** $\dfrac{1}{f_c}\ll RC\le\dfrac{\sqrt{1-m^2}}{m\,\omega_m}$.

**Indirect FM transmitter:** crystal oscillator, phase modulator, frequency multiplier, power amplifier, antenna.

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
