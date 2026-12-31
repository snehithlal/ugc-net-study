## The story

::: story The kitchen timer and the two walkie-talkies
You boil an egg. You could stand and count to 300 yourself, but then you can do nothing else. Better: set the **kitchen timer** and cut the vegetables. When it rings, you come.

And your friend is in the next building. You talk by **walkie-talkie**, one word after another. If you speak too fast, he cannot understand. Both must agree on the **speed**.

The 8051 has two such kitchen timers, and one walkie-talkie: the **serial port**. This lesson is about setting them correctly. The secret of every calculation is one line: *load the number so that the counter overflows at the right moment.*
:::

## Timer or counter?

Both timers are 16 bits: **TH** (high) and **TL** (low).

- **Timer:** counts machine cycles (crystal ÷ 12). At 12 MHz: 1 µs each. At 11.0592 MHz: 1.085 µs.
- **Counter:** counts pulses at pin **T0** (P3.4) or **T1** (P3.5). Highest input = crystal ÷ 24.

When the count passes FFFFH it returns to 0000H and sets the flag **TF**.

## TMOD and TCON

**TMOD** (mode), upper half for T1, lower for T0: `GATE C/T̅ M1 M0`.

| M1 M0 | Mode | |
|---|---|---|
| 00 | 0 | 13-bit |
| 01 | **1** | **16-bit** |
| 10 | **2** | **8-bit auto-reload** (TH is copied to TL) |
| 11 | 3 | split into two 8-bit timers |

- C/T̅: 0 = timer, 1 = counter. GATE = 1: also needs the INT pin high.

**TCON** (control): `TF1 TR1 TF0 TR0 IE1 IT1 IE0 IT0`. **TR** starts the timer. **TF** is the overflow flag.

## Making a delay (mode 1)

1. Number of counts = delay ÷ machine cycle.
2. Load $65536-\text{counts}$.
3. `SETB TR0`, wait for TF0, `CLR TR0`, `CLR TF0`.

::: example 5 ms delay
**Question.** Crystal 12 MHz. Which value gives 5 ms in mode 1?

**Step 1.** Counts: $5000\ \mu s/1=5000$.

**Step 2.** $65536-5000=60536$.

**Step 3.** In hex: **EC78H**. So TH0 = ECH, TL0 = 78H.
:::

**Longest delay at 12 MHz:** mode 1: 65.536 ms; mode 2: 256 µs. For longer ones, repeat in a loop.

{{fig:timer-count}}

## Serial port

**Asynchronous frame:** start bit (0), 8 data bits (**LSB first**), stop bit (1) = 10 bits for one byte.

| Register | Job |
|---|---|
| **SBUF** | data; two separate registers with one name (send and receive), so it is **full duplex** |
| **SCON** | `SM0 SM1 SM2 REN TB8 RB8 TI RI` |
| PCON.7 | **SMOD**: 1 doubles the baud rate |

| SM0 SM1 | Mode | Bits | Baud rate |
|---|---|---|---|
| 00 | 0 | 8, shift register | crystal/12 |
| 01 | **1** | **8-bit UART (10 bits)** | **variable, by Timer 1** |
| 10 | 2 | 9-bit | crystal/32 or /64 |
| 11 | 3 | 9-bit | variable |

`SCON = 50H` means mode 1 with REN = 1 (receive allowed). TI = 1: a byte has been sent. RI = 1: a byte has arrived. **The program must clear them.**

**Baud rate** with Timer 1 in **mode 2**:

$$\text{Baud}=\frac{2^{SMOD}}{32}\cdot\frac{f_{osc}}{12\,(256-TH1)}$$

With 11.0592 MHz and SMOD = 0: $\text{Baud}=\dfrac{28800}{256-TH1}$.

| Baud | TH1 |
|---|---|
| 9600 | −3 = **FDH** |
| 4800 | −6 = FAH |
| 2400 | −12 = F4H |
| 1200 | −24 = E8H |

That is why 11.0592 MHz crystals are so popular: 28800 divides exactly.

::: example TH1 for 4800 baud
$256-TH1=28800/4800=6$. $TH1=250=\mathbf{FAH}$.
:::

**RS232 levels:** 1 = −3 to −25 V, 0 = +3 to +25 V. TTL cannot be joined directly; the **MAX232** converts them.

## Interrupts

| Source | Flag | Vector | Order |
|---|---|---|---|
| INT0 | IE0 | **0003H** | 1 (highest) |
| Timer 0 | TF0 | **000BH** | 2 |
| INT1 | IE1 | **0013H** | 3 |
| Timer 1 | TF1 | **001BH** | 4 |
| Serial | RI, TI | **0023H** | 5 |

They are 8 bytes apart. Reset is at 0000H.

- **IE:** `EA – ET2 ES ET1 EX1 ET0 EX0`. **EA = 1** is the main switch.
- **IP:** gives a source a high priority.
- End the routine with **RETI**, not RET.
- TF and IE flags are cleared by hardware when the routine starts; **RI and TI are not**.
- An outside interrupt may be level triggered (IT = 0) or falling edge (IT = 1).

::: check Both INT1 and TF0 arrive together, and IP = 00H. Which is served first?
**TF0.** The order is INT0, TF0, INT1, TF1, serial.
:::

## Also asked in the exam

**Order of priority:** INT0, T0, INT1, T1, serial (vectors 03, 0B, 13, 1B, 23H). After reset nothing is enabled. INT pins are normally high. The program must clear RI and TI.

::: exam
Matching PCON, TMOD, TCON and PSW; mode 2 for the baud rate; interrupt order; delay calculations; full duplex.
:::

::: mistake
- **Loading the count itself.** Load 65536 − count.
- **"SBUF is one register."** It is two at the same address.
- **Forgetting ÷ 12.**
:::

::: summary
- One count = 12 clocks (1 µs at 12 MHz).
- Mode 1: 16 bits. Mode 2: 8 bits, auto-reload.
- Load 65536 − counts (or 256 − counts).
- Baud (11.0592 MHz) = 28800/(256 − TH1). 9600: FDH.
- Order: INT0, TF0, INT1, TF1, serial; vectors 03, 0B, 13, 1B, 23H.
:::
