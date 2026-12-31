## The story

::: story The firefly and the window blind
At night in a village you see two kinds of light. A **firefly** makes its own light. A **window blind** makes nothing; it only opens and closes in front of a lamp in the room.

An **LED** is the firefly. An **LCD** is the blind. Your phone screen is one of these two. If it is an OLED screen, each dot is a tiny firefly, and black is truly black because the firefly is asleep. If it is an LCD, a lamp glows behind and millions of tiny blinds let the light through.
:::

## LED: light from a junction

::: define Light emitting diode
Definition: A light emitting diode (LED) is a forward biased PN junction of a direct band gap semiconductor that emits light by the recombination of electrons and holes.
Explanation: This is **injection electroluminescence**. The emission is **spontaneous**, so the light is not coherent. The colour follows from the gap: $\lambda=\dfrac{1.24}{E_g}$ µm.
Simple example: People jump from a wall, and at each landing a lamp flashes.
Scientific example: GaAsP with 1.9 eV gives $\dfrac{1.24}{1.9}=0.65$ µm = 650 nm: red.
:::

Forward bias a PN junction. Electrons and holes meet near the junction and **recombine**. In a **direct gap** material the energy comes out as a photon. This is **electroluminescence**, and the emission is **spontaneous** (random in time and direction).

$$\lambda(\mu m)=\frac{1.24}{E_g(eV)}\qquad E=h\nu$$

| Material | Colour |
|---|---|
| GaAs | infrared (870 nm) |
| GaAsP, AlGaInP | red, orange, yellow |
| GaP (with nitrogen) | green |
| InGaN | green, blue |
| GaN, AlGaN | violet, ultraviolet |

Silicon and germanium are not used, because their gap is indirect and the energy becomes heat.

**White light** is usually a **blue** InGaN LED covered with **yellow phosphor**. The invention of the efficient blue LED won the Nobel Prize in Physics in 2014.

::: example the colour of an LED
**Question.** An LED has $E_g=1.9$ eV. What colour is it?

**Step 1.** *Formula.* $\lambda(\mu m)=\dfrac{1.24}{E_g(eV)}$.

**Step 2.** *Put in.* $\lambda=\dfrac{1.24}{1.9}=0.653$ µm.

**Step 3.** *Change µm into nm.* $0.653\times1000=653$ nm.

**Step 4.** *Compare.* Visible light goes from 400 to 700 nm, and red lies from about 620 nm up. [[Red light]]
:::

## How much light gets out?

::: define Quantum efficiency
Definition: The internal quantum efficiency is the ratio of photons generated to electrons injected. The external quantum efficiency is the ratio of photons that leave the device to electrons injected.
Explanation: Internal: $\eta_{int}=\dfrac{\tau_{nr}}{\tau_r+\tau_{nr}}$. Much light stays inside by **total internal reflection**.
Simple example: Letters written, and letters that really reach the post office.
Scientific example: $\tau_r=\tau_{nr}$: half of the pairs give light, $\eta_{int}=50\%$.
:::

- **Internal quantum efficiency:** photons made ÷ electrons sent. $\eta_{int}=\dfrac{\tau_{nr}}{\tau_r+\tau_{nr}}$, where $\tau_r$ is the radiative and $\tau_{nr}$ the non-radiative lifetime.
- **External quantum efficiency:** photons that come **out** ÷ electrons sent. This is much smaller.

A semiconductor has a high refractive index ($n\approx3.6$). Light that hits the surface at more than the **critical angle** is totally reflected and trapped:

$$\theta_c=\sin^{-1}\frac1n\qquad\eta_{ext}\approx\frac{1}{n(n+1)^2}$$

For $n=3.6$ the critical angle is only 16° and only about 1.3% gets out of a flat chip. That is why an LED has a **dome-shaped** plastic lens, rough surfaces and reflecting cups.

## Working with an LED

An LED drops 1.5 to 3.5 V, more for blue than for red, and needs a **series resistor**:

$$R=\frac{V_S-V_F}{I_F}$$

::: example resistor for an LED
**Question.** A red LED (2 V) shall get 15 mA from 5 V. Which resistor?

**Step 1.** *What voltage is left for the resistor?* $5-2=3$ V.

**Step 2.** *Units first.* 15 mA = 0.015 A.

**Step 3.** *Ohm.* $R=\dfrac VI=\dfrac3{0.015}=\mathbf{200\ \Omega}$.
:::

LEDs are quick (nanoseconds), last long, and need little power. Brightness is proportional to current.

**LED or laser?** An LED gives a wide spectrum (30 to 40 nm), in all directions, with random phase. A laser gives a narrow spectrum (below 1 to 2 nm), one direction, and in step (coherent).

## LCD: a light valve

