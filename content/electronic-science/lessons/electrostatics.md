## The story

::: story The invisible hills
Rub a comb on your hair and it lifts small pieces of paper without touching them. For two thousand years this was a party trick. Then people asked: *how does the paper know that the comb is there?*

The answer is a beautiful idea: the **field**. A charge changes the space around it, as if it made an invisible **hill**. A positive charge is a mountain and a negative charge is a pit. Another charge simply rolls on this landscape. The **height** of the hill is the **potential V**. The **steepness** is the **electric field E**. Nearly everything in this lesson is about hills and slopes.
:::

## The tools: vector calculus

::: define Gradient, divergence and curl
Definition: The gradient of a scalar field is the vector that points in the direction of its greatest increase, with that rate as its size. The divergence of a vector field is its net outward flux for each unit volume. The curl of a vector field is its circulation for each unit area.
Explanation: $\nabla V$, $\nabla\cdot\vec A$, $\nabla\times\vec A$. Always: $\nabla\times(\nabla V)=0$ and $\nabla\cdot(\nabla\times\vec A)=0$. **Divergence theorem:** $\oint\vec A\cdot d\vec S=\int\nabla\cdot\vec A\,dv$. **Stokes:** $\oint\vec A\cdot d\vec l=\int(\nabla\times\vec A)\cdot d\vec S$.
Simple example: The steepest way up a hill, a tap in a basin, and a whirlpool.
Scientific example: $\vec r=x\hat x+y\hat y+z\hat z$: divergence 3, curl 0.
:::

A **scalar** has only size (temperature, V). A **vector** has size and direction (E, wind).

- **Dot product:** $\vec A\cdot\vec B=AB\cos\theta$ (a number; zero if perpendicular).
- **Cross product:** $|\vec A\times\vec B|=AB\sin\theta$ (a vector; zero if parallel).

**del:** $\nabla=\hat x\dfrac\partial{\partial x}+\hat y\dfrac\partial{\partial y}+\hat z\dfrac\partial{\partial z}$

| Operation | Acts on → gives | Picture |
|---|---|---|
| **Gradient** $\nabla V$ | scalar → vector | the **steepest** way up a hill |
| **Divergence** $\nabla\cdot\vec A$ | vector → scalar | is there a **tap** (+) or a **drain** (−) here? |
| **Curl** $\nabla\times\vec A$ | vector → vector | would a small **paddle wheel** turn here? |
| **Laplacian** $\nabla^2V$ | scalar → scalar | divergence of the gradient |

Two rules that are always true:

$$\nabla\times(\nabla V)=0\qquad\nabla\cdot(\nabla\times\vec A)=0$$

Zero divergence: **solenoidal** (B). Zero curl: **irrotational, conservative** (static E).

**Two theorems:**

- **Divergence (Gauss):** $\oint_S\vec A\cdot d\vec s=\int_V\nabla\cdot\vec A\,dv$: surface ↔ volume.
- **Stokes:** $\oint_L\vec A\cdot d\vec l=\int_S(\nabla\times\vec A)\cdot d\vec s$: line ↔ surface.

::: example gradient and divergence
**Question.** $V=x^2y+z$. Find $\nabla V$ at (1, 2, 0). And find $\nabla\cdot\vec A$ for $\vec A=x^2\hat x+xy\,\hat y$.

**Step 1.** *Gradient: how does V change in each direction?*

With x: $2xy$. With y: $x^2$. With z: 1.

**Step 2.** *Put in the point (1, 2, 0).* $2\times1\times2=4$, then $1^2=1$, then 1.

**Answer.** $\nabla V=\mathbf{4\hat x+\hat y+\hat z}$.

**Step 3.** *Divergence: change of the x part with x + change of the y part with y.*

$x^2$ changes with x as $2x$. $xy$ changes with y as $x$.

**Answer.** $\nabla\cdot\vec A=2x+x=\mathbf{3x}$.
:::

## Coulomb's law and the field

::: define Coulomb's law
Definition: Coulomb's law: the force between two point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance between them. It acts along the line that joins them.
Explanation: $F=\dfrac{Q_1Q_2}{4\pi\varepsilon r^2}$, with $\dfrac1{4\pi\varepsilon_0}=9\times10^9$. In a material the force is $\varepsilon_r$ times smaller.
Simple example: A lamp: at twice the distance only a quarter of the light arrives.
Scientific example: Two charges of 1 µC at 1 m: $9\times10^9\times10^{-12}=9$ mN.
:::

