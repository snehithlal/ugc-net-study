## The story

::: story The colours of a soap bubble
Soap water has no colour. Yet a bubble shines red, green and blue, and the colours swim over its skin. Nobody painted it.

Light reflects from the outer skin and also from the inner skin, only a few hundred nanometres apart. The two waves meet. If crest meets crest, the colour becomes **bright**. If crest meets trough, it **vanishes**. A different thickness removes a different colour. This is **interference**, and it works only because light is a **wave**. Polarised sunglasses, holograms on bank cards, blue butterfly wings and the reading of a CD are all the same story.
:::

## Reflection and refraction

- **Reflection:** angle in = angle out.
- **Snell's law:** $n_1\sin\theta_1=n_2\sin\theta_2$, $n=\sqrt{\varepsilon_r}=c/v$.
- Into a denser medium the ray bends **towards** the normal. The **frequency does not change**; speed and wavelength do.
- **Total internal reflection:** from dense to rare, above the **critical angle**

$$\sin\theta_c=\frac{n_2}{n_1}$$

Optical fibres and the shine of diamonds depend on it.

## Polarisation

It is the **path traced by the tip of E** as time passes, seen at one place. With $E_x=A\cos\omega t$ and $E_y=B\cos(\omega t+\phi)$:

| Condition | Polarisation |
|---|---|
| $\phi=0$ or 180° | **linear** |
| $A=B$ **and** $\phi=\pm90°$ | **circular** |
| anything else | **elliptical** |

{{fig:polar}}

**Right hand circular** (IEEE): thumb along the direction of travel; the right-hand fingers show the turning.

**Making polarised light:**

- **Polaroid sheet.** **Malus's law:** $I=I_0\cos^2\theta$. Unpolarised light loses **half** at the first sheet.
- **Reflection at the Brewster angle:** $\tan\theta_B=\dfrac{n_2}{n_1}$. The wave with E **parallel** to the plane of incidence is not reflected, so the reflected light is fully polarised (perpendicular). Reflected and refracted rays make 90°.
- **Double refraction** (calcite): ordinary and extraordinary rays.
- **Quarter-wave plate** (90°): linear ↔ circular. **Half-wave plate** (180°): turns the direction of linear light.

::: example Brewster angle
**Question.** Find the Brewster angle from air to glass ($n=1.5$).

**Step 1.** *Formula.* $\tan\theta_B=\dfrac{n_2}{n_1}$.

**Step 2.** *Put in.* $\dfrac{1.5}1=1.5$.

**Step 3.** *Which angle has this tangent?* $\tan^{-1}(1.5)=\mathbf{56.3°}$.
:::

::: example two polaroids
**Question.** Unpolarised light of 100 W/m² passes two polaroids at 60°. What comes out?

**Step 1.** *The first sheet* lets half of unpolarised light through: $100\div2=50$ W/m².

**Step 2.** *The second sheet follows Malus:* $I=I_0\cos^2\theta$.

**Step 3.** *Put in.* $\cos60°=0.5$, and its square is 0.25.

**Step 4.** $50\times0.25=\mathbf{12.5\ W/m^2}$.
:::

## Interference

Two waves add. They must be **coherent**: the same frequency and a constant phase difference.

$$I=I_1+I_2+2\sqrt{I_1I_2}\cos\phi$$

- **Bright:** path difference $=m\lambda$. **Dark:** $(m+\frac12)\lambda$.
- **Young's double slit:** fringe width $w=\dfrac{\lambda D}d$.
- Visibility $=\dfrac{I_{max}-I_{min}}{I_{max}+I_{min}}$.

**Thin film** (thickness $t$, index $n$): the extra path is $2nt\cos r$. A reflection at a **denser** medium adds an extra $\lambda/2$. So a very thin soap film looks **black** in reflection.

**Anti-reflection coating:** thickness $\dfrac\lambda{4n}$ and index $n=\sqrt{n_1n_2}$. Used on lenses and solar cells.

**Newton's rings:** dark ring radius $r=\sqrt{mR\lambda}$. **Michelson interferometer:** moving the mirror by $\lambda/2$ moves one fringe.

::: example double slit
**Question.** $\lambda=600$ nm, slits 0.3 mm apart, screen at 1 m. Find the fringe width.

**Step 1.** *Formula.* $w=\dfrac{\lambda D}d$.

**Step 2.** *Everything in metres.* 600 nm = $600\times10^{-9}$ m, 0.3 mm = $0.3\times10^{-3}$ m, D = 1 m.

**Step 3.** *Put in.* $w=\dfrac{600\times10^{-9}\times1}{0.3\times10^{-3}}=2\times10^{-3}$ m.

**Step 4.** *Change m into mm.* $\mathbf{2\ mm}$.
:::

## Coherence

- **Temporal coherence:** how long the wave stays in step with itself. **Coherence time** $\tau_c\approx\dfrac1{\Delta\nu}$. **Coherence length** $L_c=c\tau_c=\dfrac{\lambda^2}{\Delta\lambda}$.
- **Spatial coherence:** in step across the width of the beam.

A laser has a coherence length of centimetres to kilometres; a lamp only micrometres.

## Diffraction

Waves bend round edges. It is strong when the opening is about as large as the wavelength.

- **Single slit** (width $a$): **dark** at $a\sin\theta=m\lambda$. The central bright band is twice as wide as the others.
- **Grating** (spacing $d$): **bright** at $d\sin\theta=m\lambda$. Resolving power $=mN$.
- **Circular opening:** smallest angle that can be separated (**Rayleigh**): $\theta=\dfrac{1.22\lambda}D$. A larger telescope sees finer detail.

**Fresnel** (near the object, curved waves) or **Fraunhofer** (far away, plane waves).

::: check Which phenomenon proves that light is a transverse wave?
**Polarisation.** Longitudinal waves such as sound cannot be polarised.
:::

::: exam
Circular or elliptical (check both conditions), Brewster angle, coherence length $\lambda^2/\Delta\lambda$, and definitions in assertion-reason form.
:::

::: mistake
- **"90° apart means circular."** The sizes must also be equal.
- **Swapping slit formulas.** Single slit $m\lambda$: dark. Grating $m\lambda$: bright.
- **"Frequency changes in glass."** It does not.
:::

::: summary
- $n_1\sin\theta_1=n_2\sin\theta_2$; $\sin\theta_c=n_2/n_1$.
- Linear, circular (equal, 90°), elliptical.
- Malus $\cos^2\theta$; $\tan\theta_B=n_2/n_1$.
- Bright: $m\lambda$; fringe $\lambda D/d$; coating $\lambda/4n$.
- $L_c=\lambda^2/\Delta\lambda$.
- Single slit dark $a\sin\theta=m\lambda$; Rayleigh $1.22\lambda/D$.
:::
