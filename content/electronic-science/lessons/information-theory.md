## The story

::: story How much is news worth?
"The sun rose today." Nobody buys that newspaper. "It snowed in Chennai today!" Everyone does.

In 1948 Claude Shannon turned this feeling into mathematics. **A rare event carries much information; a certain event carries none.** Then he proved something that nobody expected: every channel has a speed limit, and below that limit you can send with **almost no errors at all**, even through noise. Before him, engineers thought that less error always meant going slower and slower. Every phone call, photo and web page today lives by his limit.
:::

## Information

::: define Information
Definition: The information of a message is the logarithm of the inverse of its probability. With base 2 its unit is the bit.
Explanation: $I=\log_2\dfrac1p$. A certain message carries none, a rare one much. Independent messages: information **adds**.
Simple example: "The sun rose today" tells nothing. "It snowed in Chennai" tells much.
Scientific example: $p=\dfrac18$: 3 bits.
:::

$$I=\log_2\frac1p\text{ bits}$$

$p=1$: 0 bits. $p=1/2$: 1 bit (a coin). $p=1/8$: 3 bits. For independent events, information adds.

## Entropy: average information

::: define Entropy
Definition: The entropy of a source is the average information for each symbol.
Explanation: $H=-\sum p_i\log_2p_i$. Largest, $\log_2M$, when all symbols are equally likely.
Simple example: How surprised you are on average.
Scientific example: A fair coin: 1 bit. A coin with 0.9 and 0.1: 0.47 bit.
:::

$$H=\sum p_i\log_2\frac1{p_i}\text{ bits/symbol}$$

- **Largest when all symbols are equally likely:** $H_{max}=\log_2M$.
- Zero when one symbol is certain.
- **Information rate** $R=rH$ (symbols per second × entropy).

{{fig:entropy}}

::: example entropy
**Question.** Four symbols have probabilities 1/2, 1/4, 1/8, 1/8. Find H.

**Step 1.** *Information of each symbol:* $\log_2\dfrac1p$. For 1/2: 1 bit. For 1/4: 2 bits. For 1/8: 3 bits.

**Step 2.** *Formula.* H = sum of (probability × information).

**Step 3.** *Put in.* $\tfrac12\times1=0.5$. $\;\tfrac14\times2=0.5$. $\;\tfrac18\times3=0.375$, twice.

**Step 4.** *Add.* $0.5+0.5+0.375+0.375=\mathbf{1.75\text{ bits}}$.

**Check.** With equal probabilities it would be 2, the largest possible.
:::

## Source coding: remove the extra

::: define Source coding
Definition: Source coding is the representation of the symbols of a source by code words so that the average length is as small as possible.
Explanation: **Shannon's first theorem:** $L\ge H$. Efficiency $\dfrac HL$. **Kraft:** $\sum2^{-l_i}\le1$ for prefix codes.
Simple example: Short names for people you call often.
Scientific example: Probabilities ½, ¼, ⅛, ⅛: lengths 1, 2, 3, 3; $L=H=1.75$: 100%.
:::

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

::: define Channel capacity
Definition: The channel capacity is the greatest rate at which information can be sent over a channel with an arbitrarily small probability of error.
Explanation: **Shannon-Hartley:** $C=B\log_2(1+S/N)$. For endless bandwidth $C=1.44\dfrac S{N_0}$.
Simple example: The width of a road decides how many cars pass without accidents.
Scientific example: 1 MHz and S/N = 15: $10^6\times4=4$ Mbit/s.
:::

**Shannon-Hartley:**

$$C=B\log_2\left(1+\frac SN\right)\text{ bits/s}$$

S/N is a **ratio**. To convert dB: $S/N=10^{dB/10}$. (30 dB = 1000.)

::: example telephone line
**Question.** B = 3.1 kHz and S/N = 30 dB. Find C.

**Step 1.** *From dB to a plain number.* 30 dB: $10^{30/10}=1000$.

**Step 2.** *Formula.* $C=B\log_2(1+S/N)$.

**Step 3.** *The logarithm.* $\log_2(1001)=9.97$. (Nearly 10, because $2^{10}=1024$.)

