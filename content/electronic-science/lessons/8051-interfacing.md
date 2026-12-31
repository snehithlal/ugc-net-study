## The story

::: story Giving the brain hands and eyes
A brain alone in a box can do nothing. It needs eyes to see, a mouth to speak and hands to move things. The 8051 is the brain. **Keys and sensors** are its eyes. **LEDs and the LCD** are its mouth. **Relays and motors** are its hands.

But there is a problem of strength. The brain can lift only a feather, about **1.6 mA** from a pin. A motor needs a thousand times more. So between them we always put a strong servant who obeys the feather: a **driver**. If you remember "small signal, driver, big load", you understand all of interfacing.
:::

## LED

An 8051 pin can **sink** current better than it can give it. So join the LED from +5 V through a resistor to the pin. **Writing 0 turns it on.**

$$R=\frac{5-V_{LED}}{I}$$

::: example LED resistor
**Question.** An LED (2 V, 10 mA) at 5 V. Which resistor?

**Step 1.** *Left for the resistor.* $5-2=3$ V.

**Step 2.** *Units first.* 10 mA = 0.01 A.

**Step 3.** *Ohm.* $R=\dfrac3{0.01}=\mathbf{300\ \Omega}$. In the shop take 330 Ω.
:::

**Seven segment display:** seven LEDs (a to g) and a dot. *Common anode*: 0 lights a segment. *Common cathode*: 1 lights it. For common cathode with a = D0: digit 0 = 3FH, 1 = 06H, 7 = 07H, 8 = 7FH. Several digits share lines by **multiplexing**: light each for a few ms in turn, faster than the eye can see.

## Keys

::: define Interfacing
Definition: Interfacing is the connection of a device to a processor by circuits and programs so that both can exchange signals correctly.
Explanation: It matches voltage, current, speed and format. A key needs a **pull-up resistor** and **debouncing** (about 20 ms).
Simple example: A translator and an adapter plug between two countries.
Scientific example: A 4 × 4 keypad needs 8 lines instead of 16.
:::

- A key joins the pin to ground, with a pull-up. Pressed = 0.
- **Bounce:** a mechanical contact jumps for about 5 to 20 ms. One press may be read many times. **Debounce:** wait 20 ms and read again.
- **4 × 4 matrix keyboard:** 16 keys with only **8 lines** (4 rows + 4 columns). Ground one row at a time and read the columns. The pair (row, column) gives the key.

An $m\times n$ matrix needs $m+n$ lines for $mn$ keys.

{{fig:keypad}}

## 16 × 2 LCD (HD44780)

16 characters in 2 lines. Pins: 8 data lines D0 to D7 and three control lines:

| Pin | Meaning |
|---|---|
| **RS** | **0 = command, 1 = data** (character) |
| **R/W̅** | 0 = write, 1 = read |
| **EN** | a high-to-low pulse makes the LCD take the byte |

| Command | Does |
|---|---|
| **01H** | clear screen |
| 02H | cursor home |
| 06H | move cursor right after each character |
| 0EH | display on, cursor on |
| **38H** | 8-bit data, 2 lines, 5 × 7 dots |
| **80H** | cursor to line 1, first place |
| **C0H** | cursor to line 2, first place |

**Busy flag** = D7: read it with RS = 0, R/W = 1; if it is 1, wait. In **4-bit mode**, each byte goes in two halves and saves 4 pins.

To show 'A': RS = 1, R/W = 0, data = 41H, pulse EN.

## Relay, DC motor, optocoupler

- **Relay:** driven by a transistor or the **ULN2003** (7 Darlington drivers with diodes inside). Always a **freewheeling diode** across the coil.
- **DC motor:** **H-bridge** (four switches) allows both directions; IC **L293D** or L298. Speed is controlled by **PWM**: average voltage = duty × supply.
- **Optocoupler:** LED + phototransistor; keeps the high-voltage side electrically separate.

## Stepper motor

::: define Step angle
Definition: The step angle is the angle through which the shaft of a stepper motor turns for one pulse.
Explanation: Steps for each turn = 360° ÷ step angle.
Simple example: One click of a safe lock.
Scientific example: 1.8°: 200 steps for each turn. 100 steps in a second: 30 rpm.
:::

It moves in fixed **steps**, one for each pattern. No feedback is needed.

$$\text{Steps in one turn}=\frac{360°}{\text{step angle}}\qquad\text{rpm}=\frac{\text{steps per second}\times60}{\text{steps per turn}}$$

| Way | Patterns | Note |
|---|---|---|
| **Wave** (one coil) | 8, 4, 2, 1 | least power |
| **Full step** (two coils) | 9, C, 6, 3 | more torque |
| **Half step** | 9, 8, C, 4, 6, 2, 3, 1 | half the angle, smoother |

Send the patterns in the opposite order to turn back. The usual motor has 1.8° = **200 steps**. A **driver** (ULN2003) is always needed.

::: example stepper
**Question.** A 1.8° motor must turn 90°. How many steps?

**Step 1.** *One step* turns the shaft by 1.8°.

**Step 2.** *How many of them fit into 90°?* $\dfrac{90}{1.8}=\mathbf{50\ steps}$.

**Shortcut.** A full turn has 200 steps. 90° is a quarter: 50.
:::

## ADC, DAC, sensors

- **ADC0804:** 8 bits; signals CS, RD, **WR** (start), **INTR** (ready). **ADC0808/0809:** 8 channels.
- **LM35:** 10 mV per °C. With an ADC step of 10 mV, the number read *is* the temperature.
- **DAC0808:** makes waves. Counting up and starting again gives a sawtooth; a table of numbers gives a sine.
- **DS1307** (clock, I²C), **DS18B20** (temperature, one wire).

**Serial buses:** UART (2 wires, no clock), **I²C** (2 wires SDA and SCL, addresses, many devices), **SPI** (4 wires, fastest).

::: check The LCD shows strange symbols when you send 01H to clear it. Which pin is probably wrong?
**Idea.** The **RS** pin tells the LCD what the byte means: RS = 0 command, RS = 1 character.

**Step 1.** 01H as a command means "clear the display".

**Step 2.** The LCD draws a symbol, so it took 01H as a character. So RS was 1.

**Answer.** **RS** is wrong. It must be 0 for commands.

**Remember.** RS = 0 → order, RS = 1 → text. R/W = 0 → write. E: a pulse from high to low takes the byte in.
:::

## Also asked in the exam

**Read-modify-write** instructions (`ANL P1,A`, `CPL P1.0`) read the *latch*, not the pin. An external load can pull the pin low while the latch holds 1.

::: exam
"RS = 0 is command", stepper steps, "stepper needs a driver", number of lines for a keyboard, port 0 pull-ups.
:::

::: shortcut
- **7 segments, common cathode:** 0 = 3FH, 1 = 06H, 8 = 7FH. Common anode: all bits turned.
- **Rows + columns = lines.** 4 × 4: 8.
- **LCD:** 38H two lines, 0EH cursor, 01H clear, 80H first line, C0H second.
- **DAC sawtooth:** 256 steps for each period.
:::

::: mistake
- **Joining a motor directly to a pin.**
- **Forgetting debounce.**
- **RS upside down.** 1 = data.
:::

::: summary
- LED: pin sinks current, 0 = on.
- Matrix: $m+n$ lines for $mn$ keys; debounce 20 ms.
- LCD: RS 0 command, 1 data; EN falling edge; 01H clear, 38H set-up, 80H and C0H lines.
- Stepper: 360/step angle; patterns 9, C, 6, 3.
- ULN2003 driver, L293D H-bridge, freewheeling diode.
:::
