## The story

::: story The two arms that opened
Take a pair of wires with an open end. A current goes to the end, finds nowhere to go, and returns. Almost nothing escapes, because the two wires cancel each other's field.

Now slowly bend the two ends apart, like a person opening both arms. The two currents no longer oppose each other. Suddenly the wave does not come back. It **leaves**. It goes into the room, through the wall, over the city. That open pair of arms is a **dipole antenna**. In 1901 Marconi used a long wire held up by a kite to catch three small clicks sent across the Atlantic Ocean. All wireless life began there.
:::

An **antenna** changes a guided wave into a free wave, and back. **Reciprocity:** the same antenna has the same pattern and gain when it sends and when it receives.

## Retarded potential and the three zones

A change in the current is noticed at distance $r$ only after the time $r/c$. So we use the current of the past: the **retarded potential** $[I]=I_0\cos\omega(t-r/c)$.

The field of a small dipole has three parts:

| Part | Name | Matters |
|---|---|---|
| $1/r^3$ | electrostatic | very near |
| $1/r^2$ | induction | near |
| **$1/r$** | **radiation** | far |

Induction and radiation fields are equal at $r=\lambda/2\pi\approx\lambda/6$. The **far field** begins at $r=2D^2/\lambda$ for a large antenna of size $D$.

## The words of antennas

::: define Antenna
Definition: An antenna is a device that converts guided electromagnetic waves into free-space waves and the reverse.
Explanation: **Reciprocity:** gain, pattern and impedance are the same for sending and receiving.
Simple example: A mouth and an ear in one.
Scientific example: A dipole of $\dfrac\lambda2$ at 100 MHz is 1.5 m long.
:::

::: define Directivity and gain
Definition: The directivity is the ratio of the maximum radiation intensity to the average intensity over all directions. The gain is the directivity multiplied by the radiation efficiency.
Explanation: $D=\dfrac{4\pi U_{max}}{P_{rad}}$ and $G=\eta D$. $D\approx\dfrac{41253}{\theta_E\theta_H}$ (degrees). Also $A_e=\dfrac{\lambda^2}{4\pi}G$.
Simple example: A torch does not make more light than a bulb; it only sends it one way.
Scientific example: Isotropic 1, short dipole 1.5 (1.76 dB), half wave dipole 1.64 (2.15 dB).
:::

::: define Radiation resistance
Definition: The radiation resistance is the imagined resistance that would use the same power as the antenna radiates, if it carried the same current.
Explanation: $R_r=\dfrac{P_{rad}}{I_{rms}^2}$. Efficiency $\dfrac{R_r}{R_r+R_l}$.
Simple example: The "cost" of sending, written as ohms.
Scientific example: Half wave dipole 73 Ω, quarter wave monopole 36.5 Ω.
:::

- **Isotropic antenna:** radiates equally in all directions. It does not exist; it is a reference.
- **Radiation intensity** $U$ (W per steradian). For isotropic: $U_0=P/4\pi$.
- **Directivity** $D=\dfrac{U_{max}}{U_{av}}$.
- **Gain** $G=\eta D$ (includes losses). **dBi**: over isotropic. **dBd**: over a half-wave dipole; dBi = dBd + 2.15.
- **Effective aperture** $A_e=\dfrac{G\lambda^2}{4\pi}$.
- **Beam width (HPBW):** angle between half-power points. Narrow beam = high gain: $D\approx\dfrac{41253}{\theta_E\theta_H}$ (degrees).
- **Radiation resistance:** the resistance that would use the same power as is radiated. **Efficiency** $\eta=\dfrac{R_r}{R_r+R_l}$.
- **Front to back ratio, side lobes, polarisation, bandwidth.**
- **EIRP** $=P_tG_t$.

{{fig:dipole-pattern}}

**Reading an antenna pattern.** The pattern is a drawing of the strength in every direction. The largest leaf is the **main lobe**. The small ones are **side lobes**, and the one behind is the **back lobe**. Directions with nothing are **nulls**. The **E-plane** contains the electric field, the **H-plane** the magnetic field. *Omnidirectional*: equal in all directions of one plane, like a vertical dipole.

