## The story

::: story The kitchen timer and the two walkie-talkies
You boil an egg. You could stand and count to 300 yourself, but then you can do nothing else. Better: set the **kitchen timer** and cut the vegetables. When it rings, you come.

And your friend is in the next building. You talk by **walkie-talkie**, one word after another. If you speak too fast, he cannot understand. Both must agree on the **speed**.

The 8051 has two such kitchen timers, and one walkie-talkie: the **serial port**. This lesson is about setting them correctly. The secret of every calculation is one line: *load the number so that the counter overflows at the right moment.*
:::

## Timer or counter?

::: define Timer and counter
Definition: A timer counts the internal machine cycles; a counter counts pulses from outside.
Explanation: One machine cycle = 12 clock periods. Mode 0: 13 bits, **mode 1: 16 bits**, **mode 2: 8 bits with auto-reload**, mode 3: two 8-bit timers.
Simple example: A clock counts seconds; a turnstile counts visitors.
Scientific example: 12 MHz: 1 µs for each count, mode 1 at most 65.536 ms.
:::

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

**Step 1.** *One count at 12 MHz* lasts 1 µs.

**Step 2.** *How many counts?* 5 ms = 5000 µs, so 5000 counts.

**Step 3.** *Where to begin?* The timer counts **up** and overflows after 65535. So load $65536-5000=60536$.

**Step 4.** *Into hex.* 60536 = **EC78H**. So TH0 = ECH, TL0 = 78H.

**Shortcut.** Load = 65536 − time in µs (at 12 MHz).
:::

**Longest delay at 12 MHz:** mode 1: 65.536 ms; mode 2: 256 µs. For longer ones, repeat in a loop.

{{fig:timer-count}}

## Serial port

::: define Baud rate
Definition: The baud rate is the number of signal changes (symbols) transmitted in one second.
Explanation: Timer 1 in mode 2: $\text{baud}=\dfrac{2^{SMOD}}{32}\times\dfrac{f_{osc}}{12(256-TH1)}$.
Simple example: The speed of dictation: both must use the same.
Scientific example: 11.0592 MHz, TH1 = FDH (253): $\dfrac{28800}3=9600$ baud.
:::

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
**Question.** Crystal 11.0592 MHz, SMOD = 0. Which TH1 gives 4800 baud?

**Step 1.** *Rule.* Counts $=\dfrac{28800}{\text{baud rate}}$.

**Step 2.** *Put in.* $\dfrac{28800}{4800}=6$.

**Step 3.** *The timer counts up to 256.* $TH1=256-6=250$.

**Step 4.** *In hexadecimal.* $250=15\times16+10=\mathbf{FAH}$.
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
**Idea.** IP = 00H gives all interrupts the same priority. Then a fixed order inside the chip decides.

**Step 1.** The order is INT0, TF0, INT1, TF1, serial.

**Step 2.** TF0 is second, INT1 is third.

**Answer.** **TF0** is served first.

**Shortcut.** The order is the order of the vector addresses: 0003H, 000BH, 0013H, 001BH, 0023H. The lower address wins. To put INT1 first, set the bit PX1 in IP.
:::

## What the papers keep asking

1. **TMOD:** GATE, C/T, M1, M0, twice (timer 1 on the left, timer 0 on the right). C/T = 0: timer, clock from the crystal. C/T = 1: counter, pulses from the pin.
2. **Modes:** 0: 13 bits. 1: 16 bits. 2: 8 bits, reloads itself. 3: timer 0 is split in two.
3. **Vectors, in steps of 8:** 03H INT0, 0BH T0, 13H INT1, 1BH T1, 23H serial.
4. **Priority after reset = the same order:** INT0 > T0 > INT1 > T1 > serial.
5. **SCON** from bit 7 to bit 0: SM0, SM1, SM2, REN, TB8, RB8, TI, RI.
6. **Serial modes:** 0: shift register, fixed $f/12$. 1: 10 bits, rate from timer 1. 2: 11 bits, $f/32$ or $f/64$. 3: 11 bits, rate from timer 1.
7. **Who clears the flag?** TF0, TF1 and edge-triggered IE0, IE1: the hardware, when the interrupt routine starts. **TI and RI: your program.**

## More solved examples

::: try a delay with mode 1
12 MHz crystal. Make 50 ms with timer 0. Which value goes into TH0 and TL0?
---
**Step 1.** One count = 1 µs. We need 50,000 counts.

**Step 2.** The timer counts up to 65536. Start value: $65536-50000=15536$.

**Step 3.** In hexadecimal: $15536=3CB0H$. **TH0 = 3CH, TL0 = B0H**.

**Longest delay** in mode 1: 65.5 ms.
:::

::: try the baud rate
11.0592 MHz, serial mode 1, timer 1 in mode 2, SMOD = 0. Which TH1 gives 4800 baud?
---
**Step 1.** Machine cycles: $11.0592/12=921.6$ kHz. Divided by 32: $28800$.

**Step 2.** $28800/4800=6$.

**Step 3.** $TH1=256-6=250=\mathbf{FAH}$ (−6).

**Learn:** 9600 → FDH (−3), 4800 → FAH, 2400 → F4H, 1200 → E8H. SMOD = 1 doubles the rate.
:::

::: try read TMOD
TMOD = 26H. What do the timers do?
---
**Step 1.** 26H = 0010 0110.

**Step 2.** Left half 0010: GATE 0, C/T 0, mode 10: timer 1 is an **8-bit auto-reload timer** (baud rate).

**Step 3.** Right half 0110: GATE 0, C/T **1**, mode 10: timer 0 is an **8-bit auto-reload counter** for pulses at pin T0.
:::

::: try who is first?
Timer 1, INT1 and the serial port ask at the same moment, all with the same priority. In which order are they served? What if IP = 10H?
---
**Step 1.** Natural order: INT1 (13H), then timer 1 (1BH), then serial (23H).

**Step 2.** IP = 0001 0000: bit 4 is PS, the serial port. It is now in the **high** group and goes first: serial, INT1, timer 1.
:::

## Also asked in the exam

**Order of priority:** INT0, T0, INT1, T1, serial (vectors 03, 0B, 13, 1B, 23H). After reset nothing is enabled. INT pins are normally high. The program must clear RI and TI.

::: exam
Matching PCON, TMOD, TCON and PSW; mode 2 for the baud rate; interrupt order; delay calculations; full duplex.
:::

::: shortcut
- **Mode 1:** load = 65536 − counts. 50 ms at 12 MHz: 15536 = 3CB0H.
- **Mode 2:** load = 256 − counts. 100 counts: 156 = 9CH.
- **Baud at 11.0592 MHz:** 9600 → FDH, 4800 → FAH, 2400 → F4H. Baud half → distance from 256 double.
- **TMOD:** low half timer 0, high half timer 1.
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
