## The story

::: story The architect's plan
Before building a house, an architect first makes a quick sketch: kitchen here, stairs there. No measurements. Later comes the exact plan, with every wall drawn to scale. The builder follows rules: a corridor must be at least one metre wide, a door cannot touch the corner.

A chip is built in the same way. The quick sketch is a **stick diagram**. The exact plan is the **layout**. The builder's rules are the **design rules**. If you draw a metal line thinner than the factory can make, it will break. If you put two lines too close, they will touch.
:::

## The design flow

**Specification → behaviour (HDL) → logic synthesis → circuit → layout → checking → fabrication.**

It is often drawn as **Gajski's Y-chart** with three arms: *behavioural, structural, physical*.

Checks before sending to the factory:

- **DRC** (design rule check): are the sizes and gaps legal?
- **LVS** (layout versus schematic): is the drawing the same circuit?
- **Parasitic extraction** and timing check.

The final file (GDSII) goes to the foundry. This moment is called **tape-out**.

| Style | Note |
|---|---|
| Full custom | every transistor by hand; best result, slowest to design |
| Standard cell | ready-made gates of equal height placed in rows |
| Gate array | transistors already made; only the metal is added |
| FPGA | already finished chip; only programmed |

## Stick diagrams

A stick diagram shows **which layer goes where**, using coloured lines. It has **no scale**: only positions and connections matter.

| Layer | Usual colour |
|---|---|
| n-diffusion | **green** |
| p-diffusion | **yellow** (or brown) |
| polysilicon | **red** |
| metal 1 | **blue** |
| metal 2 | magenta or purple |
| contact, via | **black** dot or cross |
| n-well edge (demarcation line) | brown dashed line |

{{fig:stick}}

Rules for reading it:

1. **Red crossing green = an nMOS transistor.** Red crossing yellow = a pMOS transistor.
2. Two lines of the **same layer** that cross are **connected**.
3. Two lines of **different layers** that cross are **not** connected, unless there is a contact (except poly over diffusion, which makes a transistor).
4. nMOS stay on one side of the demarcation line and pMOS on the other. Diffusion must not cross it. Poly and metal may cross.
5. $V_{DD}$ rail in metal at the top, ground rail at the bottom.

## From logic to CMOS gate

- The **pull-down** network (nMOS) makes the output 0. **AND = series, OR = parallel.**
- The **pull-up** network (pMOS) is the **dual**: series becomes parallel, and parallel becomes series.
- A static CMOS gate always **inverts**, and an $n$-input gate needs **$2n$ transistors**.

::: example count the transistors
**Question.** How many transistors are needed for $F=\overline{AB+C}$ in static CMOS?

**Step 1.** *Count the inputs.* A, B, C: three.

**Step 2.** *Rule.* Each input needs one nMOS and one pMOS: $2\times3=\mathbf6$ transistors.

**Step 3.** *Below (nMOS).* AND = in series, OR = in parallel. So A and B in series, and C beside them.

**Step 4.** *Above (pMOS).* Exactly turned round: A and B in parallel, then C in series.
:::

::: check How many transistors make a 2-input AND gate in static CMOS?
**6.** A NAND needs 4 and an inverter needs 2, because static CMOS cannot make a non-inverting gate directly.
:::

An **Euler path** is one path that passes every transistor once in both networks in the same order. If it exists, the diffusion can be drawn as one unbroken strip, which saves area.

## Design rules

Design rules give the smallest widths, gaps and overlaps that can be made reliably.

- **Lambda (λ) rules (Mead and Conway):** every size is a multiple of $\lambda$, and the smallest channel length is **$2\lambda$**. To move to a smaller process, only change $\lambda$. Easy, but wastes some area.
- **Micron rules:** exact sizes in µm. More compact; used by industry.

Common λ rules:

| Rule | Size |
|---|---|
| Polysilicon width | 2λ |
| Polysilicon spacing | 2λ (3λ in some sets) |
| Diffusion width | 2λ (3λ in some sets) |
| Diffusion spacing | 3λ |
| Metal 1 width and spacing | 3λ and 3λ |
| Contact | 2λ × 2λ |
| Poly over the edge of diffusion (gate extension) | 2λ |
| Diffusion beyond the gate | 2λ or more |
| Poly to unrelated diffusion | 1λ |

Different books differ slightly in some lines. The ones asked most are poly 2λ, contact 2λ × 2λ, metal 3λ.

Why must the poly extend 2λ past the diffusion? If the masks move a little, the gate might not cover the full channel. Then source and drain would be joined directly.

::: example size of a line
**Question.** In a 0.18 µm process, $\lambda=0.09$ µm. What is the minimum metal 1 width with a 3λ rule?

$3\times0.09=\mathbf{0.27\ \mu m}$.
:::

## Sizing

Holes are about 2 to 3 times slower than electrons. So for equal rise and fall time the pMOS is drawn **2 to 3 times wider** than the nMOS. Transistors in series are made wider, because their resistances add.

## Also asked in the exam

**Colours (nMOS):** n-diffusion green, polysilicon red, metal blue, implant yellow, contact black or brown. Red over green makes a transistor.

**Design flow:** functional, logic, circuit, physical design, layout verification. **Floor planning** puts the blocks of the architecture on the chip. The smallest blocks are *leaf cells*.

::: exam
Layer colours, "red crosses green", number of transistors, the meaning of λ, and series or parallel networks.
:::

::: mistake
- **Taking sizes from a stick diagram.** It has no scale.
- **Forgetting the inverter** in AND and OR gates.
- **"Lines that cross always connect."** Only in the same layer or with a contact.
:::

::: summary
- Green n-diffusion, yellow p-diffusion, red poly, blue metal, black contact.
- Red over green = nMOS. Red over yellow = pMOS.
- nMOS: AND series, OR parallel. pMOS is the dual.
- Static CMOS gate: $2n$ transistors, always inverting.
- $L_{min}=2\lambda$. λ rules scale easily; micron rules are compact.
- DRC checks sizes; LVS checks the circuit.
:::
