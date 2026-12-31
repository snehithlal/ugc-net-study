## The story

::: story The one-room office
The 8086 is a manager in a big office. He has a clever brain, but his files, clock and telephone are all in other rooms. The **8051** is a person with a **one-room office**: a small desk, a small cupboard, a clock, a telephone and a few switches, all within arm's reach.

He cannot run a bank. But he can run a washing machine for twenty years without anyone noticing him. Intel made the 8051 in 1980, and its children still work inside remote controls, meters, toys and cars. This is a **microcontroller**: processor, memory and I/O on **one chip**.
:::

## Microprocessor or microcontroller?

::: define Microcontroller
Definition: A microcontroller is a complete small computer on one chip: processor, memory, input and output ports, and timers.
Explanation: A microprocessor needs all these as outside chips. 8051: 4 KB ROM, 128 bytes RAM, 32 port lines, 2 timers, 1 serial port, 5 interrupts.
Simple example: A full kitchen in one cupboard.
Scientific example: Washing machines use microcontrollers, laptops microprocessors.
:::

| | Microprocessor (8086) | Microcontroller (8051) |
|---|---|---|
| On the chip | only CPU | CPU + RAM + ROM + ports + timers + serial |
| Cost, power | more | less |
| Used in | computers | embedded products |
| Bit handling | weak | strong (single bit instructions) |

## What is inside: learn these numbers

- **8-bit** CPU
- **4 KB ROM** (on chip), **128 bytes RAM**
- **32 I/O pins** = four 8-bit ports P0 to P3
- **Two 16-bit timers** (T0, T1)
- **One full duplex serial port**
- **Five interrupt sources** (two outside)
- 64 KB program and 64 KB data memory can be added outside
- 40 pins, +5 V, 12 MHz typical

| Member | ROM | RAM | Timers |
|---|---|---|---|
| **8031** | **0** | 128 | 2 |
| **8051** | 4 KB | 128 | 2 |
| **8751** | 4 KB EPROM | 128 | 2 |
| **8052** | 8 KB | 256 | **3** |
| 89C51 | 4 KB flash | 128 | 2 |

Program and data have separate memories: this is the **Harvard** style. (The 8086 uses one memory for both: **von Neumann**.)

## Inside the 128 bytes

{{fig:ram-map}}

| Address | Use |
|---|---|
| **00H to 1FH** | **four register banks** of 8 (R0 to R7) |
| **20H to 2FH** | **bit addressable**: 16 bytes = 128 bits (bit addresses 00H to 7FH) |
| **30H to 7FH** | general use, 80 bytes |
| 80H to FFH | **special function registers (SFR)** |

**Choosing the bank:** bits RS1 RS0 in PSW. 00: bank 0 (00 to 07H), 01: bank 1 (08 to 0FH), 10: bank 2, 11: bank 3.

::: example where is R3?
**Question.** PSW has RS1 RS0 = 10. What is the address of R3?

**Step 1.** *Which bank?* 10 in binary = 2.

**Step 2.** *Where does it begin?* Each bank has 8 bytes: $2\times8=16=10H$.

**Step 3.** *R3 is three places further.* $10H+3=\mathbf{13H}$.
:::

::: example bit address
**Question.** Which byte holds the bit with address 4FH?

**Step 1.** *Change to decimal.* $4FH=4\times16+15=79$.

**Step 2.** *8 bits in each byte.* $79\div8=9$, and 7 is left.

**Step 3.** *The bit area begins at 20H.* $20H+9=\mathbf{29H}$, bit **7**.
:::

## Important registers

::: define Special function register
Definition: A special function register (SFR) is a register at a fixed address that controls or shows the state of a part of the microcontroller.
Explanation: Addresses 80H to FFH, only by **direct** addressing. Those whose address ends in 0 or 8 are **bit addressable**.
Simple example: Labelled switches on a control panel.
Scientific example: ACC E0H, B F0H, PSW D0H, SP 81H (value 07H after reset).
:::

| Register | Job |
|---|---|
| **A** (E0H) | accumulator |
| **B** (F0H) | for MUL and DIV |
| **PSW** (D0H) | flags |
| **SP** (81H) | stack pointer, 8 bits, **07H after reset** |
| **DPTR** (DPH, DPL) | 16-bit data pointer |
| **PC** | 16-bit program counter, not an SFR; 0000H after reset |
| TMOD, TCON, TH, TL | timers |
| SCON, SBUF | serial |
| **PCON** | power: **IDL and PD** bits, and SMOD |
| IE, IP | interrupts |

**PSW:** `CY AC F0 RS1 RS0 OV – P`. There is **no zero flag**. P = 1 if A has an odd number of 1s.

**Stack grows upwards** (opposite to the 8086). `PUSH`: SP + 1, then store. The first push after reset goes to **08H**, which is bank 1! So programs often begin with `MOV SP,#60H`.

After reset, **all ports are FFH**.

## The ports

| Port | Second job |
|---|---|
| **P0** | AD0 to AD7: low address and data. **Open drain: needs outside pull-ups** |
| **P1** | none; only I/O |
| **P2** | A8 to A15: high address |
| **P3** | RXD, TXD, INT0, INT1, T0, T1, WR, RD |

To use a pin as **input**, first write **1** to it.

## Important pins

- **EA̅** (31): 0 = use outside ROM only (the 8031 needs this). 1 = inside ROM first.
- **PSEN̅** (29): read signal for outside **program** memory.
- **ALE** (30): catches the low address from P0. Frequency = crystal ÷ 6.
- **RST** (9): active high, at least 2 machine cycles.

