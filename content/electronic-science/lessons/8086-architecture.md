## The story

::: story Ten weeks
In 1976 Intel was late with its big new processor and needed something quickly to hold the customers. Stephen Morse, a software man and not a chip designer, was given the job. In about ten weeks the plan was on paper. It was meant to live for a few years only.

Then in 1981 IBM chose its cheaper brother, the 8088, for a small machine called the **Personal Computer**. The rest is history. Laptops with Intel and AMD chips still understand the instructions of that "temporary" processor today. Learn it well: you are learning the grandparent of the PC.
:::

## The big idea

::: define Microprocessor
Definition: A microprocessor is a central processing unit on a single chip that fetches, decodes and executes instructions.
Explanation: The 8086: **16-bit** data bus and ALU, **20-bit** address bus ($2^{20}=1$ MB), 40 pins, 5 to 10 MHz.
Simple example: A clerk who reads one order after another and does it.
Scientific example: $2^{16}=64$K input/output ports.
:::

::: idea
The 8086 is a **16-bit** processor: its registers hold 16 bits. But its memory is 1 MB, which needs a **20-bit** address. How can a 16-bit register point to a 20-bit place?

Think of an apartment address. "Block 12, flat 34" needs two small numbers instead of one big one. The 8086 uses a **segment** (the block) and an **offset** (the flat).
:::

::: recall hexadecimal
One hex digit is 4 bits, so 16 bits are 4 hex digits and 20 bits are 5. A = 10, B = 11, up to F = 15. After F comes 10H. Multiplying by 10H just adds a zero at the end.
:::

## Two units working together

::: define Pipelining
Definition: Pipelining is the overlapping of the fetching of the next instructions with the execution of the present one.
Explanation: The **BIU** fetches into a queue of **6 bytes** (8088: 4 bytes), while the **EU** executes. A jump empties the queue.
Simple example: One washes the plates while the other dries the earlier ones.
Scientific example: The queue is a FIFO.
:::

- **BIU (Bus Interface Unit):** fetches instructions and data. It has the segment registers, the instruction pointer (IP), the address adder and a **6-byte queue**.
- **EU (Execution Unit):** decodes and executes. It has the ALU, the general registers and the flags.

While the EU works, the BIU fetches the next bytes into the queue. This overlap is **pipelining**. A jump empties the queue, so jumps cost extra time.

The **8088** has the same inside, but an 8-bit data bus and a **4-byte** queue.

## Key numbers

| Feature | 8086 |
|---|---|
| Data bus | 16 bits |
| Address bus | 20 bits, so $2^{20}$ = 1 MB |
| I/O space | 64 K ports |
| Segment size | up to 64 KB |
| Pins | 40 |
| Flags in use | 9 |

## Registers

**General (16-bit, each splits into two 8-bit halves):**
- **AX** accumulator (arithmetic, I/O)
- **BX** base (addresses)
- **CX** counter (loops, shifts)
- **DX** data (multiply, divide, port address)

**Pointers and index:** SP, BP, SI, DI. **Segment:** CS, DS, SS, ES.

**Default pairs to memorise:**

| Purpose | Segment : offset |
|---|---|
| Next instruction | CS : IP |
| Data | DS : BX, SI, DI or a direct address |
| Stack | SS : SP or BP |
| String destination | ES : DI |

## Physical address

::: define Physical address
Definition: The physical address is the actual 20-bit address on the address bus. It is formed from a 16-bit segment and a 16-bit offset.
Explanation: $\text{PA}=\text{segment}\times10H+\text{offset}$. A segment has 64 KB.
Simple example: Street and house number.
Scientific example: CS = 2000H, IP = 1234H: $20000H+1234H=21234H$.
:::

$$\text{Physical address}=\text{Segment}\times10H+\text{Offset}$$

{{fig:segment-offset}}

::: example next instruction address
**Question.** CS = 2000H, IP = 0345H. From which address does the 8086 fetch the next instruction?

**Step 1.** *Formula.* Physical address = CS × 10H + IP.

**Step 2.** *× 10H* means: write a 0 behind it. 2000H → 20000H.

**Step 3.** *Add.* 20000H + 0345H = **20345H**.
:::

::: example the last byte of a segment
**Question.** DS = 3000H. What is the last address of this segment?

**Step 1.** *Start.* 3000H × 10H = 30000H.

**Step 2.** *Largest offset.* An offset has 16 bits, so at most FFFFH.

**Step 3.** *Add.* 30000H + FFFFH = **3FFFFH**.

**Shortcut.** Start + 10000H − 1.
:::

A segment can start only at an address **divisible by 16**. Segments may **overlap**, so many segment:offset pairs can point to the same byte.

## Flags

**Six status flags** report a result: carry (CF), parity (PF), auxiliary carry (AF), zero (ZF), sign (SF), overflow (OF).

**Three control flags** are set by the programmer: trap (TF, single step), interrupt enable (IF), direction (DF, string direction).

- **AF** shows a carry from bit 3 to bit 4. It is used for BCD.
- **PF** is 1 when the **low 8 bits** have an even number of 1s.
- **IF** controls only the INTR pin. NMI is never blocked by it.

::: example set the flags
Add 7FH + 01H in 8 bits. The result is 80H.

- Bit 7 is 1, so **SF = 1**. The result is not zero, so ZF = 0.
- 127 + 1 cannot fit in a signed byte, so **OF = 1**.
- No carry out of bit 7, so CF = 0. A carry from bit 3, so AF = 1.
- 80H has one 1, an odd number, so PF = 0.
:::

