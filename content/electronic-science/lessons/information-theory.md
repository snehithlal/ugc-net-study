## The story

::: story How much is news worth?
"The sun rose today." Nobody buys that newspaper. "It snowed in Chennai today!" Everyone does.

In 1948 Claude Shannon turned this feeling into mathematics. **A rare event carries much information; a certain event carries none.** Then he proved something that nobody expected: every channel has a speed limit, and below that limit you can send with **almost no errors at all**, even through noise. Before him, engineers thought that less error always meant going slower and slower. Every phone call, photo and web page today lives by his limit.
:::

## Information

$$I=\log_2\frac1p\text{ bits}$$

$p=1$: 0 bits. $p=1/2$: 1 bit (a coin). $p=1/8$: 3 bits. For independent events, information adds.

## Entropy: average information

$$H=\sum p_i\log_2\frac1{p_i}\text{ bits/symbol}$$

- **Largest when all symbols are equally likely:** $H_{max}=\log_2M$.
- Zero when one symbol is certain.
- **Information rate** $R=rH$ (symbols per second × entropy).

{{fig:entropy}}

::: example entropy
**Question.** Four symbols have probabilities 1/2, 1/4, 1/8, 1/8. Find H.

$\frac12(1)+\frac14(2)+\frac18(3)+\frac18(3)=0.5+0.5+0.375+0.375=\mathbf{1.75\ bits}$. With equal probabilities it would be 2.
:::

## Source coding: remove the extra

Give **short** codes to frequent symbols, as Morse gave "E" one dot.

$$L=\sum p_il_i\ge H\qquad\eta=\frac HL\qquad\text{redundancy}=1-\eta$$

**Shannon's first theorem:** the average length can never be below H.

**Huffman coding:**

1. Write the probabilities in order.
2. Join the **two smallest**; write the sum.
3. Repeat until one is left.
4. Give 0 and 1 to the branches and read back from the root.

For the example: codes 0, 10, 110, 111. $L=\frac12+\frac24+\frac38+\frac38=1.75=H$, so $\eta=100\%$. No code is the beginning of another: a **prefix code**. Also: Shannon-Fano (from the top down), LZW (ZIP files).

## Channel capacity

**Shannon-Hartley:**

$$C=B\log_2\left(1+\frac SN\right)\text{ bits/s}$$

S/N is a **ratio**. To convert dB: $S/N=10^{dB/10}$. (30 dB = 1000.)

::: example telephone line
**Question.** B = 3.1 kHz and S/N = 30 dB. Find C.

$3100\times\log_2(1001)=3100\times9.97=\mathbf{30.9\ kbit/s}$. This is why old modems stopped near 33.6 kbit/s.
:::

**Shannon's second theorem:** if $R<C$, codes exist that make the error as small as you like. If $R>C$, impossible.

**Trade:** bandwidth can be exchanged for S/N. But infinite bandwidth does not give infinite capacity, because noise grows too:

$$C_\infty=1.44\frac S{N_0}\qquad\text{Shannon limit: }E_b/N_0=-1.6\text{ dB}$$

**Hartley / Nyquist, without noise:** $C=2B\log_2M$.

## Other channels

**Mutual information** $I(X;Y)=H(X)-H(X|Y)$: what truly arrives. **Capacity** is its maximum.

- **Binary symmetric channel** (error $p$): $C=1-H(p)$. At $p=0.5$: C = 0, useless.
- **Binary erasure channel:** $C=1-p$.

::: check A die has eight faces that are all equally likely. How many bits does one throw give?
$\log_28=\mathbf3$.
:::

## Also asked in the exam

**Vector quantisation:** a code book with N patterns, blocks of K samples: $r=\dfrac{\log_2N}{K}$ bits per sample.

**Names:** Shannon: rate of information. Shannon-Hartley: capacity of a Gaussian channel. Bayes: conditional probability. Parseval: energy of a signal.

::: exam
Entropy of short lists, $\log_2M$, capacity with S/N in dB, Huffman average length and efficiency.
:::

::: mistake
- **Using 30 in place of 1000** for 30 dB.
- **$\log_{10}$ in place of $\log_2$.** $\log_2x=3.32\log_{10}x$.
- **"Entropy is highest when one symbol is most likely."** The opposite.
:::

::: summary
- $I=\log_2(1/p)$; $H=\sum p\log_2(1/p)\le\log_2M$.
- $L\ge H$; efficiency $H/L$.
- Huffman: join the two smallest.
- $C=B\log_2(1+S/N)$, S/N as ratio.
- $C_\infty=1.44S/N_0$. BSC: $1-H(p)$.
:::
