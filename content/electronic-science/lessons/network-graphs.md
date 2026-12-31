## The story

::: story The postman's map
A postman does not care how wide the roads are or what the shops sell. He needs only a map of dots and lines: which place is joined to which. He asks two questions. *Which roads can I drop and still reach every place without going round in circles?* And *which roads must be closed to cut one area from the other?*

A **network graph** is this map of a circuit. We forget R, L and C and draw only dots and lines. The first question gives a **tree**. The second gives a **cut-set**. With them a computer can write the equations of a circuit with a million parts.
:::

## Drawing the graph

Replace each part by a line (**branch**) and keep the **nodes**. An **ideal voltage source** (with nothing in series) becomes a **short**; an **ideal current source** becomes an **open**.

- **Oriented graph:** each branch has an arrow (its current direction).
- **Connected graph:** you can go from any node to any other.
- **Planar graph:** it can be drawn with no crossing lines.
- **Degree of a node:** number of branches at it.
- **Complete graph:** every pair of nodes is joined. Branches $=\dfrac{N(N-1)}2$.

## Tree and co-tree

A **tree** joins **all nodes** with **no closed loop**.

- Its branches are **twigs**: $N-1$.
- The branches left out are **links (chords)**: $L=B-N+1$. Together they are the **co-tree**.

{{fig:graph-tree}}

The number of twigs is called the **rank** of the graph. The number of links is its **nullity**.

::: example count them
**Question.** A graph has 6 nodes and 10 branches. Find twigs and links.

**Step 1.** *Rule.* A tree joins all nodes without a loop. It needs one branch less than nodes: $6-1=\mathbf5$ twigs.

**Step 2.** *The rest are links.* $10-5=\mathbf5$ links.
:::

One graph has many trees. For a **complete graph** the number of trees is $N^{N-2}$ (Cayley). For 4 nodes: $4^2=16$.

## Incidence matrix

Write one row for each node and one column for each branch.

- $+1$ if the branch **leaves** the node
- $-1$ if it **enters**
- $0$ if it does not touch it

Every column has exactly one $+1$ and one $-1$, so **each column adds up to zero**. That means one row is extra. Remove the row of the reference node to get the **reduced incidence matrix** $A$ of size $(N-1)\times B$.

$$\text{KCL: }A\,I_b=0\qquad\text{number of trees}=\det(AA^T)$$

::: example number of trees of a triangle
**Question.** Three nodes joined in a triangle. How many trees?

**Direct:** a tree has 2 of the 3 branches, and any 2 work: **3**.

**By formula:** $AA^T=\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$, and $\det=4-1=\mathbf3$.
:::

Shortcut for $AA^T$: diagonal = degree of the node; off-diagonal = −(number of branches between the two nodes).

## Tie-set: one link at a time

Add **one link** to the tree. It closes exactly one loop. This loop is a **fundamental loop** or **tie-set**.

- Number of tie-sets = number of **links** $=B-N+1$.
- Its direction is that of the link.
- The matrix is $B_f$. KVL: $B_fV_b=0$.

## Cut-set: one twig at a time

Cut **one twig**. The tree falls into two pieces. The twig, together with the links that join the two pieces, is a **fundamental cut-set**.

- Number of cut-sets = number of **twigs** $=N-1$.
- Its direction is that of the twig.
- The matrix is $Q_f$. KCL: $Q_fI_b=0$.

A cut-set is a **smallest** set of branches whose removal divides the graph into two parts.

| | Tie-set | Cut-set |
|---|---|---|
| Law | KVL | KCL |
| Contains | 1 link + twigs | 1 twig + links |
| How many | $B-N+1$ | $N-1$ |
| Variables | link currents | twig voltages |

They are related: with the same tree, $B_fQ_f^T=0$.

## Duality

Two circuits are **duals** if the mesh equations of one look like the node equations of the other.

| Circuit | Dual |
|---|---|
| Voltage | current |
| Resistance | conductance |
| Inductance | capacitance |
| Series | parallel |
| Mesh | node |
| Link | twig |
| Tie-set | cut-set |
| Short circuit | open circuit |
| Thevenin | Norton |

Only **planar** networks have a dual. To draw it: put a dot inside every mesh and one dot outside, and draw a line through every branch.

::: check What is the dual of a series RLC circuit driven by a voltage source?
A **parallel GCL** circuit driven by a **current source**.
:::

## Also asked in the exam

For a graph with s separate parts: loops = b − n + s.

::: exam
Twigs, links, number of trees, and "which of these is a tree or a cut-set". Also simple duality pairs.
:::

::: mistake
- **A tree with a loop or a missing node.** It must have neither.
- **Mixing them up.** Tie-set has one link; cut-set has one twig.
- **Using the complete incidence matrix** in $\det(AA^T)$. Use the reduced one.
:::

::: summary
- Twigs $N-1$, links $B-N+1$.
- Trees $=\det(AA^T)$; complete graph $N^{N-2}$.
- Columns of the complete incidence matrix add to 0.
- Tie-set: one link, KVL. Cut-set: one twig, KCL.
- Duals: V-I, R-G, L-C, series-parallel. Planar only.
:::
