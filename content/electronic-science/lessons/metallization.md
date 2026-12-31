## The story

::: story Building a city on a stamp
Imagine a city with a billion houses on a postage stamp. Three problems appear at once. Neighbours must not hear each other, so we need **walls**. Everyone needs **roads** to reach others. And the whole city must be put in a strong **box** with doors to the outside world.

Walls are **isolation**. Roads are **metallisation**. The box is **packaging and bonding**. The transistor gets all the fame, but in a modern chip the roads cause most of the delay.
:::

## Isolation: walls between devices

::: define Device isolation
Definition: Device isolation is the electrical separation of neighbouring devices on the same chip.
Explanation: By a reverse biased junction, by thick oxide (**LOCOS**), or by a trench filled with oxide (**STI**).
Simple example: Walls between the flats of a house.
Scientific example: LOCOS loses area by the "bird's beak". STI does not, so it is used below 0.25 µm.
:::

**1. Junction isolation.** Each device sits in its own n-type island surrounded by p-type. The junction is kept **reverse biased**, so no current passes. Simple, but wastes area and adds capacitance. Used in bipolar ICs.

**2. LOCOS** (LOCal Oxidation of Silicon). The active area is covered with **silicon nitride (Si₃N₄)**, which oxygen cannot pass. A thick **field oxide** grows only in the open places. A thin **pad oxide** under the nitride relieves stress. Oxygen creeps a little under the nitride edge and lifts it. The shape looks like a **bird's beak**, and it wastes space.

**3. Shallow trench isolation (STI).** Etch a narrow trench, fill it with oxide, and polish flat with **CMP** (chemical mechanical polishing). No bird's beak and high density. Used below 0.25 µm.

**4. Dielectric isolation / SOI** (silicon on insulator). The device sits on an oxide layer. Very low leakage and no latch-up, but expensive.

{{fig:locos-sti}}

## Making NMOS and CMOS

**NMOS steps:** p-type wafer → field oxide → thin gate oxide → polysilicon gate → n⁺ source and drain (the gate itself is the mask: **self-aligned**) → oxide → contact holes → metal → passivation.

**CMOS** needs both transistors on one wafer. The pMOS needs n-type silicon, so an **n-well** is made in the p-type wafer. (A p-well or a twin-tub is also possible.)

n-well CMOS in order:

1. n-well implant and drive-in
2. Field oxide (LOCOS or STI)
3. Gate oxide and polysilicon gate
4. n⁺ implant (nMOS source and drain)
5. p⁺ implant (pMOS source and drain)
6. Contacts, metal, passivation

**Latch-up:** the layers of CMOS form hidden pnp and npn transistors. Together they act like an SCR. If triggered, they short the supply to ground and the chip may burn. Prevention: **guard rings**, many well and substrate contacts, an epitaxial layer, trenches, SOI.

## Metallisation: the roads

::: define Metallisation
Definition: Metallisation is the deposition and patterning of metal layers that connect the devices of a chip with each other and with the outside.
Explanation: The metal needs low resistivity, good adhesion, and resistance against **electromigration**: the movement of metal atoms caused by the flow of electrons.
Simple example: The roads between the houses of a town.
Scientific example: Aluminium 2.7 µΩ·cm, copper 1.7 µΩ·cm. So copper wires are quicker and live longer.
:::

A good wiring metal has low resistance, sticks to SiO₂, makes ohmic contact, is easy to pattern, and lasts long.

**Aluminium** ($\rho=2.7$ µΩ·cm) was used for decades. Two problems:

- **Junction spiking:** silicon dissolves in hot aluminium, and aluminium goes down as spikes and may short the junction. Cure: add **1% silicon** to the aluminium, or a **barrier layer** (TiN).
- **Electromigration:** at high current density, electrons push metal atoms along, like a river moving stones. Gaps and lumps appear and the line breaks. Cure: add 2 to 4% **copper**, or change to copper.

**Black's equation** gives the lifetime: $MTTF=AJ^{-2}e^{E_a/kT}$. Double the current density and the life becomes one quarter.

