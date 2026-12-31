## The story

::: story The ticket machine at the metro
You want a ticket of ₹20. The machine takes ₹10 coins. You put one coin. Nothing comes out, but the machine **remembers** "I have ₹10". You put another. Now it gives the ticket and forgets everything.

The same action, putting a coin, gave two different results, because the machine was in a different **state**. A traffic light, a lift, a washing machine and the control unit of a processor all work like this. A **finite state machine (FSM)** is a circuit that reacts to the input **and** to what it remembers.
:::

## The parts

- **States:** what it remembers. Stored in **flip-flops**.
- **Next-state logic:** decides where to go.
- **Output logic.**

$n$ flip-flops can hold up to $2^n$ states. For $S$ states: $n=\lceil\log_2S\rceil$.

{{fig:fsm}}

## Moore and Mealy

| | Moore | Mealy |
|---|---|---|
| Output depends on | **state only** | **state and input** |
| Output written | inside the circle | on the arrow, input/output |
| Number of states | often more | often fewer |
| Reaction | one clock later | at once |
| Glitches at output | safer | may follow input glitches |

Memory: **M**e**a**ly = **a**lso input. A counter is a Moore machine.

## Ways to describe it

1. **State diagram:** circles and arrows.
2. **State table:** present state, input → next state, output.
3. **State equation.**

Each can be made from the other.

## Designing in steps

1. Understand the words and draw the **state diagram**.
2. **Reduce** the states: two states are equal if, for every input, they give the same output and go to equal states.
3. **Assign codes** to the states.
4. Choose the **flip-flop type**.
5. Use its **excitation table** to find the input equations, and simplify with K-maps.
6. Draw the circuit.

**Excitation tables** (what must I give so that Q changes as wanted?):

| Q → Q⁺ | S R | J K | D | T |
|---|---|---|---|---|
| 0 → 0 | 0 X | 0 X | 0 | 0 |
| 0 → 1 | 1 0 | 1 X | 1 | 1 |
| 1 → 0 | 0 1 | X 1 | 0 | 1 |
| 1 → 1 | X 0 | X 0 | 1 | 0 |

JK has the most don't-cares, so it often gives the simplest logic. D is easiest: $D=Q^+$.

::: example a sequence detector
**Question.** How many states are needed to detect the sequence 101 (overlap allowed)?

**Mealy:** remember "nothing", "seen 1", "seen 10". **3 states** (and 2 flip-flops). When in "seen 10" and a 1 comes, the output is 1, and we go to "seen 1", because this 1 may begin a new 101.

**Moore:** one more state, "seen 101", so **4 states**.
:::

Rule: a sequence of length $n$ needs $n$ states in Mealy and $n+1$ in Moore.

## State assignment

- **Binary:** fewest flip-flops.
- **Gray:** one bit changes; fewer glitches and less power.
- **One-hot:** one flip-flop per state; simple logic; liked in FPGAs.

## Synchronous and asynchronous

**Synchronous:** changes only at the clock edge. Easy to design. The highest clock is limited by

$$T\ge t_{CQ}+t_{logic}+t_{setup}$$

**Asynchronous (fundamental mode):** no clock. The memory is the delay of feedback paths. Rule of **fundamental mode**: only **one input changes at a time**, and the next change comes only after the circuit has settled. (**Pulse mode** uses short pulses in place of levels.)

- Uses **state variables**, a **flow table** and a **transition table**.
- **Stable state:** next state = present state (drawn with a circle in the table).
- **Race:** two state variables must change together. *Non-critical* if the end is the same; **critical** if the end depends on which one is faster. Avoid it by codes that differ in one bit.
- **Cycle:** passes through several unstable states. It must end in a stable one.
- **Hazard:** a short wrong pulse. *Static* or *dynamic*; an **essential hazard** comes from delay of the input itself.

**Setup time:** data must be steady before the clock edge. **Hold time:** and also after it. If broken, a flip-flop may become **metastable** (undecided for a while). A **two flip-flop synchroniser** makes this very unlikely.

::: example highest clock frequency
**Question.** $t_{CQ}=5$ ns, logic 12 ns, setup 3 ns. Find the highest clock.

$T=20$ ns, so $f=\mathbf{50\ MHz}$.
:::

::: check A machine has 9 states. How many flip-flops for binary and for one-hot codes?
Binary: **4** ($2^4=16\ge9$). One-hot: **9**.
:::

## Also asked in the exam

**How many functions?** n variables have $2^n$ rows and $2^{2^n}$ possible logic functions.

::: exam
Moore or Mealy, number of flip-flops, order of the design steps, and state table ↔ state diagram.
:::

::: mistake
- **"Moore output depends on the input."** No; only on the state.
- **Forgetting overlap** in sequence detectors.
- **Confusing characteristic and excitation tables.** Characteristic: inputs → next Q. Excitation: wanted change → inputs.
:::

::: summary
- Moore: state only. Mealy: state and input.
- $n$ flip-flops: up to $2^n$ states.
- Steps: diagram, reduce, assign, flip-flop, equations, circuit.
- Fundamental mode: one input change at a time.
- Critical race: the result depends on delays.
- $T\ge t_{CQ}+t_{logic}+t_{su}$.
:::
