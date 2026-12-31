## The story

::: story The very obedient assistant
Imagine an assistant who never gets tired and never makes a mistake, but understands only about a hundred words. He cannot understand "make tea". You must say: *take the pot, open the tap, wait, close the tap, put the pot on the stove...*

The 8086 is this assistant. Its words are **instructions**, and a list of them is a **program**. You will not write long programs in the exam. You need three skills: know the common words, follow a short program line by line with a pencil, and know what happens to the **flags**.
:::

::: recall the registers of the 8086
- **AX** (accumulator), **BX** (base), **CX** (count), **DX** (data). Each splits in two: AH and AL.
- **SI, DI** (index), **BP, SP** (stack), **IP**.
- **CS, DS, SS, ES** (segments).
:::

## Groups of instructions

::: define Instruction set
Definition: The instruction set of a processor is the complete list of instructions that it can execute.
Explanation: Data transfer, arithmetic, logic, string, control transfer and processor control. An instruction = **opcode** + operands; 1 to 6 bytes in the 8086.
Simple example: The words that a clerk understands.
Scientific example: `MOV` changes **no** flags. `INC` changes all but the carry flag.
:::

| Group | Examples |
|---|---|
| **Data transfer** | MOV, XCHG, PUSH, POP, IN, OUT, LEA, LDS, XLAT, PUSHF |
| **Arithmetic** | ADD, ADC, SUB, SBB, INC, DEC, MUL, IMUL, DIV, IDIV, CMP, NEG, DAA, AAA, CBW |
| **Logic** | AND, OR, XOR, NOT, TEST |
| **Shift, rotate** | SHL, SAL, SHR, SAR, ROL, ROR, RCL, RCR |
| **String** | MOVS, CMPS, SCAS, LODS, STOS, with REP |
| **Branch** | JMP, CALL, RET, Jcc, LOOP, INT, IRET |
| **Processor control** | STC, CLC, CLI, STI, STD, CLD, HLT, NOP, WAIT, LOCK, ESC |

## Data transfer

- `MOV destination, source` **copies**. It changes **no flags**.
- Not allowed: memory to memory; a number directly to a segment register; two different sizes; CS as destination.
- `LEA BX, X` loads the **address** of X; `MOV BX, X` loads its **content**.
- `PUSH AX`: SP goes **down** by 2, then the word is stored. `POP`: read, then SP goes **up** by 2.

## Arithmetic

- `ADC` adds the carry too, for long numbers. `INC` and `DEC` do **not** change the carry flag.
- `CMP A, B` subtracts, sets flags, and **throws away** the result. Equal: ZF = 1. A below B (unsigned): CF = 1.

**Multiply:**

| Instruction | Does |
|---|---|
| `MUL BL` | AX = AL × BL |
| `MUL BX` | DX:AX = AX × BX |

**Divide:**

| Instruction | Quotient | Remainder |
|---|---|---|
| `DIV BL` (AX ÷ BL) | AL | AH |
| `DIV BX` (DX:AX ÷ BX) | AX | DX |

If the quotient is too large or the divisor is 0, **interrupt type 0** happens. `IMUL` and `IDIV` are for signed numbers.

**BCD:** `DAA` corrects AL after adding packed BCD.

::: example DAA
**Question.** AL = 38H and BL = 45H are BCD numbers. What is in AL after `ADD AL,BL` and `DAA`?

**Step 1.** *Add in hex.* 38H + 45H = 7DH.

**Step 2.** *Is each digit allowed?* In BCD a digit is at most 9. The lower one is D: too large.

**Step 3.** *DAA adds 06H.* 7DH + 06H = **83H**.

**Shortcut.** Add in decimal: 38 + 45 = 83.
:::

## Logic: three uses

- **AND** with 0 **clears** bits: `AND AL,0FH` keeps the low 4 bits.
- **OR** with 1 **sets** bits.
- **XOR** with 1 **turns over** bits. `XOR AX,AX` makes AX = 0.
- `TEST` is AND without saving the result.
- AND, OR, XOR make CF = 0 and OF = 0. `NOT` changes no flags.

**Shifts:** `SHL AL,1` = ×2. `SHR AL,1` = ÷2 unsigned. `SAR` keeps the sign. For more than one place, put the count in **CL**. The bit that falls out goes to CF.

## Branches and loops

| Compare result | Unsigned jump | Signed jump |
|---|---|---|
| greater | JA | JG |
| less | JB (= JC) | JL |
| equal | JE (= JZ) | JE |

