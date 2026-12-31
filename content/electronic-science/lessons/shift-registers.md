## The story

::: story The queue at the ration shop
People stand in a queue. When the bell rings, everybody moves one step forward. The first one leaves, and a new one may join at the back. Nobody can jump over another.

A **shift register** is this queue. The people are bits, the places are flip-flops, and the bell is the **clock**. It is a simple idea, but it can store data, delay it, turn a serial message into parallel, multiply by two, and even make running lights on a festival building.
:::

## What it is

::: define Shift register
Definition: A shift register is a chain of flip-flops with a common clock in which each clock pulse moves the stored bits by one place.
Explanation: Four kinds: SISO, SIPO, PISO, PIPO. A shift to the left multiplies by 2, to the right divides by 2.
Simple example: People on a bench who all move up by one seat.
Scientific example: 0110 (6) shifted left is 1100 (12).
:::

A chain of **D flip-flops** with one common clock. Each output goes to the next input. $n$ flip-flops store $n$ bits.

{{fig:shift-reg}}

| Type | Load (clocks) | Read (clocks) | Example |
|---|---|---|---|
| **SISO** serial in, serial out | $n$ | $n$ (first bit is ready at once, so $n-1$ more) | delay line |
| **SIPO** serial in, parallel out | $n$ | 0 | 74164; serial to parallel |
| **PISO** parallel in, serial out | 1 | $n-1$ | 74165; parallel to serial |
| **PIPO** parallel in, parallel out | 1 | 0 | storage register |

**Universal shift register (74194):** hold, shift left, shift right, parallel load; chosen by two mode lines (a 4-to-1 MUX at each input).

::: example time in a SISO
**Question.** An 8-bit SISO register has a 2 MHz clock. How long is the data delayed?

**Step 1.** *One clock.* $\dfrac1{2\text{ MHz}}=0.5$ µs.

**Step 2.** *Each bit passes 8 stages.* $8\times0.5=\mathbf{4\ \mu s}$.
:::

## Uses

- **Serial ↔ parallel** conversion (USB, UART, SPI)
- **Delay:** $t=n/f$
- **Arithmetic:** shift **left** = ×2; shift **right** = ÷2 (if no 1 falls off)
- Sequence and pseudo-random number generators
- Ring and Johnson counters

**Arithmetic shift right** copies the sign bit, so negative numbers stay negative. **Logical shift** fills with 0. **Rotate** brings the lost bit back to the other end.

## Ring counter

::: define Ring counter
Definition: A ring counter is a shift register whose last output is fed back to its first input.
Explanation: $n$ flip-flops give **n** states. No decoder is needed.
Simple example: One token goes round a table.
Scientific example: 4 bits: 1000 → 0100 → 0010 → 0001.
:::

Join the last output back to the first input. Start with a single 1: 1000 → 0100 → 0010 → 0001 → 1000.

- $n$ flip-flops give **$n$ states** (mod-$n$).
- Needs no decoder: each state has its own output.
- Unused states: $2^n-n$. It must be started correctly, and a wrong state stays for ever unless it is **self-starting**.
- Output frequency $=f/n$.

## Johnson (twisted ring) counter

::: define Johnson counter
Definition: A Johnson counter is a shift register whose complemented last output is fed back to its first input.
Explanation: $n$ flip-flops give **2n** states. Two-input gates decode each state.
Simple example: The token comes back turned over.
Scientific example: 3 bits: 000, 100, 110, 111, 011, 001: 6 states.
:::

Join the **inverted** last output back. 000 → 100 → 110 → 111 → 011 → 001 → 000.

- $n$ flip-flops give **$2n$ states** (mod-$2n$).
- Decoding needs one **2-input** gate per state.
- Unused: $2^n-2n$.
- Output frequency $=f/2n$, with a 50% duty cycle.
- Also called switch-tail or walking ring counter.

| $n$ flip-flops | States |
|---|---|
| Binary counter | $2^n$ |
| Johnson | $2n$ |
| Ring | $n$ |

::: example choose the counter
**Question.** A mod-10 counter is needed. How many flip-flops for ring, Johnson and binary?

**Step 1.** *Ring:* one flip-flop for each state: **10**.

**Step 2.** *Johnson:* each flip-flop gives two states: $10\div2=\mathbf5$.

**Step 3.** *Binary:* $2^3=8$ is too small, $2^4=16$ is enough: **4**.
:::

## LFSR: random-looking numbers

A **linear feedback shift register** feeds back the XOR of some stages. With the right taps it passes through $2^n-1$ states before it repeats. The all-zero state must be avoided. Used in CDMA, encryption, chip testing and CRC.

::: check A 4-bit register holds 1011. It is shifted right twice with 0 entering. What is left?
**Step 1.** Start: 1011 = 11.

**Step 2.** First shift right, a 0 enters on the left: 0101 = 5.

**Step 3.** Second shift: 0010 = 2.

[[0010]]

**Shortcut.** Each shift right = divide by 2 and drop the rest: 11 → 5 → 2. Each shift left = multiply by 2.
:::

::: exam
Number of flip-flops, states of ring and Johnson counters, "PISO loads all bits together", and SISO as a delay.
:::

::: shortcut
- **States:** ring $n$, Johnson $2n$, LFSR $2^n-1$.
- **Serial in, serial out, n bits:** $2n-1$ clocks in total; parallel out after $n$.
- **Delay of SISO:** $\dfrac nf$.
:::

::: mistake
- **"A parallel-in register loads bit by bit."** It loads all in one clock.
- **Swapping $n$ and $2n$.** Ring $n$, Johnson $2n$.
- **"Shifting left divides by 2."** It multiplies.
:::

::: summary
- $n$ flip-flops store $n$ bits.
- SISO delay $n/f$. SIPO: serial to parallel. PISO: parallel to serial.
- Left shift ×2, right shift ÷2.
- Ring: $n$ states. Johnson: $2n$. Binary: $2^n$. LFSR: $2^n-1$.
:::
