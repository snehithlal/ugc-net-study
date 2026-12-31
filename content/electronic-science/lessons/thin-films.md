## The story

::: story Steam on a cold mirror
After a hot bath the mirror is covered with a thin, even layer of water. The water travelled as vapour and settled as a film.

Making a **thin film** is the same idea. Turn a material into vapour, let it travel, and let it settle on a cool surface. If you turned it into vapour by **heat or by hitting it**, it is a *physical* method. If the film was born from a **chemical reaction** of gases on the surface, it is a *chemical* method. Your spectacles, the inside of a chips packet and every microchip carry such films.
:::

## Two families

::: define Thin film
Definition: A thin film is a layer of material with a thickness from less than a nanometre to a few micrometres, deposited on a substrate.
Explanation: **PVD**: atoms travel physically from a source. **CVD**: a chemical reaction of gases forms the film on the surface.
Simple example: A coat of paint on a wall, but a thousand times thinner.
Scientific example: A gate oxide has 1 to 2 nm, a metal layer about 500 nm.
:::

| Physical (PVD) | Chemical (CVD and others) |
|---|---|
| Thermal evaporation | APCVD, LPCVD |
| Electron beam evaporation | PECVD |
| Sputtering | MOCVD, ALD |
| Pulsed laser deposition | Spin coating, sol-gel, electroplating |

A thin film is usually below about 1 µm. It grows by one of three ways: **island (Volmer-Weber)**, **layer by layer (Frank-van der Merwe)**, or **layer plus island (Stranski-Krastanov)**.

## Evaporation

::: define Thermal evaporation
Definition: Thermal evaporation is the deposition of a film by heating a material in vacuum until its atoms evaporate and condense on a cooler substrate.
Explanation: A high vacuum (below $10^{-5}$ torr) makes the **mean free path** longer than the way, so atoms fly straight.
Simple example: Steam from a pot makes drops on the cold window.
Scientific example: Aluminium boils off a tungsten wire. An alloy may change its composition, because one metal evaporates faster.
:::

The material is heated in **high vacuum** ($10^{-5}$ to $10^{-7}$ torr) until it evaporates, and it settles on the wafer.

Why vacuum? So that atoms travel straight without hitting gas (a long **mean free path**) and the film stays clean.

$$\lambda(cm)\approx\frac{5\times10^{-3}}{P(torr)}$$

- **Resistive heating:** a tungsten boat or filament. Simple, good for Al and Au. The boat may contaminate the film.
- **Electron beam:** electrons heat only a small spot, and the crucible is water-cooled. Works for **high melting point** materials (W, Ta, SiO₂) and is purer.

Weak points: poor **step coverage** (atoms come in straight lines, so walls are thin), and **alloys change their composition**, because each metal evaporates at its own rate.

## Sputtering

::: define Sputtering
Definition: Sputtering is the ejection of atoms from a solid target by the bombardment with energetic ions, usually argon.
Explanation: The **sputter yield** is the number of atoms ejected for each ion. Conductors: DC. Insulators: **RF** (13.56 MHz), because DC would charge the target.
Simple example: A cricket ball thrown on a heap of sand makes sand fly.
Scientific example: It keeps the composition of alloys, and it covers steps better than evaporation.
:::

Argon **plasma** is made between two plates. Ar⁺ ions hit the **target** (cathode) and knock out atoms, like a snooker ball. The atoms settle on the wafer.

- **DC sputtering:** only for **conducting** targets.
- **RF sputtering (13.56 MHz):** for **insulators** too, because the alternating voltage stops charge from building up.
- **Magnetron sputtering:** a magnet traps electrons near the target. More ions, faster deposition, lower pressure.
- **Reactive sputtering:** add O₂ or N₂ to make oxides or nitrides, such as TiN.

**Sputter yield** = atoms knocked out ÷ ions arriving.

Good points: keeps the **composition of alloys**, sticks well, better step coverage, works for high melting point materials.

## Chemical vapour deposition (CVD)

::: define Chemical vapour deposition
Definition: Chemical vapour deposition (CVD) is the formation of a solid film on a heated substrate by the chemical reaction of gases.
Explanation: Low temperature: the **reaction** limits the rate. High temperature: the **supply of gas** limits it.
Simple example: Soot that a candle leaves on a plate.
Scientific example: Silane SiH₄ → Si + 2H₂ at about 620 °C gives polysilicon for gates.
:::

Gases react on the hot wafer and leave a solid film.

$$SiH_4\to Si+2H_2\qquad SiH_4+O_2\to SiO_2+2H_2\qquad3SiH_2Cl_2+4NH_3\to Si_3N_4+6HCl+6H_2$$

