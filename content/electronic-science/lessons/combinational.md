## The story

::: story The railway junction
At a big railway station, ten tracks arrive but only one goes over the bridge. A signalman pulls levers and **chooses** which train goes. That is a **multiplexer**. On the other side of the bridge, one track opens into ten platforms, and another signalman sends each train to its platform. That is a **demultiplexer**.

And there is a clerk who reads "platform number 5" and switches on lamp 5 only. That is a **decoder**. These workers have one thing in common: they have **no memory**. They look only at the levers *now*. This is the meaning of **combinational** logic.
:::

## Combinational or sequential?

::: define Combinational and sequential circuit
Definition: In a combinational circuit the output depends only on the present inputs. In a sequential circuit it depends on the present inputs and on the past, which is stored in memory elements.
Explanation: Sequential = combinational logic + flip-flops + feedback.
Simple example: A lamp switch, and a lock with a number code that must be entered in order.
Scientific example: Combinational: adder, MUX, decoder. Sequential: counter, register.
:::

| Combinational | Sequential |
|---|---|
| output depends on present inputs only | on present inputs **and** the past |
| no memory, no clock | flip-flops, usually a clock |
| adder, MUX, decoder | counter, register |

## Adders

::: define Half adder and full adder
Definition: A half adder adds two bits and gives sum and carry. A full adder adds three bits: two bits and the carry from the lower place.
Explanation: Half: $S=A\oplus B$, $C=AB$. Full: $S=A\oplus B\oplus C_{in}$, $C_{out}=AB+C_{in}(A\oplus B)$.
Simple example: Adding on paper: you must not forget the "carry one".
Scientific example: Full adder = 2 half adders + 1 OR gate. 1 + 1 + 1 = 11 (sum 1, carry 1).
:::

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

**Step 1.** *Add in binary.* 0111 + 1000 = 1111 (15).

**Step 2.** *Is it a BCD digit?* The largest is 1001 (9). 1111 is not allowed.

**Step 3.** *Add 6 (0110)* to jump over the six unused codes: 1111 + 0110 = 1 0101.

**Step 4.** *Read.* Carry 1 and 0101: the digits 1 and 5 = **15**.

**Shortcut.** Sum above 9 or a carry → + 6.
:::

## Multiplexer (MUX): many to one

::: define Multiplexer
Definition: A multiplexer (MUX) is a combinational circuit that connects one of many data inputs to a single output, chosen by select lines.
Explanation: $2^n$ inputs need $n$ select lines. It can realise any function of $n+1$ variables with $2^n$ inputs.
Simple example: A railway switch that leads one of many tracks to the platform.
Scientific example: 32-to-1 from 8-to-1: four of them and one 4-to-1.
:::

$2^n$ inputs, $n$ select lines, one output. For a 4-to-1:

$$Y=\bar S_1\bar S_0I_0+\bar S_1S_0I_1+S_1\bar S_0I_2+S_1S_0I_3$$

{{fig:mux}}

- **Parallel to serial** conversion: let a counter drive the select lines.
- **Makes any logic function.** A $2^n$-to-1 MUX makes any function of $n$ variables directly, and of $n+1$ variables if the inputs may be 0, 1, $D$ or $\bar D$.
- Building bigger ones: a 16-to-1 from 4-to-1 needs $4+1=5$. A $2^n$-to-1 from 2-to-1 needs $2^n-1$.

::: example a function with a MUX
**Question.** Make $F(A,B,C)=\Sigma m(1,2,6,7)$ with a 4-to-1 MUX; A and B are the select lines.

**Step 1.** *A and B choose the input.* Each input covers two rows: C = 0 and C = 1.

**Step 2.** *Rows 0 and 1 (AB = 00).* Only row 1 is in the list, and there C = 1. So $I_0=C$.

**Step 3.** *Rows 2 and 3 (01).* Only 2, there C = 0. So $I_1=\bar C$.

**Step 4.** *Rows 4 and 5 (10).* None. So $I_2=0$.

**Step 5.** *Rows 6 and 7 (11).* Both. So $I_3=1$.

**Shortcut.** Even row only → $\bar C$, odd row only → C, both → 1, none → 0.
:::

**Demultiplexer:** one input to one of $2^n$ outputs. It is a **decoder** whose enable pin is used as the data input.

## Decoder and encoder

::: define Decoder and encoder
Definition: A decoder changes an n-bit code into at most 2ⁿ outputs, of which exactly one is active. An encoder does the opposite: it gives the code of the active input.
Explanation: Each output of a decoder is a **minterm**. A **priority** encoder takes the highest active input.
Simple example: Room number → the right door, and door → its number.
Scientific example: A 3-to-8 decoder and OR gates make a full adder.
:::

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
**Formula.** $n$ select lines choose among $2^n$ inputs.

