## The story

::: story Friday evening with a stubborn machine
Richard Hamming worked at Bell Labs in the 1940s. He could use the computer only at weekends. Each Friday he started his long job and went home. If the machine found an error, it simply **stopped and threw his work away**. On Monday he found nothing.

After two lost weekends he was angry: *"If the machine can find that there is an error, why can't it find where it is, and correct it?"* In binary, knowing **where** is enough, because a wrong 0 must be a 1. He invented the **Hamming code**. Today the memory of servers, QR codes, CDs, and pictures from space probes all repair themselves in this way.
:::

## The idea: spend a few extra bits

Add extra bits so that valid words are **far from each other**. A small error then lands on a word that is not valid, and we notice.

An **(n, k) code** has $k$ message bits, $n$ total bits, $n-k$ check bits. **Code rate** $=k/n$.

## Hamming distance

::: define Hamming distance
Definition: The Hamming distance between two code words of equal length is the number of places in which they differ.
Explanation: Detect $s$ errors: $d_{min}\ge s+1$. Correct $t$ errors: $d_{min}\ge2t+1$. In a linear code $d_{min}$ is the smallest **weight** of a non-zero word.
Simple example: In how many letters do "cat" and "car" differ? One.
Scientific example: 10110 and 11100 differ in 2 places. $d_{min}=3$: detects 2 or corrects 1.
:::

The number of places in which two words differ: 1**0**11**0** and 1**1**11**1** differ in 2 places.

| To do | Needed $d_{min}$ |
|---|---|
| **Detect** $t$ errors | $t+1$ |
| **Correct** $t$ errors | $2t+1$ |
| Correct $t$ and detect $s>t$ | $t+s+1$ |

{{fig:hamming}}

**Weight** of a word = number of ones. In a **linear** code, $d_{min}$ = smallest weight of a non-zero word.

::: example what can it do?
**Question.** A code has $d_{min}=5$. What can it detect and correct?

**Step 1.** *See mistakes.* $d_{min}-1=5-1=\mathbf4$.

**Step 2.** *Repair mistakes.* $\dfrac{d_{min}-1}2=\dfrac42=\mathbf2$.
:::

## Detecting

- **Parity bit:** makes the number of ones even (or odd). Finds any **odd** number of errors. Misses an even number.
- **Two-dimensional parity (LRC + VRC):** parity for rows and columns; can correct one error.
- **Checksum:** add the words, send the complement. Used in internet headers.
- **CRC:** divide by a **generator polynomial** and send the **remainder**. Excellent for **burst** errors: finds all bursts up to the degree of the generator. Used in Ethernet and disks.

::: example a small CRC
**Question.** Message 1101, generator 1011 ($x^3+x+1$). Find the CRC.

**Step 1.** Add three zeros (the degree is 3): 1101000.

**Step 2.** Divide using XOR (no borrow): 1101 ⊕ 1011 = 0110; bring down 0 → 1100 ⊕ 1011 = 0111; bring down 0 → 1110 ⊕ 1011 = 0101; bring down 0 → 1010 ⊕ 1011 = 0001.

**Step 3.** Remainder **001**. Send **1101001**. The receiver divides again; remainder 0 means correct.
:::

## Correcting: the Hamming code

::: define Hamming code
Definition: A Hamming code is a linear block code that corrects any single error in a word, by several parity bits that each check a different group of places.
Explanation: $2^r\ge k+r+1$. The (7,4) code: 4 data bits, 3 parity bits, $d_{min}=3$. The **syndrome** gives the place of the error.
Simple example: Three questions with yes or no are enough to find one of eight houses.
Scientific example: 11 data bits need 4 parity bits: (15,11).
:::

$$2^r\ge m+r+1$$

$m$ message bits, $r$ check bits. The check bits must be able to name each position, or "no error".