::: define Electric field intensity
Definition: The electric field intensity at a point is the force on a unit positive test charge placed at that point. Its unit is V/m or N/C.
Explanation: $\vec E=\dfrac{\vec F}q=-\nabla V$. Point charge $\dfrac1{r^2}$, line charge $\dfrac1r$, plane charge: constant $\dfrac{\rho_s}{2\varepsilon}$.
Simple example: A small flag shows the wind at each place.
Scientific example: Parallel plates, 100 V, 1 mm: $E=\dfrac{100}{10^{-3}}=10^5$ V/m.
:::

$$F=\frac{Q_1Q_2}{4\pi\varepsilon R^2}\qquad E=\frac FQ\qquad\frac1{4\pi\varepsilon_0}=9\times10^9$$

$\varepsilon=\varepsilon_r\varepsilon_0$, $\varepsilon_0=8.854\times10^{-12}$ F/m. In water ($\varepsilon_r=80$) the force is 80 times smaller; that is why salt dissolves.

**Flux density** $\vec D=\varepsilon\vec E$ (C/m²). D does not depend on the material.

## Gauss's law

::: define Gauss's law
Definition: Gauss's law: the total electric flux out of any closed surface is equal to the total charge enclosed by that surface.
Explanation: $\oint\vec D\cdot d\vec S=Q_{enc}$, or $\nabla\cdot\vec D=\rho_v$. It is easy to use when the field is symmetrical.
Simple example: From the light that leaves a room through all windows you know how many lamps burn inside.
Scientific example: Outside a charged sphere the field is that of a point charge. Inside a **conducting** sphere it is 0.
:::

$$\oint\vec D\cdot d\vec s=Q_{inside}\qquad\nabla\cdot\vec D=\rho_v$$

In words: *the flux coming out of a closed surface equals the charge inside.* Charges outside do not matter.

| Charge | Field | Falls as |
|---|---|---|
| Point | $\dfrac Q{4\pi\varepsilon r^2}$ | $1/r^2$ |
| Infinite line | $\dfrac{\rho_L}{2\pi\varepsilon r}$ | $1/r$ |
| Infinite sheet | $\dfrac{\rho_s}{2\varepsilon}$ | does not fall |
| Between two opposite sheets | $\dfrac{\rho_s}\varepsilon$ | constant |
| Dipole | $\propto1/r^3$ | $V\propto1/r^2$ |
| Inside a uniformly charged ball | $\dfrac{\rho r}{3\varepsilon}$ | grows with $r$ |
| Inside a hollow charged shell | **0** | |

{{fig:field-lines}}

## Potential

::: define Electric potential
Definition: The electric potential at a point is the work done to bring a unit positive charge from infinity to that point, against the field.
Explanation: $V=-\int\vec E\cdot d\vec l$, for a point charge $\dfrac Q{4\pi\varepsilon r}$. With charge: **Poisson** $\nabla^2V=-\dfrac{\rho_v}\varepsilon$. Without: **Laplace** $\nabla^2V=0$.
Simple example: The height of a place above the sea.
Scientific example: Work to move 2 C through 5 V: 10 J, whatever way you take.
:::

$$V=\frac Q{4\pi\varepsilon r}\qquad\vec E=-\nabla V\qquad W=QV$$

The minus sign says: the field points **downhill**. On an **equipotential** surface no work is done, and E is perpendicular to it.

**Poisson and Laplace:** put $\vec E=-\nabla V$ in Gauss's law:

$$\nabla^2V=-\frac{\rho_v}\varepsilon\ \text{(Poisson)}\qquad\nabla^2V=0\ \text{(Laplace, no charge)}$$

::: example is it a possible potential?
**Question.** Can $V=x^2-y^2$ exist in charge-free space?

**Step 1.** *Rule.* Without charge the potential must satisfy Laplace: $\nabla^2V=0$.

**Step 2.** *Second change with x.* $x^2\to2x\to2$.

**Step 3.** *Second change with y.* $-y^2\to-2y\to-2$.

**Step 4.** *Add.* $2-2=0$. **Yes**, it is possible.
:::

## Conductors, dielectrics, capacitors

