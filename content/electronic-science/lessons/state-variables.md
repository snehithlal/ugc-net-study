## The story

::: story The saved game
You are playing a long game on your phone. Your mother calls. You press "save" and close it. Next day you continue from exactly the same point. The phone did not store every move you made. It stored only a few numbers: level, position, lives, coins.

Those few numbers are the **state**. If you know the state **now**, and what happens **from now on**, you can tell the whole future. The past does not matter. For a circuit, the state is the set of capacitor voltages and inductor currents. This view, developed for space flights around 1960, is used in every modern control system.
:::

## Why not just use transfer functions?

| Transfer function | State variables |
|---|---|
| one input, one output | many inputs and outputs |
| zero initial conditions | any initial conditions |
| linear, time-invariant only | also nonlinear and time-varying |
| only input and output seen | the inside is seen too |
| unique | many choices of states |

## The equations

::: define State variables
Definition: The state variables of a system are the smallest set of variables whose values at one moment, together with the later input, completely determine the later behaviour of the system.
Explanation: $\dot x=Ax+Bu$ and $y=Cx+Du$. In circuits take the **capacitor voltages** and **inductor currents**: they store the energy.
Simple example: In a chess game the position on the board is enough. You need not know the earlier moves.
Scientific example: An RLC circuit has 2 states: $v_C$ and $i_L$.
:::

$$\dot x=Ax+Bu\qquad y=Cx+Du$$

- $x$: state vector ($n\times1$). $u$: inputs. $y$: outputs.
- $A$ ($n\times n$): system matrix. $B$: input matrix. $C$: output matrix. $D$: direct path.

The number of states $n$ = the **order** = the number of independent energy stores.

## Writing them for a circuit

1. Choose every **capacitor voltage** and every **inductor current** as a state.
2. For each capacitor write KCL: $C\dfrac{dv}{dt}=\dots$
3. For each inductor write KVL: $L\dfrac{di}{dt}=\dots$
4. Leave only states and inputs on the right side.

::: example series RLC
**Question.** A source $u$ drives R, L and C in series. The output is the capacitor voltage. Write the equations.

**States:** $x_1=v_C$, $x_2=i_L$.

**Capacitor:** $C\dot x_1=x_2$, so $\dot x_1=\dfrac1Cx_2$.

**Inductor:** $L\dot x_2=u-Rx_2-x_1$, so $\dot x_2=-\dfrac1Lx_1-\dfrac RLx_2+\dfrac1Lu$.

$$A=\begin{pmatrix}0&1/C\\-1/L&-R/L\end{pmatrix}\quad B=\begin{pmatrix}0\\1/L\end{pmatrix}\quad C=\begin{pmatrix}1&0\end{pmatrix}\quad D=0$$
:::

## From a differential equation

$\dddot y+a_2\ddot y+a_1\dot y+a_0y=b\,u$. Choose $x_1=y$, $x_2=\dot y$, $x_3=\ddot y$:

$$A=\begin{pmatrix}0&1&0\\0&0&1\\-a_0&-a_1&-a_2\end{pmatrix}\qquad B=\begin{pmatrix}0\\0\\b\end{pmatrix}$$

This is the **companion (controllable) form**. Read the last row: the coefficients with a minus sign, in reverse order. Other forms: **observable** form, **diagonal** form (poles on the diagonal), **Jordan** form (repeated poles).

## Back to the transfer function

$$H(s)=C(sI-A)^{-1}B+D$$

The bottom of $H(s)$ is $\det(sI-A)$. So:

$$\boxed{\det(sI-A)=0\ \text{gives the poles}}$$

The poles are the **eigenvalues** of $A$. The system is **stable** if all of them are in the left half plane. Changing the choice of states ($x=Pz$) changes $A$ but **not** the eigenvalues or $H(s)$.

::: example poles from A
**Question.** $A=\begin{pmatrix}0&1\\-6&-5\end{pmatrix}$. Find the poles.

**Step 1.** $sI-A=\begin{pmatrix}s&-1\\6&s+5\end{pmatrix}$.

**Step 2.** $\det=s(s+5)+6=s^2+5s+6=(s+2)(s+3)$.

**Answer.** Poles at **−2 and −3**. Stable.

**Fast check for 2×2:** sum of poles = trace = $0-5=-5$. Product = determinant = 6.
:::

## Solving in time

::: define State transition matrix
Definition: The state transition matrix is the matrix that carries the state of an unforced linear system from one moment to a later one.
Explanation: $\Phi(t)=e^{At}=\mathcal L^{-1}[(sI-A)^{-1}]$. $\Phi(0)=I$, $\Phi^{-1}(t)=\Phi(-t)$, $\Phi(t_1+t_2)=\Phi(t_1)\Phi(t_2)$.
Simple example: A timetable that tells where each train will be after t minutes.
Scientific example: $A=\begin{bmatrix}-1&0\\0&-2\end{bmatrix}$: $\Phi=\begin{bmatrix}e^{-t}&0\\0&e^{-2t}\end{bmatrix}$.
:::

