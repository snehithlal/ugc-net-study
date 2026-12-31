## The story

::: story The doorbell and the postbox
You are cooking and you expect a parcel. You have two ways. **First way:** every minute, stop cooking, open the door and look. This is **polling**; you waste the evening. **Second way:** install a **doorbell**. Cook in peace. When it rings, turn down the stove, take the parcel, and return to exactly the same step.

The doorbell is an **interrupt**. The processor finishes its present instruction, remembers its place, serves the caller, and comes back. And if a hundred parcels come in a lorry, you do not carry them one by one. You tell the driver to put them straight in the storeroom. That is **DMA**.
:::

## What happens at an interrupt

::: define Interrupt
Definition: An interrupt is a signal that makes the processor stop its present program, execute a service routine, and then return.
Explanation: The 8086 pushes flags, CS and IP on the stack, clears IF and TF, and loads the new CS:IP from the vector table. `IRET` returns.
Simple example: The doorbell rings while you read. You mark the page, open, and read on.
Scientific example: NMI is type 2 and cannot be masked. INTR can be masked with IF.
:::

1. The present instruction is **finished**.
2. **Flags** are pushed on the stack.
3. **IF and TF are cleared.**
4. **CS and IP** are pushed.
5. New IP and CS are read from the **vector table**.
6. The service routine (**ISR**) runs.
7. **IRET** pops IP, CS and flags. The program continues.

## The vector table

::: define Interrupt vector table
Definition: The interrupt vector table is the area of memory that holds the start addresses of all interrupt service routines.
Explanation: 256 vectors × 4 bytes = 1 KB, from 00000H to 003FFH. Address = type × 4: first IP, then CS.
Simple example: A telephone list for emergencies.
Scientific example: Type 8: $8\times4=32=20H$.
:::

It lies at the bottom of memory: **00000H to 003FFH** = 1 KB. It has **256** entries of **4 bytes** (IP first, then CS).

$$\text{Address of the vector}=\text{type}\times4$$

::: example vector address
**Question.** Where is the vector of interrupt type 21H?

**Step 1.** *Rule.* Each vector has 4 bytes, so address = type × 4.

**Step 2.** *In decimal.* 21H = $2\times16+1=33$, and $33\times4=132$.

**Step 3.** *Back to hexadecimal.* $132=8\times16+4$, so **84H**.

**Answer.** IP is at 00084H, CS at 00086H.
:::

| Type | Reason |
|---|---|
| **0** | divide error |
| **1** | single step (TF = 1) |
| **2** | **NMI** |
| **3** | breakpoint (`INT 3`, one byte) |
| **4** | overflow (`INTO`) |
| 5 to 31 | reserved by Intel |
| 32 to 255 | for the user |

## Hardware and software interrupts

| | NMI | INTR |
|---|---|---|
| Maskable | **no** | **yes** (only when IF = 1) |
| Trigger | rising edge | level (high) |
| Type | always 2 | given by the device during INTA |
| Use | power failure, memory error | normal devices |

`STI` allows and `CLI` blocks INTR. **Priority:** divide error, `INT n`, `INTO` → NMI → INTR → single step.

For INTR, the processor gives two **INTA** pulses. In the second, the device puts its type number on the data bus.

## Minimum and maximum mode

Pin **MN/MX̄**: 1 = **minimum** mode (one processor; it makes the control signals itself). 0 = **maximum** mode (with co-processor 8087; control signals from the **8288** bus controller).

Helpers: **8284** clock generator (divides the crystal by 3), **8282** latch (address), **8286** transceiver (data).

**A bus cycle has 4 clocks**, T1 to T4. ALE is in T1. If memory is slow, it pulls **READY** low and **wait states** are added after T3.

## Connecting memory

The 1 MB is divided into two banks of 512 KB:

| BHE̅ | A0 | Transfer |
|---|---|---|
| 0 | 0 | whole word |
| 0 | 1 | upper byte (odd address) |
| 1 | 0 | lower byte (even address) |
| 1 | 1 | nothing |

