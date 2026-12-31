## The story

::: story The fruit juice and its recipe
Someone gives you a glass of mixed juice. You taste it and say: "Two spoons of orange, one of mango, half a spoon of lemon." You have turned the juice back into its **recipe**.

Joseph Fourier, a French scientist studying heat around 1807, claimed that **every** repeating signal, however strange its shape, is a mix of pure sine waves. Many great mathematicians did not believe him. He was right. The **Fourier transform** gives the recipe of a signal: how much of each frequency it contains. Your ear does the same thing when it hears a chord and picks out the notes.
:::

## Fourier series: for repeating signals

::: define Fourier series
Definition: The Fourier series is the representation of a periodic signal as a sum of sine and cosine waves whose frequencies are whole multiples of the fundamental frequency.
Explanation: $x(t)=a_0+\sum(a_n\cos n\omega_0t+b_n\sin n\omega_0t)$. It exists if the **Dirichlet conditions** hold: absolutely integrable over a period, finite number of maxima, minima and jumps.
Simple example: Any mixed colour can be made from a few basic colours.
Scientific example: A square wave of ±5 V: $\dfrac{4\times5}\pi=6.37$ V fundamental, 2.12 V third, 1.27 V fifth harmonic.
:::

A signal with period $T$ and $\omega_0=2\pi/T$ is

$$x(t)=a_0+\sum_{n=1}^\infty(a_n\cos n\omega_0t+b_n\sin n\omega_0t)$$

- $a_0$ = the **average** (DC) value.
- $n=1$ is the **fundamental**; $n=2,3,\dots$ are **harmonics**.

$$a_n=\frac2T\int_Tx\cos n\omega_0t\,dt\qquad b_n=\frac2T\int_Tx\sin n\omega_0t\,dt$$

The short form is $x(t)=\sum c_ne^{jn\omega_0t}$. Its spectrum is a set of separate **lines** at $n\omega_0$.

**Dirichlet conditions:** in one period the signal must have a finite area, a finite number of peaks and a finite number of jumps. At a jump the series gives the **middle value**. Near a jump it overshoots by about **9%**, however many terms you add. This is the **Gibbs phenomenon**.

## Symmetry saves work

| Symmetry | Test | What is left |
|---|---|---|
| Even | $x(-t)=x(t)$ | only cosines (and DC) |
| Odd | $x(-t)=-x(t)$ | only sines, no DC |
| Half-wave | $x(t+T/2)=-x(t)$ | only **odd** harmonics, no DC |

**Square wave** ($\pm A$, odd): harmonics fall as $1/n$.

$$\frac{4A}\pi\left(\sin\omega_0t+\frac13\sin3\omega_0t+\frac15\sin5\omega_0t+\dots\right)$$

**Triangular wave:** harmonics fall as $1/n^2$. It is smoother, so it needs fewer high frequencies.

{{fig:square-build}}

::: example third harmonic
**Question.** A square wave swings between +5 V and −5 V. Find the peak of its third harmonic.

**Step 1.** *Rule.* A square wave has only odd harmonics, with the peak $\dfrac{4A}{n\pi}$.

**Step 2.** *Given.* $A=5$ V, and the third harmonic means $n=3$.

**Step 3.** *Put in.* $\dfrac{4\times5}{3\times3.14}=\dfrac{20}{9.42}=\mathbf{2.12\ V}$.
:::

## Fourier transform: for signals that do not repeat

::: define Fourier transform
Definition: The Fourier transform represents a non-periodic signal as a continuous sum of complex exponentials of all frequencies. It gives the spectrum of the signal.
Explanation: $X(\omega)=\displaystyle\int_{-\infty}^\infty x(t)e^{-j\omega t}dt$. It is the Laplace transform on the line $s=j\omega$, if that line lies in the ROC.
Simple example: A prism splits white light into its colours.
Scientific example: A pulse of height 1 and width 1 ms has the spectrum $\tau\,\text{sinc}(f\tau)$, with the first zero at $\dfrac1{1\text{ ms}}=1$ kHz.
:::

Let the period become infinite. The lines come closer until they form a smooth curve.

$$X(\omega)=\int_{-\infty}^\infty x(t)e^{-j\omega t}dt\qquad x(t)=\frac1{2\pi}\int_{-\infty}^\infty X(\omega)e^{j\omega t}d\omega$$

