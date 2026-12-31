## The story

::: story Copying a painting by numbers
Suppose you must send a painting to a friend by telephone. You cannot send the paint. But you can put a grid over it and say, square by square: "5, 5, 7, 2…" If the grid is fine and there are enough numbers, your friend paints it again and nobody sees the difference. Even with a bad line, "seven" stays "seven".

Alec Reeves had this idea for voice in 1937: **measure the voice many times each second and send only the numbers.** It was called **PCM**. It needed so many parts that nobody used it for years. Today every call, song and film is numbers. And to send the numbers by radio, we let them change a carrier: its size, its frequency or its phase.
:::

## Sampling

{{fig:sampling}}

**Nyquist theorem:** $f_s\ge2f_m$. $2f_m$ is the **Nyquist rate**. Below it, high frequencies come back as false low ones: **aliasing**. An **anti-aliasing filter** before sampling removes what is too high.

- Telephone: voice to 3.4 kHz, sampled at 8 kHz. CD: 44.1 kHz.
- PAM, PWM, PPM: the pulse's height, width or position carries the sample (still analog).

## PCM: sample, quantise, code

::: define Pulse code modulation
Definition: Pulse code modulation (PCM) is the representation of an analog signal by a series of binary numbers, obtained by sampling, quantising and encoding.
Explanation: Bit rate $nf_s$. $SQNR=6.02n+1.76$ dB for a sine. **Companding** (A-law in India and Europe, µ-law in the USA) helps weak signals.
Simple example: You measure the temperature every hour, round it and write it down.
Scientific example: 8 kHz × 8 bits = 64 kbit/s: one telephone channel.
:::

$$L=2^n\text{ levels}\qquad\text{step }\Delta=\frac{V_{pp}}{L}\qquad R=nf_s$$

- **Quantisation error** is at most $\pm\Delta/2$; its power is $\Delta^2/12$.
- For a full sine wave:

$$SNR=6.02n+1.76\text{ dB}$$

**Each extra bit gives 6 dB.** Smallest bandwidth: $R/2$.

**Companding:** small voices get small steps. **µ-law** (µ = 255; USA, Japan), **A-law** (A = 87.6; India, Europe).

::: example telephone voice
**Question.** 8000 samples/s, 256 levels. Find the bit rate and the SNR of a full sine wave.

**Step 1.** *Bits for each sample.* $2^n=256$, so $n=8$.

**Step 2.** *Bit rate = bits × samples in one second.* $8\times8000=\mathbf{64\ kbit/s}$.

**Step 3.** *SNR for a sine.* $6.02n+1.76=6.02\times8+1.76=\mathbf{49.9\ dB}$.

**Shortcut.** 8 bits → 50 dB, 16 bits → 98 dB.
:::

## DPCM and delta modulation

::: define Delta modulation
Definition: Delta modulation is the coding of a signal with one bit for each sample, which only says whether the signal went up or down.
Explanation: **Slope overload** if $\dfrac\Delta{T_s}$ is smaller than the slope of the signal. **Granular noise** if the step is too large.
Simple example: A climber who only says "one step up" or "one step down".
Scientific example: Condition: $\Delta f_s\ge2\pi f_mA$. **Adaptive** DM changes the step.
:::

- **DPCM:** send only the difference from a prediction. Fewer bits.
- **Delta modulation (DM):** one bit: up or down one step.
  - **Slope overload:** the signal rises faster than the steps can follow. Avoid: $\dfrac\Delta{T_s}\ge\left|\dfrac{dm}{dt}\right|_{max}$, for a sine $\Delta f_s\ge2\pi f_mA$.
  - **Granular noise:** the step is too big on a flat signal.
- **Adaptive DM:** changes the step size.

## Moving a carrier with bits

::: define Digital modulation
Definition: Digital (passband) modulation is the switching of the amplitude, frequency or phase of a carrier between a finite number of values, according to the data bits.
Explanation: $M$ symbols carry $\log_2M$ bits. QPSK needs **half** the bandwidth of BPSK with the same bit error rate.
Simple example: Flag signals between two ships.
Scientific example: 16-QAM: 4 bits for each symbol, 40 Mbit/s need 10 Mbaud.
:::