## Power saving

In **idle** mode (IDL = 1) the CPU sleeps, but timers and serial port work. In **power down** (PD = 1) the oscillator stops; RAM is kept.

::: check An 8051 project has no pull-up resistors on P0, and its LEDs do not light correctly. Why?
**Idea.** Look at how the output stage of port 0 is built. Ports 1, 2 and 3 have a resistor inside that pulls the pin up to 5 V. Port 0 has none: its pins are **open drain**.

**Step 1.** *Write 0.* The transistor connects the pin to ground: a proper LOW.

**Step 2.** *Write 1.* The transistor is off. Nothing pulls the pin up, so it floats: no proper HIGH.

**Answer.** Add a pull-up resistor of about **10 kΩ** from each P0 pin to +5 V.

**Remember.** P**0** has **0** pull-ups. In exams: "Which port needs external pull-ups?" is always P0.
:::

## What the papers keep asking

Small facts, but in nearly every paper. Learn this card by heart:

| Fact | Value |
|---|---|
| ROM, RAM | 4 KB, 128 bytes |
| Outside | 64 KB program + 64 KB data |
| Ports | 4 × 8 = 32 lines |
| Timers, interrupts | 2 (16 bits), 5 sources |
| PC, DPTR | 16 bits |
| SP | 8 bits, **07H** after reset |
| Register banks | 00H to 1FH (4 × 8) |
| Bit-addressable | 20H to 2FH (16 bytes = 128 bits) |
| Free RAM | 30H to 7FH |
| Special registers | 80H to FFH |

**Addresses asked:** P0 80H, SP 81H, TCON 88H, TMOD 89H, P1 90H, SCON 98H, SBUF 99H, P2 A0H, IE A8H, P3 B0H, IP B8H, PSW D0H, A E0H, B F0H. (Those that end in 0 or 8 can be used bit by bit.)

**Port 3:** P3.0 RXD, P3.1 TXD, P3.2 INT0, P3.3 INT1, P3.4 T0, P3.5 T1, P3.6 WR, P3.7 RD.

**PSW:** CY, AC, F0, RS1, RS0, OV, (free), P. Four of them are flags that arithmetic sets: CY, AC, OV, P.

## More solved examples

::: try choose a register bank
RS1 = 1 and RS0 = 0. Which bank is in use, and which address has R5?
---
**Step 1.** *Which bank?* The two bits RS1 RS0 are a binary number: 10 = bank **2**.

**Step 2.** *Where does it begin?* Each bank has 8 registers, so 8 bytes. Bank 2 begins at $2\times8=16=10H$.

**Step 3.** *R5 is five places further.* $10H+5=\mathbf{15H}$.

**Shortcut.** Starts of the banks: 00H, 08H, 10H, 18H.
:::

::: try from bit address to byte
Which byte holds the bit with the address 4BH?
---
**Rule.** The bit addresses 00H to 7FH lie in the bytes 20H to 2FH, eight bits in each byte.

**Step 1.** *Into decimal.* 4BH $=4\times16+11=75$.

**Step 2.** *Divide by 8.* $75=9\times8+3$: nine full bytes, and 3 is left.

**Step 3.** *Byte.* $20H+9=\mathbf{29H}$. *Bit number* **3**. So 4BH is 29H.3.

**Shortcut.** Split the bit address into bits: 0**1001**|**011**. The last three bits give the bit number (3), the others the byte (9).
:::

::: try stack after reset
After reset the program does `PUSH 0E0H` twice. Where are the bytes, and what is SP?
---
**Step 1.** The 8051 **first** adds 1 to SP, then stores. (The 8086 goes down, the 8051 goes up.)

**Step 2.** First byte at **08H**, second at **09H**. SP = **09H**.

**Watch out.** 08H is R0 of bank 1. That is why programs begin with `MOV SP,#2FH` or higher.
:::

::: try flags after an addition
A = 9CH, then `ADD A,#64H`. Find A and CY, AC, OV, P.
---
**Step 1.** $9CH+64H=100H$. A = **00H**, **CY = 1**.

**Step 2.** Low digits: C + 4 = 10H, so **AC = 1**.

**Step 3.** Signed: $-100+100=0$. Correct, so **OV = 0**.

**Step 4.** A has no 1s, an even number: **P = 0**. (P = 1 for an odd number of 1s.)
:::

::: exam
"128 bytes and 4 KB", which port needs pull-ups, PC has 16 bits, SP after reset, register bank addresses.
:::

::: shortcut
- **Machine cycle:** $\dfrac{12}f$. 12 MHz: 1 µs, 11.0592 MHz: 1.085 µs.
- **Bank n starts at address 8n.** R5 of bank 2: 10H + 5 = 15H.
- **Bit addresses 00H–7FH** lie in bytes 20H–2FH: byte = 20H + bit ÷ 8.
- **PUSH: SP + 1** (8086: SP − 2).
:::

::: mistake
- **128 KB of RAM.** It is 128 bytes.
- **"The 8051 has a zero flag."** It does not; JZ looks at A directly.
- **"SP starts at 00."** It is 07H.
:::

::: summary
- 4 KB ROM, 128 B RAM, 32 I/O, 2 timers, 1 serial, 5 interrupts.
- 00 to 1F banks, 20 to 2F bits, 30 to 7F general, 80 to FF SFR.
- Reset: SP = 07H, PC = 0000H, ports = FFH.
- P0 needs pull-ups; P0 and P2 carry the address.
- Stack grows upwards. EA̅ = 0: outside ROM.
:::
