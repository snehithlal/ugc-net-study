## The story

::: story The melted chocolate
In 1945 an engineer named Percy Spencer was standing beside a working radar tube. He felt something soft in his pocket. His chocolate bar had **melted**. Curious, he put some corn beside the tube. It jumped into popcorn. The microwave oven was born, and the tube was a **magnetron**.

Why do we need special tubes and diodes at all? At several gigahertz, an electron needs time to cross an ordinary transistor or valve. Before it arrives, the signal has already changed its sign. This is the **transit time** problem. The brilliant idea of microwave devices was not to fight it but to **use** it.
:::

## Bands

::: define Microwaves
Definition: Microwaves are electromagnetic waves with frequencies from about 1 GHz to 300 GHz, that is wavelengths from 30 cm to 1 mm.
Explanation: IEEE bands: L 1–2, S 2–4, C 4–8, **X 8–12**, Ku 12–18, K 18–27, Ka 27–40 GHz.
Simple example: Between the radio and the warmth of a stove.
Scientific example: Oven 2.45 GHz (S), satellite TV 12 GHz (Ku).
:::

| Band | GHz | Band | GHz |
|---|---|---|---|
| L | 1 to 2 | Ku | 12 to 18 |
| S | 2 to 4 | K | 18 to 27 |
| C | 4 to 8 | Ka | 27 to 40 |
| X | 8 to 12 | V, W | 40 to 75, 75 to 110 |

Microwaves: 1 to 300 GHz (wavelength 30 cm to 1 mm).

## Tubes: velocity modulation

::: define Velocity modulation
Definition: Velocity modulation is the periodic change of the speed of the electrons in a beam by a microwave field, so that they gather in bunches.
Explanation: In the **klystron** the bunches give their energy to a second cavity. In the **TWT** a slow wave structure (helix) lets beam and wave travel together. The **magnetron** uses crossed E and B fields.
Simple example: Fast cars catch the slow ones: a bunch.
Scientific example: Klystron: narrow band amplifier. TWT: wide band. Magnetron: oscillator with pulses of megawatts.
:::

Let the signal speed up some electrons and slow down others. After some distance the fast ones catch the slow ones and they form **bunches**. Bunches passing a cavity give their energy to it.

**O-type (linear beam):** E along the beam. Klystron, TWT.
**M-type (crossed field):** E and B at right angles. Magnetron.

| Tube | Job | Facts |
|---|---|---|
| **Two-cavity klystron** | **amplifier** | buncher + catcher cavity; efficiency up to 58% in theory (about 40% real); narrow band |
| **Reflex klystron** | **low-power oscillator** | **one cavity**; a negative **repeller** sends the electrons back; best transit time $n+\frac34$ cycles; 10 to 500 mW; local oscillator |
| **TWT** | **wide-band amplifier** | a **helix** slows the wave to the speed of the beam; they exchange energy all along; satellites; gain $=-9.54+47.3CN$ dB |
| **Magnetron** | **high-power oscillator** | crossed fields; **π mode**; radar and ovens (2.45 GHz) |

{{fig:reflex}}

**Reflex klystron in words:** electrons pass the cavity gap once. The repeller turns them back like a ball thrown up. If they return in bunches after $n+\frac34$ cycles, they give energy to the cavity. Changing the repeller voltage changes the frequency a little (**electronic tuning**). Best efficiency about 23%.

**Magnetron:** electrons leave the central cathode; the magnetic field bends them. They form a turning "wheel with spokes" that passes the cavities. Above the **Hull cut-off** magnetic field they do not reach the anode directly.

## Solid state sources

::: define Transferred electron effect
Definition: The transferred electron (Gunn) effect is the transfer of electrons in GaAs from a valley with high mobility to one with low mobility when the field exceeds a threshold, which gives a negative differential resistance.
Explanation: Threshold about 3.3 kV/cm. $f=\dfrac{v}L$. The Gunn device has **no junction**.
Simple example: On a crowded fast lane people change to the slow one.
Scientific example: $L=10$ µm, $v=10^7$ cm/s: 10 GHz. Silicon cannot do it: it has no such valleys.
:::

