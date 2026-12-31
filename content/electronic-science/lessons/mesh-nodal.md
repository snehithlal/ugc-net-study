## The story

::: story Two honest accountants
A company wants its money checked. One accountant stands at every **junction** and says: "Whatever money comes in must go out." The other walks around every **loop** and says: "If I start with nothing and return to the same place, my gains and losses must cancel."

Both are right, and each can find every number alone. In a circuit, the first accountant is **nodal analysis** (KCL). The second is **mesh analysis** (KVL). Your job is only to ask: *which of them has less work to do?*
:::

## Words you need

::: define Node, branch, loop and mesh
Definition: A node is a point where two or more elements are joined. A branch is a path with one element between two nodes. A loop is any closed path. A mesh is a loop that contains no other loop inside.
Explanation: With $B$ branches and $N$ nodes there are $N-1$ independent node equations and $B-N+1$ independent mesh equations.
Simple example: Junctions, streets, round trips, and single blocks of houses.
Scientific example: 6 branches, 4 nodes: 3 node equations, 3 mesh equations.
:::

- **Node:** a place where two or more parts meet. All points joined by plain wire are **one** node.
- **Branch:** one part between two nodes.
- **Loop:** any closed path. **Mesh:** a loop with no other loop inside it.

With $N$ nodes and $B$ branches:

- Nodal equations needed: $N-1$
- Mesh equations needed: $B-N+1$

Mesh analysis works only for **planar** circuits (those that can be drawn flat without wires crossing). Nodal works for all.

::: example how many equations?
**Question.** A circuit has 8 branches and 5 nodes. How many equations by each method?

**Step 1.** *Nodal.* One node is the reference, so $N-1=5-1=\mathbf4$.

**Step 2.** *Mesh.* $B-N+1=8-5+1=\mathbf4$.

**Answer.** Equal work here. Take nodal if there are current sources, mesh if there are voltage sources.

**Check.** 4 + 4 = 8 = number of branches.
:::

## Nodal analysis in five steps

::: define Nodal analysis
Definition: Nodal analysis is a method that applies Kirchhoff's current law at each node except the reference node, to find the node voltages.
Explanation: It works for **all** networks, planar or not. A voltage source between two nodes makes a **supernode**.
Simple example: Count the traffic at each junction.
Scientific example: Node $V$ joined to 10 V through 2 Ω and to ground through 3 Ω: $\dfrac{V-10}2+\dfrac V3=0$, so $V=6$ V.
:::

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

::: define Mesh analysis
Definition: Mesh analysis is a method that applies Kirchhoff's voltage law to each mesh of a planar network, to find the mesh currents.
Explanation: It works only for **planar** networks. A current source between two meshes makes a **supermesh**.
Simple example: Walk round each block and add the heights.
Scientific example: A 10 V source with 2 Ω and 3 Ω in one mesh: $10-2I-3I=0$, so $I=2$ A.
:::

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
**Idea.** Count the equations of both methods and take the smaller number.

- Nodal: $N-1$ equations, minus one for each voltage source.
- Mesh: $B-N+1$ equations, minus one for each current source.

**Answer.** **Nodal.** Current sources go directly into KCL, and few nodes mean few equations.

**Remember.** Many **c**urrent sources, parallel → nodal. Many **v**oltage sources, series → mesh. Not planar → only nodal.
:::

## Network elements

::: define Active, passive, linear and bilateral elements
Definition: An active element can deliver net energy to a circuit; a passive element cannot. An element is linear if its response is proportional to its excitation, and bilateral if it behaves the same in both directions of current.
Explanation: R, L and C are passive, linear, bilateral. A source and a transistor are active. A diode is passive, non-linear, unilateral.
Simple example: A person who earns, and one who only spends or saves.
Scientific example: $v=5i$ is linear. $v=5i^2$ is not: double the current, four times the voltage.
:::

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

## The method, slowly

**Nodal: think of water pipes.** What flows into a corner must flow out again.