**Copper** ($\rho=1.7$ µΩ·cm) has lower resistance and resists electromigration better. But it cannot be dry-etched easily and it diffuses into silicon. So it uses:

- the **damascene** process: etch a trench in the oxide, fill it with copper by electroplating, polish with CMP;
- a **barrier** of Ta/TaN around it.

**Interconnect delay** is $RC$. To reduce it: copper (low R) and **low-k** dielectrics (low C). **Silicides** (TiSi₂, CoSi₂, NiSi) lower the resistance of polysilicon and contacts. **Tungsten** plugs fill the small vertical holes (vias).

::: example electromigration
**Question.** A line lasts 10 years at a current density J. How long at 2J, at the same temperature?

**Step 1.** *Rule (Black).* Life goes with $\dfrac1{J^2}$.

**Step 2.** *The current is 2 times larger.* $2^2=4$, so the life is 4 times shorter.

**Step 3.** *Put in.* $\dfrac{10}4=\mathbf{2.5\text{ years}}$.
:::

## Packaging: the box

::: define Packaging
Definition: Packaging is the enclosure of a chip in a housing that protects it, connects it electrically and leads away its heat.
Explanation: Chip and pins are joined by **wire bonding** (gold or aluminium wires) or **flip chip** (solder balls).
Simple example: The shell of a nut, with a door and a chimney.
Scientific example: DIP for the hobby board, BGA with hundreds of balls for processors.
:::

1. **Wafer test:** probes check each die. Bad ones are marked.
2. **Dicing:** the wafer is cut into dies with a diamond saw.
3. **Die attach (die bonding):** the die is fixed to the package with epoxy or a gold-silicon **eutectic** (melts at 363 °C).
4. **Wire bonding:** thin gold, aluminium or copper wires join the pads to the package pins.
   - **Thermocompression:** heat + pressure (about 300 °C).
   - **Ultrasonic:** vibration + pressure, at room temperature, good for aluminium (wedge bond).
   - **Thermosonic:** heat + ultrasound (about 150 °C), gold ball bond. The most common.
5. **Encapsulation:** plastic or ceramic. Then final test.

**Flip chip:** the die is turned face down on **solder bumps**. Shorter paths, more pins, better heat removal.

**Yield** = good dies ÷ total dies. Poisson model: $Y=e^{-AD}$, with area $A$ and defect density $D$. Large chips have lower yield.

Integration scale: SSI (≤ about 10 gates), MSI (to 100), LSI (to 10,000), VLSI (above).

::: check Why is a large chip much more expensive than two chips of half its size?
**Formula.** Yield $Y=e^{-AD}$, with area $A$ and defect density $D$.

**Example with numbers.** $D=0.5$ defects in 1 cm².

**Step 1.** Chip of 1 cm²: $Y=e^{-0.5}=61\%$.

**Step 2.** Chip of 2 cm²: $Y=e^{-1}=37\%$.

**Step 3.** From the same area, 100 small chips give 61 good ones. The 50 large ones give only 18.

**Answer.** The large chip costs **more than twice** as much, because one dust particle kills the whole of it.

**Shortcut.** Double the area → **square** the yield: $0.61^2=0.37$.
:::

## What the papers keep asking

1. **Isolation, match:** junction isolation: simple, large area, extra capacitance. LOCOS: **bird's beak**. STI (shallow trench): modern, dense, no bird's beak. Trench or SOI: best against latch-up.
2. **Order of the nMOS steps:** clean wafer → thick field oxide → open the active area → thin gate oxide → polysilicon gate → n⁺ source and drain → oxide with contact holes → metal → protection layer.
3. **Which metal?** Low resistance, sticks to SiO₂, good contact. **Aluminium** sticks well. **Gold** does not stick to SiO₂ (it needs titanium or chromium below). **Copper** needs a barrier (Ta/TaN), because it moves into silicon.
4. **Size of an IC by gates:** SSI up to 10 (or 12), MSI to 100, LSI 100 to 10,000, VLSI above.
5. **Heat conduction:** gold > copper alloys > silicon > alumina > epoxy.

