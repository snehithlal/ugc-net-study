## The story

::: story The wheel that turns backwards
In an old film a horse cart drives forward, but its wheels seem to turn **backwards**. Nothing is wrong with the cart. The camera takes only 24 pictures in a second. Between two pictures the wheel turns almost one full round, so in the next picture each spoke stands a little **behind** the old place. Your eye joins the pictures and sees a slow backward turn.

The camera did not look often enough, and a fast movement put on the mask of a slow one. Engineers call this **aliasing**. This lesson is about how often we must look, and what we can do with the numbers after that.
:::

## Continuous and discrete signals

::: define Linear time-invariant system
Definition: A system is linear if it obeys superposition. It is time-invariant if a delay of the input only delays the output by the same time. A system with both properties is called LTI.
Explanation: Test for linearity: $ax_1+bx_2\to ay_1+by_2$. Test for time invariance: $x(t-t_0)\to y(t-t_0)$.
Simple example: A machine that treats two coins like twice one coin, and works tomorrow like today.
Scientific example: $y=3x$ is LTI. $y=x^2$ is not linear. $y=t\,x(t)$ is linear, but not time-invariant.
:::

- A **continuous-time** signal $x(t)$ has a value at every moment: the voltage of a microphone.
- A **discrete-time** signal $x[n]$ has values only at $n=0,1,2,\dots$: a list of numbers.
- A **digital** signal is discrete in time **and** its values are rounded to fixed levels (**quantised**).

**Sampling** makes the list: $x[n]=x(nT_s)$. $T_s$ is the time between two samples, and $f_s=1/T_s$ is the **sampling frequency**.

**Four simple sequences:** impulse $\delta[n]$ (1 only at $n=0$), step $u[n]$ (1 from $n=0$ on), exponential $a^n$, and sine $\cos\omega n$.

A discrete sine $\cos(2\pi fn)$ repeats only if $f$ is a **ratio of whole numbers**, $f=k/N$. Its period is $N$ samples, after cancelling. Discrete frequencies are different only between $-\pi$ and $\pi$.

## Sampling theorem

::: define Sampling theorem
Definition: Sampling theorem (Nyquist-Shannon): a band-limited signal can be recovered exactly from its samples if the sampling frequency is at least twice the highest frequency in the signal.
Explanation: $f_s\ge2f_m$. The limit $2f_m$ is the **Nyquist rate**. Below it the copies of the spectrum overlap: **aliasing**.
Simple example: A wheel in a film seems to turn backwards: too few pictures each second.
Scientific example: Speech up to 3.4 kHz needs 6.8 kHz; telephony uses 8 kHz. A tone of 5 kHz sampled with 8 kHz appears as $8-5=3$ kHz.
:::

::: idea
Look at a signal **at least twice in each cycle of its fastest part**, and you lose nothing.
:::

$$f_s\ge2f_m$$

$f_m$ is the highest frequency in the signal. The smallest rate $2f_m$ is the **Nyquist rate**. The longest allowed gap $1/2f_m$ is the **Nyquist interval**.

**Why?** Sampling copies the spectrum again and again, around $0, f_s, 2f_s,\dots$ If $f_s$ is large, the copies stand apart. If $f_s$ is too small, they overlap, and nobody can separate them again.

{{fig:aliasing}}

**Aliasing:** a frequency $f$ above $f_s/2$ appears as $|f-kf_s|$, with $k$ chosen so that the result lies between 0 and $f_s/2$.

## Also asked in the exam

**How many samples of the spectrum are enough?** A list of $N$ numbers needs at least $N$ equally spaced samples of its Fourier transform. That is exactly the $N$-point DFT.

**Four kinds of linear-phase FIR filters:**

| Type | $h[n]$ | $N$ | Cannot be |
|---|---|---|---|
| I | symmetric | odd | (any filter is possible) |
| II | symmetric | even | high pass |
| III | antisymmetric | odd | low pass or high pass |
| IV | antisymmetric | even | low pass |

