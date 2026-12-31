## The story

::: story Ink on paper, and arrows in a board
There are two ways to put colour inside a soft board. You can put a drop of ink on top and wait while it **soaks in**. It is darkest at the surface and spreads sideways too. Or you can **shoot tiny arrows** into it. You choose how many arrows and how deep they go, but the board is damaged and needs repair.

Soaking is **diffusion**. Shooting is **ion implantation**. And to remove material you also have two ways: pour **acid** that eats in every direction, or use a **sandblaster** that cuts straight down.
:::

## Diffusion

Atoms move from a crowded place to an empty one. At about 900 to 1200 °C, dopant atoms can move in silicon. **Fick's laws** describe it:

$$F=-D\frac{\partial N}{\partial x}\qquad\frac{\partial N}{\partial t}=D\frac{\partial^2N}{\partial x^2}$$

$D$ depends very strongly on temperature: $D=D_0e^{-E_a/kT}$.

Atoms move in two ways:

- **Substitutional:** they take the place of silicon atoms. Boron, phosphorus, arsenic. Slow.
- **Interstitial:** they move between the atoms. Gold, copper, iron. Fast, usually unwanted.

It is usually done in two steps.

**Step 1: pre-deposition.** The surface is kept at a **constant concentration** $N_0$ (the solid solubility). The profile is a **complementary error function (erfc)**:

$$N(x,t)=N_0\,\text{erfc}\frac{x}{2\sqrt{Dt}}\qquad Q=\frac{2N_0\sqrt{Dt}}{\sqrt\pi}$$

**Step 2: drive-in.** The supply is stopped. A **fixed amount** $Q$ spreads deeper. The profile is **Gaussian**:

$$N(x,t)=\frac{Q}{\sqrt{\pi Dt}}e^{-x^2/4Dt}$$

During drive-in the surface concentration **falls** and the depth **grows**. $\sqrt{Dt}$ is the diffusion length.

The **junction depth** $x_j$ is where the new doping equals the background doping.

::: example deeper junction
**Question.** A junction is 1 µm deep after 1 hour. Roughly how deep after 4 hours at the same temperature?

Depth goes as $\sqrt t$: $\sqrt4=2$. About **2 µm**.
:::

Dopant sources: solid (BN discs, P₂O₅), liquid (**BBr₃, POCl₃**), gas (**B₂H₆, PH₃, AsH₃**).

## Ion implantation

Dopant atoms are charged, speeded up to 10 to 500 keV, and shot into the wafer.

Path: ion source → **mass analyser magnet** (chooses the right ion) → accelerator → scanner → wafer.

$$N(x)=\frac{\phi}{\sqrt{2\pi}\,\Delta R_p}\exp\left[-\frac{(x-R_p)^2}{2\Delta R_p^2}\right]$$

- **Range $R_p$:** average depth, set by the **energy**.
- **Straggle $\Delta R_p$:** spread around that depth.
- **Dose $\phi$:** ions per cm², set by **current × time**: $\phi=\dfrac{It}{qA}$.

The peak lies **below the surface**, at $R_p$. Peak concentration $N_p=0.4\,\phi/\Delta R_p$.

**After implantation, annealing is a must.** It repairs crystal damage and moves dopants to proper lattice places (**activation**). **Rapid thermal annealing (RTA)** does this in seconds so that dopants do not spread.

**Channelling:** if ions enter along an open direction of the crystal, they go too deep. To avoid it, **tilt the wafer by about 7°** or implant through a thin oxide.

| | Diffusion | Ion implantation |
|---|---|---|
| Temperature | high (about 1000 °C) | low (room), then anneal |
| Peak | at the surface | below the surface |
| Dose control | fair | excellent |
| Sideways spread | large | small |
| Mask | oxide | photoresist is enough |
| Damage | none | yes, needs annealing |
| Cost | low | high |

::: example implant dose
**Question.** A beam of 10 µA implants a 100 cm² area for 160 s. Find the dose.

$\phi=\dfrac{10\times10^{-6}\times160}{1.6\times10^{-19}\times100}=\mathbf{10^{14}}$ ions/cm².
:::

## Etching

Etching removes material that is not protected.

- **Isotropic:** equal in all directions. It cuts under the mask (**undercut**).
- **Anisotropic:** mostly downwards. Straight walls.
- **Selectivity:** etch rate of the film ÷ etch rate of the mask or the layer below. Higher is better.

$$A_f=1-\frac{\text{lateral rate}}{\text{vertical rate}}$$

$A_f=0$ is isotropic and 1 is perfectly anisotropic.

**Wet etching** (chemicals): cheap, quick, selective, but isotropic. **HF** etches SiO₂; hot **phosphoric acid** etches Si₃N₄; HNO₃ + HF etches silicon. **KOH** is special: it etches silicon along crystal planes, because (111) etches very slowly. It makes V-shaped grooves at **54.7°**, used in MEMS.

**Dry etching** (plasma):

- **Sputter etching / ion milling:** purely physical; directional; poor selectivity.
- **Plasma etching:** purely chemical; selective; isotropic.
- **Reactive ion etching (RIE):** both together; directional **and** selective. The usual method. CF₄ for oxide, SF₆ or Cl₂ for silicon.

::: check Why can photoresist mask an implant but not a diffusion?
Implantation is done near room temperature. Diffusion needs about 1000 °C, where the resist would burn.
:::

## Also asked in the exam

**Fixed dose:** surface concentration $\dfrac{Q_T}{\sqrt{\pi Dt}}$, it falls with time. **Diffusivity:** $D=D_0e^{-E_a/kT}$. **Slow to fast:** arsenic, antimony, phosphorus, boron.

**Sheet resistance:** $R_s=\dfrac{1}{q\int_0^{x_j}\mu C\,dx}$. **History:** Pfann's patent for diffusion, 1952.

::: exam
erfc or Gaussian, "annealing is needed after implantation", "wet etching is isotropic", and what fixes depth (energy) and dose (current × time).
:::

::: mistake
- **Swapping the two profiles.** Constant source: erfc. Limited source: Gaussian.
- **"Diffusion needs only a gradient."** It also needs heat.
- **"The implant peak is at the surface."** It is at $R_p$.
:::

::: summary
- Pre-deposition: constant surface, erfc. Drive-in: fixed dose, Gaussian.
- Depth $\propto\sqrt{Dt}$.
- Implant: energy sets depth, current × time sets dose, then anneal.
- 7° tilt stops channelling.
- Wet: isotropic, undercut. RIE: anisotropic and selective.
- HF etches SiO₂; KOH gives 54.7° walls.
:::
