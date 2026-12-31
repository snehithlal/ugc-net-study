## The story

::: story The desk, the shelf and the storeroom
You are studying. The books you need right now are on your **desk**: small, but instant. More books are on the **shelf**: a few steps away. Everything else is in the **storeroom**: huge, but slow.

A computer is arranged in the same way. The **cache** is the desk, made of fast SRAM. The **main memory** is the shelf, made of DRAM. The **disk or flash** is the storeroom. When you switch off the light, the desk and shelf are cleared (they are **volatile**), but the storeroom keeps everything.
:::

## Size of a memory

::: define Memory capacity
Definition: The capacity of a memory is the number of bits it can store: number of words × bits in each word.
Explanation: $n$ address lines select $2^n$ words. $1K=2^{10}$, $1M=2^{20}$, $1G=2^{30}$.
Simple example: Number of houses in a street × rooms in each house.
Scientific example: $4K\times8$: $2^{12}$ words, 12 address lines, 32,768 bits.
:::

A memory is a table: rows are **words** (chosen by address lines) and columns are **data lines**.

$$\text{Capacity}=2^n\times m\ \text{bits}$$

$n$ address lines, $m$ data lines. Remember: 10 lines = 1K, 11 = 2K, 12 = 4K, 13 = 8K, 14 = 16K, 15 = 32K, **16 = 64K**, 20 = 1M, 30 = 1G.

::: example address lines
**Question.** How many address and data lines has a 32K × 8 memory?

**Step 1.** *Address lines.* 32K = $32\times1024$ places. $32=2^5$ and $1024=2^{10}$.

**Step 2.** *Add the powers.* $2^5\times2^{10}=2^{15}$: **15** address lines.

**Step 3.** *Data lines.* "× 8" means 8 bits in each place: **8** data lines.
:::

**Building bigger memories:** chips needed $=\dfrac{\text{wanted size}}{\text{chip size}}$. More bits per word: chips side by side. More words: chips one above the other with a **decoder** for chip select.

::: example number of chips
**Question.** Make 64K × 16 from 16K × 8 chips.

**Step 1.** *Longer?* $64K\div16K=4$ rows.

**Step 2.** *Wider?* $16\div8=2$ chips in each row.

**Step 3.** *Together.* $4\times2=\mathbf8$ chips.

**Remember.** A 2-to-4 decoder chooses one of the 4 rows.
:::

## RAM and ROM

::: define Volatile and non-volatile memory
Definition: A volatile memory loses its content when the power is switched off. A non-volatile memory keeps it.
Explanation: **SRAM** (6 transistors, flip-flop) and **DRAM** (1 transistor + 1 capacitor, needs **refresh**) are volatile. ROM, EPROM, EEPROM and flash are not.
Simple example: A blackboard that is wiped each evening, and a printed book.
Scientific example: DRAM must be refreshed about every 64 ms, because its capacitor leaks.
:::

**RAM** (random access): read and write; loses data without power. "Random access" means that every address takes the same time.

{{fig:ram-cells}}

| | SRAM | DRAM |
|---|---|---|
| Cell | flip-flop, **6 transistors** | **1 transistor + 1 capacitor** |
| Refresh | not needed | **needed** (every few ms, up to 64 ms) |
| Speed | fast | slower |
| Density | low | **high** |
| Cost per bit | high | low |
| Use | cache | main memory |

Why refresh? The tiny capacitor of a DRAM leaks its charge. Reading a DRAM cell also destroys its content (**destructive read**), so it is written back at once. DRAM sends the address in two parts (row and column: **RAS, CAS**) to save pins.

**ROM family** (non-volatile):

| Type | Written | Erased |
|---|---|---|
| Mask ROM | at the factory | never |
| **PROM** | once, by burning fuses | never |
| **EPROM** | electrically | **UV light** through a window, 15 to 20 minutes, all at once |
| **EEPROM** | electrically | electrically, **byte by byte** |
| **Flash** | electrically | electrically, **block by block**; fast and dense |

EPROM, EEPROM and flash store charge on a **floating gate**. Charge on it raises $V_T$, and that is read as 0. Erasing EEPROM and flash uses **Fowler-Nordheim tunnelling**. EPROM is written by **hot electrons**. Flash wears out after about $10^4$ to $10^5$ writes. **NOR flash:** fast random read (programs). **NAND flash:** dense (pen drives, SSD).