- `LOOP label`: CX = CX − 1, jump if CX ≠ 0. (It does not change flags.)
- `CALL` pushes the return address; `RET` pops it. **NEAR**: only IP (2 bytes). **FAR**: CS and IP (4 bytes).
- Conditional jumps reach only −128 to +127 bytes.

::: example follow the program
```
MOV CX, 0005H
MOV AX, 0000H
L1: ADD AX, CX
LOOP L1
```
CX goes 5, 4, 3, 2, 1. AX = 5+4+3+2+1 = 15 = **000FH**. At the end CX = 0.
:::

## String instructions

Source: **DS:SI**. Destination: **ES:DI**. Count: **CX**. Direction: **DF** (0 = upwards, by `CLD`; 1 = downwards, by `STD`).

`REP MOVSB` copies CX bytes. `REPNE SCASB` searches for the byte in AL.

## Flags

**Status flags (6):** CF carry, PF parity (even number of 1s in the low byte), AF auxiliary carry (bit 3 to bit 4), ZF zero, SF sign, OF overflow.
**Control flags (3):** TF trap (single step), IF interrupt, DF direction.

**OF** = 1 when the signed result does not fit: two positives give a negative, or two negatives give a positive.

::: example flags of an addition
**Question.** AL = 7FH, `ADD AL,01H`. Find AL and the flags CF, ZF, SF, OF.

**Step 1.** *Add.* 7FH + 01H = 80H = 1000 0000.

**Step 2.** *CF: did a ninth bit appear?* No: **CF = 0**.

**Step 3.** *ZF: is the result zero?* No: **ZF = 0**.

**Step 4.** *SF: copy of the top bit.* It is 1: **SF = 1**.

**Step 5.** *OF: did the sign go wrong?* +127 + 1 became −128: **OF = 1**.

**Shortcut.** Plus + plus = minus → OF = 1. Minus + minus = plus → OF = 1. Different signs: never.
:::

## Assembler directives

These are orders to the **assembler**, not to the processor: `DB` (byte), `DW` (word, 2 bytes), `DD` (4 bytes), `EQU`, `ORG`, `SEGMENT/ENDS`, `ASSUME`, `PROC/ENDP`, `END`, `DUP`.

**Assembler** → object file → **linker** → exe. **MACRO** or **procedure**? A macro is copied each time (faster, longer code). A procedure is stored once and called (shorter, a little slower).

::: recall Old syllabus: the 8085 (you can skip this)
8-bit processor, 16-bit address. Flags S, Z, AC, P, CY. `MVI A,55H` loads a number. JMP and CALL are 3 bytes. `DAA` works as above. ALE catches the low address from AD0 to AD7. SP and PC are 16 bits.
:::

::: check After `MOV AL,05H` and `MOV BL,03H` and `MUL BL`, where is the answer?
**Idea.** `MUL` with an 8-bit register multiplies AL by it. The result can have 16 bits, so it needs AX.

**Step 1.** AL × BL = 5 × 3 = 15.

**Step 2.** 15 in hex is 0FH, as 16 bits 000FH.

**Answer.** **AX = 000FH** (AH = 00H, AL = 0FH).

**Remember.** 8 bits × 8 bits → AX. 16 bits × 16 bits → DX:AX. CF and OF are 0 here, because the upper half is zero.
:::

## The method, slowly

**To follow a program, make a small table.** One column for each register, one row for each line. Do not try to keep it in your head.

1. Write the start values.
2. After each line change **only** what this line changes.
3. After arithmetic, note the flags that the next jump will ask for.
4. In a loop, do the first round, the second round and the last round. Usually you then see the pattern.

**Three questions that solve most of it:** Is the number hexadecimal? Does this instruction change the flags? Is it a register or, with brackets, a place in memory?

## More solved examples

::: try a division
AX = 0064H, BL = 07H, then `DIV BL`. What is in AL and AH?
---
**Step 1.** 64H = 100 in decimal.

**Step 2.** $100\div7=14$, and 2 is left.

**Step 3.** Quotient in AL: 14 = **0EH**. Remainder in AH: **02H**. So AX = 020EH.
:::

::: try flags of a subtraction
AL = 30H, then `SUB AL,50H`. Find AL, CF, ZF and SF.
---
**Step 1.** 30H is smaller than 50H, so we must borrow: **CF = 1**.

**Step 2.** $130H-50H=\mathbf{E0H}$.

**Step 3.** Not zero: **ZF = 0**. E0H = 1110 0000, the top bit is 1: **SF = 1**.