| Name | What changes | Notes |
|---|---|---|
| **ASK** (OOK) | amplitude | simple; suffers from noise |
| **FSK** | frequency | constant size; wide band |
| **BPSK** | phase 0° / 180° | best error rate of binary schemes |
| **QPSK** | 4 phases, 2 bits | half the bandwidth, same bit error rate as BPSK |
| **QAM** | amplitude and phase | many bits: 16-QAM has 4, 64-QAM has 6 |

{{fig:constellation}}

**Baud (symbol rate)** $=\dfrac{R_b}{\log_2M}$. Null-to-null bandwidth:

- ASK, BPSK: $2R_b$. QPSK: $R_b$. M-PSK, QAM: $\dfrac{2R_b}{\log_2M}$.
- FSK: $2R_b+(f_1-f_2)$. **MSK**: $1.5R_b$ (smooth phase; GMSK in GSM).

(With ideal filtering the minimum is half of these.)

::: example bandwidth of QPSK
**Question.** 10 Mbit/s with QPSK. Find the baud and the null-to-null bandwidth.

**Step 1.** *QPSK carries 2 bits in each symbol.* $\dfrac{10}2=\mathbf{5\ Mbaud}$.

**Step 2.** *From null to null* the spectrum is twice the symbol rate: $2\times5=\mathbf{10\ MHz}$.
:::

## Error probability

::: define Bit error rate
Definition: The bit error rate (BER) is the ratio of wrongly received bits to all transmitted bits.
Explanation: Coherent BPSK and QPSK: $Q\left(\sqrt{\dfrac{2E_b}{N_0}}\right)$. Coherent FSK: $Q\left(\sqrt{\dfrac{E_b}{N_0}}\right)$, 3 dB worse.
Simple example: Printing mistakes on 1000 pages.
Scientific example: Best to worst: PSK, DPSK, FSK, ASK.
:::

Depends on the **distance** between the points and on $E_b/N_0$:

| Scheme | $P_e$ |
|---|---|
| **BPSK, QPSK** (coherent) | $Q\left(\sqrt{2E_b/N_0}\right)$ |
| **ASK, FSK** (coherent) | $Q\left(\sqrt{E_b/N_0}\right)$ |
| DPSK | $\frac12e^{-E_b/N_0}$ |
| FSK, non-coherent | $\frac12e^{-E_b/2N_0}$ |

So BPSK needs **3 dB** less than FSK for the same error rate. **DPSK** needs no carrier recovery: a bit is the *change* of phase.

**Gray coding:** neighbours differ in only one bit, so a small error spoils only one bit.

**Line codes:** NRZ, RZ, **Manchester** (a change in the middle of every bit: clock included, no DC; Ethernet), AMI. **ISI** (pulses run into each other) is reduced with raised cosine pulses: $B=\dfrac{R_b}2(1+\alpha)$. The **eye diagram** shows it.

::: check Why not always use 1024-QAM?
**Idea.** More points in the same area stand closer together.

**Step 1.** 1024-QAM carries $\log_21024=10$ bits for each symbol. That is good.

**Step 2.** But with the same power the distance between the points becomes very small.

**Step 3.** A little noise moves a point into the field of its neighbour: a wrong symbol.

**Answer.** It needs a **very high signal-to-noise ratio**.

**Remember.** More bits for each symbol: less bandwidth, more power needed. Phones change the scheme all the time: near the mast 256-QAM or more, far away QPSK.
:::

## What the papers keep asking

1. **PCM chain:** low-pass filter → sampler → quantiser → encoder → line → decoder → hold → low-pass filter.
2. **PCM or delta modulation?** DM: 1 bit, much faster sampling, simple. Errors: **slope overload** and **granular noise**.
3. **Bits, symbols, bandwidth:** $M=2^n$. Symbol rate = bit rate ÷ n. Smallest bandwidth (Nyquist, with carrier) = symbol rate. Null to null = 2 × symbol rate.
4. **Bandwidth efficiency** (null to null): $\dfrac{\log_2M}2$ bit/s/Hz: BPSK 0.5, QPSK 1, 8-PSK 1.5, 16-PSK 2.
5. **Error probability:** BPSK is best. Coherent FSK needs **3 dB** more, ASK also 3 dB (average power).
6. **Orthogonal FSK:** smallest spacing $\dfrac1{2T_b}$ (coherent), $\dfrac1{T_b}$ (non-coherent).

## More solved examples

