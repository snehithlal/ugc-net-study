## The story

::: story Five ways to find a book
"Bring me the book." There are many ways to say which one. *"This one in my hand"* (immediate). *"The one your brother is holding"* (register). *"The one on shelf 30"* (direct). *"Look at the paper in your brother's hand; it has the shelf number"* (indirect). *"Start at shelf 100 and go further by the number I say"* (indexed).

The 8051 finds its data in these same five ways. They are the **addressing modes**, and the whole instruction set uses them again and again. If you can read the signs `#` and `@`, you already know half of it.
:::

## Addressing modes

::: define Addressing modes of the 8051
Definition: The addressing mode is the way in which an instruction gives its operand: immediate, register, direct, register indirect, or indexed.
Explanation: `MOV A,#25H` (the number), `MOV A,25H` (the content of 25H), `MOV A,@R0` (R0 points), `MOVC A,@A+DPTR` (table in ROM). Only **R0** and **R1** can point.
Simple example: Money in the hand, money in drawer 25, a note that tells the drawer.
Scientific example: Forgetting `#` is the most common mistake: 25H becomes an address.
:::

| Mode | Example | Where is the data? |
|---|---|---|
| **Immediate** | `MOV A,#25H` | in the instruction (sign **#**) |
| **Register** | `MOV A,R3` | in a register |
| **Direct** | `MOV A,30H` | at RAM address 30H |
| **Register indirect** | `MOV A,@R0` | at the address **in** R0 (sign **@**) |
| **Indexed** | `MOVC A,@A+DPTR` | code memory, base + A (tables) |

{{fig:addr-modes}}

Remember: only **R0 and R1** can be used with @ for internal RAM. SFRs can be reached only by **direct** addressing.

::: example direct or indirect?
RAM 40H holds 55H, and R0 = 40H.

`MOV A,#40H` → A = **40H**. `MOV A,40H` → A = **55H**. `MOV A,R0` → A = **40H**. `MOV A,@R0` → A = **55H**.
:::

## MOV, MOVX, MOVC

- **MOV:** inside RAM and SFR.
- **MOVX:** e**X**ternal data memory: `MOVX A,@DPTR`, `MOVX @R0,A`.
- **MOVC:** **C**ode memory (read only): look-up tables.

Others: `PUSH 30H`, `POP`, `XCH A,R1`, `XCHD A,@R0` (only the low 4 bits), `SWAP A` (exchanges the two halves of A).

## Arithmetic

- `ADD A,src`, `ADDC` (with carry), `SUBB A,src` (always **with borrow**, so clear CY first with `CLR C`).
- `INC`, `DEC` (no flags). `INC DPTR` exists; `DEC DPTR` does not.
- `MUL AB`: product, **low byte in A, high byte in B**. OV = 1 if it is above FFH.
- `DIV AB`: **quotient in A, remainder in B**. OV = 1 if B = 0.
- `DA A`: decimal correction after ADD.

::: example MUL and DIV
**Question 1.** A = 25 (19H), B = 10 (0AH). What does `MUL AB` give?

**Step 1.** *Multiply in decimal.* $25\times10=250$.

**Step 2.** *Into hex, 16 bits.* 250 = 00FAH.

**Step 3.** *Low byte in A, high byte in B.* A = **FAH**, B = **00H**.

**Question 2.** A = 95, B = 10. What does `DIV AB` give?

**Step 1.** *Divide.* $95\div10=9$, and 5 is left.

**Step 2.** *Quotient in A, remainder in B.* A = **9**, B = **5**. This is how a number is split into digits.
:::

## Logic and bits

- `ANL` (clear bits), `ORL` (set bits), `XRL` (turn bits over), `CPL A`, `CLR A`.
- `RL, RR` rotate; `RLC, RRC` rotate through carry.
- **Single bits:** `SETB P1.0`, `CLR P1.0`, `CPL P1.0`, `MOV C,P1.2`, `ANL C,bit`. This is the great strength of the 8051.

## Jumps

| Instruction | Reach | Bytes |
|---|---|---|
| **SJMP** | −128 to +127 | 2 |
| **AJMP** | same 2 KB block | 2 |
| **LJMP** | all 64 KB | 3 |

- `JZ`, `JNZ`: test A. `JC`, `JNC`: carry. `JB bit`, `JNB bit`, `JBC` (jump and clear).
- **`DJNZ R2,label`:** decrease, jump if not zero: loops.
- **`CJNE A,#50,label`:** compare, jump if not equal. CY = 1 if A is smaller.
- `ACALL` (2 KB), `LCALL` (64 KB), `RET`, `RETI`.

::: example a delay loop
```
      MOV R2,#200     ; 1 cycle
HERE: DJNZ R2,HERE    ; 2 cycles × 200
```

**Step 1.** *One machine cycle at 12 MHz.* $12\div12\text{ MHz}=1$ µs.

**Step 2.** *MOV runs once.* 1 cycle.

**Step 3.** *DJNZ runs 200 times,* 2 cycles each: 400 cycles.

**Step 4.** *Together.* $1+400=401$ cycles = **401 µs**.
:::

::: example add five numbers
```
      MOV R0,#40H     ; first address
      MOV R2,#5       ; count
      CLR A
AGAIN:ADD A,@R0
      INC R0
      DJNZ R2,AGAIN
```
The indirect mode lets one line reach five places.
:::

## Directives and data

`ORG` (start address), `DB` (byte), `EQU`, `END`, `BIT`. `DB "INDIA"` uses 5 bytes, one for each letter.

**Machine cycle** = 12 clocks. Most instructions take 1, jumps 2, and **MUL and DIV take 4**.

::: check What is A after `MOV A,#3CH` and `SWAP A`?
**Idea.** `SWAP A` exchanges the two halves (nibbles) of the accumulator. Each hex digit is one nibble.

**Step 1.** 3CH = 0011 1100. High half 3, low half C.

**Step 2.** Change places: 1100 0011.

**Answer.** A = **C3H**.

**Shortcut.** Just write the two hex digits the other way round. `SWAP A` is the same as four times `RL A`, and it changes no flags.
:::

## The method, slowly

1. Look at the sign in front of the number. `#30H` is the **number** 30H. `30H` is the **place** 30H in memory. `@R0` is the place whose address stands in R0.
2. Make a table with A, the registers and the carry, and go line by line.
3. For a loop, count the rounds: `DJNZ` takes 1 away and jumps while the result is not 0.
4. For a delay: rounds × cycles of one round × time of one machine cycle. With 12 MHz one cycle is 1 µs, with 11.0592 MHz it is 1.085 µs.

## More solved examples

::: try a longer delay
Crystal 12 MHz. How long does this take, roughly?
```
      MOV R1, #200
OUT:  MOV R2, #250
IN:   DJNZ R2, IN
      DJNZ R1, OUT
```
---
**Step 1.** One cycle is 1 µs. `DJNZ` needs 2 cycles.

**Step 2.** Inner loop: $250\times2=500$ µs.

**Step 3.** It runs 200 times: $200\times500\ \mu s=\mathbf{100\ ms}$.

**Exact:** each outer round has 3 more cycles, so 100.6 ms. In the exam choose the nearest.
:::

::: try look for a number
What does this do?
```
      MOV R0, #40H
      MOV R3, #10
L1:   CJNE @R0, #55H, NO
      SETB P1.0
      SJMP DONE
NO:   INC R0
      DJNZ R3, L1
DONE: ...
```
---
**Step 1.** R0 points to 40H. R3 counts ten bytes.

**Step 2.** `CJNE`: compare, and jump if **not** equal.

**Step 3.** If the byte is 55H, P1.0 becomes 1 and the search ends. If not, take the next byte.

**Answer.** It **searches 55H** in the places 40H to 49H and switches P1.0 on when it is found.
:::

::: try subtraction with borrow
A = 25H, R0 = 10H, and the carry is 1. What is A after `SUBB A,R0`?
---
**Step 1.** SUBB takes away the number **and** the carry: $25H-10H-1=\mathbf{14H}$.

**Step 2.** No new borrow: C = 0.

**Remember.** The 8051 has no subtraction without the carry. So write `CLR C` before the first SUBB.
:::

## Also asked in the exam

**ACALL:** 2 bytes, 11 address bits, 2 KB. **LCALL:** 3 bytes, 64 KB. **MUL AB:** low byte in A, high byte in B, CY = 0, OV = 1 when the result is more than FFH.

::: exam
Match each mode with its example, results of MUL and DIV, which memory MOVX and MOVC use, bytes of DB, and small programs.
:::

::: shortcut
- **`MUL AB`: low byte in A, high byte in B. `DIV AB`: quotient in A, remainder in B.**
- **`ANL` clears bits, `ORL` sets bits, `XRL` turns bits.**
- **`DJNZ` with 0 → 256 rounds.**
- **`SJMP` −128 to +127, `AJMP` 2 KB, `LJMP` 64 KB.**
:::

::: mistake
- **Forgetting #.** `MOV A,25` reads address 25, not the number.
- **"SUBB does not use carry."** It always subtracts CY.
- **Mixing DIV of the two chips.** 8051: quotient A, remainder B.
:::

::: summary
- `#` number, `@` address inside, R register, plain number = direct.
- MOV inside, MOVX outside data, MOVC code.
- MUL AB: low in A, high in B. DIV AB: quotient A, remainder B.
- DJNZ loops, CJNE compares.
- SJMP ±127, AJMP 2 KB, LJMP 64 KB.
- Machine cycle = 12 clocks; MUL and DIV take 4 cycles.
:::
