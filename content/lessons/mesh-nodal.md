## The story

::: story Two honest accountants
A company wants its money checked. One accountant stands at every **junction** and says: "Whatever money comes in must go out." The other walks around every **loop** and says: "If I start with nothing and return to the same place, my gains and losses must cancel."

Both are right, and each can find every number alone. In a circuit, the first accountant is **nodal analysis** (KCL). The second is **mesh analysis** (KVL). Your job is only to ask: *which of them has less work to do?*
:::

## Words you need

- **Node:** a place where two or more parts meet. All points joined by plain wire are **one** node.
- **Branch:** one part between two nodes.
- **Loop:** any closed path. **Mesh:** a loop with no other loop inside it.

With $N$ nodes and $B$ branches:

- Nodal equations needed: $N-1$
- Mesh equations needed: $B-N+1$

Mesh analysis works only for **planar** circuits (those that can be drawn flat without wires crossing). Nodal works for all.

::: example how many equations?
**Question.** A circuit has 8 branches and 5 nodes. How many equations by each method?

Nodal: $5-1=\mathbf4$. Mesh: $8-5+1=\mathbf4$. Equal work here.
:::

## Nodal analysis in five steps

1. Mark all nodes. Choose one as **ground** (0 V). Pick the one with most connections.
2. Name the others $V_1,V_2,\dots$
3. At each, write KCL: **sum of currents leaving = 0**. The current leaving through R is (this node − other node)/R.
4. Solve.
5. Find what the question asks.

{{fig:two-node}}

::: example one node
**Question.** A 12 V source feeds a node through 2 Ω. From the node, 4 Ω and 4 Ω go to ground. Find the node voltage.

**Step 1.** KCL: $\dfrac{V-12}2+\dfrac V4+\dfrac V4=0$.

**Step 2.** Multiply by 4: $2V-24+V+V=0$.

**Step 3.** $4V=24$, so $V=\mathbf{6\ V}$.
:::

**Supernode.** A voltage source sits between two unknown nodes. We do not know its current. Draw a balloon round both nodes and write **one** KCL for the balloon. The second equation is the source itself: $V_1-V_2=V_S$.

## Mesh analysis in four steps

1. Give each mesh a current, all **clockwise**.
2. Write KVL round each mesh. In a shared part, the current is the **difference** of the two mesh currents.
3. Solve.
4. The real current in a shared branch is $I_1-I_2$.

::: example two meshes
**Question.** Mesh 1: 10 V source, 2 Ω, and a shared 4 Ω. Mesh 2: the shared 4 Ω and 4 Ω. Find the mesh currents.

**Step 1.** Mesh 1: $10=2I_1+4(I_1-I_2)$, so $6I_1-4I_2=10$.

**Step 2.** Mesh 2: $0=4(I_2-I_1)+4I_2$, so $I_2=I_1/2$.

**Step 3.** Put it in: $6I_1-2I_1=10$, so $I_1=\mathbf{2.5\ A}$ and $I_2=\mathbf{1.25\ A}$.
:::

**Supermesh.** A **current source** is shared by two meshes. We do not know its voltage. Go around the outside of both meshes in one KVL, and add $I_1-I_2=I_S$.

| Problem | Use | Extra equation |
|---|---|---|
| Voltage source between two nodes | supernode | $V_1-V_2=V_S$ |
| Current source between two meshes | supermesh | $I_1-I_2=I_S$ |

## The quick matrix way

If there are only independent sources, you can write the matrix directly.

**Nodal:** $[G][V]=[I]$. Diagonal = sum of conductances at that node (+). Off-diagonal = conductance between the two nodes (−). Right side = source current **entering**.

**Mesh:** $[R][I]=[V]$. Diagonal = sum of resistances in the mesh (+). Off-diagonal = shared resistance (−). Right side = source voltage that **pushes** in the direction of the mesh current.

The matrix is **symmetric** when there are no dependent sources.

::: check A circuit has many current sources and few nodes. Which method?
**Nodal.** Current sources go directly into KCL, and few nodes means few equations. Many voltage sources and few meshes: use mesh.
:::

## Network elements

- **Active** parts give power (sources). **Passive** parts do not (R, L, C).
- **Linear:** double the cause gives double the effect.
- **Bilateral:** works the same in both directions (R). A diode is **unilateral**.
- **Lumped** or **distributed** (a transmission line).
- **Dependent sources** (diamond symbol): VCVS, CCVS, VCCS, CCCS. A transistor model uses them.
- **Star-delta change:**

$$R_{star}=\frac{\text{product of the two delta resistors at that corner}}{\text{sum of all three}}$$

$$R_{delta}=\frac{R_1R_2+R_2R_3+R_3R_1}{\text{opposite star resistor}}$$

If all are equal: $R_\Delta=3R_Y$.

- **Source change:** a voltage source $V$ with series $R$ = a current source $V/R$ with parallel $R$.

::: exam
The number of equations, supernode and supermesh, star-delta of equal resistors, and short node-voltage problems.
:::

::: mistake
- **Adding a current for a voltage source in nodal** without a name. Use a supernode.
- **Adding shared currents** when both meshes are clockwise. Subtract them.
- **Counting plain wire joints as separate nodes.**
:::

::: summary
- Nodal: KCL, $N-1$ equations. Mesh: KVL, $B-N+1$, planar only.
- Supernode: voltage source between nodes. Supermesh: shared current source.
- Shared branch current $=I_1-I_2$.
- $[G][V]=[I]$ and $[R][I]=[V]$, symmetric without dependent sources.
- Equal star-delta: $R_\Delta=3R_Y$.
:::