## More solved examples

::: try delay of a wire
An aluminium line (ρ = 2.7 µΩ·cm) is 1 mm long, 0.5 µm wide and 0.5 µm thick. Find its resistance. What does copper (1.7) give?
---
**Step 1.** $R=\dfrac{\rho L}{Wt}=\dfrac{2.7\times10^{-6}\times0.1}{0.5\times10^{-4}\times0.5\times10^{-4}}=\mathbf{108\ \Omega}$.

**Step 2.** Copper: $108\times\dfrac{1.7}{2.7}=\mathbf{68\ \Omega}$. So the RC delay is 37% smaller.
:::

::: try electromigration
A 1 µm × 0.5 µm aluminium line carries 5 mA. The limit is $10^6$ A/cm². Is it safe?
---
**Step 1.** Area: $10^{-4}\times0.5\times10^{-4}=5\times10^{-9}$ cm².

**Step 2.** $J=\dfrac{0.005}{5\times10^{-9}}=\mathbf{10^6\ A/cm^2}$. Exactly at the limit: **not safe**. Make it wider, or add some copper to the aluminium.
:::

::: try which isolation?
Choose for: (a) an old bipolar IC, (b) a 1 µm CMOS chip, (c) a 65 nm CMOS chip, (d) a chip for radiation in space.
---
**(a)** junction isolation. **(b)** LOCOS. **(c)** STI. **(d)** SOI: each transistor sits on an insulator, so there is no path for latch-up.
:::

## Also asked in the exam

**Isolation facts to match:** LOCOS → **bird's beak**. STI → **inverse narrow width effect** (narrow transistors get a lower threshold). Junction isolation → lowest density of parts. Guard ring → against noise and latch-up.

**Thermal conductivity in packages, high to low:** gold, copper alloys, silicon, alumina, epoxy with silica.

**Isolation walls** between the islands of an IC are p⁺: more doping keeps the depletion regions thin, so two islands never touch. **Interconnections** need low resistivity and low stress.

**Glass that flows.** Before the metal, a layer of oxide with phosphorus is laid down: **phosphosilicate glass (PSG)**. Heated to about 1000 °C it becomes soft and rounds off sharp steps (**reflow**), so the thin aluminium does not break at an edge. Phosphorus also **catches sodium ions**, which would shift the threshold voltage. With boron added (BPSG) it flows at a lower temperature.

**How a transistor is made in an IC:** the epitaxial n-layer is the collector. A P-type diffusion into it makes the **base**, and an N-type diffusion into the base makes the **emitter**. So it is *one diffusion after another*.

**Packages:** **DIL** or DIP (dual in line: two rows of pins, the most popular one in older papers), **TO-5** (round metal can), **flat pack** (thin, military use). Today: surface-mount packages and BGA (balls below the chip).

::: exam
"Bird's beak goes with LOCOS", copper against aluminium, electromigration, matching isolation methods, and the order of self-aligned gate steps.
:::

::: shortcut
- **RC delay ∝ ρ × k.** Copper and low-k both help.
- **Half the wire width and half the height: four times the resistance.**
- **Yield:** area ×2 → square the yield.
:::

::: mistake
- **"Bird's beak appears in STI."** It belongs to LOCOS.
- **"Electromigration is caused by heat alone."** It is caused by current pushing atoms; heat makes it faster.
- **Mixing die bonding and wire bonding.** First the die is glued, then the wires are joined.
:::

::: summary
- Isolation: junction, LOCOS (nitride mask, bird's beak), STI (dense), SOI.
- CMOS needs an n-well; the self-aligned gate masks source and drain.
- Latch-up = hidden SCR; stop it with guard rings.
- Al: spiking (add Si), electromigration (add Cu). Cu: damascene + barrier.
- $MTTF\propto J^{-2}$. Delay = RC: copper and low-k.
- Test, dice, die attach, wire bond, seal. $Y=e^{-AD}$.
:::
