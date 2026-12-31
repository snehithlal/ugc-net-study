## The story

::: story The mathematician who never saw a computer
George Boole, a school teacher in England, asked around 1850 a strange question: *can we do algebra with TRUE and FALSE in place of numbers?* People found it interesting and useless. Ninety years later, a student named Claude Shannon noticed that switches also have two states, on and off. Boole's useless algebra was exactly the language of switching circuits.

Why learn it? Because **every gate you remove saves money, space and heat**, a million times over. Boolean algebra and the K-map are two ways to remove gates without changing the result.
:::

## Number systems

| System | Base | Digits |
|---|---|---|
| Binary | 2 | 0, 1 |
| Octal | 8 | 0 to 7 |
| Decimal | 10 | 0 to 9 |
| Hexadecimal | 16 | 0 to 9, A to F |

- **To decimal:** multiply each digit by its place value. $1011_2=8+2+1=11$.
- **From decimal:** divide by the base again and again; read the remainders **upwards**. For fractions, multiply and read the whole parts **downwards**.
- **Binary ↔ hex:** groups of 4 bits. **Binary ↔ octal:** groups of 3 bits. Start from the point.

**Negative numbers (2's complement):** turn all bits over and add 1. Range for $n$ bits: $-2^{n-1}$ to $2^{n-1}-1$. For 8 bits: −128 to +127. It has only one zero, and the same adder can subtract.

**Overflow** in 2's complement: adding two numbers of the same sign gives the opposite sign.

::: example −20 in 8 bits
20 = 0001 0100. Turn over: 1110 1011. Add 1: **1110 1100** = ECH.
:::

**Codes:**

| Code | Note |
|---|---|
| **BCD (8421)** | each decimal digit in 4 bits; 1010 to 1111 not used |
| **Excess-3** | BCD + 3; **self-complementing** |
| **Gray** | neighbours differ in **one** bit; used in shaft encoders and K-maps |
| **ASCII** | 7 bits for characters; 'A' = 65 = 41H |
| 2421 | weighted, self-complementing |

Binary → Gray: copy the first bit, then XOR neighbours. Gray → binary: copy the first bit, then XOR each new Gray bit with the **last binary** bit.

## Rules of Boolean algebra

| Rule | Form |
|---|---|
| Identity | $A+0=A$, $A\cdot1=A$ |
| Null | $A+1=1$, $A\cdot0=0$ |
| Same | $A+A=A$, $A\cdot A=A$ |
| Opposite | $A+\bar A=1$, $A\bar A=0$ |
| **Absorption** | $A+AB=A$, $A(A+B)=A$ |
| | $A+\bar AB=A+B$ |
| Distribution | $A+BC=(A+B)(A+C)$ |
| **De Morgan** | $\overline{A+B}=\bar A\bar B$, $\overline{AB}=\bar A+\bar B$ |
| **Consensus** | $AB+\bar AC+BC=AB+\bar AC$ |

De Morgan in words: *break the bar, change the sign.*

**Duality:** exchange + and ·, and 0 and 1; a true rule stays true.

::: example simplify by algebra
$F=AB+A\bar B+\bar AB=A(B+\bar B)+\bar AB=A+\bar AB=\mathbf{A+B}$.
:::

## Gates

- **Universal gates:** NAND and NOR. Each alone can make any circuit.
- NAND only: NOT needs 1, AND 2, OR 3, **XOR 4**. NOR only: NOT 1, OR 2, AND 3, XOR 5.
- **XOR** $=A\bar B+\bar AB$: 1 when the inputs differ; with many inputs, 1 for an **odd** number of 1s. Used in parity and adders. **XNOR** is the equality gate.

## SOP, POS, minterms, maxterms

- **Minterm:** a product with every variable; belongs to an output of 1. $\Sigma m$.
- **Maxterm:** a sum with every variable; belongs to an output of 0. $\Pi M$.
- $\Sigma m(1,3,5)$ of 3 variables = $\Pi M(0,2,4,6,7)$: the missing numbers.
- $n$ variables: $2^n$ minterms and $2^{2^n}$ different functions.

## Karnaugh map

A truth table drawn so that neighbours differ in **one** variable. Rows and columns go in Gray order: **00, 01, 11, 10**.

{{fig:kmap}}

**Rules for grouping 1s:**

1. Groups of **1, 2, 4, 8, 16** only.
2. As **large** as possible, as **few** as possible.
3. They may overlap.
4. The edges are neighbours: left with right, top with bottom, and the four corners.
5. **Don't care (X)** may be taken as 1 if it helps, or ignored.

A group of $2^k$ cells removes $k$ variables. Keep the variables that do **not** change.

- **Prime implicant:** a group that cannot be made larger.
- **Essential prime implicant:** covers a 1 that no other group covers. It must be used.

::: example a K-map by steps
**Question.** Simplify $F(A,B,C,D)=\Sigma m(0,2,8,10,5,7,13,15)$.

**Step 1.** 0, 2, 8, 10 are the four **corners**: B = 0 and D = 0 in all. Term: $\bar B\bar D$.

**Step 2.** 5, 7, 13, 15 are the middle square: B = 1 and D = 1. Term: $BD$.

**Answer.** $F=\bar B\bar D+BD=\mathbf{\overline{B\oplus D}}$.
:::

For more than about 5 variables use the **Quine-McCluskey** (tabular) method; a computer can do it.

**Hazard (glitch):** a wrong short pulse because paths have different delays. Adding the consensus term removes a static hazard.

::: check How many NAND gates make a 2-input OR?
**Three.** Two of them invert A and B; the third gives $\overline{\bar A\bar B}=A+B$.
:::

## The method, slowly

**The K-map, without mistakes**

1. Write the order of rows and columns as **00, 01, 11, 10**. Never 00, 01, 10, 11.
2. Put a 1 in every place of the list, an X for "don't care".
3. Make the **largest** groups first: 8, then 4, then 2, then 1. Edges are neighbours, and so are the four corners.
4. Use an X only if it makes a group larger. Nobody has to cover an X.
5. Every 1 must be in at least one group. Stop when all are covered.
6. **Read a group:** which letters keep the same value everywhere in the group? Only those stay. Value 1: the letter. Value 0: the letter with a bar.

A group of 2 removes one letter, 4 removes two, 8 removes three.

## More solved examples

::: try with don't cares
$F(A,B,C,D)=\Sigma m(1,3,7,11,15)$, don't care 0, 2, 5.
---
**Step 1.** The column CD = 11 holds 3, 7, 15, 11: a group of 4. In it only C and D stay the same: **CD**.

**Step 2.** The 1 at place 1 is still free. The first row (AB = 00) holds 0, 1, 3, 2. With the X at 0 and 2 this is a group of 4: $\mathbf{\bar A\bar B}$.

**Step 3.** All 1s are covered. The X at 5 is not needed.

**Answer.** $F=\mathbf{CD+\bar A\bar B}$.
:::

::: try number changes
Write $45.625$ in binary and in hexadecimal.
---
**Step 1.** Whole part: $45=32+8+4+1$, so 101101.

**Step 2.** After the point, multiply by 2 and take the whole number: $0.625\times2=\mathbf1.25$, $0.25\times2=\mathbf0.5$, $0.5\times2=\mathbf1.0$. So .101.

**Step 3.** Binary: **101101.101**.

**Step 4.** Make groups of four from the point: 0010 1101 . 1010. Hexadecimal: **2D.A**.
:::

::: try subtract with 2's complement
Calculate $9-14$ with 8 bits.
---
**Step 1.** 14 = 0000 1110. Turn every bit over: 1111 0001. Add 1: 1111 0010. This is −14.

**Step 2.** Add 9: 0000 1001 + 1111 0010 = 1111 1011.

**Step 3.** The first bit is 1, so the result is negative. Turn over and add 1: 0000 0101 = 5.

**Answer.** **−5**.
:::

::: try only NAND gates
Build $F=AB+CD$ with NAND gates only.
---
**Step 1.** Put two bars over it. That changes nothing: $F=\overline{\overline{AB+CD}}$.

**Step 2.** De Morgan inside: $\overline{AB+CD}=\overline{AB}\cdot\overline{CD}$.

**Step 3.** So $F=\overline{\overline{AB}\cdot\overline{CD}}$. Every bar over a product is one NAND gate.

**Answer.** **Three** NAND gates. Remember: a sum of products becomes NAND-NAND directly.
:::

## Also asked in the exam

**Entered variable map:** a small Karnaugh map with variables inside its cells. **Watch out:** a big group is not needed when smaller necessary groups already cover it, for example Σm(3, 4, 5, 7, 9, 13, 14, 15).

**Negative OR** ($\bar A+\bar B$) = NAND. **Negative AND** ($\bar A\bar B$) = NOR. **Sign-magnitude:** the first bit is the sign, −56 = 1 0111000.

**(r−1)'s complement subtraction:** add, then add the end carry. No carry: complement the result and write a minus.

::: exam
Base conversion, Gray code gates ($n-1$ XORs), K-map order, and simplification.
:::

::: mistake
- **Grouping 3 or 6 cells.** Only powers of 2.
- **Order 00, 01, 10, 11** in a K-map.
- **Breaking a bar without changing the sign.**
:::

::: summary
- 4 bits = 1 hex digit, 3 bits = 1 octal digit.
- 2's complement: invert, add 1. Range $-2^{n-1}$ to $2^{n-1}-1$.
- Gray: one bit changes. BCD: 0 to 9 only.
- $A+AB=A$, $A+\bar AB=A+B$, De Morgan, consensus.
- K-map: big groups of 2, 4, 8; edges join; a group of $2^k$ removes $k$ variables.
:::
