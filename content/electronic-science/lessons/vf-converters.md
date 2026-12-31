## The story

::: story Counting is easier than measuring
A village well is 2 km from the house of the engineer. He wants to know the water level. He could run a long wire and measure a small voltage at his house. But the wire loses voltage and picks up noise, so the reading is wrong.

He has a better idea. At the well, a circuit **clicks** faster when the water is higher. At home he only **counts clicks in one second**. A click may arrive weak or noisy, but a click is still a click. That is a **voltage to frequency (V/F) converter**. At home, a **frequency to voltage (F/V) converter** can turn the clicks back into a voltage.
:::

## V/F converter

::: define Voltage to frequency converter
Definition: A voltage to frequency converter gives an output whose frequency is directly proportional to the input voltage.
Explanation: $f_o=kV_{in}$. An integrator charges, a comparator fires a one-shot, and the charge is taken back in equal portions.
Simple example: A tap that drips faster when you open it more.
Scientific example: 1 kHz/V: 3.7 V give 3700 Hz. Sent over a long line, noise cannot change the **count**.
:::

$$f_o=k\,V_{in}$$

The output is a train of pulses. Double the voltage and the frequency doubles. A good one is linear within 0.01%.

**Charge balance method** (used in LM331, AD650):

1. $V_{in}$ makes a current that charges the capacitor of an **integrator**.
2. When the integrator output reaches a level, a **comparator** fires.
3. A **one-shot** removes a **fixed packet of charge** from the capacitor and gives one output pulse.
4. The process repeats. A larger input charges faster, so more packets are needed each second.

Charge in = charge out:

$$\frac{V_{in}}{R}=I_{ref}\,t_{os}\,f_o\quad\Rightarrow\quad f_o=\frac{V_{in}}{R\,I_{ref}\,t_{os}}$$

{{fig:vf-chain}}

**V/F or VCO?** A VCO also changes frequency with voltage. A V/F converter is a very **linear** one, working from nearly zero frequency.

A **555** with a voltage on **pin 5** also changes its frequency, so it can be used as a simple V/F converter.

**LM331:**

$$f_o=\frac{V_{in}}{2.09}\cdot\frac{R_S}{R_L}\cdot\frac1{R_tC_t}$$

It works from 1 Hz to 100 kHz.

**NE 566 (voltage-controlled oscillator).** A current source charges and discharges a capacitor; a **Schmitt trigger** turns the direction round; two **buffers** give a **triangle** and a **square** wave at the same time. The control voltage changes the frequency. (An integrator would turn a square wave into a triangle, and a differentiator a triangle into a square.)

::: example V/F output
**Question.** A V/F converter gives 10 kHz at 10 V. What does it give at 3.5 V?

$k=1$ kHz per volt. $f=\mathbf{3.5\ kHz}$.
:::

## F/V converter

::: define Frequency to voltage converter
Definition: A frequency to voltage converter gives an output voltage directly proportional to the frequency of the input.
Explanation: Each input edge fires a pulse of fixed height and width; a low pass filter takes the average.
Simple example: The more people pass a counter each minute, the higher the needle.
Scientific example: Tachometer: 60 teeth, 1200 rpm: 1200 Hz, with 1 V/kHz gives 1.2 V.
:::

$$V_o=k\,f_{in}$$

1. The input wave is made into clean pulses (comparator).
2. A **one-shot** gives one pulse of fixed height and width for each cycle.
3. A **low-pass filter** takes the average. More pulses in a second give a higher average.

$$V_o=V_p\,t_{os}\,f_{in}$$

The **LM2907/2917** are F/V chips for tachometers. LM331 can do both jobs. A **diode pump** (charge pump) is a simple F/V: $V_o=V\,C\,R\,f$.

**A choice to make:** a larger filter gives less ripple but a slower response.

::: example F/V
**Question.** Each cycle makes a pulse of 5 V and 50 µs. Find the output at 2 kHz.

**Step 1.** *Rule.* Output = height × width × how often: the average of the pulses.

**Step 2.** *Units first.* 50 µs = $50\times10^{-6}$ s, 2 kHz = 2000 for each second.

**Step 3.** *Part of the time that is "high".* $50\times10^{-6}\times2000=0.1$.

**Step 4.** *Average.* $5\times0.1=\mathbf{0.5\ V}$.
:::

## Uses

| V/F | F/V |
|---|---|
| Sending a sensor signal over a long or noisy wire | Speedometer, tachometer |
| Cheap, accurate **A/D converter**: V/F + counter | FM and FSK demodulation |
| Isolation: pulses pass easily through an optocoupler | Motor speed control |
| Integrating (total flow, total energy): just count pulses | Frequency meters |

**V/F as an A/D converter:** count the pulses for a fixed time $T$: $N=f_oT$. Because it averages over $T$, noise is reduced. If $T$ is a whole number of mains cycles (20 ms), the 50 Hz hum cancels. It is accurate but slow.

::: example V/F as ADC
**Question.** A V/F of 100 kHz full scale is counted for 0.1 s. What is the resolution?

Full count $=100{,}000\times0.1=10{,}000$. Resolution is **1 part in 10,000**, about 13 bits.
:::

::: check Why does a frequency survive a long noisy wire better than a voltage?
**Idea.** What can noise do to the signal?

**Step 1.** *Voltage.* 0.1 V of noise on 5 V is an error of 2% at once.

**Step 2.** *Pulses.* 0.1 V on pulses of 5 V changes only their height. A comparator at the end asks only "above 2.5 V or not?".

**Answer.** The **number** of pulses in one second stays right.

**Remember.** It is the same reason why FM is better than AM, and digital better than analog.
:::

## Also asked in the exam

**9400 as frequency-to-voltage converter:** $V_o=V_{ref}C_{ref}R_{int}F_{in}$.

::: exam
"555 can do V/F because it can work as a VCO", matching F/V with speed measurement, and the blocks (integrator, comparator, one-shot).
:::

::: shortcut
- **Count for a time, get a number.** 5 kHz counted for 0.1 s: 500.
- **V/F + counter = ADC. F/V = tachometer, FM demodulator.**
- **Longer counting → better resolution, slower.**
:::

::: mistake
- **"V/F output is a sine."** It is a pulse train.
- **Mixing up the two.** Speed gives frequency, so a speedometer needs **F/V**.
- **Forgetting the averaging time.** V/F conversion is slow.
:::

::: summary
- V/F: $f=kV$; integrator + comparator + one-shot (charge balance).
- F/V: $V=kf$; one-shot + low-pass filter.
- LM331 does both; LM2907 for tachometers; 555 via pin 5.
- V/F + counter = accurate, slow, noise-free ADC.
- Frequency survives noise.
:::
