## The story

::: story One party, many conversations
Many pairs want to talk in the same room. How can they do it without disturbing each other?

- Every pair takes a **different corner**: that is frequency division (**FDMA**).
- All sit together, and each speaks for a **few seconds in turn**: time division (**TDMA**).
- All speak at once, but each pair in a **different language**. You follow Malayalam and everything else is only a murmur: code division (**CDMA**).

Your phone company has just one room, the air, and has used all three: 1G corners, 2G turns, 3G languages. 4G and 5G use thousands of very small corners, shared out anew every millisecond.
:::

## Multiplexing: many signals, one path

::: define Multiplexing
Definition: Multiplexing is the simultaneous transmission of several signals over one common channel.
Explanation: **FDM:** different frequencies, with guard bands. **TDM:** different time slots, with synchronisation. **CDM:** different codes.
Simple example: Several lanes, taking turns, or several languages in one room.
Scientific example: E1: 32 slots × 64 kbit/s = 2.048 Mbit/s. T1: $(24\times8+1)\times8000=1.544$ Mbit/s.
:::

{{fig:fdm-tdm}}

**FDM**

- Each signal has its own frequency band **all the time**.
- **Guard bands** separate neighbours.
- Analog. Radio, cable TV. Problem: crosstalk through nonlinearity.
- With SSB: 12 voice channels × 4 kHz = 48 kHz: one **group** (60 to 108 kHz).

**TDM**

- Each signal has the whole band, but in its own **time slot**.
- Needs **synchronisation** (framing bits).
- Digital, simple, no crosstalk from nonlinearity.
- **Synchronous:** fixed slots, even when idle. **Statistical:** slots only on demand, with an address.

**WDM:** FDM for light: many colours in one fibre.

## Numbers for digital telephony

Voice: 8000 samples/s × 8 bits = 64 kbit/s (**DS0**). A frame lasts $1/8000=125$ µs.

| | **T1** (USA, Japan) | **E1** (India, Europe) |
|---|---|---|
| Slots | 24 | 32 (30 voice + 2) |
| Bits per frame | $24\times8+1=193$ | $32\times8=256$ |
| Rate | **1.544 Mbit/s** | **2.048 Mbit/s** |

**Higher levels (USA):** T2 = 4 × T1 = **96** channels (6.312 Mbit/s). T3 = 7 × T2 = **672** (44.7 Mbit/s). T4 = 6 × T3 = **4032** (274 Mbit/s).

::: example TDM of several signals
**Question.** Ten voice signals (each up to 4 kHz) are sampled at the Nyquist rate, coded with 8 bits and sent by TDM. Find the bit rate and the smallest bandwidth.

**Step 1.** *Nyquist: twice the highest frequency.* $f_s=2\times4=8$ kHz.

**Step 2.** *One signal.* $8\times8000=64$ kbit/s.

**Step 3.** *Ten signals.* $10\times64=\mathbf{640\ kbit/s}$.

**Step 4.** *Smallest bandwidth: half of the bit rate.* $\mathbf{320\ kHz}$.
:::

## Multiple access: many users, one station

| | FDMA | TDMA | CDMA | OFDMA |
|---|---|---|---|---|
| Shares by | frequency | time | **code** | small carriers and time |
| Needs | guard bands, good filters | guard time, sync | power control | sync |
| Used in | 1G (AMPS) | 2G (GSM, with FDMA) | 3G, GPS | 4G, 5G, Wi-Fi 6 |
| Limit | hard | hard | **soft** (quality falls slowly) | |

**SDMA:** the same frequency in different directions (beams).

**FDD:** separate bands for up and down. **TDD:** the same band in turns.

## Spread spectrum and CDMA

