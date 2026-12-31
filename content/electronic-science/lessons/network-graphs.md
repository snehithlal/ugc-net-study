## The story

::: story The postman's map
A postman does not care how wide the roads are or what the shops sell. He needs only a map of dots and lines: which place is joined to which. He asks two questions. *Which roads can I drop and still reach every place without going round in circles?* And *which roads must be closed to cut one area from the other?*

A **network graph** is this map of a circuit. We forget R, L and C and draw only dots and lines. The first question gives a **tree**. The second gives a **cut-set**. With them a computer can write the equations of a circuit with a million parts.
:::

## Drawing the graph

::: define Graph of a network
Definition: The graph of a network is a drawing in which every element is replaced by a line and every node by a point. It shows only how the elements are connected.
Explanation: An **oriented** graph has arrows. A **planar** graph can be drawn without crossing lines.
Simple example: A map of flights: only who is connected with whom.
Scientific example: Four nodes, each joined to each other, have $\dfrac{4\times3}2=6$ branches.
:::

Replace each part by a line (**branch**) and keep the **nodes**. An **ideal voltage source** (with nothing in series) becomes a **short**; an **ideal current source** becomes an **open**.

- **Oriented graph:** each branch has an arrow (its current direction).
- **Connected graph:** you can go from any node to any other.
- **Planar graph:** it can be drawn with no crossing lines.
- **Degree of a node:** number of branches at it.
- **Complete graph:** every pair of nodes is joined. Branches $=\dfrac{N(N-1)}2$.

## Tree and co-tree

::: define Tree and co-tree
Definition: A tree is a connected subgraph that contains all nodes of the graph but no closed loop. The branches left over form the co-tree.
Explanation: Branches of the tree: **twigs**, $N-1$. Branches of the co-tree: **links**, $B-N+1$. The number of trees is $\det(AA^T)$.
Simple example: The fewest roads by which every village can still be reached.
Scientific example: A complete graph with 4 nodes has $n^{n-2}=4^2=16$ trees.
:::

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

::: define Incidence matrix
Definition: The incidence matrix shows for every node and branch whether the branch leaves the node (+1), enters it (−1) or does not touch it (0).
Explanation: Each column adds up to 0. Without one row it is the **reduced** matrix $A$, and KCL becomes $AI_b=0$.
Simple example: A list of who sends and who receives each parcel.
Scientific example: 5 nodes and 8 branches: complete $5\times8$, reduced $4\times8$, rank 4.
:::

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

::: define Fundamental loop (tie-set)
Definition: A fundamental loop, or tie-set, is a loop formed by exactly one link and the twigs that close it.
Explanation: There are $B-N+1$ of them. They give the KVL equations $B_fV_b=0$.
Simple example: Add one road to the tree, and one round trip appears.
Scientific example: 8 branches and 5 nodes: $8-5+1=4$ tie-sets.
:::

Add **one link** to the tree. It closes exactly one loop. This loop is a **fundamental loop** or **tie-set**.

- Number of tie-sets = number of **links** $=B-N+1$.
- Its direction is that of the link.
- The matrix is $B_f$. KVL: $B_fV_b=0$.

## Cut-set: one twig at a time

::: define Fundamental cut-set
Definition: A cut-set is a minimal set of branches whose removal divides the graph into two parts. A fundamental cut-set contains exactly one twig.
Explanation: There are $N-1$ of them. They give the KCL equations $Q_fI_b=0$.
Simple example: The fewest bridges to close so that an island is cut off.
Scientific example: 5 nodes: 4 fundamental cut-sets.
:::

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

::: define Dual networks
Definition: Two networks are dual if the mesh equations of one have the same form as the node equations of the other.
Explanation: Exchange voltage ↔ current, R ↔ G, L ↔ C, series ↔ parallel, open ↔ short, mesh ↔ node.
Simple example: A photo and its negative.
Scientific example: R, L, C in series with a voltage source ↔ G, C, L in parallel with a current source.
:::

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
**Idea.** Exchange every word by its partner.

| Original | Dual |
|---|---|
| series | parallel |
| R | G |
| L | C |
| C | L |
| voltage source | current source |

**Answer.** A **parallel GCL** circuit driven by a **current source**.

**Check.** $L\dfrac{di}{dt}+Ri+\dfrac1C\int i\,dt=v$ becomes $C\dfrac{dv}{dt}+Gv+\dfrac1L\int v\,dt=i$. The same form.

**Remember.** Only the letters change, never the numbers: 3 H becomes 3 F.
:::

## Also asked in the exam

For a graph with s separate parts: loops = b − n + s.

::: exam
Twigs, links, number of trees, and "which of these is a tree or a cut-set". Also simple duality pairs.
:::

::: shortcut
- **Twigs $N-1$, links $B-N+1$.** Together $B$.
- **Complete graph:** $\dfrac{N(N-1)}2$ branches, $N^{N-2}$ trees.
- **Triangle: 3 trees. Square: 4. Square with a diagonal: 8.**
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