$$x(t)=e^{At}x(0)+\int_0^te^{A(t-\tau)}Bu(\tau)\,d\tau$$

First part: from the start condition (zero-input). Second part: from the input (zero-state).

$\Phi(t)=e^{At}$ is the **state transition matrix**.

$$\Phi(t)=\mathcal L^{-1}\{(sI-A)^{-1}\}$$

Its properties:

- $\Phi(0)=I$
- $\Phi^{-1}(t)=\Phi(-t)$
- $\Phi(t_1+t_2)=\Phi(t_1)\Phi(t_2)$
- $[\Phi(t)]^k=\Phi(kt)$
- $\dot\Phi=A\Phi$, so $A=\dot\Phi(0)$

If $A$ is diagonal, $e^{At}$ is easy: put $e^{\lambda_1t},e^{\lambda_2t}$ on the diagonal.

## Two questions about control

::: define Controllability and observability
Definition: A system is controllable if an input exists that moves it from any initial state to any final state in finite time. It is observable if the initial state can be found from the output measured over a finite time.
Explanation: Controllable: $[B\ AB\ A^2B\dots]$ has rank $n$. Observable: $[C;\ CA;\ CA^2\dots]$ has rank $n$. (**Kalman** test.)
Simple example: Can the driver reach every place? Can the passenger tell from the window where he is?
Scientific example: $A=\begin{bmatrix}-1&0\\0&-2\end{bmatrix}$, $B=\begin{bmatrix}1\\0\end{bmatrix}$: $AB=\begin{bmatrix}-1\\0\end{bmatrix}$, rank 1: not controllable.
:::

**Controllable:** can the input take every state to any value? Test:

$$Q_c=[B\ \ AB\ \ A^2B\dots]\quad\text{must have full rank }(\det\ne0)$$

**Observable:** can we find every state by watching the output? Test:

$$Q_o=\begin{bmatrix}C\\CA\\CA^2\\\vdots\end{bmatrix}\quad\text{must have full rank}$$

If a pole and a zero cancel in $H(s)$, the system has lost controllability or observability (or both).

::: example controllable?
**Question.** $A=\begin{pmatrix}0&1\\-2&-3\end{pmatrix}$, $B=\begin{pmatrix}0\\1\end{pmatrix}$.

**Rule.** The system is controllable if the matrix $Q_c=[B\ AB]$ has a determinant that is not zero.

**Step 1.** *AB: rows of A times B.* First row: $0\times0+1\times1=1$. Second row: $-2\times0-3\times1=-3$. $AB=\begin{pmatrix}1\\-3\end{pmatrix}$.

**Step 2.** *Put them side by side.* $Q_c=\begin{pmatrix}0&1\\1&-3\end{pmatrix}$.

**Step 3.** *Determinant.* $0\times(-3)-1\times1=-1\ne0$: **controllable**.

**Shortcut.** The companion form with B = (0, 1) is **always** controllable.
:::

::: check How many state variables does a circuit with 2 capacitors in parallel and 1 inductor need?
**Idea.** Count the **independent** energy stores, not simply the parts.

**Step 1.** Two capacitors in parallel always have the same voltage. If you know one, you know the other: together **one** state.

**Step 2.** The inductor gives one more: its current.

[[2 state variables]]

**Shortcut.** Order = (all L and C) − (loops made only of C and voltage sources) − (nodes where only L and current sources meet).
:::

## The method, slowly

1. **What stores energy?** Every capacitor gives one state (its voltage), every coil one state (its current). Count them. That is the order.
2. **One equation for each state.** For a capacitor: $C\,\dot v=$ the current into it. For a coil: $L\,\dot i=$ the voltage across it.
3. **Only states and inputs may stand on the right side.** Replace everything else.
4. **Read the numbers into the matrix,** row by row.
5. For the behaviour you need only $\det(sI-A)=0$. For a 2 × 2 matrix this is

$$s^2-(\text{sum of the diagonal})\,s+\det A=0$$

## More solved examples

::: try from an equation to matrices
$\dddot y+6\ddot y+11\dot y+6y=u$.
---
**Step 1.** Three derivatives, so three states: $x_1=y$, $x_2=\dot y$, $x_3=\ddot y$.

**Step 2.** The first two rows are free: $\dot x_1=x_2$ and $\dot x_2=x_3$.

**Step 3.** The last row is the equation itself: $\dot x_3=-6x_1-11x_2-6x_3+u$.