## Basic antennas

| Antenna | $R_r$ | Directivity |
|---|---|---|
| **Hertzian (short) dipole**, length $l$ | $80\pi^2(l/\lambda)^2$ | **1.5** (1.76 dBi) |
| **Half-wave dipole** | **73 Ω** | **1.64** (2.15 dBi) |
| **Quarter-wave monopole** (Marconi), over ground | **36.5 Ω** | 3.28 (5.15 dBi) |
| Small loop | $31171(A/\lambda^2)^2$ | 1.5 |
| **Folded dipole** | $4\times73=\mathbf{292}$ Ω | 1.64 |

The pattern of a dipole is a **doughnut**: strongest at right angles to the wire, zero along the wire. A real half-wave dipole is made about 5% shorter: length (m) $\approx143/f$(MHz).

::: example radiation resistance
**Question.** A short dipole is $\lambda/20$ long. Find $R_r$.

**Step 1.** *Formula.* $R_r=80\pi^2\left(\dfrac l\lambda\right)^2$.

**Step 2.** *The fraction.* $\dfrac l\lambda=\dfrac1{20}$, its square is $\dfrac1{400}$.

**Step 3.** *Put in.* $80\pi^2=790$, and $\dfrac{790}{400}=\mathbf{1.97\ \Omega}$.

**What does it mean?** This is so small that most power is lost in the wire: short antennas are inefficient.
:::

## Friis equation

::: define Friis transmission equation
Definition: The Friis equation gives the power received by one antenna from another at a known distance in free space.
Explanation: $P_r=P_tG_tG_r\left(\dfrac\lambda{4\pi R}\right)^2$. Double distance: 6 dB less.
Simple example: The further the lamp, the weaker the light.
Scientific example: 1 W, both gains 1, λ = 0.3 m, 100 m: $\left(\dfrac{0.3}{1257}\right)^2=57$ nW.
:::

$$P_r=P_tG_tG_r\left(\frac\lambda{4\pi d}\right)^2$$

**Free space loss** in dB: $32.45+20\log d_{km}+20\log f_{MHz}$. Double the distance: 6 dB less.

::: example Friis
**Question.** $P_t=10$ W, both gains 1, $\lambda=1$ m, $d=1$ km. Find the received power.

**Step 1.** *Formula (Friis).* $P_r=P_tG_tG_r\left(\dfrac\lambda{4\pi d}\right)^2$.

**Step 2.** *Units first.* 1 km = 1000 m.

**Step 3.** *The bracket.* $\dfrac1{4\pi\times1000}=7.96\times10^{-5}$. Its square: $6.33\times10^{-9}$.

**Step 4.** *Put in.* $P_r=10\times6.33\times10^{-9}=6.33\times10^{-8}$ W.

**Step 5.** *Change W into nW.* $\mathbf{63.3\ nW}$.
:::

## Families

- **Yagi-Uda:** one driven dipole, one **reflector** (longer, behind), several **directors** (shorter, in front). TV antenna. Narrow band.
- **Log periodic:** very wide band.
- **Helical:** axial mode gives **circular polarisation**; used for satellites, because Faraday rotation does not matter.
- **Parabolic dish:** $G=\eta\left(\dfrac{\pi D}\lambda\right)^2$, beam width $\approx70\lambda/D$ degrees. **Cassegrain** has a second small reflector.
- **Horn:** standard for measuring gain.
- **Patch (microstrip):** flat, light, cheap; low gain and narrow band; phones, GPS.
- **Slot, loop, rhombic, discone** (wide band).

**Arrays:** $n$ antennas in a line. **Broadside:** all in phase; the beam is perpendicular to the line. **End-fire:** phase steps of $-\beta d$; the beam is along the line. **Phased array:** the beam is turned by changing phases, with no movement.

**Loading:** a top hat or coil raises the **effective height** of a short antenna. **Balun:** joins a balanced dipole to an unbalanced coaxial cable.

## How radio waves travel