Symmetric filters are built from **cosines**, antisymmetric ones from **sines**.

**A third way to an IIR filter:** *approximation of derivatives*, $s=(1-z^{-1})/T$. It is good only for low-pass filters.

::: example the false tone
**Question.** A 7 kHz tone is sampled at 10 kHz. What do you hear?

**Step 1.** *Limit.* Half of $f_s$ is 5 kHz. The tone of 7 kHz is above it, so there is aliasing.

**Step 2.** *It is folded back.* False frequency $=|f-f_s|=|7-10|=3$.

**Answer.** **3 kHz**.

**Shortcut.** Mirror at 5 kHz: 7 is 2 above, so 2 below = 3.
:::

::: example Nyquist rate of a product
**Question.** $x(t)=\cos(200\pi t)\cos(600\pi t)$. Find the Nyquist rate.

**Step 1.** The two frequencies are 100 Hz and 300 Hz.

**Step 2.** A product gives the sum and the difference: 400 Hz and 200 Hz.

**Step 3.** The highest is 400 Hz. $2\times400=\mathbf{800\ Hz}$.
:::

**Changes of the Nyquist rate:** squaring a signal doubles it. $x(2t)$ doubles it. A delay or a multiplication by a number changes nothing.

## Going there and back

1. **Anti-aliasing filter:** a low-pass filter **before** the sampler. It removes everything above $f_s/2$.
2. **Sample and hold:** keeps the value still while the ADC works.
3. **ADC**, processor, **DAC**.
4. **Reconstruction filter:** a low-pass filter **after** the DAC. It keeps only the middle copy of the spectrum.

The ideal reconstruction adds one **sinc** curve for each sample. A real DAC only holds each value until the next one (**zero-order hold**). This makes stairs and weakens the high frequencies a little.

**Three kinds of sampling:** *ideal* (impulses), *natural* (the top of the pulse follows the signal), *flat top* (the top is flat; it causes the **aperture effect**, which an **equaliser** repairs).

**Uses of sampling:** the telephone (8 kHz for speech up to 3.4 kHz) and the CD (44.1 kHz for sound up to 20 kHz). Time division multiplexing also needs it, and so do digital oscilloscopes.

**Band-pass signals** can be sampled more slowly: at about twice the **bandwidth**, not twice the highest frequency.

## DFT: the spectrum on a computer

::: define Discrete Fourier transform
Definition: The discrete Fourier transform (DFT) changes N samples of a signal into N equally spaced samples of its spectrum.
Explanation: $X[k]=\sum_{n=0}^{N-1}x[n]e^{-j2\pi kn/N}$. Distance of the lines: $\dfrac{f_s}N$.
Simple example: A row of tuning forks: each answers to its own tone.
Scientific example: $f_s=8$ kHz, N = 256: one line every 31.25 Hz. $x=\{1,1,1,1\}$ gives $\{4,0,0,0\}$.
:::

A computer can only work with $N$ numbers. The **discrete Fourier transform** turns $N$ samples into $N$ frequency values:

$$X[k]=\sum_{n=0}^{N-1}x[n]\,W_N^{kn}\qquad W_N=e^{-j2\pi/N}$$

$$x[n]=\frac1N\sum_{k=0}^{N-1}X[k]\,W_N^{-kn}$$

- $W_N$ is the **twiddle factor**. For $N=4$ its powers are simply $1,-j,-1,j$.
- $X[0]$ is the **sum** of all samples.
- The distance between two frequency values is $f_s/N$. More samples give a finer picture.
- For real samples $X[N-k]=X^*[k]$: the second half is a mirror of the first.
- The DFT is made of samples of the DTFT, and it equals the z-transform at $N$ equally spaced points **on the unit circle**.

::: example a 4-point DFT
**Question.** Find the DFT of $\{1,2,3,4\}$.