::: define Spread spectrum
Definition: Spread spectrum is a transmission in which the signal occupies a much larger bandwidth than the data need, by means of a code that is independent of the data.
Explanation: **Processing gain** = chip rate ÷ bit rate. Hard to jam, hard to hear.
Simple example: A secret divided among a hundred messengers.
Scientific example: 1.2288 Mchip/s and 9.6 kbit/s: 128 = 21 dB.
:::

Spread the signal over a much wider band than it needs.

- **DSSS (direct sequence):** multiply each bit by a fast **chip** code.
- **FHSS (frequency hopping):** jump between frequencies by a secret pattern (Bluetooth: 1600 hops/s).

$$\text{Processing gain}=\frac{\text{chip rate}}{\text{bit rate}}$$

Good: hard to jam or to overhear, resists fading, many users on one band. **PN sequence** from a shift register of $n$ stages: length $2^n-1$.

**Orthogonal codes (Walsh):** the dot product of two users' codes is **zero**, so they do not disturb each other.

**Near-far problem:** a close user drowns a distant one. Cure: **power control**.

**RAKE receiver:** collects several echoes and adds them. **Soft handoff:** connected to two stations at once.

::: example processing gain
**Question.** Chip rate 3.84 Mchip/s, voice 12.2 kbit/s. Find the processing gain.

**Step 1.** *Formula.* Processing gain = chip rate ÷ bit rate.

**Step 2.** *Same units.* 3.84 Mchip/s = 3,840,000 and 12.2 kbit/s = 12,200.

**Step 3.** *Divide.* $\dfrac{3840000}{12200}=315$ times.

**Step 4.** *In dB.* $10\log315=\mathbf{25\ dB}$.
:::

## Random access

Users simply try. If two speak together: **collision**.

| Method | Highest throughput |
|---|---|
| **Pure ALOHA** | **18.4%** ($1/2e$) |
| **Slotted ALOHA** | **36.8%** ($1/e$) |
| CSMA/CD | listen first, stop on collision (wired Ethernet) |
| CSMA/CA | avoid collisions (Wi-Fi) |

**OFDM:** splits a fast stream over many slow, **orthogonal** carriers. Resists multipath; made with **IFFT/FFT**; a **cyclic prefix** removes ISI. Weak point: high peak-to-average power.

::: check GSM: 200 kHz carriers, each shared by 8 users in turns. Which methods are used?
**Idea.** Translate each part of the sentence.

**Step 1.** "200 kHz carriers" = different **frequencies** → FDMA.

**Step 2.** "8 users in turns" = different **times** → TDMA.

**Answer.** **FDMA and TDMA** together.

**Shortcut.** 25 MHz ÷ 200 kHz = 125 carriers (124 used). × 8 = about 1000 channels. 3G: CDMA. 4G and 5G: OFDMA.
:::

## Also asked in the exam

**Bit rate of a PCM frame:** (channels × bits + synchronising bits) × sampling rate. Ten channels with 6 bits and 5 bits for synchronising at 8 kHz: 65 × 8000 = 520 kbit/s.

::: exam
T1 and E1 numbers, matching method to generation, near-far problem, ALOHA values, "guard bands ↔ FDM, sync ↔ TDM".
:::

::: shortcut
- **E1:** 32 × 64k = 2.048 Mbit/s. **T1:** 1.544 Mbit/s.
- **TDM rate:** channels × $f_s$ × bits.
- **FDM:** n channels, $n-1$ guard bands.
:::

::: mistake
- **"TDM needs guard bands."** It needs guard times and sync.
- **E1 = 24 channels.** That is T1.
- **"CDMA users have different frequencies."** They have different codes.
:::

::: summary
- FDM: bands. TDM: slots. CDMA: codes. WDM: colours.
- T1: 24, 193 bits, 1.544. E1: 32, 256 bits, 2.048 Mbit/s.
- Processing gain = chip/bit rate. PN length $2^n-1$.
- Near-far → power control.
- ALOHA 18.4%, slotted 36.8%.
- OFDM: many orthogonal slow carriers.
:::