::: try PCM numbers
Speech up to 4 kHz is sampled at the Nyquist rate with 256 levels. Find the bit rate, the smallest bandwidth and the quantisation SNR.
---
**Step 1.** 256 levels = 8 bits. $f_s=8$ kHz.

**Step 2.** Bit rate: $8\times8=\mathbf{64\ kbit/s}$.

**Step 3.** Baseband bandwidth: half of it, $\mathbf{32\ kHz}$.

**Step 4.** $6.02\times8+1.76=\mathbf{49.9\ dB}$.
:::

::: try QPSK or 16-QAM?
20 Mbit/s must be sent. Find the symbol rate and the smallest bandwidth for BPSK, QPSK and 16-QAM.
---
Bits for each symbol: 1, 2, 4.

**BPSK:** 20 Mbaud, 20 MHz. **QPSK:** 10 Mbaud, 10 MHz. **16-QAM:** 5 Mbaud, 5 MHz.

**Price:** 16-QAM has its points close together, so it needs a better signal.
:::

::: try slope overload
A delta modulator has steps of 0.1 V and 64,000 samples a second. The input is a sine of 1 kHz. How large may it be?
---
**Step 1.** The staircase can climb at most $0.1\times64000=6400$ V/s.

**Step 2.** The steepest part of a sine: $2\pi fA=6283\,A$.

**Step 3.** $A\le6400/6283=\mathbf{1.02\ V}$.
:::

::: try the bit time of FSK
A coherent FSK system uses 100 kHz and 105 kHz. If this is the smallest spacing for orthogonal signals, find the bit time and the bit rate.
---
**Step 1.** *Spacing of the tones.* $105-100=5$ kHz.

**Step 2.** *Smallest spacing for coherent detection.* $\Delta f=\dfrac1{2T_b}$.

**Step 3.** *Bit time.* $T_b=\dfrac1{2\times5\text{ kHz}}=\mathbf{0.1\ ms}$.

**Step 4.** *Bit rate.* $\dfrac1{T_b}=\mathbf{10\ kbit/s}$.

**Shortcut.** Coherent: bit rate = 2 × spacing.
:::

## Also asked in the exam

**Bandwidth:** M-ary schemes need less bandwidth than BPSK by the factor $\log_2M$, but more power. When I and Q are independent, M-ary PSK becomes **M-ary QAM**.

**Errors:** ASK is the worst, then FSK, PSK is the best. Coherent FSK needs 3 dB more than PSK.

**Orthogonal FSK (coherent):** smallest spacing $\Delta f=\dfrac{1}{2T_b}$.

**Matched filter:** the best signal-to-noise ratio at the moment of decision. **Correlation receiver:** multiplier and integrator, the same result.

**A good line code:** small bandwidth, low power, no DC, easy timing.

**CODEC** = coder + decoder: one chip with an A/D and a D/A converter, comparators and a parallel to serial converter. It turns speech into PCM bits and back.

**PDM ↔ PPM.** PDM (width) → PPM (position): a **monostable** started by the falling edge. PPM → PDM: a **bistable**, set by the clock and reset by the PPM pulse.

**M-ary saves bandwidth:** one symbol carries $\log_2M$ bits, so the bandwidth is $\log_2M$ times smaller. 16 levels: a quarter.

::: exam
PCM bit rate and SNR, Nyquist rate of a sum of signals (take the highest frequency), slope overload, baud and bits, ranking by error rate.
:::

::: shortcut
- **PCM:** n × $f_s$. Smallest bandwidth: half of the bit rate.
- **+1 bit → +6 dB.**
- **BPSK 1 bit, QPSK 2, 8-PSK 3, 16-QAM 4, 64-QAM 6, 256-QAM 8.** Baud = bit rate ÷ bits.
- **Bandwidth order:** FSK > ASK = PSK > QPSK.
:::

::: mistake
- **Bit rate = baud.** Only when M = 2.
- **Adding all frequencies for Nyquist.** Take only the highest, then double it.
- **"QPSK has more errors than BPSK."** Per bit they are equal.
:::

::: summary
- $f_s\ge2f_m$; aliasing below.
- $R=nf_s$; SNR $=6.02n+1.76$ dB.
- DM: slope overload (step small), granular (step large).
- Baud $=R_b/\log_2M$. QPSK: 2 bits, 16-QAM: 4.
- BPSK best; FSK and ASK 3 dB worse.
- Manchester carries its own clock.
:::