| $x(t)$ | $X(\omega)$ |
|---|---|
| $\delta(t)$ | $1$ |
| $1$ | $2\pi\delta(\omega)$ |
| $u(t)$ | $\pi\delta(\omega)+\dfrac1{j\omega}$ |
| $\text{sgn}(t)$ | $\dfrac2{j\omega}$ |
| $e^{-at}u(t)$ | $\dfrac1{a+j\omega}$ |
| $e^{-a\lvert t\rvert}$ | $\dfrac{2a}{a^2+\omega^2}$ |
| rectangular pulse, height $A$, width $\tau$ | $A\tau\,\dfrac{\sin(\omega\tau/2)}{\omega\tau/2}$ |
| $\cos\omega_0t$ | $\pi[\delta(\omega-\omega_0)+\delta(\omega+\omega_0)]$ |
| Gaussian | Gaussian |

**The sinc shape** $\dfrac{\sin x}x$: the pulse of width $\tau$ has its first zero at $f=1/\tau$.

## Properties worth learning

::: define Convolution
Definition: The convolution of two signals is the integral of the product of one signal with the time-reversed and shifted copy of the other.
Explanation: $y(t)=\displaystyle\int x(\tau)h(t-\tau)d\tau$. It gives the output of a linear time-invariant system from its **impulse response**. In frequency it becomes a simple product: $Y=XH$.
Simple example: Every clap in a hall leaves an echo, and all echoes add up.
Scientific example: Two equal rectangular pulses of width T give a **triangle** of width 2T.
:::

| Property | Time | Frequency |
|---|---|---|
| Time shift | $x(t-t_0)$ | $X(\omega)e^{-j\omega t_0}$ |
| Frequency shift | $x(t)e^{j\omega_0t}$ | $X(\omega-\omega_0)$ |
| Scaling | $x(at)$ | $\frac1{\lvert a\rvert}X(\frac\omega a)$ |
| Derivative | $dx/dt$ | $j\omega X(\omega)$ |
| Convolution | $x*h$ | $X\cdot H$ |
| Multiplication | $x\cdot h$ | $\frac1{2\pi}X*H$ |
| Duality | $X(t)$ | $2\pi x(-\omega)$ |

- **Time shift** changes only the **phase**. The size of the spectrum stays the same.
- **Scaling:** short in time = wide in frequency. A quick click contains many frequencies.
- **Frequency shift** is the basis of **modulation**.
- **Real and even** signal gives a real and even spectrum. Real and odd gives an imaginary and odd one.

**Parseval's theorem:** energy is the same in both views.

$$\int|x(t)|^2dt=\frac1{2\pi}\int|X(\omega)|^2d\omega$$

For a periodic signal, the power is

$$P=a_0^2+\frac12\sum(a_n^2+b_n^2)$$

## Which tool for which signal?

| Signal | Tool |
|---|---|
| continuous, periodic | Fourier series |
| continuous, not periodic | Fourier transform |
| discrete, periodic | discrete Fourier series (DFS) |
| discrete, not periodic | DTFT |
| on a computer | **DFT**, calculated quickly by the **FFT** |

Rule: *periodic in one domain means discrete in the other.*

An $N$-point DFT needs $N^2$ multiplications; the FFT needs about $\frac N2\log_2N$. For $N=1024$: about one million against 5120.

::: recall signals: energy or power, periodic or not
- **Energy signal:** finite energy, zero average power (a single pulse).
- **Power signal:** finite average power, infinite energy (a sine wave, a step).
- $\cos(\omega_1t)+\cos(\omega_2t)$ is periodic only if $\omega_1/\omega_2$ is a ratio of whole numbers.
:::

**Laplace or Fourier?** Put $s=j\omega$ in the Laplace transform and you get the Fourier transform, if the $j\omega$ axis is inside the ROC.

::: check You halve the width of a rectangular pulse. What happens to its spectrum?
**Idea.** The spectrum of a pulse of height $A$ and width $\tau$ is $A\tau\,\text{sinc}(f\tau)$.

**Step 1.** *First zero.* It lies at $f=\dfrac1\tau$. With $\dfrac\tau2$ it moves to $\dfrac2\tau$: twice as wide.

**Step 2.** *Height at $f=0$.* It is the area $A\tau$. Half the width, half the area.

**Answer.** The spectrum becomes **twice as wide and half as high**.

**Remember.** Short in time ↔ wide in frequency. As a rule: $x(at)\leftrightarrow\dfrac1{|a|}X\left(\dfrac fa\right)$.
:::

## The method, slowly

**For a repeating signal (series)**

1. **Draw one period.** Write down $T$, and then $\omega_0=2\pi/T$.
2. **Find the average.** Area of one period divided by $T$. That is $a_0$.
3. **Take the average away and look at the symmetry.** Even: only cosines. Odd: only sines. Second half is the first half upside down: only harmonics 1, 3, 5...
4. **Only then calculate,** and only what is left.

**For a single pulse (transform)**

1. Is it in the table? A pulse, an exponential, an impulse?
2. Was it only moved, stretched or multiplied? Then use the property, not the integral.
3. Check $X(0)$: it must be the **area** of the signal.