**Step 4.** *Put in.* $3100\times9.97=30900$ bit/s $=\mathbf{30.9\ kbit/s}$.

**Trap.** Never put "30" into the formula. S/N must be a plain number, not dB.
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
**Formula.** $H=\log_2M$ for $M$ equally likely results.

**Step 1.** $M=8$.

**Step 2.** 2 to which power is 8? $2^3=8$.

[[3 bits]]

**Shortcut.** Equal chances → only count the yes-or-no questions: 8 → 4 → 2 → 1. Three. An ordinary die with 6 faces: $\log_26=2.58$ bits.
:::

## The method, slowly

1. **Information = surprise.** A sure thing tells nothing (0 bit). A thing with the chance $1/2$ tells 1 bit, $1/4$: 2 bits, $1/8$: 3 bits.
2. **Entropy:** for each symbol (chance × its bits), then add. It is largest when all are equally likely: $\log_2M$.
3. **Logarithm to base 2 on paper:** $\log_2x=3.32\log_{10}x$.
4. **Capacity:** change the S/N from dB first. Then $C=B\log_2(1+S/N)$. A quick estimate: $C\approx B\times\dfrac{\text{S/N in dB}}3$.
5. **Huffman:** always join the two **smallest**, write the sum, sort again, repeat.

## More solved examples

::: try a Huffman code
Four symbols: 0.4, 0.3, 0.2, 0.1. Find the code lengths, the average length and the efficiency.
---
**Step 1.** Join the smallest: $0.2+0.1=0.3$. Now 0.4, 0.3, 0.3.

**Step 2.** Join again: $0.3+0.3=0.6$. Now 0.6, 0.4. Join: 1.

**Step 3.** Count the joins for each symbol: 0.4 → **1** bit, 0.3 → **2**, 0.2 → **3**, 0.1 → **3**.

**Step 4.** Average: $0.4\times1+0.3\times2+0.2\times3+0.1\times3=\mathbf{1.9}$ bits.

**Step 5.** Entropy: $0.529+0.521+0.464+0.332=1.846$ bits. Efficiency $=1.846/1.9=\mathbf{97\%}$.
:::

::: try a channel that makes mistakes
A binary channel turns 10% of the bits over. How much can it carry?
---
**Step 1.** $C=1-H(p)$ with $p=0.1$.

**Step 2.** $H=0.1\times3.32+0.9\times0.152=0.332+0.137=0.469$.

**Answer.** $C=\mathbf{0.531}$ bit for each sent bit.

**Think.** With $p=0.5$ the capacity is 0: it is only coin tossing. With $p=1$ it is 1 again: every bit is wrong, so just turn all of them back.
:::

::: try which S/N do we need?
We want 10 kbit/s through 2 kHz.
---
**Step 1.** *Formula.* $C=B\log_2(1+S/N)$. We know C = 10 kbit/s and B = 2 kHz.

**Step 2.** *Divide by B.* $\log_2(1+S/N)=\dfrac{10}2=5$.

**Step 3.** *Remove the logarithm.* $1+S/N=2^5=32$, so $S/N=31$.

**Step 4.** *Into decibels.* $10\log31=\mathbf{14.9\ dB}$.

**Shortcut.** 5 bit/s for each hertz need about 5 × 3 = 15 dB.
:::

## Also asked in the exam

**Vector quantisation:** a code book with N patterns, blocks of K samples: $r=\dfrac{\log_2N}{K}$ bits per sample.

**Names:** Shannon: rate of information. Shannon-Hartley: capacity of a Gaussian channel. Bayes: conditional probability. Parseval: energy of a signal.

::: exam
Entropy of short lists, $\log_2M$, capacity with S/N in dB, Huffman average length and efficiency.
:::

::: shortcut
- **M equal symbols → log₂M.** 16 → 4 bits.
- **Rate = symbols per second × H.**
- **S/N in dB → number first!** 30 dB = 1000 → $\log_2 1001\approx10$. 3 kHz: 30 kbit/s.
- **Large S/N:** $C\approx\dfrac{B\times\text{SNR in dB}}3$.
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
