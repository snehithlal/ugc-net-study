## The story

::: story The doctor's four tests
A patient comes to a doctor. An **X-ray** shows how the bones are arranged. A **camera** shows the skin. A **scan** looks through the body. A **blood test** tells what is inside.

A new film or crystal is also a patient. **XRD** shows how its atoms are arranged. **SEM** is the camera that shows its surface. **TEM** looks through it and can even see rows of atoms. **EDX** is the blood test: it names the elements. If you remember this doctor, you can answer most questions on this topic.
:::

## XRD: how are the atoms arranged?

::: define X-ray diffraction
Definition: X-ray diffraction (XRD) is a method that finds the crystal structure of a material from the directions in which it reflects X-rays.
Explanation: **Bragg's law** $n\lambda=2d\sin\theta$: waves from neighbouring planes add only if their path difference is a whole number of wavelengths.
Simple example: Soldiers in rows: only from certain directions do you look through the lines.
Scientific example: Cu-Kα has 0.154 nm. A peak at $\theta=14.2°$ gives $d=\dfrac{0.154}{2\sin14.2°}=0.314$ nm: silicon (111).
:::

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

**Step 1.** *The plot shows 2θ.* Halve it: $\theta=14.2°$.

**Step 2.** *Bragg's law.* $n\lambda=2d\sin\theta$. First order: n = 1.

**Step 3.** *Make d the subject.* $d=\dfrac\lambda{2\sin\theta}$.

**Step 4.** *Put in.* $\sin14.2°=0.245$. $d=\dfrac{0.154}{2\times0.245}=\mathbf{0.314\ nm}$.

**Meaning.** This is the (111) plane of silicon.
:::

## Why electrons are better than light

A microscope cannot show details much smaller than half its wavelength. Visible light has 400 to 700 nm. Fast electrons have a far shorter wavelength:

$$\lambda=\frac{h}{\sqrt{2meV}}=\frac{1.226}{\sqrt V}\text{ nm}$$

At 10 kV this is only 0.012 nm.

## SEM: what does the surface look like?

::: define Scanning electron microscope
Definition: A scanning electron microscope (SEM) forms an image of a surface by scanning it with a focused electron beam and collecting the emitted electrons.
Explanation: **Secondary** electrons show the shape. **Back-scattered** electrons show heavy and light elements.
Simple example: A torch moved over a wall in the dark, line by line.
Scientific example: Resolution about 1 to 10 nm. An insulator must be coated with gold, or it charges.
:::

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

::: define Transmission electron microscope
Definition: A transmission electron microscope (TEM) forms an image from electrons that have passed through a very thin specimen.
Explanation: The specimen must be thinner than about 100 nm. Its electrons have 100 to 300 keV.
Simple example: Light through a slide in a projector.
Scientific example: Resolution about 0.1 nm: single rows of atoms.
:::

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

::: define Energy dispersive X-ray analysis
Definition: Energy dispersive X-ray analysis (EDX) identifies the elements of a sample from the energies of the X-rays it emits under an electron beam.
Explanation: The beam knocks out an inner electron, an outer one falls in, and the difference leaves as an X-ray. **Moseley's law**: $\sqrt\nu\propto(Z-b)$.
Simple example: Each bell has its own tone, so you know the bell without seeing it.
Scientific example: A line at 1.74 keV means silicon, at 8.05 keV copper.
:::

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
**Idea.** Compare the amount with the smallest amount that each method can see.

**Step 1.** Silicon has $5\times10^{22}$ atoms in 1 cm³. Share of boron: $\dfrac{10^{16}}{5\times10^{22}}=2\times10^{-7}=0.2$ ppm.

**Step 2.** EDX sees from about 0.1% = 1000 ppm: 5000 times too little. Boron is also very light. SIMS sees down to ppb and removes layer after layer.

**Answer.** **SIMS.**

**Easy way to remember.** Crystal structure: XRD. Shape of a surface: SEM, AFM. Rows of atoms: TEM. Elements: EDX, XPS. Depth profile of dopants: **SIMS**.
:::

::: exam
Match the technique with what it tells, Bragg's law numbers, the thin sample needed for TEM, and "EDX gives elements, not structure".
:::

::: shortcut
- **Bragg uses θ, the plot shows 2θ.** Halve it first.
- **Cubic:** $d=\dfrac a{\sqrt{h^2+k^2+l^2}}$. (111): $\dfrac a{1.732}$.
- **Broad peak = small grains** (Scherrer: $\dfrac{0.9\lambda}{\beta\cos\theta}$).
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