A word at an **even** address needs **one** bus cycle; at an **odd** address **two**.

**I/O mapped** or **memory mapped**?

| | I/O mapped | Memory mapped |
|---|---|---|
| Address space | separate, 64K ports | part of memory |
| Instructions | IN, OUT only | all memory instructions |
| Signal | M/IO̅ = 0 | M/IO̅ = 1 |

## The support chips

| Chip | Job |
|---|---|
| **8255** | programmable parallel ports (PPI) |
| **8259** | interrupt controller (8 inputs, up to 64 by cascading) |
| **8237 / 8257** | DMA controller (4 channels) |
| **8253 / 8254** | timer (three 16-bit counters, 6 modes) |
| **8251** | serial port (USART) |
| **8279** | keyboard and display |
| **8155** | 256 bytes RAM + 3 ports + 14-bit timer |

**8255:** three 8-bit ports A, B, C. A1A0: 00 = A, 01 = B, 10 = C, 11 = **control**.

- **Mode 0:** simple input or output. **Mode 1:** with handshake. **Mode 2:** port A both ways.
- **Control word**, bit 7 = 1: D6 D5 = mode of A, D4 = A input (1), D3 = upper C, D2 = mode of B, D1 = B, D0 = lower C.
- Bit 7 = 0: **BSR** mode, sets or clears one bit of port C.

::: example 8255 control word
**Question.** Mode 0 everywhere, A output, B input, C output. Find the control word.

**Step 1.** *D7 = 1* always, when the ports are set up.

**Step 2.** *D6 D5 = 00:* mode 0 for group A.

**Step 3.** *D4 = 0:* A output. *D3 = 0:* upper half of C output.

**Step 4.** *D2 = 0:* mode 0 for group B. *D1 = 1:* B **input**. *D0 = 0:* lower half of C output.

**Step 5.** *Write them together.* $1000\,0010=\mathbf{82H}$.

**Shortcut.** 1 = **I**nput, 0 = **O**utput. All output 80H. Then add: A input 10H, C upper 08H, B 02H, C lower 01H.
:::

**8253 modes:** 0 interrupt on end of count, 1 one-shot, 2 rate generator (÷N), **3 square wave**, 4 software strobe, 5 hardware strobe.

## DMA

::: define Direct memory access
Definition: Direct memory access (DMA) is the transfer of data between a device and memory without the processor.
Explanation: The controller (8237, 8257) asks with **HOLD**, the processor answers with **HLDA** and leaves the bus.
Simple example: The goods go straight from the lorry to the store, not over the manager's desk.
Scientific example: Used for disks and other large blocks, because each byte would otherwise need several instructions.
:::

For large blocks, data go **directly** between memory and device.

1. Device → DMA controller: DREQ.
2. Controller → processor: **HOLD**.
3. Processor frees the buses and answers **HLDA**.
4. Controller transfers; the count goes down after each byte.
5. When the count is zero, HOLD is removed.

Ways: **burst**, **cycle stealing**, transparent.

{{fig:dma-flow}}

::: check Which has a higher priority, HOLD or INTR?
**Idea.** Ask at which moment the processor looks at each request.

- **HOLD** (a DMA controller wants the buses) is accepted at the end of the present **bus cycle**.
- **INTR** is accepted only at the end of the present **instruction**.

**Answer.** **HOLD** is served first.

**Remember.** Among the interrupts themselves: internal ones (such as divide error), then NMI, then INTR, last single step.
:::

## What the papers keep asking

1. **Types:** 0 divide error, 1 single step, 2 NMI, 3 breakpoint (one byte), 4 overflow (INTO).
2. **Vector address:** type × 4. First IP, then CS.
3. **Order of an interrupt:** push flags → clear IF and TF → push CS → push IP → load the new IP and CS.
4. **Priority:** internal (divide, INT n, INTO) > NMI > INTR > single step.
5. **Match the helper chips:** 8255 ports, 8251 serial (USART), 8253/8254 timer, 8257/8237 DMA, 8259 interrupts, 8279 keyboard and display.

