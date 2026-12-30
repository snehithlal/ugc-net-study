## The story

::: story The doctor's four tests
A patient comes to a doctor. An **X-ray** shows how the bones are arranged. A **camera** shows the skin. A **scan** looks through the body. A **blood test** tells what is inside.

A new film or crystal is also a patient. **XRD** shows how its atoms are arranged. **SEM** is the camera that shows its surface. **TEM** looks through it and can even see rows of atoms. **EDX** is the blood test: it names the elements. If you remember this doctor, you can answer most questions on this topic.
:::

## XRD: how are the atoms arranged?

X-rays have a wavelength of about 0.1 nm, close to the distance between atoms. So crystal planes reflect them like many mirrors. The reflections add up only at special angles. This is **Bragg's law**:

$$n\lambda=2d\sin\theta$$

- $d$ = distance between planes, $\theta$ = angle between the beam and the **plane**.
- The instrument plots intensity against $2\theta$. Be careful to divide by 2.
- The usual source is **Cu Kα**, $\lambda=0.154$ nm.

For a cubic crystal: $d=\dfrac{a}{\sqrt{h^2+k^2+l^2}}$.

What XRD tells: crystal structure, phase, lattice constant, strain, and **grain size** by **Scherrer's formula**:

$$D=\frac{0.9\lambda}{\beta\cos\theta}$$

$\beta$ is the peak width at half height, in **radians**. **Wider peak = smaller grains.** Sharp peaks mean a good crystal. A broad hump means amorphous.

::: example plane spacing
**Question.** Cu Kα X-rays (0.154 nm) give a first order peak at $2\theta=28.4°$. Find $d$.

**Step 1.** $\theta=14.2°$, $\sin\theta=0.245$.

**Step 2.** $d=\dfrac{0.154}{2\times0.245}=\mathbf{0.314\ nm}$. This is the (111) plane of silicon.
:::

## Why electrons are better than light

A microscope cannot show details much smaller than half its wavelength. Visible light has 400 to 700 nm. Fast electrons have a far shorter wavelength:

$$\lambda=\frac{h}{\sqrt{2meV}}=\frac{1.226}{\sqrt V}\text{ nm}$$

At 10 kV this is only 0.012 nm.

## SEM: what does the surface look like?

The **scanning electron microscope** moves a thin beam (1 to 30 keV) over the sample line by line, like reading a page. The sample gives out signals:

| Signal | Tells |
|---|---|
| **Secondary electrons** (low energy, from the top few nm) | shape of the surface |
| **Backscattered electrons** | heavier elements look brighter |
| **X-rays** | which elements (used by EDX) |

- Magnification to about 300,000; resolution about 1 to 10 nm.
- Gives a 3D-like picture with great **depth of field**.
- **Insulators charge up**, so they are coated with a thin layer of gold or carbon.
- Needs vacuum.

## TEM: what is inside?

The **transmission electron microscope** sends a strong beam (100 to 300 keV) **through** the sample.

- The sample must be extremely thin, below about **100 nm**. Preparing it is the hard part.
- Resolution below 0.1 nm: single **rows of atoms** can be seen (HRTEM).
- It also gives an **electron diffraction** pattern (SAED): spots for a single crystal, sharp rings for polycrystalline, blurred rings for amorphous.
- Shows dislocations, interfaces, thickness of a gate oxide.

| | SEM | TEM |
|---|---|---|
| Sees | surface | inside |
| Electrons | scattered back from it | pass through it |
| Voltage | 1 to 30 kV | 100 to 300 kV |
| Sample | thick is fine | thinner than 100 nm |
| Resolution | 1 to 10 nm | below 0.1 nm |
| Picture | looks 3D | flat 2D |

## EDX: which elements?

**Energy dispersive X-ray analysis** (EDX or EDS) is attached to an SEM or TEM. The beam knocks out an inner electron. An outer electron falls into the gap and an X-ray comes out. Its energy is a **fingerprint** of the element (**Moseley's law**: $\sqrt\nu\propto Z$).

- Gives elements and their approximate percentage (about 0.1 to 1% limit).
- Weak for **light elements** (H, He, Li cannot be seen).
- Does not tell the chemical bond.

## Others worth a line

- **AFM:** a sharp tip feels the surface; works for insulators; real height in nm.
- **STM:** uses the tunnelling current; needs a conducting sample.
- **XPS (ESCA):** photoelectrons; elements **and** chemical state of the top 10 nm.
- **SIMS:** knocks out ions and weighs them; best for **doping profiles** (ppm to ppb).
- **RBS:** helium ions bounce back; composition with depth.
- **Raman, FTIR:** bonds. **PL:** band gap. **Hall:** carriers.

::: check You must find the depth profile of boron in silicon at $10^{16}$ cm⁻³. EDX or SIMS?
**SIMS.** $10^{16}$ in $5\times10^{22}$ is 0.2 ppm. EDX cannot see below about 0.1%.
:::

::: exam
Match the technique with what it tells, Bragg's law numbers, the thin sample needed for TEM, and "EDX gives elements, not structure".
:::

::: mistake
- **Using $2\theta$ in Bragg's law.** Halve it first.
- **Degrees in Scherrer's formula.** $\beta$ must be in radians.
- **"SEM sees atoms."** That is TEM (or STM).
:::

::: summary
- XRD: structure, $n\lambda=2d\sin\theta$, $D=0.9\lambda/\beta\cos\theta$.
- SEM: surface, secondary electrons. TEM: inside, sample below 100 nm.
- EDX: elements by X-ray energy.
- $\lambda_e=1.226/\sqrt V$ nm.
- SIMS: doping profile. AFM: height. XPS: chemical state.
:::
