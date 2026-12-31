## The story

::: story Only twelve calls in New York
Around 1970, a car telephone service in New York used one tall, strong transmitter for the whole city. Only about a **dozen** people could talk at the same time. Others waited for years to get a phone.

The Bell Labs answer was to do the opposite: use **weak** transmitters. If a signal dies out after a few kilometres, the same frequency can be used again a little further away, and again, and again. The city became a honeycomb of small **cells**, and the "cell phone" got its name. Meanwhile the writer Arthur C. Clarke had pointed upwards: a satellite at just the right height would seem to **stand still**, a tower 36,000 km tall.
:::

## Cells and frequency reuse

::: define Frequency reuse
Definition: Frequency reuse is the use of the same frequencies in different cells that are far enough apart not to disturb each other.
Explanation: Cluster size $N=i^2+ij+j^2$ (3, 4, 7, 12 …). $\dfrac DR=\sqrt{3N}$. Smaller $N$: more capacity, more interference.
Simple example: Two houses of a town may both have number 5, if they are in different streets.
Scientific example: $N=7$: $\dfrac DR=4.58$.
:::

{{fig:cells}}

A group of $N$ cells, the **cluster**, uses all channels once. Then the pattern is repeated.

$$N=i^2+ij+j^2=1,3,4,7,9,12,\dots\qquad\frac DR=\sqrt{3N}$$

$D$ = distance to the next cell with the same frequencies, $R$ = cell radius.

- **Small N:** more channels per cell (capacity), but more **co-channel interference**.
- $\dfrac SI=\dfrac{(\sqrt{3N})^n}6$ ($n$ = path loss exponent, 6 nearest co-channel cells).

**More capacity:** cell **splitting**, **sectoring** (120° antennas), small cells.

Why hexagons? They fill a surface without gaps and are nearest to a circle.

**Traffic** is measured in **erlangs**: one erlang means that one channel is busy all the time. Traffic = calls per hour × average length in hours. **Grade of service** = the part of the calls that is blocked in the busy hour.

::: example channels in a cell
**Question.** 420 channels, cluster size 7, cell radius 2 km. Find the channels per cell and D.

**Step 1.** *Each cluster uses all channels once.* For one cell: $\dfrac{420}7=\mathbf{60}$.

**Step 2.** *Formula.* $D=R\sqrt{3N}$.

**Step 3.** *Put in.* $D=2\times\sqrt{21}=2\times4.58=\mathbf{9.17\ km}$.
:::

## Moving about

::: define Handoff
Definition: Handoff (handover) is the transfer of a call in progress from one base station or channel to another without interruption.
Explanation: **Hard**: break before make (GSM). **Soft**: make before break (CDMA).
Simple example: A relay race: the stick must not fall.
Scientific example: It starts when the signal of the neighbour becomes stronger by a set margin.
:::

- **Handoff (handover):** the call moves to the next cell. **Hard:** break, then make (GSM). **Soft:** make, then break (CDMA).
- **Roaming:** using another company's network. **HLR** = home register; **VLR** = visitors.
- **Path loss:** free space $d^{2}$; in a city $d^{3}$ to $d^5$.
- **Fading:** many paths add and cancel. **Rayleigh:** no direct view. **Rician:** with a direct path. Cure: diversity, equaliser, RAKE.
- **Doppler shift:** $f_d=v/\lambda$.

**GSM:** 890 to 915 MHz up, 935 to 960 down (45 MHz apart), 200 kHz carriers, 8 slots, **GMSK**, 270.8 kbit/s, SIM.

| Generation | Method | What it brought |
|---|---|---|
| 1G | analog FM, FDMA | voice |
| 2G | TDMA/CDMA | SMS, digital voice |
| 3G | WCDMA | mobile internet |
| 4G | **OFDMA**, MIMO, all IP | video |
| 5G | OFDM, mm waves, massive MIMO | speed, low delay, IoT |

## Satellites

::: define Geostationary satellite
Definition: A geostationary satellite moves above the equator from west to east with a period equal to the rotation of the earth, so that it seems fixed in the sky.
Explanation: Height about 35,786 km, speed 3.07 km/s, period 23 h 56 min. **Three** are enough for almost the whole earth, except the poles.
Simple example: Two runners side by side on a round track, one inside, one outside.
Scientific example: Uplink 6 GHz, downlink 4 GHz (C band). The downlink gets the lower frequency, because it loses less.
:::

Gravity gives the centripetal force:

$$v=\sqrt{\frac{GM}r}\qquad T=2\pi\sqrt{\frac{r^3}{GM}}\ \text{(Kepler: }T^2\propto r^3)$$

| Orbit | Height | Period | Use |
|---|---|---|---|
| **LEO** | 160 to 2000 km | 90 to 120 min | Starlink, imaging, space station |
| **MEO** | 2000 to 35,000 km | 12 h (GPS) | navigation (GPS, 20,200 km) |
| **GEO** | **35,786 km** | **23 h 56 min** | TV, weather |

**Geostationary:** circular, above the **equator**, moving east. **Three** satellites cover the earth except the poles. Delay: about 0.12 s up and 0.12 s down: **~250 ms** one way through the satellite, 0.5 s for question and answer.

**Bands (up/down GHz):** C 6/4, Ku 14/11 (or 12), Ka 30/20. **Uplink is higher**, because losses grow with frequency and the ground station has plenty of power, while the satellite has little.