## More solved examples

::: try the vector table
Interrupt type 21H is called. Where is its address stored? These bytes stand there: 34H, 12H, 00H, F0H. Where does the program go on?
---
**Step 1.** $21H\times4=84H$. So places **00084H to 00087H**.

**Step 2.** First two bytes = IP, low byte first: 1234H. Next two = CS: F000H.

**Step 3.** Physical address: $F0000H+1234H=\mathbf{F1234H}$.
:::

::: try the stack during an interrupt
SP = 0100H when an interrupt comes. What is SP in the interrupt routine? What does IRET do?
---
**Step 1.** Three words are pushed: flags, CS, IP = 6 bytes. $SP=0100H-6=\mathbf{00FAH}$.

**Step 2.** IRET takes back IP, CS and flags. SP is 0100H again. (A far RET would forget the flags.)
:::

::: try chips for a memory
How many 8K × 8 chips do we need for 64 KB? How many address lines go to each chip?
---
**Step 1.** $64/8=\mathbf8$ chips: 4 for the even bank, 4 for the odd bank.

**Step 2.** $8K=2^{13}$: $\mathbf{13}$ lines. A0 and BHE choose the bank, so A1 to A13 go to the chips.
:::

::: try 8255 control word
Port A output, port B input, port C upper output, port C lower input, all in mode 0. Which control word?
---
**Step 1.** Bits: D7 = 1 (mode set). D6 D5 = 00 (A in mode 0). D4 = 0 (A output). D3 = 0 (C upper output). D2 = 0 (B in mode 0). D1 = 1 (B input). D0 = 1 (C lower input).

**Step 2.** 1000 0011 = **83H**.

**Remember:** 1 = **I**nput, 0 = **O**utput.
:::

## Also asked in the exam

**After an interrupt:** push flags, clear TF and IF, push CS and IP, get the new CS and IP. **Priority:** INT n and divide error, NMI, INTR, single step (lowest).

**8257 DMA (two highest bits of the count):** 00 verify, 01 write, 10 read, 11 illegal. With memory-mapped I/O, read and write change places. **Finding a fault:** look, check the power supply, check RD, WR, ALE, READY, RESET.

**Hardware interrupts are asynchronous:** a device outside can ask at any moment, not in step with the program. The CPU first finishes the instruction in hand. **Software interrupts** (INT n) are written in the program, so their moment is known.

**Vectored or polled?** In a **vectored** interrupt the address of the routine is known at once, either because it is fixed or because the device sends it. In a **polled** system the CPU asks the devices one after another.

::: exam
Type × 4, NMI type 2, IF controls INTR, names of support chips, 8255 address lines, order of DMA steps.
:::

::: shortcut
- **Vector address = type × 4.** Backwards: 0084H ÷ 4 = 21H.
- **8255 control word 80H:** all ports output, mode 0. **9BH:** all input.
- **8259: 8 interrupts; with 8 slaves: 64.**
- **8254: number to load = input clock ÷ wanted frequency.**
:::

::: mistake
- **"INTR is always served."** Only when IF = 1.
- **Using RET at the end of an ISR.** Use IRET; the flags must be restored too.
- **8 inputs of the 8259 = 8 processors.** Eight interrupt lines.
:::

::: summary
- Vector table: 256 × 4 bytes, 00000H to 003FFH; address = type × 4.
- Types 0 to 4: divide, step, NMI, breakpoint, overflow.
- Flags, CS, IP are pushed; IRET restores.
- 8255 ports, 8259 interrupts, 8237 DMA, 8253 timer, 8251 serial.
- 8255: A 00, B 01, C 10, control 11.
- DMA: HOLD, HLDA.
:::