$X[0]=1+2+3+4=10$.

$X[1]=1+2(-j)+3(-1)+4(j)=-2+2j$.

$X[2]=1-2+3-4=-2$.

$X[3]$ is the mirror of $X[1]$: $-2-2j$.

**Answer.** $\{\mathbf{10,\ -2+2j,\ -2,\ -2-2j}\}$.
:::

**Circular convolution:** multiplying two DFTs folds the lists round a **circle**, not along a line. To get the normal (linear) result, add zeros until the length is $N_1+N_2-1$. Adding zeros is called **zero padding**.

**Parseval for the DFT:** $\sum|x[n]|^2=\dfrac1N\sum|X[k]|^2$.

## FFT: the same answer, much faster

::: define Fast Fourier transform
Definition: The fast Fourier transform (FFT) is an algorithm that computes the DFT with far fewer multiplications, by dividing it again and again into smaller DFTs.
Explanation: DFT: $N^2$ complex multiplications. Radix-2 FFT: $\dfrac N2\log_2N$, with additions $N\log_2N$.
Simple example: Sort a pack of cards by halves.
Scientific example: N = 1024: 1,048,576 against 5120, about 200 times fewer.
:::

The **fast Fourier transform** (Cooley and Tukey, 1965) is not a new transform. It is a clever way to calculate the DFT: split the list into even and odd samples, then split again, until only pairs are left.

| | DFT directly | FFT (radix 2) |
|---|---|---|
| Complex multiplications | $N^2$ | $\dfrac N2\log_2N$ |
| Complex additions | $N(N-1)$ | $N\log_2N$ |
| $N=8$ | 64 | 12 |
| $N=1024$ | 1,048,576 | 5120 |

- $N$ must be a power of 2. There are $\log_2N$ **stages** with $N/2$ **butterflies** in each.
- **Decimation in time (DIT):** the input is in **bit-reversed** order, the output in normal order. **Decimation in frequency (DIF):** the other way round.
- **Bit reversal** for $N=8$: 1 = 001 becomes 100 = 4. So the order is 0, 4, 2, 6, 1, 5, 3, 7.
- **In-place** calculation: the results are written over the inputs, so no extra memory is needed.

## Digital filters

::: define FIR and IIR filter
Definition: A finite impulse response (FIR) filter has an impulse response that ends after a finite number of samples. The impulse response of an infinite impulse response (IIR) filter never ends, because of feedback.
Explanation: FIR: only zeros (poles at the origin), always stable, **linear phase** possible. IIR: needs fewer coefficients, but can be unstable.
Simple example: A clap in a small room, and a clap in the mountains with endless echo.
Scientific example: $y[n]=x[n]+x[n-1]$ is FIR. $y[n]=x[n]+0.5y[n-1]$ is IIR.
:::

A digital filter is only a rule for numbers: *new output = some inputs (and maybe some old outputs), each multiplied by a constant.*

$$y[n]=\sum_kb_kx[n-k]-\sum_ka_ky[n-k]$$

It is built from three parts: **adders, multipliers and delays** ($z^{-1}$).

| | **FIR** (finite impulse response) | **IIR** (infinite impulse response) |
|---|---|---|
| Old outputs used | no (non-recursive) | yes (recursive) |
| Stability | always stable | poles must be inside the unit circle |
| Exact linear phase | possible, if $h[n]$ is symmetric | not possible |
| Order for a sharp edge | high | low |
| Memory and time | more | less |
| Comes from an analog filter | no | yes (Butterworth, Chebyshev) |

**Linear phase** means that every frequency is delayed by the **same time**, so the shape of a wave is not spoiled. A symmetric FIR filter of length $N$ delays by $(N-1)/2$ samples.

::: example which filter?
$y[n]=0.5x[n]+0.5x[n-1]$ uses only inputs: **FIR**. It takes the average of two neighbours, so it smooths: **low-pass**.