## Addressing modes

::: define Addressing mode
Definition: The addressing mode is the way in which an instruction tells where its operand is.
Explanation: Immediate `MOV AX,5`; register `MOV AX,BX`; direct `MOV AX,[1234H]`; register indirect `MOV AX,[BX]`; based indexed `MOV AX,[BX+SI]`.
Simple example: "Take five rupees", "take what Ravi has", "take what is in locker 12".
Scientific example: BP uses the **stack** segment by default, BX, SI and DI the data segment.
:::

| Mode | Example | Where is the data? |
|---|---|---|
| Immediate | `MOV AX, 1234H` | in the instruction |
| Register | `MOV AX, BX` | in a register |
| Direct | `MOV AX, [1234H]` | at the given offset |
| Register indirect | `MOV AX, [SI]` | offset in SI, DI, BX (or BP) |
| Based | `MOV AX, [BX+4]` | BX or BP + number |
| Indexed | `MOV AX, [SI+4]` | SI or DI + number |
| Based indexed | `MOV AX, [BX+SI]` | base + index |
| Relative based indexed | `MOV AX, [BX+SI+4]` | base + index + number |

::: example effective and physical address
`MOV AX, [BX+SI+10H]` with DS = 1000H, BX = 0200H, SI = 0030H.

**Step 1.** Offset = 0200H + 0030H + 0010H = 0240H.

**Step 2.** BX is used, so the segment is DS.

**Step 3.** Address = 10000H + 0240H = **10240H**.

If BP replaced BX, the segment would be **SS**.
:::

## Minimum and maximum mode

- **MN/MX̄ = 1**, minimum mode: one processor, which makes its own control signals.
- **MN/MX̄ = 0**, maximum mode: more than one processor. The **8288** bus controller makes the control signals.

The lower 16 address lines share pins with data (AD0 to AD15). **ALE** goes high to say "this is an address now", and an 8282 latch stores it.

## The method, slowly

**Physical address in two moves**

1. Write the segment and put a **0** behind it. (That is × 16.)
2. Add the offset, in hexadecimal.

**Which segment is used?** Code: CS with IP. Stack: SS with SP or BP. Data: DS with BX, SI, DI or a number. String destination: ES with DI.

**Hexadecimal adding:** 9 + 1 = A, F + 1 = 10. If you are unsure, change to decimal: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.

## More solved examples

::: try what PUSH does
SS = 5000H, SP = 0100H, AX = 1234H. Where are the bytes after `PUSH AX`?
---
**Step 1.** SP goes down by 2: $0100H-2=00FEH$.

**Step 2.** Address: $50000H+00FEH=\mathbf{500FEH}$.

**Step 3.** Low byte at the lower address: 500FEH holds **34H**, 500FFH holds **12H**.
:::

::: try the way back
The physical address is 12345H. The segment register holds 1200H. What is the offset? Is this the only pair?
---
**Step 1.** Segment × 16: 12000H.

**Step 2.** $12345H-12000H=\mathbf{0345H}$.

**Step 3.** No, there are many pairs. 1234H : 0005H gives the same address, and so does 1000H : 2345H. Segments may overlap.
:::

## Also asked in the exam

**Number of transistors:** 8085: 6500. **8086: 29,000.** 80486: about 1.2 million.

**Pins that are asked:** NMI 17, INTR 18, CLK 19, RESET 21, READY 22, TEST 23, INTA/QS1 24, LOCK 29, RD 32, MN/MX 33, BHE 34.

**Flag positions:** CF 0, PF 2, AF 4, ZF 6, SF 7, TF 8, IF 9, DF 10, OF 11.

**Queue:** the 8086 fetches again when *two* bytes are empty, the 8088 when one is. **Pins:** AD₀ 16, INTR 18, LOCK 29, MN/MX 33.

**Which addressing mode for what?** Immediate: constants. Indirect: pointers. Base register: programs that can be moved in memory (relocatable). Indexed: arrays.

**Segment override prefix:** `MOV AX, ES:[BX]` uses ES in place of the usual DS. It works for data. It does **not** work for jumps (always CS), for PUSH and POP (always SS) and for the destination of string instructions (always ES).

**Two registers that are mixed up:** the **program counter** (in the 8086: IP) holds the *address* of the next instruction. The **instruction register** holds the *binary code* of the instruction that is being carried out.

::: shortcut
- **Physical address:** put a 0 behind the segment, add the offset. 1234H:0010H → 12340 + 0010 = 12350H.
- **Last address of a segment:** start + FFFFH.
- **20 lines → 1 MB, 16 lines → 64 KB.**
- **BP, SP → stack segment. IP → code. DI in string orders → extra.**
:::

::: mistake
- **"The queue is 8 bytes."** It is 6 in the 8086 and 4 in the 8088.
- **Multiplying the segment by 10 decimal.** It is 10H, which is 16.
- **"Segments never overlap."** They can.
- **BP uses DS.** No. BP goes with **SS**.
- **Two memory operands in one MOV.** `MOV [SI], [DI]` is not allowed.
:::

::: summary
- 16-bit data, 20-bit address, 1 MB memory, 6-byte queue.
- Address = segment × 10H + offset.
- CS:IP, DS:BX/SI/DI, SS:SP/BP, ES:DI.
- 9 flags: 6 status and 3 control (TF, IF, DF).
- Minimum mode when MN/MX̄ = 1. ALE latches the address.
:::