A ROM is also a **combinational circuit**: a fixed AND array (decoder) and a programmable OR array. So it can hold any truth table.

::: example squares by ROM
**Question.** What ROM gives the square of a 3-bit number?

**Step 1.** *Inputs = address lines.* 3 bits: $2^3=8$ words.

**Step 2.** *Largest output.* $7^2=49$.

**Step 3.** *How many bits has 49?* $2^5=32$ is too small, $2^6=64$ is enough: 6 bits.

**Answer.** **8 × 6**.

**Shortcut.** n bits squared need at most 2n bits.
:::

## Newer types

- **FeRAM:** ferroelectric. **MRAM:** magnetic. **PCM:** phase change. **ReRAM:** resistance. They want to join the speed of RAM with the memory of flash.
- **SDRAM:** in step with a clock. **DDR:** transfers on both clock edges.

## Cache and hierarchy

::: define Cache memory
Definition: A cache is a small, fast memory between processor and main memory that keeps copies of the data used most recently.
Explanation: It works because of **locality**: programs use the same and neighbouring addresses again. $t_{av}=ht_c+(1-h)t_m$ (look-aside form).
Simple example: The spices that stand beside the stove, not in the cellar.
Scientific example: $h=0.9$, 10 ns and 100 ns: $9+10=19$ ns.
:::

Registers → cache → main memory → SSD/disk: each step is larger, slower and cheaper.

Average time: $t=h\,t_c+(1-h)\,t_m$, with hit ratio $h$ (if the miss goes directly to memory). Cache works because of **locality**: programs use the same data again and again, and data near it.

**CAM** (content addressable, associative): you give the content and it tells the address. Used in network routers and cache tags.

**FIFO:** first in, first out (queue). **LIFO:** last in, first out (stack).

## Timing words

- **Access time:** from address to data.
- **Cycle time:** shortest time between two accesses. For DRAM the cycle time is longer than the access time.

::: check A chip has 13 address pins and 8 data pins. How many bytes?
**Formula.** Capacity = $2^{\text{address lines}}\times\text{data lines}$

**Step 1.** *Words.* $2^{13}=2^3\times2^{10}=8\times1K=8K=8192$.

**Step 2.** *Each word* has 8 bits = 1 byte.

[[8 KB (64 Kbit)]]

**Shortcut.** Split the exponent: $2^{10}=1K$, $2^{20}=1M$, $2^{30}=1G$. 13 = 10 + 3 → 8K. 16 → 64K, 20 → 1M.
:::

## Also asked in the exam

**EPROM:** UV light erases everything. **E²PROM:** single bytes can be changed. **DRAM:** must be refreshed, and during the refresh it is busy.

**Fast to slow:** registers → cache (SRAM) → main memory (DRAM) → SSD → hard disk. **1 MB** = $2^{20}$ = 1048576 bytes. **M × N memory:** M words of N bits.

::: exam
Address and data lines, number of chips, "which needs refresh", how EPROM and EEPROM are erased, and squares with a ROM.
:::

::: shortcut
- **Chips needed:** (needed words × bits) ÷ (chip words × bits). 64K×8 from 16K×4: 4 × 2 = 8.
- **Last address:** 4 KB = 0FFFH, 8 KB = 1FFFH, 16 KB = 3FFFH, 64 KB = FFFFH.
- **S = static, 6 transistors, fast. D = dynamic, 1 + C, refresh.**
:::

::: mistake
- **"ROM cannot be accessed randomly."** It can. RAM and ROM both have random access.
- **"SRAM needs refresh because it is volatile."** Volatile, but no refresh.
- **Using 1K = 1000.** In memory 1K = 1024.
:::

::: summary
- Capacity $=2^n\times m$. 10 lines = 1K, 16 = 64K, 20 = 1M.
- SRAM 6T, fast, cache. DRAM 1T1C, refresh, dense, main memory.
- EPROM: UV, all. EEPROM: electrical, byte. Flash: electrical, block.
- Floating gate stores the charge.
- Chips = wanted bits ÷ chip bits.
:::
