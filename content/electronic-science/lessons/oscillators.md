## The story

::: story The howl in the assembly hall
The head teacher takes the microphone too close to the loudspeaker. A terrible howl begins, though nobody said a word. What happened? A tiny noise entered the microphone, came out louder from the speaker, entered the microphone again, and grew.

You have just heard an **oscillator**. It makes a continuous wave **without any input signal**. It needs an amplifier, a path back, and the right timing. The clock in your phone, the carrier wave of every radio station and the tick of a quartz watch are controlled howls.
:::

## The rule: Barkhausen criterion

::: define Oscillator
Definition: An oscillator is a circuit that produces a periodic output without any input signal, by positive feedback, with energy from a DC supply.
Explanation: **Barkhausen criterion:** the loop gain $|A\beta|=1$ and the phase round the loop is 0° or 360°. To start, $|A\beta|$ must be slightly above 1; **noise** gives the first push.
Simple example: A swing that you push at the right moment.
Scientific example: A phase shift oscillator: three RC parts give 180°, the amplifier 180°. $\beta=\dfrac1{29}$, so the gain must be 29.
:::

With positive feedback $A_f=\dfrac{A}{1-A\beta}$. When $A\beta=1$ the output exists with no input. So:

1. **Loop gain** $|A\beta|=1$ (slightly more than 1 to start).
2. **Total loop phase** = 0° or 360°.

{{fig:osc-loop}}

**How does it start?** Noise contains all frequencies. The network returns only one of them with the right phase. That one grows. Then the amplifier's own limits hold the loop gain at exactly 1.

- $A\beta<1$: it dies. $A\beta>1$: it grows and the wave gets flat tops.

If the amplifier is inverting (180°), the network must give another 180°.

## RC oscillators: low frequency (up to about 1 MHz)

**RC phase shift:** an inverting amplifier and **three RC sections**, each giving about 60°.

$$f=\frac{1}{2\pi RC\sqrt6}\qquad\beta=\frac1{29}\quad\Rightarrow\quad|A|\ge29$$

(For a BJT: $h_{fe}\ge44.5$.)

**Wien bridge:** a non-inverting amplifier; the network gives 0° at one frequency.

$$f=\frac{1}{2\pi RC}\qquad\beta=\frac13\quad\Rightarrow\quad A=3$$

So $R_f=2R_1$. It is the standard **audio** oscillator: clean and easy to tune. A small lamp or thermistor keeps the amplitude steady.

## LC oscillators: high frequency

The tank circuit sets $f=\dfrac1{2\pi\sqrt{LC}}$. All belong to one family with three reactances: the two next to the emitter are of the **same** kind and the third is **opposite**.

| Oscillator | Feedback divider | Frequency uses |
|---|---|---|
| **Hartley** | **two inductors** (tapped coil) + one C | $L=L_1+L_2+2M$ |
| **Colpitts** | **two capacitors** + one L | $C=\dfrac{C_1C_2}{C_1+C_2}$ |
| **Clapp** | Colpitts + small $C_3$ in series with L | $C\approx C_3$ (more stable) |
| Tuned collector | transformer | |

Memory: **C**olpitts has two **C**. **H**artley: **H** is henry, so two inductors.

Condition to start: Hartley $A\ge L_1/L_2$ (written for the usual CE circuit), Colpitts $A\ge C_2/C_1$.

::: example Colpitts frequency
**Question.** $C_1=C_2=200$ pF and $L=10$ µH. Find $f$.

**Step 1.** Series: $C=200\times200/400=100$ pF.

**Step 2.** $LC=10^{-5}\times10^{-10}=10^{-15}$, root $=3.16\times10^{-8}$.

**Step 3.** $f=1/(2\pi\times3.16\times10^{-8})=\mathbf{5.03\ MHz}$.
:::

## Crystal oscillator: the most stable

::: define Piezoelectric effect
Definition: The piezoelectric effect is the appearance of a voltage on certain crystals when they are pressed, and the reverse: a voltage deforms them.
Explanation: A quartz crystal vibrates at a fixed frequency and acts like an RLC circuit with a very high Q ($10^4$ to $10^6$). It has a **series** and, slightly higher, a **parallel** resonance.
Simple example: Press a gas lighter: click, and a spark.
Scientific example: 32.768 kHz in watches: $2^{15}$, divided 15 times by 2 gives exactly 1 Hz.
:::

**Piezoelectric effect:** press quartz and a voltage appears; give a voltage and it bends. A slice of quartz vibrates at a frequency fixed by its thickness: $f\propto1/t$. A thinner crystal gives a higher frequency.

Equivalent circuit: L, C, R in series (motion) with $C_M$ in parallel (holder).

$$f_s=\frac1{2\pi\sqrt{LC}}\qquad f_p=\frac{1}{2\pi\sqrt{L\frac{CC_M}{C+C_M}}}$$

- $f_p$ is a little **higher** than $f_s$. Between them the crystal is **inductive**.
- $Q$ is $10^4$ to $10^6$, so the frequency hardly changes: parts per million.
- Watches use **32,768 Hz** $=2^{15}$. Fifteen flip-flops divide it to exactly 1 Hz.

## Others

- **Negative resistance oscillators:** tunnel diode, Gunn diode, UJT.
- **UJT relaxation oscillator:** $f\approx\dfrac{1}{RC\ln\frac1{1-\eta}}$, sawtooth output, used to trigger SCRs.
- **VCO:** frequency set by a voltage (a varactor).
- **Relaxation oscillators** (555, astable) give square or sawtooth waves.

| Need | Choose |
|---|---|
| Audio sine | Wien bridge |
| Radio frequency, easy tuning | Hartley, Colpitts |
| Exact and steady frequency | crystal |

::: check Why not make a 100 Hz oscillator with an LC tank?
**Formula.** $f=\dfrac1{2\pi\sqrt{LC}}$, so $L=\dfrac1{(2\pi f)^2C}$.

**Step 1.** $2\pi f=628$, squared $3.95\times10^5$.

**Step 2.** With $C=1$ µF: $L=\dfrac1{3.95\times10^5\times10^{-6}}=2.5$ H.

**Answer.** 2.5 H is a heavy, expensive coil. For low frequencies one takes **RC** oscillators.

**Easy way to remember.** Audio: RC phase shift, Wien bridge. Radio: Hartley (tapped coil), Colpitts (tapped **c**apacitor), Clapp. Very exact: crystal.
:::

::: exam
Conditions for oscillation (positive feedback, Barkhausen, noise starts it), the numbers 29 and 3, which has two L or two C, and "most stable = crystal".
:::

::: shortcut
- **Phase shift:** $f=\dfrac1{2\pi RC\sqrt6}$, gain 29. **Wien:** $f=\dfrac1{2\pi RC}$, gain 3.
- **Hartley:** coils add ($L_1+L_2$). **Colpitts:** capacitors in series.
- **C ×4 → f half** (LC). **C ×2 → f half** (RC).
:::

::: mistake
- **Forgetting $\sqrt6$** in the phase shift formula, or adding it to the Wien bridge.
- **Adding the two capacitors of a Colpitts.** They are in series.
- **"An oscillator needs an input."** It needs only a DC supply.
:::

::: summary
- $|A\beta|=1$, loop phase 0° or 360°.
- Phase shift: $1/(2\pi RC\sqrt6)$, gain 29. Wien: $1/(2\pi RC)$, gain 3.
- Hartley: two L. Colpitts: two C (in series).
- Crystal: highest Q, most stable; $f\propto1/$thickness.
- Noise starts it; saturation limits it.
:::