::: define Critical frequency and maximum usable frequency
Definition: The critical frequency is the highest frequency that the ionosphere returns at vertical incidence. The maximum usable frequency (MUF) is the highest one it returns for a given distance.
Explanation: $f_c=9\sqrt{N_{max}}$ and $\text{MUF}=f_c\sec\theta$ (**secant law**). The **skip distance** is the shortest distance that a sky wave reaches.
Simple example: A flat stone jumps from the water; thrown steeply it sinks.
Scientific example: $N_{max}=10^{12}$ m⁻³: $f_c=9$ MHz. With θ = 60°: 18 MHz.
:::

- **Ground wave:** below 2 MHz, vertical polarisation (AM radio).
- **Sky wave:** 3 to 30 MHz, returned by the **ionosphere**. Layers from below: D, E, F1, F2. $f_c=9\sqrt{N_{max}}$. **MUF** $=f_c\sec\theta$. **Skip distance**, fading.
- **Space wave (line of sight):** above 30 MHz (FM, TV, mobile).

$$d=4.12(\sqrt{h_t}+\sqrt{h_r})\text{ km},\quad h\text{ in metres}$$

::: check An antenna is vertical at the transmitter. How should you hold the receiving antenna?
**Idea.** A vertical antenna sends a wave whose electric field is vertical. The receiving antenna takes only the part of the field along its own direction.

**Formula.** Received power is proportional to $\cos^2\theta$, where $\theta$ is the angle between the antenna and the field.

**Step 1.** Vertical: $\theta=0°$, $\cos^2\theta=1$: everything.

**Step 2.** Horizontal: $\theta=90°$, $\cos^2\theta=0$: nothing.

**Answer.** Hold it **vertical**.

**Shortcut.** At 45° half of the power is lost: −3 dB. A circular wave with a linear antenna also loses 3 dB.
:::

## The method, slowly

**Work in dB.** Then a radio link is only adding and subtracting.

1. **Transmitter power** in dBm: 1 mW = 0 dBm, 1 W = 30 dBm, 10 W = 40 dBm.
2. **Add** the gain of both antennas.
3. **Subtract** the free space loss: $32.45+20\log d_{km}+20\log f_{MHz}$.
4. The result is the received power in dBm.

**Gain, area and beam belong together:** larger dish = more area = more gain = narrower beam. A shorter wavelength does the same.

## More solved examples

::: try a link in dB
10 W at 10 GHz over 10 km. Both antennas have 30 dB gain. Find the received power.
---
**Step 1.** 10 W = 40 dBm.

**Step 2.** Loss: $32.45+20\log10+20\log10000=32.45+20+80=132.45$ dB.

**Step 3.** $40+30+30-132.45=\mathbf{-32.45\ dBm}$. That is about 0.57 µW.
:::

::: try gain of a dish
A 2 m dish works at 10 GHz with an efficiency of 0.6. Find gain and beam width.
---
**Step 1.** $\lambda=3$ cm.

**Step 2.** $G=0.6\left(\dfrac{\pi\times2}{0.03}\right)^2=0.6\times43865=26300$.

**Step 3.** $10\log26300=\mathbf{44.2\ dB}$.

**Step 4.** Beam width $\approx70\dfrac\lambda D=70\times0.015=\mathbf{1.05°}$. Very narrow: it must point exactly.
:::

::: try gain and catching area
An antenna has a gain of 100 at 3 GHz. How large is its effective aperture? How much does it catch from a wave of 1 mW/m²?
---
**Step 1.** *Wavelength.* $\lambda=\dfrac{3\times10^8}{3\times10^9}=0.1$ m.

**Step 2.** *Formula.* $A_e=\dfrac{G\lambda^2}{4\pi}$.

**Step 3.** *Put in.* $\dfrac{100\times0.01}{12.57}=\mathbf{0.0796\ m^2}$.

**Step 4.** *Power = density × area.* $1\text{ mW/m}^2\times0.0796\text{ m}^2=0.0796$ mW $=\mathbf{79.6\ \mu W}$.
:::