| Device | Principle | Facts |
|---|---|---|
| **Gunn diode** | **transferred electron effect** | **no junction**; n-type GaAs or InP; at about 3.3 kV/cm electrons move to a slower valley, so speed falls: negative resistance; **low noise**; $f=v/L$ |
| **IMPATT** | **imp**act **a**valanche + **t**ransit **t**ime | highest power among them, **noisy** |
| TRAPATT | trapped plasma | higher efficiency, below 10 GHz, noisy |
| BARITT | thermionic injection | low noise, low power |
| **Tunnel diode** | tunnelling | very low power, low noise |

**Gunn frequency:** $f=\dfrac{v}{L}$ with $v\approx10^7$ cm/s.

::: example Gunn diode
**Question.** The active length is 10 µm. Find the frequency.

**Step 1.** *Formula.* $f=\dfrac vL$, with $v=10^7$ cm/s.

**Step 2.** *Units first.* 10 µm = $10\times10^{-4}$ cm = $10^{-3}$ cm.

**Step 3.** *Put in.* $f=\dfrac{10^7}{10^{-3}}=10^{10}$ Hz.

**Step 4.** *Change Hz into GHz.* $\mathbf{10\ GHz}$.
:::

## Control and detection

- **PIN diode:** an **I**ntrinsic layer between P and N. For microwaves it is a resistor controlled by DC current: about 1 Ω in forward bias, open in reverse. Uses: **switch, attenuator, phase shifter, limiter**.
- **Crystal (point contact) detector and Schottky diode:** no stored charge, so they follow microwaves. Output voltage ∝ **power** (**square law**) for small signals. Used in detectors and mixers.
- **Varactor:** a voltage-controlled capacitor. Tuning, **parametric amplifier** (very low noise).
- **MESFET, HEMT:** microwave transistors.

## Bench parts

- **Isolator** (one way), **circulator** (port 1 → 2 → 3 → 1); both use **ferrite** and Faraday rotation.
- **Directional coupler:** takes a small sample. Coupling $C=10\log\dfrac{P_1}{P_4}$, directivity $D=10\log\dfrac{P_4}{P_3}$.
- **Magic tee:** E and H arms; used in mixers and duplexers.
- **Slotted line:** finds VSWR by moving a probe. **Bolometer** (thermistor or barretter) measures power.

::: check You need a local oscillator of 20 mW and a radar transmitter of 1 MW. Which devices?
**Idea.** Look at the power first.

- **mW to some W:** semiconductors. A Gunn diode gives 10 mW to 1 W with little noise.
- **kW to MW:** tubes. A magnetron gives pulses of MW.

**Answer.** **Gunn diode** (or reflex klystron) for 20 mW, **magnetron** (or klystron amplifier) for 1 MW.

**Remember.** Low noise, low power: Gunn. More power, much noise: IMPATT. Wide band: TWT. Kitchen oven and radar: magnetron.
:::

## What the papers keep asking

1. **Which family?** *O-type* (linear beam, electric field along the beam): klystron, reflex klystron, TWT. *M-type* (crossed fields): **magnetron**.
2. **Order in a two-cavity klystron:** cathode → anode → **buncher** → drift space → **catcher** → collector.
3. **Reflex klystron:** one cavity, small power, efficiency about 20 to 30%, works as an **oscillator**.
4. **TWT:** the wave and the beam work together **all along** the helix, so it has a wide band. Klystron: only at the gaps, so narrow.
5. **Gunn diode:** no junction, only bulk n-GaAs, transferred electrons. **IMPATT:** avalanche + transit time, more power, more noise.
6. **Match:** varactor: capacitance changes with voltage. PIN: switch and attenuator. Tunnel: tunnelling.
7. **Small numbers:** Gunn frequency, cyclotron frequency.

## More solved examples

::: try Gunn diode
Active length 10 µm, drift speed $10^5$ m/s. Find the frequency. Which length gives 20 GHz?
---
**Step 1.** A domain travels the length once in every cycle: $f=\dfrac vL=\dfrac{10^5}{10^{-5}}=\mathbf{10\ GHz}$.

**Step 2.** Twice the frequency: half the length, $\mathbf{5\ \mu m}$.
:::