1. Choose the corner with the most wires as **ground** (0 V).
2. Give the other corners names: $V_1,V_2$...
3. At each corner write: *sum of all currents that **leave** = 0*. The current that leaves through a resistor is always (**my** voltage − **the neighbour's** voltage) ÷ R.
4. Multiply by the common number, so that the fractions go away.
5. Solve. Then check one corner with numbers.

**Mesh: think of walking in a circle.** Walk round one window and add the voltages. In a shared resistor use (my current − the neighbour's current).

**Special corners**

- A **voltage source between two nodes:** take both nodes together (**supernode**), and add the simple equation of the source.
- A **current source between two meshes:** walk round the outside of both (**supermesh**), and add the equation of the source.

## More solved examples

::: try two nodes
10 V feeds $V_1$ through 2 Ω. $V_1$ has 4 Ω to ground and 4 Ω to $V_2$. $V_2$ has 4 Ω to ground, and a source pushes 0.5 A into it. Find both voltages.
---
**Step 1. Node 1:** $\dfrac{V_1-10}2+\dfrac{V_1}4+\dfrac{V_1-V_2}4=0$.

Multiply by 4: $2V_1-20+V_1+V_1-V_2=0$, so $4V_1-V_2=20$.

**Step 2. Node 2:** $\dfrac{V_2-V_1}4+\dfrac{V_2}4=0.5$.

Multiply by 4: $2V_2-V_1=2$, so $V_1=2V_2-2$.

**Step 3.** Put it in: $4(2V_2-2)-V_2=20$, so $7V_2=28$.

**Answer.** $V_2=\mathbf{4\ V}$, $V_1=\mathbf{6\ V}$.

**Check node 1.** $-2+1.5+0.5=0$. Good.
:::

::: try a supernode
A 6 V source joins $V_1$ (plus) and $V_2$ (minus). $V_1$ has 2 Ω to ground, $V_2$ has 4 Ω to ground. 6 A flow into $V_1$. Find the voltages.
---
**Step 1.** We do not know the current in the voltage source. So we take both nodes together: $\dfrac{V_1}2+\dfrac{V_2}4=6$.

**Step 2.** The source says: $V_1=V_2+6$.

**Step 3.** $\dfrac{V_2+6}2+\dfrac{V_2}4=6$, so $0.75V_2=3$.

**Answer.** $V_2=\mathbf{4\ V}$, $V_1=\mathbf{10\ V}$. Check: $5+1=6$ A.
:::

::: try a supermesh
Mesh 1 has 20 V and 4 Ω. Mesh 2 has 6 Ω. Between them is a 2 A current source, so that $i_2-i_1=2$. Find the currents.
---
**Step 1.** Walk round the outside, not through the current source: $20=4i_1+6i_2$.

**Step 2.** Put in $i_2=i_1+2$: $20=4i_1+6i_1+12$.

**Step 3.** $10i_1=8$.

**Answer.** $i_1=\mathbf{0.8\ A}$, $i_2=\mathbf{2.8\ A}$. Check: $3.2+16.8=20$ V.
:::

::: try a dependent source
12 V feeds node $V$ through 3 Ω. From the node, 6 Ω go to ground, and a dependent source takes away $0.5V$ amperes. Find $V$.
---
**Step 1.** Write it like any other current: $\dfrac{V-12}3+\dfrac V6+0.5V=0$.

**Step 2.** Multiply by 6: $2V-24+V+3V=0$.

**Step 3.** $6V=24$, so $V=\mathbf{4\ V}$.

**Remember.** A dependent source is not frightening. Write it down with its letter, and it joins the other terms.
:::

## Also asked in the exam

**Ideal sources in a graph** with the current upwards and the voltage to the right: an ideal **voltage** source is a **vertical** line (the voltage is fixed, the current may be anything). An ideal **current** source is a **horizontal** line.

::: exam
The number of equations, supernode and supermesh, star-delta of equal resistors, and short node-voltage problems.
:::

::: shortcut
- **Equations:** nodes $N-1$, meshes $B-N+1$.
- **Between two nodes only:** one equation, sum of currents = 0.
- **Voltage source in series with R ↔ current source $\dfrac VR$ parallel to R.** Change the source and combine.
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
