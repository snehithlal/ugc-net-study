## The story

::: story One perfect filter
In 1918 Edwin Armstrong had a problem. Every radio station has its own frequency. To hear one and block its neighbours, a receiver needed several sharp filters, and all of them had to be moved together each time you turned the dial. It was like changing the shape of a door for each guest.

His idea was brilliant: **do not move the filter, move the station.** Shift whichever station you want to one fixed frequency, and build only one excellent filter there. Turn the dial and only one small oscillator changes. This is the **superheterodyne** receiver. Your radio, TV, phone, radar and satellite dish still use his idea.
:::

## Block diagram

::: define Superheterodyne receiver
Definition: A superheterodyne receiver is a receiver that converts every incoming signal to one fixed intermediate frequency by mixing it with a local oscillator, and amplifies it there.
Explanation: $f_{IF}=f_{LO}-f_s$. IF: AM 455 kHz, FM 10.7 MHz.
Simple example: Money of all countries is changed into rupees, then one cash box is enough.
Scientific example: Station 1000 kHz: oscillator at 1455 kHz.
:::

{{fig:superhet}}

1. **Antenna and RF amplifier:** picks the station roughly, improves noise, and rejects the **image**.
2. **Local oscillator (LO):** makes $f_{LO}=f_s+f_{IF}$.
3. **Mixer:** gives sum and difference. The difference is always the **IF**.
4. **IF amplifier:** most of the gain and the **selectivity**. Fixed frequency.
5. **Detector:** recovers the message (envelope detector for AM, discriminator for FM).
6. **Audio amplifier and speaker.**

**AGC** (automatic gain control) keeps the sound at the same level for strong and weak stations.

| | AM | FM |
|---|---|---|
| Band | 535 to 1605 kHz | 88 to 108 MHz |
| **IF** | **455 kHz** | **10.7 MHz** |
| IF bandwidth | 10 kHz | 200 kHz |

FM receivers add a **limiter** (removes changes in size) and **de-emphasis**.

## The image: an unwanted twin

::: define Image frequency
Definition: The image frequency is the unwanted input frequency that gives the same intermediate frequency as the wanted station.
Explanation: $f_{im}=f_s+2f_{IF}$. It must be removed **before** the mixer, by the RF stage.
Simple example: Two people with the same voice on the telephone.
Scientific example: $1000+2\times455=1910$ kHz.
:::

The mixer gives the IF for *two* input frequencies: one below the LO and one above it.

$$f_{image}=f_s+2f_{IF}$$

(for LO above the signal.) After the mixer, the two cannot be separated. So the image must be removed **before** the mixer, by the RF stage.

::: example image frequency
**Question.** A receiver with IF 455 kHz is tuned to 1000 kHz. Find the LO and the image.

**Step 1.** *Local oscillator above the station.* $f_{LO}=1000+455=\mathbf{1455\ kHz}$.

**Step 2.** *Which other signal also gives 455 kHz?* One that lies 455 **above** the oscillator: $1455+455=\mathbf{1910\ kHz}$.

**Check.** $1910-1455=455$ ✓.

**Shortcut.** Image = station + 2 × IF = 1000 + 910.
:::

**Image rejection ratio** of one tuned circuit:

$$\alpha=\sqrt{1+Q^2\rho^2}\qquad\rho=\frac{f_{im}}{f_s}-\frac{f_s}{f_{im}}$$

For two stages, multiply the ratios.

## Choosing the IF

| High IF | Low IF |
|---|---|
| image far away: better image rejection | better selectivity |
| tracking is harder | easier, more stable gain |

A compromise is needed. **Double conversion** uses two IFs: a high first (image) and a low second (selectivity).

**Why is the LO above the signal?** For 535 to 1605 kHz, LO above goes from 990 to 2060 kHz: ratio 2.1. LO below would need 80 to 1150 kHz: ratio 14, which one variable capacitor cannot do.

## The quality of a receiver

::: define Sensitivity, selectivity and fidelity
Definition: Sensitivity is the ability of a receiver to receive weak signals. Selectivity is its ability to separate the wanted signal from neighbouring ones. Fidelity is its ability to reproduce the message without distortion.
Explanation: Sensitivity: RF gain and noise. Selectivity: **IF filter**. Fidelity: the audio stage.
Simple example: Good ears, attention to one voice, and exact repeating.
Scientific example: A narrow IF filter helps selectivity, but it costs fidelity.
:::

- **Sensitivity:** smallest signal that gives a standard output (µV).
- **Selectivity:** rejecting neighbours. Decided by the **IF** stage.
- **Fidelity:** true copy of the sound. Decided by bandwidth and audio stage.
- **Image rejection:** decided by the **RF** stage.

**TRF receiver** (the older type): several tuned RF stages; its bandwidth changes across the band and it is unstable.

::: check You hear one station faintly behind another. Their frequencies are 910 kHz apart. What is the reason?
**Formula.** Image: $f_{im}=f_s+2f_{IF}$

**Step 1.** For AM $f_{IF}=455$ kHz.

**Step 2.** $2\times455=910$ kHz: exactly the distance.

**Answer.** The second station is the **image frequency**.

**What helps?** Better tuned circuits **before** the mixer (RF stage), or a higher IF. A better IF filter does not help, because both stations already have 455 kHz there.
:::

## Also asked in the exam

**An RF stage gives** more gain, better image rejection, better coupling to the antenna, and stops the oscillator from radiating.

**IF too high:** poor selectivity, tracking is difficult. **IF too low:** the image comes nearer, the selectivity can be too sharp and cut the sidebands.

::: exam
Image frequency numericals, which stage gives which quality, order of the blocks, IF values.
:::

::: shortcut
- **Image = station + 2 IF** (oscillator above).
- **Oscillator = station + 455 kHz.**
- **Image rejection:** $\sqrt{1+Q^2\rho^2}$, $\rho=\dfrac{f_{im}}{f_s}-\dfrac{f_s}{f_{im}}$.
- **Several tuned stages multiply** (dB add).
:::

::: mistake
- **Adding the IF only once** for the image. It is $2f_{IF}$.
- **"The IF stage rejects the image."** It cannot; only the RF stage can.
- **Bandwidth of the IF = IF.** They are different things.
:::

::: summary
- All stations are moved to one IF: 455 kHz, 10.7 MHz.
- $f_{LO}=f_s+f_{IF}$; $f_{im}=f_s+2f_{IF}$.
- RF: image. IF: selectivity and gain.
- High IF for image, low IF for selectivity.
- FM adds limiter and de-emphasis.
:::