::: define Liquid crystal display
Definition: A liquid crystal display (LCD) is a passive display that controls the passage of light by turning the molecules of a liquid crystal with an electric field, between two polarisers.
Explanation: It makes no light itself. In the **twisted nematic** cell the molecules turn the polarisation by 90° without voltage; with voltage they do not.
Simple example: A window blind: it does not shine, it only opens and closes.
Scientific example: It needs AC (30 to 60 Hz and more), because DC would destroy the liquid by electrolysis. Power: some µW/cm².
:::

A **liquid crystal** flows like a liquid but its long molecules line up like a crystal. An electric field can turn them. It does **not** make light.

{{fig:lcd}}

The **twisted nematic (TN)** cell works like this:

1. Two polarisers are crossed at 90°, so normally no light passes.
2. Between them, the molecules are twisted by 90° and **turn the light** by 90°. So light passes: **bright**.
3. With a voltage, the molecules stand up and the twist is lost. Light is not turned and the second polariser stops it: **dark**.

- It needs a **backlight** (or reflected light, as in a calculator).
- It is driven by **AC**, because DC slowly damages the liquid by electrolysis.
- It uses very little power itself, only microwatts, but it is slow (milliseconds) and has a limited viewing angle.
- The transparent electrodes are **ITO** (indium tin oxide).
- **Passive matrix:** simple crossing lines. **Active matrix (TFT):** one thin film transistor for every pixel, so it is sharp and fast.

Liquid crystal phases: **nematic** (threads, all pointing one way), **smectic** (in layers), **cholesteric** (twisted layers; its colour changes with heat, used in thermometers).

| | LED | LCD |
|---|---|---|
| Makes light | yes | no |
| Power | more | very little (without the backlight) |
| Speed | ns | ms |
| Drive | DC | AC |
| Seen in the dark | yes | needs a backlight |
| Seen in sunlight | weak | good if reflective |

## Flexible displays

To bend a screen, nothing in it may be brittle.

- **OLED:** thin layers of organic material that glow. Layers: cathode, electron transport layer, **emissive layer**, hole transport layer, anode (ITO). No backlight, true black, very thin, wide angle. Weak points: short life of the blue, and damage by water and oxygen.
- **Substrate:** plastic such as **polyimide** or PET, instead of glass.
- **Transistors:** organic, amorphous or oxide (IGZO) thin film transistors, or low temperature polysilicon.
- **E-paper** (e-book readers): tiny capsules with black and white charged particles. It uses power only when the page changes (**bistable**).

::: check Why does an e-book reader run for weeks on one charge?
**Idea.** Ask when the display needs energy.

**Step 1.** Electronic ink consists of small black and white particles that a voltage moves. Without voltage they **stay** where they are (bistable).

**Step 2.** It reflects the light of the room, so there is no backlight.

**Answer.** Energy is needed only to **turn the page**.

**Remember.** LED, OLED: make light. LCD: needs a backlight. E-paper: reflects.
:::

## Also asked in the exam

**VCSEL** (vertical cavity surface emitting laser), from bottom to top: n⁺ substrate, n mirror (DBR), active region with quantum wells, p mirror (DBR). Light leaves through the top surface. Used in fibre links, mice and face recognition.

**LED colours by material:** AlGaAs: red and infrared. GaAsP: red to yellow. InAlGaP: red to yellow-green. **InGaN: blue and green** (shortest). The Zn-O pair is an **isoelectronic centre** that helps GaP to give red light.

**Speed of an LED:** $f_{3dB}=\dfrac{1}{2\pi\tau}$ with the carrier lifetime τ.

**Recombination coefficient, small to large:** Si, GaP, InAs, GaAs. Indirect materials (Si) give almost no light.

::: exam
Wavelength from the band gap, ordering by wavelength, external efficiency, "LCD needs AC", and which one emits light.
:::

::: shortcut
- **LED resistor:** $R=\dfrac{V_{CC}-V_{LED}}I$. 5 V, 2 V, 10 mA: 300 Ω.
- **Colour:** red 1.9 eV, green 2.3 eV, blue 2.7 eV. More volts, bluer light.
- **LED makes light (mW), LCD controls light (µW).**
:::

::: mistake
- **"LCD emits light."** It only blocks or passes it.
- **Ordering by gap when asked for wavelength.** They are opposite.
- **Using nm in the 1.24 formula.** 1.24 gives µm; 1240 gives nm.
:::

::: summary
- LED: forward bias, direct gap, spontaneous emission, $\lambda=1.24/E_g$.
- $\eta_{ext}\approx1/[n(n+1)^2]$, about 1.3% for a flat chip.
- White = blue InGaN + yellow phosphor.
- LCD: light valve, twisted 90°, crossed polarisers, AC drive, ITO electrodes.
- OLED: organic, no backlight, can bend on polyimide.
:::
