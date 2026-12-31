## The story

::: story Walking in step with a friend
You walk with a friend in the evening. She walks a little faster, so you see a gap and hurry. Now you are ahead, so you slow down. After a few steps you walk exactly together. If she changes her speed slowly, you follow without thinking. If she suddenly starts to run very fast, you lose her.

A **phase-locked loop (PLL)** does this with waves. It watches an incoming signal, compares its step with its own, and corrects itself until both are in step. Your phone uses several of them right now: to tune to the tower, to read data, and to make its processor clock.
:::

## Three blocks in a loop

::: define Phase locked loop
Definition: A phase locked loop (PLL) is a feedback system that keeps the output of a voltage controlled oscillator equal in frequency and fixed in phase to an input signal.
Explanation: Phase detector → low pass filter → VCO. In lock the frequencies are **equal**, and only a constant phase difference stays.
Simple example: Two people walk in step: one watches the other and corrects.
Scientific example: Used in FM demodulation, frequency synthesis and clock recovery.
:::

{{fig:pll-loop}}

1. **Phase detector:** compares the input with the VCO output. Its output voltage shows the phase difference. (An XOR gate or a multiplier can do it.)
2. **Low-pass filter:** removes the high-frequency part (the sum frequency) and leaves a slow **error voltage**. It decides how quickly the loop reacts.
3. **VCO** (voltage controlled oscillator): the error voltage moves its frequency towards the input.

Often an amplifier sits after the filter. It is a **negative feedback** system. What it compares is **phase**.

## Three states

1. **Free running:** no input. The VCO works at its own centre frequency $f_o$.
2. **Capture:** an input appears. The VCO starts to move towards it.
3. **Locked:** the VCO frequency is **exactly equal** to the input. A small constant **phase** difference remains. This phase error gives the voltage that holds the VCO there.

## Two ranges

::: define Lock range and capture range
Definition: The lock range is the range of frequencies over which a locked PLL can follow the input. The capture range is the range over which an unlocked PLL can find lock.
Explanation: The capture range is always **smaller** than (or equal to) the lock range, because of the filter. 565: $f_L=\pm\dfrac{8f_o}V$.
Simple example: Holding a running dog on the lead is easier than catching it.
Scientific example: $f_o=10$ kHz, supply ±10 V: $f_L=\pm\dfrac{80}{20}=\pm4$ kHz.
:::

- **Lock range (tracking range)** $2\Delta f_L$: once locked, how far can the input move before the lock is lost?
- **Capture range** $2\Delta f_C$: from the unlocked state, how near must the input be to become locked?

**The capture range is never larger than the lock range.** (It is easier to keep walking with a friend than to catch up with her.) The filter affects the capture range, but not the lock range.

**Pull-in time:** the time needed to lock.

For the **NE565**:

$$f_o=\frac{1.2}{4R_1C_1}\qquad f_L=\pm\frac{8f_o}{V}\qquad f_C=\pm\sqrt{\frac{f_L}{2\pi\times3.6\times10^3\times C_2}}$$

Here $V$ is the total supply voltage. Other ICs: **CD4046** (CMOS), 560 series.

::: example 565 lock range
**Question.** A 565 has $f_o=10$ kHz with ±6 V supplies. Find the lock range.

**Step 1.** *Formula.* $f_L=\pm\dfrac{8f_o}V$, where V is the **whole** supply.

**Step 2.** *The whole supply.* From −6 to +6 V: 12 V.

**Step 3.** *Put in.* $\pm\dfrac{8\times10}{12}=\mathbf{\pm6.67\ kHz}$.
:::

## Frequency synthesiser: multiply a frequency

Put a **divide-by-N counter** between the VCO and the phase detector. The loop makes $f_{VCO}/N=f_{in}$, so

$$f_{out}=N\,f_{in}$$

With a crystal as the input and a programmable $N$, one crystal gives hundreds of exact frequencies. Every phone, TV and FM radio tunes in this way.

If the reference is first divided by $M$: $f_{out}=\dfrac NMf_{ref}$. The step size is $f_{ref}/M$.

::: example synthesiser
**Question.** A 10 MHz crystal is divided by 100, and N = 947. Find the output and the step size.

**Step 1.** *Reference.* $\dfrac{10\text{ MHz}}{100}=0.1$ MHz.

**Step 2.** *Rule.* Output = N × reference.

**Step 3.** *Put in.* $947\times0.1=\mathbf{94.7\ MHz}$.

**Step 4.** *Step.* N changes by 1, so the output changes by 0.1 MHz = **100 kHz**. Right for FM radio.
:::

## Uses

| Use | How |
|---|---|
| **FM demodulation** | the VCO follows the input; its control voltage **is** the message |
| **FSK demodulation** | two frequencies give two voltage levels: 0 and 1 |
| **Frequency synthesis** | counter in the loop |
| AM detection | a locked clean carrier is multiplied with the signal |
| Clock recovery | rebuilds the clock from the data |
| Motor speed control | the tachometer is the "VCO" |

::: check A PLL is locked. Is there any frequency error between the VCO and the input?
**Idea.** The VCO needs a control voltage, and this comes from the **phase** detector.

**Step 1.** If the frequencies differed, the phase difference would grow for ever.

**Step 2.** The loop would correct it at once. So in lock $f_{VCO}=f_{in}$ exactly.

**Answer.** **No** frequency error. Only a constant **phase** difference remains, which makes the control voltage.

**Remember.** Frequency error: zero. Phase error: constant, and zero only for a type 2 loop. With a divider ÷N: $f_{out}=Nf_{in}$.
:::

## Also asked in the exam

The **lock range** is always larger than the **capture range**. A log amplifier compresses a signal, an antilog amplifier expands it.

**Multiplier as a demodulator:** a balanced modulator (multiplier) with the right carrier also works as a **balanced demodulator**. **Compressor:** a log amplifier makes the range of a signal smaller. **Expander:** an antilog amplifier makes it larger again.

::: exam
Blocks of a PLL, lock range not smaller than capture range, uses, and $f_{out}=Nf_{in}$.
:::

::: shortcut
- **With ÷N in the loop:** $f_o=Nf_{in}$. With ÷M before: $\dfrac NMf_{in}$.
- **Smallest step of a synthesizer = the reference frequency.**
- **Capture ≤ lock.**
:::

::: mistake
- **"In lock the phase error is always zero."** The *frequency* error is zero.
- **"Capture range is larger."** It is smaller or equal.
- **Dividing by N at the output.** The divider is in the feedback path, so the output is multiplied.
:::

::: summary
- Phase detector + low-pass filter + VCO.
- Free running → capture → lock.
- Lock range ≥ capture range.
- In lock: same frequency, small constant phase difference.
- Divider N in the loop: $f_{out}=Nf_{in}$.
- FM and FSK demodulation, synthesis, clock recovery.
:::