## More solved examples

::: try a square wave that never goes negative
A wave is 10 V for half of the time and 0 V for the other half. Find the DC part, the fundamental and the third harmonic.
---
**Step 1.** Average: $(10+0)/2=\mathbf{5\ V}$.

**Step 2.** Take 5 V away. What is left swings between +5 V and −5 V. That is the normal square wave with $A=5$.

**Step 3.** Fundamental peak $=\dfrac{4A}\pi=\dfrac{20}\pi=\mathbf{6.37\ V}$.

**Step 4.** The harmonics fall as $1/n$, so the third is $6.37/3=\mathbf{2.12\ V}$. The second is zero.
:::

::: try power from the harmonics
$v(t)=5+10\sin100t+4\cos300t$ V is across 1 Ω. Find the power and the RMS value.
---
**Step 1.** Different frequencies do not disturb each other. So add the powers one by one.

**Step 2.** DC: $5^2=25$ W.

**Step 3.** A sine with peak $A$ has the power $A^2/2$: $10^2/2=50$ W and $4^2/2=8$ W.

**Answer.** Total $=25+50+8=\mathbf{83\ W}$. RMS $=\sqrt{83}=\mathbf{9.11\ V}$.
:::

::: try the spectrum of a pulse
A pulse is 2 V high and 1 ms wide. What is $X(0)$, and where are the zeros of the spectrum?
---
**Step 1.** $X(0)$ is the area: $2\times10^{-3}=\mathbf{2\ mV\cdot s}$.

**Step 2.** The first zero is at $f=1/\tau=1/1\text{ ms}=\mathbf{1\ kHz}$.

**Step 3.** The others are at 2 kHz, 3 kHz and so on.

**Remember.** Make the pulse ten times shorter, and the first zero moves to 10 kHz.
:::

::: try an exponential and a delay
$x(t)=e^{-3t}u(t)$. Find the size and phase of the spectrum at $\omega=4$. What changes if the signal comes 2 s later?
---
**Step 1.** From the table: $X=\dfrac1{3+j\omega}$.

**Step 2.** At $\omega=4$: the size is $\dfrac1{\sqrt{3^2+4^2}}=\dfrac15=\mathbf{0.2}$.

**Step 3.** Phase: $-\tan^{-1}(4/3)=\mathbf{-53.1°}$.

**Step 4.** A delay of 2 s multiplies by $e^{-j2\omega}$. The size stays **0.2**. The phase gets an extra $-2\times4=\mathbf{-8}$ rad.
:::

::: try is it periodic?
Find the period of $\cos2t+\cos3t$.
---
**Step 1.** Periods: $T_1=2\pi/2=\pi$ and $T_2=2\pi/3$.

**Step 2.** Ratio $T_1/T_2=3/2$. It is a ratio of whole numbers, so the sum is periodic.

**Step 3.** After 2 periods of the first and 3 of the second both are at the start again: $2\pi$.

**Answer.** $\mathbf{T=2\pi}$ s.
:::

## Also asked in the exam

**Pairs to know:** $u(t)\to\pi\delta(\omega)+\dfrac{1}{j\omega}$, $\;n\,x[n]\to j\dfrac{dX}{d\Omega}$, $\;x[n-1]\to e^{-j\Omega}X$. Also $t\,\delta'(t)=-\delta(t)$ and $\delta(at)=\dfrac{1}{\lvert a\rvert}\delta(t)$.

::: exam
Match pairs of signals and transforms, symmetry of the series, "time shift changes the phase only", and Parseval.
:::

::: shortcut
- **Even → only cos (and $a_0$). Odd → only sin. Half wave symmetry → only odd harmonics.**
- **$a_0$ = average.** Read it from the picture.
- **Fall of the harmonics:** with jumps $\dfrac1n$, with corners $\dfrac1{n^2}$.
- **Rectangle ↔ sinc, Gauss ↔ Gauss, impulse ↔ constant.**
:::

::: mistake
- **"An even signal has only sines."** Even goes with cosines.
- **Losing the DC term** of $u(t)$, the $\pi\delta(\omega)$.
- **"A shorter pulse has a narrower spectrum."** It is the opposite.
:::

::: summary
- Even: cosines. Odd: sines. Half-wave: odd harmonics.
- Square $1/n$, triangle $1/n^2$. Gibbs about 9%.
- Pulse ↔ sinc, first zero at $1/\tau$. $\delta$ ↔ 1. 1 ↔ $2\pi\delta(\omega)$.
- Shift: phase only. Short in time: wide in frequency.
- Convolution ↔ multiplication. Parseval: same energy.
- FFT needs $\frac N2\log_2N$ multiplications.
:::