| $m$ | $r$ | Code |
|---|---|---|
| 1 | 2 | (3,1) |
| 4 | 3 | **(7,4)** |
| 11 | 4 | (15,11) |
| 26 | 5 | (31,26) |

$d_{min}=3$: it corrects **one** error (or detects two).

Check bits sit at positions **1, 2, 4, 8…** P1 checks 1,3,5,7. P2 checks 2,3,6,7. P4 checks 4,5,6,7. At the receiver, the failed checks added together give the **position** of the error (**syndrome**).

::: example find the error
**Question.** Even parity, received 1 0 1 1 0 1 1 in positions 1 to 7. Is there an error?

**Step 1.** P1: positions 1,3,5,7 = 1,1,0,1 → three ones ✗ (1).

**Step 2.** P2: 2,3,6,7 = 0,1,1,1 → three ✗ (2).

**Step 3.** P4: 4,5,6,7 = 1,0,1,1 → three ✗ (4).

**Step 4.** $1+2+4=7$: bit **7** is wrong. Correct word: 1 0 1 1 0 1 **0**.
:::

## Families

::: define Block code and convolutional code
Definition: In a block code each block of k data bits gets its own check bits, without memory. In a convolutional code the output depends on the present and several earlier data bits.
Explanation: Code rate $\dfrac kn$. **Cyclic** codes: each shift of a code word is a code word. Convolutional codes are decoded by the **Viterbi** algorithm.
Simple example: Closed parcels, and a chain in which each link holds the next.
Scientific example: BCH and Reed-Solomon are block codes: used on CDs and in QR codes.
:::

- **Block codes:** Hamming, **cyclic** (a shifted word is also a word; made by shift registers), **BCH**, **Reed-Solomon** (works on symbols; bursts; CD, QR).
- **Convolutional codes:** each output depends on earlier bits too; described by a **trellis**; decoded by the **Viterbi algorithm**.
- **Turbo, LDPC:** near Shannon's limit; 4G, 5G.
- **Interleaving:** mixes the order, so a burst becomes single errors.

**ARQ** (detect and ask again): stop-and-wait, go-back-N, selective repeat. **FEC** (correct by yourself): needed for space and live video.

::: check A word 1011 with even parity arrives as 1 0 1 1 1 but two bits had changed. Will parity notice?
**Idea.** Even parity: the number of ones, with the parity bit, must be even.

**Step 1.** 1011 has three ones. The parity bit is 1. Sent: 10111, four ones.

**Step 2.** Two bits change: for example 01111. Still four ones: even.

**Answer.** The receiver finds nothing wrong. Parity sees only an **odd** number of errors.

**Shortcut.** Single parity: $d_{min}=2$. Detects $d_{min}-1=1$ error, corrects none.
:::

## Also asked in the exam

**Parity checker:** all bits, with the parity bit, go through XOR gates. For even parity the result 0 means no error.

**Turbo codes** come very near to the Shannon limit. **Convolutional codes** work well in very noisy channels.

::: exam
$d_{min}$ rules, number of Hamming bits, parity limits, CRC remainder, position from the syndrome.
:::

::: shortcut
- **Detect $d-1$, correct $\dfrac{d-1}2$ (rounded down).** $d=5$: 4 or 2.
- **Hamming:** 3 parity bits → 7, 4 → 15, 5 → 31.
- **CRC:** add as many zeros as the degree, divide with XOR, the rest is the check.
:::

::: mistake
- **Mixing $t+1$ and $2t+1$.** Correcting is harder.
- **Normal subtraction in CRC.** Use XOR.
- **Forgetting $r$ itself** in $m+r+1$.
:::

::: summary
- Detect: $t+1$. Correct: $2t+1$.
- Parity finds odd errors. CRC finds bursts.
- Hamming: $2^r\ge m+r+1$, positions 1, 2, 4, 8; (7,4), $d=3$.
- Syndrome = position of the error.
- Convolutional ↔ Viterbi. Reed-Solomon ↔ bursts.
:::