::: define Dielectric
Definition: A dielectric is an insulating material that is polarised by an electric field: its positive and negative charges shift slightly against each other.
Explanation: $\vec D=\varepsilon_0\vec E+\vec P=\varepsilon_0\varepsilon_r\vec E$. The **dielectric strength** is the largest field it can bear without breakdown.
Simple example: People in a crowd lean to one side, but nobody walks away.
Scientific example: Air: about 3 MV/m. A plate capacitor filled with mica ($\varepsilon_r=6$) stores 6 times more.
:::

**Conductor in a static field:** inside, $E=0$ and $\rho=0$; all charge is on the surface; the surface is an equipotential; E outside is perpendicular, $E=\rho_s/\varepsilon$.

**Boundary between two dielectrics:**

- Tangential E is continuous: $E_{1t}=E_{2t}$.
- Normal D is continuous (no surface charge): $D_{1n}=D_{2n}$.

**Capacitance:** $C=\dfrac{\varepsilon A}d$ (plates); $\dfrac{2\pi\varepsilon L}{\ln(b/a)}$ (coaxial); $4\pi\varepsilon R$ (single sphere).

**Energy density:** $\frac12\varepsilon E^2$. **Force between plates:** $F=\dfrac{Q^2}{2\varepsilon A}$ (each plate sits in the field of the *other* only, which is half).

**Continuity equation** (charge is never lost): $\nabla\cdot\vec J=-\dfrac{\partial\rho}{\partial t}$. **Relaxation time** $\tau=\varepsilon/\sigma$: how quickly charge moves to the surface.

::: check Why is a car a safe place in a thunderstorm?
**Idea.** Use Gauss's law for a closed conductor.

**Step 1.** Charges in a conductor move until the field inside is zero.

**Step 2.** So all extra charge sits on the **outer** surface.

**Answer.** The field inside is zero, and the current of the lightning runs over the outside to the ground: **Faraday cage**. Not the rubber tyres protect you.

**Remember.** Inside a conductor: $E=0$, $V$ constant, charge density 0. At the surface: $E=\dfrac{\rho_s}\varepsilon$, at right angles.
:::

## The method, slowly

**Which law do I take?**

| Given | Use |
|---|---|
| a few point charges | Coulomb for each, then add the **arrows** |
| a sphere, long line or large sheet | **Gauss** |
| the voltage as a formula | $\vec E=-\nabla V$ |
| two plates | $E=V/d$, $C=\varepsilon A/d$ |

**Gauss in three steps**

1. Draw a closed surface that fits the shape (sphere, tube, box). On it E must be the same everywhere.
2. Count the charge **inside** it. What is outside does not matter.
3. $E\times\text{area}=Q_{inside}/\varepsilon$.

**The operators in plain words:** *gradient*: in which direction does it get steeper? *Divergence*: does something flow out of this point? *Curl*: would a small wheel turn here?

## More solved examples

::: try force, and the point without field
1 µC and 4 µC are 30 cm apart. Find the force. Where between them is the field zero?
---
**Step 1.** $F=\dfrac{9\times10^9\times1\times10^{-6}\times4\times10^{-6}}{0.3^2}=\dfrac{0.036}{0.09}=\mathbf{0.4\ N}$. Both are positive: they push apart.

**Step 2.** Let the point be $x$ from the small charge. The two fields must be equal: $\dfrac1{x^2}=\dfrac4{(30-x)^2}$.

**Step 3.** Take the root: $30-x=2x$.

**Answer.** $x=\mathbf{10\ cm}$ from the small charge. It must be nearer to the weaker one.
:::

::: try inside and outside a charged ball
1 nC is spread evenly in a ball of radius 10 cm. Find E at 5 cm, 10 cm and 20 cm from the centre.
---
**At the surface (10 cm):** like a point charge: $\dfrac{9\times10^9\times10^{-9}}{0.1^2}=\mathbf{900\ V/m}$.

**Outside (20 cm):** twice as far, one quarter: $\mathbf{225\ V/m}$.

**Inside (5 cm):** only the charge inside counts: $(5/10)^3=1/8$ of it. The area is 1/4. So $E=900\times\dfrac{1/8}{1/4}=\mathbf{450\ V/m}$.

**Picture.** Inside E grows with $r$, outside it falls with $1/r^2$. In a **metal** ball it would be zero inside.
:::