| Type | Pressure and temperature | Note |
|---|---|---|
| APCVD | 1 atm | fast, less even |
| **LPCVD** | 0.1 to 1 torr, 550 to 850 °C | very even, polysilicon and nitride |
| **PECVD** | plasma, 200 to 400 °C | low temperature, over metal layers |
| MOCVD | metal-organic gases | LEDs, lasers |
| **ALD** | one gas at a time | one atomic layer per cycle, perfect coverage |

CVD has two limits. At **low** temperature the surface reaction limits the rate. At **high** temperature the supply of gas limits it.

::: check Aluminium wiring is already on the wafer. Which method would you use to put nitride over it?
**Idea.** Compare the temperature of the method with the melting point of aluminium.

**Step 1.** Aluminium melts at 660 °C, and suffers above about 450 °C.

**Step 2.** LPCVD nitride needs about 800 °C: impossible.

**Step 3.** PECVD: the plasma breaks the gas molecules, so about 300 °C is enough.

**Answer.** **PECVD.**

**Easy way to remember.** AP = quick, not even. LP = even, hot. PE = **cool**, after the metal.
:::

## Sheet resistance

::: define Sheet resistance
Definition: Sheet resistance is the resistance of a square piece of a thin film, measured between two opposite sides. Its unit is ohm per square.
Explanation: $R_s=\dfrac\rho t$. The size of the square does not matter, because length and width cancel.
Simple example: A larger square is longer, but also wider: the same.
Scientific example: The **four-point probe** measures it: $R_s=4.53\,\dfrac VI$.
:::

For a thin film, the thickness is fixed, so we join it with resistivity:

$$R_s=\frac{\rho}{t}\quad(\Omega/\square)\qquad R=R_s\frac LW$$

$L/W$ is the **number of squares**. A square of any size has the same resistance. This surprises everyone at first: a larger square is longer but also wider.

It is measured with a **four point probe**: outer probes carry current and inner probes read voltage, so contact resistance does not matter.

$$R_s=4.532\,\frac VI$$

::: example a film resistor
**Question.** $R_s=50$ Ω/□, length 200 µm, width 10 µm. Find R.

**Step 1.** *Count the squares.* Length ÷ width: $200\div10=20$ squares.

**Step 2.** *Formula.* R = sheet resistance × squares.

**Step 3.** *Put in.* $50\times20=1000$ Ω $=\mathbf{1\ k\Omega}$.
:::

## Thin film devices

- **Resistors:** nichrome, tantalum nitride, cermet. **Laser trimming** cuts a notch, which narrows the path, so the resistance only goes **up**.
- **Capacitors:** metal-insulator-metal with SiO₂, Ta₂O₅ or Al₂O₃. $C=\varepsilon A/t$.
- **Inductors:** flat spirals, only a few nH.
- **Thin film transistor (TFT):** amorphous silicon, polysilicon or IGZO on glass; used in every LCD.
- **Solar cells:** a-Si, CdTe, CIGS.

**Thin or thick film?** The difference is the **method**, not only the thickness. Thick films (5 to 50 µm) are paste printed through a screen and fired. They are cheaper and less exact.

Thickness is measured with a quartz crystal monitor (its frequency falls as mass is added), ellipsometer, stylus profiler or interference.

**A thin-film device is active or passive.** *Active:* thin-film transistor, thin-film solar cell. *Passive:* **thin-film resistor**, thin-film capacitor, thin-film inductor (a flat spiral, only small values), and the conducting lines between them.

## Also asked in the exam

**Time for one monolayer:** it is proportional to $N_s/P$ (places on the surface divided by pressure). At 10⁻⁶ torr it is about 1 second.

**Evaporation rate:** $4.43\times10^{-4}\sqrt{M/T}\;P_e$ g/cm²·s, with the pressure in pascal ($5.83\times10^{-2}$ for torr).

::: exam
Evaporation against sputtering, RF for insulators, squares and sheet resistance, trimming of resistors.
:::

::: shortcut
- **$R=R_s\times$ number of squares.** 100 µm × 5 µm = 20 squares; with 10 Ω each 200 Ω.
- **Mean free path:** $\dfrac{0.05}{P(\text{torr})}$ mm for air: at $10^{-5}$ torr some metres.
- **PVD = physical: evaporation, sputtering. CVD = chemical.**
:::

::: mistake
- **"A bigger square has a bigger resistance."** All squares are equal.
- **"DC sputtering works for SiO₂."** Insulators need RF.
- **"Trimming can lower the resistance."** It only raises it.
:::

::: summary
- PVD: evaporation, e-beam, sputtering. CVD: reaction on the surface.
- Vacuum gives long free path and clean films.
- Sputtering: Ar⁺ hits target, keeps alloy composition; RF for insulators; magnetron is faster.
- LPCVD even; PECVD low temperature; ALD one layer at a time.
- $R_s=\rho/t$, $R=R_sL/W$, four point probe 4.532 V/I.
:::