**Parts:** **transponder** (receives, changes frequency, amplifies with a TWT, sends; often 36 MHz wide), solar panels, batteries (for eclipses), attitude and orbit control.

**Link budget:**

$$\frac CN=EIRP+\frac GT-L_{fs}-k-B\text{ (dB)},\qquad k=-228.6\text{ dBW/K/Hz}$$

$L_{fs}=32.45+20\log d_{km}+20\log f_{MHz}$. **G/T** = figure of merit of the earth station. Rain weakens Ku and Ka.

Access: FDMA, TDMA, CDMA. **VSAT:** small dish networks.

::: example free space loss
**Question.** Find the loss at 6 GHz over 36,000 km.

**Step 1.** *Formula.* $L=32.45+20\log d_{km}+20\log f_{MHz}$.

**Step 2.** *Units first.* 6 GHz = 6000 MHz.

**Step 3.** *Distance.* $20\log36000=91.1$ dB.

**Step 4.** *Frequency.* $20\log6000=75.6$ dB.

**Step 5.** *Add.* $32.45+91.1+75.6=\mathbf{199\ dB}$.
:::

::: check Why can a GEO satellite not serve the North Pole?
**Idea.** Look at the geometry: earth radius 6378 km, orbit radius 42,164 km, above the equator.

**Step 1.** The last place that sees the satellite is where its ray touches the earth: $\cos\theta=\dfrac{6378}{42164}=0.151$.

**Step 2.** $\theta=81.3°$ of latitude.

**Answer.** Beyond about **81°** north or south it is below the horizon.

**Remember.** For the poles one uses **polar** orbits (LEO) or the long Molniya orbit.
:::

## What the papers keep asking

1. **Cluster size:** $N=i^2+ij+j^2$: 1, 3, 4, 7, 9, 12, 13, 19...
2. **Distance of reuse:** $\dfrac DR=\sqrt{3N}$.
3. **Capacity:** clusters × channels for each cluster.
4. **Bands (uplink, GHz):** C 6, X 8, Ku 14, Ka 30. The downlink is lower: 4, 7, 11, 20.
5. **Match:** FDMA: guard **band**. TDMA: guard **time**. CDMA: codes. SDMA: beams in different directions.
6. **Traffic** is measured in **erlang**.
7. **Geostationary height:** about 36,000 km.

## More solved examples

::: try cluster and distance
i = 2, j = 1, cell radius 2 km. Find N and the reuse distance.
---
**Step 1.** *Cluster size.* $N=i^2+ij+j^2=4+2+1=\mathbf7$.

**Step 2.** *Reuse ratio.* $\dfrac DR=\sqrt{3N}=\sqrt{21}=4.58$.

**Step 3.** *Distance.* $D=4.58\times2=\mathbf{9.2\ km}$.
:::

::: try channels
A system has 420 channels and a cluster size of 7. How many channels has a cell? How many calls can 12 clusters carry?
---
**Step 1.** $420/7=\mathbf{60}$ for each cell.

**Step 2.** Each cluster uses all 420: $12\times420=\mathbf{5040}$ calls.

**Smaller N** (for example 4) gives 105 channels for each cell, but the neighbours disturb more.
:::

::: try erlang
100 people each make 2 calls an hour of 3 minutes. How much traffic is it?
---
**Step 1.** *Calls in one hour.* $100\times2=200$.

**Step 2.** *Talking time.* $200\times3=600$ minutes = 10 hours.

**Step 3.** *Erlang = hours of talking in one hour.* $\mathbf{10}$ erlang: on average 10 lines are busy.
:::

::: try signal delay
How long does a signal need to a geostationary satellite and back to the earth?
---
**Step 1.** *Way.* Up and down: $2\times36000=72000$ km.

**Step 2.** *Speed of light.* 300,000 km in one second.

**Step 3.** *Divide.* $\dfrac{72000}{300000}=\mathbf{0.24\ s}$.

**What does it mean?** Question and answer in a phone call need about half a second.
:::

## Also asked in the exam

**Cell splitting:** smaller cells use the same channels more often. If the radius is halved, four times as many cells fit, so there are four times as many channels in the area.

**Guards:** FDMA needs guard **bands**, TDMA guard **times**, CDMA uses spread spectrum (also frequency hopping), SDMA uses many beams and on-board switching.

::: exam
Possible cluster sizes (5 is not possible), $D/R=\sqrt{3N}$, uplink higher than downlink, orbit heights, access method of each generation.
:::

::: shortcut
- **N:** 1, 3, 4, 7, 9, 12, 13. If 5 or 6 is offered, it is wrong.
- **Channels for each cell = total ÷ N.** 490 ÷ 7 = 70.
- **C/I:** $\dfrac{(\sqrt{3N})^4}6$ (path exponent 4). N = 7: 18.7 dB.
- **GEO delay:** one hop about 250 ms.
:::

::: mistake
- **"Larger N gives more capacity."** It gives less capacity but less interference.
- **GEO period exactly 24 h.** It is one star day, 23 h 56 min.
- **6/4 GHz read the wrong way.** Up is 6.
:::

::: summary
- $N=i^2+ij+j^2$; $D=R\sqrt{3N}$; channels/cell = total/N.
- Handoff, roaming, Rayleigh and Rician fading.
- 1G FDMA, 2G TDMA, 3G CDMA, 4G and 5G OFDM.
- GEO 35,786 km, equator, about 250 ms.
- Up 6, down 4 GHz. Transponder. G/T.
:::
