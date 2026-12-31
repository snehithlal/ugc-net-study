## The story

::: story The song of the modem
If you used the internet before 2005, you know the song: a dial tone, then beeps, whistles and a long hiss. It was not noise. Two machines were **shaking hands**: "Can you hear me? How fast can you go? Your line is bad, let us go slower."

The telephone line was made for voices, not for bits. So a small box **mod**ulated bits into sounds at one side and **dem**odulated them at the other: a **modem**. The song has gone, but every phone, router and TV box still has a modem that does the same silently, thousands of times faster.
:::

## Basic words

::: define Simplex, half duplex and full duplex
Definition: Simplex: transmission in one direction only. Half duplex: both directions, but not at the same time. Full duplex: both directions at the same time.
Explanation: **Synchronous**: a common clock, blocks of data. **Asynchronous**: start and stop bits for each character.
Simple example: Radio, walkie-talkie, telephone.
Scientific example: Asynchronous 8 data bits with start and stop: $\dfrac8{10}=80\%$ useful.
:::

- **Simplex:** one way only (radio, keyboard). **Half duplex:** both ways, but in turns (walkie-talkie). **Full duplex:** both at once (telephone).
- **Serial:** bits one after another; long distance. **Parallel:** many together; short distance.
- **Asynchronous:** start bit + data + stop bit(s) for each character. **Synchronous:** large blocks with a common clock; more efficient.
- **Bit rate** = bits/s. **Baud** = symbols/s. **Bit rate = baud × log₂M.**
- **Efficiency** = useful bits / all bits.

::: example asynchronous line
**Question.** 9600 baud, 1 start, 8 data, 1 parity, 1 stop bit. How many characters per second?

**Step 1.** *Bits for one character.* $1+8+1+1=11$.

**Step 2.** *Characters in one second.* $\dfrac{9600}{11}=\mathbf{872}$.

**Step 3.** *Efficiency.* Only 8 of 11 bits are data: $\dfrac8{11}=0.73=\mathbf{73\%}$.
:::

## Modems

Old standards: FSK at 300 bit/s; QAM up to 33.6 kbit/s (V.34); 56 kbit/s (V.90) downstream. **DSL:** uses higher frequencies of the same telephone wire. **Cable modem:** TV cable. **ADSL** is fast down and slow up (asymmetric).

**RS-232:** DTE (computer) and DCE (modem). **−3 to −15 V = 1**, +3 to +15 V = 0. **RS-485:** differential, long and with many devices.

## Codes

| Code | Bits | Note |
|---|---|---|
| Baudot | 5 | telegraph |
| **ASCII** | **7** (8 with parity) | 'A' = 65, 'a' = 97, '0' = 48 |
| EBCDIC | 8 | IBM |
| **Unicode** | up to 21; UTF-8 uses 1 to 4 bytes | all languages |

**Line codes:** NRZ, RZ, Manchester, AMI, 4B/5B.

## The OSI model: seven floors

::: define OSI reference model
Definition: The OSI model is a reference model of the International Organization for Standardization that divides communication into seven layers, each with its own task.
Explanation: Physical (bits), Data link (**frames**), Network (**packets**), Transport (**segments**), Session, Presentation, Application.
Simple example: A letter passes from the boss to the secretary, the post room, the lorry, and back up.
Scientific example: Hub: layer 1. Switch and bridge: 2. Router: 3. Gateway: up to 7.
:::

{{fig:osi}}

Memory line, from below: **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way.

| Layer | Job | Data unit | Device, examples |
|---|---|---|---|
| 7 Application | the user's service | message | HTTP, SMTP, FTP, DNS |
| 6 Presentation | format, compress, encrypt | | TLS, JPEG |
| 5 Session | open and close a talk | | |
| 4 **Transport** | end to end, ports | segment | **TCP, UDP** |
| 3 **Network** | **routing**, IP address | **packet** | IP; **router** |
| 2 **Data link** | **frames**, errors, MAC address | **frame** | Ethernet; **switch, bridge** |
| 1 **Physical** | bits on the wire | bit | cable; **hub, repeater** |

**TCP:** connection, reliable, in order (web, mail). **UDP:** no connection, fast (video, DNS). A **gateway** works on all layers.

**IPv4** 32 bits, **IPv6** 128 bits, **MAC** 48 bits.

## Networks

::: define Network topology
Definition: The topology of a network is the way in which its devices are connected.
Explanation: Bus, star, ring, tree, mesh. A full mesh of $n$ devices needs $\dfrac{n(n-1)}2$ links.
Simple example: Houses along one road, or around one market place.
Scientific example: 6 devices: star 6 links, mesh 15.
:::

- **LAN, MAN, WAN.** Shapes: bus, star, ring, mesh ($n(n-1)/2$ links), tree.
- **Circuit switching:** a fixed path (old telephone). **Packet switching:** each packet finds its way (internet). **Message switching:** store and forward.
- **Flow control:** stop-and-wait, **sliding window**. Stop-and-wait efficiency: $\dfrac1{1+2a}$, $a=\dfrac{t_{prop}}{t_{frame}}$.
- **Media:** twisted pair, coaxial, fibre, radio.

**SONET/SDH** (fibre networks): **OC-1 / STS-1 = 51.84 Mbit/s**; OC-3 = STM-1 = 155.52; OC-n = n × 51.84.

::: check How many links are needed to join 6 computers in a full mesh?
**Idea.** Each computer needs a link to every other. But a link serves two computers, so it must not be counted twice.

**Formula.** $\dfrac{n(n-1)}2$

**Step 1.** Each of the 6 has 5 partners: $6\times5=30$.

**Step 2.** Each link was counted twice: $\dfrac{30}2=15$.

[[15 links]]

**Shortcut.** Star: $n$ (with a hub), ring: $n$, bus: 1 main cable. Ports for each computer in a mesh: $n-1=5$. It is the same sum as handshakes in Paper 1.
:::

## Also asked in the exam

**SONET OC-1:** 51.84 Mbps in total. 3 of every 90 columns are overhead, so $51.84\times87/90=50.112$ Mbps is left for the **payload** (with its path overhead).

**What a modem really does.** The name comes from **mo**dulation and **dem**odulation. It joins digital computers with analog lines. When it sends, it changes digital into analog, so its sender works like a **DAC**, and its receiver like an **ADC**. Its output on the line is an **analog** signal that carries digital information.

::: exam
Matching OSI layer with job or device, ASCII bits, duplex types, baud and bits, OC rates.
:::

::: shortcut
- **Hosts:** $2^{32-\text{prefix}}-2$. /24 → 254, /26 → 62.
- **Class from the first number:** A 1–126, B 128–191, C 192–223.
- **Pure ALOHA 18.4%, slotted 36.8%.**
- **Port:** HTTP 80, HTTPS 443, FTP 21, SMTP 25, DNS 53.
:::

::: mistake
- **Baud = bit/s** always. Only for two-level signals.
- **"A switch works at layer 3."** An ordinary one works at layer 2; a router at layer 3.
- **RS-232 with positive = 1.** It is reversed.
:::

::: summary
- Simplex, half, full duplex. Async: start and stop bits.
- Bit rate = baud × $\log_2M$.
- ASCII 7 bits, EBCDIC 8, Baudot 5.
- OSI: physical, data link, network, transport, session, presentation, application.
- Hub 1, switch 2, router 3, TCP 4.
- OC-1 = 51.84 Mbit/s.
:::
