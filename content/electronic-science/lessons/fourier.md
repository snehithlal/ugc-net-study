## The story

::: story The fruit juice and its recipe
Someone gives you a glass of mixed juice. You taste it and say: "Two spoons of orange, one of mango, half a spoon of lemon." You have turned the juice back into its **recipe**.

Joseph Fourier, a French scientist studying heat around 1807, claimed that **every** repeating signal, however strange its shape, is a mix of pure sine waves. Many great mathematicians did not believe him. He was right. The **Fourier transform** gives the recipe of a signal: how much of each frequency it contains. Your ear does the same thing when it hears a chord and picks out the notes.
:::

## Fourier series: for repeating signals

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

$\dfrac{4A}{n\pi}=\dfrac{4\times5}{3\pi}=\mathbf{2.12\ V}$.
:::

## Fourier transform: for signals that do not repeat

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
It becomes **twice as wide**: the first zero moves from $1/\tau$ to $2/\tau$. Its height at zero frequency becomes half, because the area is halved.
:::

## Also asked in the exam

**Pairs to know:** $u(t)\to\pi\delta(\omega)+\dfrac{1}{j\omega}$, $\;n\,x[n]\to j\dfrac{dX}{d\Omega}$, $\;x[n-1]\to e^{-j\Omega}X$. Also $t\,\delta'(t)=-\delta(t)$ and $\delta(at)=\dfrac{1}{\lvert a\rvert}\delta(t)$.

::: exam
Match pairs of signals and transforms, symmetry of the series, "time shift changes the phase only", and Parseval.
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