**Meaning.** As a signed number E0H is −32, and $48-80=-32$. Right.
:::

::: try rotate
AL = 81H and CF = 0. What is the result of `ROL AL,1`? And of `RCL AL,1`?
---
81H = 1000 0001.

**ROL:** the top bit comes back at the bottom: 0000 0011 = **03H**, CF = 1.

**RCL:** the old **carry** (0) comes in at the bottom, the top bit goes into the carry: 0000 0010 = **02H**, CF = 1.
:::

::: try find the largest number
Read this program. What is in AL at the end?
```
      MOV CX, 5
      LEA SI, LIST
      MOV AL, 0
NEXT: CMP AL, [SI]
      JAE SKIP
      MOV AL, [SI]
SKIP: INC SI
      LOOP NEXT
```
---
**Step 1.** CX counts five numbers. SI points at the first one.

**Step 2.** `CMP AL,[SI]` compares the best number so far with the new one.

**Step 3.** `JAE`: if the old one is larger or equal, keep it. If not, take the new one.

**Step 4.** `INC SI` goes to the next byte. `LOOP` repeats until CX = 0.

**Answer.** AL holds the **largest** unsigned number of the list. Change `JAE` to `JBE` and start with AL = FFH, and you get the smallest.
:::

::: try exchange with the stack
```
PUSH AX
PUSH BX
POP AX
POP BX
```
What happened?
---
**Step 1.** After the two PUSH: BX is on top, AX below it.

**Step 2.** `POP AX` takes the top one: AX gets the old BX.

**Step 3.** `POP BX` takes the next: BX gets the old AX.

**Answer.** AX and BX are **exchanged**. SP is where it was. `XCHG AX,BX` does the same in one line.
:::

## Also asked in the exam

**Searching a table:** `CLD` first (move forward), then `REPNE SCASB`. **JCXZ** jumps when CX is 0. `STC` and `CLC` set and clear the carry flag to carry the result.

**Jumps:** `JMP 023AH`: near, only IP changes. `JMP [BX]`: near, indirect, IP comes from memory. `JMP DWORD PTR [BX]`: far (**intersegment**), IP and CS come from memory.

**PUSH BX:** SP goes down by 2. BL is stored at the lower address, BH at the higher one. The stack is last in, first out.

**After AAD** SF, ZF and PF follow AL. CF, AF and OF have no defined value. **DAA** adds 6 when a digit is more than 9.

**Which group?** STC, CMC, NOP: processor control. JNO: branch. CWD: word to double word (arithmetic). SAHF, POPF: change the flags.

**Passing values to a procedure:** in registers, in named memory places, on the stack.

**Correcting BCD and ASCII results**

| After | Packed BCD (two digits in a byte) | Unpacked or ASCII digits |
|---|---|---|
| addition | **DAA** | **AAA** |
| subtraction | **DAS** | **AAS** |
| multiplication | none | **AAM** (after MUL) |
| division | none | **AAD** (**before** DIV) |

DAA and DAS work on **AL**, so they are 8-bit instructions.

**One line of assembly has four fields:** `NEXT: MOV AX,BX ; copy` = **label**, **mnemonic**, **operand**, **comment**, in this order.

**Kinds of assembler:** *resident* (self) assembler: makes code for the computer it runs on. *Cross assembler:* runs on one computer and makes code for another, for example a PC for the 8051. *One-pass:* reads the program once. *Two-pass:* first collects all labels, then writes the code. Assembly runs faster than the same job in a high level language.

::: exam
Follow short programs, results of MUL and DIV, `DAA`, what CALL and RET do, and flags after an ADD.
:::

::: shortcut
- **`XOR AX,AX`** clears AX and the carry. **`SHL` 1** = ×2, `SHR` 1 = ÷2.
- **PUSH: SP − 2. POP: SP + 2.**
- **`LOOP` uses CX.** CX = 0 at the start: 65,536 rounds.
- **Time = clock cycles ÷ frequency.** 10 clocks at 5 MHz: 2 µs.
:::

::: mistake
- **Forgetting hexadecimal.** 10H is 16.
- **"MOV changes flags."** It does not.
- **SP goes up on PUSH.** It goes down.
:::

::: summary
- MUL: AX or DX:AX. DIV: quotient AL (AX), remainder AH (DX).
- PUSH: SP − 2. POP: SP + 2. CALL pushes, RET pops.
- LOOP: CX − 1, jump if not 0.
- AND clears, OR sets, XOR turns over.
- String: DS:SI → ES:DI, CX, DF.
- CMP only sets flags.
:::
