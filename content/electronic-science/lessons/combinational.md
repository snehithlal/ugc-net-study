## The story

::: story The railway junction
At a big railway station, ten tracks arrive but only one goes over the bridge. A signalman pulls levers and **chooses** which train goes. That is a **multiplexer**. On the other side of the bridge, one track opens into ten platforms, and another signalman sends each train to its platform. That is a **demultiplexer**.

And there is a clerk who reads "platform number 5" and switches on lamp 5 only. That is a **decoder**. These workers have one thing in common: they have **no memory**. They look only at the levers *now*. This is the meaning of **combinational** logic.
:::

## Combinational or sequential?

| Combinational | Sequential |
|---|---|
| output depends on present inputs only | on present inputs **and** the past |
| no memory, no clock | flip-flops, usually a clock |
| adder, MUX, decoder | counter, register |

## Adders

| | Sum | Carry | Gates |
|---|---|---|---|
| **Half adder** | $A\oplus B$ | $AB$ | 1 XOR, 1 AND |
| **Full adder** | $A\oplus B\oplus C$ | $AB+BC+CA$ | 2 half adders + 1 OR |

Half subtractor: difference $A\oplus B$, borrow $\bar AB$.

A half adder needs **5** NAND gates; a full adder **9**.

**Ripple carry adder:** full adders in a chain. The carry travels through all of them, so it is slow: delay ≈ $n\times t_{carry}$.

**Carry look-ahead adder:** calculates all carries at once with $G=AB$ (generate) and $P=A\oplus B$ (propagate): $C_{i+1}=G_i+P_iC_i$. Fast, but needs more gates. (IC 74182; 7483 is a 4-bit adder.)

**Subtraction:** add the 2's complement. XOR gates turn B over when the mode line M = 1, and M is also the first carry. One circuit does both.

**BCD adder:** add in binary. If the result is **above 9 or a carry appears, add 0110**. It skips the six unused codes.

::: example BCD addition
**Question.** Add 7 and 8 in BCD.

$0111+1000=1111$ (15). It is above 9, so add 0110: $1111+0110=1\,0101$. Read: carry 1 and 0101 = **15**.
:::

## Multiplexer (MUX): many to one

$2^n$ inputs, $n$ select lines, one output. For a 4-to-1:

$$Y=\bar S_1\bar S_0I_0+\bar S_1S_0I_1+S_1\bar S_0I_2+S_1S_0I_3$$

{{fig:mux}}

- **Parallel to serial** conversion: let a counter drive the select lines.
- **Makes any logic function.** A $2^n$-to-1 MUX makes any function of $n$ variables directly, and of $n+1$ variables if the inputs may be 0, 1, $D$ or $\bar D$.
- Building bigger ones: a 16-to-1 from 4-to-1 needs $4+1=5$. A $2^n$-to-1 from 2-to-1 needs $2^n-1$.

::: example a function with a MUX
**Question.** Make $F(A,B,C)=\Sigma m(1,2,6,7)$ with a 4-to-1 MUX; A and B are the select lines.

Write the pairs: (0,1): only 1, so $I_0=C$. (2,3): only 2, so $I_1=\bar C$. (4,5): none, so $I_2=0$. (6,7): both, so $I_3=1$.
:::

**Demultiplexer:** one input to one of $2^n$ outputs. It is a **decoder** whose enable pin is used as the data input.

## Decoder and encoder

- **Decoder:** $n$ inputs, up to $2^n$ outputs, only one active. 3-to-8: **74138**. Uses: choosing a memory chip, driving displays.
- A decoder gives all **minterms**, so a decoder + OR gates makes any function. A full adder = one 3-to-8 decoder + two OR gates.
- **BCD to seven segment** (7447 for common anode, 7448 for common cathode).
- **Encoder:** the opposite; $2^n$ inputs to $n$ outputs. A **priority encoder** answers for the highest active input. Keyboards use it.
- 4-to-16 decoder from 3-to-8: needs 2 (and an inverter).

## Other useful blocks

- **Comparator** (7485): $A=B$ is found by XNOR of each bit pair and AND of all. For 1 bit: $A>B=A\bar B$.
- **Parity generator:** a chain of XORs. **Even parity** makes the total number of 1s even.
- **Code converters:** binary to Gray needs $n-1$ XORs.
- **Multiplier:** $n\times m$ array needs $nm$ AND gates. The result has $n+m$ bits.

::: check How many select lines does a 32-to-1 MUX need?
$2^5=32$: **5**.
:::

## Also asked in the exam

**Counting:** an n : 1 multiplexer needs n − 1 multiplexers of 2 : 1 (32 : 1 needs 31). A 2 : 1 multiplexer can make every logic function, and even a latch.

**Demultiplexers:** a 1 : 256 made from 1 : 4 needs $64+16+4+1=85$.

**Large from small:** a 64-input multiplexer needs nine 8-input ones, a 6-to-64 decoder nine 3-to-8 ones. **Overflow:** the carries into and out of the sign bit differ.

::: exam
Number of select lines, "BCD to 7 segment is a decoder", add 0110, and functions with a MUX.
:::

::: mistake
- **Swapping MUX and DEMUX.** MUX: many in, one out.
- **"Decoder needs as many inputs as outputs."** $n$ and $2^n$.
- **Forgetting the carry case** in BCD addition (9 + 9 = 18 gives 1 0010, which looks valid, but has a carry).
:::

::: summary
- Half adder: XOR + AND. Full adder: 2 HA + OR; carry $AB+BC+CA$.
- Ripple is slow; look-ahead is fast.
- BCD: above 9 or carry → add 0110.
- MUX: $2^n$ to 1, $n$ selects; parallel to serial; any function.
- Decoder: $n$ to $2^n$; gives minterms. DEMUX = decoder + data on enable.
- Priority encoder: the highest input wins.
:::
