## The story

::: story Writing a circuit like a letter
In the 1970s engineers **drew** circuits, gate by gate. When chips grew to 10,000 gates, the drawings covered whole walls and nobody could check them. So a new idea came: do not draw the circuit; **describe** it in words, and let a computer draw it.

That language is a **hardware description language (HDL)**. It looks like a C program, but there is one deep difference. In a program, lines run **one after another**. In hardware, all gates work **at the same time**. Keep this one sentence in mind and HDL becomes easy.
:::

## The two languages

::: define Hardware description language
Definition: A hardware description language (HDL) is a language that describes the structure and behaviour of digital circuits as text.
Explanation: Its statements work **at the same time** (concurrent), unlike the lines of an ordinary program. VHDL: strongly typed, from Ada. Verilog: similar to C.
Simple example: A plan of a house, not a recipe.
Scientific example: VHDL: `entity` = the pins, `architecture` = the inside.
:::

| | VHDL | Verilog |
|---|---|---|
| Began | US Department of Defense, 1980s | Gateway, 1984 |
| Looks like | Ada, Pascal | C |
| Case sensitive | **no** | **yes** |
| Typing | strict | loose |
| Unit | **entity + architecture** | **module** |
| Standard | IEEE 1076 | IEEE 1364 |

## Three ways to describe

1. **Structural:** which parts are joined (like a drawing).
2. **Dataflow:** equations of signals.
3. **Behavioural:** what it does, not how.

Real designs mix all three.

## VHDL

**Entity** = the outside view (pins). **Architecture** = the inside. One entity may have several architectures; a **configuration** chooses one.

```vhdl
entity and2 is
  port (a, b : in  std_logic;
        y    : out std_logic);
end and2;

architecture flow of and2 is
begin
  y <= a and b;
end flow;
```

- Port directions: `in`, `out`, `inout`, `buffer`.
- **`std_logic`** has nine values: `U X 0 1 Z W L H -`. Z is high impedance, U is not yet set.
- **Signal** (`<=`): like a wire; changes **after** a small delay, at the end of the process. **Variable** (`:=`): changes **at once**; lives inside a process.
- Statements in an architecture are **concurrent**. Inside a **process** they are **sequential**.
- A process has a **sensitivity list**: it wakes up when one of these signals changes.

**D flip-flop:**

```vhdl
process (clk)
begin
  if rising_edge(clk) then
    q <= d;
  end if;
end process;
```

Concurrent: `when-else`, `with-select`. Sequential: `if`, `case`, `loop`.

## Verilog

```verilog
module mux2 (input a, b, s, output y);
  assign y = s ? b : a;
endmodule
```

- **`wire`**: a connection; driven by `assign`. **`reg`**: holds a value; written inside `always`.
- `assign` = dataflow. `always` = behavioural. `initial` = runs once, for simulation only.
- Four values: `0, 1, x, z`.
- Numbers: `4'b1010`, `8'hFF`, `4'd9` (size ' base value).

**D flip-flop with asynchronous reset:**

```verilog
always @(posedge clk or posedge rst)
  if (rst) q <= 0;
  else     q <= d;
```

## Blocking and non-blocking

| | Blocking `=` | Non-blocking `<=` |
|---|---|---|
| Works | one after another | all together at the end |
| Use for | **combinational** logic | **clocked** logic |

::: example exchange two registers
`a <= b; b <= a;` exchanges the values, because both right sides are read first.

`a = b; b = a;` does not: after the first line `a` already has the value of `b`, so both become `b`.
:::

## Synthesis and simulation

::: define Synthesis and simulation
Definition: Simulation tests the behaviour of a described circuit on a computer. Synthesis translates the description into a netlist of real gates.
Explanation: Not everything that can be simulated can be synthesised: delays such as `#10` or `after 10 ns` cannot.
Simple example: Testing a plan on paper, and building the house.
Scientific example: An `if` without `else` in combinational code makes an unwanted **latch**.
:::

- **Testbench:** code that gives inputs and checks outputs. It has no ports and is not made into hardware.
- **Synthesisable** code can become gates. Delays (`#10`, `wait for 10 ns`), `initial` (in most ASIC flows) and file reading cannot.
- **Accidental latch:** if a combinational `if` has no `else`, or a `case` misses a value, the output must be remembered, so the tool adds a **latch**. Always give a value for every path.

{{fig:hdl-flow}}

::: check What hardware does `assign y = a ^ b ^ c;` make?
**Idea.** In Verilog `^` means XOR.

**Step 1.** `a ^ b`: the first XOR gate.

**Step 2.** The result `^ c`: the second XOR gate.

**Answer.** Two XOR gates: the **sum** of a full adder (a 3-bit odd parity checker).

**Remember.** Verilog: `&` AND, `|` OR, `~` NOT, `^` XOR. The carry would be `(a&b)|(c&(a^b))`.
:::

## Also asked in the exam

**Algorithms need only three building blocks:** **sequence** (one after the other), **selection** (if, case) and **repetition** (loops). Such programs are easy to read, to test and to change. They do **not** automatically need less memory.

**What an HDL is for:** VHDL and Verilog describe **digital** circuits. Both are IEEE standards. The style of Verilog is near to C, that of VHDL near to Ada.

**Top-down:** begin with the whole job and cut it into smaller jobs until each one is simple. **Bottom-up:** begin with small ready blocks and join them.

::: exam
Entity against architecture, signal against variable, blocking against non-blocking, modelling styles, and reading a small piece of code.
:::

::: shortcut
- **`<=` with a clock, `=` for combinational.**
- **Rising edge:** Verilog `posedge clk`, VHDL `rising_edge(clk)`.
- **Signal in VHDL: changes at the end of the process. Variable: at once.**
:::

::: mistake
- **Reading HDL as a program.** Concurrent lines work at the same time.
- **Using `=` in clocked blocks.** Shift registers then fail.
- **Mixing `:=` and `<=`** in VHDL.
:::

::: summary
- VHDL: entity (pins) + architecture (inside). Verilog: module.
- Structural, dataflow, behavioural.
- Signal `<=` late; variable `:=` at once.
- Verilog: `=` combinational, `<=` clocked. `wire` and `reg`.
- Missing `else` makes a latch.
- Testbench: only for simulation.
:::