$$A=\begin{pmatrix}0&1&0\\0&0&1\\-6&-11&-6\end{pmatrix}\quad B=\begin{pmatrix}0\\0\\1\end{pmatrix}\quad C=\begin{pmatrix}1&0&0\end{pmatrix}$$

**Remember.** The numbers come in turned order, with a minus sign.
:::

::: try from matrices to H(s)
$A=\begin{pmatrix}0&1\\-6&-5\end{pmatrix}$, $B=\begin{pmatrix}0\\1\end{pmatrix}$, $C=\begin{pmatrix}1&0\end{pmatrix}$.
---
**Step 1.** $sI-A=\begin{pmatrix}s&-1\\6&s+5\end{pmatrix}$.

**Step 2.** Determinant: $s(s+5)+6=s^2+5s+6$.

**Step 3.** Inverse: swap the diagonal, change the other signs: $\dfrac1{s^2+5s+6}\begin{pmatrix}s+5&1\\-6&s\end{pmatrix}$.

**Step 4.** $B$ picks the second column, $C$ picks the first row: 1.

**Answer.** $H(s)=\mathbf{\dfrac1{s^2+5s+6}}$. Poles −2 and −3.
:::

::: try the state after some time
$A=\begin{pmatrix}0&1\\-2&-3\end{pmatrix}$, no input, start $x_1=1$, $x_2=0$. Find $x_1(t)$.
---
**Step 1.** $\det(sI-A)=s^2+3s+2=(s+1)(s+2)$.

**Step 2.** $(sI-A)^{-1}=\dfrac1{(s+1)(s+2)}\begin{pmatrix}s+3&1\\-2&s\end{pmatrix}$.

**Step 3.** We need the first row and the first column: $\dfrac{s+3}{(s+1)(s+2)}=\dfrac2{s+1}-\dfrac1{s+2}$.

**Answer.** $x_1=\mathbf{2e^{-t}-e^{-2t}}$. At $t=0$ it is 1. Good.
:::

::: try observable or not?
Same $A$, and $C=\begin{pmatrix}1&1\end{pmatrix}$.
---
**Step 1.** $CA=\begin{pmatrix}1\times0+1\times(-2)&1\times1+1\times(-3)\end{pmatrix}=\begin{pmatrix}-2&-2\end{pmatrix}$.

**Step 2.** $\det\begin{pmatrix}1&1\\-2&-2\end{pmatrix}=-2+2=0$.

**Answer.** **Not observable.** With $B=\begin{pmatrix}0\\1\end{pmatrix}$ the reason is easy to see: $H(s)=\dfrac{s+1}{(s+1)(s+2)}$. A zero hides the pole at −1.
:::

## Also asked in the exam

**Steps for a network:**

1. Choose a **normal tree**: all voltage sources, as many capacitors as possible, no inductors if possible.
2. States: voltages of the tree capacitors, currents of the co-tree inductors.
3. Write KVL, KCL and the branch relations.
4. Remove everything that is not a state or an input.
5. Write $\dot x=Ax+Bu$.

*Example:* a current source i feeds C, in parallel with L and R in series. Then $\dot v_C=\dfrac{i-i_L}{C}$ and $\dot i_L=\dfrac{v_C-Ri_L}{L}$.

**From a circuit:** choose the capacitor voltage and the coil current. Write one node equation and one loop equation. For i into C ∥ (L + R): $\dot v_C=\frac{i-i_L}{C}$ and $\dot i_L=\frac{v_C-Ri_L}{L}$.

::: exam
Number of states, eigenvalues as poles, properties of $\Phi(t)$, and controllability of a 2×2 system.
:::

::: shortcut
- **Poles = eigenvalues of A.** For 2×2: $\lambda^2-(\text{trace})\lambda+\det=0$.
- **Triangular A:** the eigenvalues stand on the diagonal.
- **Companion form:** the last row holds the coefficients with minus sign, backwards.
- **2×2, one input:** controllable if $\det[B\ AB]\ne0$.
:::

::: mistake
- **Choosing capacitor current or inductor voltage as states.** Take the ones that cannot jump.
- **"The state model is unique."** It is not. Only $H(s)$ and the poles are.
- **Forgetting the minus signs** in the companion form.
:::

::: summary
- $\dot x=Ax+Bu$, $y=Cx+Du$.
- States: $v_C$ and $i_L$; number = independent energy stores.
- $H=C(sI-A)^{-1}B+D$; poles = eigenvalues of A.
- 2×2: sum of poles = trace, product = determinant.
- $\Phi=e^{At}$, $\Phi(0)=I$, $\Phi^{-1}(t)=\Phi(-t)$.
- Controllable: $[B\ AB]$ full rank. Observable: $[C;CA]$ full rank.
:::
