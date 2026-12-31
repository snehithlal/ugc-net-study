## The story

::: story The box of building blocks
To make a new toy, a factory cuts a metal mould that costs a fortune. That is fine for a million toys. But you want to try only **one**, today. So you take a box of building blocks and join them on the table. If the idea is wrong, you pull them apart and try again.

Making a custom chip is the mould. A **programmable logic device** is the box of blocks. It leaves the factory without a job. **You** decide what it becomes. Today an FPGA may work inside a satellite, and its job can even be changed after launch.
:::

## Why programmable?

::: define Programmable logic device
Definition: A programmable logic device (PLD) is an integrated circuit whose logic function is set by the user after production.
Explanation: **PROM:** fixed AND, programmable OR. **PAL:** programmable AND, fixed OR. **PLA:** both programmable.
Simple example: A box of building blocks instead of a finished toy.
Scientific example: Full adder in a PLA: 7 product terms, 2 outputs.
:::

Before this, a board had dozens of 74xx chips. One PLD replaces them: less space, less wiring, better reliability, easy to change, and it hides the design.

Every logic function is a **sum of products**. So a chip needs an **AND array** followed by an **OR array**. The question is only: which of them can be programmed?

{{fig:pla}}

| Device | AND array | OR array | Note |
|---|---|---|---|
| **PROM** | **fixed** (full decoder) | **programmable** | all minterms; wastes space for many inputs |
| **PAL** | **programmable** | **fixed** | fast, cheap, popular |
| **PLA** | **programmable** | **programmable** | most flexible, a little slower |

Memory: in PA**L** the OR is **L**ocked. PL**A** = **A**ll programmable.

::: example size of a PLA
**Question.** A PLA has 16 inputs, 48 product terms and 8 outputs. How many programmable links?

**Step 1.** *AND array.* Each term may use each input or its inverse: $2\times16=32$ lines. With 48 terms: $32\times48=1536$.

**Step 2.** *OR array.* Each of the 8 outputs may use each term: $48\times8=384$.

**Step 3.** *Together.* $1536+384=\mathbf{1920}$ (plus 8 for output inversion, if present).

**Shortcut.** (2 × inputs + outputs) × terms = $40\times48$.
:::

**GAL:** an erasable PAL (E²CMOS) with an **output macrocell (OLMC)**. The macrocell can be combinational or registered, active high or low.

**Sequential PLD:** AND-OR arrays with **flip-flops** at the outputs and feedback into the array, so it can be a state machine or counter. Examples: PAL16R8 (8 registered outputs), GAL22V10. **FPLS** (field programmable logic sequencer) is a PLA with flip-flops.

## CPLD

Several PAL-like blocks on one chip, joined by a central **programmable interconnect matrix**.

- Non-volatile (EEPROM/flash): **works at once** after power on.
- **Predictable delay**.
- Hundreds to a few thousands of gates.
- Good for control, decoding, fast wide logic.

## FPGA

::: define Field programmable gate array
Definition: A field programmable gate array (FPGA) is a chip with an array of configurable logic blocks and programmable connections between them.
Explanation: A logic block holds **look-up tables** (LUT) and flip-flops. A LUT with $k$ inputs is a $2^k\times1$ memory. Mostly SRAM based, so it must be loaded at every start.
Simple example: A town of empty workshops with free choice of roads.
Scientific example: A 4-input LUT has 16 bits and can realise $2^{16}=65536$ different functions.
:::

**Field programmable gate array:** a sea of small blocks, with wires and switches between them.

1. **CLB** (configurable logic block): **look-up tables (LUT)**, flip-flops, multiplexers.
2. **Programmable interconnect:** switch matrices.
3. **I/O blocks.**
4. Extra: block RAM, DSP multipliers, clock managers (PLL), even full processors.

A **k-input LUT** is a small memory of $2^k$ bits that holds a truth table. So it can make **any** function of $k$ variables. A 4-input LUT stores 16 bits.

| Programming technology | Volatile? | Re-programmable? |
|---|---|---|
| **SRAM** (most FPGAs) | **yes**: needs loading at each power on | yes |
| **Flash / EEPROM** | no | yes |
| **Antifuse** | no | **no** (once); safe from radiation |

| | CPLD | FPGA |
|---|---|---|
| Basic block | macrocell (AND-OR) | LUT + flip-flop |
| Size | small | very large |
| Flip-flops | few | many |
| Delay | fixed, known | depends on routing |
| Memory type | non-volatile | usually SRAM |
| Best for | glue logic, control | signal processing, prototypes |

**FPGA or ASIC?** FPGA: no mask cost, ready today, can be changed. ASIC: faster, less power, cheaper per piece in very large numbers.

**Design flow:** HDL → simulation → **synthesis** → mapping → place and route → **bitstream** → load the chip (through **JTAG**).

::: check You sell only 200 pieces a year and may need to correct the logic later. ASIC or FPGA?
**Idea.** Compare the costs.

- **ASIC:** masks and design cost crores once, but each piece is cheap. It can never be changed.
- **FPGA:** no first cost, each piece is dearer. It can be loaded again.

**Answer.** **FPGA**, for small numbers and for later corrections.

**Shortcut.** Break-even number = first cost of the ASIC ÷ saving on each piece. ₹1 crore ÷ ₹1000 = 10,000 pieces. Below it, take the FPGA.
:::

## Also asked in the exam

| Device | AND | OR |
|---|---|---|
| PROM, EPROM | fixed | programmable |
| PLA | programmable | programmable |
| PAL | programmable | fixed |
| GAL | programmable | fixed, output cell programmable |

**Steps for a PLA:** program table, AND matrix, OR matrix, invert or non-invert.

**From simple to complex:** PAL → SPLD → CPLD → FPGA. SPLD is the family name for small devices (PROM, PLA, PAL, GAL). A CPLD joins several of them on one chip. An FPGA has thousands of small logic blocks.

::: exam
"Which array is fixed", LUT size, FPGA against CPLD, and volatile or not.
:::

::: shortcut
- **PROM size:** $2^{\text{inputs}}\times\text{outputs}$. Full adder: 8 × 2.
- **PAL: AND programmable. PLA: both. PROM: OR.** Think "PLA = **a**ll".
- **LUT with $k$ inputs:** $2^k$ bits, every function.
:::

::: mistake
- **PAL with a programmable OR.** Its OR is fixed.
- **"All FPGAs keep their program."** SRAM types lose it.
- **"A LUT is made of AND gates."** It is a small memory.
:::

::: summary
- PROM: fixed AND, prog. OR. PAL: prog. AND, fixed OR. PLA: both.
- CPLD: PAL blocks + matrix, non-volatile, fixed delay.
- FPGA: LUTs + flip-flops + routing; mostly SRAM, loaded at start.
- k-input LUT = $2^k$ bits = any function of k variables.
- Antifuse: once only.
:::