**Step 1.** $2^n=32$.

**Step 2.** $2^5=32$, so $n=5$.

[[5 select lines]]

**Shortcut.** How many 8-to-1 MUX for 32-to-1? $\dfrac{32}8=4$, then $\dfrac48$ → 1 more: 5 in all (or 4 and one 4-to-1).
:::

## What the papers keep asking

1. **How many small MUX for a large one?** With 2:1 MUX for $2^n$ inputs: always $2^n-1$.
2. **A function with a MUX:** which signals go to $I_0,I_1,I_2,I_3$?
3. **A MUX as a gate, or even as a latch.**
4. **How many NAND gates?**
5. Full adder, decoder, comparator: outputs for given inputs.

**A function of three variables with a 4:1 MUX.** Let A and B be the select lines. For each pair AB look at the **two** rows C = 0 and C = 1:

| F for C = 0, C = 1 | Connect |
|---|---|
| 0, 0 | 0 |
| 1, 1 | 1 |
| 0, 1 | C |
| 1, 0 | $\bar C$ |

## More solved examples

::: try a function with a 4:1 MUX
$F(A,B,C)=\Sigma m(0,3,4,5)$, A and B are the select lines.
---
**Step 1.** Pairs: AB = 00: rows 0, 1. AB = 01: rows 2, 3. AB = 10: rows 4, 5. AB = 11: rows 6, 7.

**Step 2.** Rows 0, 1: values 1, 0 → $I_0=\bar C$.

**Step 3.** Rows 2, 3: values 0, 1 → $I_1=C$.

**Step 4.** Rows 4, 5: values 1, 1 → $I_2=1$. Rows 6, 7: 0, 0 → $I_3=0$.

**Answer.** $\mathbf{(\bar C,\ C,\ 1,\ 0)}$.
:::

::: try build a large MUX
How many 4:1 MUX do we need for a 64:1 MUX? And how many 2:1 MUX?
---
**Step 1.** First level: $64/4=16$. Second: $16/4=4$. Third: $4/4=1$. Together $\mathbf{21}$.

**Step 2.** With 2:1: $32+16+8+4+2+1=\mathbf{63}$, that is $64-1$.

**The same works for demultiplexers,** only from one to many.
:::

::: try gates from a 2:1 MUX
Output $Y=\bar SI_0+SI_1$. Make an AND, an OR and an XOR of A and B.
---
Let A be the select line S.

**AND:** $I_0=0$, $I_1=B$. Then $Y=AB$.

**OR:** $I_0=B$, $I_1=1$. Then $Y=\bar AB+A=A+B$.

**XOR:** $I_0=B$, $I_1=\bar B$. Then $Y=\bar AB+A\bar B$.

**Latch:** connect Y back to $I_0$. With S = 0 it keeps its old value.
:::

::: try full adder and overflow
Add the 4-bit signed numbers 0110 and 0011. Find the sum, the carry and the overflow.
---
**Step 1.** $6+3=9$: 0110 + 0011 = 1001. No carry out.

**Step 2.** As a signed number 1001 is −7. Two positive numbers gave a negative one: **overflow**.

**Step 3.** The rule: carry **into** the sign bit is 1, carry **out** of it is 0. They are different, so there is overflow.
:::

::: try fewest NAND gates
How many 2-input NAND gates for (a) $A\oplus B$, (b) $AB+C$, (c) a full adder?
---
**(a)** 4. **(b)** $AB+C=\overline{\overline{AB}\cdot\bar C}$: one for $\overline{AB}$, one as inverter for C, one at the end: **3**. **(c)** 9.

**Remember also:** AND 2, OR 3, NOR 4, XNOR 5, half adder 5.
:::

## Also asked in the exam

**Counting:** an n : 1 multiplexer needs n − 1 multiplexers of 2 : 1 (32 : 1 needs 31). A 2 : 1 multiplexer can make every logic function, and even a latch.

**Demultiplexers:** a 1 : 256 made from 1 : 4 needs $64+16+4+1=85$.

**Large from small:** a 64-input multiplexer needs nine 8-input ones, a 6-to-64 decoder nine 3-to-8 ones. **Overflow:** the carries into and out of the sign bit differ.

::: exam
Number of select lines, "BCD to 7 segment is a decoder", add 0110, and functions with a MUX.
:::

::: shortcut
- **$2^n$-to-1 MUX makes any function of $n+1$ variables.**
- **n-bit ripple adder delay:** $n$ × carry delay.
- **Decoder n → $2^n$; 4-to-16 from 3-to-8: two of them.**
- **n-bit comparator truth table:** $2^{2n}$ rows.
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
