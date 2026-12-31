## The story

::: story The ticket machine at the metro
You want a ticket of ₹20. The machine takes ₹10 coins. You put one coin. Nothing comes out, but the machine **remembers** "I have ₹10". You put another. Now it gives the ticket and forgets everything.

The same action, putting a coin, gave two different results, because the machine was in a different **state**. A traffic light, a lift, a washing machine and the control unit of a processor all work like this. A **finite state machine (FSM)** is a circuit that reacts to the input **and** to what it remembers.
:::

## The parts

::: define Finite state machine
Definition: A finite state machine is a sequential circuit with a finite number of states that moves from one state to the next depending on its present state and its inputs.
Explanation: Next-state logic + state register + output logic. $S$ states need at least $\lceil\log_2S\rceil$ flip-flops.
Simple example: A traffic light.
Scientific example: 5 states: 3 flip-flops, and 3 states are unused.
:::

- **States:** what it remembers. Stored in **flip-flops**.
- **Next-state logic:** decides where to go.
- **Output logic.**

$n$ flip-flops can hold up to $2^n$ states. For $S$ states: $n=\lceil\log_2S\rceil$.

{{fig:fsm}}

## Moore and Mealy

::: define Moore and Mealy machine
Definition: In a Moore machine the outputs depend only on the present state. In a Mealy machine they depend on the present state and the present inputs.
Explanation: Mealy needs fewer or equal states and answers in the same clock; Moore is one clock later, but free of glitches.
Simple example: A lamp that shows only the floor of the lift, and one that reacts at once to your button.
Scientific example: Detecting 101: Mealy 3 states, Moore 4.
:::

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

**Step 1.** *Between two clocks* the data must leave (5 ns), pass the logic (12 ns) and be ready early (3 ns).

**Step 2.** *Add.* $T=5+12+3=20$ ns.

**Step 3.** *Turn round.* $f=\dfrac1{20\text{ ns}}=0.05$ GHz $=\mathbf{50\ MHz}$.
:::

::: check A machine has 9 states. How many flip-flops for binary and for one-hot codes?
**Step 1.** *Binary code.* $n$ flip-flops give $2^n$ states. $2^3=8$ is too little, $2^4=16$ is enough: **4**.

**Step 2.** *One-hot code.* One flip-flop for each state: **9**.

[[4 and 9]]

**Shortcut.** Unused states in binary: $16-9=7$. One-hot needs more flip-flops, but less logic between them, so it is quick: usual in FPGAs.
:::

## The method, slowly

1. **What must the machine remember?** Each thing to remember is one state. Give it a name in words: "nothing yet", "saw a 1", "saw 10".
2. **Draw a circle for each state** and an arrow for each possible input. From **every** circle there must be an arrow for 0 and one for 1.
3. **Give numbers** to the states. $n$ flip-flops can number $2^n$ states.
4. **Write the table:** old state, input → new state, output.
5. **With D flip-flops it is easy:** D is simply the new state. For JK use this table (X = does not matter):

| Q now → Q next | J | K |
|---|---|---|
| 0 → 0 | 0 | X |
| 0 → 1 | 1 | X |
| 1 → 0 | X | 1 |
| 1 → 1 | X | 0 |

6. Simplify with a K-map.

## More solved examples

::: try design a mod-3 counter
It counts 00 → 01 → 10 → 00. Use D flip-flops.
---
**Step 1.** Table: from 00 to 01, from 01 to 10, from 10 to 00.

**Step 2.** $D_1$ (the new $Q_1$) is 1 only when the old state is 01. The state 11 never comes, so it is a "don't care": $D_1=\mathbf{Q_0}$.

**Step 3.** $D_0$ is 1 only when the old state is 00: $D_0=\mathbf{\bar Q_1\bar Q_0}$.

**Step 4.** What if noise puts it in 11? $D_1=1$, $D_0=0$: it goes to 10, and then on normally. Good, it helps itself.
:::

::: try the detector for 101, arrow by arrow
The output is 1 whenever the last three bits were 1, 0, 1. Overlap is allowed (Mealy).
---
**States.** A: nothing useful yet. B: the last bit was 1. C: the last two were 1, 0.

| Now | input 0 | input 1 |
|---|---|---|
| A | A, out 0 | B, out 0 |
| B | C, out 0 | B, out 0 |
| C | A, out 0 | B, **out 1** |

**Why does C go to B and not to A?** The last 1 can already be the **first** 1 of the next 101. That is the meaning of overlap.

**Test it** with 1 0 1 0 1: the states are B, C, B, C, B and the output is 0 0 **1** 0 **1**.
:::

::: try are two states the same?
| Now | next for 0 | next for 1 | out |
|---|---|---|---|
| A | B | C | 0 |
| B | D | C | 0 |
| C | A | D | 1 |
| D | B | C | 0 |

Can we remove a state?
---
**Step 1.** Same output **and** same next states mean: the same state.

**Step 2.** A and D: both go to B for 0 and to C for 1, both have output 0. So **A = D**. Write A for D.

**Step 3.** Now B goes to A for 0 and to C for 1. A goes to B and C. Are A and B the same? If they were, "A" and "B" would be one state, and then both go to themselves for 0 and to C for 1, with output 0. Nothing disagrees, so **A = B** too.

**Answer.** Only **2 states** are left: A and C.
:::

## Also asked in the exam

**How many functions?** n variables have $2^n$ rows and $2^{2^n}$ possible logic functions.

::: exam
Moore or Mealy, number of flip-flops, order of the design steps, and state table ↔ state diagram.
:::

::: shortcut
- **Sequence of $n$ bits:** Mealy $n$ states, Moore $n+1$.
- **Flip-flops:** next power of two.
- **Output drawn on the arrow → Mealy. In the circle → Moore.**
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
