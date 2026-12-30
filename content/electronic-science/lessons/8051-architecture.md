## The story

::: story The one-room office
The 8086 is a manager in a big office. He has a clever brain, but his files, clock and telephone are all in other rooms. The **8051** is a person with a **one-room office**: a small desk, a small cupboard, a clock, a telephone and a few switches, all within arm's reach.

He cannot run a bank. But he can run a washing machine for twenty years without anyone noticing him. Intel made the 8051 in 1980, and its children still work inside remote controls, meters, toys and cars. This is a **microcontroller**: processor, memory and I/O on **one chip**.
:::

## Microprocessor or microcontroller?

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

Bank 2 begins at 10H. R3 is at $10H+3=\mathbf{13H}$.
:::

::: example bit address
**Question.** Which byte holds the bit with address 4FH?

$4FH=79$. $79/8=9$ remainder 7. Byte $20H+9=\mathbf{29H}$, bit 7.
:::

## Important registers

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
P0 pins are **open drain**. They can pull down but cannot give a high level. Add about 10 kΩ to +5 V.
:::

::: exam
"128 bytes and 4 KB", which port needs pull-ups, PC has 16 bits, SP after reset, register bank addresses.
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