::: try cut your own dipole
Make a half-wave dipole for FM radio at 100 MHz.
---
**Step 1.** *Wavelength.* $\lambda=\dfrac{3\times10^8}{100\times10^6}=3$ m.

**Step 2.** *Half of it.* 1.5 m.

**Step 3.** *The real wire is about 5% shorter.* $\dfrac{143}{100}=\mathbf{1.43\ m}$. Each arm: 71.5 cm.

**Step 4.** *Resistance.* 73 Ω, so 75 Ω cable fits almost exactly.
:::

## Also asked in the exam

**Small loop:** $R_r=320\pi^4\left(\dfrac{A}{\lambda^2}\right)^2$ Ω. A square with sides of λ/10: 3.1 Ω. Its far fields: $E_\phi=\dfrac{120\pi^2[I]\sin\theta}{r}\dfrac{A}{\lambda^2}$ and $H_\theta=\dfrac{E_\phi}{120\pi}$.

**Short dipole of λ/10:** 7.9 Ω with uniform current, 1.97 Ω with the real (triangular) current. **λ/2 dipole:** 73 Ω.

**Half-power beam width in degrees (sizes in λ):** uniform line $51/L$, circular aperture $58/D$, optimum horn: E-plane $56/a_E$, H-plane $67/a_H$.

**Beam area of an isotropic antenna:** 4π.

**Broadside array:** equal dipoles in a line, equally spaced, in phase. The beam is at right angles to the line.

**Ionosphere:** $n=\sqrt{1-81N/f^2}$ and $v_gv_p=c^2$. n = 0 gives the critical frequency. Density of the air, small to large: F₂, F₁, E, D.

**Friis equation with areas:** $P_r=P_t\dfrac{A_{et}A_{er}}{r^2\lambda^2}$. It is the same equation, with $G=4\pi A_e/\lambda^2$ put in.

**Directivity, small to large:** isotropic 1 → short dipole 1.5 → half-wave dipole 1.64 → half-sphere radiator 2 → λ/4 monopole 3.28 → λ/2 monopole 4.8.

**Beyond the horizon:** *super-refraction (ducting)*: a warm layer of air guides the wave far along the earth. *Troposcatter*: a strong signal is scattered by the lower air, 300 to 500 km, and only a little arrives.

**Resonant or not?** A **resonant** antenna (dipole, folded dipole) has a standing wave and sends in two directions. A **non-resonant** (travelling wave) antenna ends in a resistor, so nothing comes back: it sends in **one** direction and is wide-band. The usual example is the **rhombic** antenna, for HF.

**Shape given by angles = many bands:** discone (all directions, low gain, UHF) and biconical. **Horn:** the natural end of a waveguide. **A small loop** is linearly polarised, though it is round; for circular polarisation take the helix.

::: exam
Directivities in dB or as ratio, folded dipole $n^2$, line of sight, order of ionosphere layers, which antenna is wide or narrow band.
:::

::: shortcut
- **Gain ×2 = +3 dB. Distance ×2 = −6 dB.**
- **Dish:** $G=\eta\left(\dfrac{\pi D}\lambda\right)^2$. D ×2 or f ×2: +6 dB.
- **EIRP = P (dBW) + G (dB).**
- **Line of sight:** $4.12(\sqrt{h_t}+\sqrt{h_r})$ km, h in metres.
:::

::: mistake
- **Writing 1.64 dB.** 1.64 is a ratio; it is 2.15 dB.
- **Reflector shorter than the dipole.** It is longer; directors are shorter.
- **"An antenna's gain creates power."** It only gathers it in one direction.
:::

::: summary
- Far field falls as $1/r$. Reciprocity holds.
- Short dipole 1.5, half-wave 1.64 and 73 Ω, monopole 36.5 Ω, folded 292 Ω.
- $A_e=G\lambda^2/4\pi$. Friis: $(\lambda/4\pi d)^2$.
- Dish: $\eta(\pi D/\lambda)^2$.
- Broadside: in phase. End-fire: along the line.
- $d=4.12(\sqrt{h_t}+\sqrt{h_r})$ km.
:::