::: try a capacitor with a dielectric
Plates of 100 cm², 1 mm apart, $\varepsilon_r=4$, 100 V. Find C, Q and the energy.
---
**Step 1.** Units first: 100 cm² = 0.01 m², 1 mm = 0.001 m.

**Step 2.** $C=\dfrac{4\times8.85\times10^{-12}\times0.01}{0.001}=\mathbf{354\ pF}$.

**Step 3.** $Q=CV=\mathbf{35.4\ nC}$.

**Step 4.** Energy $=\frac12CV^2=\mathbf{1.77\ \mu J}$.
:::

::: try field from the potential
$V=3x^2y$ volts. Find $\vec E$ at (1, 2, 0).
---
**Step 1.** Change with $x$ (keep $y$ still): $6xy=6\times1\times2=12$.

**Step 2.** Change with $y$ (keep $x$ still): $3x^2=3$. With $z$: 0.

**Step 3.** E points downhill, so put a minus.

**Answer.** $\vec E=\mathbf{-12\hat x-3\hat y}$ V/m. Size $\sqrt{144+9}=12.4$ V/m.
:::

## Also asked in the exam

**Relative permittivity:** air 1, glass 4 to 7, ethyl alcohol about 25, fresh water about 80.

**Dielectric constants:** dehydrated water 1, SiO₂ 3.9, nylon 4, diamond 5.7, Si₃N₄ 7.5, CdS 9, Si 11.9, GaAs 13, Ge 16, alcohol 25, fresh water 80, TiO₂ about 100.

**Dielectric strength (kV/mm), small to large:** air 3, Bakelite 16, impregnated paper 52, Teflon 60, mica 200.

**Materials:** porcelain: insulators. Steatite: high frequency. Mica: capacitors with small loss.

**Curl of curl:** $\nabla\times\nabla\times\vec A=\nabla(\nabla\cdot\vec A)-\nabla^2\vec A$.

**Laplace in cylindrical coordinates:** $\dfrac1\rho\dfrac{\partial}{\partial\rho}\left(\rho\dfrac{\partial V}{\partial\rho}\right)+\dfrac{1}{\rho^2}\dfrac{\partial^2V}{\partial\phi^2}+\dfrac{\partial^2V}{\partial z^2}=0$.

**Line charge:** $E=\dfrac{\rho_L}{2\pi\varepsilon_0\rho}$. **Sphere with** $\rho=\rho_0r/r_1$: $Q=\pi\rho_0r_1^3$.

**Uniqueness and images.** If a solution of Laplace's or Poisson's equation fits all the boundaries, it is the **only** one. So a lucky guess is allowed. That is why the **method of images** works: a charge $q$ at height $h$ above a large earthed metal plate behaves as if there were a charge $-q$ at depth $h$ below it. The plate **attracts** the charge with $F=\dfrac{q^2}{4\pi\varepsilon_0(2h)^2}$.

**Four kinds of material:** conductor (platinum, copper), semiconductor (silicon), insulator (alumina, glass) and **ferroelectric** (barium titanate, BaTiO₃). A ferroelectric keeps its polarisation when the field is taken away, as iron keeps its magnetism. Above its **Curie temperature** it loses this.

::: exam
Gradient or divergence of a given function, unit of D, how fields fall with distance, Poisson and Laplace, force between plates.
:::

::: shortcut
- **Distance ×2:** point charge $E$ ÷4, line ÷2, plane unchanged, dipole ÷8.
- **Potential one power less:** point $\dfrac1r$, dipole $\dfrac1{r^2}$.
- **Charge in a cube:** flux through each face $\dfrac Q{6\varepsilon_0}$.
- **Battery taken off:** Q stays. **Battery on:** V stays.
:::

::: mistake
- **"The field of an infinite sheet falls with distance."** It does not.
- **Dropping the minus sign** in $\vec E=-\nabla V$.
- **Divergence gives a vector.** It gives a number.
:::

::: summary
- Gradient: slope. Divergence: source. Curl: turning.
- $\nabla\cdot D=\rho$, $\nabla\times E=0$ (static), $E=-\nabla V$.
- Point $1/r^2$, line $1/r$, sheet constant, dipole $1/r^3$.
- Poisson $\nabla^2V=-\rho/\varepsilon$; Laplace: 0.
- $E_t$ and $D_n$ are continuous. Inside a conductor E = 0.
:::