::: try current in the Gunn diode
$n=10^{15}$ cm⁻³, $v=10^7$ cm/s, E = 3000 V/cm. Find the current density $J$ and the ratio $v/E$.
---
**Step 1.** $J=qnv=1.6\times10^{-19}\times10^{15}\times10^7=\mathbf{1600\ A/cm^2}$.

**Step 2.** $\dfrac vE=\dfrac{10^7}{3000}=\mathbf{3333\ cm^2/Vs}$.
:::

::: try cyclotron frequency of a magnetron
B = 0.2 T. Find $\omega_c$ and $f_c$ of the electrons.
---
**Step 1.** $\omega_c=\dfrac{eB}m=1.76\times10^{11}\times0.2=\mathbf{3.52\times10^{10}\ rad/s}$.

**Step 2.** $f_c=\omega_c/2\pi=\mathbf{5.6\ GHz}$.
:::

::: try choose the device
Which one for: (a) a microwave oven, (b) a satellite amplifier with a wide band, (c) a small radar for car speed, (d) a very quick microwave switch?
---
**(a)** magnetron: cheap and strong. **(b)** TWT: wide band and gain. **(c)** Gunn diode: small, low power, low noise. **(d)** PIN diode.
:::

## Also asked in the exam

**Gyrotron:** electrons spiral in a strong magnetic field and give very high power at millimetre waves. Some books group it with the crossed-field (M-type) tubes.

**Magnetron types:** split-anode (negative resistance), cyclotron-frequency, and travelling-wave (cavity). **Gunn diode:** a stable amplification mode needs $n_0L<10^{12}$ /cm².

**Reflex klystron:** one cavity, small power (10 to 500 mW), efficiency 20 to 30%. It oscillates when the loop gain is 1 and the phase a multiple of 2π.

**TWT amplifier:** an octave of bandwidth, 40 dB and more, low noise types for satellites.

**TRAPATT:** avalanche zone velocity $v_z=J/qN_A$, quicker than the carriers.

**Magnetron:** cyclotron frequency $\omega_c=\dfrac emB_0$.

**Varactor:** its capacitance changes with voltage. Being non-linear, it makes harmonics: frequency multipliers.

**New US military bands (GHz):** E 2-3, F 3-4, G 4-6, H 6-8, I 8-10, J 10-20, K 20-40.

**Planar inductors:** wire: $5.08l[\ln(l/d)+0.386]$. Circular spiral: $31.25N^2D$. Square spiral: $8.5\sqrt AN^{5/3}$.

**One more fact about the reflex klystron:** the simple theory **leaves out space charge**, the push of the electrons on each other.

**How high can they go? (about)** Silicon BJT 10 GHz → GaAs FET some tens of GHz → tunnel diode 100 GHz → IMPATT 300 GHz.

**Why magnets around the tube?** Electrons repel each other, so a long beam spreads. A **focusing** magnetic field keeps it thin. A TWT needs it. A reflex klystron is so short that it does not. The hot **cathode** makes the electrons, the collector takes them in at the end.

**Order of events in a klystron:** velocity modulation in the gap of the cavity → bunching (density modulation) in the space after it.

::: exam
Match each device with its principle or job: magnetron (M-type, high power oscillator), TWT (wide band), Gunn (no junction), IMPATT (noisy), PIN (switch).
:::

::: shortcut
- **O-type: beam along the field (klystron, TWT). M-type: crossed fields (magnetron).**
- **Gunn frequency ∝ 1 ÷ length.**
- **Magic tee, circulator, isolator:** isolator passes one way only.
- **Coupler:** coupling $10\log\dfrac{P_1}{P_4}$. 20 dB: 1% is taken.
:::

::: mistake
- **"The Gunn diode has a PN junction."** It has none.
- **"The magnetron is O-type."** It is M-type.
- **"The reflex klystron is an amplifier."** It is an oscillator.
:::

::: summary
- Transit time limits ordinary devices.
- Klystron: velocity modulation. Reflex: one cavity, low power oscillator, $n+3/4$.
- TWT: helix, wide band amplifier. Magnetron: crossed field, high power.
- Gunn: transferred electrons, no junction, low noise. IMPATT: powerful, noisy.
- PIN: switch, attenuator. Crystal and Schottky: detectors.
- Bands: L S C X Ku K Ka.
:::
