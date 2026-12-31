## The story

::: story Hearts and frogs
In Italy, around 1780, Luigi Galvani touched the leg of a dead frog with metal, and it kicked. **Living bodies use electricity.** A hundred years later Willem Einthoven wanted to see the electricity of a beating heart. His machine weighed 270 kg and needed five people. The patients put both hands and one foot in buckets of salt water.

On his paper strip appeared a small mountain landscape that repeated with each heartbeat. He named the peaks P, Q, R, S, T. Today a watch draws the same landscape on your wrist, and doctors still use his letters.
:::

## Where the voltage comes from

::: define Action potential
Definition: An action potential is the short change of the voltage across the membrane of a cell, from about −70 to −90 mV at rest to about +20 to +40 mV, when it is stimulated.
Explanation: **Depolarisation:** Na⁺ flows in. **Repolarisation:** K⁺ flows out. Resting potential from the **Nernst** equation, $61\log\dfrac{C_{out}}{C_{in}}$ mV at 37 °C for K⁺.
Simple example: A row of falling dominoes that stand up again.
Scientific example: K⁺ with 5 outside and 150 inside: $61\log\dfrac1{30}=-90$ mV.
:::

A resting cell is about **−70 to −90 mV** inside (more K⁺ inside, Na⁺ outside). When excited, Na⁺ rushes in: **depolarisation**, up to about +20 to +40 mV: the **action potential**. Then **repolarisation**. **Refractory period:** the cell cannot react for a short time.

On the skin, only a small part of this remains:

| Signal | Organ | Size | Frequency |
|---|---|---|---|
| **ECG** | heart | **0.5 to 4 mV** | 0.05 to 150 Hz |
| **EEG** | brain | **10 to 100 µV** | 0.5 to 100 Hz |
| **EMG** | muscles | 0.1 to 5 mV | 20 Hz to several kHz |
| EOG | eye | 0.05 to 3.5 mV | 0 to 50 Hz |

## ECG

::: define Electrocardiogram
Definition: An electrocardiogram (ECG) is the recording of the electrical activity of the heart over time, measured by electrodes on the skin.
Explanation: **P:** atria depolarise. **QRS:** ventricles depolarise. **T:** ventricles repolarise. About 1 mV, 0.05 to 150 Hz. **Einthoven:** II = I + III.
Simple example: The rhythm of a drum written on paper.
Scientific example: RR = 0.8 s: 75 beats a minute.
:::

{{fig:ecg}}

- **P:** atria contract. **QRS:** ventricles contract. **T:** ventricles recover.
- **PR interval** 0.12 to 0.20 s. **QRS** below 0.12 s.

**Leads (Einthoven triangle):** I = LA − RA. II = LL − RA. III = LL − LA. So

$$\text{II}=\text{I}+\text{III}$$

12 leads: 3 limb, 3 augmented (aVR, aVL, aVF), 6 chest (V1 to V6). The **right leg** is the reference (driven right leg reduces hum).

Paper: **25 mm/s**, 10 mm = 1 mV. Heart rate:

$$HR=\frac{60}{RR\text{ (s)}}=\frac{1500}{\text{small squares}}=\frac{300}{\text{large squares}}$$

::: example heart rate
**Question.** The R peaks are 20 mm apart at 25 mm/s. Find the heart rate.

**Step 1.** *Time from beat to beat.* Distance ÷ speed: $\dfrac{20\text{ mm}}{25\text{ mm/s}}=0.8$ s.

**Step 2.** *Beats in 60 seconds.* $\dfrac{60}{0.8}=\mathbf{75}$ in a minute. Normal (60 to 100).
:::

## EEG

::: define Electroencephalogram
Definition: An electroencephalogram (EEG) is the recording of the electrical activity of the brain by electrodes on the scalp.
Explanation: 2 to 200 µV. **Delta** below 4 Hz (deep sleep), **theta** 4–8, **alpha** 8–13 (awake, eyes closed), **beta** above 13 (active).
Simple example: The murmur of a stadium heard from outside.
Scientific example: Electrodes are placed by the 10–20 system.
:::

Electrodes by the **10-20 system**.

| Wave | Hz | State |
|---|---|---|
| **Delta** | 0.5 to 4 | deep sleep |
| **Theta** | 4 to 8 | drowsy, children |
| **Alpha** | 8 to 13 | awake, relaxed, eyes closed |
| **Beta** | 13 to 30 | active thinking |
| Gamma | above 30 | |