$y[n]=0.5x[n]-0.5x[n-1]$ takes the difference: **high-pass**.

$y[n]=x[n]+0.9y[n-1]$ uses an old output: **IIR**. Its pole is at 0.9, so it is stable.
:::

**Designing FIR filters:** *window method*, *frequency sampling*, *optimum* (Parks-McClellan). Cutting off an ideal filter causes ripples near the edge (**Gibbs**). A smooth window makes them smaller but the edge less sharp.

| Window | First side lobe (dB) | Main lobe width |
|---|---|---|
| Rectangular | −13 | $4\pi/N$ (narrowest) |
| Bartlett (triangle) | −25 | $8\pi/N$ |
| Hanning | −31 | $8\pi/N$ |
| Hamming | −41 | $8\pi/N$ |
| Blackman | −57 | $12\pi/N$ (widest) |

**Designing IIR filters** from an analog filter:

- **Impulse invariance:** sample the analog impulse response; a pole at $s=-a$ goes to $z=e^{-aT}$. There can be **aliasing**, so it is not good for high-pass filters.
- **Bilinear transformation:** $s=\dfrac2T\cdot\dfrac{z-1}{z+1}$. No aliasing, but the frequency axis is bent (**warping**). The cure is **pre-warping**.

**Structures:** direct form I, direct form II (**canonic**: the fewest delays), cascade, parallel, lattice.

**Errors from short words:** rounding of coefficients, rounding of products, overflow. An IIR filter can keep swinging with no input: a **limit cycle**.

## Why digital processing?

**Digital signal processing (DSP)** is exact and repeatable, does not change with age or heat, and a new program makes a new filter. Its limits: the speed of the ADC, power, and quantisation noise. A **DSP processor** (such as the TMS320 family) multiplies and adds in one step (**MAC**) and has separate memories for program and data (**Harvard** architecture).

::: check Music with sounds up to 20 kHz is sampled at 30 kHz without a filter. What happens to a 20 kHz sound?
**Rule.** $f_s\ge2f_m$. Here $2\times20=40$ kHz would be needed, but $f_s=30$ kHz: **aliasing**.

**Step 1.** The false frequency is $|f-nf_s|$, with the nearest multiple of $f_s$.

**Step 2.** $|20-30|=10$ kHz.

[[A false tone of 10 kHz]]

**Why must the filter stand before the sampler?** After sampling, the false 10 kHz looks exactly like a real one.

**Shortcut.** Fold until the result lies between 0 and $\dfrac{f_s}2$: here between 0 and 15 kHz.
:::

::: exam
Nyquist rate of a sum or a product, the alias frequency, a 4-point DFT, the number of FFT multiplications, bit-reversed order, FIR against IIR, window or bilinear method.
:::

::: shortcut
- **Product of two sines:** highest frequency = sum. $\cos2\pi50t\cdot\cos2\pi70t$: 120 Hz → Nyquist rate 240 Hz.
- **Square of a signal:** bandwidth ×2.
- **Convolution length:** $L+M-1$.
- **DFT:** $X[0]$ = sum of all samples.
:::

::: mistake
- **"The FFT gives a better result than the DFT."** The result is the same. Only the time is shorter.
- **Putting the anti-aliasing filter after the sampler.** It must be before.
- **"$f_s=f_m$ is enough."** At least $2f_m$.
- **"IIR filters are always stable."** FIR filters are.
:::

::: summary
- $f_s\ge2f_m$. Alias: $|f-kf_s|$.
- Low-pass before sampling, low-pass after the DAC.
- DFT: $X[0]$ is the sum; spacing $f_s/N$.
- FFT: $\frac N2\log_2N$ multiplications, bit-reversed order.
- FIR: always stable, linear phase, windows. IIR: feedback, lower order, bilinear, impulse invariance.
- Linear convolution needs length $N_1+N_2-1$.
:::