Uses: epilepsy, sleep, coma. Evoked potentials (response to sound or light) are found by **averaging** many times: noise falls with $\sqrt n$.

## Electrodes and amplifier

::: define Biopotential electrode
Definition: A biopotential electrode is a transducer that converts the ionic current in the body into the electronic current in a wire.
Explanation: **Ag/AgCl** is best: small, steady half-cell potential. The amplifier needs high CMRR, high input resistance and **isolation** of the patient.
Simple example: A money changer between two countries.
Scientific example: Current through the heart above about 10 to 100 µA can kill (**microshock**).
:::

- **Ag-AgCl** electrodes with gel: stable, low noise. They change ion current into electron current.
- Also needle and micro electrodes (single cells).
- **Instrumentation amplifier:** gain, input impedance above 10 MΩ, **CMRR above 80 to 100 dB** to reject the 50 Hz hum that both electrodes pick up.
- Filters, **50 Hz notch**, and **isolation** (optical, transformer) for safety.

**Safety:** 1 mA is felt; above about 10 mA the hand cannot let go; around **100 mA through the chest** the heart flutters (**macroshock**). Directly at the heart, **10 to 100 µA** can be dangerous (**microshock**).

## Blood pressure

Normal about **120/80 mm Hg** (systolic / diastolic). Mean $\approx P_d+\dfrac{P_s-P_d}3$.

- **Sphygmomanometer (indirect):** a cuff stops the flow, then the air is slowly let out. **Korotkoff sounds** begin = **systolic**; vanish = **diastolic**.
- **Oscillometric:** electronic; feels small vibrations of the cuff.
- **Direct:** catheter + strain gauge; continuous, in operations.

::: example mean pressure
**Question.** 120/80. Find the mean pressure.

**Step 1.** *Formula.* Mean $=P_d+\dfrac{P_s-P_d}3$.

**Step 2.** *The difference.* $120-80=40$, a third of it is 13.3.

**Step 3.** *Put in.* $80+13.3=\mathbf{93.3}$ mm Hg.

**Trap.** It is not the simple middle (100), because the heart rests longer than it pumps.
:::

**Others:** **pulse oximeter** (red 660 nm and infrared 940 nm light; oxygen in blood), **pacemaker**, **defibrillator** (a strong short shock), ultrasound (1 to 15 MHz), CT (X-rays), MRI (magnet + radio), PET.

::: check Why is averaging useful for a brain response of 1 µV hidden in 10 µV of noise?
**Idea.** The response comes at the same moment after each stimulus, so it adds up. The noise is random, so it partly cancels.

**Formula.** After $N$ repetitions the noise is divided by $\sqrt N$.

**Step 1.** $\sqrt{400}=20$.

**Step 2.** Noise: $\dfrac{10}{20}=0.5$ µV. The response is still 1 µV.

**Answer.** The signal is now twice as large as the noise and can be seen.

**Shortcut.** 4 times as many repetitions: only 2 times less noise. SNR improves by $10\log N$ dB in power: here 26 dB.
:::

## Also asked in the exam

**Do not mix these up:** ECG: heart. EEG: brain. EMG: muscles. **ERG: retina** of the eye. Sphygmomanometer: blood pressure. Manometer: pressure of a gas or liquid. Viscometer: thickness of a liquid.

**ECG machine in order:** electrodes → lead selector → preamplifier → power amplifier → bridge output circuit → pen motor.

**EOG** (electro-oculogram): the small voltage of the eyes when they move, 0.05 to 3.5 mV.

::: exam
Sizes and frequencies of signals, meaning of the waves, II = I + III, alpha to delta, CMRR.
:::

::: shortcut
- **Rate from the ECG:** $\dfrac{60}{RR}$, or 300 ÷ large squares, or 1500 ÷ small ones.
- **Size:** ECG mV, EEG µV, EMG up to some mV.
- **II = I + III.** Two leads known → the third at once.
:::

::: mistake
- **"QRS = atria."** Ventricles.
- **EEG in millivolts.** Microvolts.
- **Alpha = active thinking.** That is beta.
:::

::: summary
- ECG 1 mV, EEG tens of µV, EMG up to kHz.
- P atria, QRS ventricles, T recovery. II = I + III.
- HR = 60/RR.
- Delta, theta, alpha, beta: rising frequency.
- Ag-AgCl, high CMRR, isolation.
- Korotkoff: first sound systolic, last diastolic.
:::
